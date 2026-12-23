import React from 'react';
import { Link } from 'react-router-dom';

const SERVICES = [
  {
    icon: 'fa-solid fa-layer-group',
    title: 'Full Stack Web Development',
    description:
      'Build complete web applications using MongoDB, Express.js, React.js, and Node.js with scalable MVC architecture and modern UI.',
    link: 'https://www.geeksforgeeks.org/blogs/what-is-full-stack-development/',
  },
  {
    icon: 'fa-solid fa-code',
    title: 'Frontend Development',
    description:
      'Create responsive, accessible, and interactive user interfaces using React.js, Bootstrap, Tailwind CSS, HTML5, CSS3, and JavaScript.',
    link: 'https://www.geeksforgeeks.org/blogs/front-end-development/',
  },
  {
    icon: 'fa-solid fa-server',
    title: 'Backend & API Development',
    description:
      'Develop secure RESTful APIs, middleware pipelines, and reliable server-side logic using Node.js and Express.js.',
  },
  {
    icon: 'fa-solid fa-database',
    title: 'Database Design & Management',
    description:
      'Design and manage MongoDB and MySQL databases with clean schemas, indexing, relationships, and efficient querying.',
  },
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'Authentication & Security',
    description:
      'Implement JWT authentication, role-based access control (RBAC), password hashing, and protected routes.',
  },
  {
    icon: 'fa-solid fa-cart-shopping',
    title: 'E-Commerce Development',
    description:
      'Build online storefronts with product catalogs, category filtering, shopping carts, and order management workflows.',
  },
  {
    icon: 'fa-solid fa-chart-line',
    title: 'Dashboard & Admin Panels',
    description:
      'Create data-rich admin dashboards with analytics charts, user management, status tracking, and responsive tables.',
  },
  {
    icon: 'fa-solid fa-cloud-arrow-up',
    title: 'Deployment & Maintenance',
    description:
      'Deploy full-stack apps on Vercel, Render, and MongoDB Atlas with ongoing updates, bug fixes, and environment security.',
  },
  {
    icon: 'fa-solid fa-gauge-high',
    title: 'Performance Optimization',
    description:
      'Optimize web apps for faster load times, clean asset handling, SEO readiness, and smooth cross-device performance.',
  },
];

function Services() {
  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">What I Offer</div>
          <h2 className="serviceHeading">
            My <span>Services</span>
          </h2>
          <p className="section-subtitle">
            End-to-end engineering services tailored for modern web products, business dashboards, and responsive interfaces.
          </p>
        </div>

        <div className="row g-4">
          {SERVICES.map((service) => (
            <div className="col-12 col-md-6 col-lg-4" key={service.title}>
              <div className="glass-card service-card">
                <div className="service-icon-box">
                  <i className={service.icon} aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.link ? (
                  <a
                    href={service.link}
                    className="service-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Learn More</span>
                    <i className="fa-solid fa-arrow-right" />
                  </a>
                ) : (
                  <Link to="/contact" className="service-link">
                    <span>Discuss a Project</span>
                    <i className="fa-solid fa-arrow-right" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;