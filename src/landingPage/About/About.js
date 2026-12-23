import React from 'react';
import { Link } from 'react-router-dom';
import ResumeBtn from '../ResumeBtn';

const HIGHLIGHTS = [
  { icon: 'fa-solid fa-layer-group', label: 'Specialty', value: 'MERN Stack (MVC)' },
  { icon: 'fa-solid fa-graduation-cap', label: 'Education', value: 'B.E. Computer Engineering' },
  { icon: 'fa-solid fa-location-dot', label: 'Location', value: 'Nepal' },
  { icon: 'fa-solid fa-briefcase', label: 'Open To', value: 'Internships, Jobs & Freelance' },
];

function About() {
  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">Get To Know Me</div>
          <h2 className="serviceHeading">
            About <span>Me</span>
          </h2>
        </div>

        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-5">
            <div className="about-img-wrap">
              <img
                src="/images/mine.png"
                className="about-img"
                alt="Roshan Kumar Kanu portrait"
              />
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text)', marginBottom: 14 }}>
              Passionate <span style={{ color: 'var(--accent)' }}>Full Stack Developer</span>
            </h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.75, fontSize: '1.02rem' }}>
              I&apos;m a dedicated Full Stack Developer specializing in the MERN stack (MongoDB, Express.js, React.js, and Node.js). I enjoy crafting modern, responsive, and scalable web applications that deliver smooth user experiences from database schema to polished interface.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.75, fontSize: '1.02rem' }}>
              With a strong foundation in Computer Engineering, problem-solving, and continuous learning, I focus on turning real-world ideas into clean, maintainable, and production-ready digital products.
            </p>

            <div className="about-highlights">
              {HIGHLIGHTS.map((item) => (
                <div className="about-highlight-item" key={item.label}>
                  <i className={item.icon} aria-hidden="true" />
                  <div>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex flex-wrap gap-3">
              <Link to="/contact" className="btn-accent">
                <i className="fa-solid fa-paper-plane" />
                <span>Contact Me</span>
              </Link>
              <ResumeBtn />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;