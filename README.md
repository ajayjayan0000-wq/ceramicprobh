# Ceramic Pro Bahrain — website

Single-page site built with React + Vite, Tailwind CSS v4, GSAP + Lenis and React Three Fiber.

```
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # serve the production build
```

- Content and verified business details: `src/data/content.js`
- Brand tokens (colours, fonts): `@theme` block in `src/index.css`
- Sections: `src/components/sections/`
- 3D paint-panel visual and its SVG fallback: `src/components/three/`
- Photography sources: `IMAGE_CREDITS.md`

## Images

Full-size originals are kept in `source-images/` (not deployed). The site serves resized
WebP files from `public/images/`. After adding or replacing a photo (same filename):

```
pip install pillow
python scripts/optimize-images.py   # writes the WebP sizes, updates content.js, rebuilds share.jpg
npm run build
```

## Deploying

`npm run build` produces the finished site in `dist/` — upload that folder to any static host.
Social and WhatsApp previews use absolute URLs on `https://ceramicpro-bahrain.com/` (see
`index.html`), so they only work once the site is live on that domain.

### GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`
(one-time setup: repository Settings > Pages > Source: "GitHub Actions"). It passes the
published address as `SITE_URL`, which sets the asset paths and share-preview URLs.
