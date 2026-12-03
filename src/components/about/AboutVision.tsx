import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AboutVision() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // 1. Staggered Text Entrance
    gsap.from('.vision-text', {
      y: 50,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      },
    });

    // 2. Grid Items Entrance (Scale & Fade)
    gsap.from('.vision-grid-item', {
      y: 60,
      opacity: 0,
      scale: 0.95,
      duration: 1.2,
      stagger: 0.15,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.vision-grid',
        start: 'top 80%',
      },
    });

    // 3. Premium Parallax Image Effect
    gsap.to('.parallax-img', {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.vision-grid',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto overflow-hidden">

      {/* Header Section */}
      <div className="flex flex-col lg:flex-row gap-12 md:gap-24 mb-20">
        <div className="lg:w-1/2">
          {/* Enhanced Badge */}
          <div className="vision-text inline-flex items-center gap-2.5 px-4 py-2 mb-3 ">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
            <span className="text-xs font-extrabold tracking-[0.25em] text-[#111] uppercase">
              Our Purpose
            </span>
          </div>

          <h2 className="vision-text text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-[1.05] text-[#111] uppercase">
            Driven by <span className="text-gray-300">Purpose,</span><br />
            Guided by <span className="text-brand relative inline-block">
              Vision.
              <svg className="absolute bottom-0  left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
                <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
                <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
              </svg>
            </span>
          </h2>
        </div>

        <div className="lg:w-1/2 flex items-end">
          {/* Changed to standard case for vastly improved readability */}
          <p className="vision-text text-lg md:text-xl font-medium leading-relaxed text-gray-600 max-w-xl pl-0 lg:pl-8 lg:border-l-2 lg:border-gray-100">
            You don't have to do it alone. For us, purpose always drives intentional progress. We are committed to giving brands an edge so you can tackle challenges and achieve what truly matters to you.
          </p>
        </div>
      </div>

      {/* Grid Section */}
      <div className="vision-grid grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 min-h-[650px]">

        {/* Left tall image */}
        <div className="vision-grid-item lg:col-span-4 min-h-[350px] lg:min-h-full relative group rounded-[32px] overflow-hidden shadow-sm">
          {/* Outer div scales image container, inner img handles parallax */}
          <div className="absolute inset-x-0 inset-y-[-15%] w-full h-[130%]">
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80"
              alt="Focused professional"
              className="parallax-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
          <div className="absolute bottom-8 left-8 right-8 text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <p className="text-sm font-bold tracking-widest uppercase mb-1">Focus</p>
            <p className="text-white/80 text-sm">Deep work yields deep results.</p>
          </div>
        </div>

        {/* Middle column (Stacked) */}
        <div className="lg:col-span-5 flex flex-col gap-4 md:gap-6">
          <div className="vision-grid-item flex-1 min-h-[250px] relative group rounded-[32px] overflow-hidden shadow-sm">
            <div className="absolute inset-x-0 inset-y-[-15%] w-full h-[130%]">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                alt="Professional smiling"
                className="parallax-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500"></div>
          </div>

          <div className="vision-grid-item flex-1 min-h-[250px] relative group rounded-[32px] overflow-hidden shadow-sm">
            <div className="absolute inset-x-0 inset-y-[-15%] w-full h-[130%]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
                alt="Creative team collaborating"
                className="parallax-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500"></div>
          </div>
        </div>

        {/* Right Tall Banner */}
        <div className="vision-grid-item lg:col-span-3 min-h-[300px] lg:min-h-full relative overflow-hidden rounded-[32px] bg-brand flex items-center justify-center group cursor-pointer shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
          {/* Subtle noise/texture overlay for the brand banner */}
          <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="flex flex-col items-center justify-center gap-6 z-10 p-8">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-white group-hover:rotate-90 transition-transform duration-700 ease-out">
              <rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" opacity="0.5" />
              <rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" />
              <rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" opacity="0.5" />
              <path d="M3 14h7v7H3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>

            {/* Kept horizontal on desktop, but with a sleek typography layout */}
            <h3 className="text-4xl md:text-5xl font-black text-white text-center tracking-tight leading-none group-hover:scale-105 transition-transform duration-500">
              OUR <br />
              <span className="text-brand-100 opacity-90">STUDIO</span>
            </h3>

            <div className="mt-4 w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white group-hover:bg-white group-hover:text-brand transition-colors duration-300">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14m-7-7l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}