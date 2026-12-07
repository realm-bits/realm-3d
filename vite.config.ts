import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// A relative base lets the same build run from a domain root (realm-bits.github.io,
// Vercel) or from a project sub-path (username.github.io/repo/) without changes.
// Override with BASE_PATH=/some/path/ if absolute asset URLs are ever needed.
export default defineConfig({
  base: process.env.BASE_PATH ?? './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
