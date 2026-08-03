import { Link } from "react-router-dom";
import { coreStack, backendSkillGroups, wordpressSkillGroups } from "../data/skills";

const LEVEL_WIDTH = {
  Certified: "90%",
  Advanced: "90%",
  Proficient: "72%",
  Coursework: "55%",
};

function SkillColumn({ tone, icon, title, subtitle, groups }) {
  return (
    <div className={`skills-col ${tone}`}>
      <div className="skills-col-head">
        <div className="icon-badge">{icon}</div>
        <div>
          <h3>{title}</h3>
          <span>{subtitle}</span>
        </div>
      </div>
      {groups.map((group) => (
        <div key={group.name} style={{ marginBottom: "22px" }}>
          <p
            style={{
              fontFamily: "var(--mono)",
              fontSize: "11.5px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--steel-dim)",
              margin: "0 0 12px",
            }}
          >
            {group.name}
          </p>
          {group.skills.map((skill) => (
            <div className="skill-bar-group" key={skill.name}>
              <div className="skill-bar-top">
                <span className="name">{skill.name}</span>
                <span className="level">{skill.level}</span>
              </div>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{ width: LEVEL_WIDTH[skill.level] || "70%" }}
                />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Home</Link> / Skills
          </p>
          <h1>Toolbox.</h1>
          <p className="lead">
            Two skill sets, kept distinct: backend &amp; AI engineering with Java and Spring
            Boot, and WordPress &amp; web delivery. Java + Spring Boot is where I spend most of
            my focus right now.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="core-stack">
            {coreStack.map((item) => (
              <div className="core-pill" key={item.label}>
                <span className="icon">{item.icon}</span>
                <span className="label">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="skills-columns">
            <SkillColumn
              tone="backend"
              icon="⚙️"
              title="Backend & AI Engineering"
              subtitle="Java · Spring Boot · Python"
              groups={backendSkillGroups}
            />
            <SkillColumn
              tone="wordpress"
              icon="🌐"
              title="WordPress & Web Development"
              subtitle="WordPress · PHP · SEO"
              groups={wordpressSkillGroups}
            />
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="cta-banner">
            <div>
              <h3>See these skills applied</h3>
              <p>Every skill above shows up in one of the two project showcases.</p>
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
