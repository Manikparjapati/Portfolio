---
name: sidebar-logo-hide-short-viewport
description: Added media query to hide .brand-logo on desktop/tablet when viewport height is small
metadata:
  type: project
---

Added `@media (min-width: 641px) and (max-height: 680px) { .brand-logo { display: none; } }` rule in `src/components/Sidebar/sidebar.css` to hide the sidebar brand logo on desktop/tablet when viewport height is 680px or less, preventing navigation link overflow.
