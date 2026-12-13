import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  DEFAULT_DESCRIPTION,
  SITE_URL,
  pageMeta,
  type PagePath,
} from './pagePaths'

export { DEFAULT_DESCRIPTION, SITE_URL }

const OG_IMAGE = `${SITE_URL}/hero-home.webp`

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string,
) {
  const selector = `meta[${attr}="${key}"]`
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)

  if (!(element instanceof HTMLLinkElement)) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }

  element.setAttribute('href', href)
}

export function useRouteMeta(path: PagePath) {
  const page = pageMeta[path]
  usePageTitle(page.title, page.description)
}

export function usePageTitle(
  title: string,
  description = DEFAULT_DESCRIPTION,
  options?: { noindex?: boolean },
) {
  const { pathname } = useLocation()
  const noindex = options?.noindex === true

  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const canonical = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')

    if (noindex) {
      document.head.querySelector('link[rel="canonical"]')?.remove()
    } else {
      upsertLink('canonical', canonical)
    }
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:locale', 'en_CA')
    upsertMeta('property', 'og:site_name', 'JuHen Cleaning Services')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', OG_IMAGE)
    upsertMeta(
      'property',
      'og:image:alt',
      'JuHen Cleaning Services on the Northeast Avalon, Newfoundland',
    )
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', OG_IMAGE)
  }, [title, description, pathname, noindex])
}
