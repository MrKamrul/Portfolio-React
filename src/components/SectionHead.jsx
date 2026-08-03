export default function SectionHead({ eyebrow, title, desc, tone = "circuit" }) {
  return (
    <div className="section-head">
      <p className={`section-eyebrow ${tone === "violet" ? "violet" : ""}`}>{eyebrow}</p>
      <h2>{title}</h2>
      {desc && <p className="section-desc">{desc}</p>}
    </div>
  );
}
