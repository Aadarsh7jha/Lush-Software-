import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Play } from 'lucide-react'

export function AboutStory() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.story-text', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      })

      gsap.from('.story-img', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        scale: 0.9,
        clipPath: 'inset(10% 10% 10% 10% round 30px)',
        opacity: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: 'power4.out'
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto">

      {/* Block 1 */}
      <div className="flex flex-col md:flex-row items-start justify-between gap-12 lg:gap-20 mb-32">
        <div className="md:w-1/2 story-text">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">OUR STORY</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-[1.1] text-[#111] uppercase">
            HOW YOUR COMPANY STARTED, <span className="text-gray-400">YOUR JOURNEY, AND MILESTONES.</span>
          </h2>

          <div className="mt-12 relative w-full aspect-[4/3] max-w-[400px] story-img">
            <div className="absolute -inset-4 bg-[#F2ECD8] rounded-[40px] -z-10 rotate-3 transition-transform duration-500 hover:rotate-6"></div>
            <div className="absolute -inset-4 bg-brand/10 rounded-[40px] -z-20 -rotate-3 transition-transform duration-500 hover:-rotate-6"></div>
            <img
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80"
              alt="Company start"
              width={400}
              height={300}
              className="w-full h-full object-cover rounded-[32px] shadow-lg"
            />
          </div>
        </div>

        <div className="md:w-1/2 pt-4 md:pt-24 flex flex-col items-start story-text">
          <div className="flex -space-x-4 mb-8 group">
            <img className="w-14 h-14 rounded-full border-4 border-cream object-cover group-hover:-translate-y-1 transition-transform" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Avatar 1" width={56} height={56} />
            <img className="w-14 h-14 rounded-full border-4 border-cream object-cover group-hover:-translate-y-1 transition-transform delay-75" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80" alt="Avatar 2" width={56} height={56} />
            <img className="w-14 h-14 rounded-full border-4 border-cream object-cover group-hover:-translate-y-1 transition-transform delay-150" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" alt="Avatar 3" width={56} height={56} />
            <div className="w-14 h-14 rounded-full border-4 border-cream flex items-center justify-center bg-white text-brand group-hover:-translate-y-1 transition-transform delay-200 shadow-sm cursor-pointer hover:bg-gray-50">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </div>
          </div>
          <p className="text-xl md:text-2xl font-semibold leading-relaxed text-[#111] max-w-lg mb-6">
            FOUNDED WITH A PASSION FOR HELPING BUSINESSES GROW, WE'VE PARTNERED WITH CLIENTS ACROSS INDUSTRIES TO DELIVER HIGH-QUALITY WORK THAT SECURES MEANINGFUL RESULTS.
          </p>
        </div>
      </div>

      {/* Block 2 */}
      <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-12 lg:gap-20">
        <div className="md:w-1/2 flex flex-col items-start md:items-end text-left md:text-right story-text">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">OUR GROWTH</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-[1.1] text-[#111] uppercase max-w-xl">
            FROM SMALL BEGINNINGS TO TRUSTED BUSINESS PARTNERS <span className="text-gray-400">— THIS IS HOW WE BUILT OUR SUCCESS STORY.</span>
          </h2>
        </div>

        <div className="md:w-1/2 flex justify-start relative story-img group">
          <div className="relative w-full aspect-[4/5] max-w-[360px] cursor-pointer">
            {/* Decorative Background Blob */}
            <div className="absolute top-10 -left-10 w-full h-full bg-gray-200 rounded-[60px] opacity-50 -z-10 group-hover:scale-105 transition-transform duration-500"></div>

            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=360&q=80"
              alt="Milestone video"
              width={360}
              height={450}
              className="w-full h-full object-cover rounded-[40px] shadow-xl group-hover:shadow-2xl transition-all duration-500"
            />
            {/* Play Button Overlay */}
            <button aria-label="Play milestone video" className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full flex items-center justify-center text-[#111] shadow-2xl group-hover:scale-110 transition-transform duration-300">
              <Play className="w-8 h-8 ml-1" fill="currentColor" />
            </button>
          </div>
        </div>
      </div>

    </section>
  )
}
