
import { Search, Sun } from "lucide-react";
import "./topbar.css";

const Topbar = () => {
  const today = new Date();
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(today);
  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(today);

  return (
    <header className="topbar">
      <label className="topbar-search">
        <Search size={16} aria-hidden="true" />
        <input className="text-size-small" type="search" placeholder="Search anything..." />
        <kbd className="text-size-tiny">⌘K</kbd>
      </label>

      <div className="topbar-date">
        <strong className="text-size-small text-weight-semibold">{weekday}</strong>
        <span className="text-size-tiny">{date}</span>
      </div>

      <span className="topbar-divider" aria-hidden="true" />

      <div className="topbar-actions">
        <button className="topbar-button topbar-theme" type="button" aria-label="Theme">
          <Sun size={18} />
        </button>
        {/* <button
          className="topbar-button topbar-notifications"
          type="button"
          aria-label="Notifications, 3 unread"
        >
          <Bell size={18} />
          <span className="notification-count">3</span>
        </button> */}
      </div>

      <button className="topbar-profile font-family-heading" type="button" aria-label="Amelia Hart, Sales Director">
        <span className="profile-avatar text-size-small text-weight-semibold">MP</span>
      </button>
    </header>
  );
};

export default Topbar;