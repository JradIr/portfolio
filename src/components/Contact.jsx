import { email, githubUrl, linkedinUrl } from '../data/projects'
import CheckBand from './CheckBand'

export default function Contact() {
  return (
    <section id="contact" className="section has-check">
      <CheckBand id="contact-check" variant="contact" />
      <header className="section-header">
        <p className="section-label">03 — Contact</p>
        <h2>Contact</h2>
      </header>
      <p className="section-lead">
        For roles or freelance work, email is best:{' '}
        <a href={`mailto:${email}`}>{email}</a>
      </p>
      <div className="hero-actions contact-actions">
        <a href={`mailto:${email}`}>Email</a>
        <a href={githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  )
}
