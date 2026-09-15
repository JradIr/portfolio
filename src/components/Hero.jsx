import { name, pitch } from '../data/projects'
import CheckBand from './CheckBand'

const shortName = name.split(' ')[0]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <CheckBand id="hero-check" variant="hero" />
      <div className="hero-layout">
        <div className="hero-still">
          <img
            src="/generated-image.png"
            alt={name}
            width="640"
            height="800"
          />
        </div>
        <div className="hero-copy">
          <p className="hero-kicker">Available for work</p>
          <h1>{shortName}</h1>
          <p className="hero-pitch">{pitch}</p>
          <div className="hero-actions">
            <a href="/#projects">View projects</a>
            <a href="/#contact">Contact</a>
          </div>
        </div>
      </div>
    </section>
  )
}
