# aboutme

Personal site for Deb — a BCA student working toward cloud engineering, DevOps
and SRE.

**Live:** <https://aboutme.debsec.top>

## Stack

Static build, no server, no runtime.

- **Astro 7** — layouts and components, rendered to plain HTML at build time
- **Svelte 5** — one island only: the mobile nav sheet and theme toggle
- **Tailwind CSS 4** — utility layer
- **Rosé Pine base + Vice City neon** — the dark (main) and light (dawn)
  Rosé Pine palettes stay underneath, with Miami neon pink/cyan/yellow/orange
  used as flat fills, borders, hard shadows and accents
- **Cloudflare Workers** — serves `dist/` as static assets, with the custom
  domain attached in the dashboard

### Design direction

A 80s Miami editorial zine: oversized display type, asymmetrical poster
collage, squared corners, hard offset shadows, paper tape, halftone dots and
slightly rotated stickers. No rounded glass cards or gradient washes — the
only gradients are the hero sunset scene, the primary button fill and the CRT
sweep.

### Type

Three self-hosted Fontsource families, latin subset only, preloaded in
`Base.astro`:

- **Monoton** — neon-sign display, used only for the hero name
- **Bebas Neue** — condensed poster type for headings, nav, labels, buttons
- **Outfit Variable** — body and UI copy

### Graphics and motion

No external images or scripts are involved in the look: the hero sunset
(striped sun, perspective neon grid, palm silhouettes), the CRT scanline
overlay, the tape, halftone dots and the rotating About stamp are CSS and
inline SVG.

Each section has its own shape:

- **Hero** — sunset scene with a taped polaroid portrait, poster burst and a
  tilted marquee ticker
- **About** — editorial spread with a rotating circular stamp, coordinates
  margin note, drop cap and outlined `01`
- **What I can do** — a fixed dark "arcade cabinet" band with numbered menu
  rows that flip to neon pink on hover, framed by striped hazard tape
- **Interests** — a tilted pinboard with hand-placed, tilted stickers
- **Contact** — a giant email slab over a ruled ledger of profile links
- **Footer** — a flat reverse ticker and a compact sign-off row

Motion is CSS, not JavaScript. Entrance uses a `--stagger` index on each
element times a fixed keyframe step; ambient loops (hero scene drift, stamp
rotation, ticker scroll, faint CRT sweep) use `transform` / `opacity` only.
`prefers-reduced-motion` collapses every animation, transition and smooth
scroll, while keeping entrance content visible and tickers static.

## Local development

```bash
npm install
npm run dev        # dev server
npm run build      # static output to dist/
npm run preview    # serve the build locally
```

Two convenience scripts, neither required:

```bash
./serve.sh         # serve dist/ on 127.0.0.1:4321
./serve-lan.sh     # same, bound to 0.0.0.0 so a phone on the Wi-Fi can load it
```

## Layout

```
src/
  data/site.ts       site metadata, links and section content
  layouts/           Base.astro — document shell, meta, font preloads, theme bootstrap, CRT overlay
  components/        one file per section/part
    Nav.svelte       the only island (theme cycle, mobile sheet)
    Hero.astro       sunset scene, sun, grid, palms, portrait, ticker
    About.astro      editorial spread and rotating stamp
    WhatIDo.astro    dark arcade menu band
    Interests.astro  sticker pinboard
    Contact.astro    giant mail slab and ledger
    Ticker.astro     reusable scrolling strip (`tilt`, `reverse`)
    Marks.astro      inline brand marks
  styles/global.css  fonts, design tokens, theme blocks, component layer, reduced motion
```

`src/data/site.ts` holds the copy and links. Changing most content never means
touching markup.

## Theming

Two schemes: `main` (dark — "Miami after dark") and `dawn` (light — "daytime
Miami"), declared once in `global.css` and swapped by `:root` →
`prefers-color-scheme` → `[data-theme="dark" | "light"]`. The toggle cycles
system → light → dark and stores the explicit choice; "system" stores nothing,
so an untouched page keeps following the OS. A blocking inline script in
`<head>` applies the stored choice before first paint, so there is no flash of
the wrong theme.

Each scheme exposes two accent sets for every hue. `--color-<name>` is the
bright neon or Rosé Pine value, for decoration, fills and borders;
`--color-<name>-ink` is the same hue adjusted until it clears WCAG AA, for
anything a human reads. `--color-on-accent` chooses the readable ink for
coloured sticker fills. Print-style tokens (`--hard-shadow`, `--btn-hard`,
`--ticker-bg`/`-fg`/`-star`, `--tape`, `--dots`) and the hero/CRT scene tokens
(`--scene-*`, `--crt-*`) flip with the scheme so light mode gets a pastel
daytime scene and reversed hard shadows instead of a washed-out copy of dark
mode. Every ratio is measured rather than estimated — the numbers are recorded
beside the values in `global.css`. If you change a colour, re-check it.

## Deployment

Pushes to `main` deploy through Cloudflare. The build output is `dist/`; the
Worker has no code, only an assets binding.
