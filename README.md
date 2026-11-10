# A little birthday world

A responsive birthday site built with React + Vite.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/ (host anywhere static)
```

## Personalize it

Everything lives in `src/config.js`:

- `herName`, `yourName`, `birthday` (`YYYY-MM-DD`), `timeZone` (IANA, e.g. `Asia/Kolkata`).
- `previewMode: true` skips the countdown while you preview (keep `false` for the real thing).
- `memories` (set `image` to e.g. `assets/first-date.jpg`), `answers`, `songs` (Spotify track IDs), `surpriseMessage`.
- `gallery`: the carousel photos. Replace the placeholder SVGs in `public/assets/gallery/` or point `src` at your own images.

Static files go in `public/assets/`. The old plain HTML/JS version is kept in `legacy/`.

The unlock is a presentation gate, not a security boundary.
