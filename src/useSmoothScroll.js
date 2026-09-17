import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { goTo } from './usePath'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function scrollOffset() {
  const pad = getComputedStyle(document.documentElement).scrollPaddingTop
  const value = Number.parseFloat(pad)
  return Number.isFinite(value) ? -value : 0
}

function scrollToId(id, lenis) {
  const target = document.getElementById(id)
  if (!target) return

  if (lenis) {
    lenis.scrollTo(target, { offset: scrollOffset(), lerp: 0.1 })
    return
  }

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
}

export default function useSmoothScroll() {
  useEffect(() => {
    const reduced = prefersReducedMotion()
    const lenis = reduced
      ? null
      : new Lenis({
          autoRaf: true,
          lerp: 0.12,
          smoothWheel: true,
          syncTouch: false,
          wheelMultiplier: 0.9,
        })

    function onClick(event) {
      const link = event.target.closest('a[href]')
      if (!link || event.defaultPrevented || event.button !== 0) return
      if (link.target && link.target !== '_self') return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const href = link.getAttribute('href')
      if (!href) return

      const url = new URL(href, window.location.origin)
      if (url.origin !== window.location.origin) return

      const isProjectPage = url.pathname.startsWith('/projects/')
      const isCalculator =
        url.pathname === '/calculator' || url.pathname === '/calculator/'
      const isHome = url.pathname === '/' || url.pathname === ''
      if (!isProjectPage && !isCalculator && !isHome) return
      if (!url.hash && !isProjectPage && url.pathname === window.location.pathname) {
        return
      }

      event.preventDefault()
      const samePath = url.pathname === window.location.pathname
      goTo(`${url.pathname}${url.hash}`)

      requestAnimationFrame(() => {
        if (url.hash) {
          scrollToId(decodeURIComponent(url.hash.slice(1)), samePath ? lenis : null)
          return
        }
        window.scrollTo({ top: 0, behavior: 'auto' })
      })
    }

    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      lenis?.destroy()
    }
  }, [])
}
