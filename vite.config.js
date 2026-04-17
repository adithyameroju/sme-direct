import path from 'path'
import { fileURLToPath } from 'url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  plugins: [react(), tailwindcss()],
  base: mode === 'production' ? './' : '/',
  server: {
    /** Dedicated port (5190) so this app does not compete with other Vite apps on 5173. */
    port: 5190,
    strictPort: true,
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
