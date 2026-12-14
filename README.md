# paz-team-site

Static site for https://paz.team, served by GitHub Pages from `main` (custom domain in `CNAME`). No build step.

| Page | French (main) | English |
|---|---|---|
| Paz Lab (home) | `/index.html` | `/en/index.html` |
| Apps and AI agents | `/apps/index.html` | `/en/apps/index.html` |

`/fr/` redirects to `/`. Shared styles are in `assets/site.css`. When you change copy on one language, change the other page too.

## Adding photos

Each photo slot is a `<div class="photo-todo" ...>` block (home page, "Réalisations" / "Work"). To fill one:

1. Put the image in `assets/photos/` (landscape, about 1600 x 1000, JPG under 300 KB), for example `assets/photos/go2.jpg`.
2. Replace the whole `<div class="photo-todo" ...>...</div>` block, in both `index.html` and `en/index.html`, with:

```html
<img class="photo" src="/assets/photos/go2.jpg" alt="Unitree Go2 robot dog with its Jetson Orin" loading="lazy">
```

For the portrait in the "who" block, replace `<div class="avatar" ...>...</div>` with
`<img class="avatar" src="/assets/photos/alexandre.jpg" alt="Alexandre Bouchard" style="object-fit:cover">`.
