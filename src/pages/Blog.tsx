import { useEffect, useRef, useState, useMemo as useMemoHook } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import { getBlogPosts, type BlogPost } from '../utils/blogData'
import { SITE_URL } from '../utils/seoSchemas'

gsap.registerPlugin(ScrollTrigger)

const BLOG_COLLECTION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}/blog/#webpage`,
  name: 'Lush Software Development Blog — Web Design, SEO & Digital Marketing Insights',
  description: "The official Lush Software Development blog — expert insights on web design, local SEO services in Delhi, digital marketing strategies, e-commerce, and app development from New Delhi's premier digital agency.",
  url: `${SITE_URL}/blog`,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-US',
  publisher: { '@id': `${SITE_URL}/#organization` },
  dateModified: '2026-07-07',
  hasPart: [
    { '@type': 'BlogPosting', '@id': `${SITE_URL}/blog/best-web-design-agency-startups-delhi-ncr`, url: `${SITE_URL}/blog/best-web-design-agency-startups-delhi-ncr`, name: 'Best Web Design Agency for Startups in Delhi NCR' },
    { '@type': 'BlogPosting', '@id': `${SITE_URL}/blog/ultimate-guide-local-seo-new-delhi`, url: `${SITE_URL}/blog/ultimate-guide-local-seo-new-delhi`, name: 'Ultimate Guide to Local SEO in New Delhi' },
    { '@type': 'BlogPosting', '@id': `${SITE_URL}/blog/ecommerce-website-cost-delhi-2026`, url: `${SITE_URL}/blog/ecommerce-website-cost-delhi-2026`, name: 'E-Commerce Website Cost in Delhi 2026' },
    { '@type': 'BlogPosting', '@id': `${SITE_URL}/blog/digital-marketing-strategies-connaught-place`, url: `${SITE_URL}/blog/digital-marketing-strategies-connaught-place`, name: 'Digital Marketing Strategies for Connaught Place Businesses' },
    { '@type': 'BlogPosting', '@id': `${SITE_URL}/blog/app-development-trends-tech-companies-south-delhi`, url: `${SITE_URL}/blog/app-development-trends-tech-companies-south-delhi`, name: 'App Development Trends for Tech Companies in South Delhi' },
  ],
}

const BLOG_ENTITY_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE_URL}/blog/#blog`,
  name: 'Lush Software Development Blog',
  description: 'Official blog of Lush Software Development — featuring expert articles on web design, SEO, digital marketing, app development, and branding for businesses in Delhi NCR and worldwide.',
  url: `${SITE_URL}/blog`,
  author: { '@id': `${SITE_URL}/#organization` },
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-US',
  dateModified: '2026-07-07',
  about: [
    { '@type': 'Thing', name: 'Web Design' },
    { '@type': 'Thing', name: 'Search Engine Optimization' },
    { '@type': 'Thing', name: 'Digital Marketing' },
    { '@type': 'Thing', name: 'App Development' },
    { '@type': 'Thing', name: 'Branding' },
  ],
}

const CATEGORIES = ['All', 'Web Design', 'SEO', 'Digital Marketing', 'E-Commerce', 'Development', 'Branding']

