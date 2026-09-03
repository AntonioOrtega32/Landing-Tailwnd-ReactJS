import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/Landing-Tailwnd-ReactJS/',
  plugins: [
    react(),
    tailwindcss(),
  ],

  server: {
    watch: {
      usePolling: true, // Le dice a Vite que revise los archivos activamente
      interval: 100,     // Lo hace cada 100ms
    },
  },
})