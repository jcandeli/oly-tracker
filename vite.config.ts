import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from https://<user>.github.io/oly-tracker/.
  // This must match the repository name.
  base: '/oly-tracker/',
  plugins: [react()],
})
