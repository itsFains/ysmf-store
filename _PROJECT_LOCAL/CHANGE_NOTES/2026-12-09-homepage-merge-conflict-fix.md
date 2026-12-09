# 9 Dec 2026 — Homepage merge-conflict fix
- index.html on main contained an unresolved merge conflict (<<<<<<< HEAD ... >>>>>>> 76bed015) in two places, which rendered the literal text "HEAD" at the top of the homepage and broke the navigation.
- Resolved by keeping the HEAD side in both places: the FORM-ready version with the "YSMF · FORM IS HERE" announcement and app.js?v=20261209-form.
- No other files changed. FORM products were already PUBLIC in Fourth Wall (all four AVAILABLE, collection "form" live), so no storefront change was needed.
