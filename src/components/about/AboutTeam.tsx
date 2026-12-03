import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function AboutTeam() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleElements = gsap.utils.toArray('.title-anim');
      gsap.from(titleElements, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'expo.out'
      })

      gsap.from('.team-member', {
        scrollTrigger: {
          trigger: '.team-grid',
          start: 'top 75%',
        },
        y: 80,
        opacity: 0,
        duration: 1.4,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: "all"
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const teamMembers = [
    { name: "Sarah Jenkins", role: "Creative Director", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80", size: "large", color: false },
    { name: "Tom Hollanders", role: "Lead Designer", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80", size: "small", color: true },
    { name: "Mia Wong", role: "Strategist", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80", size: "small", color: true },
    { name: "David Foster", role: "Developer", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80", size: "small", color: true },
    { name: "Alex Rivera", role: "Project Manager", img: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=400&q=80", size: "small", color: true },
  ]

  return (
    <section ref={containerRef} className="relative py-24 px-6 md:px-10 lg:px-16 border-t border-gray-200/50 overflow-hidden">


      {/* Background Subtle Dot Pattern SVG */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      <div className="max-w-[1200px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col mb-16 relative z-10">
          <div className="title-anim flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">OUR TEAM</span>
          </div>

          <div className="relative inline-block">
            <h2 className="title-anim text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-[1.05] text-[#111] uppercase">
              THE PEOPLE <span className="text-gray-400 font-light">BEHIND</span><br /> OUR SUCCESS
            </h2>

            {/* Decorative Sparkle SVG */}
            <div className="title-anim absolute -top-8 -right-12 md:-right-16 text-gray-200 hidden md:block">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="animate-[spin_10s_linear_infinite]">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
          </div>
        </div>

        {/* Grid Section */}
        <div className="team-grid grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8 relative z-10">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className={`team-member relative group overflow-hidden rounded-[24px] md:rounded-[32px] ${member.size === 'large' ? 'col-span-2 row-span-2' : 'col-span-1 row-span-1'}`}
            >
              <div className="w-full h-full aspect-[4/5]">
                <img
                  src={member.img}
                  alt={member.name}
                  width={member.size === 'large' ? 600 : 400}
                  height={member.size === 'large' ? 750 : 500}
                  className={`w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 ${member.color ? '' : 'grayscale'}`}
                />

                {/* Enhanced Gradient for better SVG/Text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col justify-end">
                  <div className="transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <h4 className="text-white text-xl md:text-2xl font-bold tracking-tight mb-1">{member.name}</h4>
                  </div>

                  <div className="transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75 ease-out">
                    <p className="text-gray-300 text-sm font-medium tracking-wide uppercase">{member.role}</p>
                  </div>

                  {/* Social Links SVGs - Staggered entrance */}
                  <div className="flex gap-4 mt-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-150 ease-out">
                    {/* LinkedIn SVG */}
                    <a href="#" aria-label={`Visit ${member.name}'s LinkedIn profile`} className="text-white/70 hover:text-white transition-colors duration-300">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </a>
                    {/* Twitter/X SVG */}
                    <a href="#" aria-label={`Visit ${member.name}'s Twitter profile`} className="text-white/70 hover:text-white transition-colors duration-300">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Action icon for the large card */}
                {idx === 0 && (
                  <div className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 transform group-hover:-rotate-12 hover:scale-110 cursor-pointer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E84B3A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}