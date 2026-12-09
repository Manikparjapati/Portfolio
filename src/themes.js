export const DEFAULT_THEME_ID = "original";

const palette = (name, id, colors) => ({ id, name, colors });

export const themes = [
  palette("Original", "original", [
    "#050609",
    "#17191a",
    "#f5693c",
    "#ffb28f",
    "#e6fab9",
    "#f0ebe6",
  ]),
  palette("Berry", "berry", [
    "#9d174d",
    "#db2777",
    "#f472b6",
    "#fda4af",
    "#fbcfe8",
    "#fff1f6",
  ]),
  palette("Crimson", "crimson", [
    "#7f1d1d",
    "#dc2626",
    "#f87171",
    "#fca5a5",
    "#fee2e2",
    "#fff5f5",
  ]),
  palette("Lagoon", "lagoon", [
    "#0b3d3b",
    "#115e59",
    "#14b8a6",
    "#5eead4",
    "#cffafe",
    "#f0fdfa",
  ]),
  palette("Citrus", "citrus", [
    "#7c2d12",
    "#ea580c",
    "#f59e0b",
    "#fcd34d",
    "#fef3c7",
    "#fffdf4",
  ]),
  palette("Nordic", "nordic", [
    "#0f172a",
    "#1d4ed8",
    "#3b82f6",
    "#93c5fd",
    "#dbeafe",
    "#f8faff",
  ]),
  palette("Violet", "violet", [
    "#4c1d95",
    "#7c3aed",
    "#a78bfa",
    "#c4b5fd",
    "#ede9fe",
    "#faf5ff",
  ]),
  palette("Slate", "slate", [
    "#111827",
    "#374151",
    "#6b7280",
    "#d1d5db",
    "#e5e7eb",
    "#f9fafb",
  ]),
  palette("Amber", "amber", [
    "#4d3200",
    "#b7791f",
    "#f4b400",
    "#ffd766",
    "#fff1c2",
    "#fffbe6",
  ]),
];

const themeById = new Map(themes.map((theme) => [theme.id, theme]));
const paletteTokens = ["900", "700", "500", "300", "100", "50"];

const getLuminance = (hex) => {
  const channels = hex
    .slice(1)
    .match(/.{2}/g)
    .map((channel) => Number.parseInt(channel, 16) / 255)
    .map((channel) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
    );

  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
};

const getContrastRatio = (first, second) => {
  const [lighter, darker] = [getLuminance(first), getLuminance(second)].sort(
    (a, b) => b - a,
  );
  return (lighter + 0.05) / (darker + 0.05);
};

export const getTheme = (themeId) => themeById.get(themeId);

export const getStoredThemeId = () => {
  try {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    return themeById.has(savedTheme) ? savedTheme : DEFAULT_THEME_ID;
  } catch {
    return DEFAULT_THEME_ID;
  }
};

export const applyTheme = (themeId) => {
  const theme = getTheme(themeId);
  if (!theme) {
    throw new Error(`Unknown theme: ${themeId}`);
  }

  theme.colors.forEach((color, index) => {
    document.documentElement.style.setProperty(
      `--theme-${paletteTokens[index]}`,
      color,
    );
  });
  const rootStyle = getComputedStyle(document.documentElement);
  const ink = rootStyle.getPropertyValue("--color-ink").trim();
  const white = rootStyle.getPropertyValue("--color-white").trim();
  const primary = theme.colors[2];
  const textColor =
    getContrastRatio(ink, primary) >= getContrastRatio(white, primary)
      ? ink
      : white;
  document.documentElement.style.setProperty("--color-on-primary", textColor);
  document.documentElement.dataset.theme = theme.id;

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", theme.colors[0]);
  }
};
