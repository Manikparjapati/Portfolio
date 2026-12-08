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
import "./index.css";
import "./pages/pages.css";

const pageNames = ["about", "project"]; // "home" intentionally NOT in pageNames

const getPageFromPath = () => {
  const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
  // "/" (root) maps to home; "/home" returns null → stays on current page
  if (path === "/" || path === "") return "home";
  const page = path.split("/").pop();
  return pageNames.includes(page) ? page : null;
};

function App() {
  const initialPage = getPageFromPath();
  const rawPath = window.location.pathname.replace(/\/+$/, "").toLowerCase();

  // If user directly visits /home (or any unknown path), redirect to /
  // This ensures home is ONLY accessible at "/" root URL
  useEffect(() => {
    if (!initialPage && rawPath !== "/" && rawPath !== "") {
      window.history.replaceState({ page: "home" }, "", "/");
    }
  }, [initialPage, rawPath]);

  const [currentPage, setCurrentPage] = useState(initialPage || "home");
  const transitionRef = useRef(null);
  const fadeInRef = useRef(false);
  const pendingSearchTargetRef = useRef(null);

  const transitionToPage = useCallback((page, updateHistory = true) => {
    const validPages = [...pageNames, "home"]; // home is valid for transitions even though not in URL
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
      // If page is null (e.g., /home), don't transition - stay on current page
      if (page) transitionToPage(page, false);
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
    project: <Project />,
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
          {/* <Footer /> */}
        </div>
      </div>
    </div>
  );
}

export default App;
