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

export default function Navbar() {
  const [active, setActive] = useState('home')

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

  return (
    <nav className="navbar">
      <a className="navbar-brand" href="#home">
        {name}
      </a>
      <ul className="navbar-links">
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : undefined}
              aria-current={active === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
