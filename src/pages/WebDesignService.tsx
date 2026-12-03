import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import { FAQ } from '../components/FAQ'
import { breadcrumbSchema, faqPageSchema, SITE_URL } from '../utils/seoSchemas'

gsap.registerPlugin(ScrollTrigger)

const webDesignFaqs = [
  {
    question: 'How much does a custom SaaS website or B2B platform cost?',
    answer:
      'We focus on high-ROI outcomes. While standard brochure sites start around $5,000, our custom SaaS and Enterprise web platforms—which include comprehensive UX audits, Figma design systems, and Next.js engineering—typically range from $15,000 to $50,000+. Our clients routinely see a 30-50% conversion lift that covers the investment in the first few months.',
  },
  {
    question: 'Do you work with headless CMS platforms?',
    answer:
      'Yes. We heavily utilize Sanity, Contentful, and Strapi. By decoupling your content from the frontend architecture, we ensure your marketing team can publish instantly while your website maintains perfect 100/100 Google Lighthouse speed scores.',
  },
  {
    question: 'Can you rescue a web project that another agency failed to deliver?',
    answer:
      'Absolutely. Over 30% of our clients come to us after outgrowing their initial agency or inheriting a broken codebase. We offer rapid codebase audits, technical debt reduction, and a "Team Extension" model to get your product shipped correctly.',
  },
  {
    question: 'Do you provide post-launch maintenance and scaling?',
    answer:
      'We view launch as day one. We offer continuous integration, A/B testing, and Conversion Rate Optimization (CRO) retainers to guarantee your platform scales flawlessly as your user base grows from 10k to 1M+ active sessions.',
  },
]

const webDesignSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Enterprise Web Design & SaaS Development',
  serviceType: 'Web Design & Development',
  description:
    'Award-winning product design and web development agency. We engineer scalable Next.js web applications, SaaS platforms, and enterprise digital products.',
  url: `${SITE_URL}/services/web-design`,
  provider: {
    '@type': 'Organization',
    name: 'Lush Software Development',
    url: SITE_URL,
    telephone: '+91 79999 99477',
    email: 'support.eternovatech@gmail.com',
  },
  areaServed: { '@type': 'Place', name: 'Worldwide' },
}

