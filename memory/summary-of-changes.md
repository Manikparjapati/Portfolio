---
name: summary-of-changes
description: Summary of all completed user requests for the portfolio project
metadata:
  type: project
---

## Completed User Requests

### 1. Footer with copyright and logo stroke animation
- **Footer.jsx** (`src/components/Footer/Footer.jsx`): Created component with GSAP DrawSVG animation loading Logo.svg via fetch+DOMParser, staggered path animations with reduced-motion guard, brand logo link with opacity hover (0.7), and copyright text "© 2026 Manik Prajapati. All rights reserved."
- **footer.css** (`src/components/Footer/footer.css`): Styled footer with border-top, var(--color-surface) background, centered flex column, logo container with aspect-ratio 1950/288, and hover transitions
- **App.jsx**: Imported and added `<Footer />` inside `.page-wrapper` after ScrollArea

### 2. Sidebar width decreased on desktop/tablet
- **src/index.css**: Changed `--sidebar-width` from `16rem` to `12rem` (line 273)

### 3. Sidebar logo hidden on desktop/tablet when viewport height is small
- **src/components/Sidebar/sidebar.css**: Added `@media (min-width: 641px) and (max-height: 680px) { .brand-logo { display: none; } }` to prevent nav link overflow on short viewport heights

### 4. Font optimization to fix late loading
- **src/index.css**: Changed all 12 `@font-face` `font-display` values from `swap` to `block` to prevent FOUT/FOIT flash by blocking text rendering until fonts are fully loaded

### Earlier completed (Phase 2)
- "My Creative Process" section on home page (4 steps: Understand, Design, Develop, Polish & Deliver)
- Topbar search item for "My Creative Process"
- Font preload links added to `index.html` for MonaSans and New Kansas fonts
