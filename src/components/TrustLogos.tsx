import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const partners = [
  { name: "a1", url: "/a1.webp" },
  { name: "a2", url: "/a2.png" },
  { name: "a3", url: "/a3.png" },
  { name: "a4", url: "/a4.png" },
  { name: "a5", url: "/a5.webp" },
  { name: "a6", url: "/a6.svg" },
  { name: "a7", url: "/a7.png" },
  { name: "a9", url: "/a9.png" },
  { name: "a10", url: "/a10.svg" },
]

export function TrustLogos() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".trust-logo-label",
        { x: -30, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 95%" }
        }
      )
      gsap.fromTo(".trust-marquee-container",
        { opacity: 0, y: 15 },
        {
          opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.1,
          scrollTrigger: { trigger: ref.current, start: "top 95%" }
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto pb-8 overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 pt-8 border-t border-gray-200/50">
        <span className="trust-logo-label text-[15px] font-semibold text-gray-500 whitespace-nowrap shrink-0 lg:py-2">
          Trusted by <span className="font-extrabold text-brand">24+</span> companies
        </span>

        {/* Marquee Wrapper with edge gradients */}
        <div className="trust-marquee-container w-full overflow-hidden relative py-2">
          {/* Edge gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-12 md:w-20 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 md:w-20 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />
          
          <div className="animate-marquee flex gap-12 md:gap-16">
            {/* First Set of Logos */}
            <div className="flex items-center gap-12 md:gap-16 shrink-0">
              {partners.map((p, index) => (
                <div key={`set1-${p.name}-${index}`} className="flex items-center justify-center h-8 md:h-9 w-24 md:w-28 shrink-0">
                  <img
                    src={p.url}
                    alt={p.name}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = "/a4.png";
                    }}
                    className="max-h-full max-w-full object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 ease-out transform hover:scale-105"
                  />
                </div>
              ))}
            </div>
            {/* Second Set of Logos for Infinite Loop */}
            <div className="flex items-center gap-12 md:gap-16 shrink-0">
              {partners.map((p, index) => (
                <div key={`set2-${p.name}-${index}`} className="flex items-center justify-center h-8 md:h-9 w-24 md:w-28 shrink-0">
                  <img
                    src={p.url}
                    alt={p.name}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = "/a4.png";
                    }}
                    className="max-h-full max-w-full object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 ease-out transform hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