export function WebDesignService() {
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
        title="Enterprise Web Development | SaaS Product Design - Lush Software Development"
        noTitleSuffix
        description="🟠 Partner with a digital product design agency focused on B2B web development, SaaS platforms, and scalable Next.js solutions for startup growth."
        path="/services/web-design"
        keywords="SaaS web design agency, B2B website redesign, Next.js development company, enterprise web development, startup product design"
        dateModified="2026-05-27"
        jsonLd={[
          webDesignSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Web Design & Development', path: '/services/web-design' },
          ]),
          faqPageSchema(webDesignFaqs, '/services/web-design'),
        ]}
      />

      {/* Hero Section */}
      <div className="px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto text-center mb-32 flex flex-col items-center">
        <div className="anim-badge flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-brand"></span>
          <span className="text-[11px] font-bold tracking-[0.2em] text-gray-500 uppercase">
            Product Design & Web Development
          </span>
        </div>
        
        {/* Strictly matching Typography: uppercase, font-black, leading-[0.9], matching ServicesHero size and SVG underline */}
        <h1 className="anim-title text-center text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tighter uppercase leading-[0.9] text-[#111] mb-8">
          Websites Built To <br />
          <span className="relative inline-block text-brand pb-2">
            Scale & Convert.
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
          We work with ambitious teams who've outgrown what they've built — and need one elite partner to rethink, redesign, and ship it right. From the first technical strategy call to post-launch optimization, we own it end to end.
        </p>
        
        <div className="anim-desc flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact?service=Web-Design" className="bg-brand text-white font-bold text-[15px] px-9 py-4 rounded-full hover:bg-[#111] transition-colors duration-300">
            Let's Talk Growth
          </Link>
          <Link to="/projects" className="bg-white text-[#111] font-bold text-[15px] px-9 py-4 rounded-full border border-gray-200 hover:border-gray-300 transition-colors duration-300 shadow-sm">
            View Our Cases
          </Link>
        </div>
      </div>

      {/* Numbers / Authority Proof */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { metric: '$500M+', label: 'Raised by Clients' },
            { metric: '35%+', label: 'Avg Conversion Lift' },
            { metric: 'x2', label: 'Projects per Client' },
            { metric: '5.0', label: 'On Clutch & Upwork' }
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
              Legacy Tech Debt is Choking Your Growth.
            </h2>
            <p className="text-[15px] md:text-lg text-gray-500 mb-6 leading-relaxed">
              Startups often move fast and break things. But when you hit Series A or rapid scaling, a fragmented WordPress site or spaghetti-code frontend becomes your biggest liability. It slows down your marketing team, frustrates users, and tanks your Google rankings.
            </p>
            <p className="text-[15px] md:text-lg text-[#111] font-bold leading-relaxed mb-8">
              Every second of load time costs you 7% in conversions. If your platform isn't engineered for speed, you are actively burning marketing budget.
            </p>
          </div>
          
          <div className="bg-white rounded-[32px] md:rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500">
             <div className="inline-flex items-center gap-3 mb-6">
               <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-brand/10 text-brand border border-brand/20">Our Solution</span>
             </div>
             <h3 className="text-2xl md:text-3xl font-black text-[#111] mb-4">Enterprise Headless Architecture</h3>
             <p className="text-[15px] md:text-base text-gray-500 leading-relaxed mb-6">
               We completely refactor your digital presence using React, Next.js, and headless CMS technologies. We deliver a modular, infinitely scalable platform that looks gorgeous and loads in under 500 milliseconds.
             </p>
             <ul className="space-y-4">
              {[
                'Jamstack architecture for impenetrable security',
                'Server-Side Rendering (SSR) for absolute SEO dominance',
                'Component-driven UI for rapid feature shipping',
                'Lighthouse scores consistently in the 95-100 range'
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

      {/* Target Industries */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#111] mb-6 tracking-tight">Scalable Platforms for Growth-Focused Teams</h2>
          <p className="text-[15px] md:text-lg text-gray-500 max-w-2xl mx-auto">We engineer specialized solutions for complex, high-ticket industries.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { industry: 'B2B SaaS', desc: 'Modular UX and clean billing funnels designed specifically to convert freemium users into paying subscribers and slash churn rates.' },
            { industry: 'HealthTech', desc: 'HIPAA-compliant data architecture, secure patient portals, and frictionless workflows that build trust with practitioners.' },
            { industry: 'FinTech', desc: 'Frictionless KYC onboarding flows, API-driven transactional architecture, and bank-grade SSL security implementations.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 md:p-10 rounded-[32px] border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500">
              <h3 className="text-2xl font-black text-[#111] mb-4">{item.industry}</h3>
              <p className="text-[15px] text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Global Project FAQ Component */}
      <div className="scroll-section mb-32">
        <FAQ faqs={webDesignFaqs} heading="Web Development" highlightText="Insights" subtitle="Have more questions about scaling your web platform?" />
      </div>

      {/* CTA */}
      <section className="scroll-section text-center px-6 pb-20">
        <h2 className="text-[3rem] md:text-[5rem] font-black text-[#111] mb-6 tracking-tighter leading-none uppercase">Ready to Ship <br/><span className="text-brand">It Right?</span></h2>
        <p className="text-[15px] md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Partner with a product agency that actually guarantees performance, conversion metrics, and elite engineering standards.
        </p>
        <Link to="/contact?service=Web-Design" className="inline-flex items-center justify-center bg-[#111] text-white px-10 py-5 rounded-full font-bold text-[15px] hover:bg-brand transition-colors duration-300">
          Book a Discovery Call
        </Link>
      </section>
    </main>
  )
}
