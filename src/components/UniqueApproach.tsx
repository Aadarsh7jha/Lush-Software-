import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: "1",
    title: "Don't judge design options based entirely in the single design mockup or prototype.",
    desc: "When nobody is looking at you, you are writing poetry because the environment is perfect for creating beautiful things.",
    img: "https://images.unsplash.com/photo-1558222218-b7b54eede3f3?q=80&w=500&auto=format&fit=crop"
  },
  {
    num: "2",
    title: "An empty room is a story waiting to happen, and you are the author.",
    desc: "There is always a way to improve the quality of everything. You will see what you need to.",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=500&auto=format&fit=crop"
  },
  {
    num: "3",
    title: "The cost of a high-ranking website is not visitors but its content and structure.",
    desc: "Like a poem, your high ranking content gets a structure that keeps everything in flow and rhythm.",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=500&auto=format&fit=crop"
  },
]

export function UniqueApproach() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const texts = gsap.utils.toArray<HTMLElement>('.approach-step');
      const images = gsap.utils.toArray<HTMLElement>('.approach-image');

      // Setup initial state for steps and images
      gsap.set(texts, { opacity: 0.3 });
      gsap.set(texts[0], { opacity: 1 });
      
      gsap.set(images, { opacity: 0, scale: 1.05, zIndex: 0 });
      gsap.set(images[0], { opacity: 1, scale: 1, zIndex: 10 });

      // Create main scrubbing timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "center center", // Pin exactly when center of section hits center of viewport
          end: "+=2500", // 2500px of scroll distance dictates total timeline length
          pin: true,
          scrub: 1, // Smooth dampening 
        }
      });

      texts.forEach((text, i) => {
        if (i === 0) {
          tl.to({}, { duration: 1 }); // Give the first step 1 full duration unit of rest
        } else {
          const transLabel = `trans${i}`;
          tl.addLabel(transLabel, "+=0");
          
          // Crossfade texts
          tl.to(texts[i - 1], { opacity: 0.3, duration: 1 }, transLabel);
          tl.to(text, { opacity: 1, duration: 1 }, transLabel);
          
          // Crossfade & scale images
          tl.to(images[i - 1], { opacity: 0, scale: 1.05, duration: 1, zIndex: 0 }, transLabel);
          tl.to(images[i], { opacity: 1, scale: 1, duration: 1, zIndex: 10 }, transLabel);
          
          tl.to({}, { duration: 1 }); // Rest period on the new active step
        }
      });

      // Simple entrance fade when section comes into view
      gsap.from(containerRef.current, {
        opacity: 0, 
        y: 40, 
        duration: 0.8, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });

    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="py-12 md:py-20 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center lg:items-start w-full">

        {/* Left image stack */}
        <div className="w-full lg:w-[45%]">
          <div className="rounded-[40px] overflow-hidden h-[300px] md:h-[450px] lg:h-[600px] relative w-full bg-gray-100 shadow-xl">
            {steps.map((s, i) => (
              <img
                key={i}
                src={s.img}
                alt={`Approach step ${s.num}`}
                width={500}
                height={600}
                className="approach-image absolute inset-0 w-full h-full object-cover"
              />
            ))}
            {/* Soft overlay matching reference brightness */}
            <div className="absolute inset-0 bg-brand/10 pointer-events-none mix-blend-overlay z-20"></div>
          </div>
        </div>

        {/* Right content */}
        <div className="w-full lg:w-[55%] flex flex-col justify-center">
          <div className="mb-10 lg:mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 md:mb-6 tracking-tight text-[#111]">
              Our <span className="text-brand relative inline-block">
                Unique
                {/* Standard SVG Underline */}
                <svg className="absolute bottom-[-5px] md:bottom-[-8px] left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
                  <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
                  <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
                </svg>
              </span> Approach
            </h2>
            <p className="text-[#111] text-[15px] md:text-[18px] max-w-[500px] leading-relaxed">
              Dummy text is also used to demonstrate the visual form of a document or a typeface without relying on meaningful content.
            </p>
          </div>

          <div className="space-y-6 md:space-y-10">
            {steps.map((s, i) => (
              <div key={i} className="approach-step flex items-start gap-4 md:gap-6 group">
                {/* Number bullet */}
                <div className="flex-shrink-0 w-[40px] h-[40px] md:w-[50px] md:h-[50px] rounded-full bg-[#111] text-white flex items-center justify-center font-bold text-lg md:text-xl shadow-lg border-4 border-white ring-1 ring-gray-100 transition-transform duration-300">
                  {s.num}
                </div>
                <div className="pt-1 md:pt-2">
                  <p className="font-bold text-[18px] md:text-[22px] text-[#111] mb-2 md:mb-3 leading-[1.3] pr-4">{s.title}</p>
                  <p className="text-[14px] md:text-[16px] text-gray-500 leading-relaxed pr-8">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
