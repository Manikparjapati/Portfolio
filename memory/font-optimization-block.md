---
name: font-optimization-block
description: Changed all font-display from swap to block in src/index.css @font-face declarations
metadata:
  type: project
---

Changed all `font-display` values from `swap` to `block` across 12 `@font-face` declarations in `src/index.css` to prevent late-loading flash of unstyled text. The `font-display: block` value blocks text rendering until the font is fully loaded, then swaps in the fallback font instantly without flash.
