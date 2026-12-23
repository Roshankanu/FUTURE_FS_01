import React from 'react';

function Contact() {
  const [status, setStatus] = React.useState({ type: '', message: '' });
  const [submitting, setSubmitting] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('roshankr2223@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! We will get back to you within 12 hours.',
        });
        form.reset();
      } else {
        setStatus({
          type: 'error',
          message: result.message || 'Something went wrong. Please try again.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please email me directly at roshankr2223@gmail.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">Let&apos;s Connect</div>
          <h2 className="serviceHeading">
            Contact <span>Me</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind, a role to discuss, or just want to say hello? Drop a message below.
          </p>
        </div>

        <div className="contact-grid">
          <form onSubmit={handleSubmit} className="glass-card contact-card">
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>
              Get In Touch
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.94rem', marginBottom: 22 }}>
              Fill out the form and I&apos;ll respond as quickly as possible.
            </p>

            <input
              type="hidden"
              name="access_key"
              value="9e34a2c7-fc57-464c-afda-d200744b076b"
            />

            {status.message && (
              <div className={`contact-status ${status.type}`}>
                <i
                  className={`fa-solid ${
                    status.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'
                  }`}
                />
                <span>{status.message}</span>
              </div>
            )}

            <div className="form-grid-2">
              <div className="form-field mb-0">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  className="form-control-modern"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-field mb-0">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  className="form-control-modern"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-field mb-0">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  className="form-control-modern"
                  placeholder="Project inquiry"
                  required
                />
              </div>
              <div className="form-field mb-0">
                <label htmlFor="contact-topic">Topic</label>
                <select
                  id="contact-topic"
                  name="topic"
                  className="form-control-modern"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select topic
                  </option>
                  <option value="project">Project inquiry</option>
                  <option value="job">Job opportunity</option>
                  <option value="collab">Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                className="form-control-modern"
                placeholder="Tell me about your idea, timeline, or requirement..."
                required
              />
            </div>

            <button
              type="submit"
              className="btn-accent w-100"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <i className="fa-solid fa-paper-plane" />
                </>
              )}
            </button>
          </form>

          <aside>
            <div className="contact-banner">
              <span className="section-kicker mb-0">Open for Work</span>
              <h3>Available for freelance &amp; full-time opportunities</h3>
              <p>
                Whether you need a complete MERN application, a responsive React frontend, or a custom admin dashboard, let&apos;s build something impactful together.
              </p>
            </div>

            <div className="glass-card contact-card">
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', marginBottom: 16 }}>
                Quick Details
              </h4>

              <div className="contact-detail-row">
                <div className="contact-detail-left">
                  <div className="contact-detail-icon">
                    <i className="fa-solid fa-envelope" />
                  </div>
                  <div>
                    <span>Email</span>
                    <strong>roshankr2223@gmail.com</strong>
                  </div>
                </div>
                <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="contact-detail-row">
                <div className="contact-detail-left">
                  <div className="contact-detail-icon">
                    <i className="fa-solid fa-location-dot" />
                  </div>
                  <div>
                    <span>Location</span>
                    <strong>Nepal</strong>
                  </div>
                </div>
              </div>

              <div className="contact-detail-row mb-0">
                <div className="contact-detail-left">
                  <div className="contact-detail-icon">
                    <i className="fa-solid fa-clock" />
                  </div>
                  <div>
                    <span>Response Time</span>
                    <strong>Within 12 hours</strong>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Contact;