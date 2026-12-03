import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import { FAQ } from '../components/FAQ'
import { breadcrumbSchema, faqPageSchema, SITE_URL } from '../utils/seoSchemas'

gsap.registerPlugin(ScrollTrigger)

const digitalMarketingFaqs = [
  {
    question: 'Why are we getting traffic but no qualified B2B leads?',
    answer:
      'High traffic with zero conversions usually indicates a mismatch between Search Intent and Landing Page UX. We implement Server-Side GA4 tagging to track exactly where users drop off, then deploy A/B tested landing pages that capture leads before they bounce.',
  },
  {
    question: 'How do you guarantee a positive Return on Ad Spend (ROAS)?',
    answer:
      'We never scale a campaign until the unit economics make sense. We start with strict, small-budget testing to identify the most lucrative audience cohorts. Once we achieve a Customer Acquisition Cost (CAC) that guarantees profitability, we aggressively scale the budget.',
  },
  {
    question: 'Do you handle technical B2B SEO for SaaS platforms?',
    answer:
      'Yes. Technical SEO is our unfair advantage. Because we are engineers first, we optimize your site architecture, fix indexing bloat, implement dynamic schema markup, and push your site speed into the 99th percentile—factors that traditional marketing agencies completely ignore.',
  },
  {
    question: 'How often will we receive performance reports?',
    answer:
      'We provide access to a real-time Looker Studio dashboard that tracks your KPIs 24/7. Additionally, our growth strategists host bi-weekly sprint reviews to discuss pipeline velocity, ad fatigue, and strategic pivots.',
  },
]

const digitalMarketingSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Data-Driven Performance Marketing & SEO',
  serviceType: 'Digital Marketing',
  description:
    'Top B2B digital marketing and lead generation agency. We engineer data-driven SEO, Google Ads, and content strategies that guarantee ROI and scale revenue.',
  url: `${SITE_URL}/services/digital-marketing`,
  provider: {
    '@type': 'Organization',
    name: 'Lush Software Development',
    url: SITE_URL,
    telephone: '+91 79999 99477',
    email: 'support.eternovatech@gmail.com',
  },
  areaServed: { '@type': 'Place', name: 'Worldwide' },
}

