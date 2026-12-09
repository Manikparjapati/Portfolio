import { useEffect, useId, useRef, useState } from "react";
import "./footer.css";

const VIEWBOX_WIDTH = 1950;
const VIEWBOX_HEIGHT = 288;
const GRADIENT_ROTATION = 20;
const GRADIENT_SCALE_X = 360;
const GRADIENT_SCALE_Y = 175;

const Footer = ({ onNavigate }) => {
  const uid = useId().replace(/:/g, "");
  const maskId = `footer-logo-mask-${uid}`;
  const glowId = `footer-outline-glow-${uid}`;

  const [logoPath, setLogoPath] = useState("");
  const outlineRef = useRef(null);
  const glowRef = useRef(null);
  const rafRef = useRef(0);
  const targetRef = useRef({ x: VIEWBOX_WIDTH / 2, y: VIEWBOX_HEIGHT / 2 });
  const currentRef = useRef({ x: VIEWBOX_WIDTH / 2, y: VIEWBOX_HEIGHT / 2 });
  const initializedRef = useRef(false);

  useEffect(() => {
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
      const path = parsedLogo.documentElement.querySelector("path");
      const pathData = path?.getAttribute("d");

      if (parsedLogo.querySelector("parsererror") || !pathData) {
        throw new Error("The footer logo SVG is invalid or has no drawable path.");
      }

      if (!cancelled) {
        setLogoPath(pathData);
      }
    };

    loadLogo().catch((error) => {
      if (!cancelled) {
        console.error(error);
      }
    });

    return () => {
      cancelled = true;
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const applyGlowTransform = (x, y) => {
    if (!glowRef.current) return;
    glowRef.current.setAttribute(
      "gradientTransform",
      `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${GRADIENT_ROTATION}) scale(${GRADIENT_SCALE_X} ${GRADIENT_SCALE_Y})`,
    );
  };

  const stepGlow = () => {
    const current = currentRef.current;
    const target = targetRef.current;

    current.x += (target.x - current.x) * 0.15;
    current.y += (target.y - current.y) * 0.15;
    applyGlowTransform(current.x, current.y);

    if (
      Math.abs(target.x - current.x) < 0.1 &&
      Math.abs(target.y - current.y) < 0.1
    ) {
      rafRef.current = 0;
      return;
    }

    rafRef.current = window.requestAnimationFrame(stepGlow);
  };

  const updatePointerTarget = (clientX, clientY) => {
    const outline = outlineRef.current;
    if (!outline) return;

    const rect = outline.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    targetRef.current.x = ((clientX - rect.left) / rect.width) * VIEWBOX_WIDTH;
    targetRef.current.y = ((clientY - rect.top) / rect.height) * VIEWBOX_HEIGHT;
  };

  const scheduleGlowUpdate = (event, snapOnFirst = false) => {
    if (event.pointerType !== "mouse") return;
    updatePointerTarget(event.clientX, event.clientY);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentRef.current = { ...targetRef.current };
      applyGlowTransform(currentRef.current.x, currentRef.current.y);
      return;
    }

    if (snapOnFirst && !initializedRef.current) {
      currentRef.current = { ...targetRef.current };
      applyGlowTransform(currentRef.current.x, currentRef.current.y);
      initializedRef.current = true;
    }

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(stepGlow);
    }
  };

  const handlePointerEnter = (event) => scheduleGlowUpdate(event, true);
  const handlePointerMove = (event) => scheduleGlowUpdate(event);

  const handleLogoClick = (event) => {
    if (
      !onNavigate ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    onNavigate("home");
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <a
          href="/"
          className="footer-logo-wrap"
          aria-label="Manik Prajapati - Home"
          onClick={handleLogoClick}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
        >
          {logoPath ? (
            <>
              <svg
                className="footer-logo-base"
                viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d={logoPath}
                  fillRule="evenodd"
                  clipRule="evenodd"
                  fill="currentColor"
                />
              </svg>

              <div className="footer-logo-outline" ref={outlineRef} aria-hidden="true">
                <svg
                  viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  focusable="false"
                >
                  <mask
                    id={maskId}
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width={VIEWBOX_WIDTH}
                    height={VIEWBOX_HEIGHT}
                    fill="black"
                  >
                    <rect
                      fill="white"
                      width={VIEWBOX_WIDTH}
                      height={VIEWBOX_HEIGHT}
                    />
                    <path
                      d={logoPath}
                      fillRule="evenodd"
                      clipRule="evenodd"
                      fill="black"
                    />
                  </mask>
                  <path
                    d={logoPath}
                    fillRule="evenodd"
                    clipRule="evenodd"
                    fill={`url(#${glowId})`}
                    fillOpacity="0.22"
                  />
                  <path
                    d={logoPath}
                    fillRule="evenodd"
                    clipRule="evenodd"
                    strokeWidth="16"
                    stroke={`url(#${glowId})`}
                    strokeOpacity="0.32"
                    mask={`url(#${maskId})`}
                  />
                  <path
                    d={logoPath}
                    fillRule="evenodd"
                    clipRule="evenodd"
                    strokeWidth="7"
                    stroke={`url(#${glowId})`}
                    mask={`url(#${maskId})`}
                  />
                  <defs>
                    <radialGradient
                      id={glowId}
                      ref={glowRef}
                      cx="0"
                      cy="0"
                      r="1"
                      gradientUnits="userSpaceOnUse"
                      gradientTransform={`translate(${VIEWBOX_WIDTH / 2} ${VIEWBOX_HEIGHT / 2}) rotate(${GRADIENT_ROTATION}) scale(${GRADIENT_SCALE_X} ${GRADIENT_SCALE_Y})`}
                    >
                      <stop stopColor="var(--color-white)" />
                      <stop
                        offset="0.3"
                        stopColor="var(--color-accent)"
                        stopOpacity="0.95"
                      />
                      <stop
                        offset="0.65"
                        stopColor="var(--color-primary)"
                        stopOpacity="0.85"
                      />
                      <stop
                        offset="1"
                        stopColor="var(--color-primary)"
                        stopOpacity="0"
                      />
                    </radialGradient>
                  </defs>
                </svg>
              </div>
            </>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}Logo.svg`}
              alt=""
              className="footer-logo-img"
            />
          )}
        </a>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Manik Prajapati. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
