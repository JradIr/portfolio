import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <header className="section-header">
        <p className="section-label">01 — Projects</p>
        <h2>Projects</h2>
      </header>
      <p className="section-lead">Shipped work with live demos and source on GitHub.</p>
      <ul className="project-list">
        {projects
          .filter((project) => !project.comingSoon)
          .map((project) => (
          <li key={project.slug} className="project-card">
            {project.image ? (
              <div className="project-thumb">
                <img src={project.image} alt={`${project.title} interface`} />
              </div>
            ) : project.thumb === 'calculator' ? (
              <div className="project-thumb is-calc" aria-hidden="true">
                <div className="calc-preview">
                  <span className="calc-preview-screen">128 × 4</span>
                  <span>7</span>
                  <span>8</span>
                  <span>9</span>
                  <span>÷</span>
                  <span>4</span>
                  <span>5</span>
                  <span>6</span>
                  <span>×</span>
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>−</span>
                  <span>0</span>
                  <span>.</span>
                  <span>=</span>
                  <span>+</span>
                </div>
              </div>
            ) : project.thumb === 'snake' ? (
              <div className="project-thumb is-snake" aria-hidden="true">
                <div className="snake-preview">
                  {Array.from({ length: 48 }, (_, index) => {
                    const snake = new Set([18, 19, 20, 21, 29])
                    const food = 37
                    const kind = snake.has(index)
                      ? index === 29
                        ? 'is-head'
                        : 'is-body'
                      : index === food
                        ? 'is-food'
                        : ''
                    return <span key={index} className={kind} />
                  })}
                </div>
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
              {project.appUrl ? (
                <a className="project-cta" href={project.appUrl}>
                  {project.appLabel || 'Open'}
                </a>
              ) : (
                <a href={`/projects/${project.slug}`}>View more</a>
              )}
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
