# Change note — 2 December 2026: Softer Side new additions on the website (v5)

## Request
Ashleigh asked (2 Dec 2026, ~01:02 GMT) to do the website update now, so the five new Softer Side additions are available on ysmfwear.com, not just in Fourth Wall. She has GitHub open and will add the changed files to her PC repository herself — deliver changed files only, as a downloadable zip, as in v1–v4.

## Why the new items were not showing
The live site loads products from Fourth Wall's Storefront API, but only from two collections:
- Shop / "All YSMF clothing" (`clothing` in `assets/app.js`): Minimal + Midnight Luxe collections only.
- The Softer Side page (`soft`): the Minimal collection only, filtered by a name regex.

The five new products were created in Fourth Wall in the new "YSMF Softer Side" collection only (slug `ysmf-softer-side`) — they are not in the Minimal collection — so neither list could ever include them. Verified live 2 Dec 01:00 GMT: Softer Side page showed only the 5 older items, Shop showed 18 pieces, searches for Light Pink / Mint / Pale Pink / Bubblegum / Sky Blue returned 0 pieces.

## What changed in v5
1. **`assets/app.js` — `collectionProducts` now also fetches the Softer Side collection:**
   - New slug: `cfg.softerSideCollectionSlug || 'ysmf-softer-side'`.
   - `clothing`: fetches Minimal + Midnight Luxe + Softer Side, de-duplicated keeping the first collection a product came from (so items that are in both Minimal and Softer Side, e.g. Lavender, still count as Minimal for the Shop's Minimal filter).
   - `soft`: fetches Minimal + Softer Side, de-duplicated, then filters by the soft-product regex.
   - Soft regex extended with `mint|light pink|pale pink` (names already match via "Softer Side", this is belt-and-braces for future pieces).
   - No prices, delivery wording, sizing notes, tracking or other logic changed.
2. **`softer-side/index.html` — copy only:** meta/og description now lists the new colours (light pink, pale pink, mint, bubblegum, sky blue) alongside pigment blue, pigment pink and lavender; kicker "Blue / Pink / Lavender & more" → "Pink / Blue / Mint & more".
3. **`index.html` (homepage) — copy only:** Softer Side section now reads "Pigment blue. Pigment pink. Lavender. Plus light pink, pale pink, mint, bubblegum and sky blue."

## Files changed (v5, vs v4)
- `assets/app.js`
- `softer-side/index.html`
- `index.html`
- `_PROJECT_LOCAL/CHANGE_NOTES/2026-12-02-softer-side-new-additions-v5.md` — this note (new).

## Verification (2 Dec 2026)
- Edited `assets/app.js` passes `node --check`.
- `collectionProducts` logic extracted and run in Node against mock Fourth Wall data: Shop list = 8 deduped items including all 5 new ones (tagged `soft`), Lavender kept as `minimal`; Softer Side list = 6 items including all 5 new ones. All tests passed.
- **Not verified live** — the Storefront API collection slug `ysmf-softer-side` is taken from the public Fourth Wall collection URL (https://itsfains-shop.fourthwall.com/collections/ysmf-softer-side); it has not been called live with the site's storefront token. After deploying, check /shop/, /softer-side/ and one new product page in a browser.
- **Not published.** These files have not been put on GitHub or the live site. Ashleigh still needs to replace the files in her website folder, push to GitHub, and check the live pages.

## Rollback
Replace `assets/app.js`, `softer-side/index.html` and `index.html` with the v4 versions.
