import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function AboutHero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 })

      // 1. Premium Text Reveal (Sliding up from masked wrappers)
      tl.fromTo('.hero-text-line',
        { y: 120, opacity: 0, rotateX: -15 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15, ease: 'expo.out' }
      )

        // 2. SVG Path Drawing Animation
        .fromTo('.title-underline path',
          { strokeDasharray: 500, strokeDashoffset: 500 },
          { strokeDashoffset: 0, duration: 1.5, ease: 'power3.out', stagger: 0.2 },
          "-=0.6" // Overlap with the text reveal
        )

        // 3. Subtitle Stagger Reveal
        .fromTo('.hero-badge',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: 'power2.out' },
          "-=1.2"
        )

        // 4. Image Cluster Entrance with a satisfying "snap" into place
        .fromTo('.hero-img',
          { y: 120, opacity: 0, scale: 0.8, rotation: () => gsap.utils.random(-25, 25) },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotation: (_i, el) => el.getAttribute('data-rot') || 0,
            duration: 1.4,
            stagger: 0.08,
            ease: 'back.out(1.2)',
            clearProps: 'transform' // Clear transforms so the hover/floating effect doesn't glitch
          },
          "-=1"
        )

      // 5. Organic Continuous Floating Effect
      gsap.to('.hero-img', {
        y: "-=12",
        rotation: "+=1.5",
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: {
          each: 0.2,
          from: "random" // Randomizing the start makes it feel much more organic
        }
      })

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative pt-32 pb-16 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto perspective-[1000px] overflow-hidden">

      {/* Background Depth Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      <div className="flex flex-col items-center text-center mb-10 relative z-10">

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tighter leading-[0.9] uppercase mb-8 flex flex-wrap justify-center gap-x-6 overflow-hidden py-4">
          <div className="hero-text-line text-[#111]">ABOUT</div>
          <div className="hero-text-line relative text-brand inline-block">
            US
            {/* The Custom Hand-drawn Underline */}
            <svg className="title-underline absolute bottom-[-5px] left-0 w-[110%] h-[12px] md:h-[18px] text-brand -translate-x-[5%]" viewBox="0 0 300 20" preserveAspectRatio="none">
              <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
              <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
            </svg>
          </div>
        </h1>

        {/* Subtitle / Badges */}
        <div className="flex flex-wrap justify-center items-center gap-4 text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-gray-500">
          <span className="hero-badge py-2 px-4 rounded-full bg-gray-100/80 border border-gray-200">CREATIVE STUDIO</span>
          <span className="hero-badge w-1.5 h-1.5 rounded-full bg-brand"></span>
          <span className="hero-badge py-2 px-4 rounded-full bg-gray-100/80 border border-gray-200">EST. 2024</span>
          <span className="hero-badge w-1.5 h-1.5 rounded-full bg-brand"></span>
          <span className="hero-badge py-2 px-4 rounded-full bg-gray-100/80 border border-gray-200">BASED IN USA</span>
          <span className="hero-badge w-1.5 h-1.5 rounded-full bg-brand"></span>
          <span className="hero-badge py-2 px-4 rounded-full bg-gray-100/80 border border-gray-200">GLOBAL REACH</span>
        </div>
      </div>

      {/* Image Gallery Cluster */}
      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 lg:gap-8 overflow-visible py-10 w-full min-h-[400px] relative z-20">

        {/* Block 1: "TEAM WORK" */}
        <div data-rot="-6" className="hero-img w-[130px] h-[130px] md:w-[160px] md:h-[160px] flex items-center justify-center bg-brand text-white rounded-full shadow-[0_8px_30px_rgba(232,75,58,0.3)] shrink-0 cursor-pointer hover:bg-[#111] hover:text-white transition-colors duration-500 z-10 group">
          <p className="font-extrabold text-2xl md:text-3xl tracking-tighter leading-tight text-center group-hover:scale-110 transition-transform duration-300">
            TEAM<br />WORK
          </p>
        </div>

        {/* Block 2 */}
        <img
          data-rot="0"
          className="hero-img w-[140px] h-[180px] md:w-[180px] md:h-[260px] object-cover rounded-t-lg rounded-b-[40px] shrink-0 translate-y-8 shadow-lg hover:shadow-2xl cursor-pointer transition-shadow duration-500 relative"
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
          alt="Team meeting"
        />

        {/* Block 3 */}
        <img
          data-rot="4"
          className="hero-img w-[120px] h-[160px] md:w-[150px] md:h-[220px] object-cover rounded-3xl shrink-0 -translate-y-12 shadow-xl hover:shadow-2xl cursor-pointer transition-shadow duration-500 z-10"
          src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80"
          alt="Office space"
        />

        {/* Block 4 */}
        <img
          data-rot="0"
          className="hero-img w-[160px] h-[220px] md:w-[220px] md:h-[320px] object-cover rounded-[50px] shrink-0 shadow-2xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] cursor-pointer transition-shadow duration-500 z-30"
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80"
          alt="Collaboration"
        />

        {/* Block 5 */}
        <img
          data-rot="-3"
          className="hero-img w-[150px] h-[100px] md:w-[200px] md:h-[150px] object-cover rounded-2xl shrink-0 translate-y-16 shadow-md hover:shadow-xl cursor-pointer transition-shadow duration-500 z-10"
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80"
          alt="Discussion"
        />

        {/* Block 6 */}
        <img
          data-rot="5"
          className="hero-img w-[130px] h-[170px] md:w-[180px] md:h-[240px] object-cover rounded-tr-[40px] rounded-bl-[40px] shrink-0 -translate-y-6 shadow-xl hover:shadow-2xl cursor-pointer transition-shadow duration-500 z-10"
          src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80"
          alt="Working"
        />
      </div>
    </section>
  )
}