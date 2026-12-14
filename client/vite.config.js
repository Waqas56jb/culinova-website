import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Serve the CARE page for /care and /care/admin in `vite dev` and `vite preview`
// (production hosting does the same via vercel.json / _redirects).
function careRoutes() {
  const rewrite = (req, _res, next) => {
    if (/^\/care(\/|\/admin\/?)?(\?.*)?$/.test(req.url)) {
      req.url = req.url.replace(/^\/care(\/admin)?\/?/, '/care/index.html')
    }
    next()
  }
  return {
    name: 'care-routes',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

export default defineConfig({
  plugins: [careRoutes(), react(), tailwindcss()],
  appType: 'spa',
  build: {
    rollupOptions: {
      // Main site + standalone CULINOVA CARE landing page (culinova.sa/care)
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        care: resolve(import.meta.dirname, 'care/index.html'),
      },
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
  preview: {
    // Ensure vite preview also serves index.html for deep links on refresh
  },
})
