import { useEffect, useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import { getBlogPostBySlug, getBlogPosts, type BlogPost } from '../utils/blogData'
import { blogPostingSchema, breadcrumbSchema } from '../utils/seoSchemas'
import { useScrollDepth, useCopyTracking, useSectionDwellTime, trackEngagement } from '../analytics'

gsap.registerPlugin(ScrollTrigger)

// ─── Inline markdown renderer ─────────────────────────────────────────────────

function renderInlineMarkdown(text: string): React.ReactNode {
  // Process **bold**, *italic*, `code`, [link](url) inline
  const result: React.ReactNode[] = []
  let remaining = text
  let key = 0

  while (remaining.length > 0) {
    // Bold **text**
    const boldMatch = remaining.match(/^(.*?)\*\*(.*?)\*\*/s)
    if (boldMatch && boldMatch[0].length < remaining.length + 1) {
      if (boldMatch[1]) result.push(boldMatch[1])
      result.push(<strong key={key++} className="font-extrabold text-[#111]">{boldMatch[2]}</strong>)
      remaining = remaining.slice(boldMatch[0].length)
      continue
    }
    // Italic *text*
    const italicMatch = remaining.match(/^(.*?)\*(.*?)\*/s)
    if (italicMatch && italicMatch[0].length < remaining.length + 1) {
      if (italicMatch[1]) result.push(italicMatch[1])
      result.push(<em key={key++} className="italic">{italicMatch[2]}</em>)
      remaining = remaining.slice(italicMatch[0].length)
      continue
    }
    // Inline code `code`
    const codeMatch = remaining.match(/^(.*?)`(.*?)`/s)
    if (codeMatch && codeMatch[0].length < remaining.length + 1) {
      if (codeMatch[1]) result.push(codeMatch[1])
      result.push(
        <code key={key++} className="bg-brand/8 text-brand px-1.5 py-0.5 rounded text-[0.875em] font-mono font-semibold border border-brand/15">
          {codeMatch[2]}
        </code>
      )
      remaining = remaining.slice(codeMatch[0].length)
      continue
    }
    // Link [text](url)
    const linkMatch = remaining.match(/^(.*?)\[([^\]]+)\]\(([^)]+)\)/s)
    if (linkMatch && linkMatch[0].length < remaining.length + 1) {
      if (linkMatch[1]) result.push(linkMatch[1])
      const href = linkMatch[3]
      const isExternal = href.startsWith('http')
      result.push(
        isExternal
          ? <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2 font-semibold hover:text-[#111] transition-colors">{linkMatch[2]}</a>
          : <Link key={key++} to={href} className="text-brand underline underline-offset-2 font-semibold hover:text-[#111] transition-colors">{linkMatch[2]}</Link>
      )
      remaining = remaining.slice(linkMatch[0].length)
      continue
    }
    // No more patterns — dump the rest
    result.push(remaining)
    break
  }

  return result.length === 1 ? result[0] : <>{result}</>
}

interface ParsedBlock {
  type: 'h1' | 'h2' | 'h3' | 'h4' | 'paragraph' | 'blockquote' | 'code' | 'ul' | 'ol' | 'hr' | 'image' | 'table'
  content: string
  items?: string[]   // list items
  lang?: string      // code lang
  tableRows?: string[][] // for tables
}

