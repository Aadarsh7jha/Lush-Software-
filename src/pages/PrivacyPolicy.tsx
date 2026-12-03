import { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import { resetConsent, grantConsent, denyConsent, getSavedConsent, trackEvent } from '../analytics'

gsap.registerPlugin(ScrollTrigger)

const EFFECTIVE_DATE = 'May 12, 2025'
const COMPANY_NAME = 'Lush Software Development'
const DOMAIN = 'eternovatech.com'
const EMAIL = 'support.eternovatech@gmail.com'
const SITE_URL = 'https://eternovatech.com'

const TOC_ITEMS = [
  { id: 'who-we-are', label: '1. Who We Are' },
  { id: 'data-collection', label: '2. Data We Collect' },
  { id: 'cookies', label: '3. Cookies' },
  { id: 'why-collect', label: '4. Why We Collect' },
  { id: 'data-protection', label: '5. Data Protection' },
  { id: 'data-retention', label: '6. Data Retention' },
  { id: 'third-party', label: '7. Third-Party Services' },
  { id: 'your-rights', label: '8. Your Rights' },
  { id: 'policy-changes', label: '9. Policy Changes' },
  { id: 'contact', label: '10. Contact Us' },
  { id: 'faq', label: 'FAQ' },
]

const FAQ_ITEMS = [
  {
    q: 'Does Lush Software Development sell my personal data to third parties?',
    a: 'No. Lush Software Development does not sell, rent, or trade your personal data to any third parties. We use Google Analytics solely to understand aggregate website usage patterns.'
  },
  {
    q: 'What happens if I decline cookies on eternovatech.com?',
    a: 'If you decline analytics cookies, no tracking data is collected about your visit. The website continues to function fully — cookie consent only affects analytics, not core functionality.'
  },
  {
    q: 'How does Lush Software Development use Google Analytics?',
    a: 'We use Google Analytics 4 (GA4) with IP anonymization enabled and Consent Mode v2 active. This means analytics only fires after you explicitly grant consent, and your full IP address is never stored.'
  },
  {
    q: 'Is my data transferred outside of India?',
    a: 'Google Analytics data is processed by Google LLC on servers in the United States. Google complies with GDPR Standard Contractual Clauses (SCCs) for international data transfers. No other international transfers occur.'
  },
  {
    q: 'How can I request deletion of my data?',
    a: `Email us at ${EMAIL} with the subject "Data Deletion Request". We will forward the request to Google Analytics and respond within 30 days confirming the deletion.`
  },
  {
    q: 'How long does Lush Software Development retain analytics data?',
    a: 'Google Analytics event data is retained for 14 months. User-level data (device type, country) is retained for up to 2 months. You can request earlier deletion at any time.'
  },
  {
    q: 'Does Lush Software Development use advertising or remarketing cookies?',
    a: 'No. We do not use advertising networks, remarketing pixels, Meta Pixel, or any ad-targeting cookies. Our cookie usage is limited strictly to analytics.'
  },
  {
    q: 'How do I change my cookie consent preferences?',
    a: 'Use the consent controls at the top of this Privacy Policy page. You can enable, disable, or reset your analytics preferences at any time. Changes take effect immediately on page reload.'
  },
]

const PRIVACY_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy — Lush Software Development',
    description: 'Learn how Lush Software Development collects, uses, and protects your data. GDPR and CCPA compliant privacy practices.',
    url: `${SITE_URL}/privacy`,
    publisher: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      url: SITE_URL,
      email: EMAIL,
    },
    datePublished: '2025-05-12',
    dateModified: '2025-05-12',
    inLanguage: 'en',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy` },
      ],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
]

export function PrivacyPolicy() {
  const containerRef = useRef<HTMLElement>(null)
  const [activeSection, setActiveSection] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )
    TOC_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.fromTo('.privacy-badge',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
      )
        .fromTo('.privacy-title-word',
          { y: 120, opacity: 0, rotateX: -15 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15, ease: 'expo.out' },
          "-=0.6"
        )
        .fromTo('.privacy-title-word svg path',
          { strokeDasharray: 500, strokeDashoffset: 500 },
          { strokeDashoffset: 0, duration: 1.5, ease: 'power3.out', stagger: 0.2 },
          "-=0.8"
        )
        .fromTo('.privacy-desc',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          "-=1"
        )

      gsap.utils.toArray('.privacy-box').forEach((box) => {
        gsap.fromTo(box as Element,
          { y: 80, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'expo.out',
            scrollTrigger: {
              trigger: box as Element,
              start: 'top 85%',
            }
          }
        )
      })

      // Background shapes parallax
      gsap.to('.privacy-floating-shape', {
        y: -100,
        rotation: 90,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      })

    }, containerRef)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  const savedConsent = getSavedConsent()
  const consentStatus = savedConsent?.state ?? 'not_set'

  const handleGrantConsent = () => { trackEvent('consent_updated', { action: 'granted' }); grantConsent(); window.location.reload() }
  const handleDenyConsent = () => { trackEvent('consent_updated', { action: 'denied' }); denyConsent(); window.location.reload() }
  const handleResetConsent = () => { trackEvent('consent_updated', { action: 'reset' }); resetConsent(); window.location.reload() }

  return (
    <>
      <SEO
        title={`Privacy Policy — ${COMPANY_NAME}`}
        description={`Lush Software Development's Privacy Policy explains how we collect, use, and protect your data. GDPR & CCPA compliant, with transparent Google Analytics practices and full user control over consent.`}
        path="/privacy"
        jsonLd={PRIVACY_JSON_LD}
      />

      <main ref={containerRef} className="pt-24 md:pt-32 pb-16 px-4 sm:px-8 lg:px-16 max-w-[1400px] mx-auto min-h-screen relative overflow-hidden">

        {/* Background Decorative SVG */}
        <div className="privacy-floating-shape absolute top-[15%] -right-16 md:-right-32 text-brand/5 pointer-events-none -z-10 scale-75 md:scale-100">
          <svg width="400" height="400" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 0 L100 200 M0 100 L200 100" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Header */}
        <div className="privacy-header text-center mb-12 md:mb-20 relative z-10 flex flex-col items-center">


          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[7rem] font-black tracking-tighter text-[#111] uppercase mb-4 leading-[1] md:leading-[0.9] flex flex-wrap justify-center gap-[0.2em] px-2">
            <span className="privacy-title-word block overflow-hidden">Your</span>
            <span className="privacy-title-word block overflow-hidden">Privacy,</span>
            <span className="privacy-title-word text-brand relative inline-block pb-2">
              Our Rule.
              <svg className="absolute bottom-0 md:bottom-2 left-0 w-full h-[6px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
                <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
              </svg>
            </span>
          </h1>

          <p className="privacy-desc text-gray-500 font-medium text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mt-4 md:mt-6 px-4">
            We believe in complete transparency about how we collect and use data.
            This policy explains what we track, why we track it, and how you stay in full control.
          </p>

          <div className="privacy-desc flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 sm:gap-4 mt-6 md:mt-8 text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400">
            <div className="flex items-center gap-3">
              <span>Effective: <strong className="text-[#111]">{EFFECTIVE_DATE}</strong></span>
              <span className="text-gray-300 hidden sm:inline" aria-hidden>|</span>
            </div>
            <div className="flex items-center gap-3">
              <span>Last updated: <strong className="text-[#111]">{EFFECTIVE_DATE}</strong></span>
              <span className="text-gray-300 hidden sm:inline" aria-hidden>|</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-brand bg-brand/5 px-3 py-1 rounded-full mt-2 sm:mt-0">
              <svg width="12" height="12" className="md:w-3.5 md:h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7l-9-5z" /></svg>
              GDPR & CCPA Compliant
            </span>
          </div>
        </div>

        {/* Two-column layout: TOC sidebar + content */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 items-start relative z-10 w-full">

          {/* Mobile TOC (Horizontal Scroll) */}
          <nav aria-label="Table of contents - Mobile" className="lg:hidden w-[calc(100%+2rem)] -ml-4 sm:w-[calc(100%+4rem)] sm:-ml-8 overflow-x-auto pb-4 hide-scrollbar sticky top-20 z-30 bg-[#F9F8F5]/90 backdrop-blur-md pt-4 border-b border-gray-200/50">
            <ul className="flex gap-2 px-4 sm:px-8 w-max">
              {TOC_ITEMS.map(({ id, label }) => (
                <li key={id} className="flex-shrink-0">
                  <a
                    href={`#${id}`}
                    onClick={() => trackEvent('toc_click', { section_id: id })}
                    className={`text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-full transition-all duration-300 block ${activeSection === id ? 'bg-[#111] text-white shadow-md' : 'bg-white border border-gray-200 text-gray-500 hover:border-gray-300 hover:text-[#111]'}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sticky TOC (Dark Premium Theme) */}
          <aside className="privacy-box hidden lg:flex w-72 flex-shrink-0 sticky top-32 self-start bg-[#111] text-white rounded-[32px] p-8 relative overflow-hidden group outline outline-1 outline-white/10 outline-offset-[-8px] shadow-2xl flex-col">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-brand/20 via-transparent to-transparent opacity-50 pointer-events-none group-hover:scale-110 transition-transform duration-1000"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <span className="w-8 h-[2px] bg-brand block rounded-full"></span>
                <h3 className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-brand">On This Page</h3>
              </div>
              <nav aria-label="Table of contents">
                <ul className="space-y-4">
                  {TOC_ITEMS.map(({ id, label }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={() => trackEvent('toc_click', { section_id: id })}
                        className={`text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-3 group/link ${activeSection === id
                          ? 'text-white'
                          : 'text-gray-500 hover:text-white'
                          }`}
                      >
                        <span className={`h-[2px] rounded-full transition-all duration-300 ${activeSection === id ? 'w-4 bg-brand' : 'w-1.5 bg-gray-600 group-hover/link:w-3 group-hover/link:bg-gray-400'}`}></span>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0 w-full space-y-6 md:space-y-8">

            {/* Consent Preferences (Bento Box) */}
            <div className="privacy-box bg-white rounded-[24px] md:rounded-[32px] p-6 sm:p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 relative overflow-hidden flex flex-col xl:flex-row xl:items-center justify-between gap-6 md:gap-8 w-full">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <span className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand/10 flex items-center justify-center flex-shrink-0 text-brand">
                    <svg width="18" height="18" className="md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </span>
                  <h2 className="text-lg md:text-2xl font-black text-[#111] tracking-tight">Consent Preferences</h2>
                </div>
                <p className="text-gray-500 font-medium text-xs sm:text-sm md:text-base leading-relaxed mb-4">
                  We use cookies and analytics to improve our website. You can change your preference at any time.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-500">
                    Status:
                  </span>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold ${consentStatus === 'granted' ? 'bg-green-100 text-green-700' : consentStatus === 'denied' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                    {consentStatus === 'granted' ? '✓ Analytics Enabled' : consentStatus === 'denied' ? '✗ Analytics Disabled' : 'Not Set (Denied by default)'}
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row xl:flex-col gap-2 sm:gap-3 xl:w-48 shrink-0 w-full mt-2 xl:mt-0">
                <button
                  onClick={handleGrantConsent}
                  disabled={consentStatus === 'granted'}
                  className="w-full px-4 py-3 sm:py-3 md:px-5 bg-[#111] text-white text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-full disabled:opacity-40 hover:bg-brand transition-colors shadow-lg active:scale-95"
                >
                  Enable Analytics
                </button>
                <button
                  onClick={handleDenyConsent}
                  disabled={consentStatus === 'denied'}
                  className="w-full px-4 py-3 sm:py-3 md:px-5 bg-gray-100 text-gray-700 text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-full disabled:opacity-40 hover:bg-gray-200 transition-colors active:scale-95"
                >
                  Disable Analytics
                </button>
                <button
                  onClick={handleResetConsent}
                  className="w-full px-4 py-3 sm:py-3 md:px-5 border border-gray-200 text-gray-500 text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-full hover:bg-gray-50 transition-colors active:scale-95"
                >
                  Reset Preference
                </button>
              </div>
            </div>

            <PolicySection id="who-we-are" icon="🏢" title="1. Who We Are">
              <p>
                <strong>{COMPANY_NAME}</strong> is a premium digital agency headquartered in New Delhi, India,
                operating at <strong>{DOMAIN}</strong>. We design and build high-performance digital
                experiences — websites, web apps, and digital brand identities — for businesses worldwide.
              </p>
              <p className="mt-2 md:mt-4">
                As the data controller for this website, we are responsible for how your information is
                collected and used. For any privacy-related inquiries, contact us at{' '}
                <a href={`mailto:${EMAIL}`} className="text-brand font-semibold hover:underline break-all">{EMAIL}</a>.
              </p>
            </PolicySection>

            <PolicySection id="data-collection" icon="📊" title="2. What Data We Collect">
              <p className="mb-4 md:mb-6">We collect <strong>anonymized, aggregate behavioral data</strong> only. We do <strong>not</strong> collect:</p>
              <ul className="grid sm:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
                {['Your name, email, or contact details (unless submitted via form)', 'Passwords or sensitive personal information', 'Payment or financial data', 'Precise location data'].map(item => (
                  <li key={item} className="flex items-start gap-3 bg-red-50/50 p-3 md:p-4 rounded-xl border border-red-100/50">
                    <span className="text-red-500 font-bold mt-0.5">✗</span>
                    <span className="text-xs md:text-sm text-gray-600 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mb-4 md:mb-6">We <strong>do</strong> collect:</p>
              <ul className="grid sm:grid-cols-2 gap-3 md:gap-4">
                {[
                  'Pages visited and navigation paths',
                  'Scroll depth on pages',
                  'Time spent on pages and sections',
                  'Button and link click interactions',
                  'Browser type, device type, resolution',
                  'Country inferred from IP address',
                  'Referrer URL (where you came from)',
                  'UTM campaign parameters',
                  'Core Web Vitals metrics',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 bg-green-50/50 p-3 md:p-4 rounded-xl border border-green-100/50">
                    <span className="text-brand font-bold mt-0.5">✓</span>
                    <span className="text-xs md:text-sm text-gray-600 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </PolicySection>

            <PolicySection id="cookies" icon="🍪" title="3. Cookies We Use">
              <p className="mb-4 md:mb-6">Google Analytics 4 places the following cookies on your browser:</p>
              <div className="w-full overflow-x-auto rounded-xl md:rounded-2xl border border-gray-100 shadow-sm hide-scrollbar">
                <table className="w-full text-xs md:text-sm border-collapse min-w-[500px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left p-3 md:p-4 font-bold text-[#111] uppercase tracking-wider text-[9px] md:text-[10px]">Cookie</th>
                      <th className="text-left p-3 md:p-4 font-bold text-[#111] uppercase tracking-wider text-[9px] md:text-[10px]">Purpose</th>
                      <th className="text-left p-3 md:p-4 font-bold text-[#111] uppercase tracking-wider text-[9px] md:text-[10px]">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['_ga', 'Distinguishes unique users', '2 years'],
                      [`_ga_${DOMAIN.replace('.', '_')}`, 'Maintains session state', '2 years'],
                      ['_gid', 'Distinguishes users (daily)', '24 hours'],
                      ['et_consent', 'Stores your consent preference', '1 year'],
                      ['et_user_journey', 'Stores page navigation path (session)', 'Session'],
                      ['et_analytics_queue', 'Retry queue for failed events (session)', 'Session'],
                    ].map(([name, purpose, duration], i) => (
                      <tr key={name} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                        <td className="p-3 md:p-4 font-mono text-[10px] md:text-xs text-brand font-semibold break-all">{name}</td>
                        <td className="p-3 md:p-4 text-gray-600 font-medium">{purpose}</td>
                        <td className="p-3 md:p-4 text-gray-500 whitespace-nowrap">{duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </PolicySection>

            <PolicySection id="why-collect" icon="🎯" title="4. Why We Collect This Data">
              <p className="mb-4 md:mb-6">We collect analytics data to:</p>
              <ul className="space-y-3 md:space-y-4 text-gray-600">
                {[
                  'Understand which pages and content are most valuable to visitors',
                  'Identify and fix usability problems (broken links, confusing UI)',
                  'Measure the effectiveness of our content and calls-to-action',
                  'Improve page performance and Core Web Vitals scores',
                  'Understand where visitors come from and optimize our marketing',
                  'Detect technical errors before they affect many users',
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 md:gap-4 bg-gray-50/50 p-3 md:p-4 rounded-xl border border-gray-100">
                    <span className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white flex items-center justify-center text-brand font-bold shadow-sm flex-shrink-0 text-xs md:text-sm">→</span>
                    <span className="text-xs md:text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 md:mt-8 p-4 md:p-6 rounded-xl md:rounded-2xl bg-brand/5 border border-brand/10">
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  <strong className="text-[#111]">Legal basis:</strong> Consent (GDPR Art. 6(1)(a)). We only activate analytics tracking
                  after you grant explicit consent via our cookie banner or the preferences widget above.
                </p>
              </div>
            </PolicySection>

            <PolicySection id="data-protection" icon="🔒" title="5. How We Protect Your Data">
              <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-3 gap-3 md:gap-4">
                <div className="bg-white border border-gray-100 p-4 md:p-5 rounded-xl md:rounded-2xl flex items-start gap-3 md:gap-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                    <svg width="18" height="18" className="md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111] mb-1 text-sm md:text-base">IP Anonymization</h4>
                    <p className="text-xs md:text-sm text-gray-500 leading-relaxed">Enabled by default in GA4 — your full IP address is never stored on our servers or Google's servers.</p>
                  </div>
                </div>
                <div className="bg-white border border-gray-100 p-4 md:p-5 rounded-xl md:rounded-2xl flex items-start gap-3 md:gap-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                    <svg width="18" height="18" className="md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111] mb-1 text-sm md:text-base">No Cross-Site Tracking</h4>
                    <p className="text-xs md:text-sm text-gray-500 leading-relaxed">We don't use advertising networks, remarketing, or share data with third-party advertisers.</p>
                  </div>
                </div>
                <div className="bg-white border border-gray-100 p-4 md:p-5 rounded-xl md:rounded-2xl flex items-start gap-3 md:gap-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                    <svg width="18" height="18" className="md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111] mb-1 text-sm md:text-base">No PII in Events</h4>
                    <p className="text-xs md:text-sm text-gray-500 leading-relaxed">All tracked text is sanitized and truncated. We never log Personal Identifiable Information.</p>
                  </div>
                </div>
              </div>
            </PolicySection>

            <PolicySection id="data-retention" icon="⏱" title="6. Data Retention">
              <p>
                Google Analytics 4 retains event data for <strong>14 months</strong> by default (configurable by us).
                User-level data (device type, geography) may be retained for up to <strong>2 months</strong>.
                You can request deletion of your data at any time (see Section 8).
              </p>
            </PolicySection>

            <PolicySection id="third-party" icon="🌍" title="7. Third-Party Services">
              <p className="mb-4 md:mb-6">We currently use the following third-party analytics service:</p>
              <div className="bg-gray-50 border border-gray-100 rounded-xl md:rounded-2xl p-4 md:p-6 flex flex-col sm:flex-row items-start gap-4 md:gap-5">
                <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white rounded-lg md:rounded-xl shadow-sm flex-shrink-0 border border-gray-100">
                  <svg viewBox="0 0 24 24" width="20" height="20" className="md:w-6 md:h-6" fill="#F4B400"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                </div>
                <div>
                  <h3 className="font-black text-[#111] text-base md:text-lg mb-1 md:mb-2">Google Analytics 4</h3>
                  <p className="text-xs md:text-sm text-gray-500 leading-relaxed mb-3">Data is processed by Google LLC (US). Covered by Google's standard contractual clauses for GDPR compliance.</p>
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-brand text-xs md:text-sm font-bold hover:underline">
                    Google Privacy Policy
                    <svg width="12" height="12" className="md:w-3.5 md:h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                  </a>
                </div>
              </div>
            </PolicySection>

            <PolicySection id="your-rights" icon="⚖️" title="8. Your Rights (GDPR / CCPA)">
              <p className="mb-4 md:mb-6">You have the following rights regarding your data:</p>
              <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                {[
                  ['Access', 'Request a copy of data we hold about you'],
                  ['Deletion', 'Request deletion of your analytics data'],
                  ['Opt-out', 'Disable analytics at any time'],
                  ['Portability', 'Request your data in a portable format'],
                ].map(([right, desc]) => (
                  <div key={right} className="bg-gray-50 border border-gray-100 p-4 md:p-5 rounded-xl md:rounded-2xl">
                    <h4 className="font-black text-[#111] uppercase tracking-wider text-[10px] md:text-xs mb-1.5 md:mb-2">{right}</h4>
                    <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 md:mt-8 text-xs md:text-sm text-gray-500">
                To exercise any of these rights, email us at{' '}
                <a href={`mailto:${EMAIL}`} className="text-brand font-bold hover:underline">{EMAIL}</a>.
                We will respond within 30 days.
              </p>
            </PolicySection>

            <PolicySection id="policy-changes" icon="✏️" title="9. Changes to This Policy">
              <p>
                We may update this Privacy Policy to reflect changes in our practices or legal requirements.
                When we make significant changes, we'll update the <strong className="text-[#111]">Effective Date</strong> at the top of this page.
                Continued use of our website after changes constitutes acceptance of the updated policy.
              </p>
            </PolicySection>

            <PolicySection id="contact" icon="📬" title="10. Contact Us">
              <p className="mb-4 md:mb-6">
                For any privacy-related questions, consent requests, or data deletion requests:
              </p>
              <div className="bg-[#111] text-white p-6 md:p-8 rounded-[20px] md:rounded-[24px] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-brand/20 via-transparent to-transparent opacity-50 pointer-events-none group-hover:scale-110 transition-transform duration-1000"></div>
                <div className="relative z-10 grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-1">Company</p>
                    <p className="text-sm md:text-lg font-medium">{COMPANY_NAME}</p>
                  </div>
                  <div>
                    <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-1">Website</p>
                    <a href={`https://${DOMAIN}`} className="text-sm md:text-lg font-medium hover:text-brand transition-colors break-all">{DOMAIN}</a>
                  </div>
                  <div>
                    <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-1">Email</p>
                    <a href={`mailto:${EMAIL}`} className="text-sm md:text-lg font-medium hover:text-brand transition-colors break-all">{EMAIL}</a>
                  </div>
                </div>
              </div>
            </PolicySection>

            {/* FAQ Section */}
            <section id="faq" className="privacy-box bg-white rounded-[24px] md:rounded-[32px] p-6 sm:p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 scroll-mt-32 w-full" aria-labelledby="faq-heading">
              <div className="flex items-center gap-3 md:gap-4 mb-2">
                <span className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl md:rounded-2xl bg-brand/10 text-brand text-xl md:text-2xl border border-brand/10" aria-hidden="true">❓</span>
                <h2 id="faq-heading" className="text-xl sm:text-2xl md:text-3xl font-black text-[#111] tracking-tight m-0">
                  FAQ
                </h2>
              </div>
              <p className="text-gray-500 text-xs sm:text-sm md:text-base font-medium mb-6 md:mb-8 ml-14 md:ml-16">Common questions about our privacy practices.</p>

              <div className="space-y-3 md:space-y-4">
                {FAQ_ITEMS.map((item, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl md:rounded-2xl border border-gray-100 overflow-hidden">
                    <button
                      onClick={() => {
                        const isOpening = openFaq !== i;
                        setOpenFaq(isOpening ? i : null);
                        if (isOpening) {
                          trackEvent('faq_expand', { question: item.q });
                        }
                      }}
                      className="w-full text-left p-4 md:p-5 flex items-center justify-between gap-3 md:gap-4 hover:bg-gray-100/50 transition-colors"
                      aria-expanded={openFaq === i}
                    >
                      <span className="font-bold text-[#111] text-xs sm:text-sm md:text-base leading-snug">{item.q}</span>
                      <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${openFaq === i ? 'bg-brand text-white' : 'bg-white border border-gray-200 text-gray-400'}`}>
                        <svg
                          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                          className={`md:w-4 md:h-4 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </button>
                    {openFaq === i && (
                      <div className="px-4 md:px-5 pb-5 md:pb-6 text-xs sm:text-sm md:text-base text-gray-600 font-medium leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>


      </main>
    </>
  )
}

function PolicySection({ id, icon, title, children }: { id?: string; icon: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} data-section={id} data-section-name={title} className="privacy-box bg-white rounded-[24px] md:rounded-[32px] p-6 sm:p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100 scroll-mt-32 w-full" aria-labelledby={id ? `${id}-heading` : undefined}>
      <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
        <span className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl md:rounded-2xl bg-gray-50 text-xl md:text-2xl border border-gray-100" aria-hidden="true">{icon}</span>
        <h2 id={id ? `${id}-heading` : undefined} className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-[#111] tracking-tight m-0">
          {title}
        </h2>
      </div>
      <div className="text-gray-600 leading-relaxed space-y-3 md:space-y-4 font-medium text-xs sm:text-sm md:text-base">
        {children}
      </div>
    </section>
  )
}
