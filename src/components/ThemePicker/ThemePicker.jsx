import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Sun } from "lucide-react";
import {
  applyTheme,
  getStoredThemeId,
  getTheme,
  themes,
} from "../../themes";
import "./themePicker.css";

const paletteTokenNames = ["--swatch-900", "--swatch-700", "--swatch-500", "--swatch-300", "--swatch-100", "--swatch-50"];

const getPaletteStyle = (colors) =>
  Object.fromEntries(
    paletteTokenNames.map((token, index) => [token, colors[index]]),
  );

const ThemePicker = () => {
  const triggerRef = useRef(null);
  const selectedOptionRef = useRef(null);
  const revealCounterRef = useRef(0);
  const [selectedThemeId, setSelectedThemeId] = useState(getStoredThemeId);
  const [previewThemeId, setPreviewThemeId] = useState(null);
  const [pickerPosition, setPickerPosition] = useState(null);
  const [reveal, setReveal] = useState(null);

  const selectedTheme = getTheme(selectedThemeId);
  const previewTheme = getTheme(previewThemeId) ?? selectedTheme;

  useLayoutEffect(() => {
    applyTheme(previewTheme.id);
  }, [previewTheme]);

  useEffect(() => {
    if (!pickerPosition) {
      return undefined;
    }

    selectedOptionRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPickerPosition(null);
        setPreviewThemeId(null);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pickerPosition]);

  const openPicker = () => {
    if (pickerPosition) {
      setPickerPosition(null);
      setPreviewThemeId(null);
      return;
    }

    const bounds = triggerRef.current.getBoundingClientRect();
    const radius = Math.min(
      116,
      window.innerWidth * 0.32,
      window.innerHeight * 0.28,
    );
    const x = Math.min(
      Math.max(bounds.left + bounds.width / 2, radius + 32),
      window.innerWidth - radius - 32,
    );
    const y = Math.min(
      Math.max(bounds.top + bounds.height / 2, radius + 32),
      window.innerHeight - radius - 32,
    );

    setPickerPosition({ x, y, radius });
  };

  const chooseTheme = (theme, event) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setPickerPosition(null);
    setPreviewThemeId(null);
    triggerRef.current?.focus();

    if (reducedMotion) {
      localStorage.setItem("portfolio-theme", theme.id);
      applyTheme(theme.id);
      setSelectedThemeId(theme.id);
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || bounds.left + bounds.width / 2;
    const y = event.clientY || bounds.top + bounds.height / 2;
    const radius = Math.max(
      Math.hypot(x, y),
      Math.hypot(window.innerWidth - x, y),
      Math.hypot(x, window.innerHeight - y),
      Math.hypot(window.innerWidth - x, window.innerHeight - y),
    );

    revealCounterRef.current += 1;
    setReveal({
      theme,
      x,
      y,
      radius,
      key: `${theme.id}-${revealCounterRef.current}`,
    });
  };

  const finishReveal = (event) => {
    if (event.animationName !== "theme-circle-reveal" || !reveal) {
      return;
    }

    localStorage.setItem("portfolio-theme", reveal.theme.id);
    applyTheme(reveal.theme.id);
    setSelectedThemeId(reveal.theme.id);
    setReveal(null);
  };

  const closePicker = () => {
    setPickerPosition(null);
    setPreviewThemeId(null);
  };

  return (
    <>
      <button
        ref={triggerRef}
        className="topbar-button topbar-theme"
        type="button"
        aria-label={`Choose theme. Current theme: ${selectedTheme.name}`}
        aria-expanded={Boolean(pickerPosition)}
        aria-haspopup="dialog"
        aria-controls="theme-picker-options"
        onClick={openPicker}
      >
        <Sun size={18} aria-hidden="true" />
      </button>

      {pickerPosition &&
        createPortal(
          <>
            <button
              className="theme-picker-backdrop"
              type="button"
              tabIndex="-1"
              aria-label="Close theme picker"
              onClick={closePicker}
            />
            <div
              className="theme-picker-orbit"
              id="theme-picker-options"
              role="dialog"
              aria-label="Choose a color theme"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setPreviewThemeId(null);
                }
              }}
              style={{
                left: `${pickerPosition.x}px`,
                top: `${pickerPosition.y}px`,
              }}
            >
              <div className="theme-picker-center" aria-live="polite">
                <strong>{previewTheme.name}</strong>
                <span>Choose a theme</span>
              </div>
              {themes.map((theme, index) => {
                const angle =
                  ((index / themes.length) * 360 - 90) * (Math.PI / 180);
                const x = Math.cos(angle) * pickerPosition.radius;
                const y = Math.sin(angle) * pickerPosition.radius;
                const isSelected = selectedThemeId === theme.id;

                return (
                  <button
                    key={theme.id}
                    ref={isSelected ? selectedOptionRef : undefined}
                    className={`theme-picker-option${isSelected ? " is-selected" : ""}`}
                    type="button"
                    aria-label={`${theme.name} theme${isSelected ? ", selected" : ""}`}
                    aria-pressed={isSelected}
                    title={theme.name}
                    data-theme={theme.id}
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                      "--option-index": index,
                      ...getPaletteStyle(theme.colors),
                    }}
                    onMouseEnter={() => setPreviewThemeId(theme.id)}
                    onFocus={() => setPreviewThemeId(theme.id)}
                    onClick={(event) => chooseTheme(theme, event)}
                  />
                );
              })}
            </div>
          </>,
          document.body,
        )}

      {reveal &&
        createPortal(
          <div
            key={reveal.key}
            className="theme-circle-reveal"
            aria-hidden="true"
            onAnimationEnd={finishReveal}
            style={{
              "--reveal-x": `${reveal.x}px`,
              "--reveal-y": `${reveal.y}px`,
              "--reveal-radius": `${reveal.radius}px`,
              "--reveal-color": reveal.theme.colors[2],
            }}
          />,
          document.body,
        )}
    </>
  );
};

export default ThemePicker;
