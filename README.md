# paz-team-site

Static site for https://paz.team, served by GitHub Pages from `main` (custom domain in `CNAME`). No build step.

| Page | French (main) | English |
|---|---|---|
| Home | `/index.html` | `/en/index.html` |
| Apps and AI agents | `/apps/index.html` | `/en/apps/index.html` |

`/fr/` redirects to `/`. Shared styles are in `assets/site.css`. When you change copy on one language, change the other page too.

## Photos

Photos live in `assets/photos/` as WebP. Build cards (home page, "Réalisations" / "Work") use 4:5 images at 960 x 1200, about 100 KB each. The round portrait is 168 x 168.

To add or swap a build photo, export a 4:5 image at 960 x 1200 (WebP, quality around 78), put it in `assets/photos/`, and point the card's `<img class="photo">` to it in both `index.html` and `en/index.html`, with alt text in each language.
