'use client'

import { useState, useEffect } from 'react'

const links = [
  { href: '#about',       label: 'About' },
  { href: '#research',    label: 'Research' },
  { href: '#education',   label: 'Education' },
  { href: '#skills',      label: 'Skills' },
  { href: '#projects',    label: 'Projects' },
  { href: '#experience',  label: 'Experience' },
  { href: '#personal',    label: 'Personal' },
  { href: '#contact',     label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.1rem 4rem',
        background: scrolled ? 'rgba(var(--bg-rgb),0.95)' : 'rgba(var(--bg-rgb),0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
        transition: 'background 0.3s',
      }}
    >
      {/* Logo */}
      <a
        href="#hero"
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: '2.2rem',
          fontWeight: 700,
          color: 'var(--rose)',
          textDecoration: 'none',
        }}
      >
        Papry ✿
      </a>

      {/* Desktop links */}
      <ul
        style={{
          display: 'flex',
          gap: '2rem',
          listStyle: 'none',
        }}
        className="nav-desktop"
      >
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              style={{
                color: 'var(--brown)',
                textDecoration: 'none',
                fontSize: '17px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                transition: 'color 0.25s',
                position: 'relative',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--rose)')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--brown)')}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '1.4rem',
          color: 'var(--rose)',
        }}
        className="nav-mobile-btn"
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'var(--cream)',
            borderBottom: '1px solid var(--border)',
            padding: '1.5rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: 'var(--brown)',
                textDecoration: 'none',
                fontSize: '18px',
                fontWeight: 700,
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 1200px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
