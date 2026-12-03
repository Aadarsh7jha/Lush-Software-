import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { num: '150+', label: 'Projects Completed', icon: '🏆' },
  { num: '$12M+', label: 'Revenue Generated for Clients', icon: '📈' },
  { num: '40+', label: 'Global Clients', icon: '🌍' },
  { num: '98%', label: 'Client Retention Rate', icon: '❤️' },
]

export function ProjectsStats() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.pst-item',
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 1, ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 85%' }
        }
      )
      gsap.fromTo('.pst-header',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 88%' }
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-12 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto">
      <div className="bg-[#111] rounded-[32px] md:rounded-[48px] px-8 md:px-16 py-14 md:py-20 relative overflow-hidden">

        {/* Top-right brand glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand/20 rounded-full blur-[120px] pointer-events-none" />
        {/* Bottom-left subtle ring */}
        <div className="absolute -bottom-10 -left-10 text-white/5 pointer-events-none">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="6 10" />
            <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 8" />
          </svg>
        </div>

        {/* Header line */}
        <div className="pst-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-brand block" />
              <span className="text-xs font-extrabold tracking-[0.25em] text-brand uppercase">Impact By Numbers</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-tight">
              Results that speak<br />for themselves.
            </h2>
          </div>
          <p className="text-gray-400 text-base font-medium max-w-sm leading-relaxed md:text-right">
            Every project we take on, we treat as our own. Here's the proof.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 relative z-10">
          {stats.map((s) => (
            <div
              key={s.label}
              className="pst-item bg-white/5 border border-white/10 rounded-[20px] md:rounded-[28px] p-7 flex flex-col gap-4 hover:bg-white/10 hover:border-brand/30 transition-all duration-300 group"
            >
              <span className="text-3xl">{s.icon}</span>
              <p className="text-4xl md:text-5xl font-black text-white tracking-tighter group-hover:text-brand transition-colors duration-300">
                {s.num}
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-gray-500 leading-relaxed">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
