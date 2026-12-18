# ramuxer.com

My personal and career website to know more about me and my skills.

Live at **https://ramuxer.com**.

## What's in this repo

| Path | What it is |
|---|---|
| `v2/` | **The live site.** React + Vite + Tailwind. All pages and content live here. |
| `*.html`, `site.css` (root) | The original static site, kept for reference. Not deployed. |
| `CLAUDE.md` | Rules and content guidelines for the site, read by Claude in every session. |

## Work on the site

```bash
cd v2
npm install
npm run dev      # local preview
npm run build    # production build in v2/dist/
```

## Hosting

Any static host works. Point it at this repo with:

- **Root directory:** `v2`
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **SPA fallback:** send unknown paths to `index.html` (see `v2/vercel.json`).
