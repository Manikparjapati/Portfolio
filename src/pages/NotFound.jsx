import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import "./pages.css";

const NotFound = ({ onNavigate }) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page Not Found | Manik Prajapati";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleHomeClick = (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate("home");
  };

  return (
    <section className="page-view not-found" aria-labelledby="not-found-title">
      <div className="not-found-content">
        <div className="not-found-info">
          <h1 id="not-found-title" className="heading-style-h1">
            404 <br></br>Page Not Found
          </h1>
          <p className="not-found-description text-size-medium">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
          <button
            className="hero-button hero-button-primary text-size-small text-weight-bold"
            onClick={handleHomeClick}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Go to Home
          </button>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
