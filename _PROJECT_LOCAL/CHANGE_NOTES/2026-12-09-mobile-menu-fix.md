# 9 Dec 2026 — Mobile menu fix
- The hamburger menu button on mobile did nothing when tapped: the click handler in assets/redesign.js read whether the menu was open but never added the "open" class, so .mobile-menu stayed display:none. The CSS was fine (.mobile-menu.open{display:block} under 900px).
- Fixed the handler to toggle the "open" class (and "menu-open" on body) and set aria-expanded correctly.
- Bumped the cache-buster on the homepage only (redesign.js?v=20261209-menu-fix) so it picks the fixed file up immediately; other pages load the same file and pick it up as their short cache expires.
- No other files changed.
