# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built `dist/`

There are no tests or linters configured.

## What this is

The website for BlightVeil [BVL], a Star Citizen PvP org. The MVP goal is to move the org's information out of its Discord onto a public site, presented as a mobiGlas (the game's wrist computer) in BlightVeil branding. A members area with logins and backend integrations (event calendar, quartermaster / member bank, meta loadouts) is planned but has no API yet.

## Architecture

React 19 + Vite single-page app, plain JavaScript (no TypeScript), routed with React Router 7 in data mode (`createBrowserRouter` in `src/main.jsx`; imports come from `react-router` and `react-router/dom`).

### The site is a mobiGlas

The whole site is a recreation of Star Citizen's mobiGlas (the in-game wrist computer) in BlightVeil's colours and type. The page never scrolls: a fixed shell fills the viewport, and each page is an "app" opened from the dock at the bottom.

- `src/components/mobiglas/MobiGlas.jsx` is the layout route: the space background, the app viewport (`<Outlet />`) and the dock. It also runs the opening, in phases set as a class on the shell: `space` (empty space, waiting for any click, or Enter, Space or F1), `arm` (the left arm comes up), `opening` (the emitter's light fans up, the dock rises, the panels flicker in) and `open`. It plays on every load of `/`; deep links and reduced motion start `open`.
- `src/components/mobiglas/Panel.jsx` has `Panel` (header strip, glass body, glowing bottom lip) and `ListReader` (list on the left, the selected entry in a reader on the right), which most apps are built from.
- `src/components/mobiglas/Rays.jsx` draws the projection: an SVG beam from the emitter on the wrist to the header of every panel. It finds the panels itself (`.panel__head`), so apps need no wiring. It redraws every frame only while an app is opening, so the beams follow the panels as they grow out from the middle, and then stops. Each beam pulses slowly in brightness on its own rhythm, as the projector's light does in the game. It is off on narrow screens, where the arm is hidden.
- `src/components/mobiglas/sound.js` plays the interface sounds (`open`, `select`, `click`, `hover`). The shell triggers them by event delegation, so new buttons and links get them without any wiring. The dock has a mute button; the choice is kept in `localStorage`. Browsers block sound until the visitor has clicked or pressed a key; pressing the emitter is that first interaction.
- `src/components/mobiglas/icons.jsx` holds the line icons. They are drawn for this site; nothing is taken from the game's files.
- `src/apps/` has one component per app. `APPS` in `src/data/org.js` lists them in dock order with their path, dock label, title and lead; the routes in `src/main.jsx` must match it.

| URL | App | Modelled on |
| --- | --- | --- |
| `/` | `Home.jsx` | The game's Home dashboard: three columns of summary panels, each linking to its app |
| `/doctrine`, `/operations`, `/book-of-blood`, `/faq` | `Doctrine`, `Operations`, `BookOfBlood`, `Faq` | Journal / Contracts (`ListReader`) |
| `/path` | `Path.jsx` | Reputation: ranks list, requirements, discipline tiles |
| `/joining` | `Joining.jsx` | Three panels side by side |
| `/support` | `Support.jsx` | Wallet: one centred card |
| `/members` | `Members.jsx` | Shell only: disabled sign-in and "Not connected" modules |

Unknown paths render Home. These are client-side routes, so any static host needs a fallback to `index.html` (the Pages workflow copies it to `404.html`). `vite.config.js` reads `BASE_PATH` for hosting under a sub-path; the router's `basename` and the `MEDIA` path both follow `import.meta.env.BASE_URL`.

### Content lives in one data file

All copy and structured content is in `src/data/org.js` (org facts and links, the app list, pillars, what we look for, the blue/red standards, joining steps, progression path, disciplines, event types, schedule, Book of Blood encounters, FAQ, and the shorter passages in `COPY`). Components only lay it out. To change wording or add an entry, edit that file, not the JSX.

Book of Blood entries (`ENCOUNTERS`) are either `youtube` (id + `start` seconds, played in a click-to-load nocookie embed) or `video` (a local file in `public/media/`). Each needs a `poster` in `public/media/`.

### Media

`public/media/` holds the sigil (`mark.webp`), the logo lockup (`logo.webp`), the space background (`space.webp` and `space-1280.webp`, one frame of the org's own gameplay capture), the arm (`arm.webp`, the arm's silhouette cut from a frame of the same capture; the CSS that places it depends on where the emitter is in that image, see `.mg__arm`), a blurred copy of the background used as a drifting cloud layer (`space-clouds.webp`), the interface sounds (`sfx/*.mp3`, cut from the same gameplay capture) and gameplay clips. A looping clip is three files with one base name (`<name>.webm`, `<name>.mp4`, `<name>.webp` poster); `LoopVideo` in `src/components/media.jsx` takes that base name and only plays while on screen and `active`. The clips were copied from the BlightVeil section of zenematics.com, a sister site whose source is at `../zen-site-v1/`.

### Styles

Plain CSS, no framework. `src/styles/base.css` defines the design tokens (including the `--holo-*` and `--glass*` hologram tokens) and the shared primitives (`.btn`, `.tag`, `.card`, `.frame`, `.eyebrow`, `.page-header`). `mobiglas.css` is the shell, panels, entries, dock and the opening keyframes; `apps.css` is the per-app layout. Fonts are self-hosted through `@fontsource` imports in `src/main.jsx`.

Sizes are in `rem`, and the root font size follows the viewport (`html` in `base.css`), so the whole interface scales with the screen as the game's does. Below 900px wide the panels stack in one scrolling column and the dock becomes a sideways-scrolling strip.

### Motion

Kept cheap on purpose (an earlier 3D sigil made of many stacked layers lagged badly, so avoid effects that put dozens of elements on their own compositing layer):

- Only `opacity` and `transform` animate, all in CSS keyframes and transitions driven by the shell's phase class (`mg--space`, `mg--arm`, `mg--opening`, `mg--open`). There is no `backdrop-filter`.
- An app opens the way it does in the game: the view blanks for an instant, then the app appears small in the middle and grows out to fill the view (`app-grow` on the app's root element), while each `Panel` adds its own smaller grow and flicker, staggered by its `i` prop. The app viewport is keyed by path, so this replays whenever an app opens.
- Everything the mobiGlas shows gets the same projected-light treatment (the "Projected light" block in `mobiglas.css`): scanlines over each panel (`.panel__fx`, the overlay `Panel` renders), a thin fringe of colour down the sides of each frame, a glow on lit text, icons and controls, scanlines and a crimson wash on footage shown in a panel, and a brief dip in a panel's brightness now and then (`holo-dip` on `.panel__body`). New panels get all of it without extra work.
- The sigil on Home is a spinning hologram (`Sigil` in `Home.jsx`, `.holo` in `apps.css`): the flat mark stacked nine times along its depth inside one rotating box. Nine is deliberate; do not raise it much. The scanlines, glow and flicker sit on the outer box, which does not turn.
- The only 3D is a small `rotateY` on Home's outer columns and on `ListReader`'s list.
- The background is two layers, the nebula and the blurred cloud copy blended over it. Each drifts slowly on its own keyframes and shifts against the pointer by a different amount (the `--px` / `--py` variables `MobiGlas.jsx` sets on `.mg__space`), which gives the depth.
- Reduced motion turns all of it off: no opening, no flicker, no background drift.

## Brand rules

`arch-docs/branding/BLIGHTVEIL_BRANDING.md` is the source of truth for the visual identity; the tokens in `base.css` are copied from it. The rules that are easy to break:

- Dark mode only. No light theme and no theme toggle.
- Headings in Rajdhani 700, body in Barlow 400/600, system labels and identifiers in Share Tech Mono.
- Tags and badges have 4px corners. Pill shapes are prohibited.
- Tags and badges aside, the mobiGlas frames (panels, dock, the round open-app button) keep the game's rounded silhouette.
- The members area uses the `.page-header` block with a title and optional subtitle, and does not get a brand/logo header bar.

## Source material

`arch-docs/discord-content/` holds the raw Discord posts and org charts the site's copy is drawn from. Game-derived assets (the arm, the sounds, the background) come from the org's own gameplay capture, not from AI generation: generation tools are only for cleaning up or adapting existing assets. Don't invent org facts: take them from there or from the RSI org page (https://robertsspaceindustries.com/orgs/BVL), and leave members-area modules empty rather than filling them with placeholder data.

The sources disagree in places, and these are unresolved with the org:

- Squire is KM8 in `skill-progression.txt` but KM9 in `knight-structure.png`. The site uses KM8.
- The sponsoring Knight's rank is given as both "KM6 or higher" and "KM5 and onwards". The site says "a senior Knight".
- `rank_and_roles.png` and `SOV-Sovereign.png` use different rank names, so the site shows no rank ladder beyond the progression path.
- Event times in `when-do-play-host-events.txt` are marked work in progress and don't say AM or PM. The site assumes PM, US Eastern.
