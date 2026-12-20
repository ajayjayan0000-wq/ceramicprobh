import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Set SITE_URL to publish somewhere other than the main domain, e.g.
// https://USER.github.io/REPO/ (the GitHub Pages workflow does this).
const MAIN_URL = 'https://ceramicpro-bahrain.com/'
const siteUrl = process.env.SITE_URL ? `${process.env.SITE_URL.replace(/\/+$/, '')}/` : MAIN_URL

// Point the share-preview tags at the address the site is served from.
// The canonical link and structured data keep naming the main domain.
const shareTags = {
  name: 'share-tags',
  transformIndexHtml: (html) =>
    html.replace(/<meta\s+(?:property|name)="(?:og:url|og:image|og:image:secure_url|twitter:image)"[^>]*>/g, (tag) =>
      tag.replace(MAIN_URL, siteUrl),
    ),
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: new URL(siteUrl).pathname,
  plugins: [react(), tailwindcss(), shareTags],
  // `npm run build:single` -> one JS bundle, packed into a standalone
  // index.html by scripts/make-single-file.mjs (photos embedded too).
  build: mode === 'single' ? {
    outDir: 'dist-single',
    copyPublicDir: false,
    chunkSizeWarningLimit: 2000,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { output: { codeSplitting: false } },
  } : {
    // The three.js chunk (~260 kB gzip) is lazy-loaded only near the 3D section.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Keep the 3D stack in its own chunk so it never blocks the first paint.
        manualChunks(id) {
          // React gets its own chunk so the lazy 3D chunk never captures it.
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react'
          if (/node_modules[\\/](three|@react-three)/.test(id)) return 'three'
          if (/node_modules[\\/](gsap|@gsap|lenis)/.test(id)) return 'motion'
        },
      },
    },
  },
}))
