import { useEffect } from 'react'
import { projects } from '../data/projects'

export default function ProjectPage({ slug }) {
  const project = projects.find((item) => item.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <section className="section project-page">
        <p className="section-label">Project</p>
        <h2>Not found</h2>
        <p className="section-lead">That project isn’t on this site.</p>
        <a className="project-back" href="/#projects">
          Back to projects
        </a>
      </section>
    )
  }

  return (
    <section className="section project-page">
      <p className="section-label">Project</p>
      <h1>{project.title}</h1>
      {project.image ? (
        <div className="project-page-still">
          <img src={project.image} alt={`${project.title} interface`} />
        </div>
      ) : (
        <div className="project-page-still is-soon">Coming soon</div>
      )}
      <p className="section-lead">{project.summary || project.description}</p>
      {project.comingSoon ? (
        <p>This project is not live yet. It will be published here when it is ready.</p>
      ) : null}
      <ul className="project-tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="project-links">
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
        <a href="/#projects">Back to projects</a>
      </div>
    </section>
  )
}
