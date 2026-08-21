import { email, githubUrl, linkedinUrl } from '../data/projects'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <header className="section-header">
        <p className="section-label">03 — Contact</p>
        <h2>Contact</h2>
      </header>
      <p className="section-lead">The fastest way to reach me is email, GitHub, or LinkedIn.</p>
      <div className="hero-actions contact-actions">
        <a href={`mailto:${email}`}>Email</a>
        <a href={githubUrl} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={linkedinUrl} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  )
}
