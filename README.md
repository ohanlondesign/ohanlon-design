# ohanlon.design

Portfolio for Mark O'Hanlon. Astro static site, no CMS, no database.

- `src/content/projects/` — one markdown file per project. This is the content.
- `public/images/<project>/` — images, one folder per project.
- `src/styles/global.css` — all type and colour decisions live here.
- `src/components/` — reusable pieces (section, figure, YouTube facade).
- `src/pages/` — home, info, and the project page template.

Build: `npm install && npm run build` → output in `dist/`.
Local preview: `npm run dev`.

Deploy: Cloudflare Pages. Build command `npm run build`, output directory `dist`.

See HOW-TO-UPDATE.md for day-to-day editing.
