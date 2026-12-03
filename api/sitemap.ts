import { createClient } from '@supabase/supabase-js'

export const config = { runtime: 'edge' }

const SITE_URL = 'https://eternovatech.com'

// Static pages with their priorities and change frequencies
// IMPORTANT: Keep this in sync with scripts/prerender.js ROUTE_META
const STATIC_PAGES = [
  { path: '/',                               priority: '1.0', changefreq: 'weekly',  lastmod: '2026-07-07' },
  { path: '/services',                       priority: '0.9', changefreq: 'monthly', lastmod: '2026-07-07' },
  { path: '/contact',                        priority: '0.9', changefreq: 'monthly', lastmod: '2026-07-07' },
  { path: '/about',                          priority: '0.8', changefreq: 'monthly', lastmod: '2026-07-07' },
  { path: '/projects',                       priority: '0.8', changefreq: 'weekly',  lastmod: '2026-07-07' },
  { path: '/blog',                           priority: '0.9', changefreq: 'daily',   lastmod: '2026-07-07' },
  { path: '/services/web-design',            priority: '0.85',changefreq: 'monthly', lastmod: '2026-05-29' },
  { path: '/services/mobile-app-development',priority: '0.85',changefreq: 'monthly', lastmod: '2026-05-29' },
  { path: '/services/digital-marketing',     priority: '0.85',changefreq: 'monthly', lastmod: '2026-05-29' },
  { path: '/services/brand-identity',        priority: '0.85',changefreq: 'monthly', lastmod: '2026-05-29' },
  { path: '/services/ui-ux-design',          priority: '0.85',changefreq: 'monthly', lastmod: '2026-05-29' },
  { path: '/privacy',                        priority: '0.3', changefreq: 'yearly',  lastmod: '2026-05-29' },
]

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** Build a canonical URL — root keeps trailing slash, all others do not */
function buildLoc(path: string): string {
  return path === '/'
    ? `${SITE_URL}/`
    : `${SITE_URL}${path.replace(/\/$/, '')}`
}

function urlEntry(loc: string, lastmod: string, changefreq: string, priority: string): string {
  return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
}

function urlEntryWithImages(
  loc: string,
  lastmod: string,
  changefreq: string,
  priority: string,
  images: Array<{ loc: string; title: string; caption?: string }>
): string {
  const imageXml = images.map(img => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      ${img.caption ? `<image:caption>${escapeXml(img.caption)}</image:caption>` : ''}
    </image:image>`).join('\n')

  return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${imageXml}
  </url>`
}

export default async function handler(): Promise<Response> {
  const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL  || process.env.SUPABASE_URL || ''
  const supabaseKey  = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
                    || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
                    || process.env.SUPABASE_ANON_KEY
                    || ''

  // Collect all URL entries
  const entries: string[] = []

  // 1. Static pages — homepage gets image entries
  for (const page of STATIC_PAGES) {
    const loc = buildLoc(page.path)
    if (page.path === '/') {
      entries.push(urlEntryWithImages(loc, page.lastmod, page.changefreq, page.priority, [
        {
          loc: `${SITE_URL}/og-home.png`,
          title: 'Lush Software Development — Premium Digital Agency Homepage',
          caption: 'Lush Software Development — Premium Web Design & Digital Marketing Agency based in New Delhi, India',
        },
        {
          loc: `${SITE_URL}/hero_img-new2.png`,
          title: 'Lush Software Development Creative Agency Hero Image',
          caption: 'Premium creative agency team delivering digital excellence',
        },
      ]))
    } else {
      entries.push(urlEntry(loc, page.lastmod, page.changefreq, page.priority))
    }
  }

  // 2. Dynamic blog posts fetched from Supabase
  if (supabaseUrl && supabaseKey && supabaseUrl !== 'your-supabase-project-url') {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey)
      const { data: posts } = await supabase
        .from('posts')
        .select('slug, updated_at, created_at')
        .eq('status', 'published')
        .order('created_at', { ascending: false })

      if (posts && posts.length > 0) {
        for (const post of posts) {
          const lastmod = (post.updated_at || post.created_at || '').slice(0, 10) || '2026-05-29'
          entries.push(urlEntry(
            `${SITE_URL}/blog/${escapeXml(post.slug)}`,
            lastmod,
            'monthly',
            '0.7'
          ))
        }
      }
    } catch (err) {
      // If Supabase fails, fallback to known slugs from sitemap
      const knownSlugs = [
        'best-web-design-agency-startups-delhi-ncr',
        'ultimate-guide-local-seo-new-delhi',
        'ecommerce-website-cost-delhi-2026',
        'digital-marketing-strategies-connaught-place',
        'app-development-trends-tech-companies-south-delhi',
      ]
      for (const slug of knownSlugs) {
        entries.push(urlEntry(`${SITE_URL}/blog/${slug}`, '2026-05-29', 'monthly', '0.7'))
      }
      console.error('Sitemap: Supabase fetch failed, using fallback slugs', err)
    }
  } else {
    // No Supabase config: use known slugs
    const knownSlugs = [
      'best-web-design-agency-startups-delhi-ncr',
      'ultimate-guide-local-seo-new-delhi',
      'ecommerce-website-cost-delhi-2026',
      'digital-marketing-strategies-connaught-place',
      'app-development-trends-tech-companies-south-delhi',
    ]
    for (const slug of knownSlugs) {
      entries.push(urlEntry(`${SITE_URL}/blog/${slug}`, '2026-05-29', 'monthly', '0.7'))
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

${entries.join('\n\n')}

</urlset>`

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      // Cache for 1 hour on CDN edge, allow stale for 24h while revalidating
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
