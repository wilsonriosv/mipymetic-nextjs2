'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-content">
          <Link href="/" className="logo">
            <span className="logo-icon">🚀</span>
            MyPiMeTIC
          </Link>
          
          <button 
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <Link href="/" onClick={() => setMenuOpen(false)}>Inicio</Link>
            <Link href="/#features" onClick={() => setMenuOpen(false)}>Características</Link>
            <Link href="/servicios" onClick={() => setMenuOpen(false)}>Servicios</Link>
            <Link href="/#about" onClick={() => setMenuOpen(false)}>Nosotros</Link>
            <Link href="/contacto" onClick={() => setMenuOpen(false)}>Contacto</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}