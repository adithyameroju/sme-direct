import path from 'path'
import { fileURLToPath } from 'url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** GitHub Pages / static host: pass VITE_SITE_BASE=/repo-name/ at build time. Default ./ for relative roots. */
function productionBase(mode) {
  if (mode !== 'production') return '/'
  const b = process.env.VITE_SITE_BASE?.trim()
  if (!b || b === './') return './'
  return b.endsWith('/') ? b : `${b}/`
}

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  plugins: [react(), tailwindcss()],
  base: productionBase(mode),
  server: {
    /** Dedicated port (5190) so this app does not compete with other Vite apps on 5173. */
    port: 5190,
    /** If 5190 is taken, Vite tries the next free port so `dev:full` still starts. */
    strictPort: false,
    host: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
        /** Avoid Set-Cookie Domain mismatches when using localhost vs 127.0.0.1. */
        cookieDomainRewrite: '',
      },
    },
  },
  preview: {
    port: 4173,
    strictPort: false,
    host: true,
  },
}))
