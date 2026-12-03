import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

export function ServicesCTA() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 82%' } })

      tl.fromTo('.scta-badge',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
      )
        .fromTo('.scta-title',
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: 'expo.out' },
          '-=0.4'
        )
        .fromTo('.scta-underline path',
          { strokeDasharray: 300, strokeDashoffset: 300 },
          { strokeDashoffset: 0, duration: 1.2, ease: 'power3.out' },
          '-=0.7'
        )
        .fromTo('.scta-sub',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.8'
        )
        .fromTo('.scta-btn',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: 'back.out(1.2)' },
          '-=0.6'
        )

      // Ambient shape float
      gsap.to('.scta-shape', {
        y: -20,
        rotation: 8,
        duration: 3.5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        stagger: { each: 0.5, from: 'random' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-10 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto pb-20">
      <div className="relative bg-cream rounded-[32px] md:rounded-[48px] px-8 md:px-16 py-20 md:py-28 text-center overflow-hidden border border-gray-200/80">

        {/* Hand-drawn decorative SVG — top left star */}
        <div className="scta-shape absolute top-8 left-8 text-brand/20 pointer-events-none">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
            <path d="M12 2L13.82 8.27L20.37 8.27L15.1 12.08L16.93 18.35L12 14.54L7.07 18.35L8.9 12.08L3.63 8.27L10.18 8.27Z" />
          </svg>
        </div>

        {/* Dashed ring — top right */}
        <div className="scta-shape absolute -top-12 -right-12 text-gray-300 pointer-events-none">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 10" />
            <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 7" />
          </svg>
        </div>

        {/* Bottom left dot grid */}
        <div className="scta-shape absolute bottom-6 left-10 text-brand/20 pointer-events-none">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <defs>
              <pattern id="sdotGrid" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="80" height="80" fill="url(#sdotGrid)" />
          </svg>
        </div>

        {/* Badge */}
        <div className="scta-badge inline-flex items-center gap-2 py-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#111] uppercase">Start Your Project</span>
        </div>

        {/* Title */}
        <h2 className="scta-title text-5xl md:text-6xl lg:text-[5.5rem] font-black tracking-tighter text-[#111] uppercase leading-[0.9] mb-4">
          Ready to{' '}
          <span className="text-brand relative inline-block">
            Build?
            <svg
              className="scta-underline absolute bottom-[-3px] left-0 w-full h-[8px] md:h-[12px] text-brand"
              viewBox="0 0 300 20" preserveAspectRatio="none"
            >
              <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
              <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
            </svg>
          </span>
        </h2>

        <p className="scta-sub text-gray-500 font-medium text-lg md:text-xl max-w-xl mx-auto leading-relaxed mt-6 mb-12">
          Let's turn your idea into a world-class digital product. Tell us about your project and we'll get back to you within 24 hours.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link to="/contact" className="scta-btn bg-[#111] text-white font-extrabold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-brand hover:shadow-brand transition-all duration-300 flex items-center gap-3 group shadow-xl">
            Start a Project
            <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white group-hover:text-brand transition-all duration-300 group-hover:rotate-45">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </Link>
          <Link to="/about" className="scta-btn font-bold text-sm tracking-wide text-[#111] px-8 py-5 rounded-full border border-gray-300 hover:border-[#111] hover:shadow-sm transition-all duration-300">
            Learn About Us
          </Link>
        </div>
      </div>
    </section>
  )
}
