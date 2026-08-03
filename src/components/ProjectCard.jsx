import { useState } from "react";

export default function ProjectCard({ project, tone = "circuit", showHighlights = true }) {
  const [imgOk, setImgOk] = useState(true);

  return (
    <div className="card">
      <div
        className="card-thumb"
        style={{ "--tint-a": project.tintA, "--tint-b": project.tintB }}
      >
        {imgOk && (
          <img
            src={project.thumb}
            alt={project.title}
            onLoad={(e) => e.currentTarget.style.display = "block"}
            onError={() => setImgOk(false)}
            style={{ display: "none" }}
          />
        )}
        <div className="thumb-fallback">{project.emoji}</div>
        <span className="thumb-tag">{project.thumb.replace("/images/", "images/")}</span>
      </div>
      <div className="card-body">
        {project.role && <p className="card-role">{project.role}</p>}
        <h4>{project.title}</h4>
        <p>{project.summary}</p>
        {showHighlights && project.highlights && (
          <ul className="card-highlights">
            {project.highlights.slice(0, 3).map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <div className="tag-row">
          {project.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        {project.github && (
          <a
            className={`card-link ${tone === "circuit" ? "circuit" : ""}`}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub ↗
          </a>
        )}
      </div>
    </div>
  );
}
