import { Link } from "react-router-dom";
import { backendProjects, backendCourseTags } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

const flagship = backendProjects.filter((p) => p.featured);
const academic = backendProjects.filter((p) => p.academic);

export default function BackendProjects() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / Backend &amp; AI
          </p>
          <h1>Backend &amp; AI Engineering.</h1>
          <p className="lead">
            Java and Spring Boot as the backbone, Python and machine learning where prediction
            is needed, and the university projects underneath that taught algorithms, data
            structures, and systems thinking. This is my most interested area of work.
          </p>
          <div className="tag-row" style={{ marginTop: "24px" }}>
            {backendCourseTags.map((t) => (
              <span className="tag" key={t}>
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
              <h3>Flagship systems</h3>
              <span>Java · Spring Boot · Python</span>
            </div>
            <div className="card-grid">
              {flagship.map((p) => (
                <ProjectCard project={p} tone="circuit" key={p.id} />
              ))}
            </div>
          </div>

          <div className="proj-group">
            <div className="proj-group-head">
              <h3>University &amp; practice projects</h3>
              <span>Daffodil International University</span>
            </div>
            <p className="section-desc" style={{ marginBottom: "22px" }}>
              The groundwork: algorithms, data structures, and systems programming that built
              the fundamentals behind the Spring Boot and AI work above.
            </p>
            <div className="card-grid">
              {academic.map((p) => (
                <ProjectCard project={p} tone="circuit" key={p.id} showHighlights={false} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="cta-banner">
            <div>
              <h3>Curious about the WordPress side too?</h3>
              <p>10+ client sites shipped through Road Coderr, with their own dedicated page.</p>
            </div>
            <Link to="/projects/wordpress" className="btn btn-primary">
              View WordPress work →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
