import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import { FAQ } from '../components/FAQ'
import { breadcrumbSchema, faqPageSchema, SITE_URL } from '../utils/seoSchemas'

gsap.registerPlugin(ScrollTrigger)

const mobileAppFaqs = [
  {
    question: 'How fast can you launch an MVP for our startup?',
    answer:
      'We specialize in rapid MVP development. By utilizing pre-built React Native frameworks, modular design systems, and Expo EAS, we can compress a typical 6-month development cycle into 8-12 weeks, allowing you to validate your idea and secure early-stage funding 50% faster.',
  },
  {
    question: 'Will our app perform as well as a native Swift or Kotlin application?',
    answer:
      'Yes. React Native compiles directly to native OS components. We heavily optimize the rendering lifecycle using Hermes engine and Zustand state management, guaranteeing fluid 60-120 FPS performance even when handling complex animations or massive data sets.',
  },
  {
    question: 'Do you offer team extension services for existing mobile apps?',
    answer:
      'Absolutely. If your internal team is overwhelmed or you need specialized React Native expertise to clear a backlog, we offer seamless Team Extension. We embed senior engineers directly into your Slack channels and Jira boards within 48 hours.',
  },
  {
    question: 'How do you handle App Store rejections or compliance issues?',
    answer:
      'We own the entire deployment process end-to-end. From generating iOS Distribution Certificates to writing ASO (App Store Optimization) metadata and passing Apple\'s rigorous privacy guidelines, we ensure your app launches without bureaucratic delays.',
  },
]

const mobileAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Elite Mobile App & MVP Development',
  serviceType: 'Mobile App Development',
  description:
    'Award-winning mobile app development agency. We build scalable React Native applications for SaaS startups, FinTech, and Healthcare enterprises.',
  url: `${SITE_URL}/services/mobile-app-development`,
  provider: {
    '@type': 'Organization',
    name: 'Lush Software Development',
    url: SITE_URL,
    telephone: '+91 79999 99477',
    email: 'support.eternovatech@gmail.com',
  },
  areaServed: { '@type': 'Place', name: 'Worldwide' },
}

