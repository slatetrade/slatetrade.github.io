# SlateTrade Official Website

Static multi-page corporate website for **SlateTrade** (`slatetrade.xyz`), operated by **Slate Software Limited**.

## Site Structure

All publishable static files live under `public/`:

- `/` (`public/index.html`) — Corporate overview, 4-layer architecture stack, product matrix, engineering principles, and open-source index.
- `/products/tidesift/` — TideSift 12-repository interactive Rust SDK matrix and upcoming Historical Market Data (Parquet).
- `/products/fulmar/` — Fulmar Sans-I/O HTTP/1.1, HTTP/2, HTTP/3, and WebSocket protocol family.
- `/products/karat/` — Karat compile-time-checked exact financial numerics.
- `/products/slate-carry/` — Slate Carry native Apple funding & carry terminal preview and early access.
- `/company/` — About Slate Software Limited, delivery roadmap, and direct contact channels.

## Local Preview

```sh
python3 -m http.server 8000 -d public
```

## Deployment

- **GitHub Pages**: Automatically deployed from `public/` via `.github/workflows/pages.yml` on push to `main`.
- **Cloudflare Pages**: Connect this repository with build command empty and build output directory set to `public`.
