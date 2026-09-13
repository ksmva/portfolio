import { FiArrowUp } from 'react-icons/fi'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a
          href="#home"
          className="logo logo-small"
          onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }) }}
        >
          <img src="/logo.png" alt="K Logo" />
        </a>
        <p>© {year} Kasimova Muslima Dilmurodovna. {t.footer.rights}</p>
        <button
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <FiArrowUp />
        </button>
      </div>
    </footer>
  )
}