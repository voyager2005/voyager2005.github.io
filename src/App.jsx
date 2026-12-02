import { useState, useEffect } from 'react'
import TypingText from './components/TypingText.jsx'
import IconLinks from './components/IconLinks.jsx'
import {
  profile,
  bio,
  experience,
  skills,
  publications,
  publicationsConfig,
  education,
  mentors,
  writings,
  projects,
} from './data/site.js'
import './App.css'

function getTabFromLocation() {
  const path = window.location.pathname
  const hash = window.location.hash
  if (path.includes('blog') || hash.includes('blog')) return 'blog'
  if (path.includes('experience') || hash.includes('experience')) return 'experience'
  if (path.includes('research') || path.includes('publications') || hash.includes('research')) {
    return 'research'
  }
  return 'home'
}

function renderAuthors(authors) {
  return authors.split(/(Akshat G|G\. Akshat)/g).map((part, i) =>
    part === 'Akshat G' || part === 'G. Akshat' ? (
      <strong key={i}>{part}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

function PaperItem({ pub }) {
  const primaryLink = pub.links && pub.links.length > 0 ? pub.links[0].href : null

  return (
    <article className="paper-card">
      <div className="paper-thumb-wrap">
        <img className="paper-thumb" src={pub.thumb} alt={pub.title} loading="lazy" />
      </div>
      <div className="paper-body">
        {primaryLink ? (
          <a href={primaryLink} className="paper-title" target="_blank" rel="noopener noreferrer">
            {pub.title}
          </a>
        ) : (
          <span className="paper-title">{pub.title}</span>
        )}
        <p className="paper-authors">{renderAuthors(pub.authors)}</p>
        <p className="paper-venue">
          <em>{pub.venue}</em>
        </p>
        {pub.links && pub.links.length > 0 && (
          <p className="paper-links">
            {pub.links.map((link, lIdx) => (
              <span key={lIdx}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
                {lIdx < pub.links.length - 1 ? ' / ' : ''}
              </span>
            ))}
          </p>
        )}
        {pub.blurb && <p className="paper-blurb">{pub.blurb}</p>}
      </div>
    </article>
  )
}

export default function App() {
  const [currentTab, setCurrentTab] = useState(getTabFromLocation)

  useEffect(() => {
    const handlePopState = () => setCurrentTab(getTabFromLocation())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleTabChange = (tab) => {
    setCurrentTab(tab)
    const routes = {
      home: '/',
      experience: '/experience.html',
      research: '/research.html',
      blog: '/blog.html',
    }
    window.history.pushState({}, '', routes[tab] || '/')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handleBioClick = (e) => {
    const navTarget = e.target.closest('a[data-nav]')
    if (navTarget) {
      e.preventDefault()
      handleTabChange(navTarget.getAttribute('data-nav'))
    }
  }

  const featuredPublications = publications.filter((p) => p.featured)

  return (
    <div className="app-shell">
      <header className="top-bar">
        <nav className="nav-links">
          <button
            className={`nav-link ${currentTab === 'home' ? 'nav-link-active' : ''}`}
            onClick={() => handleTabChange('home')}
          >
            home
          </button>
          <button
            className={`nav-link ${currentTab === 'experience' ? 'nav-link-active' : ''}`}
            onClick={() => handleTabChange('experience')}
          >
            industry experience
          </button>
          <button
            className={`nav-link ${currentTab === 'blog' ? 'nav-link-active' : ''}`}
            onClick={() => handleTabChange('blog')}
          >
            blog
          </button>
        </nav>
      </header>

      <main className="home">
        {currentTab === 'home' ? (
          <>
            <section className="bio-section">
              <div className="bio-text" onClick={handleBioClick}>
                <h1 className="brand-name">
                  <TypingText text={profile.name} />
                </h1>
                {bio.map((para, i) => (
                  <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
                ))}
              </div>

              <div className="bio-portrait">
                <img src={profile.photo} alt={profile.name} width="230" height="264" />
                <IconLinks />
              </div>
            </section>

            <section className="section" id="mentors">
              <h2 className="section-heading">mentors I'm grateful for</h2>
              <ul className="mentor-list">
                {mentors.map((mentor, idx) => (
                  <li key={idx}>
                    <strong>
                      <a
                        className="mentor-link"
                        href={mentor.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {mentor.name} ({mentor.org})
                      </a>
                    </strong>{' '}
                    {mentor.text}
                  </li>
                ))}
              </ul>
            </section>

            <section className="section" id="research">
              <h2 className="section-heading">research</h2>
              <p className="section-blurb">Selected publications.</p>
              <div className="paper-list">
                {featuredPublications.map((pub, idx) => (
                  <PaperItem key={idx} pub={pub} />
                ))}
              </div>
              <p className="section-more section-more-row">
                <button className="text-link-btn" onClick={() => handleTabChange('research')}>
                  see all {publications.length} publications →
                </button>
                <span className="sep">/</span>
                <a href={publicationsConfig.scholarUrl} target="_blank" rel="noopener noreferrer">
                  Google Scholar →
                </a>
              </p>
            </section>

            <section className="section" id="education">
              <h2 className="section-heading">education</h2>
              <article className="experience-card">
                {education.logo && (
                  <div className="experience-logo-wrap">
                    <img className="experience-logo" src={education.logo} alt={education.school} />
                  </div>
                )}
                <div className="experience-body">
                  <div className="plain-entry">
                    <div className="entry-head">
                      <div>
                        <p className="entry-role">{education.school}</p>
                        <p className="entry-org">
                          {education.degree} <span className="entry-loc">· {education.minor}</span>
                        </p>
                      </div>
                      <p className="entry-period">{education.period}</p>
                    </div>
                    <p className="plain-detail">{education.gpa}</p>
                    <p className="plain-detail">
                      Scholarship:{' '}
                      <a
                        href={education.scholarship.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {education.scholarship.label}
                      </a>
                    </p>
                  </div>

                  {education.undergradResearch && (
                    <div className="plain-entry plain-subentry">
                      <div className="entry-head">
                        <div>
                          <p className="entry-role">{education.undergradResearch.role}</p>
                          <p className="entry-org">
                            {education.undergradResearch.org}{' '}
                            <span className="entry-loc">
                              · Advisors: {education.undergradResearch.advisors}
                            </span>
                          </p>
                        </div>
                        <p className="entry-period">{education.undergradResearch.period}</p>
                      </div>
                      <p className="plain-detail">{education.undergradResearch.summary}</p>
                    </div>
                  )}
                </div>
              </article>
            </section>
          </>
        ) : currentTab === 'research' ? (
          <section className="section section-top" id="all-research">
            <p className="back-link-row">
              <button className="back-link" onClick={() => handleTabChange('home')}>
                ← back to home
              </button>
            </p>
            <h2 className="section-heading">research</h2>
            <p className="section-blurb">
              All publications and manuscripts across medical imaging, computer vision, and
              data-efficient machine learning.
            </p>
            <div className="paper-list">
              {publications.map((pub, idx) => (
                <PaperItem key={idx} pub={pub} />
              ))}
            </div>
            <p className="section-more">
              <a href={publicationsConfig.scholarUrl} target="_blank" rel="noopener noreferrer">
                see all on Google Scholar →
              </a>
            </p>
          </section>
        ) : currentTab === 'blog' ? (
          <>
            <p className="section-blurb blog-intro">
              Here are some casual projects and articles I have worked on.
            </p>
            <section className="section" id="writing">
              <h2 className="section-heading">writing</h2>
              <p className="section-blurb">
                Introductory articles and tutorials on machine learning and computer vision.
              </p>
              <div className="paper-list">
                {writings.map((write, idx) => (
                  <article className="paper-card" key={idx}>
                    <div className="paper-thumb-wrap paper-thumb-icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="var(--link)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <line x1="10" y1="9" x2="8" y2="9" />
                      </svg>
                    </div>
                    <div className="paper-body">
                      <a
                        href={write.pdfUrl}
                        className="paper-title"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {write.title}
                      </a>
                      <p className="paper-blurb">{write.description}</p>
                      <p className="paper-links">
                        <a href={write.pdfUrl} target="_blank" rel="noopener noreferrer">
                          [DOI / Zenodo]
                        </a>
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="section" id="projects">
              <h2 className="section-heading">projects</h2>
              <p className="section-blurb">
                Open-source software, engineering projects, and research tools.
              </p>
              <div className="paper-list">
                {projects.map((proj, idx) => (
                  <article className="paper-card" key={idx}>
                    <div className="paper-thumb-wrap paper-thumb-icon">
                      {proj.githubUrl && !proj.doiUrl ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="48"
                          height="48"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="var(--link)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="16 18 22 12 16 6" />
                          <polyline points="8 6 2 12 8 18" />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="48"
                          height="48"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="var(--link)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                      )}
                    </div>
                    <div className="paper-body">
                      <a
                        href={proj.githubUrl || proj.doiUrl}
                        className="paper-title"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {proj.title}
                      </a>
                      <p className="paper-blurb">{proj.description}</p>
                      <p className="paper-links">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ marginRight: '10px' }}
                          >
                            [GitHub]
                          </a>
                        )}
                        {proj.doiUrl && (
                          <a href={proj.doiUrl} target="_blank" rel="noopener noreferrer">
                            [DOI / Zenodo]
                          </a>
                        )}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            <section className="section section-top" id="experience">
              <h2 className="section-heading">industry experience</h2>
              <div className="experience-list">
                {experience.map((job, idx) => (
                  <article className="experience-card" key={idx}>
                    {job.logo && (
                      <div className="experience-logo-wrap">
                        <img
                          className={`experience-logo ${job.invertInDark ? 'invert-dark' : ''}`}
                          src={job.logo}
                          alt={job.org}
                        />
                      </div>
                    )}
                    <div className="experience-body">
                      <div className="entry-head">
                        <div>
                          <p className="entry-role">{job.role}</p>
                          <p className="entry-org">
                            {job.org} <span className="entry-loc">· {job.location}</span>
                          </p>
                          {(job.codeUrl || job.doiUrl) && (
                            <p className="paper-links" style={{ marginTop: '0.35rem', fontSize: '0.85rem' }}>
                              {job.codeUrl && (
                                <a
                                  href={job.codeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{ marginRight: '10px' }}
                                >
                                  [GitHub]
                                </a>
                              )}
                              {job.doiUrl && (
                                <a href={job.doiUrl} target="_blank" rel="noopener noreferrer">
                                  [DOI / Zenodo]
                                </a>
                              )}
                            </p>
                          )}
                        </div>
                        <p className="entry-period">{job.period}</p>
                      </div>
                      {job.points && job.points.length > 0 && (
                        <ul className="plain-list" style={{ marginTop: '0.5rem' }}>
                          {job.points.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="section" id="skills">
              <h2 className="section-heading">skills</h2>
              <div className="skill-grid">
                {skills.map((skill) => (
                  <div className="skill-row" key={skill.tag}>
                    <div className="skill-label">{skill.tag}</div>
                    <p className="skill-items">{skill.items}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
      </footer>
    </div>
  )
}
