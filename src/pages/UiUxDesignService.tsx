import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import { FAQ } from '../components/FAQ'
import { breadcrumbSchema, faqPageSchema, SITE_URL } from '../utils/seoSchemas'

gsap.registerPlugin(ScrollTrigger)

const uiuxDesignFaqs = [
  {
    question: 'Why should we invest in a UX Audit before redesigning?',
    answer:
      'A redesign without data is just a gamble. Our UX Audits analyze click-heatmaps, cognitive friction points, and user drop-offs to identify exactly why your product is losing money. Fixing these usability bottlenecks before writing a single line of code saves thousands of engineering hours.',
  },
  {
    question: 'What is the difference between a UI kit and a Design System?',
    answer:
      'A UI kit is a static collection of buttons and colors. A Design System is a scalable, tokenized framework built inside Figma that explicitly mirrors your React codebase. It ensures absolute consistency across hundreds of screens, allowing developers to ship features twice as fast without constantly consulting designers.',
  },
  {
    question: 'Do you design complex B2B dashboards and enterprise SaaS?',
    answer:
      'Yes. Complex data visualization and enterprise architecture is our specialty. We excel at taking dense, overwhelming data sets and organizing them into clean, modular, and highly actionable user interfaces that require zero training to understand.',
  },
  {
    question: 'How do you measure the success of a UX redesign?',
    answer:
      'We tie our designs to hard business metrics: reduced Customer Acquisition Cost (CAC), lower churn rates, faster task completion times (TCT), and direct lifts in conversion rates (e.g., our recent fintech redesign yielded a 35% boost in user activation).',
  },
]

const uiuxDesignSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'B2B SaaS UI/UX Design & Product Redesign Agency',
  serviceType: 'UI/UX Design',
  description:
    'Top-rated UI/UX design agency. We conduct comprehensive UX audits, build enterprise Figma design systems, and redesign SaaS platforms to double user retention.',
  url: `${SITE_URL}/services/ui-ux-design`,
  provider: {
    '@type': 'Organization',
    name: 'Lush Software Development',
    url: SITE_URL,
    telephone: '+91 79999 99477',
    email: 'support.eternovatech@gmail.com',
  },
  areaServed: { '@type': 'Place', name: 'Worldwide' },
}

export function UiUxDesignService() {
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
        title="UI/UX Design Agency | SaaS Product Redesign - Lush Software Development"
        noTitleSuffix
        description="🟠 Partner with a UI/UX design agency focused on comprehensive UX audits, cognitive load reduction, and scalable enterprise design systems."
        path="/services/ui-ux-design"
        keywords="SaaS UI UX design agency, product redesign company, Figma design system agency, B2B UX audit, healthcare UI design"
        dateModified="2026-05-27"
        jsonLd={[
          uiuxDesignSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'UI/UX Design', path: '/services/ui-ux-design' },
          ]),
          faqPageSchema(uiuxDesignFaqs, '/services/ui-ux-design'),
        ]}
      />

      {/* Hero Section */}
      <div className="px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto text-center mb-32 flex flex-col items-center">
        <div className="anim-badge flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-brand"></span>
          <span className="text-[11px] font-bold tracking-[0.2em] text-gray-500 uppercase">
            Product Design & UX Audits
          </span>
        </div>
        
        {/* Strictly matching Typography: uppercase, font-black, leading-[0.9], matching ServicesHero size and SVG underline */}
        <h1 className="anim-title text-center text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tighter uppercase leading-[0.9] text-[#111] mb-8">
          Products Designed <br />
          <span className="relative inline-block text-brand pb-2">
            To Dominate.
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
          Your product needs to scale, but a fragmented user experience is driving your churn rate up. We run rigorous UX audits and implement enterprise-grade design systems to ensure rapid growth never compromises quality.
        </p>
        
        <div className="anim-desc flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact?service=UI-UX" className="bg-brand text-white font-bold text-[15px] px-9 py-4 rounded-full hover:bg-[#111] transition-colors duration-300">
            Request a UX Audit
          </Link>
          <Link to="/projects" className="bg-white text-[#111] font-bold text-[15px] px-9 py-4 rounded-full border border-gray-200 hover:border-gray-300 transition-colors duration-300 shadow-sm">
            See the Before & After
          </Link>
        </div>
      </div>

      {/* Numbers / Authority Proof */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { metric: '-40%', label: 'Avg Drop-off Rate' },
            { metric: '2x', label: 'Faster Workflows' },
            { metric: '100%', label: 'Figma-to-React Match' },
            { metric: 'Top 5', label: 'UX Design Agency' }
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
              Cognitive Overload Causes Immediate Churn.
            </h2>
            <p className="text-[15px] md:text-lg text-gray-500 mb-6 leading-relaxed">
              When users are presented with cluttered dashboards, confusing navigation menus, or unpredictable interactions, they experience cognitive overload. This friction destroys adoption rates and sends your users straight to a competitor.
            </p>
            <p className="text-[15px] md:text-lg text-[#111] font-bold leading-relaxed mb-8">
              B2B users will not read manuals to understand your software. If they can't figure it out intuitively within seconds, the product is fundamentally broken.
            </p>
          </div>
          
          <div className="bg-white rounded-[32px] md:rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500">
             <div className="inline-flex items-center gap-3 mb-6">
               <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-brand/10 text-brand border border-brand/20">Our Solution</span>
             </div>
             <h3 className="text-2xl md:text-3xl font-black text-[#111] mb-4">Data-Backed UX Architecture</h3>
             <p className="text-[15px] md:text-base text-gray-500 leading-relaxed mb-6">
               We do not guess where buttons should go. Our design process relies on F-pattern reading studies, heat-map analytics, and established heuristic principles to ensure seamless, frictionless user flows.
             </p>
             <ul className="space-y-4">
              {[
                'Comprehensive Heuristic UX Auditing',
                'Frictionless Information Architecture (IA)',
                'Tokenized, Scalable Enterprise Design Systems',
                'Developer-Ready Figma Handoffs'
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

      {/* The Methodology / Services */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#111] mb-6 tracking-tight">Strategy Driven by Data, Not Guesswork</h2>
          <p className="text-[15px] md:text-lg text-gray-500 max-w-2xl mx-auto">We offer targeted interventions to fix broken flows or build completely new product experiences.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { phase: 'UX Design Audit', desc: 'Identify usability bottlenecks, track user drop-offs, and implement high-impact design changes to instantly optimize for conversions.' },
            { phase: 'Product Redesign', desc: 'Upgrade legacy SaaS interfaces with scalable, business-driven UX and UI. We modernize your platform without disrupting current users.' },
            { phase: 'Figma Design Systems', desc: 'Stop redesigning the same button. We build strict, token-based design systems that guarantee absolute consistency as your engineering team scales.' }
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
        <FAQ faqs={uiuxDesignFaqs} heading="UI/UX Design" highlightText="Insights" subtitle="Questions about prototyping and design systems?" />
      </div>

      {/* CTA */}
      <section className="scroll-section text-center px-6 pb-20">
        <h2 className="text-[3rem] md:text-[5rem] font-black text-[#111] mb-6 tracking-tighter leading-none uppercase">Stop Losing <br/><span className="text-brand">Users Today.</span></h2>
        <p className="text-[15px] md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Let's architect an intuitive product experience that turns your frustrated users into obsessed brand advocates.
        </p>
        <Link to="/contact?service=UI-UX" className="inline-flex items-center justify-center bg-[#111] text-white px-10 py-5 rounded-full font-bold text-[15px] hover:bg-brand transition-colors duration-300">
          Consult our UX Architects
        </Link>
      </section>
    </main>
  )
}
