import { useEffect, useState } from 'react'

export default function usePath() {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    function sync() {
      setPath(window.location.pathname)
    }

    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  return path
}

export function goTo(href) {
  const url = new URL(href, window.location.origin)
  window.history.pushState({}, '', `${url.pathname}${url.hash}`)
  window.dispatchEvent(new PopStateEvent('popstate'))
}
