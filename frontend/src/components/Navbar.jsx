import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'
import { Arrow } from './Icons.jsx'
import { NAV_LINKS } from '../data/navigation.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const isActive = (to) => {
    const [path, h] = to.split('#')
    if (h) return pathname === (path || '/') && hash === `#${h}`
    return pathname === path && !(path === '/' && hash)
  }

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/"><img src={logo} alt="Liaxon Consulting" className="nav-logo" /></Link>
      <button className={`burger ${open ? 'x' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {NAV_LINKS.map((l) => (<Link key={l.label} to={l.to} className={isActive(l.to) ? 'active' : ''}>{l.label}</Link>))}
        <Link to="/contact" className="pill">Get in Touch <span className="circ"><Arrow /></span></Link>
      </nav>
    </header>
  )
}
