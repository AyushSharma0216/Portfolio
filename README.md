# Ayush — Portfolio

A scroll-driven editorial portfolio. Built with **React 18 + Vite**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Build

```bash
npm run build
```

Static assets land in `dist/`. Vercel builds this automatically on push to `main`.

## Where to edit things

- `src/data.js` — name, bio, projects, skills, education, certificates, training, socials
- `src/App.jsx` — section markup, scroll/intersection logic, chrome
- `src/styles.css` — palette (CSS variables at the top), type scale, layout
- `public/` — resume PDF and other static assets

## Deploy

Pushes to `main` auto-deploy on Vercel.
