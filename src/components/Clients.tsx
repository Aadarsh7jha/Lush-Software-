import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const clients = [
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

export function Clients() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".client-logo",
        { opacity: 0, scale: 0.8, y: 20 },
        {
          opacity: 1, scale: 1, y: 0, stagger: 0.1, duration: 0.6, ease: "back.out(1.4)",
          scrollTrigger: { trigger: ref.current, start: "top 80%" }
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-24 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-20 items-center">
        {/* Left side text */}
        <div className="w-full lg:w-[40%] text-center lg:text-left">
          <p className="text-brand text-xs font-extrabold uppercase tracking-[0.25em] mb-4">Our Clients</p>
          <h2 className="text-[32px] md:text-[44px] lg:text-[52px] font-extrabold tracking-tight mb-6 text-[#111] leading-[1.1]">
            Trusted by the best <span className="text-brand relative inline-block">
              Brands
              {/* Standard SVG Underline */}
              <svg className="absolute bottom-0 left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
                <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
                <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
              </svg>
            </span> in the world.
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-md mx-auto lg:mx-0">
            From emerging startups to renowned global enterprises, we have a proven track record of delivering excellence. Let us help you grow too!
          </p>

          <button className=" mt-8 bg-brand text-white font-bold text-[15px] px-9 py-4 rounded-full shadow-[0_8px_24px_rgba(232,75,58,0.3)] hover:bg-brand/90 hover:shadow-[0_8px_32px_rgba(232,75,58,0.4)] transition-all duration-300">
            View Case Studies
          </button>
        </div>

        {/* Right side logo grid */}
        <div className="w-full lg:w-[60%]">
          {/* Subtle staggered grid of transparent glass cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {clients.map((c, idx) => (
              <div
                key={idx}
                className="client-logo bg-white rounded-3xl flex items-center justify-center p-5 aspect-[4/3] border md:border-2 border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 cursor-pointer group relative overflow-hidden"
              >
                {/* Subtle radial glow on hover */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,75,58,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <img
                  src={c.url}
                  alt={c.name}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = "/a4.png";
                  }}
                  className="w-[85%] h-[85%] object-contain opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 relative z-10"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
