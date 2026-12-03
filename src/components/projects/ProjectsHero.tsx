import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function ProjectsHero() {
  const ref = useRef<HTMLElement>(null)

  // Refs for individual animated SVG elements
  const outerRingRef = useRef<SVGGElement>(null)
  const midRingRef = useRef<SVGGElement>(null)
  const innerRingRef = useRef<SVGCircleElement>(null)
  const orbitDot1Ref = useRef<SVGCircleElement>(null)
  const orbitDot2Ref = useRef<SVGCircleElement>(null)
  const arcRef = useRef<SVGPathElement>(null)

  // Left side geometry refs
  const spiralGroupRef = useRef<SVGGElement>(null)
  const scanLineRef = useRef<SVGLineElement>(null)
  const blipRef = useRef<SVGCircleElement>(null)
  const blipRingRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Text reveal timeline ──────────────────────────────────────────
      const tl = gsap.timeline({ delay: 0.1 })
      tl.fromTo('.ph-badge',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
        .fromTo('.ph-title-line',
          { y: 110, opacity: 0, rotateX: -15 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out' },
          '-=0.5'
        )
        .fromTo('.ph-underline path',
          { strokeDasharray: 400, strokeDashoffset: 400 },
          { strokeDashoffset: 0, duration: 1.5, ease: 'power3.out', stagger: 0.2 },
          '-=0.8'
        )
        .fromTo('.ph-desc',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.9'
        )

      // ── SVG entrance ─────────────────────────────────────────────────
      gsap.fromTo(
        [outerRingRef.current, midRingRef.current, innerRingRef.current, spiralGroupRef.current],
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, stagger: 0.15, duration: 1.8, ease: 'expo.out', delay: 0.4 }
      )

      // ── Outer ring: slow clockwise + morph-like strokeDashoffset ─────
      gsap.to(outerRingRef.current, {
        rotation: 360,
        duration: 70,
        repeat: -1,
        ease: 'none',
        transformOrigin: '200px 200px',
      })
      gsap.fromTo(outerRingRef.current?.querySelector('circle') ?? null,
        { strokeDashoffset: 0 },
        { strokeDashoffset: -600, duration: 12, repeat: -1, ease: 'none' }
      )

      // ── Mid ring: reverse, faster ─────────────────────────────────────
      gsap.to(midRingRef.current, {
        rotation: -360,
        duration: 40,
        repeat: -1,
        ease: 'none',
        transformOrigin: '200px 200px',
      })

      // ── Inner ring: breathe ───────────────────────────────────────────
      gsap.to(innerRingRef.current, {
        attr: { r: 78 },
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // ── Orbiting dot 1 on outer ring ─────────────────────────────────
      gsap.to(orbitDot1Ref.current, {
        motionPath: {
          path: `M 200,200 m -175,0 a 175,175 0 1,1 350,0 a 175,175 0 1,1 -350,0`,
          align: 'self',
          autoRotate: false,
        },
        duration: 22,
        repeat: -1,
        ease: 'none',
      } as GSAPTweenVars)

      // ── Orbiting dot 2 on mid ring (delayed start) ───────────────────
      gsap.to(orbitDot2Ref.current, {
        motionPath: {
          path: `M 200,200 m 0,-130 a 130,130 0 1,0 0,260 a 130,130 0 1,0 0,-260`,
          align: 'self',
          autoRotate: false,
        },
        duration: 15,
        repeat: -1,
        ease: 'none',
      } as GSAPTweenVars)

      // ── Rotating arc segment ──────────────────────────────────────────
      gsap.to(arcRef.current, {
        rotation: 360,
        duration: 10,
        repeat: -1,
        ease: 'none',
        transformOrigin: '200px 200px',
      })

      // ── Left spiral group: gentle perpetual rotation ──────────────────
      gsap.to(spiralGroupRef.current, {
        rotation: 360,
        duration: 90,
        repeat: -1,
        ease: 'none',
        transformOrigin: '100px 100px',
      })
      // Breath scale
      gsap.to(spiralGroupRef.current, {
        scale: 1.08,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '100px 100px',
      })

      // ── Radar scan line sweep ─────────────────────────────────────────
      gsap.fromTo(scanLineRef.current,
        { attr: { x1: 100, y1: 20, x2: 100, y2: 20 } },
        {
          attr: { x1: 185, y1: 100, x2: 100, y2: 100 },
          duration: 3,
          repeat: -1,
          ease: 'power1.inOut',
          yoyo: true,
        }
      )

      // ── Blip ping at center ───────────────────────────────────────────
      gsap.to(blipRef.current, {
        attr: { r: 3.5 },
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(blipRingRef.current, {
        attr: { r: 28 },
        opacity: 0,
        duration: 2.5,
        repeat: -1,
        ease: 'power1.out',
      })

      // ── Scroll parallax ───────────────────────────────────────────────
      gsap.to('.ph-float', {
        y: -90,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
      gsap.to('.ph-float-slow', {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 2,
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative pt-32 pb-10 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto overflow-hidden">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025] -z-10"
        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      {/* ── KINETIC ORRERY — top right ────────────────────────────────── */}
      <div className="ph-float absolute -top-20 -right-20 text-gray-300 pointer-events-none -z-10 opacity-90">
        <svg width="500" height="500" viewBox="0 0 400 400" fill="none" overflow="visible">
          <defs>
            <radialGradient id="orbitGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E84B3A" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#E84B3A" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Ambient glow disc */}
          <circle cx="200" cy="200" r="180" fill="url(#orbitGlow)" />

          {/* Outer orbit ring */}
          <g ref={outerRingRef}>
            <circle cx="200" cy="200" r="175" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 22" strokeLinecap="round" />
            {/* Cardinal tick marks */}
            <line x1="200" y1="14" x2="200" y2="44" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <line x1="200" y1="356" x2="200" y2="386" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <line x1="14" y1="200" x2="44" y2="200" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <line x1="356" y1="200" x2="386" y2="200" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Mid ring with diagonal accents */}
          <g ref={midRingRef}>
            <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="1" strokeDasharray="4 11" />
            <line x1="108" y1="108" x2="121" y2="121" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="292" y1="108" x2="279" y2="121" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="108" y1="292" x2="121" y2="279" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="292" y1="292" x2="279" y2="279" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Inner breathing ring */}
          <circle ref={innerRingRef} cx="200" cy="200" r="70" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 7" />

          {/* Rotating arc segment — like a compass needle track */}
          <path
            ref={arcRef}
            d="M 200,200 m 0,-90 a 90,90 0 0,1 63.6,26.4"
            stroke="#E84B3A"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />

          {/* Centre dot cluster */}
          <circle cx="200" cy="200" r="5" fill="currentColor" opacity="0.5" />
          <circle cx="200" cy="200" r="10" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.4" />

          {/* Orbiting dots */}
          <circle ref={orbitDot1Ref} cx="200" cy="25" r="6" fill="#E84B3A" opacity="0.9" />
          <circle ref={orbitDot2Ref} cx="200" cy="70" r="4.5" fill="currentColor" opacity="0.8" />
        </svg>
      </div>

      {/* ── RADAR TARGET — bottom left ─────────────────────────────────── */}
      <div className="ph-float-slow absolute bottom-4 -left-16 text-brand/18 pointer-events-none -z-10 opacity-90">
        <svg width="280" height="280" viewBox="0 0 200 200" fill="none">
          <defs>
            <linearGradient id="radarSweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E84B3A" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#E84B3A" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g ref={spiralGroupRef}>
            {/* Concentric target rings */}
            <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.8" strokeDasharray="5 9" />
            <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 7" />
            <circle cx="100" cy="100" r="44" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="22" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />

            {/* Cross hair axes */}
            <line x1="100" y1="4" x2="100" y2="196" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />
            <line x1="4" y1="100" x2="196" y2="100" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />

            {/* L-bracket corners */}
            <path d="M8 30 L8 8 L30 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M170 8 L192 8 L192 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 170 L8 192 L30 192" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M192 170 L192 192 L170 192" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Radar sweep line */}
          <line
            ref={scanLineRef}
            x1="100" y1="20" x2="185" y2="100"
            stroke="#E84B3A"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* Blip at center */}
          <circle ref={blipRef} cx="100" cy="100" r="2.5" fill="#E84B3A" opacity="0.8" />
          <circle ref={blipRingRef} cx="100" cy="100" r="6" stroke="#E84B3A" strokeWidth="1" fill="none" opacity="0.5" />
        </svg>
      </div>



      {/* Headline */}
      <h1 className="text-center text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tighter uppercase leading-[0.9] mb-6 flex flex-wrap justify-center gap-x-5 perspective-[800px]">
        <div className="overflow-hidden pb-2">
          <span className="ph-title-line block text-[#111]">Selected</span>
        </div>
        <div className="overflow-hidden pb-3">
          <span className="ph-title-line block text-brand relative inline-block">
            Projects.
            <svg
              className="ph-underline absolute -bottom-1 md:-bottom-3 left-0 w-full h-[9px] md:h-[14px] text-brand"
              viewBox="0 0 300 20" preserveAspectRatio="none"
            >
              <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
              <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
            </svg>
          </span>
        </div>
      </h1>

      {/* Description */}
      <p className="ph-desc text-center text-gray-500 font-medium text-base md:text-xl max-w-2xl mx-auto leading-relaxed">
        A curated showcase of our best work — brands we've built, products we've shipped, and experiences that have driven real results.
      </p>
    </section>
  )
}
