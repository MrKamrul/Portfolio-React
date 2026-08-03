import { Fragment } from "react";

const NODES = [
  { label: "Client request", small: "HTTPS" },
  { label: "Spring Boot", small: "validate + secure" },
  { label: "REST API", small: "JSON payload" },
  { label: "Python ML model", small: "prediction" },
  { label: "Response", small: "< 200ms" },
];

export default function Pipeline() {
  return (
    <div className="pipeline">
      <p className="pipeline-label">// request lifecycle</p>
      <div className="pipe-row">
        {NODES.map((node, i) => (
          <Fragment key={node.label}>
            <div className="pipe-node">
              <span className="dot" />
              {node.label}
              <small>{node.small}</small>
            </div>
            {i < NODES.length - 1 && (
              <div className="pipe-connector">
                <span className="packet" />
              </div>
            )}
          </Fragment>
        ))}
      </div>
      <p className="pipeline-caption">Java + Spring Boot ↔ Python ML, wired together</p>
    </div>
  );
}
