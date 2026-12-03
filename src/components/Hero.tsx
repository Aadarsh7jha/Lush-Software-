import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { trackCTAClick, trackVideoPlay } from "../analytics"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const badgeRingRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 })

      // 1. "12 Years" Block Entrance
      tl.fromTo(".hero-year-block",
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "expo.out" }
      )

        // 2. Masked Text Reveal (Sliding up from hidden overflow)
        .fromTo(".hero-title-line",
          { y: 120, opacity: 0, rotateX: -15 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15, ease: "expo.out" },
          "-=0.7"
        )

        // 3. SVG Path Drawing Animation
        .fromTo(".hero-underline path",
          { strokeDasharray: 300, strokeDashoffset: 300 },
          { strokeDashoffset: 0, duration: 1.5, ease: "power3.out" },
          "-=0.8"
        )

        // 4. Description & Buttons Fade Up
        .fromTo(".hero-desc",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=1"
        )
        .fromTo(".hero-btns",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.8"
        )

        // 5. Image Wrapper Spring Entrance
        .fromTo(".hero-img-wrapper",
          { scale: 0.85, y: 60, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 1.4, ease: "back.out(1.4)", clearProps: "transform" },
          "-=1.2"
        )

        // 6. Circular Badge "Pop"
        .fromTo(".hero-badge-container",
          { scale: 0, rotation: -90, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: "back.out(1.5)" },
          "-=1"
        )

        // 7. Floating Decorative SVGs Entrance
        .fromTo(".floating-svg",
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 0.6, duration: 1, stagger: 0.2, ease: "back.out(1.5)" },
          "-=1"
        )

      // --- Continuous Ambient Animations ---

      // Spin the text ring
      gsap.to(badgeRingRef.current, {
        rotation: 360,
        duration: 14,
        repeat: -1,
        ease: "linear",
        transformOrigin: "50% 50%"
      })

      // Organic floating effect for the main image
      gsap.to(".hero-img-wrapper", {
        y: "-=16",
        duration: 3.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      })

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 pt-12 pb-20 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-0">

      {/* ── LEFT: Copy ── */}
      <div className="w-full lg:w-1/2 flex flex-col items-start pr-0 lg:pr-10 relative z-10">

        {/* 12 badge */}
        <div className="hero-year-block flex items-start gap-4 mb-8">
          <span className="text-brand font-extrabold text-[72px] leading-none shrink-0">5</span>
          <p className="text-[12px] font-bold uppercase tracking-widest leading-relaxed text-[#111] max-w-[240px] pt-2">
            YEARS DELIVERING ENTERPRISE DIGITAL SOLUTIONS
          </p>
        </div>

        {/* Headline with Masked Sliding Animation */}
        <h1 className="text-5xl md:text-6xl lg:text-[64px] xl:text-[76px] font-extrabold leading-[1.05] tracking-tight mb-8 text-[#111] flex flex-col">
          <div className="overflow-hidden pb-1">
            <div className="hero-title-line">Crafting digital</div>
          </div>
          <div className="overflow-hidden pb-4">
            <div className="hero-title-line relative inline-block">
              experiences that <span className="text-brand relative">
                scale.
                {/* Ink-Draw Underline SVG */}
                <svg className="hero-underline absolute bottom-0 md:bottom-1 left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
                  <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
                  <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
                </svg>
              </span>
            </div>
          </div>
        </h1>

        {/* Desc */}
        <p className="hero-desc text-gray-500 text-base leading-relaxed mb-10 max-w-[420px]">
          We build high-converting web architectures and data-driven marketing campaigns that elevate premium brands and accelerate enterprise growth.
        </p>

        {/* Buttons */}
        <div className="hero-btns flex flex-wrap items-center gap-6 mb-4">
          <Link to="/contact" className="bg-brand text-white font-bold text-[15px] px-9 py-4 rounded-full shadow-[0_8px_24px_rgba(7, 118, 252, 0.3)] hover:bg-[#111] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            onClick={() => trackCTAClick({ cta_label: "Let's Talk", cta_location: 'hero', destination: '/contact' })}
          >
            Let's Talk
          </Link>

          <Link to="/projects" className="group flex items-center gap-3 text-[15px] font-bold text-[#111] hover:text-brand transition-colors">
            <span className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center transition-all duration-300 group-hover:border-brand bg-white shadow-sm group-hover:rotate-45">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0776FC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
            Explore Projects <span className="text-gray-400 font-normal ml-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">↗</span>
          </Link>
        </div>
      </div>

      {/* ── RIGHT: Image block ── */}
      <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative">

        {/* Decorative Background Kinetic Star */}
        <div className="floating-svg absolute top-10 right-20 text-brand/10 -z-10 hidden md:block">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="animate-[spin_20s_linear_infinite]">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </div>

        {/* Rotating badge ring */}
        <div className="hero-badge-container absolute left-0 md:left-4 lg:-left-12 top-0 z-20 w-[140px] h-[140px] drop-shadow-xl md:block hidden">
          <div className="relative w-full h-full flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full border border-white">
            {/* Text ring */}
            <svg ref={badgeRingRef} viewBox="0 0 140 140" className="absolute inset-0 w-full h-full">
              <path id="badgeCircle" d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0" fill="none" />
              <text fontSize="10.5" fontWeight="700" letterSpacing="5" fill="#111111">
                <textPath href="#badgeCircle">
                  • Lush Software Development DIGITAL AGENCY • Lush Software Development
                </textPath>
              </text>
            </svg>
            {/* Center "DS" */}
            <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-cream text-white">
              <span className="font-extrabold text-2xl leading-none text-dark">E</span><span className="font-extrabold text-2xl leading-none text-brand">T</span>
            </div>
            {/* Outer rings */}
            <div className="absolute inset-2 rounded-full border border-gray-200" />
          </div>
        </div>

        {/* Portrait image */}
        <div className="hero-img-wrapper relative mt-1 lg:mt-0">

          <div className="relative md:w-[550px] md:h-[550px] ">
            <img
              src="/hero_img-new2.png"
              alt="Hariharan .S"
              width={550}
              height={550}
              className="w-full h-full object-cover object-top"
            />
          </div>

        </div>

        {/* Upgraded Decorative Dot Grid SVG */}
        <div className="floating-svg absolute right-[-20px] top-1/4 -z-10 text-brand opacity-60">
          <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dotGrid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="100" height="100" fill="url(#dotGrid)" />
          </svg>
        </div>

      </div>
    </section>
  )
}