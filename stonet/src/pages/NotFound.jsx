import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="wrap section narrow">
      <div className="card empty">
        <h1>Page not found</h1>
        <p>That product or page doesn't exist.</p>
        <Link to="/" className="btn btn-primary">Back to the homepage</Link>
      </div>
    </div>
  );
}
