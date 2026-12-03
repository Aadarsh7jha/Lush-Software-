import { useHead, useSeoMeta } from '@unhead/react'
import { SITE_URL, SITE_NAME } from '../utils/seoSchemas'
import { useLocation } from 'react-router-dom'

const DEFAULT_OG_IMAGE = `${SITE_URL}/og-home.png`
const TWITTER_HANDLE = '@lushsoftwaredevelopment'

/** Normalises a path for use in canonical URLs.
 *  - Root stays as `/`
 *  - All other paths lose any trailing slash
 *  - Ensures it always starts with `/`
 */
function normaliseCanonicalPath(raw: string): string {
  if (!raw || raw === '/') return '/'
  // Strip trailing slash (we use trailingSlash:false on Vercel)
  return raw.replace(/\/+$/, '') || '/'
}

export interface SEOProps {
  title: string
  description: string
  path?: string           // e.g. '/about' — used to build canonical URL
  ogImage?: string
  ogType?: 'website' | 'article'
  noIndex?: boolean
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  keywords?: string       // additional page-level keywords
  datePublished?: string  // ISO 8601, e.g. '2026-05-19'
  dateModified?: string   // ISO 8601, e.g. '2026-05-19'
  author?: string         // author name for article pages
  locale?: string         // e.g. 'en_IN', 'en_US' (default: 'en_IN')
  hreflangAlternates?: Array<{ lang: string; url: string }> // additional hreflang pairs
  articleSection?: string // e.g. 'Web Design', 'SEO'
  wordCount?: number      // for blog posts
  noTitleSuffix?: boolean // skip the "| Lush Software Development" suffix
  robotsIndex?: boolean   // custom robots index config
  robotsFollow?: boolean  // custom robots follow config
  canonicalUrl?: string   // custom canonical URL override (full URL)
  twitterImage?: string   // custom Twitter sharing image
}

export function SEO({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  noIndex = false,
  jsonLd,
  keywords,
  datePublished,
  dateModified,
  author,
  locale = 'en_IN',
  hreflangAlternates = [],
  articleSection,
  wordCount,
  noTitleSuffix = false,
  robotsIndex = true,
  robotsFollow = true,
  canonicalUrl: customCanonicalUrl,
  twitterImage,
}: SEOProps) {
  const location = useLocation()

  // Build the canonical URL — strip trailing slash (matches Vercel trailingSlash:false)
  const rawPath = path || location.pathname || '/'
  const normalisedPath = normaliseCanonicalPath(rawPath)
  const canonical = customCanonicalUrl
    ? customCanonicalUrl.replace(/\/+$/, '') || SITE_URL  // strip trailing slash from custom too
    : normalisedPath === '/'
      ? `${SITE_URL}/`          // root keeps trailing slash for convention
      : `${SITE_URL}${normalisedPath}`

  const fullTitle = noTitleSuffix ? title : `${title} | Lush Software Development`

  // Normalise jsonLd into an array so we can support multiple schemas per page
  const schemas = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : []

  const standardAlternates = [
    { rel: 'alternate', hreflang: 'en', href: canonical },
    { rel: 'alternate', hreflang: 'en-IN', href: canonical },
    { rel: 'alternate', hreflang: 'x-default', href: canonical },
    ...hreflangAlternates.map(h => ({ rel: 'alternate', hreflang: h.lang, href: h.url })),
  ]

  const robotsContent = (noIndex || robotsIndex === false)
    ? (robotsFollow === false ? 'noindex, nofollow' : 'noindex, follow')
    : (robotsFollow === false
        ? 'index, nofollow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')

  useSeoMeta({
    title: fullTitle,
    description,
    ogType,
    ogUrl: canonical,
    ogTitle: fullTitle,
    ogDescription: description,
    ogImage,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: `${title} — Lush Software Development Digital Agency`,
    ogSiteName: SITE_NAME,
    ogLocale: locale,
    twitterCard: 'summary_large_image',
    twitterSite: TWITTER_HANDLE,
    twitterCreator: TWITTER_HANDLE,
    twitterTitle: fullTitle,
    twitterDescription: description,
    twitterImage: twitterImage || ogImage,
    ...(datePublished ? { articlePublishedTime: datePublished } : {}),
    ...(dateModified ? { articleModifiedTime: dateModified } : {}),
    ...(author ? { articleAuthor: [author] } : {}),
    ...(articleSection ? { articleSection } : {}),
  })

  useHead({
    link: [
      // Single canonical — normalised to never have trailing slash (except root)
      { rel: 'canonical', href: canonical },
      ...standardAlternates,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ] as any[],
    meta: [
      {
        name: 'robots',
        content: robotsContent,
      },
      { name: 'language', content: 'English' },
      { name: 'content-language', content: 'en-IN, en' },
      { name: 'geo.region', content: 'IN-DL' },
      { name: 'geo.placename', content: 'New Delhi, India' },
      { name: 'geo.position', content: '28.6139;77.2090' },
      { name: 'ICBM', content: '28.6139, 77.2090' },
      ...(keywords ? [{ name: 'keywords', content: keywords }] : []),
      ...(author ? [{ name: 'author', content: author }] : []),
      ...(wordCount ? [{ name: 'wordcount', content: String(wordCount) }] : []),
      ...(articleSection ? [{ name: 'category', content: articleSection }] : []),
    ],
    script: schemas.map(schema => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(schema),
    })),
  })

  return null
}
