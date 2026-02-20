import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/ for reference
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['basic_rogue.js']
  },
  server: {
    headers: {
      // for WASM
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp'
    },
  }
});