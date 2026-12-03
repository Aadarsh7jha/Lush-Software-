import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { SEO } from '../components/SEO'

export function NotFound() {
  const containerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 })

      // 1. Giant 404 number entrance (slide and fade)
      tl.fromTo('.err-number',
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out' }
      )

        // 2. Title text reveal (masked slide-up)
        .fromTo('.err-title-line',
          { y: 100, opacity: 0, rotateX: -15 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15, ease: 'expo.out' },
          '-=0.8'
        )

        // 3. SVG underline draw
        .fromTo('.err-underline path',
          { strokeDasharray: 300, strokeDashoffset: 300 },
          { strokeDashoffset: 0, duration: 1.5, ease: 'power3.out' },
          '-=0.8'
        )

        // 4. Description + buttons
        .fromTo('.err-desc',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=1'
        )
        .fromTo('.err-btns',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.8'
        )

        // 5. Floating decorative elements
        .fromTo('.floating-svg',
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 0.6, duration: 1, stagger: 0.2, ease: "back.out(1.5)" },
          "-=1"
        )

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative min-h-screen bg-cream overflow-hidden flex flex-col items-center justify-center px-6 md:px-10 lg:px-16 pt-24 pb-20">
      <SEO
        title="404 — Page Not Found"
        description="The page you're looking for doesn't exist. Let's get you back on track."
        path="/404"
        noIndex={true}
      />

      {/* ── Decorative Background Elements (Matching Hero) ── */}
      <div className="floating-svg absolute top-20 right-20 text-brand/10 -z-10 hidden md:block">
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="animate-[spin_20s_linear_infinite]">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>

      <div className="floating-svg absolute left-10 bottom-1/4 -z-10 text-brand opacity-60 hidden md:block">
        <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dotGrid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100" height="100" fill="url(#dotGrid)" />
        </svg>
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 w-full max-w-3xl mx-auto text-center flex flex-col items-center">

        {/* Small "404" block matching Hero's "12" block style */}
        <div className="err-number flex items-start justify-center gap-4 mb-4">
          <span className="text-brand font-extrabold text-[100px] md:text-[160px] leading-none shrink-0 drop-shadow-sm">404</span>
        </div>

        {/* Headline with Masked Sliding Animation */}
        <h1 className="text-4xl md:text-5xl lg:text-[64px] font-extrabold leading-[1.1] tracking-tight mb-6 text-[#111]">
          <div className="overflow-hidden pb-1">
            <div className="err-title-line">Oops! You're in</div>
          </div>
          <div className="overflow-hidden pb-4">
            <div className="err-title-line relative inline-block">
              uncharted <span className="text-brand relative">
                territory.
                {/* Ink-Draw Underline SVG */}
                <svg className="err-underline absolute bottom-[-4px] left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
                  <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
                  <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
                </svg>
              </span>
            </div>
          </div>
        </h1>

        {/* Description */}
        <p className="err-desc text-gray-500 text-base md:text-lg leading-relaxed mb-10 max-w-[480px] mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        {/* Buttons (Matching Hero styles) */}
        <div className="err-btns flex flex-wrap justify-center items-center gap-6 mb-16">
          <Link
            to="/"
            className="bg-brand text-white font-bold text-[15px] px-9 py-4 rounded-full shadow-[0_8px_24px_rgba(232,75,58,0.3)] hover:bg-[#111] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            Back to Home
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-3 text-[15px] font-bold text-[#111] hover:text-brand transition-colors"
          >
            <span className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center transition-all duration-300 group-hover:border-brand bg-white shadow-sm group-hover:scale-110">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:-translate-x-0.5 transition-transform">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </span>
            Go Back
          </button>
        </div>

      </div>
    </section>
  )
}

