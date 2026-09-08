import { name, pitch } from '../data/projects'

const shortName = name.split(' ')[0]

function HeroCheck() {
  return (
    <svg
      className="hero-check"
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="hero-check-pattern"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-8)"
        >
          <rect width="24" height="24" fill="transparent" />
          <rect width="12" height="12" fill="var(--accent)" />
          <rect x="12" y="12" width="12" height="12" fill="var(--accent)" />
        </pattern>
        <linearGradient
          id="hero-check-fade"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="1440"
          y2="0"
        >
          <stop offset="0" stop-color="#fff" stop-opacity="0" />
          <stop offset="0.16" stop-color="#fff" stop-opacity="1" />
          <stop offset="0.84" stop-color="#fff" stop-opacity="1" />
          <stop offset="1" stop-color="#fff" stop-opacity="0" />
        </linearGradient>
        <mask id="hero-check-mask">
          <rect x="-48" y="0" width="1536" height="420" fill="url(#hero-check-fade)" />
        </mask>
      </defs>
      <path
        fill="url(#hero-check-pattern)"
        mask="url(#hero-check-mask)"
        d="M-48 198
           C 260 118 470 286 720 208
           C 980 128 1190 278 1488 188
           L 1488 268
           C 1190 358 980 208 720 288
           C 470 366 260 198 -48 278
           Z"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <HeroCheck />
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
