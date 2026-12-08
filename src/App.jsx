import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import GalaxyBackground from "./components/GalaxyBackground";
import Sidebar from "./components/Sidebar/Sidebar";
import Topbar from "./components/Topbar/Topbar";
import ScrollArea from "./components/ScrollArea/ScrollArea";
import Home from "./pages/Home";
import About from "./pages/About";
import Project from "./pages/Project";
import NotFound from "./pages/NotFound";
import "./index.css";
import "./pages/pages.css";

const ROUTES = {
  "/": "home",
  "/about": "about",
  "/projects": "projects",
};

const VALID_PAGES = new Set([...Object.values(ROUTES), "not-found"]);

const getPageFromPath = (pathname = window.location.pathname) => {
  const normalizedPath = `/${pathname.replace(/^\/+|\/+$/g, "").toLowerCase()}`;
  return ROUTES[normalizedPath] ?? null;
};

// Parse GitHub Pages SPA redirect from 404.html (e.g. /?/about or /?/invalid/slug)
const parseGhPagesRedirect = (search = window.location.search) => {
  if (!search.startsWith("?/")) {
    return null;
  }

  const [rawPath = "", ...queryParts] = search
    .slice(2)
    .split("&")
    .map((segment) => segment.replace(/~and~/g, "&"));

  const cleanPath = rawPath.replace(/^\/+|\/+$/g, "");
  const pathname = cleanPath ? `/${cleanPath}` : "/";
  const query = queryParts.filter(Boolean).join("&");
  const url = `${pathname}${query ? `?${query}` : ""}${window.location.hash}`;

  return { pathname, url };
};

const resolveInitialPage = () => {
  const redirect = parseGhPagesRedirect();
  const pathname = redirect ? redirect.pathname : window.location.pathname;
  return getPageFromPath(pathname) ?? "not-found";
};

function App() {
  const [currentPage, setCurrentPage] = useState(resolveInitialPage);
  const transitionRef = useRef(null);
  const fadeInRef = useRef(false);
  const pendingSearchTargetRef = useRef(null);

  // Clean up GitHub Pages 404.html query-string URL once on mount
  useEffect(() => {
    const redirect = parseGhPagesRedirect();
    if (redirect) {
      const page = getPageFromPath(redirect.pathname) ?? "not-found";
      window.history.replaceState({ page }, "", redirect.url);
    }
  }, []);

  const transitionToPage = useCallback((page, updateHistory = true) => {
    if (!VALID_PAGES.has(page) || page === currentPage) {
      return;
    }

    transitionRef.current?.kill();
    transitionRef.current = null;
    const pageElement = document.querySelector(".page-transition-content");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (pageElement) {
      gsap.killTweensOf(pageElement);
      gsap.set(pageElement, {
        clearProps: "transform,opacity,visibility",
      });
    }

    const showPage = () => {
      // Home page uses "/" path, others use "/about", "/projects"
      // not-found keeps the current URL (unknown path) without changing it
      if (page === "not-found") {
        // Don't change URL for 404 page - keep the unknown path
        fadeInRef.current = !reducedMotion;
        setCurrentPage(page);
        return;
      }
      const path = page === "home" ? "/" : `/${page}`;
      if (updateHistory && window.location.pathname !== path) {
        window.history.pushState({ page }, "", path);
      }

      fadeInRef.current = !reducedMotion;
      setCurrentPage(page);
    };

    if (!pageElement || reducedMotion) {
      showPage();
      return;
    }

    const timeline = gsap.timeline({
      onComplete: () => {
        transitionRef.current = null;
        showPage();
      },
    });
    timeline.to(pageElement, {
      autoAlpha: 0,
      duration: 0.24,
      ease: "power1.out",
    });
    transitionRef.current = timeline;
  }, [currentPage]);

  useLayoutEffect(() => {
    if (pendingSearchTargetRef.current) {
      const target = document.getElementById(pendingSearchTargetRef.current);
      pendingSearchTargetRef.current = null;
      target?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }

    if (!fadeInRef.current) {
      return;
    }

    fadeInRef.current = false;
    const pageElement = document.querySelector(".page-transition-content");
    if (!pageElement) {
      return;
    }

    gsap.set(pageElement, { autoAlpha: 0 });
    const timeline = gsap.timeline();
    transitionRef.current = timeline;
    timeline.to(pageElement, {
      autoAlpha: 1,
      duration: 0.32,
      ease: "power1.out",
      onComplete: () => {
        gsap.set(pageElement, { clearProps: "opacity,visibility" });
        if (transitionRef.current === timeline) {
          transitionRef.current = null;
        }
      },
    });
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      const page = getPageFromPath() ?? "not-found";
      transitionToPage(page, false);
    };
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [transitionToPage]);

  useEffect(
    () => () => {
      transitionRef.current?.kill();
    },
    [],
  );

  const navigateToPage = useCallback(
    (page) => transitionToPage(page),
    [transitionToPage],
  );

  const navigateToSearchResult = useCallback(
    (page, targetId) => {
      if (page === currentPage) {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "start",
        });
        return;
      }

      pendingSearchTargetRef.current = targetId;
      transitionToPage(page);
    },
    [currentPage, transitionToPage],
  );

  const pageComponents = {
    home: <Home onNavigate={navigateToPage} />,
    about: <About />,
    projects: <Project />,
    "not-found": <NotFound onNavigate={navigateToPage} />,
  };

  return (
    <div className="app-container">
      <GalaxyBackground />
      <div className="page-wrapper">
        <Sidebar activePage={currentPage} onNavigate={navigateToPage} />
        <div className="page-content">
          <ScrollArea key={currentPage}>
            <div className="top-scroll-hide"></div>
            <Topbar
              currentPage={currentPage}
              onNavigate={navigateToSearchResult}
            />
            <div className="page-transition-content">
              {pageComponents[currentPage]}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

export default App;
