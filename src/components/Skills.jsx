import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext.jsx'

const SKILLS = [
  { label: 'HTML & CSS', level: 90 },
  { label: 'JavaScript', level: 80 },
  { label: 'React', level: 70 },
  { label: 'Responsive / UI Design', level: 60 },
  { label: 'Git & GitHub', level: 66 },
]

export default function Skills() {
  const { t } = useLanguage()
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">{t.skills.eyebrow}</span>
          <h2 className="section-title">{t.skills.title}</h2>
        </div>

        <div className="skills-bars">
          {SKILLS.map((skill) => (
            <div className="skill-bar" key={skill.label}>
              <div className="skill-bar-top">
                <span>{skill.label}</span>
                <span className="skill-percent">{visible ? skill.level : 0}%</span>
              </div>
              <div className="skill-track">
                <div
                  className="skill-fill"
                  style={{ width: visible ? `${skill.level}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}