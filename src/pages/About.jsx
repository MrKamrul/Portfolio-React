import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import { experience, stats } from "../data/experience";
import SectionHead from "../components/SectionHead";

export default function About() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Home</Link> / About
          </p>
          <h1>Systems that solve real problems.</h1>
          <p className="lead">
            The story behind two parallel skill sets — backend/AI engineering and production
            WordPress development — and how they grew together.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="about-grid">
            <div className="about-body">
              <p>
                I build software where <strong>structure meets intelligence</strong> —
                Java-based backend systems, Spring Boot applications, and AI-driven solutions,
                alongside modern web development with WordPress.
              </p>
              <p>
                Most recently I've been focused on the hard part of "AI applications": not
                training a model, but wiring it safely into a real system. That means Spring
                Boot handling validation and security while a Python ML model does the
                prediction work, talking to each other over REST and JSON.
              </p>
              <p>
                Alongside that, I've built multiple WordPress business sites through{" "}
                <strong>{profile.company}</strong>, working directly with clients on
                performance, SEO, and conversion-focused design.
              </p>
              <p>
                Currently finishing a {profile.degree} at {profile.university}, where coursework
                in Spring MVC, Spring Security, Database Management Systems, and Computer
                Networking shaped the backend track directly.
              </p>
              <p>
                I treat these as two disciplines that reinforce each other: WordPress work
                sharpens how I think about real users, performance, and shipping fast; backend
                and AI work sharpens how I think about correctness, security, and systems design.
              </p>
            </div>
            <div>
              {stats.map((s) => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <SectionHead
            eyebrow="Experience"
            title="Where I've worked & studied"
            desc="A mix of professional WordPress delivery and the academic backend/AI track running alongside it."
          />
          <div className="timeline">
            {experience.map((item) => (
              <div className={`tl-item ${item.track === "backend" ? "tl-circuit" : ""}`} key={item.role}>
                <span className="tl-date">{item.date}</span>
                <h3 className="tl-role">{item.role}</h3>
                <p className="tl-org">{item.org}</p>
                <p className="tl-desc">{item.desc}</p>
                <div className="tag-row">
                  {item.tags.map((t) => (
                    <span
                      className={`tag ${item.track === "backend" ? "" : "tag-signal"}`}
                      key={t}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cta-banner">
            <div>
              <h3>See how this plays out in real projects</h3>
              <p>Two dedicated showcases: backend &amp; AI engineering, and WordPress delivery.</p>
            </div>
            <Link to="/projects" className="btn btn-primary">
              View projects →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
