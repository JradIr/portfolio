import { name } from '../data/projects'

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
    <section id="about" className="section">
      <header className="section-header">
        <p className="section-label">02 — About</p>
        <h2>About</h2>
      </header>
      <div className="about-grid">
        <div className="about-bio">
          <p>
            I’m {name}, a student fullstack developer looking for a junior
            frontend or fullstack role.
          </p>
          <p>
            I build production web apps with React, Next.js, and Django. That
            includes clinic systems — booking, staff dashboards, appointments,
            and billing — and Forge, a gym tracker with a weekly plan and set
            logging, all live on Vercel.
          </p>
          <p>
            I use PostgreSQL, Supabase, and Aiven for data, and I deploy on
            Vercel and Render. I also shipped a C# inventory app and a
            JWT-protected capstone. I want to keep shipping and get stronger at
            frontend, APIs, and clear UI.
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
