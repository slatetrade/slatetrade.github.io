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

## Brand Assets

- `public/favicon.svg` — Browser favicon (`C3-B` open chevron caliper mark on `#06080C`).
- `public/assets/logo-mark.svg` — Transparent pure-vector `currentColor` mark.
- `public/assets/logo-dark.svg` / `public/assets/logo-light.svg` — Square vector marks on obsidian (`#06080C`) and white (`#FFFFFF`).
- `public/assets/logo-avatar-1024.png` / `public/assets/logo-avatar-light-1024.png` — 1024×1024 PNG avatars for GitHub organization and social profiles.

## Local Preview

```sh
python3 -m http.server 8000 -d public
```

## Deployment

- **GitHub Pages**: Automatically deployed from `public/` via `.github/workflows/pages.yml` on push to `main`.
- **Cloudflare Pages**: Connect this repository with build command empty and build output directory set to `public`.
