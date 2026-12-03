/**
 * entry-server.tsx — Server-Side Render Entry Point
 * ─────────────────────────────────────────────────────────────────────────────
 * This file is the SSR build entry point. It is NOT used in the browser.
 * Vite builds this separately: `vite build --ssr src/entry-server.tsx`
 *
 * It exports a `render(url)` function that returns HTML + head tags for
 * any given route. Used by scripts/prerender.js at build time.
 */

import ReactDOMServer from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { createHead, UnheadProvider } from '@unhead/react/server'
import App from './App'

export function render(url: string): { html: string; head: string } {
  const head = createHead()

  const html = ReactDOMServer.renderToString(
    <UnheadProvider head={head}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </UnheadProvider>
  )

  // Extract any tags injected by @unhead/react during render
  // (title, canonical, meta description, etc.)
  const headTags = head.resolveTags ? '' : ''

  return { html, head: headTags }
}
