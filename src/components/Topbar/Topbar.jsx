
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import ThemePicker from "../ThemePicker/ThemePicker";
import "./topbar.css";

const searchItems = [
  {
    title: "Home",
    description: "Frontend developer and web designer",
    keywords: "creative responsive interactive digital experiences",
    page: "home",
    target: "page-title",
  },
  {
    title: "About Me",
    description: "Background, education, and focus",
    keywords: "profile BCA MCA university study experience",
    page: "home",
    target: "about-title",
  },
  {
    title: "Skills & Technologies",
    description: "Frontend tools, frameworks, and technologies",
    keywords: "React HTML CSS JavaScript GSAP Node skills",
    page: "home",
    target: "skills-title",
  },
  {
    title: "Freelance Experience",
    description: "Services and approach",
    keywords: "freelance services responsive websites work",
    page: "home",
    target: "freelance-title",
  },
  {
    title: "My Creative Process",
    description: "Step-by-step design and development process",
    keywords: "process understand design develop polish deliver workflow",
    page: "home",
    target: "process-title",
  },
  {
    title: "About",
    description: "More about my background and approach",
    keywords: "experience values collaboration",
    page: "about",
    target: "page-title",
  },
  {
    title: "Projects",
    description: "Portfolio projects and experiments",
    keywords: "work builds case studies",
    page: "projects",
    target: "page-title",
  },
];

const Topbar = ({ currentPage, onNavigate }) => {
  const searchInputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const today = new Date();
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(today);
  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(today);
  const searchShortcut = /Mac|iPhone|iPad/.test(navigator.platform)
    ? "⌘K"
    : "Ctrl K";

  const searchResults = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      return [];
    }

    return searchItems
      .filter((item) => {
        const searchableText =
          `${item.title} ${item.description} ${item.keywords}`.toLowerCase();
        return terms.every((term) => searchableText.includes(term));
      })
      .slice(0, 5);
  }, [query]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const selectSearchResult = (result) => {
    onNavigate(result.page, result.target);
    setQuery("");
    setIsSearchFocused(false);
    searchInputRef.current?.blur();
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (searchResults[0]) {
      selectSearchResult(searchResults[0]);
    }
  };

  const handleSearchBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsSearchFocused(false);
    }
  };

  return (
    <header className="topbar">
      <form
        className="topbar-search-wrap"
        role="search"
        onSubmit={handleSearchSubmit}
        onBlur={handleSearchBlur}
      >
        <label className="topbar-search" htmlFor="portfolio-search">
          <Search size={16} aria-hidden="true" />
          <input
            ref={searchInputRef}
            id="portfolio-search"
            className="text-size-small"
            type="search"
            autoComplete="off"
            placeholder="Search anything..."
            aria-label="Search portfolio"
            aria-autocomplete="list"
            aria-controls="portfolio-search-results"
            aria-expanded={isSearchFocused && Boolean(query.trim())}
            onFocus={() => setIsSearchFocused(true)}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setIsSearchFocused(false);
                searchInputRef.current?.blur();
              }
            }}
          />
          <kbd className="text-size-tiny">{searchShortcut}</kbd>
        </label>
        {isSearchFocused && query.trim() && (
          <div
            className="topbar-search-results"
            id="portfolio-search-results"
            role="listbox"
            aria-label={`Search results for ${query}`}
          >
            {searchResults.length ? (
              searchResults.map((result) => (
                <button
                  className="topbar-search-result"
                  type="button"
                  role="option"
                  aria-current={result.page === currentPage ? "page" : undefined}
                  key={`${result.page}-${result.target}`}
                  onClick={() => selectSearchResult(result)}
                >
                  <strong>{result.title}</strong>
                  <span>{result.description}</span>
                </button>
              ))
            ) : (
              <p className="topbar-search-empty" role="status">
                No matching pages or sections.
              </p>
            )}
          </div>
        )}
      </form>

      <div className="topbar-date">
        <strong className="text-size-small text-weight-semibold">{weekday}</strong>
        <span className="text-size-tiny">{date}</span>
      </div>

      <span className="topbar-divider" aria-hidden="true" />

      <div className="topbar-actions">
        <ThemePicker />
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