/**
 * prerender.js — Static HTML Pre-renderer for Eternova Tech
 * ─────────────────────────────────────────────────────────────────────────────
 * Runs AFTER `vite build` to generate static HTML snapshots for every route.
 *
 * WHY: Without prerendering, Googlebot receives <div id="root"></div> (empty).
 * Google queues JS rendering separately — can take weeks. With prerendering,
 * every page has real title, meta description, canonical URL, and JSON-LD
 * structured data visible immediately without any JavaScript.
 *
 * BLOG ROUTES: Fetches all published blog post slugs from Supabase at build
 * time and generates /dist/blog/[slug]/index.html for EACH one dynamically.
 *
 * Usage:
 *   node scripts/prerender.js          (standalone)
 *   npm run build                      (runs automatically via build script)
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { createClient } from '@supabase/supabase-js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir   = path.resolve(__dirname, '../dist')
const SITE_URL  = 'https://eternovatech.com'
const BUILD_TS  = new Date().toISOString().slice(0, 10)

// ─── Per-route meta for static pages ─────────────────────────────────────────
const ROUTE_META = {
  '/': {
    title:       '#1 Web Design Agency New Delhi | Eternova Tech',
    description: "Eternova Tech is New Delhi's top-rated web design and digital marketing agency. We build blazing-fast, SEO-optimized websites for startups and businesses across Delhi NCR, Noida, Gurugram, and India.",
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'WebPage',
  },
  '/about': {
    title:       'About Eternova Tech | Premium Digital Agency New Delhi',
    description: 'Learn about Eternova Tech — a premier web design and digital marketing agency in New Delhi. Meet our creative team and discover our mission.',
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'AboutPage',
  },
  '/services': {
    title:       'Web Design & Digital Marketing Services Delhi | Eternova Tech',
    description: "Explore Eternova Tech's full digital services: web design, mobile app development, SEO, digital marketing, branding, and e-commerce for Delhi NCR businesses.",
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'CollectionPage',
  },
  '/services/web-design': {
    title:       'Web Design Services Delhi | Eternova Tech',
    description: 'Professional web design and development services in New Delhi. Fast, responsive, and SEO-optimized.',
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'WebPage',
  },
  '/services/mobile-app-development': {
    title:       'Mobile App Development Delhi | Eternova Tech',
    description: 'Native and cross-platform mobile app development services for startups and businesses.',
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'WebPage',
  },
  '/services/digital-marketing': {
    title:       'Digital Marketing Agency Delhi | Eternova Tech',
    description: 'Data-driven digital marketing, SEO, and social media campaigns that drive growth.',
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'WebPage',
  },
  '/services/brand-identity': {
    title:       'Brand Identity Design Delhi | Eternova Tech',
    description: 'Strategic branding, logo design, and brand identity systems for modern businesses.',
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'WebPage',
  },
  '/services/ui-ux-design': {
    title:       'UI/UX Design Agency Delhi | Eternova Tech',
    description: 'User-centric UI/UX design services for web and mobile applications.',
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'WebPage',
  },
  '/projects': {
    title:       'Portfolio — Award-Winning Projects | Eternova Tech',
    description: "Explore Eternova Tech's award-winning portfolio of web design, branding, and digital marketing projects for businesses across Delhi NCR and worldwide.",
    ogImage:     `${SITE_URL}/agensy-design.webp`,
    type:        'website',
    schema:      'CollectionPage',
  },
  '/contact': {
    title:       'Contact Eternova Tech | New Delhi Digital Agency',
    description: "Get in touch with Eternova Tech — New Delhi's top digital agency. Request a free consultation for web design, SEO, app development, or digital marketing.",
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'ContactPage',
  },
  '/privacy': {
    title:       'Privacy Policy | Eternova Tech',
    description: "Eternova Tech's privacy policy — how we collect, use, and protect your personal data in compliance with GDPR and Indian data protection laws.",
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'WebPage',
    // Privacy page should be indexable but lower priority
    noIndex:     false,
  },
  '/blog': {
    title:       'Eternova Tech Blog — Web Design, SEO & Digital Marketing Insights',
    description: "Explore the official Eternova Tech blog for expert tips on web design, local SEO in Delhi, digital marketing strategies, e-commerce, and app development. Published by New Delhi's premier digital agency.",
    ogImage:     `${SITE_URL}/og-home.png`,
    type:        'website',
    schema:      'CollectionPage',
  },
}

// ─── Fetch published blog slugs from Supabase ────────────────────────────────
async function fetchBlogSlugs() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL  || process.env.SUPABASE_URL || ''
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
                   || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
                   || process.env.SUPABASE_ANON_KEY
                   || ''

  const KNOWN_SLUGS = [
    'best-web-design-agency-startups-delhi-ncr',
    'ultimate-guide-local-seo-new-delhi',
    'ecommerce-website-cost-delhi-2026',
    'digital-marketing-strategies-connaught-place',
    'app-development-trends-tech-companies-south-delhi',
  ]

  if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('your-supabase')) {
    console.log('  ⚠  Supabase env vars not set — using known slugs list')
    return KNOWN_SLUGS
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey)
    const { data, error } = await supabase
      .from('posts')
      .select('slug, title, excerpt, meta_title, meta_description, og_image, updated_at, created_at')
      .eq('status', 'published')
      .order('created_at', { ascending: false })

    if (error) throw error

    if (!data || data.length === 0) {
      console.log('  ⚠  No published posts in Supabase — using known slugs list')
      return KNOWN_SLUGS
    }

    console.log(`  ✓  Fetched ${data.length} published blog posts from Supabase`)
    return data
  } catch (err) {
    console.warn('  ⚠  Supabase fetch failed — using known slugs list:', err.message)
    return KNOWN_SLUGS
  }
}

// ─── Generate per-page HTML injection block ───────────────────────────────────
function buildSeoBlock(route, meta) {
  // Canonical: never has trailing slash except root
  const canonical = route === '/'
    ? `${SITE_URL}/`
    : `${SITE_URL}${route.replace(/\/$/, '')}`

  const title = meta.title.includes('Eternova Tech')
    ? meta.title
    : `${meta.title} | Eternova Tech`
  const desc     = meta.description
  const ogImage  = meta.ogImage || `${SITE_URL}/og-home.png`
  const robots   = meta.noIndex
    ? 'noindex, follow, max-image-preview:large'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  // Breadcrumb JSON-LD
  const breadcrumbs = route.split('/').filter(Boolean).reduce((acc, seg, i, arr) => {
    const p = '/' + arr.slice(0, i + 1).join('/')
    const name = seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' ')
    return [...acc, { name, path: p }]
  }, [{ name: 'Home', path: '/' }])

  const breadcrumbSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: `${SITE_URL}${b.path}`,
    })),
  })

  return `
    <!-- ═══ Prerendered SEO Block — injected by scripts/prerender.js (${BUILD_TS}) ═══ -->
    <title>${title}</title>
    <meta name="description" content="${desc.replace(/"/g, '&quot;').replace(/\n/g, ' ')}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="en" href="${canonical}" />
    <link rel="alternate" hreflang="en-IN" href="${canonical}" />
    <link rel="alternate" hreflang="x-default" href="${canonical}" />
    <meta property="og:title" content="${title.replace(/"/g, '&quot;')}" />
    <meta property="og:description" content="${desc.replace(/"/g, '&quot;').replace(/\n/g, ' ')}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:type" content="${meta.type || 'website'}" />
    <meta property="og:site_name" content="Eternova Tech" />
    <meta property="og:locale" content="en_IN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title.replace(/"/g, '&quot;')}" />
    <meta name="twitter:description" content="${desc.replace(/"/g, '&quot;').replace(/\n/g, ' ')}" />
    <meta name="twitter:image" content="${ogImage}" />
    <script type="application/ld+json">${breadcrumbSchema}</script>
    <!-- ═══ End Prerendered SEO Block ═══ -->`
}

// ─── Inject SEO block into HTML template ─────────────────────────────────────
function injectSeo(template, route, meta) {
  const seoBlock = buildSeoBlock(route, meta)

  let html = template

  // 1. Remove generic <title> from template
  html = html.replace(/<title>[^<]*<\/title>/, '')
  // 2. Remove ALL existing canonical link tags (static fallback + any injected)
  html = html.replace(/<link rel="canonical"[^>]*>/gi, '')
  // 3. Remove all existing hreflang link tags
  html = html.replace(/<link rel="alternate" hreflang[^>]*>/gi, '')
  // 4. Remove generic robots meta (per-page version injected below)
  html = html.replace(/<meta name="robots"[^>]*>/gi, '')
  // 5. Remove generic description meta (per-page version injected below)
  html = html.replace(/<meta name="description"[^>]*>/gi, '')
  // 6. Remove all static og: meta tags (per-page versions injected below)
  html = html.replace(/<meta\s+property=["']og:[^"']*["'][^>]*\/?>/gi, '')
  html = html.replace(/<meta\s+[^>]*property=["']og:[^"']*["'][^>]*\/?>/gi, '')
  // 7. Remove static twitter: meta tags
  html = html.replace(/<meta\s+name=["']twitter:[^"']*["'][^>]*\/?>/gi, '')
  html = html.replace(/<meta\s+[^>]*name=["']twitter:[^"']*["'][^>]*\/?>/gi, '')
  // 8. Inject our full SEO block right after <head>
  html = html.replace('<head>', `<head>${seoBlock}`)

  return html
}

// ─── Write HTML to dist ───────────────────────────────────────────────────────
function writeHtml(route, html) {
  const filePath = route === '/'
    ? path.join(distDir, 'index.html')
    : path.join(distDir, route.slice(1), 'index.html')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, html, 'utf-8')
  console.log(`  ✓  ${route.padEnd(55)} → dist${route === '/' ? '/index.html' : route + '/index.html'}`)
}

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log('\n🔧  Eternova Tech Prerender — Generating static HTML snapshots\n')

  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    console.error('❌  dist/index.html not found. Run `npm run build:vite-only` first.')
    process.exit(1)
  }

  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')

  // ── Static routes ───────────────────────────────────────────────────────
  console.log('📄  Static routes:')
  for (const [route, meta] of Object.entries(ROUTE_META)) {
    writeHtml(route, injectSeo(template, route, meta))
  }

  // ── Dynamic blog routes ─────────────────────────────────────────────────
  console.log('\n📝  Dynamic blog routes:')
  const blogData = await fetchBlogSlugs()

  for (const item of blogData) {
    // Support both plain slug strings (fallback) and full Supabase post objects
    const slug     = typeof item === 'string' ? item : item.slug
    const title    = typeof item === 'string'
      ? slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
      : (item.meta_title || item.title)
    const desc     = typeof item === 'string'
      ? `Read expert insights on ${slug.replace(/-/g, ' ')} from Eternova Tech — Delhi's premier digital agency.`
      : (item.meta_description || item.excerpt || `Read ${item.title} on the Eternova Tech blog.`)
    const ogImage  = typeof item !== 'string' && item.og_image ? item.og_image : `${SITE_URL}/og-home.png`

    const meta = {
      title:       title,
      description: desc,
      ogImage:     ogImage,
      type:        'article',
      schema:      'BlogPosting',
    }
    writeHtml(`/blog/${slug}`, injectSeo(template, `/blog/${slug}`, meta))
  }

  const total = Object.keys(ROUTE_META).length + blogData.length
  console.log(`\n✅  Done! Generated ${total} prerendered HTML pages.`)
  console.log(`    Build timestamp: ${BUILD_TS}`)
  console.log('    Googlebot will now see real meta tags for every route without running JavaScript.\n')

  // ── Verify key files exist ──────────────────────────────────────────────
  console.log('🔍  Verification check:')
  const criticalRoutes = ['/', '/about', '/services', '/contact', '/privacy', '/blog', '/projects']
  let allOk = true
  for (const route of criticalRoutes) {
    const filePath = route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.slice(1), 'index.html')
    const exists = fs.existsSync(filePath)
    console.log(`  ${exists ? '✓' : '✗'}  ${route.padEnd(25)} → ${filePath}`)
    if (!exists) allOk = false
  }
  if (!allOk) {
    console.error('\n❌  Some prerendered files are missing! Check the output above.')
    process.exit(1)
  }
  console.log('\n🎉  All critical pages prerendered successfully!\n')
}

main().catch(err => {
  console.error('\n❌  Prerender failed:', err.message || err)
  process.exit(1)
})
