
import { Bell, ChevronDown, Search, Sun } from "lucide-react";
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
        <input type="search" placeholder="Craft a quote for Meridian Trust..." />
        <kbd>⌘K</kbd>
      </label>

      <div className="topbar-date">
        <strong>{weekday}</strong>
        <span>{date}</span>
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

      <button className="topbar-profile" type="button" aria-label="Amelia Hart, Sales Director">
        <span className="profile-avatar">MP</span>
      </button>
    </header>
  );
};

export default Topbar;