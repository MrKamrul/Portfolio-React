import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section>
      <div className="wrap not-found">
        <p className="code">404 / NOT_FOUND</p>
        <h1>Wrong endpoint.</h1>
        <p className="section-desc" style={{ margin: "0 0 24px" }}>
          This route doesn't exist. Let's route you back somewhere useful.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </section>
  );
}
