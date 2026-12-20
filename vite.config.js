import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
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
