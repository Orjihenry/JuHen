import { createReadStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import {
  isPagePath,
  pageMeta,
  pagePaths,
  pageUrl,
  type PagePath,
} from './src/pagePaths.ts'

const laravel = 'http://127.0.0.1:8000'

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function replaceAttr(html: string, attr: string, key: string, value: string) {
  const pattern = new RegExp(
    `(<meta[^>]*${attr}="${key}"[^>]*content=")[^"]*(")`,
    'i',
  )
  return html.replace(pattern, `$1${escapeHtml(value)}$2`)
}

function htmlForPage(template: string, path: PagePath) {
  const meta = pageMeta[path]
  const url = pageUrl(path)
  const titles = Object.fromEntries(
    pagePaths.map((pagePath) => [pagePath, pageMeta[pagePath].title]),
  )

  let html = template
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(meta.title)}</title>`,
  )
  html = html.replace(
    /(<link rel="canonical" href=")[^"]*(")/,
    `$1${url}$2`,
  )
  html = replaceAttr(html, 'name', 'description', meta.description)
  html = replaceAttr(html, 'property', 'og:title', meta.title)
  html = replaceAttr(html, 'property', 'og:description', meta.description)
  html = replaceAttr(html, 'property', 'og:url', url)
  html = replaceAttr(html, 'name', 'twitter:title', meta.title)
  html = replaceAttr(html, 'name', 'twitter:description', meta.description)
  html = html.replace(
    /var titles = \{[\s\S]*?\}/,
    `var titles = ${JSON.stringify(titles)}`,
  )
  html = html.replace(
    /<div id="root"><\/div>/,
    `<div id="root"></div>
    <noscript>
      <h1>${escapeHtml(meta.heading)}</h1>
      <p>${escapeHtml(meta.description)}</p>
    </noscript>`,
  )
  return html
}

function sitemapXml() {
  const urls = pagePaths
    .map((path) => {
      const page = pageMeta[path]
      return `  <url>
    <loc>${pageUrl(path)}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

function requestPath(url = '/') {
  try {
    return new URL(url, 'http://vite.local').pathname
  } catch {
    return '/'
  }
}

function spaStaticPages(): Plugin {
  let outDir = 'dist'

  return {
    name: 'spa-static-pages',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const indexPath = resolve(outDir, 'index.html')
      const template = readFileSync(indexPath, 'utf8')

      writeFileSync(indexPath, htmlForPage(template, '/'))

      for (const path of pagePaths) {
        if (path === '/') {
          continue
        }

        const dest = resolve(outDir, `${path.slice(1)}.html`)
        mkdirSync(dirname(dest), { recursive: true })
        writeFileSync(dest, htmlForPage(template, path))
      }

      writeFileSync(resolve(outDir, 'sitemap.xml'), sitemapXml())
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = requestPath(req.url)

        if (path.startsWith('/api') || path === '/') {
          next()
          return
        }

        if (path === '/index.html' || path === '/index') {
          res.statusCode = 301
          res.setHeader('Location', '/')
          res.end()
          return
        }

        if (path.endsWith('.html')) {
          const clean = path.replace(/\.html$/i, '')
          if (clean === '/404') {
            next()
            return
          }
          res.statusCode = 301
          res.setHeader('Location', clean)
          res.end()
          return
        }

        if (path !== '/' && path.endsWith('/')) {
          res.statusCode = 301
          res.setHeader('Location', path.replace(/\/+$/, ''))
          res.end()
          return
        }

        if (/\.[a-z0-9]+$/i.test(path)) {
          const file = resolve(outDir, path.replace(/^\/+/, ''))
          const rel = relative(outDir, file)
          if (rel.startsWith('..') || !existsSync(file)) {
            res.statusCode = 404
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            createReadStream(resolve(outDir, '404.html')).pipe(res)
            return
          }
          next()
          return
        }

        if (isPagePath(path)) {
          const file = resolve(outDir, `${path.slice(1)}.html`)
          res.statusCode = 200
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          createReadStream(file).pipe(res)
          return
        }

        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        createReadStream(resolve(outDir, '404.html')).pipe(res)
      })
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    spaStaticPages(),
  ],
  server: {
    proxy: {
      '/api': laravel,
    },
  },
  preview: {
    proxy: {
      '/api': laravel,
    },
  },
})
