import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// import reactSsg from 'vite-plugin-react-ssg'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()], // Removed reactSsg() due to compatibility issues
  // @ts-expect-error ssgOptions is not in Vite UserConfig types by default
  // ssgOptions: {
  //   entries: [
  //     '/', '/about', '/contact', '/services', '/services/e-commerce', '/projects', '/privacy', '/blog',
  //     '/blog/design-systems-blueprint-digital-scalability',
  //     '/blog/cracking-seo-code-dominate-search-rankings-2026',
  //     '/blog/ecommerce-reengineered-maximizing-conversion-rates',
  //     '/blog/best-web-design-agency-startups-delhi-ncr',
  //     '/blog/ultimate-guide-local-seo-new-delhi',
  //     '/blog/ecommerce-website-cost-delhi-2026',
  //     '/blog/digital-marketing-strategies-connaught-place',
  //     '/blog/app-development-trends-tech-companies-south-delhi'
  //   ]
  // },
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // ── Code Splitting — improves LCP and TTI ──────────────────────────────
    rollupOptions: {
      output: {
        manualChunks: (id: string) => {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) {
            return 'vendor'
          }
          if (id.includes('node_modules/gsap')) {
            return 'gsap'
          }
          if (id.includes('node_modules/react-helmet-async')) {
            return 'seo'
          }
        },
      },
    },
    // ── Raise chunk size warning threshold ───────────────────────────────
    chunkSizeWarningLimit: 700,
    // ── Source maps off in production for security ────────────────────────
    sourcemap: false,
    // ── CSS code splitting for faster initial load ────────────────────────
    cssCodeSplit: true,
    // ── Target modern browsers (better tree-shaking) ──────────────────────
    target: 'es2017',
  },
})
