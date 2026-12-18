# RK career site, v2

React + Vite + Tailwind v4 rebuild on Portfolio-DS tokens (Crimson Rose primary, neutral grey), keeping the proof-sheet identity.
React Aria Components and Untitled UI icons are installed for Untitled UI components.

All pages are ported (20 routes, see `src/App.tsx`), including the new flagship case study, "Three streams and a stack". Nothing links to the old static site any more.
Pages ported from the static HTML (`Sprintox`, `AskAi`, `Earlier`, `Lead`, `Workbench`, `Notes`, `Note*`, `Toolkit`, `Path`, `About`, `WorkWithMe`) are now the source of their content. Edit them here, not in the static files.

    npm install
    npm run dev      # local preview
    npm run build    # output in dist/

Keep `node_modules/` out of Google Drive: install and build in a copy outside Drive (e.g. `rsync -a --exclude node_modules --exclude dist v2/ <tmp>/`).

Deploys: preview only so far, on RK's personal Vercel account in the `rk-career-site` project. Production still serves the static site; the parent `.vercelignore` excludes `v2/`.
Search for `Todo` and `Placeholder` in `src/pages` for content and images still needed from RK.
The content rules in the parent `CLAUDE.md` still apply: every number carries an evidence label; each case study ends with what didn't work yet.
