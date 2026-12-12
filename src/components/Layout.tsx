import { useEffect, useLayoutEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { services } from '../data'
import { useTheme } from '../useTheme'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'active' : undefined

function hashTargetId(hash: string) {
  const raw = hash.replace(/^#/, '')

  if (!raw) {
    return ''
  }

  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useLayoutEffect(() => {
    const id = hashTargetId(location.hash)

    if (!id) {
      window.scrollTo(0, 0)
      return
    }

    const header = document.querySelector<HTMLElement>('header.header')
    const offset = header ? header.getBoundingClientRect().height + 12 : 108

    const scrollToHash = () => {
      const target = document.getElementById(id)

      if (!target) {
        return false
      }

      window.scrollTo({
        top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset),
        left: 0,
        behavior: 'instant',
      })
      return true
    }

    if (scrollToHash()) {
      return
    }

    let cancelled = false
    let frame = 0
    let tries = 0

    const retry = () => {
      if (cancelled || scrollToHash() || tries >= 40) {
        return
      }

      tries += 1
      frame = window.requestAnimationFrame(retry)
    }

    frame = window.requestAnimationFrame(retry)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
    }
  }, [location.pathname, location.hash])

  return (
    <div className="site">
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap header-inner">
          <NavLink className="logo" to="/">
            <img
              className="logo-mark-img"
              src="/logo-mark.png"
              alt=""
              width="38"
              height="46"
            />
            <span className="logo-text">
              <span>JuHen Cleaning</span>
              <span>Services</span>
            </span>
          </NavLink>
          <nav className={`nav${menuOpen ? ' open' : ''}`} aria-label="Primary">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
            <NavLink to="/faq" className={navLinkClass}>
              FAQ
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
            <NavLink className="btn btn-primary nav-estimate" to="/estimate">
              Request a quote
            </NavLink>
          </nav>
          <div className="header-cta">
            {/* Restore when a business line is in place.
            <a className="phone" href="tel:+15551203480">
              (555) 120-3480
            </a>
            */}
            <NavLink className="btn btn-primary btn-header" to="/estimate">
              <span className="btn-label-full">Request a quote</span>
              <span className="btn-label-short">Quote</span>
            </NavLink>
            <button
              className="theme-toggle"
              type="button"
              aria-label={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              aria-pressed={theme === 'dark'}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 3v2M12 19v2M5 12H3M21 12h-2M6.2 6.2l1.4 1.4M16.4 16.4l1.4 1.4M6.2 17.8l1.4-1.4M16.4 7.6l1.4-1.4" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3a7 7 0 0 0 11.5 11.5Z" />
                </svg>
              )}
            </button>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <Outlet />

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <NavLink className="logo footer-logo" to="/">
                <img
                  className="logo-mark-img"
                  src="/logo-mark.png"
                  alt=""
                  width="56"
                  height="68"
                />
                <span className="logo-text">
                  <span>JuHen Cleaning</span>
                  <span>Services</span>
                </span>
              </NavLink>
              <p>
                Residential, commercial, and specialty cleaning for spaces that
                should feel looked after, without the extra burden on you.
              </p>
              <NavLink className="btn btn-primary" to="/estimate">
                Request a quote
              </NavLink>
            </div>
            <div>
              <h3>Quick links</h3>
              <nav className="footer-links" aria-label="Footer">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/services">Services</NavLink>
                <NavLink to="/faq">FAQ</NavLink>
                <NavLink to="/contact">Contact</NavLink>
              </nav>
            </div>
            <div>
              <h3>What We Do</h3>
              <nav className="footer-links" aria-label="Services">
                {services.map((service) => (
                  <NavLink to={`/services#${service.slug}`} key={service.slug}>
                    {service.title}
                  </NavLink>
                ))}
              </nav>
            </div>
            <div>
              <h3>Get In Touch</h3>
              <div className="footer-links">
                <span>St. John’s, NL</span>
                <span>Mon–Fri 9am–5pm</span>
                <span>Saturday by appointment</span>
                {/* Restore when a business line is in place.
                <a href="tel:+15551203480">(555) 120-3480</a>
                */}
                <a href="mailto:hello@juhencleaningservices.ca">
                  hello@juhencleaningservices.ca
                </a>
              </div>
            </div>
          </div>
          <div className="legal">
            <span className="legal-copy">
              © {new Date().getFullYear()} JuHen Cleaning Services. All rights
              reserved.
            </span>
            <nav className="legal-links" aria-label="Legal">
              <NavLink to="/privacy">Privacy Policy</NavLink>
              <NavLink to="/cookies">Cookie Policy</NavLink>
              <NavLink to="/terms">Terms of Use</NavLink>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
