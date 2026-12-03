import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import { FAQ } from '../components/FAQ'
import { breadcrumbSchema, faqPageSchema, SITE_URL } from '../utils/seoSchemas'

gsap.registerPlugin(ScrollTrigger)

const brandIdentityFaqs = [
  {
    question: 'Why does branding matter for B2B SaaS and Enterprise companies?',
    answer:
      'In B2B, trust is your most valuable currency. A fragmented, template-looking brand signals instability to enterprise buyers. A cohesive, premium brand identity allows you to charge higher retainer fees, drastically reduces your sales cycle length, and sets you apart from commoditized competitors.',
  },
  {
    question: 'What is included in a comprehensive Brand Guidelines document?',
    answer:
      'We deliver a strict, master Brand Book. This includes precise logo usage rules, primary and secondary hex/CMYK color palettes, typographic hierarchies, tone of voice documentation, and photographic direction. It acts as the single source of truth for your entire company.',
  },
  {
    question: 'How long does a complete corporate rebranding take?',
    answer:
      'A full strategic rebrand typically takes 4 to 8 weeks. This includes stakeholder interviews, competitive analysis, multiple visual identity concepts, revisions, and the final delivery of the Brand Guidelines and all vector assets.',
  },
  {
    question: 'Do you help implement the new brand across our website and app?',
    answer:
      'Absolutely. Because we are a full-stack product agency, we do not just hand you a PDF. Our UI/UX engineers instantly translate your new brand identity into a scalable Figma Design System, and deploy it directly into your React/Next.js codebase.',
  },
]

const brandIdentitySchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Corporate Brand Identity & Strategy Agency',
  serviceType: 'Brand Identity',
  description:
    'Premium brand identity and strategy agency. We craft memorable logos, strict brand guidelines, and visual systems for ambitious tech startups and B2B enterprises.',
  url: `${SITE_URL}/services/brand-identity`,
  provider: {
    '@type': 'Organization',
    name: 'Lush Software Development',
    url: SITE_URL,
    telephone: '+91 79999 99477',
    email: 'support.eternovatech@gmail.com',
  },
  areaServed: { '@type': 'Place', name: 'Worldwide' },
}

