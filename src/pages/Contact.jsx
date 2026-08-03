import { useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "website"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Home</Link> / Contact
          </p>
          <h1>Let's build something together.</h1>
          <p className="lead">
            Open to backend/Spring Boot roles, AI-integration work, and WordPress projects —
            freelance or full-time.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="contact-avail">
            <span className="pulse" />
            Available for work · {profile.location}
          </div>

          <div className="contact-form-wrap">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </div>
              <div className="form-row">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>
              <div className="form-row">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the project or role..."
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Send message
              </button>
              <p className="form-note">
                Opens your email client with this message pre-filled. Swap this handler for
                Formspree, EmailJS, or your own API route if you'd rather submit directly.
              </p>
            </form>

            <div className="contact-side">
              <div className="stat-card">
                <div className="stat-label" style={{ marginBottom: "8px" }}>Direct links</div>
                <div className="contact-links">
                  <a href={`mailto:${profile.email}`}>Email ↗</a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                  <a className="fiverr" href={profile.fiverr} target="_blank" rel="noopener noreferrer">
                    Fiverr ↗
                  </a>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-num" style={{ fontSize: "1.1rem" }}>Backend &amp; AI</div>
                <div className="stat-label">
                  Java, Spring Boot, Python/ML integration — my primary focus right now.
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-num" style={{ fontSize: "1.1rem" }}>WordPress</div>
                <div className="stat-label">
                  Business sites, SEO, and performance work through Road Coderr.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
