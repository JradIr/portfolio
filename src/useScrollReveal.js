import { useEffect } from 'react'

export default function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const sections = document.querySelectorAll('.section')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -10% 0px' },
    )

    sections.forEach((section) => {
      section.classList.add('will-reveal')
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])
}