export function BrandIdentityService() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.fromTo('.anim-badge', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .fromTo('.anim-title', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out' }, '-=0.5')
        .fromTo('.anim-desc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8')

      gsap.utils.toArray('.scroll-section').forEach((section) => {
        gsap.fromTo(section as Element,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: section as Element, start: 'top 85%' } }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    // Note: Removed bg-white to allow global #F6F4EF cream background to shine through, matching project theme.
    <main ref={containerRef} className="pt-32 pb-24 min-h-screen relative">
      
      <SEO
        title="Brand Identity Agency | Corporate Rebranding - Lush Software Development"
        noTitleSuffix
        description="🟠 Partner with a corporate brand identity agency focused on strategic rebranding, comprehensive design guidelines, and premium B2B positioning."
        path="/services/brand-identity"
        keywords="brand identity agency, corporate rebranding, startup logo design, B2B brand strategy, design systems"
        dateModified="2026-05-27"
        jsonLd={[
          brandIdentitySchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Brand Identity', path: '/services/brand-identity' },
          ]),
          faqPageSchema(brandIdentityFaqs, '/services/brand-identity'),
        ]}
      />

      {/* Hero Section */}
      <div className="px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto text-center mb-32 flex flex-col items-center">
        <div className="anim-badge flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-brand"></span>
          <span className="text-[11px] font-bold tracking-[0.2em] text-gray-500 uppercase">
            Corporate Brand Strategy
          </span>
        </div>
        
        {/* Strictly matching Typography: uppercase, font-black, leading-[0.9], matching ServicesHero size and SVG underline */}
        <h1 className="anim-title text-center text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tighter uppercase leading-[0.9] text-[#111] mb-8">
          Brands Built to <br />
          <span className="relative inline-block text-brand pb-2">
            Command Authority.
            <svg
              className="absolute bottom-0 left-0 w-full h-[8px] md:h-[12px] text-brand"
              viewBox="0 0 300 20" preserveAspectRatio="none"
            >
              <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
              <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
            </svg>
          </span>
        </h1>
        
        <p className="anim-desc text-[15px] md:text-lg text-gray-500 font-medium max-w-3xl mx-auto leading-relaxed mb-12">
          A logo is not a brand. We craft comprehensive visual architectures and strategic positioning that resonate with enterprise buyers, build immediate trust, and allow you to charge premium prices.
        </p>
        
        <div className="anim-desc flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact?service=Brand-Identity" className="bg-brand text-white font-bold text-[15px] px-9 py-4 rounded-full hover:bg-[#111] transition-colors duration-300">
            Discuss Your Rebrand
          </Link>
          <Link to="/projects" className="bg-white text-[#111] font-bold text-[15px] px-9 py-4 rounded-full border border-gray-200 hover:border-gray-300 transition-colors duration-300 shadow-sm">
            View Brand Guidelines
          </Link>
        </div>
      </div>

      {/* Numbers / Authority Proof */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { metric: '3x', label: 'Higher Perceived Value' },
            { metric: '100%', label: 'Vector Scalability' },
            { metric: '30+', label: 'Startups Rebranded' },
            { metric: '1st', label: 'Impression Matters' }
          ].map((stat, i) => (
             <div key={i} className="bg-white rounded-[24px] md:rounded-[32px] p-6 text-center border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.06)] transition-all duration-300">
               <span className="block text-3xl md:text-5xl font-black text-brand tracking-tighter mb-2">{stat.metric}</span>
               <span className="text-xs md:text-[13px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</span>
             </div>
          ))}
        </div>
      </section>

      {/* Problem - Solution Framework */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-[#E84B3A]/10 text-[#E84B3A] border border-[#E84B3A]/20">The Bottleneck</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#111] tracking-tight mb-6 leading-tight">
              Inconsistency Destroys Enterprise Trust.
            </h2>
            <p className="text-[15px] md:text-lg text-gray-500 mb-6 leading-relaxed">
              When your website uses one color palette, your app uses another, and your pitch deck looks like it was made in 2012, B2B buyers notice. Fragmented branding signals internal chaos and makes it impossible to close high-ticket enterprise contracts.
            </p>
            <p className="text-[15px] md:text-lg text-[#111] font-bold leading-relaxed mb-8">
              If your visual identity doesn't immediately communicate premium quality, you will inevitably be forced to compete on price.
            </p>
          </div>
          
          <div className="bg-white rounded-[32px] md:rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500">
             <div className="inline-flex items-center gap-3 mb-6">
               <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-brand/10 text-brand border border-brand/20">Our Solution</span>
             </div>
             <h3 className="text-2xl md:text-3xl font-black text-[#111] mb-4">Scalable Visual Architecture</h3>
             <p className="text-[15px] md:text-base text-gray-500 leading-relaxed mb-6">
               We develop a strict, unbreakable set of brand guidelines. From mathematically precise logo grids to custom typography and tokenized color systems, we ensure your brand scales perfectly across every touchpoint.
             </p>
             <ul className="space-y-4">
              {[
                'Mathematical Logo Geometry & Spacing Rules',
                'Comprehensive Brand Guidelines (PDF & Web)',
                'Tokenized Color Systems for UI Design',
                'Custom Iconography & Typography Selection'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] font-bold text-[#111]">
                  <svg className="w-5 h-5 text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#111] mb-6 tracking-tight">A Foundation for Infinite Scale</h2>
          <p className="text-[15px] md:text-lg text-gray-500 max-w-2xl mx-auto">We do not design pretty pictures. We engineer comprehensive brand systems.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { phase: 'Strategic Rebranding', desc: 'Outgrown your original logo? We dive deep into competitor analysis to reposition your brand identity, ensuring it resonates perfectly with your target B2B market.' },
            { phase: 'Brand Guidelines', desc: 'The ultimate source of truth. A detailed manual outlining precise rules for logo usage, color pairings, typography hierarchies, and tone of voice.' },
            { phase: 'UI & Digital Integration', desc: 'We do not stop at print. We instantly map your new brand identity into scalable Figma components, ensuring a flawless handover to your web developers.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 md:p-10 rounded-[32px] border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500">
              <h3 className="text-2xl font-black text-[#111] mb-4">{item.phase}</h3>
              <p className="text-[15px] text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Global Project FAQ Component */}
      <div className="scroll-section mb-32">
        <FAQ faqs={brandIdentityFaqs} heading="Brand Strategy" highlightText="Insights" subtitle="Questions about the rebranding process?" />
      </div>

      {/* CTA */}
      <section className="scroll-section text-center px-6 pb-20">
        <h2 className="text-[3rem] md:text-[5rem] font-black text-[#111] mb-6 tracking-tighter leading-none uppercase">Elevate Your <br/><span className="text-brand">Market Position.</span></h2>
        <p className="text-[15px] md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Partner with a strategic design team that understands how visual identity drives business revenue.
        </p>
        <Link to="/contact?service=Brand-Identity" className="inline-flex items-center justify-center bg-[#111] text-white px-10 py-5 rounded-full font-bold text-[15px] hover:bg-brand transition-colors duration-300">
          Book a Brand Audit
        </Link>
      </section>
    </main>
  )
}
