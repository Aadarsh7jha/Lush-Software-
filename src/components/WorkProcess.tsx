import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: "1",
    title: "Strategy & UX Design",
    desc: "We lay the foundation with data-driven research and craft user-centric blueprints that align perfectly with your business goals.",
  },
  {
    num: "2",
    title: "Development & Engineering",
    desc: "Our technical team builds robust, scalable architectures, turning high-fidelity designs into lightning-fast digital products.",
  },
  {
    num: "3",
    title: "Launch & Growth",
    desc: "We deploy with precision and execute targeted marketing campaigns to maximize visibility, engagement, and enterprise ROI.",
  },
]

/* Hand-drawn dashed curved arrow with flowing animation */
function DashedArrow1() {
  return (
    <svg width="120" height="40" viewBox="0 0 120 40" fill="none" className="text-gray-300">
      <path className="animate-dash" d="M5 30 Q 60 -10 115 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 6" />
      <path d="M110 22 L115 30 L105 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function DashedArrow2() {
  return (
    <svg width="120" height="40" viewBox="0 0 120 40" fill="none" className="text-gray-300">
      <path className="animate-dash" d="M5 10 Q 60 50 115 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 6" />
      <path d="M110 18 L115 10 L105 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function WorkProcess() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Use a timeline for better sequencing
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%"
        }
      })

      // 1. Animate header
      tl.fromTo(".section-header",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )

      // 2. Animate steps staggering in
      tl.fromTo(".proc-step",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.2, duration: 0.8, ease: "back.out(1.5)" },
        "-=0.4"
      )

      // 3. Pop the arrows in after steps
      tl.fromTo(".proc-arrow",
        { opacity: 0, scale: 0.5, x: -20 },
        { opacity: 1, scale: 1, x: 0, stagger: 0.2, duration: 0.6, ease: "back.out(1.5)" },
        "-=0.5"
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-24 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto overflow-hidden">
      <style>{`
        @keyframes dash-flow {
          to { stroke-dashoffset: -12; }
        }
        section:hover .animate-dash {
          animation: dash-flow 1s linear infinite;
        }
      `}</style>

      <div className="section-header text-center mb-20">
        <h2 className="text-3xl md:text-[40px] font-extrabold tracking-tight text-[#111]">
          Our <span className="text-brand relative inline-block">
            Work Process
            {/* Standard SVG Underline */}
            <svg className="absolute bottom-[-3px] left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
              <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
              <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
            </svg>
          </span>
        </h2>
        <p className="text-center text-gray-500 text-[16px] max-w-[500px] mx-auto mt-6 leading-relaxed">
          Our battle-tested methodology ensures every project moves seamlessly from concept to a high-converting reality.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-0 relative max-w-5xl mx-auto">
        {steps.map((s, i) => (
          <div key={s.title} className="proc-step relative flex-1 flex flex-col items-center text-center px-4 w-full group cursor-pointer">

            {/* Step Content Wrapper (Lifts on hover) */}
            <div className="flex flex-col items-center transform transition-transform duration-500 group-hover:-translate-y-3">

              {/* Number circle: white with red number, wrapped in dashed red outer circle */}
              <div className="w-[120px] h-[120px] rounded-full flex items-center justify-center mb-8 relative z-10 bg-white">
                {/* Rotating dashed border */}
                <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-gray-300 animate-[spin_10s_linear_infinite] group-hover:border-brand transition-colors duration-500"></div>

                {/* Inner Brand Circle */}
                <div className="w-[84px] h-[84px] rounded-full bg-brand flex items-center justify-center shadow-[0_8px_30px_rgba(232,75,58,0.25)] group-hover:shadow-[0_12px_40px_rgba(232,75,58,0.4)] group-hover:scale-110 transition-all duration-300 ease-out z-10">
                  <span className="text-white text-3xl font-black tracking-tighter">{s.num}</span>
                </div>
              </div>

              <h3 className="font-extrabold text-[22px] mb-3 text-[#111] group-hover:text-brand transition-colors duration-300">{s.title}</h3>
              <p className="text-[15px] text-gray-500 leading-[1.6] max-w-[240px] mx-auto">{s.desc}</p>
            </div>

            {/* Arrow connecting steps */}
            {i === 0 && (
              <div className="proc-arrow absolute right-[-60px] top-[40px] hidden md:block z-0 pointer-events-none">
                <DashedArrow1 />
              </div>
            )}
            {i === 1 && (
              <div className="proc-arrow absolute right-[-60px] top-[40px] hidden md:block z-0 pointer-events-none">
                <DashedArrow2 />
              </div>
            )}

          </div>
        ))}
      </div>
    </section>
  )
}