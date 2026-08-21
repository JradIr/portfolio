import { useEffect, useState } from 'react'
import { name } from '../data/projects'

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

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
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
  }, [])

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
    <nav className="navbar">
      <a className="navbar-brand" href="#home" onClick={closeMenu}>
        {name}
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
      <ul
        id="navbar-menu"
        className={menuOpen ? 'navbar-links is-open' : 'navbar-links'}
      >
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : undefined}
              aria-current={active === item.id ? 'page' : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
