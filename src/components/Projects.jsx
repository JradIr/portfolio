import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <header className="section-header">
        <p className="section-label">01 — Projects</p>
        <h2>Projects</h2>
      </header>
      <p className="section-lead">Shipped work you can open, click through, and read on GitHub.</p>
      <ul className="project-list">
        {projects
          .filter((project) => !project.comingSoon)
          .map((project) => (
          <li key={project.slug} className="project-card">
            {project.image ? (
              <div className="project-thumb">
                <img src={project.image} alt={`${project.title} interface`} />
              </div>
            ) : (
              <div className="project-thumb is-soon" aria-hidden="true">
                Coming soon
              </div>
            )}
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="project-tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="project-links">
              <a href={`/projects/${project.slug}`}>View more</a>
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live
                </a>
              ) : null}
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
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
