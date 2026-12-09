import { ArrowLeft } from "lucide-react";
import "./pages.css";

const NotFound = ({ onNavigate }) => (
  <section className="page-view not-found" aria-labelledby="not-found-title">
    <div className="not-found-content">
      <div className="not-found-info">
        <h1 id="not-found-title" className="heading-style-h1">
          404 <br />
          Page Not Found
        </h1>
        <p className="not-found-description text-size-medium">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been
          moved.
        </p>
        <button
          type="button"
          className="hero-button hero-button-primary text-size-small text-weight-bold"
          onClick={() => onNavigate("home")}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Go to Home
        </button>
      </div>
    </div>
  </section>
);

export default NotFound;
