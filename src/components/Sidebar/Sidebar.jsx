import "./sidebar.css";
import logo from "./../../../public/Logo.svg";
import { House, UserRound, FolderKanban, Mail, Phone } from "lucide-react";
import InstagramIcon from "../Icons/InstagramIcon";
import GithubIcon from "../Icons/GithubIcon";

const Sidebar = ({ activePage, onNavigate }) => {
  const handlePageClick = (event, page) => {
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
    onNavigate(page);
  };

  return (
    <aside className="sidebar">
      <a
        href="/home"
        className="brand-logo"
        onClick={(event) => handlePageClick(event, "home")}
      >
        <img src={logo} alt="SecureCDP Logo" className="logo-img" />
      </a>

      <div className="sidebar-menu-list">
        <div className="sidebar-menu">
          <p className="sidebar-menu-label font-family-heading"> Navigations</p>
          <a
            href="/home"
            className={`sidebar-menu-link ${activePage === "home" ? "active" : ""}`}
            aria-current={activePage === "home" ? "page" : undefined}
            onClick={(event) => handlePageClick(event, "home")}
          >
            <span className="sidebar-menu-icon"><House size={18} /></span> Home
          </a>
          <a
            href="/about"
            className={`sidebar-menu-link ${activePage === "about" ? "active" : ""}`}
            aria-current={activePage === "about" ? "page" : undefined}
            onClick={(event) => handlePageClick(event, "about")}
          >
            <span className="sidebar-menu-icon"><UserRound size={18} /></span> About
          </a>
          <a
            href="/project"
            className={`sidebar-menu-link ${activePage === "project" ? "active" : ""}`}
            aria-current={activePage === "project" ? "page" : undefined}
            onClick={(event) => handlePageClick(event, "project")}
          >
            <span className="sidebar-menu-icon"><FolderKanban size={18} /></span> Project
          </a>
        </div>
      </div>
      <div className="sidebar-menu-list">
        <div className="sidebar-menu">
          <p className="sidebar-menu-label font-family-heading"> Social Links</p>
          <a href="https://instagram.com/yourusername" className="sidebar-menu-link">
            <span className="sidebar-menu-icon"><InstagramIcon size={24} /></span> Instagram
          </a>

          <a href="https://github.com/yourusername" className="sidebar-menu-link">
            <span className="sidebar-menu-icon"><GithubIcon size={22} /></span> GitHub
          </a>

          <a href="mailto:you@example.com" className="sidebar-menu-link">
            <span className="sidebar-menu-icon"><Mail size={18} /></span> Email
          </a>

          <a href="tel:+911234567890" className="sidebar-menu-link">
            <span className="sidebar-menu-icon"><Phone size={18} /></span> Phone
          </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;