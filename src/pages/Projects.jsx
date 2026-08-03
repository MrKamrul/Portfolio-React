import { Link } from "react-router-dom";
import { backendProjects, wordpressProjects } from "../data/projects";
import SectionHead from "../components/SectionHead";

export default function Projects() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Home</Link> / Projects
          </p>
          <h1>Selected work, split by discipline.</h1>
          <p className="lead">
            Two showcases on purpose — backend &amp; AI systems built with Java, Spring Boot,
            and Python, and client WordPress sites shipped through Road Coderr. Pick a track to
            go deeper.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="hub-grid">
            <Link to="/projects/backend" className="hub-card backend">
              <div className="hub-icon">⚙️</div>
              <h3>Backend &amp; AI Engineering</h3>
              <p>
                Spring Boot services wired to Python ML models, an AI-assisted healthcare
                system, and the university projects — cryptography, C, and shell — that built
                the fundamentals.
              </p>
              <div className="hub-stack tag-row">
                <span className="tag">Java</span>
                <span className="tag">Spring Boot</span>
                <span className="tag">Python / ML</span>
              </div>
              <span className="hub-meta">{backendProjects.length} projects</span>
              <span className="hub-cta">Explore backend work →</span>
            </Link>
            <Link to="/projects/wordpress" className="hub-card wordpress">
              <div className="hub-icon">🌐</div>
              <h3>WordPress &amp; Web Development</h3>
              <p>
                Business websites shipped for real clients through Road Coderr — from
                construction companies to venue booking sites, each with SEO and performance
                work baked in.
              </p>
              <div className="hub-stack tag-row">
                <span className="tag tag-signal">WordPress</span>
                <span className="tag tag-signal">PHP</span>
                <span className="tag tag-signal">SEO</span>
              </div>
              <span className="hub-meta">{wordpressProjects.length} client sites</span>
              <span className="hub-cta">Explore WordPress work →</span>
            </Link>
          </div>

          <SectionHead
            eyebrow="Why two tracks"
            title="Depth over a single blended list"
            desc="Backend/AI work and WordPress work get judged on different things — architecture and correctness on one side, speed and client outcomes on the other. Splitting them keeps each showcase honest about what it's demonstrating."
          />
        </div>
      </section>
    </>
  );
}
