import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUpRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const team = [
  {
    name: "Arjun Mehta",
    role: "Founder & Lead Developer",
    badge: "AM",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Maya Kapoor",
    role: "Marketing & Growth Head",
    badge: "MK",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Kabir Shah",
    role: "Product Designer & Developer",
    badge: "KS",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
  },
]

export function CreativeTeams() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".team-card",
        { y: 80, opacity: 0, rotateX: -10 },
        {
          y: 0, opacity: 1, rotateX: 0, stagger: 0.15, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" }
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-20 md:py-24 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto overflow-hidden">
      {/* Header row */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-3 py-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse shadow-[0_0_10px_rgba(7,118,252,0.6)]"></span>
            <span className="text-xs md:text-sm font-extrabold tracking-[0.2em] text-[#111] uppercase">
                The Masterminds
            </span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-[#111] uppercase max-w-4xl leading-tight">
          Our <span className="text-brand relative inline-block">
            Creative
            <svg className="absolute bottom-[-5px] left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
              <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
              <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
            </svg>
          </span> Minds
        </h2>
        <p className="text-gray-500 font-medium text-lg mt-6 max-w-2xl">
          Meet the brilliant individuals who transform complex challenges into elegant, high-performance digital solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 xl:gap-8 relative z-10">
        {team.map((m, idx) => (
          <div key={m.name} className="team-card relative group perspective-1000">
            <div className="relative h-[390px] sm:h-[410px] lg:h-[430px] xl:h-[450px] bg-white rounded-[32px] p-4 flex flex-col overflow-hidden border border-[#e8edf4] shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(15,23,42,0.11)]">
                <div className="relative z-10 h-[270px] sm:h-[290px] lg:h-[300px] xl:h-[320px] rounded-[22px] overflow-hidden bg-[#eef2f6]">
                    <div className="absolute top-4 left-4 w-14 h-14 rounded-full flex items-center justify-center text-lg font-black text-white shadow-lg ring-4 ring-white/95 bg-[#171a2f]">
                        {m.badge}
                    </div>
                    <span className="absolute top-5 right-5 text-white/95 font-black text-lg drop-shadow-[0_1px_3px_rgba(0,0,0,0.25)]">0{idx + 1}</span>
                    <img
                        src={m.image}
                        alt={`${m.name}, ${m.role}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top grayscale-[8%] group-hover:grayscale-0 group-hover:scale-[1.035] transition-all duration-700"
                    />
                </div>

                <div className="relative z-10 flex-1 pt-5 px-2 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                        <h3 className="font-black text-xl lg:text-[22px] text-[#111] tracking-tight mb-2">{m.name}</h3>
                        <p className="text-brand font-bold text-[10px] lg:text-[11px] uppercase tracking-[0.08em] leading-relaxed">{m.role}</p>
                    </div>
                    <a href="/contact" aria-label={`Contact ${m.name}`} className="w-11 h-11 shrink-0 rounded-full bg-[#111] text-white flex items-center justify-center hover:bg-brand transition-colors">
                        <ArrowUpRight size={18} />
                    </a>
                </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
