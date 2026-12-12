# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built `dist/`

There are no tests or linters configured.

## What this is

The website for BlightVeil [BVL], a Star Citizen PvP org. The MVP goal is to move the org's information out of its Discord onto a public site. A members area with logins and backend integrations (event calendar, quartermaster / member bank, meta loadouts) is planned but has no API yet.

## Architecture

React 19 + Vite single-page app, plain JavaScript (no TypeScript), routed with React Router 7 in data mode (`createBrowserRouter` in `src/main.jsx`; imports come from `react-router` and `react-router/dom`).

| URL | Page component | Notes |
| --- | --- | --- |
| `/` | `src/pages/Landing.jsx` | Public page. Each section is a function in this one file. |
| `/members` | `src/pages/Members.jsx` | Shell only: disabled sign-in and "Not connected" module cards. |

Unknown paths fall back to the landing page. `/members` is a client-side route, so any static host needs a fallback to `index.html`. `vite.config.js` reads `BASE_PATH` for hosting under a sub-path; the router's `basename` and the `MEDIA` path both follow `import.meta.env.BASE_URL`.

### Content lives in one data file

All copy and structured content for the landing page is in `src/data/org.js` (org facts and links, pillars, what we look for, the blue/red standards, joining steps, progression path, disciplines, event types, schedule, Book of Blood encounters, FAQ). Components only lay it out. To change wording or add an entry, edit that file, not the JSX.

Book of Blood entries (`ENCOUNTERS`) are either `youtube` (id + `start` seconds, played in a click-to-load nocookie embed) or `video` (a local file in `public/media/`). Each needs a `poster` in `public/media/`.

### Media

`public/media/` holds the sigil (`mark.webp`), the logo lockup (`logo.webp`), and gameplay clips. A looping clip is three files with one base name (`<name>.webm`, `<name>.mp4`, `<name>.webp` poster); `LoopVideo` in `src/components/media.jsx` takes that base name and only plays while on screen and `active`. These assets were copied from the BlightVeil section of zenematics.com, a sister site whose source is at `../zen-site-v1/`.

### Styles

Plain CSS, no framework. `src/styles/base.css` defines the design tokens and the shared primitives (`.btn`, `.tag`, `.card`, `.frame`, `.eyebrow`, `.reveal`, `.page-header`); `landing.css` and `members.css` are per page and imported by their page component. Fonts are self-hosted through `@fontsource` imports in `src/main.jsx`.

### Scroll effects

The landing page's motion is tied to the scroll position, modelled on the scroll scenes of zenematics.com. Two mechanisms, both chosen to stay cheap (an earlier 3D sigil made of many stacked layers lagged badly, so avoid effects that put dozens of elements on their own compositing layer):

- **Pinned scenes** (the hero's sigil portal, the Doctrine pillars) use `useScrollScene` in `src/components/scroll.js`: a tall section whose first child is `position: sticky`, and an `update(t)` callback that gets the progress through it. It runs once per frame at most, only while the scene is near the screen, and should only write transforms, opacity, CSS variables or a mask.
- **Everything else** uses CSS scroll-driven animations (`animation-timeline: view()` and named `view-timeline`s), in the block at the end of `landing.css`. They sit inside `@supports (animation-timeline: view())`; other browsers fall back to the `.reveal` fade-in from `base.css`.

Reduced motion turns all of it off: the scenes render unpinned and static, and the CSS animations are inside `prefers-reduced-motion: no-preference`.

## Brand rules

`arch-docs/branding/BLIGHTVEIL_BRANDING.md` is the source of truth for the visual identity; the tokens in `base.css` are copied from it. The rules that are easy to break:

- Dark mode only. No light theme and no theme toggle.
- Headings in Rajdhani 700, body in Barlow 400/600, system labels and identifiers in Share Tech Mono.
- Tags and badges have 4px corners. Pill shapes are prohibited.
- Subpages (everything except the landing page) use the `.page-header` block with a title and optional subtitle, and do not get a brand/logo header bar.

## Source material

`arch-docs/discord-content/` holds the raw Discord posts and org charts the site's copy is drawn from. Don't invent org facts: take them from there or from the RSI org page (https://robertsspaceindustries.com/orgs/BVL), and leave members-area modules empty rather than filling them with placeholder data.

The sources disagree in places, and these are unresolved with the org:

- Squire is KM8 in `skill-progression.txt` but KM9 in `knight-structure.png`. The site uses KM8.
- The sponsoring Knight's rank is given as both "KM6 or higher" and "KM5 and onwards". The site says "a senior Knight".
- `rank_and_roles.png` and `SOV-Sovereign.png` use different rank names, so the site shows no rank ladder beyond the progression path.
- Event times in `when-do-play-host-events.txt` are marked work in progress and don't say AM or PM. The site assumes PM, US Eastern.
