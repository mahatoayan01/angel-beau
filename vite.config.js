import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// If deploying to a subpath (e.g. GitHub Pages project site https://user.github.io/repo/),
// set base to '/repo/'. Keep '/' for Vercel, Netlify, or custom domains.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})
