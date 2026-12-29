# AGENTS.md — `akhror.me`

Public static portfolio repository for **Akhror Sharipov** (`https://akhror.me`).

## Entry Points
- **Content edits (copy, projects, certs, links):** edit `data.js` only (see `HOW-TO-UPDATE.md`).
- **Layout & visual changes:** `index.html`, `tokens.css`, `styles.css`, `app.js`, `vendor/sand-grain-field.js`.
- **Deploy config:** `wrangler.jsonc` + `.assetsignore` + `_headers` (Cloudflare Workers Static Assets, Worker `akhror-me`).

## Rules (Strict — Public Repo)
- **Zero secrets & zero PII:** never commit personal emails (only public `hi@akhror.me`), phone numbers, tokens, IDs, or proctored certificate pages with webcam photos.
- **Zero drafts or binaries:** never commit internal design `.md` drafts, `.mp4` videos, `.wrangler/`, or `node_modules/`.
- **Zero private references:** never mention private repository names, internal ops paths, or unpublished client details.
- **Verify before push:** keep `file://` compatibility and strict CSP in `_headers` intact (update the inline script SHA-256 hash in `_headers` if any inline `<script>` changes).
- **Source of truth:** this repo owns the live site only. Personal CV archives, private original certificates, and internal workflows live outside this public repository.
