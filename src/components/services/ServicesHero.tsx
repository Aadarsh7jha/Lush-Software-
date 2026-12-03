import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function ServicesHero() {
  const ref = useRef<HTMLElement>(null)

  // Individual refs for GSAP-controlled SVG elements
  const ring1Ref = useRef<SVGGElement>(null)
  const ring2Ref = useRef<SVGGElement>(null)
  const ring3Ref = useRef<SVGCircleElement>(null)
  const dot1Ref = useRef<SVGCircleElement>(null)
  const dot2Ref = useRef<SVGCircleElement>(null)
  const dot3Ref = useRef<SVGCircleElement>(null)
  const crossRef = useRef<SVGGElement>(null)
  const pulseRef = useRef<SVGCircleElement>(null)
  const scanRef = useRef<SVGLineElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Text entrance timeline ────────────────────────────────────────
      const tl = gsap.timeline({ delay: 0.1 })
      tl.fromTo('.sh-badge',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
        .fromTo('.sh-title-line',
          { y: 110, opacity: 0, rotateX: -15 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out' },
          '-=0.5'
        )
        .fromTo('.sh-underline path',
          { strokeDasharray: 400, strokeDashoffset: 400 },
          { strokeDashoffset: 0, duration: 1.5, ease: 'power3.out', stagger: 0.2 },
          '-=0.8'
        )
        .fromTo('.sh-desc',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=1'
        )
        .fromTo('.sh-stat',
          { y: 30, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.8, ease: 'back.out(1.4)' },
          '-=0.6'
        )

      // ── Decorative SVG entrance ───────────────────────────────────────
      gsap.fromTo([ring1Ref.current, ring2Ref.current, ring3Ref.current, crossRef.current],
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 2, stagger: 0.2, ease: 'expo.out', delay: 0.3 }
      )

      // ── Ring 1: Slow clockwise spin ───────────────────────────────────
      gsap.to(ring1Ref.current, {
        rotation: 360,
        duration: 60,
        repeat: -1,
        ease: 'none',
        transformOrigin: '200px 200px',
      })

      // ── Ring 2: Counter-clockwise, different speed ────────────────────
      gsap.to(ring2Ref.current, {
        rotation: -360,
        duration: 35,
        repeat: -1,
        ease: 'none',
        transformOrigin: '200px 200px',
      })

      // ── Ring 3: Breathing pulse (scale) ──────────────────────────────
      gsap.to(ring3Ref.current, {
        attr: { r: 72 },
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // ── Orbiting dot 1 along outer ring ──────────────────────────────
      gsap.to(dot1Ref.current, {
        motionPath: {
          path: `M 200,200 m -165,0 a 165,165 0 1,1 330,0 a 165,165 0 1,1 -330,0`,
          align: 'self',
          autoRotate: false,
        },
        duration: 20,
        repeat: -1,
        ease: 'none',
      } as GSAPTweenVars)

      // ── Orbiting dot 2 along middle ring (reverse) ───────────────────
      gsap.to(dot2Ref.current, {
        motionPath: {
          path: `M 200,200 m -120,0 a 120,120 0 1,0 240,0 a 120,120 0 1,0 -240,0`,
          align: 'self',
          autoRotate: false,
        },
        duration: 14,
        repeat: -1,
        ease: 'none',
      } as GSAPTweenVars)

      // ── Orbiting dot 3 on inner ring ──────────────────────────────────
      gsap.to(dot3Ref.current, {
        motionPath: {
          path: `M 200,200 m -65,0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0`,
          align: 'self',
          autoRotate: false,
        },
        duration: 8,
        repeat: -1,
        ease: 'none',
      } as GSAPTweenVars)

      // ── Crosshair: slow scale breath + subtle rotate ──────────────────
      gsap.to(crossRef.current, {
        scale: 1.06,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '100px 100px',
      })
      gsap.to(crossRef.current, {
        rotation: 45,
        duration: 40,
        repeat: -1,
        ease: 'none',
        transformOrigin: '100px 100px',
      })

      // ── Scanner line sweep through crosshair ─────────────────────────
      gsap.fromTo(scanRef.current,
        { attr: { y1: 20, y2: 20 } },
        {
          attr: { y1: 180, y2: 180 },
          duration: 2.5,
          repeat: -1,
          ease: 'power1.inOut',
          yoyo: true,
        }
      )

      // ── Pulse ring pop ────────────────────────────────────────────────
      gsap.to(pulseRef.current, {
        attr: { r: 30 },
        opacity: 0,
        duration: 2,
        repeat: -1,
        ease: 'power1.out',
        stagger: 0,
      })

      // ── Scroll parallax ───────────────────────────────────────────────
      gsap.to('.sh-float', {
        y: -90,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
      gsap.to('.sh-float-slow', {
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
    <section ref={ref} className="relative pt-32 pb-16 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto overflow-hidden">
      {/* Background dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025] -z-10"
        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      {/* ── MAIN KINETIC ORRERY — top right ───────────────────────────── */}
      <div className="sh-float absolute -top-16 -right-20 text-gray-300 pointer-events-none -z-10 opacity-80">
        <svg width="460" height="460" viewBox="0 0 400 400" fill="none" overflow="visible">
          {/* Outer dashed orbit ring */}
          <g ref={ring1Ref}>
            <circle cx="200" cy="200" r="165" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 18" strokeLinecap="round" />
            {/* Four axis tick marks */}
            <line x1="200" y1="20" x2="200" y2="46" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="200" y1="354" x2="200" y2="380" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="20" y1="200" x2="46" y2="200" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="354" y1="200" x2="380" y2="200" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Middle orbit ring — denser dash */}
          <g ref={ring2Ref}>
            <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="1" strokeDasharray="3 9" />
            {/* Diagonal accent marks */}
            <line x1="115" y1="115" x2="128" y2="128" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="285" y1="115" x2="272" y2="128" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="115" y1="285" x2="128" y2="272" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="285" y1="285" x2="272" y2="272" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Inner breathing circle */}
          <circle ref={ring3Ref} cx="200" cy="200" r="65" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 7" />

          {/* Centre dot + pulse ring */}
          <circle cx="200" cy="200" r="5" fill="currentColor" opacity="0.6" />
          <circle ref={pulseRef} cx="200" cy="200" r="5" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />

          {/* Orbiting dots — positioned at start of each ring */}
          <circle ref={dot1Ref} cx="200" cy="35" r="5" fill="#E84B3A" opacity="0.8" />
          <circle ref={dot2Ref} cx="200" cy="80" r="4" fill="currentColor" opacity="0.7" />
          <circle ref={dot3Ref} cx="200" cy="135" r="3" fill="#E84B3A" opacity="0.9" />
        </svg>
      </div>

      {/* ── RADAR / SCANNER CROSSHAIR — left middle ───────────────────── */}
      <div className="sh-float-slow absolute top-[38%] -left-20 text-brand/20 pointer-events-none -z-10">
        <svg width="260" height="260" viewBox="0 0 200 200" fill="none">
          {/* Outer + inner circles */}
          <g ref={crossRef}>
            <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 8" />
            <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />
            <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="0.5" />
            {/* Cross axes */}
            <line x1="100" y1="4" x2="100" y2="196" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" />
            <line x1="4" y1="100" x2="196" y2="100" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" />
            {/* Corner L-brackets */}
            <path d="M10 30 L10 10 L30 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M170 10 L190 10 L190 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 170 L10 190 L30 190" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M190 170 L190 190 L170 190" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Green scanner sweep line */}
          <line
            ref={scanRef}
            x1="10" y1="20" x2="190" y2="20"
            stroke="#E84B3A"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.5"
          />

          {/* Gradient fade below scan line simulating radar glow */}
          <defs>
            <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E84B3A" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#E84B3A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="10" y="20" width="180" height="60" fill="url(#scanGrad)" />
        </svg>
      </div>



      {/* Headline */}
      <h1 className="text-center text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tighter uppercase leading-[0.9] mb-6 flex flex-wrap justify-center gap-x-5 perspective-[800px]">
        <div className="overflow-hidden pb-2">
          <span className="sh-title-line block text-[#111]">What</span>
        </div>
        <div className="overflow-hidden pb-2">
          <span className="sh-title-line block text-[#111]">We</span>
        </div>
        <div className="overflow-hidden pb-3">
          <span className="sh-title-line block text-brand relative inline-block">
            Offer.
            <svg
              className="sh-underline absolute bottom-[-5px] left-0 w-full h-[8px] md:h-[12px] text-brand"
              viewBox="0 0 300 20" preserveAspectRatio="none"
            >
              <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
              <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
            </svg>
          </span>
        </div>
      </h1>

      {/* Description */}
      <p className="sh-desc text-center text-gray-500 font-medium text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-16">
        From bold brand identities to high-performance digital products — we craft end-to-end experiences that move the needle.
      </p>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
        {[
          { num: '150+', label: 'Projects Delivered' },
          { num: '12+', label: 'Years Experience' },
          { num: '98%', label: 'Client Satisfaction' },
          { num: '40+', label: 'Global Clients' },
        ].map((s) => (
          <div key={s.label} className="sh-stat bg-white rounded-2xl md:rounded-3xl px-6 py-5 text-center border border-gray-100 shadow-sm hover:-translate-y-1 transition-transform duration-300">
            <p className="text-3xl md:text-4xl font-black text-brand tracking-tighter">{s.num}</p>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
