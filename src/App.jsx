import { useState } from "react";
import { profileData } from "./data/profileData";

function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div>
      {/* Top Glass Header */}
      <header className="top-header">
        <div className="nav-wrap">
          <a href="#top" className="logo-mark">
            <span className="logo-icon">GA</span>
            <span>{profileData.name}</span>
          </a>

          <nav className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            href={profileData.resumePath}
            download={profileData.resumeFileName}
            className="nav-cta"
          >
            Download Resume ↓
          </a>
        </div>
      </header>

      <main id="top" className="page-shell">
        {/* Bento Hero Section */}
        <section className="bento-hero">
          <div className="bento-card hero-main">
            <div className="status-tag">
              <span className="status-dot" />
              {profileData.status}
            </div>
            <h1>{profileData.name}</h1>
            <div className="hero-subtitle">
              {profileData.role} — {profileData.tagline}
            </div>
            <p className="hero-summary">{profileData.summary}</p>

            <div className="hero-buttons">
              <a
                href={profileData.resumePath}
                download={profileData.resumeFileName}
                className="btn-primary"
              >
                Download Resume (PDF) ↓
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                GitHub Profile ↗
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary"
              >
                {copied ? "✓ Email Copied" : "Copy Email"}
              </button>
            </div>
          </div>

          <aside className="bento-card profile-side">
            <div className="profile-top-row">
              <img
                src={profileData.avatarUrl}
                alt={profileData.name}
                className="profile-photo"
              />
              <div>
                <h2>{profileData.name}</h2>
                <div className="profile-loc">{profileData.location}</div>
              </div>
            </div>

            <div className="contact-rows">
              <a
                href={`mailto:${profileData.email}`}
                className="contact-pill-link"
              >
                <span>{profileData.email}</span>
                <span className="contact-pill-tag">Email</span>
              </a>
              <a
                href={`tel:${profileData.phoneRaw}`}
                className="contact-pill-link"
              >
                <span>{profileData.phone}</span>
                <span className="contact-pill-tag">Call</span>
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="contact-pill-link"
              >
                <span>github.com/adkineganesh101</span>
                <span className="contact-pill-tag">GitHub ↗</span>
              </a>
              <a
                href={profileData.resumePath}
                download={profileData.resumeFileName}
                className="contact-pill-link"
              >
                <span>Resume PDF (2 Pages)</span>
                <span className="contact-pill-tag">Save ↓</span>
              </a>
            </div>
          </aside>
        </section>

        {/* 4-Column Quick Facts */}
        <section className="facts-grid">
          {profileData.quickFacts.map((fact) => (
            <div key={fact.label} className="fact-box">
              <div className="fact-label">{fact.label}</div>
              <div className="fact-value">{fact.value}</div>
              <div className="fact-sub">{fact.sub}</div>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section id="experience" className="section-block">
          <div className="section-header">
            <div className="section-eyebrow">Career Track</div>
            <h2>Professional Experience</h2>
          </div>

          <div className="bento-card">
            <div className="exp-top">
              <div>
                <h3>{profileData.experience.role}</h3>
                <div className="exp-company">
                  {profileData.experience.company} •{" "}
                  {profileData.experience.location}
                </div>
              </div>
              <span className="period-badge">
                {profileData.experience.period}
              </span>
            </div>

            <ul className="clean-bullets">
              {profileData.experience.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="tags-wrap">
              {profileData.experience.tech.map((t) => (
                <span key={t} className="tech-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Key Enterprise Projects */}
        <section id="projects" className="section-block">
          <div className="section-header">
            <div className="section-eyebrow">Enterprise Systems</div>
            <h2>Key Projects</h2>
          </div>

          <div className="projects-grid">
            {profileData.projects.map((project) => (
              <article key={project.title} className="project-bento">
                <div>
                  <span className="project-pill">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <ul className="clean-bullets">
                    {project.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>

                <div className="tags-wrap">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="section-block">
          <div className="section-header">
            <div className="section-eyebrow">Capabilities</div>
            <h2>Technical Skills</h2>
          </div>

          <div className="skills-grid">
            {profileData.skillGroups.map((group) => (
              <div key={group.title} className="skill-card">
                <h3>{group.title}</h3>
                <div className="tags-wrap">
                  {group.items.map((skill) => (
                    <span key={skill} className="tech-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Core Competencies */}
        <section id="education" className="section-block">
          <div className="section-header">
            <div className="section-eyebrow">Background</div>
            <h2>Education &amp; Core Competencies</h2>
          </div>

          <div className="edu-grid">
            <div>
              {profileData.education.map((edu) => (
                <div key={edu.degree} className="edu-item">
                  <div className="edu-year">Graduated {edu.year}</div>
                  <h3>{edu.degree}</h3>
                  <div className="edu-inst">{edu.institution}</div>
                </div>
              ))}
            </div>

            <div className="skill-card">
              <h3>Core Competencies</h3>
              <div className="tags-wrap">
                {profileData.competencies.map((comp) => (
                  <span key={comp} className="tech-tag">
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recruiter CTA */}
        <section id="contact" className="cta-bento">
          <div>
            <h2>Interested in Working Together?</h2>
            <p>
              Download my full resume PDF or reach out directly via phone or
              email.
            </p>
          </div>
          <div className="cta-btns">
            <a
              href={profileData.resumePath}
              download={profileData.resumeFileName}
              className="btn-white"
            >
              Download Resume ↓
            </a>
            <a href={`mailto:${profileData.email}`} className="btn-glass">
              Email Me
            </a>
            <a href={`tel:${profileData.phoneRaw}`} className="btn-glass">
              {profileData.phone}
            </a>
          </div>
        </section>

        <footer className="footer-bar">
          {profileData.name} • Full Stack Developer • {profileData.location}
        </footer>
      </main>
    </div>
  );
}

export default App;