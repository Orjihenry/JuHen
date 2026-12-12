import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export const SITE_URL = 'https://juhencleaningservices.ca'

export const DEFAULT_DESCRIPTION =
  'JuHen Cleaning Services — residential, office, and Airbnb cleaning in St. John’s, Mount Pearl, Paradise, and nearby. Book a free estimate.'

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

export function usePageTitle(
  title: string,
  description = DEFAULT_DESCRIPTION,
  options?: { noindex?: boolean },
) {
  const { pathname } = useLocation()
  const noindex = options?.noindex === true

  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const canonical = `${SITE_URL}${path}`

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertLink('canonical', canonical)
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
