import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function Inspirations() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".insp-card",
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 78%" }
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-20 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto bg-[#F6F4EF]">
      {/* Heading */}
      <h2 className="text-center text-[28px] md:text-[34px] font-extrabold tracking-tight mb-14 text-[#111] leading-snug">
        Digital Ecosystems We've Engineered For Our<br />
        <span className="text-brand relative inline-block">
          Global Enterprise Partners
          {/* Standard SVG Underline */}
          <svg className="absolute bottom-0 left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
            <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
          </svg>
        </span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Website Inspiration */}
        <div className="insp-card bg-white rounded-3xl p-10 border border-gray-100/50 shadow-sm hover:shadow-2xl transition-shadow duration-500 text-center">
          <h3 className="font-extrabold text-[22px] mb-3 text-[#111]">Website Inspiration</h3>
          <p className="text-[14px] text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed">
            High-performance web applications designed to streamline operations, engage users, and drive unprecedented digital growth.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=350&auto=format&fit=crop"
                alt="Web mockup 1"
                width={350}
                height={262}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=350&auto=format&fit=crop"
                alt="Web mockup 2"
                width={350}
                height={262}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=350&auto=format&fit=crop"
                alt="Web mockup 3"
                width={350}
                height={262}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=350&auto=format&fit=crop"
                alt="Web mockup 4"
                width={350}
                height={262}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* Mobile Apps Inspiration */}
        <div className="insp-card bg-white rounded-3xl p-10 border border-gray-100/50 shadow-sm hover:shadow-2xl transition-shadow duration-500 text-center">
          <h3 className="font-extrabold text-[22px] mb-3 text-[#111]">Mobile Apps Inspiration</h3>
          <p className="text-[14px] text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed">
            Native and cross-platform mobile solutions that put powerful, intuitive enterprise capabilities directly into your users' hands.
          </p>
          <div className="grid grid-cols-3 gap-6 px-4">
            <div className="rounded-[24px] overflow-hidden aspect-[9/19] bg-gray-100 shadow-md">
              <img src="https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=200&auto=format&fit=crop" alt="App 1" width={200} height={422} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="rounded-[24px] overflow-hidden aspect-[9/19] bg-gray-100 shadow-md transform translate-y-4">
              <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=200&auto=format&fit=crop" alt="App 2" width={200} height={422} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="rounded-[24px] overflow-hidden aspect-[9/19] bg-gray-100 shadow-md">
              <img src="https://images.unsplash.com/photo-1605236453806-6ff36851218e?q=80&w=200&auto=format&fit=crop" alt="App 3" width={200} height={422} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