export function Blog() {
  const ref = useRef<HTMLElement>(null)
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function load() {
      setIsLoading(true)
      try {
        const data = await getBlogPosts(false)
        setPosts(data)
      } catch (e) {
        console.error(e)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [])

  // Filter logic - compute filtered posts directly instead of using state
  const filteredPosts = useMemoHook(() => {
    let result = posts
    if (activeCategory !== 'All') {
      result = result.filter(p => 
        (p.categories || []).some(c => c.toLowerCase() === activeCategory.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(activeCategory.toLowerCase()))
      )
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(p => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q))
    }
    return result
  }, [activeCategory, searchQuery, posts])

  // GSAP entrance animations
  useEffect(() => {
    if (isLoading) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.blog-hero-badge', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })
      gsap.fromTo('.blog-hero-title span', { y: 80, opacity: 0, rotateX: -15 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out', delay: 0.1 })
      gsap.fromTo('.blog-hero-desc', { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.4 })
      gsap.fromTo('.blog-filters', { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.6 })
      gsap.fromTo('.blog-card',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '.blog-cards-grid', start: 'top 85%' } })
    }, ref)
    return () => ctx.revert()
  }, [isLoading])

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

  return (
    <main ref={ref} className="bg-cream min-h-screen">
      <SEO
        title="Lush Software Development Blog — Web Design, SEO & Digital Marketing Insights"
        description="Explore the official Lush Software Development blog for expert tips on web design, local SEO in Delhi, digital marketing strategies, e-commerce, and app development. Published by New Delhi's top digital agency."
        path="/blog"
        keywords="lush software development blog, Lush Software Development insights, web design blog Delhi, SEO tips New Delhi, digital marketing blog India, app development blog, local SEO services Delhi, SEO company New Delhi, Google ranking service Delhi NCR"
        dateModified="2026-07-07"
        jsonLd={[BLOG_COLLECTION_SCHEMA, BLOG_ENTITY_SCHEMA]}
      />

      {/* ── HERO ── */}
      <section className="pt-16 pb-12 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto">
        <div className="blog-hero-badge inline-flex items-center gap-3 mb-8">
          <span className="w-2.5 h-2.5 rounded-full bg-brand animate-pulse"></span>
          <span className="text-[11px] font-extrabold tracking-[0.22em] text-[#111] uppercase">Insights & Strategy</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <h1 className="blog-hero-title text-5xl md:text-6xl lg:text-[72px] font-extrabold tracking-tight text-[#111] leading-[1.06] max-w-3xl flex flex-col">
            <div className="overflow-hidden pb-1">
              <span className="inline-block">Perspectives on</span>
            </div>
            <div className="overflow-hidden pb-1">
              <span className="inline-block">Design, Code <span className="text-brand relative inline-block">
                &amp; Growth
                <svg className="absolute bottom-0 left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
                  <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
                  <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
                </svg>
              </span></span>
            </div>
          </h1>

          <p className="blog-hero-desc text-gray-500 font-medium leading-relaxed max-w-sm text-[15px] pb-2">
            Actionable strategies, technical breakdowns, and agency perspectives to give your brand a decisive edge online.
          </p>
        </div>
      </section>

      {/* ── FILTER STRIP ── */}
      <section className="px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto mb-10">
        <div className="blog-filters flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between border-y border-gray-200/70 py-5">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-[13px] font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-brand text-white shadow-[0_4px_14px_rgba(7,118,252,0.3)]'
                    : 'bg-white text-[#444] border border-gray-200 hover:border-brand/40 hover:text-brand'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-full py-2.5 pl-11 pr-4 text-sm font-medium text-[#111] focus:outline-none focus:border-brand transition-colors"
            />
          </div>
        </div>
      </section>

      {/* ── BLOG GRID ── */}
      <section className="px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto pb-28">
        {isLoading ? (
          <div className="blog-cards-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(n => (
              <div key={n} className="bg-white rounded-3xl overflow-hidden border border-gray-100 animate-pulse">
                <div className="h-52 bg-gray-100" />
                <div className="p-7 space-y-3">
                  <div className="h-3 bg-gray-100 rounded-full w-1/4" />
                  <div className="h-6 bg-gray-100 rounded-full w-3/4" />
                  <div className="h-3 bg-gray-100 rounded-full" />
                  <div className="h-3 bg-gray-100 rounded-full w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-28 flex flex-col items-center gap-6">
            <svg className="w-16 h-16 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-400 font-bold text-lg">No articles found.</p>
            <button
              onClick={() => { setActiveCategory('All'); setSearchQuery('') }}
              className="px-7 py-3 bg-brand text-white font-bold text-sm rounded-full hover:bg-[#111] transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="blog-cards-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => (
              <BlogCard key={post.id} post={post} idx={idx} formatDate={formatDate} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

function BlogCard({ post, idx, formatDate }: { post: BlogPost; idx: number; formatDate: (s: string) => string }) {
  return (
    <article className="blog-card group bg-white rounded-3xl overflow-hidden border border-gray-100/80 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col">
      {/* Cover Image */}
      <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-gray-100 relative">
        <img
          src={post.coverImage || 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80'}
          alt={post.title}
          loading={idx < 3 ? 'eager' : 'lazy'}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Tag overlay pill */}
        {post.tags[0] && (
          <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-[11px] font-extrabold uppercase tracking-widest text-brand rounded-full border border-white">
            {post.tags[0]}
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex-1 flex flex-col p-7">
        {/* Meta row */}
        <div className="flex items-center gap-4 text-[12px] font-semibold text-gray-400 uppercase tracking-wider mb-4">
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            {formatDate(post.createdAt)}
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span>{post.readTime}</span>
        </div>

        {/* Title */}
        <h2 className="text-[19px] font-extrabold text-[#111] leading-snug tracking-tight mb-3 group-hover:text-brand transition-colors duration-300">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>

        {/* Excerpt */}
        <p className="text-[14px] text-gray-500 leading-relaxed line-clamp-3 flex-1">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between">
          <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">{post.author}</span>
          <Link
            to={`/blog/${post.slug}`}
            className="group/arrow inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-widest text-brand hover:text-[#111] transition-colors"
          >
            Read
            <svg className="w-4 h-4 transform group-hover/arrow:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  )
}
