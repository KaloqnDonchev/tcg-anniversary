import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    // Service worker only (no install manifest): caches the app so it keeps
    // working if the club's WiFi drops after the first visit.
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2,svg,png,webp,jpg}'],
        navigateFallback: '/index.html',
      },
    }),
  ],
})
