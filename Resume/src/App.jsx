import { Fragment } from 'react'
import './App.css'
import { RESUME_DATA } from './data/resumeData'

function App() {
  const { personal, skills, certifications, experience, education } = RESUME_DATA

  return (
    <div className="page">
      <div className="action-bar">
        <button type="button" className="print-btn" onClick={() => window.print()}>
          Print / Save PDF
        </button>
      </div>

      <main className="resume">
        <header className="resume-header">
          <h1 className="resume-name">{personal.name}</h1>
          <p className="resume-role">{personal.role}</p>

          <div className="contact-row">
            <span>{personal.phone}</span>
            <span className="sep" aria-hidden="true">&bull;</span>
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
            <span className="sep" aria-hidden="true">&bull;</span>
            <span>{personal.location}</span>
            {personal.portfolio && (
              <>
                <span className="sep" aria-hidden="true">&bull;</span>
                <a href={personal.portfolio.url} target="_blank" rel="noreferrer">
                  {personal.portfolio.label}
                </a>
              </>
            )}
          </div>

          {personal.links?.length > 0 && (
            <div className="contact-row">
              {personal.links.map((link, index) => (
                <Fragment key={link.label}>
                  {index > 0 && <span className="sep" aria-hidden="true">&bull;</span>}
                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </Fragment>
              ))}
            </div>
          )}
        </header>

        <section className="resume-section" aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="section-heading">Professional Summary</h2>
          <p className="summary-text">{personal.summary}</p>
        </section>

        <section className="resume-section" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="section-heading">Technical Skills</h2>
          <div className="skills-list">
            {skills.map((skill) => (
              <div className="skills-row" key={skill.category}>
                <span className="skills-label">{skill.category}:</span>
                <span>{skill.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="cert-heading">
          <h2 id="cert-heading" className="section-heading">Certifications &amp; Achievements</h2>
          <ul className="bullet-list">
            {certifications.map((cert) => (
              <li key={cert.title}>
                <strong>{cert.title}:</strong> {cert.issuer} &bull; {cert.meta}
              </li>
            ))}
          </ul>
        </section>

        <section className="resume-section" aria-labelledby="exp-heading">
          <h2 id="exp-heading" className="section-heading">Projects &amp; Technical Experience</h2>
          {experience.map((exp) => (
            <article className="entry" key={exp.title}>
              <div className="entry-header">
                <h3 className="entry-title">{exp.title}</h3>
                <span className="entry-meta">{exp.period}</span>
              </div>
              <div className="entry-sub">
                <span>
                  <strong className="entry-role">{exp.role}</strong>
                  <span aria-hidden="true"> &bull; </span>
                  <span className="entry-stack">{exp.stack}</span>
                </span>
                {exp.link && (
                  <a href={exp.link} target="_blank" rel="noreferrer" className="entry-link">
                    {exp.link.replace(/^https?:\/\//, '')}
                  </a>
                )}
              </div>
              <ul className="bullet-list">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="resume-section" aria-labelledby="edu-heading">
          <h2 id="edu-heading" className="section-heading">Education</h2>
          {education.map((edu) => (
            <article className="entry" key={`${edu.institution}-${edu.degree}`}>
              <div className="entry-header">
                <h3 className="entry-title">{edu.institution}</h3>
                <span className="entry-meta">{edu.location}</span>
              </div>
              <div className="entry-sub">
                <span className="entry-degree">{edu.degree}</span>
                <span className="entry-meta">{edu.period}</span>
              </div>
              {edu.id && <p className="edu-id">ID: {edu.id}</p>}
              <p className="entry-details">{edu.details}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

export default App
