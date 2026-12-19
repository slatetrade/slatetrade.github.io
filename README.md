# slatetrade.xyz

Official static website for **SlateTrade**, **Slate Carry**, and the **TideSift** open-source Rust protocol ecosystem, operated by **Slate Software Limited**.

## Structure

- `public/` — zero-build static site (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `404.html`, `robots.txt`, `sitemap.xml`, `_headers`, and optimized WebP previews in `public/assets/`).
- `.github/workflows/pages.yml` — deploys `public/` to GitHub Pages on pushes to `main`.

## Local preview

```sh
python3 -m http.server 8080 --directory public
```

## Deployment

- **GitHub Pages:** automatically deployed from `public/` via `.github/workflows/pages.yml` to `https://slatetrade.github.io/`.
- **Cloudflare Pages (`slatetrade.xyz`):** connect `slatetrade/slatetrade.github.io`, leave **Build command** empty, set **Build output directory** to `public`, and attach custom domain `slatetrade.xyz`.