function parseMarkdown(md: string): ParsedBlock[] {
  const lines = md.split(/\r?\n/)
  const blocks: ParsedBlock[] = []
  let i = 0

  while (i < lines.length) {
    const raw = lines[i]
    const line = raw.trim()

    // --- Code block
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      blocks.push({ type: 'code', content: codeLines.join('\n'), lang })
      i++; continue
    }

    // --- Table
    if (line.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|') && lines[i + 1].includes('-')) {
      const tableRows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        // Skip separator row
        if (!/^[|\s\-:]+$/.test(lines[i].trim())) {
          const cols = lines[i].split('|').slice(1, -1).map(c => c.trim())
          tableRows.push(cols)
        }
        i++
      }
      blocks.push({ type: 'table', content: '', tableRows })
      continue
    }

    // --- Blockquote
    if (line.startsWith('>')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().slice(1).trim())
        i++
      }
      blocks.push({ type: 'blockquote', content: quoteLines.join(' ') })
      continue
    }

    // --- Horizontal rule
    if (/^(---|\*\*\*|___)$/.test(line)) {
      blocks.push({ type: 'hr', content: '' })
      i++; continue
    }

    // --- Headings
    if (line.startsWith('#### ')) { blocks.push({ type: 'h4', content: line.slice(5) }); i++; continue }
    if (line.startsWith('### ')) { blocks.push({ type: 'h3', content: line.slice(4) }); i++; continue }
    if (line.startsWith('## ')) { blocks.push({ type: 'h2', content: line.slice(3) }); i++; continue }
    if (line.startsWith('# ')) { blocks.push({ type: 'h1', content: line.slice(2) }); i++; continue }

    // --- Image
    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/)
    if (imgMatch) {
      blocks.push({ type: 'image', content: imgMatch[2], lang: imgMatch[1] })
      i++; continue
    }

    // --- Unordered list
    if (/^[-*]\s/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^[-*]\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().slice(2).trim())
        i++
      }
      blocks.push({ type: 'ul', content: '', items })
      continue
    }

    // --- Ordered list
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        const dot = lines[i].trim().indexOf('.')
        items.push(lines[i].trim().slice(dot + 1).trim())
        i++
      }
      blocks.push({ type: 'ol', content: '', items })
      continue
    }

    // --- Empty line (skip)
    if (!line) { i++; continue }

    // --- Paragraph
    const paraLines: string[] = []
    while (i < lines.length && lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('!') &&
      !/^(---|\*\*\*|___)$/.test(lines[i].trim()) &&
      !/^[-*]\s/.test(lines[i].trim()) &&
      !/^\d+\.\s/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim())
      i++
    }
    if (paraLines.length) {
      blocks.push({ type: 'paragraph', content: paraLines.join(' ') })
    }
  }

  return blocks
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800) }}
      className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500 hover:text-white transition-colors"
    >
      {copied ? (
        <>
          <svg className="w-3.5 h-3.5 text-green-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
          Copied
        </>
      ) : (
        <>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          Copy
        </>
      )}
    </button>
  )
}

