import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Link, useLocation } from "react-router-dom"

gsap.registerPlugin(ScrollTrigger)

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const location = useLocation()

  useEffect(() => {
    if (location.pathname === '/contact') return;

    const ctx = gsap.context(() => {
      // Big text char reveal
      gsap.fromTo(".footer-char",
        { y: 100, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.025, duration: 0.9, ease: "power4.out",
          scrollTrigger: { trigger: ".footer-big-text", start: "top 90%" }
        }
      )
      gsap.fromTo(".footer-links-col",
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: ".footer-links", start: "top 88%" }
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [location.pathname])

  const line1 = "GOT A PROJECT?"
  const line2 = "LET'S TALK"

  type FooterLink = { name: string; path: string; icon?: React.ReactNode };
  type FooterSection = { title: string; links: FooterLink[] };

  const footerData: FooterSection[] = [
    {
      title: "Pages",
      links: [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Projects", path: "/projects" },
        { name: "Contact Us", path: "/contact" },
        { name: "Privacy Policy", path: "/privacy" }
      ],
    },
    {
      title: "Social Media",
      links: [
        {
          name: "Instagram",
          path: "https://www.instagram.com/lush_softwaredevelopment/",
          icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
        },
        {
          name: "Facebook",
          path: "#",
          icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        },
        {
          name: "X",
          path: "#",
          icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path></svg>
        },
        {
          name: "YouTube",
          path: "#",
          icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
        },
        {
          name: "Pinterest",
          path: "#",
          icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345l-.288 1.148c-.043.167-.139.202-.311.121-1.155-.54-1.876-2.241-1.876-3.606 0-2.935 2.133-5.626 6.147-5.626 3.23 0 5.736 2.302 5.736 5.378 0 3.21-2.025 5.795-4.838 5.795-1.042 0-2.023-.541-2.358-1.183l-.64 2.438c-.231.884-.858 1.99-1.278 2.664 1.024.316 2.102.486 3.208.486 6.621 0 11.988-5.367 11.988-11.987C24 5.367 18.638 0 12.017 0z"></path></svg>
        }
      ],
    },
    {
      title: "Company",
      links: [
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Services", path: "/services" },
        { name: "Sitemap", path: "/sitemap.xml" },
        { name: "Contact", path: "/contact" },
      ],
    },
    {
      title: "Contact",
      links: [
        { name: "support.eternovatech@gmail.com", path: "mailto:support.eternovatech@gmail.com" },
        { name: "+91 79999 99477", path: "tel:+917999999477" },
        { name: "R-254, Greater Kailash-1, New Delhi - 110048", path: "https://maps.app.goo.gl/vnnAyNMrXXsrZnYt9" }
      ],
    },
  ]

  if (location.pathname === '/contact') {
    return null;
  }

  return (
    <footer ref={ref} className="border-t border-gray-200">

      {/* Huge CTA */}
      <Link to="/contact" className="block py-20 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto overflow-hidden group">
        <div className="footer-big-text">
          <div className="overflow-hidden mb-1">
            <p className="text-base text-gray-600 font-medium">
              {line1.split("").map((c, i) => (
                <span key={i} className="footer-char inline-block">{c === " " ? "\u00A0" : c}</span>
              ))}
            </p>
          </div>
          <div className="flex items-end gap-4 whitespace-nowrap overflow-hidden">
            <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold text-brand leading-none tracking-tight group-hover:scale-[0.98] transition-transform duration-500">
              {line2.split("").map((c, i) => (
                <span key={i} className="footer-char inline-block">{c === " " ? "\u00A0" : c}</span>
              ))}
            </h2>
            {/* Arrow icon */}
            <svg
              className="footer-char w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 text-brand flex-shrink-0 mb-2 transform group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"
              viewBox="0 0 80 80"
              fill="none"
            >
              <path d="M20 60L60 20M60 20H32M60 20V48" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </Link>

      {/* Map + Links */}
      <div className="footer-links border-t border-gray-150 py-16 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Brand & Value Prop */}
          <div className="footer-links-col w-full lg:w-[40%] flex flex-col pr-0 lg:pr-12">

            <h3 className="text-2xl md:text-3xl font-black text-[#111] leading-tight mb-4 tracking-tight">
              Ready to dominate your industry?
            </h3>
            <p className="text-gray-500 font-medium leading-relaxed mb-8 text-sm md:text-base">
              We don't just build websites; we engineer enterprise-grade digital experiences that scale. Let's craft your next big breakthrough together.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand hover:text-[#111] transition-colors group/cta w-max">
              Start Your Project
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover/cta:translate-x-1 transition-transform">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
          </div>

          {/* Link columns */}
          <div className="w-full lg:w-[60%] grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerData.map((col) => (
              <div key={col.title} className="footer-links-col">
                <h4 className="font-bold text-base mb-4 uppercase tracking-wider">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      {link.path.startsWith("#") ? (
                        <a href={link.path} className="text-sm font-medium text-gray-500 hover:text-brand transition-colors duration-300 flex items-center gap-2 group/link">
                          <span className="w-0 h-[1.5px] bg-brand transition-all duration-300 group-hover/link:w-3"></span>
                          {link.icon && <span className="inline-flex mr-1 items-center">{link.icon}</span>}
                          {link.name}
                        </a>
                      ) : link.path.startsWith("http") || link.path.startsWith("mailto:") || link.path.startsWith("tel:") ? (
                        <a
                          href={link.path}
                          target={link.path.startsWith("http") ? "_blank" : undefined}
                          rel={link.path.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-sm font-medium text-gray-500 hover:text-brand transition-colors duration-300 flex items-center gap-2 group/link"
                        >
                          <span className="w-0 h-[1.5px] bg-brand transition-all duration-300 group-hover/link:w-3"></span>
                          {link.icon && <span className="inline-flex mr-1 items-center">{link.icon}</span>}
                          {link.name}
                        </a>
                      ) : (
                        <Link to={link.path} className="text-sm font-medium text-gray-500 hover:text-brand transition-colors duration-300 flex items-center gap-2 group/link">
                          <span className="w-0 h-[1.5px] bg-brand transition-all duration-300 group-hover/link:w-3"></span>
                          {link.icon && <span className="inline-flex mr-1 items-center">{link.icon}</span>}
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom brand bar */}
      <div className="border-t border-gray-100 pt-8 pb-6 text-center">
        <p
          className="flex flex-col gap-4 font-black uppercase tracking-[3px] text-dark leading-[0.8] select-none opacity-10 hover:opacity-100 transition-opacity duration-700 cursor-default"
          style={{ fontSize: "clamp(3rem, 10vw, 8rem)" }}
        >
          {/* Consistent tracking for LUSH SOFTWARE DEVELOPMENT */}
          <span>
            LUSH SOFTWARE DEVELOPMENT
          </span>

          {/* Font-medium removes the "bold" look, tracking-[0.2em] matches the top line */}

        </p>

        <p className="text-[10px] font-bold text-gray-400 mt-4 uppercase tracking-[0.3em]">
          © 2026 Lush Software Development — Premium Digital Agency · New Delhi, India
        </p>
      </div>
    </footer>
  )
}
