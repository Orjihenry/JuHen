import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

function headerOffset() {
  const header = document.querySelector<HTMLElement>('header.header')
  return header ? header.getBoundingClientRect().height + 12 : 108
}

function scrollToId(id: string) {
  const target = document.getElementById(id)

  if (!target) {
    return false
  }

  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset()

  window.scrollTo({
    top: Math.max(0, top),
    left: 0,
    behavior: 'instant',
  })

  return true
}

export function useScrollToHash() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    const id = decodeURIComponent(hash.replace(/^#/, ''))

    if (!id) {
      window.scrollTo(0, 0)
      return
    }

    if (scrollToId(id)) {
      return
    }

    let cancelled = false
    let frame = 0
    let tries = 0

    const retry = () => {
      if (cancelled || scrollToId(id) || tries >= 40) {
        return
      }

      tries += 1
      frame = window.requestAnimationFrame(retry)
    }

    frame = window.requestAnimationFrame(retry)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
    }
  }, [pathname, hash])
}
