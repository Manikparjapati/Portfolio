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
import {
  createPageParticles,
  drawPageParticles,
} from "./pages/pageParticles";
import "./index.css";
import "./pages/pages.css";
import "./pages/pageTransition.css";

const pageNames = ["home", "about", "project"];

const getPageFromPath = () => {
  const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
  const page = path.split("/").pop();
  return pageNames.includes(page) ? page : "home";
};

function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromPath);
  const transitionRef = useRef({ timeline: null, layer: null });
  const arrivalRef = useRef(null);

  const transitionToPage = useCallback((page, updateHistory = true) => {
    if (!pageNames.includes(page) || page === currentPage) {
      return;
    }

    if (arrivalRef.current) {
      arrivalRef.current.timeline?.kill();
      arrivalRef.current.layer.remove();
      arrivalRef.current = null;
      const currentPageElement = document.querySelector(".main-wrapper");
      if (currentPageElement) {
        gsap.set(currentPageElement, {
          clearProps: "transform,opacity,visibility",
        });
      }
    }

    transitionRef.current.timeline?.kill();
    transitionRef.current.layer?.remove();

    const pageElement = document.querySelector(".main-wrapper");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const particles =
      pageElement && !reducedMotion ? createPageParticles(pageElement) : null;

    const showPage = () => {
      particles?.layer.remove();
      transitionRef.current = { timeline: null, layer: null };

      const path = `/${page}`;
      if (updateHistory && window.location.pathname !== path) {
        window.history.pushState({ page }, "", path);
      }

      setCurrentPage(page);
    };

    if (!pageElement || reducedMotion || !particles?.particles.length) {
      showPage();
      return;
    }

    gsap.killTweensOf(pageElement);
    gsap.set(pageElement, {
      autoAlpha: 1,
      scale: 1,
      clearProps: "transform,opacity,visibility",
    });

    const timeline = gsap.timeline({
      onComplete: () => {
        transitionRef.current = { timeline: null, layer: null };
        arrivalRef.current = {
          layer: particles.layer,
          particles: particles.particles,
          timeline: null,
        };

        const path = `/${page}`;
        if (updateHistory && window.location.pathname !== path) {
          window.history.pushState({ page }, "", path);
        }

        setCurrentPage(page);
      },
    });
    timeline.to(pageElement, {
      autoAlpha: 0,
      scale: 0.985,
      duration: 0.95,
      ease: "power1.inOut",
    });

    const scatterProgress = { value: 0 };
    timeline.to(
      scatterProgress,
      {
        value: 1,
        duration: 0.98,
        ease: "power2.inOut",
        onUpdate: () =>
          drawPageParticles(
            particles.layer,
            particles.particles,
            scatterProgress.value,
            "scatter",
          ),
      },
      0,
    );

    transitionRef.current = { timeline, layer: particles?.layer ?? null };
  }, [currentPage]);

  useLayoutEffect(() => {
    const arrival = arrivalRef.current;
    const pageElement = document.querySelector(".main-wrapper");

    if (!arrival || !pageElement) {
      return;
    }

    const target = createPageParticles(pageElement);
    if (!target?.particles.length) {
      arrival.layer.remove();
      arrivalRef.current = null;
      return;
    }

    const sourceBounds = arrival.layer.getBoundingClientRect();
    const targetBounds = target.layer.getBoundingClientRect();
    const destinations = arrival.particles.map((particle, index) => {
      const targetIndex = Math.round(
        (index / Math.max(arrival.particles.length - 1, 1)) *
          (target.particles.length - 1),
      );
      const targetParticle = target.particles[targetIndex];
      const sourceX = sourceBounds.left + particle.x;
      const sourceY = sourceBounds.top + particle.y;

      return {
        x: targetBounds.left + targetParticle.x - sourceX,
        y: targetBounds.top + targetParticle.y - sourceY,
        color: targetParticle.color,
      };
    });

    target.layer.remove();
    gsap.set(pageElement, { opacity: 0, visibility: "visible" });

    const assemblyProgress = { value: 0 };
    arrival.particles.forEach((particle, index) => {
      particle.fromX = particle.scatterX;
      particle.fromY = particle.scatterY;
      particle.fromScale = 0.35;
      particle.toScale = 1;
      particle.fromOpacity = 0.45;
      particle.toOpacity = 1;
      particle.fromColor = particle.color;
      particle.toColor = destinations[index].color;
      particle.toX = destinations[index].x;
      particle.toY = destinations[index].y;
      particle.delay = Math.random() * 0.32;
    });

    const timeline = gsap.timeline({
      onComplete: () => {
        arrival.layer.remove();
        gsap.set(pageElement, { clearProps: "transform,opacity,visibility" });
        if (arrivalRef.current === arrival) {
          arrivalRef.current = null;
        }
      },
    });
    timeline.to(assemblyProgress, {
      value: 1,
      duration: 1.05,
      ease: "power2.inOut",
      onUpdate: () =>
        drawPageParticles(
          arrival.layer,
          arrival.particles,
          assemblyProgress.value,
          "assemble",
        ),
    });
    timeline
      .to(
        pageElement,
        { autoAlpha: 1, duration: 0.3, ease: "power2.out" },
        "-=0.16",
      )
      .to(arrival.layer, { opacity: 0, duration: 0.24 }, "<");
    arrival.timeline = timeline;
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      transitionToPage(getPageFromPath(), false);
    };
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      transitionRef.current.timeline?.kill();
      transitionRef.current.layer?.remove();
    };
  }, [transitionToPage]);

  useEffect(
    () => () => {
      arrivalRef.current?.timeline?.kill();
      arrivalRef.current?.layer.remove();
    },
    [],
  );

  const navigateToPage = useCallback(
    (page) => transitionToPage(page),
    [transitionToPage],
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
            <Topbar />
            {pageComponents[currentPage]}
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

export default App;
