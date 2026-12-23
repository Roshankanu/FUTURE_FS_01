import React from 'react';
import { Link } from 'react-router-dom';
import ResumeBtn from '../ResumeBtn';

const ROLES = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'React Frontend Specialist',
  'Problem Solver',
];

const SOCIALS = [
  { href: 'https://www.facebook.com/rohan.kr.2223', icon: 'fa-brands fa-facebook-f', label: 'Facebook' },
  { href: 'https://www.instagram.com/roshankr2223/', icon: 'fa-brands fa-instagram', label: 'Instagram' },
  { href: 'https://www.linkedin.com/in/roshan-kumar-kanu-222325rk', icon: 'fa-brands fa-linkedin-in', label: 'LinkedIn' },
  { href: 'mailto:roshankr2223@gmail.com', icon: 'fa-solid fa-envelope', label: 'Email' },
  { href: 'https://github.com/Roshankanu', icon: 'fa-brands fa-github', label: 'GitHub' },
];

const STATS = [
  { value: '2+', label: 'Years Experience' },
  { value: '9+', label: 'Completed Projects' },
  { value: 'MERN', label: 'Core Tech Stack' },
  { value: '12h', label: 'Avg. Response Time' },
];

function Home() {
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [displayText, setDisplayText] = React.useState('');
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const speed = isDeleting ? 42 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else if (!isDeleting && displayText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-7 order-2 order-lg-1">
            <div className="availability-pill">
              <span className="pulse-dot" />
              Available for full-time &amp; freelance work
            </div>

            <p className="mb-2" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '1.1rem' }}>
              Hello, I&apos;m
            </p>
            <h1 className="hero-title">Roshan Kumar Kanu</h1>
            <h2 className="hero-role">
              And I&apos;m a{' '}
              <span style={{ color: 'var(--accent)' }}>{displayText}</span>
              <span className="typing-cursor">|</span>
            </h2>

            <p className="hero-desc">
              I transform ideas into fast, responsive, and scalable web applications. With 2+ years of hands-on experience in the MERN stack, I blend clean UI engineering with reliable backend architecture.
            </p>

            <div className="social-row">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="social-icon-btn"
                  aria-label={social.label}
                  title={social.label}
                >
                  <i className={social.icon} />
                </a>
              ))}
            </div>

            <div className="hero-cta-group">
              <Link to="/project" className="btn-accent">
                <span>View Projects</span>
                <i className="fa-solid fa-arrow-right" />
              </Link>
              <ResumeBtn />
            </div>
          </div>

          <div className="col-12 col-lg-5 order-1 order-lg-2">
            <div className="hero-visual-wrap">
              <div className="hero-ring">
                <img
                  className="hero-img"
                  src="/images/my.jpeg"
                  alt="Roshan Kumar Kanu"
                />
              </div>

              <div className="hero-float-badge top">
                <i className="fa-brands fa-react" style={{ color: 'var(--accent)', fontSize: '1.25rem' }} />
                <span>React &amp; MERN</span>
              </div>

              <div className="hero-float-badge bottom">
                <i className="fa-solid fa-code" style={{ color: '#a78bfa', fontSize: '1.1rem' }} />
                <span>Clean MVC Code</span>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-strip">
          {STATS.map((stat) => (
            <div className="glass-card stat-tile" key={stat.label}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;