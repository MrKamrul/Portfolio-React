import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import { coreStack } from "../data/skills";
import { backendProjects, wordpressProjects } from "../data/projects";
import Pipeline from "../components/Pipeline";
import ProjectCard from "../components/ProjectCard";
import SectionHead from "../components/SectionHead";

export default function Home() {
  const featuredBackend = backendProjects.find((p) => p.featured);
  const featuredWordpress = wordpressProjects.find((p) => p.featured);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="avatar">
            <img
              src="/images/profile.jpg"
              alt={profile.name}
              onLoad={(e) => {
                e.currentTarget.style.display = "block";
                e.currentTarget.nextElementSibling.style.display = "none";
              }}
              onError={(e) => (e.currentTarget.style.display = "none")}
              style={{ display: "none" }}
            />
            <div className="avatar-fallback">{profile.initials}</div>
          </div>
          <div>
            <p className="eyebrow">{profile.location} · Available for work</p>
            <h1 className="hero-title">
              I connect backend engineering with <em>intelligent systems.</em>
            </h1>
            <p className="hero-sub">{profile.heroSub}</p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-primary">
                View my work
              </Link>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                GitHub ↗
              </a>
              <a href={profile.fiverr} target="_blank" rel="noopener noreferrer" className="btn btn-fiverr">
                Hire me on Fiverr ↗
              </a>
            </div>
          </div>
        </div>

        <div className="wrap">
          <Pipeline />
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <SectionHead
            eyebrow="Two tracks, one engineer"
            title="Backend & AI engineering, plus production WordPress work"
            desc="I split my work into two lanes on purpose: deep backend/AI systems built with Java, Spring Boot, and Python, and client-facing WordPress sites shipped through Road Coderr. Each has its own dedicated showcase."
          />
          <div className="hub-grid">
            <Link to="/projects/backend" className="hub-card backend">
              <div className="hub-icon">⚙️</div>
              <h3>Backend &amp; AI Engineering</h3>
              <p>
                Java &amp; Spring Boot systems wired to Python ML models, plus the university
                projects that built the foundation — algorithms, DBMS, and networking.
              </p>
              <div className="hub-stack tag-row">
                <span className="tag">Java</span>
                <span className="tag">Spring Boot</span>
                <span className="tag">Python</span>
                <span className="tag">AI / ML</span>
              </div>
              <span className="hub-cta">Explore backend work →</span>
            </Link>
            <Link to="/projects/wordpress" className="hub-card wordpress">
              <div className="hub-icon">🌐</div>
              <h3>WordPress &amp; Web Development</h3>
              <p>
                10+ business sites shipped for real clients through Road Coderr — custom PHP,
                SEO, performance, and conversion-focused design.
              </p>
              <div className="hub-stack tag-row">
                <span className="tag tag-signal">WordPress</span>
                <span className="tag tag-signal">PHP</span>
                <span className="tag tag-signal">SEO</span>
                <span className="tag tag-signal">cPanel</span>
              </div>
              <span className="hub-cta">Explore WordPress work →</span>
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead eyebrow="Featured" title="A snapshot from each side of the work" />
          <div className="card-grid">
            {featuredBackend && <ProjectCard project={featuredBackend} tone="circuit" />}
            {featuredWordpress && <ProjectCard project={featuredWordpress} tone="signal" />}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <SectionHead eyebrow="Toolbox" title="The stack I reach for most" />
          <div className="core-stack">
            {coreStack.map((item) => (
              <div className="core-pill" key={item.label}>
                <span className="icon">{item.icon}</span>
                <span className="label">{item.label}</span>
              </div>
            ))}
          </div>
          <Link to="/skills" className="btn btn-ghost">
            See the full skill set →
          </Link>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cta-banner">
            <div>
              <h3>Have a backend, AI, or WordPress project in mind?</h3>
              <p>I'm currently available for freelance and full-time opportunities.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Let's talk →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
