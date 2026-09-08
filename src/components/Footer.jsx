import { name, pitch, email, githubUrl, linkedinUrl } from '../data/projects'

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 6.75A2.75 2.75 0 0 1 5.75 4h12.5A2.75 2.75 0 0 1 21 6.75v10.5A2.75 2.75 0 0 1 18.25 20H5.75A2.75 2.75 0 0 1 3 17.25V6.75Zm2.75-.25a.25.25 0 0 0-.25.25v.32l6.5 4.22 6.5-4.22V6.75a.25.25 0 0 0-.25-.25H5.75Zm12.5 3.18-5.86 3.8a1.25 1.25 0 0 1-1.38 0L5 9.68v7.57c0 .14.11.25.25.25h12.5a.25.25 0 0 0 .25-.25V9.68Z"
      />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.94 8.5H3.75V20h3.19V8.5ZM5.34 3.5A1.84 1.84 0 1 0 5.35 7.18 1.84 1.84 0 0 0 5.34 3.5ZM20.25 20h-3.18v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V20H9.86V8.5h3.05v1.57h.04c.42-.8 1.46-1.65 3.01-1.65 3.22 0 3.82 2.12 3.82 4.87V20Z"
      />
    </svg>
  )
}

const pageLinks = [
  { href: '/#home', label: 'Home' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
  { href: '/#feedback', label: 'Message' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="footer-name" href="/#home">
            {name}
          </a>
          <p>{pitch}</p>
        </div>

        <nav className="footer-nav" aria-label="Page">
          <p className="footer-heading">On this page</p>
          <ul>
            {pageLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-connect">
          <p className="footer-heading">Connect</p>
          <ul className="footer-social">
            <li>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`}>
                <MailIcon />
                <span>Email</span>
              </a>
            </li>
            {linkedinUrl ? (
              <li>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} {name}
        </p>
        <a href="/#home">Back to top</a>
      </div>
    </footer>
  )
}
