import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TestimonialData {
    id: string;
    type: 'light' | 'dark' | 'brand';
    company?: string;
    author?: string;
    role?: string;
    text?: string;
    rating?: number;
    badge?: string;
}

const testimonialsData: TestimonialData[] = [
    {
        id: 't1',
        company: 'TechNova',
        author: 'Priya Sharma',
        role: 'Marketing Director',
        text: "Lush Software Development transformed our online presence. Their attention to detail and modern design approach helped us stand out in a crowded market. Highly recommended!",
        badge: 'PS',
        type: 'light',
        rating: 5,
    },
    {
        id: 't2',
        company: 'Elevate Consulting',
        author: 'Rohan Gupta',
        role: 'CEO',
        text: "We approached them for a complete rebrand and website overhaul. The team delivered beyond our expectations, and the post-launch support has been phenomenal.",
        badge: 'RG',
        type: 'dark',
        rating: 5,
    },
    {
        id: 't3',
        company: 'Artisan Crafts',
        author: 'Ananya Singh',
        role: 'Founder',
        text: "The level of professionalism and creativity they bring to the table is unmatched. Our new e-commerce platform is fast, responsive, and beautifully designed.",
        badge: 'AS',
        type: 'light',
        rating: 5,
    },
    {
        id: 't4',
        company: 'FinTech Solutions',
        author: 'Vikram Desai',
        role: 'Product Manager',
        text: "A fantastic team to work with. They took our vague ideas and turned them into a stunning digital experience. Our user engagement has doubled since the launch.",
        badge: 'VD',
        type: 'brand',
        rating: 5,
    },
];

// Duplicating data for seamless infinite marquee effect
const marqueeRow1 = [...testimonialsData, ...testimonialsData, ...testimonialsData];
// Reversing the second row for a nice visual contrast
const marqueeRow2 = [...testimonialsData].reverse().concat([...testimonialsData].reverse(), [...testimonialsData].reverse());

export function Testimonials() {
    const containerRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        // Header Entrance Animation
        gsap.from('.testi-header > *', {
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.testi-header',
                start: 'top 85%',
            },
        });

        // Marquee Container Entrance Animation
        gsap.from('.marquee-wrapper', {
            opacity: 0,
            y: 50,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.marquee-wrapper',
                start: 'top 80%',
            },
        });
    }, { scope: containerRef });

    return (
        <section
            ref={containerRef}
            className="py-32 overflow-hidden bg-cream relative"
            aria-label="Client Testimonials"
        >
            {/* Inline styles for Marquee to avoid Tailwind config changes */}
            <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marqueeLeft 40s linear infinite;
        }
        .animate-marquee-right {
          animation: marqueeRight 40s linear infinite;
        }
        .marquee-row:hover .animate-marquee-left,
        .marquee-row:hover .animate-marquee-right {
          animation-play-state: paused;
        }
        /* Hide scrollbar for clean look */
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

            {/* Improved Background Decorative SVG (Modern Grid Mesh) */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none z-0" aria-hidden="true">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#gridPattern)" className="text-[#111]" />
                </svg>
            </div>

            {/* Top and Bottom Gradient Blenders for the SVG Background */}
            <div className="absolute inset-x-0 top-0 h-24 md:h-40 bg-gradient-to-b from-cream to-transparent pointer-events-none z-0"></div>
            <div className="absolute inset-x-0 bottom-0 h-24 md:h-40 bg-gradient-to-t from-cream to-transparent pointer-events-none z-0"></div>

            <div className="testi-header text-center mb-20 relative z-10 flex flex-col items-center px-6 md:px-10">
                <div className="inline-flex items-center gap-3 py-2.5 mb-8">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand animate-pulse shadow-brand"></span>
                    <span className="text-xs md:text-sm font-extrabold tracking-[0.2em] text-[#111] uppercase">
                        Clients Feedback
                    </span>
                </div>

                <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-[#111] uppercase mb-6 max-w-4xl mx-auto leading-tight">
                    Love from our <br className="hidden md:block" />
                    <span className="relative inline-block mt-2">
                        Beloved Clients
                        {/* Standardised double-path underline */}
                        <svg
                            className="absolute bottom-0 md:bottom-1 left-0 w-full h-[8px] md:h-[12px] text-brand"
                            viewBox="0 0 300 20"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                        >
                            <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
                            <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
                        </svg>
                    </span>
                </h2>
                <p className="text-gray-600 font-medium text-lg max-w-xl mx-auto">
                    We've transformed visionary ideas into measurable results for incredible businesses worldwide.
                </p>
            </div>

            {/* Marquee Wrapper */}
            <div className="marquee-wrapper relative z-10 flex flex-col gap-8 w-full max-w-[100vw]">

                {/* ROW 1: Scrolling Left */}
                <div className="marquee-row flex overflow-hidden no-scrollbar w-full relative">
                    <div className="flex w-max animate-marquee-left gap-6 pl-6">
                        {marqueeRow1.map((testi, idx) => (
                            <TestimonialCard key={`${testi.id}-${idx}-r1`} testi={testi} />
                        ))}
                    </div>
                </div>

                {/* ROW 2: Scrolling Right */}
                <div className="marquee-row flex overflow-hidden no-scrollbar w-full relative">
                    <div className="flex w-max animate-marquee-right gap-6 pl-6">
                        {marqueeRow2.map((testi, idx) => (
                            <TestimonialCard key={`${testi.id}-${idx}-r2`} testi={testi} />
                        ))}
                    </div>
                </div>

                {/* Gradient fades on Left/Right edges for seamless marquee loop */}
                <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-cream to-transparent pointer-events-none z-10"></div>
                <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-cream to-transparent pointer-events-none z-10"></div>
            </div>
        </section>
    );
}

