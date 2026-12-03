import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsCTA() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 84%" },
      });

      tl.fromTo(
        ".pcta-badge",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
      )
        .fromTo(
          ".pcta-title",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "expo.out" },
          "-=0.4"
        )
        .fromTo(
          ".pcta-underline path",
          { strokeDasharray: 300, strokeDashoffset: 300 },
          { strokeDashoffset: 0, duration: 1.2, ease: "power3.out" },
          "-=0.7"
        )
        .fromTo(
          ".pcta-sub",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.8"
        )
        .fromTo(
          ".pcta-btn",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.7,
            ease: "back.out(1.2)",
          },
          "-=0.6"
        );

      gsap.to(".pcta-shape", {
        y: -20,
        rotation: 10,
        duration: 3.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: { each: 0.5, from: "random" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="py-10 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto pb-24"
    >
      <div className="relative bg-cream rounded-[32px] md:rounded-[48px] px-8 md:px-16 py-20 md:py-28 text-center overflow-hidden border border-gray-200/80">
        {/* Deco: top-left hand-drawn star */}
        <div className="pcta-shape absolute top-8 left-10 text-brand/20 pointer-events-none">
          <svg
            viewBox="0 0 24 24"
            width="56"
            height="56"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </div>

        {/* Deco: top-right dashed ring */}
        <div className="pcta-shape absolute -top-14 -right-14 text-gray-300 pointer-events-none">
          <svg width="220" height="220" viewBox="0 0 200 200" fill="none">
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 10"
            />
            <circle
              cx="100"
              cy="100"
              r="60"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
          </svg>
        </div>

        {/* Deco: bottom left dot grid */}
        <div className="pcta-shape absolute bottom-8 left-10 text-brand/15 pointer-events-none">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <defs>
              <pattern
                id="pcdotGrid"
                x="0"
                y="0"
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="80" height="80" fill="url(#pcdotGrid)" />
          </svg>
        </div>

        {/* Badge */}
        <div className="pcta-badge inline-flex items-center gap-2 py-2 mb-8 ">
          <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#111] uppercase">
            Work With Us
          </span>
        </div>

        {/* Title */}
        <h2 className="pcta-title text-5xl md:text-6xl lg:text-[5.5rem] font-black tracking-tighter text-[#111] uppercase leading-[0.9] mb-4">
          Your project{" "}
          <span className="text-brand relative inline-block">
            next.
            <svg
              className="pcta-underline absolute bottom-[-3px] left-0 w-full h-[8px] md:h-[12px] text-brand"
              viewBox="0 0 300 20"
              preserveAspectRatio="none"
            >
              <path
                d="M2 15 C 60 4, 150 4, 298 12"
                stroke="currentColor"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M15 18 C 80 8, 220 8, 280 15"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </span>
        </h2>

        <p className="pcta-sub text-gray-500 font-medium text-lg md:text-xl max-w-xl mx-auto leading-relaxed mt-6 mb-12">
          Loved our work? Let's create something just as remarkable — together.
          Tell us about your vision.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link
            to="/contact"
            className="pcta-btn bg-[#111] text-white font-extrabold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-brand transition-colors duration-300 flex items-center gap-3 group shadow-xl hover:shadow-brand"
          >
            Start Your Project
            <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white group-hover:text-brand transition-all duration-300 group-hover:rotate-45">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </Link>
          <Link
            to="/services"
            className="pcta-btn font-bold text-sm tracking-wide text-[#111] px-8 py-5 rounded-full border border-gray-300 hover:border-[#111] hover:shadow-sm transition-all duration-300"
          >
            Explore Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
