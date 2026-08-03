import { Link } from "react-router-dom";
import { wordpressProjects, wordpressCoreTags } from "../data/projects";
import { profile } from "../data/profile";
import ProjectCard from "../components/ProjectCard";

export default function WordPressProjects() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / WordPress
          </p>
          <h1>WordPress &amp; Web Development.</h1>
          <p className="lead">
            10+ business websites shipped for real clients through {profile.company} — custom
            PHP, SEO, performance tuning, and conversion-focused design, from first draft to
            live site.
          </p>
          <div className="tag-row" style={{ marginTop: "24px" }}>
            {wordpressCoreTags.map((t) => (
              <span className="tag tag-signal" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="proj-group">
            <div className="proj-group-head">
              <h3>Client sites</h3>
              <span>WordPress · PHP · SEO</span>
            </div>
            <div className="card-grid">
              {wordpressProjects.map((p) => (
                <ProjectCard project={p} tone="signal" key={p.id} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="cta-banner">
            <div>
              <h3>Want to see the backend &amp; AI side?</h3>
              <p>Java, Spring Boot, and Python ML projects, including university work.</p>
            </div>
            <Link to="/projects/backend" className="btn btn-primary">
              View backend work →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
