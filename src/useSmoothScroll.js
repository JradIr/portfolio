import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function scrollOffset() {
  const pad = getComputedStyle(document.documentElement).scrollPaddingTop
  const value = Number.parseFloat(pad)
  return Number.isFinite(value) ? -value : 0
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
      const link = event.target.closest('a[href^="#"]')
      if (!link || event.defaultPrevented || event.button !== 0) return
      if (link.target && link.target !== '_self') return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const hash = link.getAttribute('href')
      if (!hash || hash === '#') return

      const id = decodeURIComponent(hash.slice(1))
      const target = document.getElementById(id)
      if (!target) return

      event.preventDefault()

      if (lenis) {
        lenis.scrollTo(target, { offset: scrollOffset(), lerp: 0.1 })
      } else {
        target.scrollIntoView({ behavior: 'auto', block: 'start' })
      }

      if (window.location.hash !== hash) {
        history.pushState(null, '', hash)
      }
    }

    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      lenis?.destroy()
    }
  }, [])
}
