import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHead, UnheadProvider } from '@unhead/react/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

/**
 * HEAD DEDUPLICATION STRATEGY
 * ─────────────────────────────────────────────────────────────────────────────
 * The prerender script (scripts/prerender.js) injects SEO tags into <head>
 * BEFORE React hydrates. If we simply call createRoot().render(), @unhead/react
 * APPENDS new meta tags on top of the prerendered ones → duplicates.
 *
 * Fix: After React mounts, @unhead/react will update/replace existing tags by
 * using the document's existing head state as the initial state via `init`.
 * This tells @unhead to "own" those tags and deduplicate rather than append.
 *
 * We use createRoot (not hydrateRoot) because only <head> is prerendered,
 * not <div id="root"> — hydrateRoot would throw a mismatch error.
 */
const head = createHead({
  // Deduplicate against pre-existing tags in the document head.
  // @unhead will adopt prerendered tags and update them in-place.
  document,
})

const rootEl = document.getElementById('root')!

const app = (
  <StrictMode>
    <UnheadProvider head={head}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </UnheadProvider>
  </StrictMode>
)

// Always use createRoot — prerendering only populates <head>, not <div id="root">
createRoot(rootEl).render(app)
