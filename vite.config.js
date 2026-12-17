import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * GitHub Pages "project sites" are served from https://<user>.github.io/<repo>/
 * so every asset URL must be prefixed with "/<repo>/".
 *
 * Your repository is named "TransPaver", so the default base is "/TransPaver/".
 *
 * Changing the repo name?  Either edit the fallback below, or set VITE_BASE
 * when building, e.g.  VITE_BASE=/my-new-repo/ npm run build
 *
 * Using a user site (repo named <user>.github.io) or a custom domain?
 * Set the base to "/".
 */
const base = process.env.VITE_BASE || '/benjamin-portfolio/'

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split heavy vendor code so the first paint stays light.
        manualChunks(id) {
          if (id.includes('framer-motion')) return 'motion'
          if (id.includes('node_modules')) return 'vendor'
        },
      },
    },
  },
})
