import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { trackCTAClick } from "../analytics";

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const isOpen = useRef(false);

  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Scroll listener for sticky glass effect scaling
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.1 }
      ).fromTo(
        ".nav-item",
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: "back.out(1.5)",
        },
        "-=0.6"
      );
    }, navRef);
    return () => ctx.revert();
  }, []);

  const toggleMenu = () => {
    isOpen.current = !isOpen.current;
    if (menuRef.current) {
      gsap.to(menuRef.current, {
        height: isOpen.current ? "auto" : 0,
        opacity: isOpen.current ? 1 : 0,
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav
      ref={navRef}
      className={`w-full transition-all duration-300 ${scrolled ? "py-3" : "py-4"
        }`}
    >
      <div className="flex items-center justify-between max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Logo */}
        <Link
          to="/"
          className="nav-item flex items-center gap-2 select-none cursor-pointer group"
        >
          <img src="/lush-logo.svg" width={260} height={48} alt="Lush Software Development logo" className="h-11 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7 2xl:gap-10 text-[14px] xl:text-[15px] font-semibold">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`nav-item relative group py-2 ${isActive
                  ? "text-brand"
                  : "text-[#111] hover:text-brand transition-colors duration-300"
                  }`}
              >
                <span className="relative z-10">{item.name}</span>
                {/* Refined Elegant Hand-drawn SVG Underline */}
                <svg
                  className="absolute bottom-1 left-0 w-full h-[8px] text-brand pointer-events-none"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  style={{
                    filter: "drop-shadow(0px 1px 1px rgba(7, 118, 252, 0.2))",
                  }}
                >
                  <path
                    d="M 2 7 C 25 3, 70 2, 98 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    pathLength="1"
                    className={`[stroke-dasharray:1] transition-all duration-500 ease-in-out ${isActive
                      ? "[stroke-dashoffset:0]"
                      : "[stroke-dashoffset:1] group-hover:[stroke-dashoffset:0]"
                      }`}
                  />
                  <path
                    d="M 8 9 Q 50 6, 92 8"
                    stroke="currentColor"
                    strokeWidth="0.75"
                    fill="none"
                    strokeLinecap="round"
                    opacity="0.6"
                    pathLength="1"
                    className={`[stroke-dasharray:1] transition-all duration-[600ms] ease-in-out delay-[50ms] ${isActive
                      ? "[stroke-dashoffset:0]"
                      : "[stroke-dashoffset:1] group-hover:[stroke-dashoffset:0]"
                      }`}
                  />
                </svg>
              </Link>
            );
          })}
        </div>

        {/* Action Right */}
        <div className="hidden lg:flex items-center gap-6">
          <Link
            to="/contact"
            className="nav-item bg-brand text-white flex items-center justify-center font-bold text-[14px] px-8 py-3 rounded-[32px] hover:bg-[#111] transition-all duration-300 hover:-translate-y-1"
            onClick={() => trackCTAClick({ cta_label: "Let's Talk", cta_location: 'navbar' })}
          >
            Let's Talk
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          className="nav-item lg:hidden p-2 rounded-xl text-[#111] hover:bg-gray-200/50 transition-colors"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className="lg:hidden overflow-hidden bg-cream/95 backdrop-blur-md border-b border-gray-200/50"
        style={{ height: 0, opacity: 0 }}
      >
        <div className="pt-4 pb-6 space-y-3 px-6 md:px-10">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={toggleMenu}
              className={`block text-lg font-bold ${location.pathname === item.path ? "text-brand" : "text-[#111]"
                } hover:text-brand transition-colors py-2`}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 flex items-center justify-between border-t border-gray-200 mt-4">
            <Link
              to="/contact"
              className="bg-brand text-white font-bold text-[14px] flex items-center justify-center px-8 py-3 rounded-full hover:shadow-[0_4px_20px_rgba(7, 118, 252, 0.3)]"
              onClick={() => trackCTAClick({ cta_label: "Let's Talk", cta_location: 'navbar_mobile' })}
            >
              Let's Talk
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}