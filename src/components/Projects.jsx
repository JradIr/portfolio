import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <header className="section-header">
        <p className="section-label">01 — Projects</p>
        <h2>Projects</h2>
      </header>
      <p className="section-lead">School and personal work I’m building with.</p>
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.title} className="project-card">
            {project.image ? (
              <div className="project-thumb">
                <img src={project.image} alt={`${project.title} interface`} />
              </div>
            ) : null}
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="project-tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="project-links">
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live
                </a>
              ) : null}
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
