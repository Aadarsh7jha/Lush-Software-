import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'Web Design', 'Branding', 'App Dev', 'Marketing']

const projects = [
  {
    id: 1,
    title: 'Luminary Finance',
    subtitle: 'Brand Identity & Web Design',
    category: 'Branding',
    year: '2024',
    tags: ['Figma', 'Brand', 'Web'],
    color: '#111111',
    textColor: '#ffffff',
    accent: '#E84B3A',
    size: 'large', // spans 2 cols
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    result: '+240% Brand Awareness',
  },
  {
    id: 2,
    title: 'PulseKit',
    subtitle: 'Mobile App Design',
    category: 'App Dev',
    year: '2024',
    tags: ['React Native', 'UI/UX', 'Prototype'],
    color: '#F6F4EF',
    textColor: '#111111',
    accent: '#9A85F7',
    size: 'normal',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=500&q=80',
    result: '4.9★ App Store Rating',
  },
  {
    id: 3,
    title: 'Verde Organic',
    subtitle: 'E-Commerce & Branding',
    category: 'Web Design',
    year: '2023',
    tags: ['Shopify', 'Brand', 'SEO'],
    color: '#E84B3A',
    textColor: '#ffffff',
    accent: '#ffffff',
    size: 'normal',
    image: 'https://images.unsplash.com/photo-1542838686-4e0b42e29562?auto=format&fit=crop&w=500&q=80',
    result: '+380% Online Revenue',
  },
  {
    id: 4,
    title: 'NovaCraft SaaS',
    subtitle: 'Full-Stack Web Application',
    category: 'Web Design',
    year: '2024',
    tags: ['Next.js', 'TypeScript', 'Stripe'],
    color: '#0f172a',
    textColor: '#ffffff',
    accent: '#5BCB8C',
    size: 'wide', // spans 2 cols, short height
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    result: '12k+ Active Users',
  },
  {
    id: 5,
    title: 'Aura Wellness',
    subtitle: 'Brand & Marketing Campaign',
    category: 'Marketing',
    year: '2023',
    tags: ['Strategy', 'Social', 'Content'],
    color: '#D4E8D0',
    textColor: '#111111',
    accent: '#2D6A4F',
    size: 'normal',
    image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=500&q=80',
    result: '2.8M Impressions',
  },
  {
    id: 6,
    title: 'Forged Studio',
    subtitle: 'Logo & Brand System',
    category: 'Branding',
    year: '2024',
    tags: ['Logo', 'Typography', 'Guidelines'],
    color: '#1a1a1a',
    textColor: '#ffffff',
    accent: '#F1C25D',
    size: 'normal',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=500&q=80',
    result: '3× Faster Recognition',
  },
]

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

export function ProjectsGrid() {
  const containerRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  // Initial load animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.pg-filter',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 85%' }
        }
      )
    }, containerRef)
    return () => ctx.revert()
  }, [])

  // Filter change animation (with proper cleanup)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.pg-card',
        { y: 30, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.05, duration: 0.6, ease: 'power3.out', clearProps: 'transform' }
      )
    }, containerRef)
    return () => ctx.revert() // Prevents animation bugs on rapid clicking
  }, [active])

  return (
    <section ref={containerRef} className="py-16 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto selection:bg-black selection:text-white">

      {/* Filter Tabs */}
      <div className="pg-filter flex flex-wrap items-center gap-3 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            aria-pressed={active === cat}
            className={`px-6 py-2.5 rounded-full font-semibold text-sm tracking-wide border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111] ${
              active === cat
                ? 'bg-[#111] text-white border-[#111] shadow-lg shadow-black/10'
                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-[#111] hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
        <span className="ml-auto hidden sm:block text-xs font-bold tracking-[0.15em] uppercase text-gray-400">
          {filtered.length} Projects
        </span>
      </div>

      {/* Masonry-style Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[340px]">
        {filtered.map((project) => (
          <div
            key={project.id}
            tabIndex={0}
            className={`pg-card group relative rounded-[28px] md:rounded-[36px] overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-${project.color}/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-4 focus-visible:ring-[${project.color}] ${
              project.size === 'large' ? 'md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-1' :
              project.size === 'wide' ? 'md:col-span-2' : ''
            }`}
            style={{ backgroundColor: project.color }}
          >
            {/* Background image with scaling */}
            <img
              src={project.image}
              alt={`${project.title} project showcase`}
              width={project.size === 'large' || project.size === 'wide' ? 800 : 500}
              height={project.size === 'large' ? 800 : 600}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            
            {/* Dark/Color Gradient Overlay for text readability */}
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{ background: `linear-gradient(to top, ${project.color}F2 0%, ${project.color}A6 45%, transparent 100%)` }}
            />

            {/* Year badge — Moved to top left */}
            <div className="absolute top-6 left-6 z-20">
              <span
                className="text-[11px] font-extrabold tracking-[0.2em] px-3.5 py-1.5 rounded-full border backdrop-blur-md transition-colors"
                style={{ color: project.accent, borderColor: `${project.accent}50`, backgroundColor: `${project.color}80` }}
              >
                {project.year}
              </span>
            </div>

            {/* Arrow CTA — Moved to top right, shoots out diagonally */}
            <div
              className="absolute top-6 right-6 z-20 w-11 h-11 rounded-full flex items-center justify-center border opacity-100 lg:opacity-0 group-hover:opacity-100 transform translate-y-0 translate-x-0 lg:-translate-y-2 lg:-translate-x-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm"
              style={{ borderColor: `${project.textColor}40`, color: project.textColor, backgroundColor: `${project.textColor}15` }}
            >
              <ArrowIcon />
            </div>

            {/* Content — Bottom */}
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 z-10 flex flex-col gap-4">
              
              {/* Tags - visible on mobile, slide up on desktop hover */}
              <div className="flex flex-wrap gap-2 transition-all duration-500 ease-out transform translate-y-0 lg:translate-y-4 lg:opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md border"
                    style={{ color: project.accent, borderColor: `${project.accent}30`, backgroundColor: `${project.color}60` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-end justify-between gap-4">
                <div className="flex-1">
                  <p
                    className="text-[11px] font-bold uppercase tracking-[0.2em] mb-2 opacity-80"
                    style={{ color: project.textColor }}
                  >
                    {project.subtitle}
                  </p>
                  <h3
                    className="text-2xl md:text-3xl font-black tracking-tight leading-tight"
                    style={{ color: project.textColor }}
                  >
                    {project.title}
                  </h3>
                </div>

                {/* Result pill */}
                <div
                  className="shrink-0 px-4 py-2.5 rounded-full text-[11px] font-extrabold tracking-wide whitespace-nowrap shadow-lg transition-transform group-hover:scale-105"
                  style={{ backgroundColor: project.accent, color: project.color }}
                >
                  {project.result}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More CTA */}
      <div className="flex justify-center mt-16">
        <button className="group flex items-center gap-4 font-bold text-sm tracking-[0.2em] uppercase text-[#111] px-8 py-4 rounded-full border-2 border-gray-200 hover:bg-[#111] hover:text-white hover:border-[#111] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111]">
          View All Projects
          <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-white group-hover:text-[#111] transition-colors duration-300">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </span>
        </button>
      </div>
    </section>
  )
}