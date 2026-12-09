import { useEffect, useRef, useState } from "react";
import "./sidebar.css";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import {
  House,
  UserRound,
  FolderKanban,
  Mail,
  Phone,
  Menu,
  X,
} from "lucide-react";
import InstagramIcon from "../Icons/InstagramIcon";
import GithubIcon from "../Icons/GithubIcon";

gsap.registerPlugin(DrawSVGPlugin);

const Sidebar = ({ activePage, onNavigate }) => {
  const logoRef = useRef(null);
  const menuButtonRef = useRef(null);
  const [isSocialMenuOpen, setIsSocialMenuOpen] = useState(false);

  useEffect(() => {
    if (!isSocialMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsSocialMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 640) {
        setIsSocialMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isSocialMenuOpen]);

  useEffect(() => {
    const logoContainer = logoRef.current;
    let animation;
    let cancelled = false;

    const loadLogo = async () => {
      const response = await fetch(`${import.meta.env.BASE_URL}Logo.svg`);
      if (!response.ok) {
        throw new Error(`Failed to load sidebar logo: ${response.status}`);
      }

      const markup = await response.text();
      const parsedLogo = new DOMParser().parseFromString(
        markup,
        "image/svg+xml",
      );
      const svg = parsedLogo.documentElement;
      const path = svg.querySelector("path");

      if (parsedLogo.querySelector("parsererror") || !path) {
        throw new Error("The sidebar logo SVG is invalid or has no drawable path.");
      }

      if (cancelled || !logoContainer) {
        return;
      }

      const inlineLogo = document.importNode(svg, true);
      inlineLogo.classList.add("logo-img");
      inlineLogo.setAttribute("aria-hidden", "true");
      inlineLogo.style.color = "var(--color-primary)";
      logoContainer.replaceChildren(inlineLogo);

      const inlinePath = inlineLogo.querySelector("path");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      animation = gsap
        .timeline({ repeat: -1, repeatDelay: 1.3 })
        .set(inlinePath, {
          drawSVG: "0%",
          fillOpacity: 0,
          strokeOpacity: 1,
          strokeWidth: 12,
        })
        .to(inlinePath, {
          drawSVG: "100%",
          duration: 2.4,
          ease: "none",
        })
        .to(inlinePath, {
          fillOpacity: 1,
          strokeOpacity: 0,
          duration: 0.4,
          ease: "power1.out",
        });
    };

    loadLogo().catch((error) => {
      if (!cancelled) {
        console.error(error);
      }
    });

    return () => {
      cancelled = true;
      animation?.kill();
    };
  }, []);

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
    setIsSocialMenuOpen(false);
    onNavigate(page);
  };

  const closeSocialMenu = () => setIsSocialMenuOpen(false);

  const handlePlaceholderSocialClick = (event) => {
    event.preventDefault();
    closeSocialMenu();
  };

  return (
    <>
      {isSocialMenuOpen && (
        <button
          className="sidebar-menu-backdrop"
          type="button"
          tabIndex="-1"
          aria-label="Close social links menu"
          onClick={closeSocialMenu}
        />
      )}
      <aside
        className={`sidebar${isSocialMenuOpen ? " has-social-menu-open" : ""}`}
        aria-label="Sidebar"
      >
      <a
        href="/"
        className="brand-logo"
        aria-label="Manik Prajapati — Go to home"
        onClick={(event) => handlePageClick(event, "home")}
      >
        <span className="logo-container" ref={logoRef}>
          <img src={`${import.meta.env.BASE_URL}Logo.svg`} alt="" className="logo-img" />
        </span>
      </a>

      <nav className="sidebar-menu-list" aria-label="Primary navigation">
        <div className="sidebar-menu">
          <p className="sidebar-menu-label text-size-medium font-family-heading">Navigations</p>
          <a
            href="/"
            className={`sidebar-menu-link ${activePage === "home" ? "active" : ""}`}
            aria-current={activePage === "home" ? "page" : undefined}
            onClick={(event) => handlePageClick(event, "home")}
          >
            <span className="sidebar-menu-icon"><House size={18} aria-hidden="true" /></span>
            <span className="text-size-small">Home</span>
          </a>
          <a
            href="/about"
            className={`sidebar-menu-link ${activePage === "about" ? "active" : ""}`}
            aria-current={activePage === "about" ? "page" : undefined}
            onClick={(event) => handlePageClick(event, "about")}
          >
            <span className="sidebar-menu-icon"><UserRound size={18} aria-hidden="true" /></span>
            <span className="text-size-small">About</span>
          </a>
          <a
            href="/projects"
            className={`sidebar-menu-link ${activePage === "projects" ? "active" : ""}`}
            aria-current={activePage === "projects" ? "page" : undefined}
            onClick={(event) => handlePageClick(event, "projects")}
          >
            <span className="sidebar-menu-icon"><FolderKanban size={18} aria-hidden="true" /></span>
            <span className="text-size-small">Projects</span>
          </a>
          <button
            ref={menuButtonRef}
            className="sidebar-menu-link sidebar-menu-toggle"
            type="button"
            aria-label={isSocialMenuOpen ? "Close social links" : "Open social links"}
            aria-expanded={isSocialMenuOpen}
            aria-controls="sidebar-social-links"
            onClick={() => setIsSocialMenuOpen((isOpen) => !isOpen)}
          >
            <span className="sidebar-menu-icon">
              {isSocialMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </span>
            <span className="text-size-small">
              {isSocialMenuOpen ? "Close" : "Menu"}
            </span>
          </button>
        </div>
      </nav>
      <nav className="sidebar-menu-list" id="sidebar-social-links" aria-label="Social links">
        <div className="sidebar-menu">
          <p className="sidebar-menu-label text-size-medium font-family-heading">Social Links</p>
          <a href="#instagram" className="sidebar-menu-link" onClick={handlePlaceholderSocialClick}>
            <span className="sidebar-menu-icon"><InstagramIcon size={24} aria-hidden="true" /></span>
            <span className="text-size-small">Instagram</span>
          </a>

          <a href="#github" className="sidebar-menu-link" onClick={handlePlaceholderSocialClick}>
            <span className="sidebar-menu-icon"><GithubIcon size={22} aria-hidden="true" /></span>
            <span className="text-size-small">GitHub</span>
          </a>

          <a href="#email" className="sidebar-menu-link" onClick={handlePlaceholderSocialClick}>
            <span className="sidebar-menu-icon"><Mail size={18} aria-hidden="true" /></span>
            <span className="text-size-small">Email</span>
          </a>

          <a href="#phone" className="sidebar-menu-link" onClick={handlePlaceholderSocialClick}>
            <span className="sidebar-menu-icon"><Phone size={18} aria-hidden="true" /></span>
            <span className="text-size-small">Phone</span>
          </a>
        </div>
      </nav>
    </aside>
    </>
  );
};

export default Sidebar;