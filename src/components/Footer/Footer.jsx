import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import "./footer.css";

gsap.registerPlugin(DrawSVGPlugin);

const Footer = () => {
  const logoRef = useRef(null);

  useEffect(() => {
    const logoContainer = logoRef.current;
    let animation;
    let cancelled = false;

    const loadLogo = async () => {
      const response = await fetch(`${import.meta.env.BASE_URL}Logo.svg`);
      if (!response.ok) {
        throw new Error(`Failed to load footer logo: ${response.status}`);
      }

      const markup = await response.text();
      const parsedLogo = new DOMParser().parseFromString(
        markup,
        "image/svg+xml",
      );
      const svg = parsedLogo.documentElement;
      const paths = svg.querySelectorAll("path");

      if (parsedLogo.querySelector("parsererror") || paths.length === 0) {
        throw new Error("The footer logo SVG is invalid or has no drawable paths.");
      }

      if (cancelled || !logoContainer) {
        return;
      }

      const inlineLogo = document.importNode(svg, true);
      inlineLogo.classList.add("footer-logo-img");
      inlineLogo.setAttribute("aria-hidden", "true");
      inlineLogo.style.color = "var(--color-primary)";
      inlineLogo.style.width = "100%";
      inlineLogo.style.height = "auto";
      logoContainer.replaceChildren(inlineLogo);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const inlinePaths = inlineLogo.querySelectorAll("path");

      const pathAnimations = Array.from(inlinePaths).map((path, index) => {
        const pathLength = path.getTotalLength();
        gsap.set(path, {
          drawSVG: "0%",
          fillOpacity: 0,
          strokeOpacity: 1,
          strokeWidth: 4,
          stroke: "var(--color-primary)",
        });

        return gsap.to(path, {
          drawSVG: "100%",
          duration: 1.8,
          ease: "none",
          delay: index * 0.05,
        });
      });

      animation = gsap.timeline({ repeat: -1, repeatDelay: 2 });
      pathAnimations.forEach((tween) => {
        animation.add(tween, 0);
      });

      animation.to(inlinePaths, {
        fillOpacity: 1,
        strokeOpacity: 0,
        strokeWidth: 0,
        duration: 0.5,
        ease: "power1.out",
        stagger: 0.02,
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

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="/home" className="footer-logo" aria-label="Manik Prajapati - Home">
            <span className="footer-logo-container" ref={logoRef}>
              <img
                src={`${import.meta.env.BASE_URL}Logo.svg`}
                alt=""
                className="footer-logo-img"
              />
            </span>
          </a>
        </div>
        <p className="footer-copyright">
          &copy; 2026 Manik Prajapati. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;