import { FiExternalLink, FiCloud, FiBookOpen, FiBox } from 'react-icons/fi'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function Projects() {
  const { t } = useLanguage()

  const projects = [
    {
      id: 'weather',
      title: t.projects.weatherT,
      desc: t.projects.weatherD,
      tags: ['JavaScript', 'HTML', 'CSS'],
      link: 'https://kasimovasweather.netlify.app/',
      preview: (
        <div className="preview-weather">
          <div className="preview-temp">26°C</div>
          <div className="preview-place">Tashkent · Clear Sky</div>
          <div className="preview-days">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => (
              <div key={d} className="preview-day">
                <span>{d}</span>
                <FiCloud />
                <span>25°</span>
              </div>
            ))}
          </div>
        </div>
      ),
      icon: <FiCloud />,
    },
    {
      id: 'course',
      title: t.projects.courseT,
      desc: t.projects.courseD,
      tags: ['React', 'API', 'TailwindCss'],
      link: 'https://emerald-self.vercel.app/',
      preview: (
        <div className="preview-course">
          <p>Learn new skills online with Emerald</p>
          <div className="preview-progress">
            <div className="preview-progress-fill" />
          </div>
        </div>
      ),
      icon: <FiBookOpen />,
    },
    {
      id: 'soon',
      title: t.projects.soonT,
      desc: t.projects.soonD,
      tags: [],
      link: null,
      preview: (
        <div className="preview-soon">
          <FiBox size={48} />
        </div>
      ),
      icon: <FiBox />,
    },
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">{t.projects.eyebrow}</span>
          <h2 className="section-title">{t.projects.title}</h2>
        </div>

        <div className="project-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.id}>
              <div className="project-preview">
                {p.preview}
              </div>
              <div className="project-body">
                <div className="project-body-top">
                  <h3>{p.title}</h3>
                  {p.link && (
                    <a href={p.link} aria-label={`Open ${p.title}`} className="project-link">
                      <FiExternalLink />
                    </a>
                  )}
                </div>
                <p>{p.desc}</p>
                {p.tags.length > 0 && (
                  <div className="project-tags">
                    {p.tags.map((tag) => (
                      <span key={tag} className="project-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="projects-more">
          <a href="#contact" className="btn btn-outline" onClick={(e) => {
            e.preventDefault()
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            {t.projects.more} <FiExternalLink />
          </a>
        </div>
      </div>
    </section>
  )
}