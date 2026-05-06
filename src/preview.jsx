import { useEffect } from "react"

function Preview({ name, about, skills, projects, photo, email, mobile,
  linkedin, github, template, setTemplate, setShowPreview }) {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="preview-wrapper">
      <div className="preview-controls">
        <button className="back-btn" onClick={() => setShowPreview(false)}>← Edit</button>
        <div className="template-switcher">
          {["classic", "card", "sidebar"].map((t) => (
            <button
              key={t}
              className={template === t ? "tmpl-btn active" : "tmpl-btn"}
              onClick={() => setTemplate(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <button className="pdf-btn" onClick={() => window.print()}>⬇ Download PDF</button>
      </div>

      <div className={`portfolio ${template}`}>

        <div className="hero">
          <div className="hero-left">
            {mobile && <div className="contact-item"><span className="contact-icon">📱</span><span>{mobile}</span></div>}
            {github && <div className="contact-item"><span className="contact-icon">💻</span><a href={`https://${github}`} target="_blank" rel="noreferrer">GitHub</a></div>}
          </div>
          <div className="hero-center">
            {photo
              ? <img src={photo} alt="Profile" className="profile-photo" />
              : <div className="profile-placeholder">{name ? name[0].toUpperCase() : "?"}</div>}
            <h1 className="portfolio-name">{name || "Your Name"}</h1>
            <p className="portfolio-tagline">Portfolio</p>
          </div>
          <div className="hero-right">
            {email && <div className="contact-item"><span className="contact-icon">✉️</span><a href={`mailto:${email}`}>{email}</a></div>}
            {linkedin && <div className="contact-item"><span className="contact-icon">🔗</span><a href={`https://${linkedin}`} target="_blank" rel="noreferrer">LinkedIn</a></div>}
          </div>
        </div>

        {template !== "sidebar" && (
          <>
            <div className="section">
              <h2 className="section-title">About Me</h2>
              <p className="section-text">{about || "No description provided."}</p>
            </div>
            <div className="section">
              <h2 className="section-title">Skills</h2>
              <div className="tags">
                {skills.length === 0
                  ? <p className="section-text">No skills added.</p>
                  : skills.map((skill, i) => <span key={i} className="tag">{skill}</span>)}
              </div>
            </div>
            <div className="section">
              <h2 className="section-title">Projects</h2>
              <div className="projects-grid">
                {projects.length === 0
                  ? <p className="section-text">No projects added.</p>
                  : projects.map((proj, i) => (
                    <div key={i} className="project-card">
                      <div className="project-number">0{i + 1}</div>
                      <h3 className="project-title">{proj.title || "Untitled"}</h3>
                      <p className="project-desc">{proj.description}</p>
                      {proj.link && <a href={proj.link.startsWith("http") ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer" className="project-link">View Project →</a>}
                    </div>
                  ))}
              </div>
            </div>
          </>
        )}

        {template === "sidebar" && (
          <div className="sections-wrapper">
            <div className="sidebar-left">
              <div className="section">
                <h2 className="section-title">About Me</h2>
                <p className="section-text">{about || "No description provided."}</p>
              </div>
              <div className="section">
                <h2 className="section-title">Skills</h2>
                <div className="tags">
                  {skills.length === 0
                    ? <p className="section-text">No skills.</p>
                    : skills.map((skill, i) => <span key={i} className="tag">{skill}</span>)}
                </div>
              </div>
            </div>
            <div className="sidebar-right">
              <div className="section">
                <h2 className="section-title">Projects</h2>
                <div className="projects-grid">
                  {projects.length === 0
                    ? <p className="section-text">No projects added.</p>
                    : projects.map((proj, i) => (
                      <div key={i} className="project-card">
                        <div className="project-number">0{i + 1}</div>
                        <h3 className="project-title">{proj.title || "Untitled"}</h3>
                        <p className="project-desc">{proj.description}</p>
                        {proj.link && <a href={proj.link.startsWith("http") ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer" className="project-link">View Project →</a>}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="portfolio-footer"><p>Built with Portfolio Builder ✨</p></div>
      </div>
    </div>
  );
}

export default Preview