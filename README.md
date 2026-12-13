# הקישורים שלי

A personal links page in Hebrew (RTL), built with plain HTML, CSS and JavaScript: no framework, no build step.

Features: search by title and description, a filter for each category, a copy button on each card, and a dark mode switch that stays saved.

## Running it

```bash
npm install
npm start
```

`npm start` runs [`serve`](https://www.npmjs.com/package/serve) on the folder. Open the local address it prints (usually http://localhost:3000).

> The page uses ES modules, so open it through a server and not straight from the file (`file://`).

## Structure

- `index.html`: the page
- `style.css`: all the styles (the main color is in `--accent`)
- `src/app.js`: the page logic
- `src/data/links.js`: **mock data**, read only through `getLinks()`

## Publishing

The site is static and uses only relative paths, so it can be published to GitHub Pages as it is, including under a sub-path.
