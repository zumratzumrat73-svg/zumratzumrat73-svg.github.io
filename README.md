# Kamoliddin's homepage

Personal homepage for SWE2021, live at **https://zumratzumrat73-svg.github.io**.

Written from scratch in plain HTML and CSS (no template, no framework, no build step).

## Files

| File | Purpose |
|------|---------|
| `index.html` | The page: About, Education, Projects, Interests, Contact |
| `style.css` | All styling, including dark mode and mobile layout |
| `404.html` | Shown by GitHub Pages for missing pages |
| `favicon.svg` | Browser tab icon |
| `og-image.png` | Preview image when the link is shared in a messenger |

## Run locally

No install needed. Either open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Use the local server to check absolute paths. To preview the custom error page,
open [404.html](http://localhost:8000/404.html) directly. Python's server returns
its own error page for missing URLs. To test the automatic fallback, visit a
missing URL on the deployed GitHub Pages site.

## Edit

- Text content lives in `index.html`, one `<section>` per part of the page.
- Colours are CSS variables at the top of `style.css` (`:root`, plus a dark-mode block).

## Deploy

Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
Every push to `main` triggers the `pages-build-deployment` run in the Actions tab.

## Contributing

Issues and pull requests are welcome for how the site works or looks.
Please open an issue (not a PR) for anything in the personal content.
