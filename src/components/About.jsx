import { FiCode, FiMonitor, FiZap, FiUser, FiFeather } from 'react-icons/fi'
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
import { FaRobot } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";

import {
  FaGoogle,
  FaCode,
} from "react-icons/fa";
import { TbBrain } from 'react-icons/tb'
import { useLanguage } from '../contexts/LanguageContext'

export default function About() {
  const { t } = useLanguage()
console.log(t);

  const cards = [
    { icon: <FiCode />, title: t.about.card1t, desc: t.about.card1d },
    { icon: <FiMonitor />, title: t.about.card2t, desc: t.about.card2d },
    { icon: <FiZap />, title: t.about.card3t, desc: t.about.card3d },
    { icon: <FiUser />, title: t.about.card4t, desc: t.about.card4d },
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
  ]

  // Diqqat: ikonkalar to'g'ri nomlarga mos qilib tuzatildi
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
              <div className="about-card" key={c.title}>
                <div className="about-card-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="tech-panel">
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
    </section>
  )
}