// Extracted Card Component for cleaner map rendering
function TestimonialCard({ testi }: { testi: TestimonialData }) {
    // Text Card Types
    const isLight = testi.type === 'light';
    const isBrand = testi.type === 'brand';

    const bgClass = isLight ? 'bg-white' : isBrand ? 'bg-brand' : 'bg-[#111]';
    const textClass = isLight ? 'text-[#111]' : 'text-white';
    const descClass = isLight ? 'text-gray-500' : isBrand ? 'text-white/80' : 'text-gray-400';
    const borderClass = isLight ? 'border border-gray-200' : 'border border-transparent';

    return (
        <div
            className={`w-[350px] md:w-[450px] shrink-0 h-[380px] ${bgClass} ${textClass} ${borderClass} rounded-[32px] p-8 md:p-10 flex flex-col justify-between shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden transition-transform duration-300 hover:-translate-y-2 cursor-grab active:cursor-grabbing`}
        >
            {/* Background Watermark Quote */}
            <svg className={`absolute -right-4 -top-4 w-32 h-32 opacity-[0.03] ${isLight ? 'text-[#111]' : 'text-white'}`} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                    {/* Improved Stars */}
                    <div role="img" className="flex gap-1 bg-black/5 dark:bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm" aria-label={`Rating: ${testi.rating} out of 5 stars`}>
                        {[...Array(testi.rating)].map((_, idx) => (
                            <svg key={idx} className={`w-4 h-4 ${isLight ? 'text-brand' : 'text-brand-light'}`} fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                        ))}
                    </div>
                </div>

                <p className={`text-lg md:text-xl font-semibold leading-relaxed tracking-tight line-clamp-4 ${isLight ? 'text-[#111]' : 'text-white/95'}`}>
                    "{testi.text}"
                </p>
            </div>

            <div className="flex items-center gap-4 mt-auto relative z-10 pt-6 border-t border-black/5 dark:border-white/10">
                <div className="relative">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center font-extrabold text-xl border-2 ${isLight ? 'border-white shadow-md bg-[#111] text-white' : 'border-white/10 bg-white text-[#111]'}`}>
                        {testi.badge}
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-base">{testi.author}</h4>
                    <p className={`text-xs font-semibold tracking-wider uppercase mt-0.5 ${descClass}`}>
                        {testi.role} <span className="mx-1 opacity-50">•</span> {testi.company}
                    </p>
                </div>
            </div>
        </div>
    );
}