export function DigitalMarketingService() {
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
        title="Performance Marketing Agency | B2B Lead Generation - Lush Software Development"
        noTitleSuffix
        description="🟠 Partner with a data-driven performance marketing agency focused on aggressive B2B lead generation, ROI-focused SEO, and scalable acquisition."
        path="/services/digital-marketing"
        keywords="performance marketing agency, B2B lead generation, SaaS SEO agency, ROAS optimization, Google Ads management"
        dateModified="2026-05-27"
        jsonLd={[
          digitalMarketingSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Digital Marketing', path: '/services/digital-marketing' },
          ]),
          faqPageSchema(digitalMarketingFaqs, '/services/digital-marketing'),
        ]}
      />

      {/* Hero Section */}
      <div className="px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto text-center mb-32 flex flex-col items-center">
        <div className="anim-badge flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-brand"></span>
          <span className="text-[11px] font-bold tracking-[0.2em] text-gray-500 uppercase">
            Data-Driven Performance Marketing
          </span>
        </div>
        
        {/* Strictly matching Typography: uppercase, font-black, leading-[0.9], matching ServicesHero size and SVG underline */}
        <h1 className="anim-title text-center text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tighter uppercase leading-[0.9] text-[#111] mb-8">
          Marketing That <br />
          <span className="relative inline-block text-brand pb-2">
            Prints Revenue.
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
          Stop paying agencies for "impressions" and "brand awareness." We are a growth partner obsessed with one metric: Revenue. We engineer aggressive, data-backed acquisition pipelines that drastically lower your Customer Acquisition Cost (CAC).
        </p>
        
        <div className="anim-desc flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact?service=Marketing" className="bg-brand text-white font-bold text-[15px] px-9 py-4 rounded-full hover:bg-[#111] transition-colors duration-300">
            Audit My Ad Account
          </Link>
          <Link to="/projects" className="bg-white text-[#111] font-bold text-[15px] px-9 py-4 rounded-full border border-gray-200 hover:border-gray-300 transition-colors duration-300 shadow-sm">
            View SEO Case Studies
          </Link>
        </div>
      </div>

      {/* Numbers / Authority Proof */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { metric: '5.2x', label: 'Average ROAS' },
            { metric: '-45%', label: 'Lower CAC' },
            { metric: '$2M+', label: 'Ad Spend Managed' },
            { metric: '1st', label: 'Page Rankings' }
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
              You Are Flying Blind with Bad Data.
            </h2>
            <p className="text-[15px] md:text-lg text-gray-500 mb-6 leading-relaxed">
              Most businesses waste up to 60% of their ad budget because their tracking is fundamentally broken. When Apple's iOS privacy updates blocked pixel tracking, companies relying on basic Google Analytics lost their ability to accurately attribute sales.
            </p>
            <p className="text-[15px] md:text-lg text-[#111] font-bold leading-relaxed mb-8">
              If you don't know exactly which keyword generated the $10,000 enterprise contract, you cannot scale your pipeline predictably.
            </p>
          </div>
          
          <div className="bg-white rounded-[32px] md:rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500">
             <div className="inline-flex items-center gap-3 mb-6">
               <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-brand/10 text-brand border border-brand/20">Our Solution</span>
             </div>
             <h3 className="text-2xl md:text-3xl font-black text-[#111] mb-4">Precision Engineering & Attribution</h3>
             <p className="text-[15px] md:text-base text-gray-500 leading-relaxed mb-6">
               We deploy Server-Side Tagging and advanced conversion APIs to bypass iOS restrictions. We build a bulletproof data infrastructure so every dollar spent is tracked, attributed, and optimized for maximum ROI.
             </p>
             <ul className="space-y-4">
              {[
                'Server-Side GA4 & Meta Conversion APIs',
                'Advanced Cohort Analysis & LTV Tracking',
                'Aggressive A/B Testing on Landing Pages',
                'Programmatic SEO for exponential traffic growth'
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
          <h2 className="text-4xl md:text-5xl font-black text-[#111] mb-6 tracking-tight">Full-Funnel Growth Architecture</h2>
          <p className="text-[15px] md:text-lg text-gray-500 max-w-2xl mx-auto">We align technical SEO, paid media, and conversion optimization to create a compounding revenue machine.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { phase: 'Technical SEO', desc: 'Dominate search engines. We fix indexing errors, optimize Core Web Vitals, and build high-authority backlinks that push your most lucrative keywords to Page 1.' },
            { phase: 'Performance PPC', desc: 'Google Ads & LinkedIn campaigns designed to capture high-intent buyers. We ruthlessly cut wasted ad spend and scale the exact ad sets that convert.' },
            { phase: 'Conversion Rate Optimization', desc: 'Traffic means nothing without leads. We redesign your landing pages, simplify checkout funnels, and write persuasive copy to double your conversion rate.' }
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
        <FAQ faqs={digitalMarketingFaqs} heading="Performance Marketing" highlightText="Insights" subtitle="Questions about SEO, ROAS, and Lead Gen?" />
      </div>

      {/* CTA */}
      <section className="scroll-section text-center px-6 pb-20">
        <h2 className="text-[3rem] md:text-[5rem] font-black text-[#111] mb-6 tracking-tighter leading-none uppercase">Scale Your <br/><span className="text-brand">Revenue Today.</span></h2>
        <p className="text-[15px] md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Partner with a growth team that treats your ad budget like their own. Let’s build a predictable sales pipeline.
        </p>
        <Link to="/contact?service=Marketing" className="inline-flex items-center justify-center bg-[#111] text-white px-10 py-5 rounded-full font-bold text-[15px] hover:bg-brand transition-colors duration-300">
          Get a Free Growth Audit
        </Link>
      </section>
    </main>
  )
}
