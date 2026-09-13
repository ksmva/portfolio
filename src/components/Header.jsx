import { useEffect, useRef, useState } from 'react'
import { FiSun, FiMoon, FiMenu, FiX, FiChevronDown } from 'react-icons/fi'
import { useTheme } from '../contexts/ThemeContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

const SECTIONS = ['home', 'about', 'skills', 'projects', 'contact']

export default function Header() {
  const { isDark, toggleTheme } = useTheme()
  const { lang, setLang, t, languages } = useLanguage()
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const langRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const handleNavClick = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); handleNavClick('home') }}>
          <img src="/logo.png" alt="K Logo" />
        </a>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          <ul>
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={active === id ? 'is-active' : ''}
                  onClick={(e) => { e.preventDefault(); handleNavClick(id) }}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <div className="lang-switch" ref={langRef}>
            <button
              className="lang-btn"
              onClick={() => setLangOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
            >
              {languages.find((l) => l.code === lang)?.label}
              <FiChevronDown size={14} />
            </button>
            {langOpen && (
              <ul className="lang-menu" role="listbox">
                {languages.map((l) => (
                  <li key={l.code}>
                    <button
                      className={l.code === lang ? 'is-active' : ''}
                      onClick={() => { setLang(l.code); setLangOpen(false) }}
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            <FiSun className="icon-sun" size={14} />
            <FiMoon className="icon-moon" size={14} />
            <span className={`toggle-knob ${isDark ? 'is-dark' : ''}`} />
          </button>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}