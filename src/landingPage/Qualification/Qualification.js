import React from 'react';

const QUALIFICATIONS = [
  {
    period: 'Bachelor Degree',
    institution: 'Purwanchal Engineering Campus (IOE - ERC)',
    degree: 'Bachelor in Computer Engineering',
    description:
      'Studying core engineering concepts including Software Development, Computer Networks, DSA, Databases, Distributed Systems, and Web Technologies.',
    link: 'https://www.ioepc.edu.np/',
    linkLabel: 'Visit Campus',
  },
  {
    period: 'Higher Secondary (+2)',
    institution: 'Om National Academy',
    degree: '+2 Science',
    description:
      'Completed higher secondary education with a focus on Physics, Mathematics, and foundational computing.',
    link: 'https://omnational.com.np/',
    linkLabel: 'More About It',
  },
  {
    period: 'Secondary School',
    institution: 'Sesame International Secondary School',
    degree: 'Up to SEE',
    description:
      'Built strong academic fundamentals in mathematics, science, and analytical problem-solving.',
    link: 'https://www.facebook.com/sesameinternationalschool/',
    linkLabel: 'More About It',
  },
];

function Qualification() {
  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">Academic Journey</div>
          <h2 className="serviceHeading">
            My <span>Qualification</span>
          </h2>
          <p className="section-subtitle">
            My educational background in Computer Engineering and Science.
          </p>
        </div>

        <div className="timeline">
          {QUALIFICATIONS.map((item, index) => (
            <div
              key={item.institution}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="glass-card timeline-card">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.institution}</h3>
                <div className="degree">{item.degree}</div>
                <p>{item.description}</p>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-accent"
                  style={{ padding: '8px 16px', fontSize: '0.86rem' }}
                >
                  <span>{item.linkLabel}</span>
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Qualification;