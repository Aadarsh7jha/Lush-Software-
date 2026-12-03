import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

export function AboutCTA() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Staggered Text Reveal
      const textElements = gsap.utils.toArray('.cta-anim')
      gsap.from(textElements, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'expo.out'
      })

      // 2. Image Gallery Reveal with a slight spring effect
      gsap.from('.cta-image', {
        scrollTrigger: {
          trigger: '.cta-image-container',
          start: 'top 85%',
        },
        y: 80,
        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        stagger: 0.1,
        ease: 'back.out(1.2)',
        clearProps: 'all'
      })

      // 3. Floating SVGs entrance
      gsap.from('.floating-svg', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        scale: 0,
        opacity: 0,
        rotation: 45,
        duration: 1.5,
        stagger: 0.2,
        ease: 'back.out(1.5)'
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const images = [
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=400&q=80"
  ]

  const archOffsets = [
    'translate-y-0',
    'translate-y-6 md:translate-y-10',
    'translate-y-12 md:translate-y-16',
    'translate-y-6 md:translate-y-10',
    'translate-y-0'
  ]

  return (
    <section ref={containerRef} className="relative pt-32 pb-24 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto text-center flex flex-col items-center overflow-hidden border-t border-gray-200/50">

      {/* --- DECORATIVE BACKGROUND SVGS --- */}

      {/* Top Left Rotating Star */}
      <div className="floating-svg absolute top-20 left-10 md:left-24 text-brand/20 pointer-events-none hidden md:block">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="animate-[spin_15s_linear_infinite]">
          <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93" />
        </svg>
      </div>

      {/* Top Right Kinetic Concentric Rings */}
      <div className="floating-svg absolute -top-20 -right-20 md:-right-10 text-gray-200 pointer-events-none -z-10 opacity-50">
        <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">

          {/* Outer Ring - Slow clockwise spin with wide dots */}
          <g className="animate-[spin_40s_linear_infinite]" style={{ transformOrigin: 'center' }}>
            <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 16" strokeLinecap="round" />
          </g>

          {/* Middle Ring - Medium counter-clockwise spin with complex dashes */}
          <g className="animate-[spin_30s_linear_infinite_reverse]" style={{ transformOrigin: 'center' }}>
            <circle cx="200" cy="200" r="140" stroke="currentColor" strokeWidth="2" strokeDasharray="20 12 4 12" strokeLinecap="round" />
          </g>

          {/* Inner Ring Set - Fast clockwise spin with solid track and tick marks */}
          <g className="animate-[spin_20s_linear_infinite]" style={{ transformOrigin: 'center' }}>
            <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" strokeLinecap="round" />
            <circle cx="200" cy="200" r="110" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
          </g>

        </svg>
      </div>


      {/* --- MAIN CONTENT --- */}
      <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">

        {/* Pre-header Badge */}
        <div className="cta-anim flex items-center justify-center gap-3 mb-8 px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
          <span className="text-xs font-bold tracking-[0.2em] text-gray-600 uppercase">START A PROJECT</span>
        </div>

        {/* Main Headline */}
        <div className="relative mb-8">
          <h2 className="cta-anim text-5xl md:text-6xl lg:text-8xl font-extrabold tracking-tighter leading-none text-[#111] uppercase relative z-10">
            READY TO TRANSFORM <br />
            <span className="text-gray-400 whitespace-nowrap font-light italic pr-4 relative inline-block">
              YOUR BUSINESS?
              {/* Highlight Scribble SVG */}
              <svg className="absolute -bottom-6 md:-bottom-11 left-0 w-full h-auto text-brand opacity-80 -z-10" viewBox="0 0 300 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 15C50 4 150 -5 298 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" style={{ strokeDasharray: 300, strokeDashoffset: 0 }} className="animate-[dash_3s_ease-out_forwards]" />
              </svg>
            </span>
          </h2>
        </div>

        {/* Subheadline */}
        <p className="cta-anim text-gray-500 font-medium tracking-widest uppercase mb-12 text-sm md:text-base">
          Let's make something incredible together
        </p>

        {/* Enhanced Button & Directional Arrow */}
        <div className="cta-anim relative">
          <Link to="/contact" className="bg-brand text-white font-bold text-lg px-10 py-4 rounded-full hover:bg-[#111] transition-all duration-500 shadow-[0_8px_30px_rgba(232,75,58,0.3)] hover:shadow-[0_8px_30px_rgba(17,17,17,0.3)] hover:-translate-y-1 flex items-center gap-4 group relative z-20">
            GET IN TOUCH
            <span className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-[#111] transition-all duration-300">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
                <line x1="5" y1="19" x2="19" y2="5"></line>
                <polyline points="10 5 19 5 19 14"></polyline>
              </svg>
            </span>
          </Link>

          {/* Hand-drawn Curved Arrow pointing to gallery */}
          <div className="absolute -bottom-24 -right-20 md:-right-32 text-gray-300 hidden md:block pointer-events-none z-10 transition-all duration-500 group-hover:-translate-y-2 group-hover:text-brand/60 group-hover:-rotate-6">
            <svg width="90" height="90" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform rotate-12">
              {/* Sweeping dashed body */}
              <path
                d="M15 15 C 45 5, 85 30, 75 85"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeDasharray="5 7"
              />
              {/* Curved, organic arrowhead */}
              <path
                d="M55 70 C 65 75, 75 85, 75 85 C 75 85, 85 70, 90 55"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Staggered Arch Gallery */}
      <div className="cta-image-container w-full mt-32 mb-16 px-4 relative z-10">
        <div className="flex justify-center flex-wrap md:flex-nowrap gap-4 md:gap-6 lg:gap-8">
          {images.map((src, idx) => (
            <div
              key={idx}
              className={`cta-image relative w-[140px] h-[180px] md:w-[200px] md:h-[260px] lg:w-[220px] lg:h-[300px] shrink-0 overflow-hidden rounded-[24px] md:rounded-[32px] shadow-lg group cursor-pointer ${archOffsets[idx]}`}
            >
              <img
                src={src}
                alt="Our Work Gallery"
                className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-brand/0 group-hover:bg-brand/20 transition-colors duration-500 mix-blend-overlay"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}