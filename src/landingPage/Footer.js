import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const [showTop, setShowTop] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-copy">
            © {new Date().getFullYear()} <strong>Roshan Kumar Kanu</strong>. Built with React &amp; care.
          </p>
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <Link to="/project" className="nav-item-link p-0">Projects</Link>
            <Link to="/contact" className="nav-item-link p-0">Contact</Link>
            <a
              href="https://github.com/Roshankanu"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              style={{ width: 36, height: 36, fontSize: '0.95rem' }}
              aria-label="GitHub"
            >
              <i className="fa-brands fa-github" />
            </a>
            <a
              href="https://www.linkedin.com/in/roshan-kumar-kanu-222325rk"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              style={{ width: 36, height: 36, fontSize: '0.95rem' }}
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin-in" />
            </a>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          className="scroll-top-btn"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <i className="fa-solid fa-arrow-up" />
        </button>
      )}
    </>
  );
}

export default Footer;