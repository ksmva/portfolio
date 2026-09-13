import { useState } from 'react'
import { FiCode, FiMonitor, FiZap, FiUser, FiFeather, FiAward, FiX, FiDownload, FiExternalLink } from 'react-icons/fi'
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiGithub,
  SiFigma,
  SiReactrouter,
  SiSwiper,
} from "react-icons/si";
import { FaRobot, FaGoogle, FaCode } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";
import { TbBrain, TbSparkles } from 'react-icons/tb'
import { useLanguage } from '../contexts/LanguageContext'
import StarField from './StarField'

export default function About() {
  const { t, lang } = useLanguage()
  const [showCertModal, setShowCertModal] = useState(false)
  const [activeCertTab, setActiveCertTab] = useState(0)

  const certificates = [
    {
      id: 'hackathon',
      title: 'Mars Hackathon 2026',
      sub: 'Kasimova Muslima · 16.08.2026',
      pdf: '/certificate.pdf',
      downloadName: 'Kasimova_Muslima_Mars_Hackathon_Sertifikat.pdf',
      issuer: 'Mars IT School'
    },
    {
      id: 'hackerrank',
      title: 'Frontend Developer (React)',
      sub: 'Muslima Kasimova · 09.09.2026',
      pdf: '/hackerrank_react_certificate.pdf',
      downloadName: 'Kasimova_Muslima_HackerRank_React_Certificate.pdf',
      issuer: 'HackerRank'
    }
  ]

  const cards = [
    { icon: <FiCode />, title: t.about.card1t, desc: t.about.card1d },
    { icon: <FiMonitor />, title: t.about.card2t, desc: t.about.card2d },
    { icon: <FiZap />, title: t.about.card3t, desc: t.about.card3d },
    { icon: <FiUser />, title: t.about.card4t, desc: t.about.card4d },
    { icon: <FiAward />, title: t.about.card5t, desc: t.about.card5d, isCert: true },
  ]

  const technologies = [
    { icon: <SiHtml5 color="#e34f26" />, label: 'HTML' },
    { icon: <SiCss color="#2965f1" />, label: 'CSS' },
    { icon: <SiJavascript color="#f7df1e" />, label: 'JavaScript' },
    { icon: <SiReact color="#61dafb" />, label: 'React' },
    { icon: <SiGithub />, label: 'GitHub' },
    { icon: <SiFigma color="#f24e1e" />, label: 'Figma' },
    { icon: <VscCode color="#007acc" />, label: 'VS Code' },
  ]

  const aiTools = [
    { icon: <FaRobot />, label: 'ChatGPT' },
    { icon: <FaGoogle color="#8e75f5" />, label: 'Gemini' },
    { icon: <TbBrain color="#d97757" />, label: 'Claude' },
    { icon: <SiGithub />, label: 'Copilot' },
    { icon: <TbSparkles color="#e63956" />, label: 'Antigravity AI' },
  ]

  const libraries = [
    { icon: <SiReactrouter color="#61dafb" />, label: 'React Router' },
    { icon: <FaCode color="#5a29e4" />, label: "Axios" },
    { icon: <FiZap />, label: 'React Hook Form' },
    { icon: <FiFeather />, label: 'React Icons' },
    { icon: <FiZap />, label: 'Lucide Icons' },
    { icon: <SiSwiper color="#6332f6" />, label: 'Swiper.js' },
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-intro">
            <span className="eyebrow">{t.about.eyebrow}</span>
            <h2 className="section-title">
              {t.about.title1} <span className="accent-text">{t.about.title2}</span>
            </h2>
            <p className="about-desc">{t.about.desc}</p>
          </div>

          <div className="about-cards">
            {cards.map((c) => (
              <div
                className={`about-card ${c.isCert ? 'about-card-cert' : ''}`}
                key={c.title}
                onClick={() => c.isCert && setShowCertModal(true)}
              >
                <StarField count={18} />
                <div className="about-card-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                {c.isCert && (
                  <span className="cert-badge-hint">
                    {lang === 'uz' ? "Ko'rish" : lang === 'ru' ? 'Открыть' : 'View'}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="tech-panel">
          <div className="tech-stars-container">
            {Array.from({ length: 50 }).map((_, i) => (
              <span
                key={i}
                className="tech-star"
                style={{
                  top: `${(i * 19 + 5) % 92}%`,
                  left: `${(i * 29 + 7) % 96}%`,
                  animationDelay: `${(i % 7) * 0.5}s`,
                  animationDuration: `${2 + (i % 5) * 0.7}s`,
                  width: i % 4 === 0 ? '2.5px' : i % 2 === 0 ? '1.8px' : '1px',
                  height: i % 4 === 0 ? '2.5px' : i % 2 === 0 ? '1.8px' : '1px',
                }}
              />
            ))}
          </div>

          <div className="tech-panel-content">
            <span className="eyebrow">{t.about.techEyebrow}</span>

            <p className="tech-group-label">{t.about.techLabel}</p>
            <div className="tech-row">
              {technologies.map((item) => (
                <div className="tech-chip" key={item.label}>
                  <span className="tech-chip-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <p className="tech-group-label">{t.about.aiLabel}</p>
            <div className="tech-row">
              {aiTools.map((item) => (
                <div className="tech-chip" key={item.label}>
                  <span className="tech-chip-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <p className="tech-group-label">
              {t?.about?.libLabel || "Libraries"}
            </p>
            <div className="tech-row">
              {libraries.map((item) => (
                <div className="tech-chip tech-chip-wide" key={item.label}>
                  <span className="tech-chip-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showCertModal && (
        <div className="cert-modal-overlay" onClick={() => setShowCertModal(false)}>
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-header">
              <div className="cert-modal-title">
                <FiAward className="cert-modal-award-icon" />
                <div>
                  <h3>{t.about.card5t}</h3>
                  <p className="cert-modal-sub">{certificates[activeCertTab].sub}</p>
                </div>
              </div>
              <button className="cert-modal-close" onClick={() => setShowCertModal(false)} aria-label="Close modal">
                <FiX />
              </button>
            </div>

            <div className="cert-modal-selector">
              {certificates.map((cert, idx) => (
                <button
                  key={cert.id}
                  className={`cert-selector-btn ${activeCertTab === idx ? 'active' : ''}`}
                  onClick={() => setActiveCertTab(idx)}
                >
                  <FiAward size={16} />
                  <span>{cert.title}</span>
                </button>
              ))}
            </div>

            <div className="cert-modal-body">
              <iframe
                key={certificates[activeCertTab].id}
                src={`${certificates[activeCertTab].pdf}#toolbar=0`}
                title="Certificate PDF"
                className="cert-iframe"
              />
            </div>
            <div className="cert-modal-footer">
              <a
                href={certificates[activeCertTab].pdf}
                download={certificates[activeCertTab].downloadName}
                className="btn btn-primary"
              >
                <FiDownload /> {lang === 'uz' ? 'Yuklab olish' : lang === 'ru' ? 'Скачать' : 'Download PDF'}
              </a>
              <a
                href={certificates[activeCertTab].pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <FiExternalLink /> {lang === 'uz' ? "Yangi oynada ochish" : lang === 'ru' ? 'Открыть в новой вкладке' : 'Open in New Tab'}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}