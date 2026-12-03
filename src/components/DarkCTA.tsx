import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function DarkCTA() {
  const ref = useRef<HTMLElement>(null)
  const bgRef = useRef<SVGSVGElement>(null)
  const shape1Ref = useRef<HTMLDivElement>(null)
  const shape2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%"
        }
      })

      // 1. Badge fade & slide
      tl.fromTo(".cta-badge",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      )

        // 2. Premium Masked Text Reveal
        .fromTo(".cta-text-line",
          { y: 100, opacity: 0, rotateX: -20 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15, ease: "expo.out" },
          "-=0.4"
        )

        // 3. SVG Ink-Draw Underline
        .fromTo(".cta-underline path",
          { strokeDasharray: 300, strokeDashoffset: 300 },
          { strokeDashoffset: 0, duration: 1.5, ease: "power3.out" },
          "-=0.6"
        )

        // 4. Buttons staggered entrance
        .fromTo(".cta-btn",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.2)" },
          "-=0.8"
        )

        // 5. 3D Shapes Entrance Pop
        .fromTo([shape1Ref.current, shape2Ref.current],
          { scale: 0.4, opacity: 0, rotation: -45 },
          { scale: 1, opacity: 1, rotation: 0, duration: 1.8, stagger: 0.2, ease: "elastic.out(1, 0.5)" },
          "-=1.5"
        )

      // --- Continuous Ambient Animations ---

      // Slow drifting background contour lines
      gsap.to(bgRef.current, {
        x: -50,
        y: -50,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      })

      // Pulsing radial background glow
      gsap.to(".ambient-glow", {
        scale: 1.2,
        opacity: 0.3,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      })

      // Shape 1 (Top Right) Organic Float & Spin
      gsap.to(shape1Ref.current, {
        y: -30,
        x: 15,
        rotation: 15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      })

      // Shape 2 (Bottom Left) Organic Float & Spin
      gsap.to(shape2Ref.current, {
        y: 30,
        x: -15,
        rotation: -15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5
      })

      // Depth Parallax on Scroll for 3D Shapes
      gsap.to(shape1Ref.current, {
        yPercent: -40,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      })
      gsap.to(shape2Ref.current, {
        yPercent: -60,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      })

    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      className="relative mx-4 md:mx-8 lg:mx-16 my-16 rounded-[2.5rem] bg-[#0a0a0a] overflow-hidden py-24 md:py-32 border border-white/5 shadow-2xl perspective-[1000px]"
    >
      {/* 1. Topographic / Contour Line SVG Background */}
      <svg
        ref={bgRef}
        className="absolute -inset-[100%] w-[300%] h-[300%] opacity-20 pointer-events-none -z-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="blur"><feGaussianBlur stdDeviation="2" /></filter>
        <path d="M-200,200 Q400,400 800,100 T1800,300" stroke="#ffffff" strokeWidth="1" fill="none" opacity="0.3" />
        <path d="M-200,300 Q400,500 800,200 T1800,400" stroke="#ffffff" strokeWidth="1.5" fill="none" opacity="0.2" />
        <path d="M-200,400 Q400,600 800,300 T1800,500" stroke="#E84B3A" strokeWidth="2" fill="none" opacity="0.15" filter="url(#blur)" />
        <path d="M-200,500 Q400,700 800,400 T1800,600" stroke="#ffffff" strokeWidth="0.5" fill="none" opacity="0.4" />
      </svg>

      {/* 2. Radial Ambient Glow */}
      <div className="ambient-glow absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,75,58,0.2),transparent_60%)] -z-10" />

      {/* 3. Top Right: 3D "Claymorphism" Knot Shape */}
      <div
        ref={shape1Ref}
        className="absolute -top-10 -right-10 md:top-10 md:right-16 w-48 h-48 md:w-64 md:h-64 pointer-events-none z-20 drop-shadow-[0_20px_40px_rgba(232,75,58,0.3)]"
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="knot1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD194" />
              <stop offset="50%" stopColor="#E84B3A" />
              <stop offset="100%" stopColor="#4A0500" />
            </linearGradient>
            <linearGradient id="knot2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF9A9E" />
              <stop offset="50%" stopColor="#E84B3A" />
              <stop offset="100%" stopColor="#2E0404" />
            </linearGradient>
            <filter id="glowBlur1">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          {/* Base geometries simulating 3D tubes */}
          <path d="M50 100 C 50 20, 150 20, 150 100 C 150 180, 50 180, 50 100 Z" stroke="url(#knot1)" strokeWidth="35" strokeLinecap="round" />
          <path d="M100 50 C 180 50, 180 150, 100 150 C 20 150, 20 50, 100 50 Z" stroke="url(#knot2)" strokeWidth="35" strokeLinecap="round" />
          {/* 3D Specular Highlights */}
          <path d="M70 60 C 100 30, 140 40, 140 80" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.4" filter="url(#glowBlur1)" />
          <path d="M60 110 C 50 130, 80 160, 110 160" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.2" filter="url(#glowBlur1)" />
        </svg>
      </div>

      {/* 4. Bottom Left: 3D "Claymorphism" Torus/Donut */}
      <div
        ref={shape2Ref}
        className="absolute -bottom-16 -left-16 md:bottom-10 md:left-10 w-56 h-56 md:w-72 md:h-72 pointer-events-none z-20 drop-shadow-[0_20px_50px_rgba(232,75,58,0.25)] blur-[1px]"
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <radialGradient id="torusBase" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFA69E" />
              <stop offset="35%" stopColor="#E84B3A" />
              <stop offset="100%" stopColor="#3E0000" />
            </radialGradient>
            <filter id="glowBlur2">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          {/* Main 3D Donut Body */}
          <circle cx="100" cy="100" r="55" stroke="url(#torusBase)" strokeWidth="45" />
          {/* Specular Highlight for plastic/clay sheen */}
          <path d="M60 65 A 50 50 0 0 1 125 50" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" opacity="0.5" filter="url(#glowBlur2)" />
          {/* Ambient occlusion shadow inside ring */}
          <circle cx="100" cy="100" r="32" stroke="#2E0404" strokeWidth="8" opacity="0.4" filter="url(#glowBlur2)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-16 flex flex-col items-center">

        {/* Caption Badge */}
        <div className="cta-badge inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
          <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
          <span className="text-[11px] font-bold text-gray-300 uppercase tracking-[0.25em]">
            Take the leap
          </span>
        </div>

        {/* Masked Headline */}
        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold text-white leading-[1.05] tracking-tighter mb-12 flex flex-col items-center">
          <div className="overflow-hidden pb-2">
            <div className="cta-text-line">Let's start building</div>
          </div>
          <div className="overflow-hidden pb-4">
            <div className="cta-text-line text-gray-400">
              your business, <span className="text-white relative inline-block">
                today.
                {/* Hand-drawn Animated SVG Underline */}
                <svg className="cta-underline absolute -bottom-2 md:-bottom-4 left-0 w-full h-[12px] md:h-[18px] text-brand" viewBox="0 0 200 20" preserveAspectRatio="none">
                  <path d="M2 15 C 50 4, 150 -4, 198 12" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                  <path d="M15 18 C 80 8, 180 8, 190 16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
                </svg>
              </span>
            </div>
          </div>
        </h2>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-5">
          <Link to="/contact" className="cta-btn group relative bg-brand text-white font-bold text-sm tracking-wide px-10 py-4 rounded-full overflow-hidden shadow-[0_8px_32px_rgba(232,75,58,0.3)] hover:shadow-[0_12px_40px_rgba(232,75,58,0.5)] transition-all duration-500 hover:-translate-y-1 flex items-center gap-3">
            <span className="relative z-10">Get started for free</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 transform group-hover:translate-x-1 transition-transform">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
            {/* Glossy Glare Sweep */}
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:animate-[shine_1s_ease-in-out]"></div>
          </Link>

          <Link to="/contact" className="cta-btn text-white font-bold text-sm tracking-wide px-10 py-4 rounded-full border border-white/20 hover:bg-white hover:text-[#111] hover:border-white transition-all duration-300 shadow-sm backdrop-blur-sm text-center flex items-center justify-center">
            Contact sales
          </Link>
        </div>

      </div>
    </section>
  )
}