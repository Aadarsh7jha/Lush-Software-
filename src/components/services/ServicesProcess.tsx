import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We start with deep-dive workshops and research to fully understand your goals, audience, and competitive landscape.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Strategy',
    desc: 'We map out a bespoke roadmap — timelines, deliverables, technology stack — so everyone is aligned from day one.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Design & Build',
    desc: 'Our designers and engineers work in tight loops — prototyping, iterating, and building pixel-perfect, performant products.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6M9 13h4" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Launch & Grow',
    desc: 'We handle deployment and provide ongoing optimisation, analytics, and support to ensure sustained business growth.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
      </svg>
    ),
  },
]

export function ServicesProcess() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 82%' } })

      tl.fromTo('.sp-header',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'expo.out' }
      )
      .fromTo('.sp-step',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: 'back.out(1.3)' },
        '-=0.6'
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-20 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto">
      {/* Dark bento wrapper */}
      <div className="bg-[#111] rounded-[32px] md:rounded-[48px] px-8 md:px-16 py-16 md:py-20 relative overflow-hidden">

        {/* Ambient top-right glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand/15 rounded-full blur-[120px] pointer-events-none" />

        {/* Header */}
        <div className="sp-header flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[2px] bg-brand block" />
              <span className="text-xs font-extrabold tracking-[0.25em] text-brand uppercase">How We Work</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight max-w-sm">
              Our Proven Process.
            </h2>
          </div>
          <p className="text-gray-400 text-base font-medium max-w-md leading-relaxed md:text-right">
            A structured four-step approach that removes complexity and delivers results, every single time.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {steps.map((s, i) => (
            <div key={s.num} className="sp-step group relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(100%+12px)] w-6 text-gray-700 pointer-events-none z-20">
                  <svg width="24" height="20" viewBox="0 0 24 20" fill="none">
                    <path d="M2 10 Q12 2 22 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 4" />
                    <path d="M18 6L22 10L18 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}

              <div className="bg-white/5 border border-white/10 rounded-[24px] p-7 flex flex-col gap-5 hover:bg-white/10 hover:border-brand/30 transition-all duration-400 h-full">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-brand/10 text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  {s.icon}
                </div>

                {/* Number + Title */}
                <div>
                  <p className="text-[10px] font-extrabold tracking-[0.3em] text-gray-600 mb-1">{s.num}</p>
                  <h3 className="text-xl font-extrabold text-white tracking-tight">{s.title}</h3>
                </div>

                <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
