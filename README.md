# Portfolio: console-menu edition

A personal site whose home screen works like a game-console menu.
Plain HTML/CSS/JS, no framework, no build step needed to serve it.

## Edit your content
1. Open `js/content.js` and replace everything marked ✏️ (name, bio, projects, links).
2. Drop files into `assets/`: `resume.pdf`, a photo, project screenshots.
3. Regenerate the plain pages: `node tools/build.mjs`
   (writes `quick.html` and the share pages in `p/`).

## Run it locally
```
python -m http.server 5173
```
then open http://localhost:5173 (ES modules don't load from `file://`).

## Tests
```
node --test tests/
```

## Links worth sharing
- `/`: the menu
- `/quick.html`: everything on one plain page (for recruiters in a hurry)
- `/p/carescout.html`, `/p/gridcast.html`: per-project links with their own previews; they open the project inside the menu

## Deploy
Any static host works: GitHub Pages (push the repo, enable Pages) or Vercel/Netlify (import the repo, framework preset "Other").
There is deliberately no `build` script in `package.json`: Vercel would run it and then look for a `public/` folder.
The generated pages are committed, so run `node tools/build.mjs` (or `npm run pages`) yourself before pushing content changes.
Set `siteUrl` in `js/content.js` to the live URL, then rerun the build so share previews point at it.
