import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Proxies /api and /ws to the Django backend during development
// so the browser never has to deal with cross-origin requests.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:8000',
      '/ws': {
        target: 'ws://localhost:8000',
        ws: true,
      },
    },
  },
})