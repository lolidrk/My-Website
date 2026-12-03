import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Allow Cloudflare quick tunnels (random *.trycloudflare.com subdomains)
    // so the dev server can be previewed on a phone.
    allowedHosts: ['.trycloudflare.com'],
  },
})
