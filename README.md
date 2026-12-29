# akhror.me

Personal portfolio for **Akhror Sharipov** — Harness Engineer at INEXBRAND AI and B.S. AI & Business student at AUT (ASU Partner), Tashkent.

Pure static site — **zero framework, zero bundler, works directly over `file://` double-click AND Cloudflare Workers Static Assets**.

## Live

- **URL:** [https://akhror.me](https://akhror.me) · [https://www.akhror.me](https://www.akhror.me)
- **Host:** Cloudflare Workers Static Assets (`wrangler.jsonc`, Worker `akhror-me`)
- **Email:** `hi@akhror.me` (Cloudflare Email Routing)

## Aesthetic (V9.1)

- **Canvas:** Pure open `Hero C` with Bayer 4×4 pixel-sand WebGL field (`vendor/sand-grain-field.js`) and Liquid Glass controls.
- **Themes:** `Alabaster` (default light) ↔ `Graphite` (dark monochrome) toggle (shortcut `T`).
- **Fonts (SIL OFL 1.1):** `Geist` + `Geist Mono`.
- **Icons & marks:** `Lucide` icons + official brand marks in `assets/`.

## Structure

- `data.js` — Single source of truth (`window.SITE_DATA`: profile, dynamic age from `birthDate`, education, systems, SMB experience, verified certificates + upcoming programs). See [HOW-TO-UPDATE.md](HOW-TO-UPDATE.md).
- `index.html` — Semantic shell + Liquid Glass SVG filters + modal + dock.
- `tokens.css` & `styles.css` — Monochrome design tokens, Liquid Glass refraction, layout, motion.
- `app.js` — Renders `SITE_DATA`, dynamic age/counts, Tashkent clock (`UTC+5`), theme/audio controls, drawers, cert filters, preview modal.
- `vendor/sand-grain-field.js` — WebGL Bayer 4×4 pixel-sand background field.
- `assets/` — Brand SVGs, `favicon.svg`, `og-preview.png`, `icons/` (Lucide), `audio/` (CC0 UI sounds), `certs/` (public-safe certificates only).
- `_headers` — Security headers (strict SHA-256 CSP, HSTS) and cache rules.
- `wrangler.jsonc` & `.assetsignore` — Cloudflare Workers Static Assets deploy config.

## Preview Locally

Double-click `index.html`, or run:

```bash
python -m http.server 8787 --bind 127.0.0.1
```

Open `http://127.0.0.1:8787/`.

## Deploy

Connected via **Cloudflare Workers Builds** (auto-deploy on push to `main` using `wrangler.jsonc`, no GitHub Actions needed).

Manual fallback:

```bash
npx wrangler deploy
```
