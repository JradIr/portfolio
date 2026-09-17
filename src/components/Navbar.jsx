import { useEffect, useState } from 'react'
import { name } from '../data/projects'
import usePath from '../usePath'
import { isMiniAppPath } from '../miniApps'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

const sectionToNav = {
  home: 'home',
  projects: 'projects',
  about: 'about',
  contact: 'contact',
  feedback: 'contact',
}

const desktopQuery = '(min-width: 1200px)'

function LogoMark() {
  return (
    <svg className="navbar-logo" viewBox="0 0 32 32" aria-hidden="true">
      <g
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
        transform="translate(0.7 29.3) scale(0.38)"
      >
        <path d="M70.700-45.600Q70.700-40.850 68.525-36.950Q66.350-33.050 62.325-30.425Q58.300-27.800 52.700-26.800Q50.600-26.400 48.825-25.975Q47.050-25.550 45.225-25.250Q43.400-24.950 41.150-24.950Q37.800-24.950 35.075-25.400Q32.350-25.850 30.150-26.675Q27.950-27.500 26.200-28.650L26.450-33.150Q27.900-32.100 29.550-31.400Q31.200-30.700 33.175-30.375Q35.150-30.050 37.500-30.050Q43.950-30.050 47.600-33.750Q51.250-37.450 51.250-45.100Q51.250-51 49-55.550Q46.750-60.100 42.800-62.725Q38.850-65.350 33.750-65.350L30.550-65.350L30.550-8.500Q30.550-7.350 31.075-6.675Q31.600-6 32.700-5.550L35.300-4.950Q36.500-4.450 36.925-3.875Q37.350-3.300 37.350-2.350Q37.350 0 34.300 0L7.550 0Q6 0 5.250-0.650Q4.500-1.300 4.500-2.350Q4.500-4.250 6.550-4.950L9.100-5.550Q10.350-5.950 10.950-6.650Q11.550-7.350 11.550-8.500L11.550-61.650Q11.550-62.750 10.950-63.400Q10.350-64.050 9.100-64.450L6.550-65.050Q4.500-65.750 4.500-67.650Q4.500-68.750 5.250-69.375Q6-70 7.550-70L34.350-70Q45.950-70 54.075-66.925Q62.200-63.850 66.450-58.350Q70.700-52.850 70.700-45.600M49.650-7.900L39.150-27.050L57.500-29.100L69.950-8.350Q70.850-6.900 71.725-6.125Q72.600-5.350 73.950-4.900Q75.150-4.450 75.625-3.875Q76.100-3.300 76.100-2.350Q76.100-1.300 75.350-0.650Q74.600 0 73.050 0L49.450 0Q46.500 0 46.500-2.350Q46.500-2.950 46.800-3.400Q47.100-3.850 47.800-4.250L49-4.650Q50-5.200 50.200-5.875Q50.400-6.550 49.650-7.900" />
      </g>
    </svg>
  )
}

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const path = usePath()

  useEffect(() => {
    if (path.startsWith('/projects/') || isMiniAppPath(path)) {
      return undefined
    }
    const elements = Object.keys(sectionToNav)
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        const id = visible[0]?.target.id
        if (id && sectionToNav[id]) setActive(sectionToNav[id])
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2, 0.5, 1] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [path])

  useEffect(() => {
    const media = window.matchMedia(desktopQuery)

    function onViewport(event) {
      if (event.matches) setMenuOpen(false)
    }

    media.addEventListener('change', onViewport)
    return () => media.removeEventListener('change', onViewport)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    function onKey(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <nav className={menuOpen ? 'navbar is-menu-open' : 'navbar'}>
      <a
        className="navbar-brand"
        href="/#home"
        aria-label={name}
        onClick={closeMenu}
      >
        <LogoMark />
        <span className="navbar-brand-name">{name}</span>
      </a>
      <button
        className="navbar-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="navbar-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="visually-hidden">
          {menuOpen ? 'Close menu' : 'Open menu'}
        </span>
        <span className="navbar-toggle-bars" aria-hidden="true" />
      </button>
      <div
        id="navbar-menu"
        className={menuOpen ? 'navbar-menu is-open' : 'navbar-menu'}
      >
        <ul className="navbar-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`/#${item.id}`}
                className={active === item.id ? 'is-active' : undefined}
                aria-current={active === item.id ? 'page' : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
