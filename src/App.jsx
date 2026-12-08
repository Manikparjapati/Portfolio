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
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Project from "./pages/Project";
import NotFound from "./pages/NotFound";
import "./index.css";
import "./pages/pages.css";

const pageNames = ["about", "project"]; // "home" intentionally NOT in pageNames

const getPageFromPath = (pathname = window.location.pathname) => {
  const path = pathname.replace(/\/+$/, "").toLowerCase();
  // "/" (root) maps to home; "/home" returns null → will be redirected
  if (path === "/" || path === "") return "home";
  const page = path.split("/").pop();
  // Only return valid pages; unknown paths return null for 404
  return pageNames.includes(page) ? page : null;
};

// Handle GitHub Pages SPA redirect from 404.html
// URL format: /?/about or /?/project etc.
const handleGhPagesRedirect = () => {
  const search = window.location.search;
  if (search.startsWith("?/")) {
    const path = search.slice(2); // Remove "?/"
    const cleanPath = path.replace(/~and~/g, "&").replace(/\/$/, "");
    if (cleanPath) {
      // Replace the URL without adding to history
      window.history.replaceState({ page: cleanPath }, "", `/${cleanPath}`);
      return cleanPath;
    }
  }
  return null;
};

function App() {
  // Handle GitHub Pages SPA redirect on initial load
  const [ghPagesRedirect, setGhPagesRedirect] = useState(null);

  useEffect(() => {
    const redirectedPath = handleGhPagesRedirect();
    if (redirectedPath) {
      setGhPagesRedirect(redirectedPath);
    }
  }, []);

  // Use redirected path if available, otherwise use normal path
  const effectivePath = ghPagesRedirect || window.location.pathname;
  const initialPage = ghPagesRedirect ? getPageFromPath(ghPagesRedirect) : getPageFromPath();
  const rawPath = effectivePath.replace(/\/+$/, "").toLowerCase();

  // If user directly visits /home, redirect to /
  // This ensures home is ONLY accessible at "/" root URL
  // For other unknown paths, we'll show 404 page
  useEffect(() => {
    if (!initialPage && rawPath !== "/" && rawPath !== "") {
      // Check if it's /home specifically - redirect to /
      if (rawPath === "home") {
        window.history.replaceState({ page: "home" }, "", "/");
      }
      // For other unknown paths, we keep the URL and show 404
    }
  }, [initialPage, rawPath]);

  // Determine the page to show: initialPage if valid, "not-found" if invalid, "home" as fallback
  const displayPage = initialPage || (rawPath !== "/" && rawPath !== "" ? "not-found" : "home");
  const [currentPage, setCurrentPage] = useState(displayPage);
  const transitionRef = useRef(null);
  const fadeInRef = useRef(false);
  const pendingSearchTargetRef = useRef(null);

  const transitionToPage = useCallback((page, updateHistory = true) => {
    const validPages = [...pageNames, "home", "not-found"]; // home and not-found are valid for transitions
    if (!validPages.includes(page) || page === currentPage) {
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
      // Home page uses "/" path, others use "/about", "/project"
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
      const page = getPageFromPath();
      const rawPath = window.location.pathname.replace(/\/+$/, "").toLowerCase();
      // If page is valid, transition to it
      if (page) {
        transitionToPage(page, false);
      } else if (rawPath !== "/" && rawPath !== "") {
        // Unknown path - show 404 page without changing URL
        const displayPage = "not-found";
        if (displayPage !== currentPage) {
          fadeInRef.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          setCurrentPage(displayPage);
        }
      } else {
        // Root path - show home
        transitionToPage("home", false);
      }
    };
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [transitionToPage, currentPage]);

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
    project: <Project />,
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
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
