# Mind the Money — Teaser Videos

Short Swiss-Poster teaser videos for [`mindthemoney.kenpriore.ai`](https://mindthemoney.kenpriore.ai), built as standalone static HTML files for LinkedIn screen-record cuts.

Parallel project to [`MindtheGapVideos`](https://github.com/KenPriore/MindtheGapVideos). Kept in a separate repo so AI Studio overwrites on the main data site can't clobber the teaser code.

---

## What's here

```
mindthemoney-teaser-videos/
├── README.md
├── index.html            ← landing page, grid of teasers
├── teaser-v1/
│   ├── index.html        ← entry — loads React/Babel/animations/scenes
│   ├── animations.jsx    ← Stage, Scene, CountUp, WipeIn, FadeIn, SlideUp, etc.
│   ├── scenes.jsx        ← the 5 scene components
│   └── assets/           ← (empty — type-only teaser, no images needed)
└── .gitignore
```

## Tech stack

- Single static HTML per teaser. No build step. No npm, webpack, Vite.
- **React 18** via UMD CDN (`react.development.js` + `react-dom.development.js`)
- **Babel standalone** for in-browser JSX transpile
- Custom `requestAnimationFrame`-based timeline (`<Stage>`, `<Scene>`, `useTime()`)
- No external fonts — system Helvetica Neue stack
- No third-party animation libraries (no Framer Motion, no GSAP)
- Hard corners everywhere (`border-radius: 0` globally), flat colour blocks, no gradients/shadows

## Visual rules (locked)

- **Typeface:** Helvetica Neue → Helvetica → Arial. `font-weight: 900` for display, `300` for body, `700` for kickers.
- **Palette (Swiss):** red `#FF0000`, blue `#0057B8`, yellow `#FFCC00`, black `#000000`, white `#FFFFFF`.
- **Type composition:** flush-left, tight tracking on display (`letter-spacing: -0.04em`), wide tracking on small-caps kickers (`letter-spacing: 0.4em`, `text-transform: uppercase`).
- **Numbers** always **count up** with `easeOutCubic` over 1–1.5s. Never count down.

## Storyboard — teaser v1 (25s, 5 scenes × ~5s)

| # | t (s) | Background | Hero | Beat |
|---|-------|------------|------|------|
| 01 | 0–5 | black | `MIND THE MONEY` | title wipes in left-to-right |
| 02 | 5–10 | swiss-blue | `$2.34B` | counts up; `RAISED · 103 DEALS · Q1 2026` slides up |
| 03 | 10–15 | white | `63%` (red) | "Three companies took 63 cents of every dollar." + Relativity · Legora · Harvey staggered |
| 04 | 15–20 | black | `979` (yellow) | "Seed companies stalled. Raised seed 2023–2025. None raised again." |
| 05 | 20–25 | swiss-red | "The category just split in two." | black band slides up; URL types in |

## Hotkeys

| key | action |
|-----|--------|
| `Space` | play / pause |
| `H` | hide / show the playback bar (hide before screen-recording) |
| `R` | restart from scene 01 |

A small fixed footer playback bar shows scene number, elapsed time / total time, and a thin red progress bar. Hidden when `H` is pressed.

## Recording for LinkedIn

1. Open `https://kenpriore.github.io/MindtheMoneyVideos/teaser-v1/` in Chrome
2. Press **H** to hide the playback bar
3. **Loom Chrome extension** → "Current Tab" → record → wait 25s → stop. (Alternative: QuickTime `Cmd+Shift+5` → record screen region.)
4. Download MP4
5. Upload to LinkedIn alongside the post text

LinkedIn autoplay norms favour 25s or less. The teaser loops, so capturing one clean pass is enough.

## Deployment (GitHub Pages)

```bash
cd ~/ClaudeCode/mindthemoney-teaser-videos/
git init
git add .
git commit -m "Initial teaser v1"
gh repo create KenPriore/MindtheMoneyVideos --public --source=. --push
```

Then in the GitHub UI: **Settings → Pages → Source = `main` branch / `/` root → Save**. Wait ~1 minute.

- Landing: `https://kenpriore.github.io/MindtheMoneyVideos/`
- Teaser v1: `https://kenpriore.github.io/MindtheMoneyVideos/teaser-v1/`

## Why a separate repo

The main data site (`mindthemoney.kenpriore.ai`) is edited via AI Studio, which periodically rewrites the codebase. Keeping teaser code in its own repo means a regenerated data site can't accidentally clobber the videos — same rationale as `MindtheGapVideos`.

## Adding more teasers

1. Copy `teaser-v1/` → `teaser-v2/`
2. Edit `teaser-v2/scenes.jsx`
3. Add a new card to the grid in the root `index.html`
4. Commit & push — GitHub Pages picks it up
