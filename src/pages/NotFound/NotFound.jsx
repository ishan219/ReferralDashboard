import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <h1>404</h1>

        <p className="notfound-text">
          Page not found
        </p>

        <Link to="/" className="back-link">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;