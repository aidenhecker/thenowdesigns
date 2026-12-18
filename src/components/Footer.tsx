import { Link } from 'react-router-dom'
import HashLink from './HashLink'

export default function Footer() {
  const yr = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <Link to="/" className="footer-brand">
              <img className="footer-logo" src="/img/logo-wordmark.png" alt="The Now Designs" />
            </Link>
            <p className="footer__big" style={{ marginTop: 24 }}>
              Short-form content.<br /><em>Made to be watched.</em>
            </p>
          </div>
          <div className="footer__links">
            <Link to="/services/">Services</Link>
            <Link to="/about/">About</Link>
            <Link to="/work/">Work</Link>
            <HashLink to="/#contact">Start a project</HashLink>
          </div>
        </div>
        <div className="footer__bot">
          <span>© {yr} The Now Designs. Fairly normal designs, with a cherry on top.</span>
          <span className="footer__legal">
            <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> ·{' '}
            <a
              href="https://www.instagram.com/thenowdesigns"
              target="_blank"
              rel="noopener"
              aria-label="The Now Designs on Instagram"
            >
              Instagram
            </a>
          </span>
          <a href="mailto:venditurex@gmail.com">venditurex@gmail.com</a>
        </div>
      </div>
    </footer>
  )
}
