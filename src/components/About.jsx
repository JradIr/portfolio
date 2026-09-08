import { name } from '../data/projects'

const skills = [
  'React',
  'Django',
  'JavaScript',
  'HTML / CSS',
  'Python',
  'C#',
  'Vite',
  'JWT',
  'PostgreSQL',
  'Supabase',
  'Aiven',
  'Render',
  'Vercel',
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
            I’m {name}, a student who builds web apps and desktop tools for
            school and personal projects.
          </p>
          <p>
            A lot of my work is fullstack — React on the front, Django on the
            back. I’ve spent the most time on clinic systems: booking, staff
            dashboards, appointments, and billing.
          </p>
          <p>
            I’ve also shipped a C# inventory app and a JWT-protected capstone.
            I’m familiar with PostgreSQL, Supabase, and Aiven for databases, and
            I deploy on Render and Vercel. I want to keep finishing small
            projects and get better at frontend and APIs.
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