export function MobileAppService() {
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
        title="Mobile App Development Agency | React Native MVP - Lush Software Development"
        noTitleSuffix
        description="🟠 Partner with an elite mobile app development agency focused on rapid MVP launches, cross-platform React Native solutions, and scalable mobile products."
        path="/services/mobile-app-development"
        keywords="mobile app development agency, React Native developers, rapid MVP development, team extension, enterprise mobile apps"
        dateModified="2026-05-27"
        jsonLd={[
          mobileAppSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Mobile App Development', path: '/services/mobile-app-development' },
          ]),
          faqPageSchema(mobileAppFaqs, '/services/mobile-app-development'),
        ]}
      />

      {/* Hero Section */}
      <div className="px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto text-center mb-32 flex flex-col items-center">
        <div className="anim-badge flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-brand"></span>
          <span className="text-[11px] font-bold tracking-[0.2em] text-gray-500 uppercase">
            React Native & MVP Engineering
          </span>
        </div>
        
        {/* Strictly matching Typography: uppercase, font-black, leading-[0.9], matching ServicesHero size and SVG underline */}
        <h1 className="anim-title text-center text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tighter uppercase leading-[0.9] text-[#111] mb-8">
          Launch MVPs <br />
          <span className="relative inline-block text-brand pb-2">
            50% Faster.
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
          Launching a mobile product is hard. Finding the right engineering partner shouldn’t be. We build, scale, and redesign cross-platform mobile apps using React Native, helping startups secure funding and enterprises dominate the App Store.
        </p>
        
        <div className="anim-desc flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact?service=Mobile-App" className="bg-brand text-white font-bold text-[15px] px-9 py-4 rounded-full hover:bg-[#111] transition-colors duration-300">
            Discuss Your App Idea
          </Link>
          <Link to="/projects" className="bg-white text-[#111] font-bold text-[15px] px-9 py-4 rounded-full border border-gray-200 hover:border-gray-300 transition-colors duration-300 shadow-sm">
            View Case Studies
          </Link>
        </div>
      </div>

      {/* Numbers / Authority Proof */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { metric: '$2.5M', label: 'Avg Pre-Seed Raised' },
            { metric: '50%', label: 'Faster Time to Market' },
            { metric: '60fps', label: 'Native Rendering UX' },
            { metric: '48hr', label: 'Team Onboarding' }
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
              Dual Codebases Drain Your Runway.
            </h2>
            <p className="text-[15px] md:text-lg text-gray-500 mb-6 leading-relaxed">
              Traditionally, companies hire separate Swift (iOS) and Kotlin (Android) developers. This results in building the exact same application twice, doubling your launch timeline, ballooning QA budgets, and creating inconsistent user experiences across platforms.
            </p>
            <p className="text-[15px] md:text-lg text-[#111] font-bold leading-relaxed mb-8">
              In a market where speed is everything, synchronizing two separate development teams is a scaling nightmare that kills startups before they even launch.
            </p>
          </div>
          
          <div className="bg-white rounded-[32px] md:rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500">
             <div className="inline-flex items-center gap-3 mb-6">
               <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-brand/10 text-brand border border-brand/20">Our Solution</span>
             </div>
             <h3 className="text-2xl md:text-3xl font-black text-[#111] mb-4">One Codebase. Absolute Power.</h3>
             <p className="text-[15px] md:text-base text-gray-500 leading-relaxed mb-6">
               We leverage React Native and the Expo EAS workflow. A single, highly-optimized TypeScript codebase compiles directly into native UI components for both Apple and Google devices simultaneously, halving development time.
             </p>
             <ul className="space-y-4">
              {[
                'Over-The-Air (OTA) Instant Background Updates',
                'Hermes Engine for lightning-fast javascript execution',
                'Direct access to Native Hardware APIs (Camera, GPS, Bluetooth)',
                'Seamless integration with your existing React web team'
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

      {/* Development Options */}
      <section className="scroll-section px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#111] mb-6 tracking-tight">Tailored Support From MVP to Scale</h2>
          <p className="text-[15px] md:text-lg text-gray-500 max-w-2xl mx-auto">Whether you are validating an idea or scaling to millions of users, we have the right engagement model.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { phase: 'Rapid MVP Development', desc: 'Have big ideas but need to launch quickly? We utilize pre-built frameworks to speed up your MVP development by 50%, letting you test the market without burning cash.' },
            { phase: 'Product Redesign', desc: 'Your product needs to scale, but bad UX is holding you back. We implement new design systems and refactor your codebase to ensure rapid growth doesn’t compromise quality.' },
            { phase: 'Dedicated Team Extension', desc: 'Need to meet tight deadlines but don’t have enough hands? We embed elite React Native developers directly into your team, ready to start shipping code tomorrow.' }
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
        <FAQ faqs={mobileAppFaqs} heading="Mobile App" highlightText="Engineering" subtitle="Questions about the App Store or React Native?" />
      </div>

      {/* CTA */}
      <section className="scroll-section text-center px-6 pb-20">
        <h2 className="text-[3rem] md:text-[5rem] font-black text-[#111] mb-6 tracking-tighter leading-none uppercase">Ready to Disrupt <br/><span className="text-brand">The Market?</span></h2>
        <p className="text-[15px] md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          From groundbreaking MVPs to enterprise internal tools, we build mobile software that scales flawlessly.
        </p>
        <Link to="/contact?service=Mobile-App" className="inline-flex items-center justify-center bg-[#111] text-white px-10 py-5 rounded-full font-bold text-[15px] hover:bg-brand transition-colors duration-300">
          Extend Your Engineering Team
        </Link>
      </section>
    </main>
  )
}
