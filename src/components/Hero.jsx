import { FiArrowRight, FiChevronDown } from 'react-icons/fi'
import { useLanguage } from '../contexts/LanguageContext.jsx'

const CODE_LINES = [
  { n: 1, text: "import React from 'react';", cls: '' },
  { n: 2, text: '', cls: '' },
  { n: 3, text: 'function Developer() {', cls: '' },
  { n: 4, text: '  return (', cls: '' },
  { n: 5, text: '    <div className="developer">', cls: 'indent' },
  { n: 6, text: '      <h1>Building digital</h1>', cls: 'indent' },
  { n: 7, text: '      <span>experiences</span>', cls: 'indent' },
  { n: 8, text: '      with React', cls: 'indent' },
  { n: 9, text: '    </div>', cls: 'indent' },
  { n: 10, text: '  );', cls: '' },
  { n: 11, text: '}', cls: '' },
  { n: 12, text: '', cls: '' },
  { n: 13, text: 'export default Developer;', cls: '' },
]

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="star-field" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-greeting">{t.hero.greeting}</p>
          <h1 className="hero-name">
            {t.hero.name1} <span className="accent-text">{t.hero.name2}</span>
          </h1>
          <p className="hero-role">{t.hero.role}</p>
          <p className="hero-desc">{t.hero.desc}</p>
          <a
            href="#projects"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {t.hero.cta} <FiArrowRight />
          </a>
        </div>

        <div className="hero-art">
          <div className="orbit-ring" aria-hidden="true" />
          <span className="floating-badge badge-js">JS</span>
          <span className="floating-badge badge-css">CSS</span>
          <span className="floating-badge badge-html">HTML</span>
          <span className="floating-badge badge-react" aria-label="React">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.4" />
              <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
              <circle cx="12" cy="12" r="1.8" fill="currentColor" />
            </svg>
          </span>

          <div className="code-window">
            <div className="code-window-bar">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
            </div>
            <div className="code-window-body">
              {CODE_LINES.map((line) => (
                <div className="code-line" key={line.n}>
                  <span className="line-num">{line.n}</span>
                  <span className={`line-text ${line.cls}`}>{line.text || '\u00A0'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        className="scroll-cue"
        aria-label="Scroll down"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <FiChevronDown />
      </button>
    </section>
  )
}