
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' }
  ]

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a
        href="#home"
        className="navbar-logo"
        onClick={() => setMenuOpen(false)}
      >
        Marlene<span>.</span>
      </a>

      <button
        className="nav-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen(previous => !previous)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul
        className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}
        id="primary-navigation"
      >
        {links.map(link => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