function RenderMarkdown({ content }: { content: string }) {
  const blocks = parseMarkdown(content)

  return (
    <div className="space-y-0">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h1':
            return <h2 key={i} className="text-3xl md:text-4xl font-extrabold text-[#111] tracking-tight mt-12 mb-5 leading-tight">{renderInlineMarkdown(block.content)}</h2>
          case 'h2':
            return (
              <h2 key={i} id={block.content.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')}
                className="text-2xl md:text-3xl font-extrabold text-[#111] tracking-tight mt-12 mb-5 pb-3 border-b border-gray-100 scroll-mt-28">
                {renderInlineMarkdown(block.content)}
              </h2>
            )
          case 'h3':
            return <h3 key={i} className="text-xl md:text-2xl font-extrabold text-[#111] mt-9 mb-4">{renderInlineMarkdown(block.content)}</h3>
          case 'h4':
            return <h4 key={i} className="text-lg font-bold text-[#111] mt-7 mb-3">{renderInlineMarkdown(block.content)}</h4>
          case 'hr':
            return <hr key={i} className="my-10 border-gray-100" />
          case 'blockquote':
            return (
              <blockquote key={i} className="my-7 border-l-4 border-brand bg-brand/[0.04] pl-6 pr-4 py-4 rounded-r-2xl">
                <p className="text-[17px] text-[#333] font-medium italic leading-relaxed">{renderInlineMarkdown(block.content)}</p>
              </blockquote>
            )
          case 'code':
            return (
              <div key={i} className="my-8 rounded-2xl overflow-hidden border border-gray-800 bg-[#0d0d0d] shadow-lg">
                <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800/80 bg-[#111]">
                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">{block.lang || 'code'}</span>
                  <CopyButton text={block.content} />
                </div>
                <pre className="p-5 overflow-x-auto text-[13px] text-[#d4d4d4] font-mono leading-relaxed">
                  <code>{block.content}</code>
                </pre>
              </div>
            )
          case 'image':
            return (
              <figure key={i} className="my-8">
                <img src={block.content} alt={block.lang || ''} className="w-full rounded-2xl border border-gray-100 shadow-md" />
                {block.lang && <figcaption className="text-center text-[13px] text-gray-400 font-medium mt-3">{block.lang}</figcaption>}
              </figure>
            )
          case 'ul':
            return (
              <ul key={i} className="my-6 space-y-2.5 pl-1">
                {block.items?.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-[16px] text-gray-600 font-medium leading-relaxed">
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0"></span>
                    <span>{renderInlineMarkdown(item)}</span>
                  </li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={i} className="my-6 space-y-2.5 pl-1 counter-reset-list">
                {block.items?.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-[16px] text-gray-600 font-medium leading-relaxed">
                    <span className="mt-0 w-7 h-7 rounded-full bg-brand text-white text-[12px] font-extrabold flex-shrink-0 flex items-center justify-center">{j + 1}</span>
                    <span className="pt-0.5">{renderInlineMarkdown(item)}</span>
                  </li>
                ))}
              </ol>
            )
          case 'table':
            return (
              <div key={i} className="my-8 overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      {block.tableRows?.[0]?.map((cell, j) => (
                        <th key={j} className="px-5 py-3 font-extrabold text-[#111] text-[12px] uppercase tracking-wider">{cell}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {block.tableRows?.slice(1).map((row, ri) => (
                      <tr key={ri} className="hover:bg-gray-50/50 transition-colors">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-5 py-3.5 text-gray-600 font-medium">{renderInlineMarkdown(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'paragraph':
          default:
            if (!block.content.trim()) return null
            return (
              <p key={i} className="my-6 text-[16px] md:text-[17px] text-gray-600 font-medium leading-[1.85]">
                {renderInlineMarkdown(block.content)}
              </p>
            )
        }
      })}
    </div>
  )
}

// ─── Main BlogPost Component ───────────────────────────────────────────────────
export function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const ref = useRef<HTMLElement>(null)

  const [post, setPost] = useState<BlogPost | null>(null)
  const [related, setRelated] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [copiedUrl, setCopiedUrl] = useState(false)

  useEffect(() => {
    async function load() {
      if (!slug) return
      setLoading(true)
      try {
        const found = await getBlogPostBySlug(slug)
        if (!found) { navigate('/blog', { replace: true }); return }
        setPost(found)

        const all = await getBlogPosts(false)
        setRelated(all.filter(p => p.id !== found.id).slice(0, 3))
      } catch (err) {
        console.error('Error loading blog post:', err)
        navigate('/blog', { replace: true })
      } finally {
        setLoading(false)
      }
      // Fix routing scroll issue
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    load()
  }, [slug, navigate])

  // Advanced GA4 user-side tracking
  useScrollDepth()
  useCopyTracking()
  useSectionDwellTime()

  useEffect(() => {
    if (loading || !post) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.post-cover', { scale: 1.05, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' })
      gsap.fromTo('.post-tag', { x: -10, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'power2.out', delay: 0.2 })
      gsap.fromTo('.post-title', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.3 })
      gsap.fromTo('.post-meta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.5 })
      gsap.fromTo('.post-content', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.6 })
      gsap.fromTo('.related-card',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '.related-section', start: 'top 85%' } })
    }, ref)
    return () => ctx.revert()
  }, [loading, post])

  if (loading) return (
    <>
      <SEO
        title="Loading Article..."
        description=""
        path={`/blog/${slug}`}
        noIndex
      />
      <div className="min-h-screen bg-cream flex items-center justify-center flex-col gap-4">
        <div className="w-10 h-10 rounded-full border-[3px] border-brand border-t-transparent animate-spin" />
        <p className="text-[13px] font-bold text-gray-400 uppercase tracking-widest">Loading article...</p>
      </div>
    </>
  )

  if (!post) return (
    <SEO
      title="Article Not Found | Lush Software Development Blog"
      description="The blog post you are looking for could not be found."
      path={`/blog/${slug}`}
      noIndex
    />
  )

  // Build rich international BlogPosting schema
  const articleSchema = blogPostingSchema({
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    coverImage: post.coverImage,
    author: post.author,
    tags: post.tags,
    readTime: post.readTime,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
  })

  const pageBreadcrumbs = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ])

  const shareUrl = window.location.href

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl)
    setCopiedUrl(true)
    trackEngagement({ engagement_time_msec: 0, page_path: shareUrl })
    setTimeout(() => setCopiedUrl(false), 2000)
  }

  // Table of contents: extract h2s from both HTML and Markdown
  const headings = post.content.trimStart().startsWith('<')
    ? Array.from(post.content.matchAll(/<h2[^>]*>(.*?)<\/h2>/gi)).map(m => {
        const label = m[1].replace(/<[^>]*>/g, '').trim()
        return { id: label.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, ''), label }
      })
    : parseMarkdown(post.content).filter(b => b.type === 'h2').map(b => ({
        id: b.content.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, ''),
        label: b.content
      }))

  return (
    <main ref={ref} className="bg-cream min-h-screen">
      <SEO
        title={post.metaTitle || post.title}
        description={post.metaDescription || post.excerpt}
        path={`/blog/${post.slug}`}
        ogImage={post.ogImage || post.coverImage}
        ogType="article"
        datePublished={post.createdAt.slice(0, 10)}
        dateModified={post.updatedAt?.slice(0, 10)}
        author={post.author}
        keywords={post.tags.join(', ')}
        articleSection={post.categories?.[0] || post.tags[0] || 'Digital Marketing'}
        locale="en_IN"
        jsonLd={[articleSchema, pageBreadcrumbs]}
        robotsIndex={post.robotsIndex}
        robotsFollow={post.robotsFollow}
        canonicalUrl={post.canonicalUrl}
        twitterImage={post.twitterImage || post.ogImage || post.coverImage}
      />

      {/* ── COVER HERO ── */}
      <section className="relative h-[50vh] min-h-[380px] md:h-[62vh] overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          className="post-cover absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-cream" />

        {/* Back link */}
        <div className="absolute top-6 left-6 md:left-10 lg:left-16 z-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-5 py-2.5 rounded-full text-[12px] font-extrabold uppercase tracking-widest text-[#111] border border-white/60 shadow-sm hover:bg-white hover:shadow-md transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6" /></svg>
            Back to Blog
          </Link>
        </div>

        {/* Overlay content at bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-10 lg:px-16 pb-10 max-w-[1400px] mx-auto">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {post.tags.map(tag => (
              <span key={tag} className="post-tag px-3.5 py-1.5 bg-brand text-white text-[11px] font-extrabold uppercase tracking-widest rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="post-title text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-[#111] tracking-tight leading-tight max-w-4xl">
            {post.title}
          </h1>
        </div>
      </section>

      {/* ── POST META ── */}
      <section className="px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto pt-8 pb-4">
        <div className="post-meta flex flex-wrap items-center gap-6 text-[13px] font-semibold text-gray-500 border-b border-gray-200/60 pb-6">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
            </svg>
            <span className="font-bold text-[#111]">{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
            {post.readTime}
          </div>

          {/* Share buttons */}
          <div className="ml-auto flex items-center gap-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400">Share</span>
            <button
              onClick={copyLink}
              title="Copy link"
              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-brand hover:text-brand transition-all"
            >
              {copiedUrl
                ? <svg className="w-3.5 h-3.5 text-green-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
                : <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
              }
            </button>
            <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-brand hover:text-brand transition-all">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.2 2.4h3.3L14.3 11l8.5 11.3H16.2L11 15.6l-5.9 6.7H1.7l7.6-8.7L1.2 2.4h6.8l4.7 6.2 5.5-6.2zm-1.2 17.6h1.8L7.1 4.2H5.1l11.9 15.8z" /></svg>
            </a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-brand hover:text-brand transition-all">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.8 0-5 2.2-5 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5v-14c0-2.8-2.2-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.3c-1 0-1.8-.8-1.8-1.8s.8-1.8 1.8-1.8 1.8.8 1.8 1.8-.8 1.8-1.8 1.8zm13.5 12.3h-3v-5.6c0-3.3-4-3.1-4 0v5.6h-3v-11h3v1.8c1.4-2.6 7-2.8 7 2.5v6.7z" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── ARTICLE BODY + SIDEBAR ── */}
      <section className="px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto py-10 pb-20">
        <div className="flex gap-16 items-start">

          {/* Sidebar — TOC (desktop only) */}
          {headings.length > 2 && (
            <aside className="hidden xl:block w-60 flex-shrink-0 sticky top-28">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-gray-400 mb-4">On this page</p>
              <nav className="space-y-2.5">
                {headings.map(h => (
                  <a key={h.id} href={`#${h.id}`}
                    className="block text-[13px] font-semibold text-gray-500 hover:text-brand transition-colors leading-snug pl-3 border-l-2 border-gray-100 hover:border-brand">
                    {h.label}
                  </a>
                ))}
              </nav>
            </aside>
          )}

          {/* Article content */}
          <article className="post-content flex-1 min-w-0 bg-white rounded-3xl border border-gray-100 shadow-sm p-8 md:p-12 max-w-4xl">
            {/* Lead excerpt */}
            <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed border-l-4 border-brand pl-5 mb-10 italic">
              {post.excerpt}
            </p>

            {/* Detect HTML (TipTap) vs Markdown (legacy) */}
            {post.content.trimStart().startsWith('<') ? (
              <>
                <style>{`
                  .et-article-html h1 { font-size: 2rem; font-weight: 900; color: #111; line-height: 1.2; letter-spacing: -0.03em; margin: 2rem 0 0.6rem; }
                  .et-article-html h2 { font-size: 1.5rem; font-weight: 800; color: #111; line-height: 1.3; letter-spacing: -0.02em; margin: 2rem 0 0.5rem; padding-bottom: 0.4rem; border-bottom: 1px solid #f0f0f0; scroll-margin-top: 7rem; }
                  .et-article-html h3 { font-size: 1.2rem; font-weight: 800; color: #111; margin: 1.5rem 0 0.4rem; }
                  .et-article-html h4 { font-size: 1rem; font-weight: 700; color: #111; margin: 1.2rem 0 0.3rem; }
                  .et-article-html p { font-size: 17px; color: #4b5563; font-weight: 500; line-height: 1.85; margin-bottom: 0.8rem; }
                  .et-article-html a { color: #0776FC; text-decoration: underline; text-underline-offset: 3px; font-weight: 500; }
                  .et-article-html a:hover { color: #111; }
                  .et-article-html strong { font-weight: 800; color: #111; }
                  .et-article-html em { font-style: italic; }
                  .et-article-html u { text-decoration: underline; text-underline-offset: 3px; }
                  .et-article-html s { text-decoration: line-through; color: #9ca3af; }
                  .et-article-html code:not(pre code) { background: rgba(7,118,252,0.07); color: #0776FC; border: 1px solid rgba(7,118,252,0.15); border-radius: 5px; padding: 1px 6px; font-family: 'JetBrains Mono', 'Consolas', monospace; font-size: 0.875em; font-weight: 600; }
                  .et-article-html pre { background: #0d0d0d; border-radius: 14px; margin: 1.5rem 0; border: 1px solid #222; overflow: hidden; }
                  .et-article-html pre code { display: block; background: transparent; border: none; color: #d4d4d4; font-size: 0.875rem; line-height: 1.7; padding: 1.25rem 1.5rem; overflow-x: auto; white-space: pre; font-family: 'JetBrains Mono', 'Consolas', monospace; }
                  .et-article-html blockquote { border-left: 4px solid #0776FC; background: rgba(7,118,252,0.04); margin: 1.5rem 0; padding: 1rem 1.25rem; border-radius: 0 12px 12px 0; color: #374151; font-style: italic; font-size: 17px; font-weight: 500; }
                  .et-article-html ul { padding-left: 0; margin: 0.75rem 0; list-style: none; }
                  .et-article-html ul li { position: relative; padding: 0.2rem 0 0.2rem 1.75rem; color: #4b5563; font-size: 16px; font-weight: 500; line-height: 1.7; }
                  .et-article-html ul li::before { content: ''; position: absolute; left: 0.25rem; top: 0.75rem; width: 6px; height: 6px; border-radius: 50%; background: #0776FC; }
                  .et-article-html ol { padding-left: 0; margin: 0.75rem 0; list-style: none; counter-reset: ol-counter; }
                  .et-article-html ol li { position: relative; padding: 0.2rem 0 0.2rem 2.5rem; color: #4b5563; font-size: 16px; font-weight: 500; line-height: 1.7; counter-increment: ol-counter; }
                  .et-article-html ol li::before { content: counter(ol-counter); position: absolute; left: 0; top: 0.3rem; width: 1.5rem; height: 1.5rem; background: #0776FC; color: white; border-radius: 50%; font-size: 0.7rem; font-weight: 800; display: flex; align-items: center; justify-content: center; }
                  .et-article-html ul[data-type="taskList"] li { display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.2rem 0; }
                  .et-article-html ul[data-type="taskList"] li::before { display: none; }
                  .et-article-html ul[data-type="taskList"] li input[type="checkbox"] { accent-color: #0776FC; width: 16px; height: 16px; margin-top: 3px; flex-shrink: 0; }
                  .et-article-html ul[data-type="taskList"] li[data-checked="true"] div { text-decoration: line-through; color: #9ca3af; }
                  .et-article-html hr { border: none; border-top: 1px solid #e5e7eb; margin: 2.5rem 0; }
                  .et-article-html img { max-width: 100%; border-radius: 12px; border: 1px solid #f0f0f0; margin: 1rem 0; }
                  .et-article-html table { border-collapse: collapse; width: 100%; margin: 1.5rem 0; border-radius: 8px; overflow: hidden; border: 1px solid #e5e7eb; font-size: 14px; }
                  .et-article-html table th { background: #f9fafb; font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; padding: 10px 14px; border: 1px solid #e5e7eb; text-align: left; color: #6b7280; }
                  .et-article-html table td { padding: 10px 14px; border: 1px solid #f3f4f6; color: #374151; }
                  .et-article-html mark { background: #fef08a; border-radius: 3px; padding: 0 2px; }
                  .et-article-html sup, .et-article-html sub { font-size: 0.75em; }
                  .et-article-html [style*="color"] { } /* passthrough for colored text */
                `}</style>
                <div
                  className="et-article-html"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </>
            ) : (
              <RenderMarkdown content={post.content} />
            )}
          </article>
        </div>
      </section>

      {/* ── RELATED POSTS ── */}
      {related.length > 0 && (
        <section className="related-section px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto pb-28 border-t border-gray-200/60 pt-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand block mb-2">Keep Reading</span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-[#111] tracking-tight">
                Related <span className="text-brand relative inline-block">
                  Articles
                  <svg className="absolute bottom-0 left-0 w-full h-[8px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
                    <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
                    <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
                  </svg>
                </span>
              </h3>
            </div>
            <Link to="/blog" className="text-[12px] font-extrabold uppercase tracking-widest text-brand hover:text-[#111] transition-colors hidden sm:flex items-center gap-2">
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map(rp => (
              <Link key={rp.id} to={`/blog/${rp.slug}`} className="related-card group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-400 hover:-translate-y-1">
                <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                  <img src={rp.coverImage} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  {rp.tags[0] && <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand block mb-2">{rp.tags[0]}</span>}
                  <h4 className="text-[16px] font-extrabold text-[#111] leading-snug group-hover:text-brand transition-colors line-clamp-2">{rp.title}</h4>
                  <p className="text-[13px] text-gray-400 font-semibold mt-3">{rp.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
