import { name } from '../data/projects'
import CheckBand from './CheckBand'

const skills = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'HTML / CSS',
  'Vite',
  'Django',
  'Python',
  'C#',
  'JWT',
  'PostgreSQL',
  'Supabase',
  'Aiven',
  'Vercel',
  'Render',
]

export default function About() {
  return (
    <section id="about" className="section has-check">
      <CheckBand id="about-check" variant="about" />
      <header className="section-header">
        <p className="section-label">02 — About</p>
        <h2>About</h2>
      </header>
      <div className="about-grid">
        <div className="about-bio">
          <p>
            {name} — student fullstack developer, open to junior frontend or
            fullstack roles.
          </p>
          <p>
            Production web apps in React, Next.js, and Django: clinic systems
            for booking, staff dashboards, appointments, and billing, plus
            Forge, a gym tracker with a weekly plan and set logging. All live
            on Vercel.
          </p>
          <p>
            Data on PostgreSQL, Supabase, and Aiven. Deploys on Vercel and
            Render. Additional work includes a C# inventory app and a
            JWT-protected capstone. Current focus: frontend, APIs, and clear
            UI.
          </p>
        </div>
        <ul className="about-skills">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
