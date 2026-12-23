import React from 'react';

const PROJECTS = [
  {
    title: 'HoneyCrumb',
    category: 'Full-Stack',
    image: '/images/honeycrumb.png',
    alt: 'HoneyCrumb full-stack bakery website preview',
    description:
      'A full-stack bakery web application featuring an interactive product menu, category-based browsing, custom order support, and a smooth responsive experience.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    liveUrl: 'https://honey-crumb-rk.vercel.app/',
    codeUrl: 'https://github.com/Roshankanu/FUTURE_FS_03',
  },
  {
    title: 'LeadNest',
    category: 'Full-Stack',
    image: '/images/LeadNest.png',
    alt: 'LeadNest CRM application preview',
    description:
      'A full-stack CRM application designed to streamline lead management with authentication, role-based access, CRUD workflows, search, filtering, and analytics.',
    tech: ['MERN', 'JWT', 'RBAC', 'Analytics'],
    liveUrl: 'https://leadnest-rk.vercel.app/',
    codeUrl: 'https://github.com/Roshankanu/FUTURE_FS_02',
  },
  {
    title: 'Zerodha-Inspired Stock Trading',
    category: 'Full-Stack',
    image: '/images/zerodha.png',
    alt: 'Zerodha-inspired stock trading platform preview',
    description:
      'A full-stack stock trading platform featuring authentication, portfolio management, buy/sell transactions, and interactive market dashboards.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://zerodha-clone-rk.vercel.app/',
    codeUrl: 'https://github.com/Roshankanu/Full-Stack-Stock-Trading-Platform',
  },
  {
    title: 'WanderLust - Airbnb Your Home',
    category: 'Full-Stack',
    image: '/images/wanderLust.png',
    alt: 'WanderLust rental platform preview',
    description:
      'A full-stack Airbnb-inspired rental platform with property listings, user authentication, image uploads, location mapping, search, and filtering.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Maps'],
    liveUrl: 'https://wanderlust-airbnb-your-home.onrender.com/',
    codeUrl: 'https://github.com/Roshankanu/Wanderlust-Airbnb-Your-Home',
  },
  {
    title: 'TaskFlow - Smart Todo App',
    category: 'Frontend',
    image: '/images/todo.png',
    alt: 'TaskFlow smart todo application preview',
    description:
      'A responsive React.js task manager featuring priorities, categories, due dates, search, filtering, progress tracking, dark/light mode, and LocalStorage persistence.',
    tech: ['React', 'LocalStorage', 'CSS3'],
    liveUrl: 'https://smart-todo-app-rk.vercel.app/',
    codeUrl: 'https://github.com/Roshankanu/Smart-ToDo-App',
  },
  {
    title: 'CloudNest - Weather App',
    category: 'Frontend',
    image: '/images/weatherapp.png',
    alt: 'CloudNest weather application preview',
    description:
      'A responsive weather application providing real-time updates, city search, temperature metrics, and forecasts with a clean adaptive interface.',
    tech: ['React', 'REST API', 'Responsive'],
    liveUrl: 'https://weatherapp-rk.vercel.app/',
    codeUrl: 'https://github.com/Roshankanu/CloudNest-weather-app',
  },
  {
    title: 'Frontend Signup & Login Form',
    category: 'Frontend',
    image: '/images/signUp.png',
    alt: 'Frontend signup and login form preview',
    description:
      'A responsive React.js authentication UI featuring signup and login forms with input validation and a smooth mobile-friendly experience.',
    tech: ['React', 'Validation', 'UI/UX'],
    liveUrl: 'https://signup-login-form-rk.vercel.app/',
    codeUrl: 'https://github.com/Roshankanu/signup-login-form',
  },
  {
    title: 'Contact Form',
    category: 'Frontend',
    image: '/images/contactForm.png',
    alt: 'Responsive React contact form preview',
    description:
      'A responsive React.js contact form featuring client-side validation and a clean, modern layout optimized for usability across devices.',
    tech: ['React', 'Forms', 'CSS3'],
    liveUrl: 'https://contact-form-rk.vercel.app/',
    codeUrl: 'https://github.com/Roshankanu/Contact_Form',
  },
  {
    title: 'Lottery Game',
    category: 'Frontend',
    image: '/images/lottery.png',
    alt: 'React lottery game preview',
    description:
      'An interactive React.js lottery game demonstrating random number generation, winning conditions, state management, and dynamic UI updates.',
    tech: ['React', 'State', 'Game Logic'],
    liveUrl: 'https://lottery-game-rk.vercel.app/',
    codeUrl: 'https://github.com/Roshankanu/Lottery-Game',
  },
];

const CATEGORIES = ['All', 'Full-Stack', 'Frontend'];

export default function Project() {
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedProject, setSelectedProject] = React.useState(null);

  const filteredProjects = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        activeCategory === 'All' || project.category === activeCategory;
      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tech.some((t) => t.toLowerCase().includes(query));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  React.useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">Featured Work</div>
          <h2 className="serviceHeading">
            My <span>Projects</span>
          </h2>
          <p className="section-subtitle">
            Explore a collection of full-stack MERN applications and responsive React interfaces.
          </p>
        </div>

        <div className="project-toolbar">
          <div className="filter-pills">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="project-search">
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card p-5 text-center" style={{ color: 'var(--muted)' }}>
            No projects match your current filter. Try another keyword.
          </div>
        ) : (
          <div className="row g-4">
            {filteredProjects.map((project) => (
              <div className="col-12 col-md-6 col-lg-4" key={project.title}>
                <article className="glass-card project-card">
                  <div className="project-media">
                    <img src={project.image} alt={project.alt} loading="lazy" />
                    <span className="project-category-badge">{project.category}</span>
                  </div>

                  <div className="project-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="tech-tags">
                      {project.tech.map((t) => (
                        <span className="tech-tag" key={t}>{t}</span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-btn primary"
                      >
                        <i className="fa-solid fa-arrow-up-right-from-square" />
                        <span>Live</span>
                      </a>
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-btn"
                      >
                        <i className="fa-brands fa-github" />
                        <span>Code</span>
                      </a>
                      <button
                        type="button"
                        className="project-action-btn"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`View details for ${project.title}`}
                      >
                        <i className="fa-solid fa-expand" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="portfolio-modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="portfolio-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="portfolio-modal-media">
              <img src={selectedProject.image} alt={selectedProject.alt} />
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="portfolio-modal-body">
              <span className="timeline-period">{selectedProject.category}</span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>
                {selectedProject.title}
              </h3>
              <p style={{ color: 'var(--muted)', lineHeight: 1.7, marginBottom: 18 }}>
                {selectedProject.description}
              </p>

              <div className="tech-tags mb-4">
                {selectedProject.tech.map((t) => (
                  <span className="tech-tag" key={t}>{t}</span>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-3">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                  <span>Open Live Demo</span>
                </a>
                <a
                  href={selectedProject.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-accent"
                >
                  <i className="fa-brands fa-github" />
                  <span>View Source Code</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}