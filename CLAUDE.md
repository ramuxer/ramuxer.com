# RK career site

> **Since 2026-11-15 the live site is `v2/` (React + Vite), not the static HTML in this folder.**
> Production (https://ramuxer.com) serves the v2 build. The static `.html` files here are the old version, kept for reference.
> Never run `vercel deploy --prod` on this folder: that would put the old static site back on ramuxer.com.
> Deploy v2 as described under "Deploy (Vercel, from GitHub)" below.

Static, hand-written HTML personal site for Ramamoorthy Kumar (RK), product design leader.
No build step, no framework, no JavaScript beyond the copy-email snippet. One stylesheet: `site.css`.
Concept: a typesetter's proof sheet: wide display type, marginal notes, evidence labels as proof marks.

Preview locally: the `rk-site` config in `RK OS/.claude/launch.json` copies this folder to a temp dir and serves it on port 8765.
If it fails with "Operation not permitted", macOS hasn't given the preview process access to Google Drive. In that case, copy the files to the session scratchpad and serve them from there. Opening the pages as `file://` skips `site.css` in the preview pane, so it isn't a valid check.

## Deploy (Vercel, from GitHub)

Source of truth: the GitHub repo **ramuxer/ramuxer.com**, branch `main`.
Live at **https://ramuxer.com** (also www.ramuxer.com and ramuxer.vercel.app), from the Vercel project **ramuxer** on RK's **personal** Vercel account (`ramuxer-3196`), never the Sprinto team.

The Vercel project is set to build from the repo: root directory `v2`, framework Vite, build `npm run build`, output `dist`.
- A push to `main` deploys to production. A push to any other branch, or a pull request, gets a preview URL.
- So "deploy" means: commit the change and push it to `main` (or merge a PR into `main`). Only push to `main` when RK asks.
- Don't use `vercel deploy` from this folder any more: the project now expects the repo layout, and the root static HTML must never go to production.

The résumé PDF (`v2/public/ramamoorthy-kumar-resume.pdf`) is built from `v2/resume/resume.html` with `node v2/resume/build-pdf.mjs`; rebuild and commit it if the résumé changed.

## Page map

| Group | Files | `aria-current` on |
|---|---|---|
| Home | `index.html` | none |
| Work | `work.html`, `work-sprintox.html`, `work-ask-ai.html`, `work-design-system.html`, `work-design-org.html`, `earlier.html` | Work |
| How I lead | `lead.html` | How I lead |
| Workbench | `workbench.html` | Workbench |
| Field Notes | `notes.html`, `note-*.html` | Field Notes |
| Toolkit / Path / About / Work with me | one file each | its own item |
| Not found | `404.html` | none |

## Page contract (every page)

Copy the shell from the nearest sibling page. Don't write it from memory.

- `<head>`: charset, viewport (`viewport-fit=cover`), `claude:viewport-fit-sides`, favicon (`favicon.svg`), `<title>` in the form `Page name · RK`, then Google Fonts (Archivo, IBM Plex Sans, IBM Plex Mono) and `site.css`.
- Header: `.top > .wrap`, the wordmark `RK<span>.</span>`, then the main nav, with its 8 items in this order: Work, How I lead, Workbench, Field Notes, Toolkit, Path, About, Work with me. Mark the current section with `aria-current="page"`.
- Inner pages open with `.page-head` (a `.crumb` back link if it's a child page, an `.eyebrow`, an `h1`, and a `.lede`).
- Content goes in `<section>` blocks, each with `aria-labelledby` or `aria-label`, wrapping a `.wrap`.
- Footer: `footer#contact` with the CTA headline, the email plus the copy button, LinkedIn, `.foot-nav` (Home plus the 8 nav items) and the verification line, followed by the copy-email `<script>`.
- If the nav changes, change it on **every** page, `404.html` included. Keep the header nav and footer nav in sync.

## Components (all in site.css; reuse them, don't invent new ones)

`.section-head` (280px label column + body) · `.doc` with `.rail` + `.prose` (long-form) · `.ledger > .row` (number / what / label) · `.work > .card` (with `.kicker`, `.proof`, `.miss` "Not yet") · `.stack > .layer` · `.streams`, `.ladder > .rung` · `.bench > .bench-item` · `.quotes > blockquote.q` · `.notes` list · `.shorts` · `.tools > .tool` · `.stages > .stage` · `.decision` + `.tradeoff` · `.callout` · `.flow` · `.doors > .door` · `.pager` (prev/next) · `.table-scroll` tables · `.btn` / `.btn.ghost` · `.more` link.

Colours, fonts and the measure are tokens on `:root`, and dark mode is redefined in both the `prefers-color-scheme` block and the `[data-theme="dark"]` block. Never hard-code a colour in a page. A new colour token must be added to all three blocks.

New grid containers need `minmax(0, 1fr)` tracks (see the end of `site.css`) so nothing causes horizontal scroll at 375px.

## Content rules (these are the site's voice; keep them)

- **Every number carries an evidence label**: `.label` plus `l-shipped` (live), `l-measured` (tracked against a baseline), `l-progress` (being built) or `l-target` (a goal). Never add a number without a source from RK. Don't round or upgrade a label.
- Each case study ends with what **didn't work yet** (`#not-yet` / `.miss`). Don't drop it.
- Plain, direct sentences. No hype words. British/Indian spelling appears in places ("colour", "standardise"), so match the surrounding page.
- Don't invent quotes, metrics, employers, dates or testimonials. If content is missing, leave a visible `TODO` and ask.

## Adding a page checklist

1. Copy the closest sibling, then set the title, the `aria-current` and the crumb.
2. Link it from its index (`work.html`, `notes.html`, and so on), and from `index.html` if it's featured.
3. Notes: add it to `notes.html` with the date and read time (`Mon YYYY · N min`).
4. Case studies: add `.pager` prev/next and update the neighbouring pages' pagers.
5. Verify: no broken links or anchors, and check the page at 375px and 1280px in both light and dark.

## Known gaps (as of 2026-11-11)

- No Open Graph or social meta yet. It needs the final domain first.
- About 60 inline `style="margin-top:…"`/`max-width:60ch` attributes. Prefer adding a utility class over adding more.