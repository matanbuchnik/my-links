# CLAUDE.md

Rules for working in this project:

- **Plain files only**: HTML, CSS and JavaScript (ES modules). No framework, no build step, and no new npm packages. `serve` is used only for `npm start`.
- **Relative paths only** (`./style.css`, `./src/app.js`, `./data/links.js`). The site is published under a sub-path on GitHub Pages, so never use paths that start with `/`.
- **Data only through `getLinks()`** from `src/data/links.js`. Do not import `mockLinks` directly anywhere else. Today it is mock data; later `getLinks()` will fetch from a server that reads from a database.
- The page is in Hebrew: `lang="he"`, `dir="rtl"`. Prefer logical CSS properties (`margin-inline`, `padding-inline`).
- All styles go in `style.css`. The main color is in the `--accent` variable. Keep both the light and the dark theme working.
- Mobile: at a width of 360px the page must not scroll sideways (long text such as a URL has to wrap).
- Keep the "נתוני דמה" label visible next to the title as long as the data is mock data.
