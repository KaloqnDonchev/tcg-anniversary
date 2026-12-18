# TCG Anniversary – Christmas Edition

Mobile site for a one-night anniversary/Christmas event at the **Checkpoint Ruse** game store (late December 2026). Players scan a QR code, pick their TCG (Riftbound, Magic: the Gathering, Flesh and Blood, One Piece, Disney Lorcana), and tick off 9 missions. At **3, 6 and 9** completed missions they get a reward from the bar; 9/9 also shows a final thank-you message. Source brief: `TCG_Anniversary.docx`.

## Commands
- `npm run dev -- --host`: dev server, reachable from a phone on the same network
- `npm run build`: production build into `dist/`
- `npm run preview -- --host`: serve the build locally
- `npm run qr -- <url> [out.png]`: print-ready QR code for the deployed URL

## Stack
- Vite + React 19, plain JavaScript (no TypeScript), `react-router-dom` (routes: `/`, `/:gameId`, `/:gameId/reward/:tier`)
- `motion` (`motion/react`) for animations; `<MotionConfig reducedMotion="user">` is set in `App.jsx`
- Plain CSS with custom properties, no Tailwind. `src/styles/base.css` holds the neutral theme, layout and components; `src/styles/themes.css` holds per-game overrides keyed on `[data-game]`
- `vite-plugin-pwa`: service worker only (no install manifest), so the app still works if the club WiFi drops
- Static deploy on Vercel; `vercel.json` rewrites all paths to `index.html`
- No backend. Progress is stored in `localStorage` under `tcg-anniv:v1` as `{ [gameId]: { done: missionId[], claimed: (3|6|9)[] } }`. Bump the key version if the shape changes. Rewards work on trust: "claimed" only stops the reward from showing as new again.

## Where things are
- `src/data/missions.js`: mission texts, copied **verbatim** from the docx. Shared missions plus per-game slot overrides. Don't reword them unless the organiser asks.
- `src/data/copy.js`: every other user-facing string (Bulgarian). Strings marked `TODO(organiser)` still need sign-off.
- `src/data/games.js`: game list and order. Set `logo` to a file in `public/logos/` once official logos are available; until then the name is typeset.
- `src/components/CardFall.jsx`: the home backdrop. A canvas with card backs falling and spinning like snow, mixed with snowflakes: one original geometric back per game plus the Checkpoint dragon (`public/logos/checkpoint-logo.webp`). The backs are pre-rendered once to offscreen canvases. Under reduced motion it draws a single still frame.
- `public/logos/checkpoint-logo.webp`: the club's logo (transparent). Used on the home page and as the favicon.

## Conventions
- Code, identifiers and comments in English; all UI text in Bulgarian (mission titles stay in English, "You, the …", as in the brief).
- Mobile-first: design for 360–430px width, use `100dvh`, respect `env(safe-area-inset-*)`, touch targets of at least 44–48px. Desktop only needs to be centred, not designed.
- Fonts: **Alegreya** (body) + **Alegreya SC** (headings) via `@fontsource`, loading only the `cyrillic-*` and `latin-*` subsets. Any new font **must have Cyrillic**.

## Visual rules (avoid the generic AI look)
- Each game has its own material and its own "energy" pips: MTG mana orbs, FaB pitch strips (red/yellow/blue = rewards I/II/III), One Piece DON!! cards that flip, Lorcana lore hexes, Riftbound hextech runes. New visual work should extend this idea, not flatten it.
- Shared language: chamfered card corners (`--chamfer`), engraved gold, paper grain overlay, small-caps headings, ornament dividers.
- Don't use purple/blue "AI" gradients, glassmorphism, emoji as icons, Inter/Poppins, centred hero + 3 feature cards, or generic shadcn-style cards.
- Every animation must degrade gracefully under `prefers-reduced-motion`.
