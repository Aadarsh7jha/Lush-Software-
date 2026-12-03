import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------------------
// Ultra-Premium 2D Icons: Maximum Detail & Micro-Animations
// ---------------------------------------------------------

function WebIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transform transition-transform duration-700"
    >
      {/* BACKGROUND: The Web Page / Browser (Represents the final output) */}
      <g className="transition-all duration-700 ease-out group-hover:translate-x-2 group-hover:-translate-y-2">
        {/* Browser Window Frame */}
        <rect
          x="22"
          y="14"
          width="34"
          height="32"
          rx="4"
          fill="currentColor"
          fillOpacity="0.03"
          strokeOpacity="0.4"
        />
        <path d="M22 22h34" strokeOpacity="0.4" />

        {/* Internal Web Page Wireframe (Sidebar & Content) */}
        <path d="M30 22v24" strokeOpacity="0.2" strokeDasharray="2 2" />
        <rect
          x="34"
          y="26"
          width="16"
          height="4"
          rx="2"
          fill="currentColor"
          fillOpacity="0.1"
          stroke="none"
        />
        <rect
          x="34"
          y="34"
          width="10"
          height="4"
          rx="2"
          fill="currentColor"
          fillOpacity="0.05"
          stroke="none"
        />
      </g>

      {/* FOREGROUND: The IDE / Code Editor (Represents the development process) */}
      <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:-translate-x-1">
        {/* Editor Window */}
        <rect x="8" y="28" width="36" height="28" rx="4" fill="#ffffff" />
        <rect x="8" y="28" width="36" height="28" rx="4" />
        <path d="M8 36h36" />

        {/* Standard 3-Dot Window Controls */}
        <circle cx="13" cy="32" r="1.5" fill="currentColor" stroke="none" />
        <circle
          cx="18"
          cy="32"
          r="1.5"
          fill="currentColor"
          fillOpacity="0.5"
          stroke="none"
        />
        <circle
          cx="23"
          cy="32"
          r="1.5"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="none"
        />

        {/* Perfected Code Syntax: < / > (Centered at Y=46) */}
        <path
          d="M16 42l-4 4 4 4"
          className="transition-transform duration-300 ease-out group-hover:-translate-x-1"
        />
        <path
          d="M24 52l4-12"
          className="transition-transform duration-500 delay-75 ease-out group-hover:rotate-12 origin-center"
        />
        <path
          d="M32 42l4 4-4 4"
          className="transition-transform duration-300 delay-150 ease-out group-hover:translate-x-1"
        />

        {/* Blinking Terminal Cursor */}
        <line
          x1="39"
          y1="50"
          x2="42"
          y2="50"
          strokeWidth="2"
          className="animate-pulse opacity-70"
        />
      </g>

      {/* API / Server Connection Node (Connecting code to browser) */}
      <g className="transition-all duration-700 delay-100 origin-[52px_46px] group-hover:scale-110">
        <circle cx="52" cy="46" r="4" fill="#ffffff" />
        <circle
          cx="52"
          cy="46"
          r="4"
          fill="currentColor"
          fillOpacity="0.1"
          className="group-hover:animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        <circle cx="52" cy="46" r="2" fill="currentColor" stroke="none" />

        {/* Data flow line linking to the browser */}
        <path
          d="M52 42v-4c0-2-2-4-4-4h-4"
          strokeDasharray="3 3"
          strokeOpacity="0.4"
          className="transition-all duration-500 group-hover:stroke-opacity-100 group-hover:-translate-y-1"
        />
      </g>
    </svg>
  );
}

function UIIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transform transition-transform duration-700"
    >
      {/* Background Workspace Grid */}
      <path
        d="M8 8h48M8 16h48M8 24h48"
        strokeOpacity="0.1"
        strokeDasharray="2 2"
      />
      <path
        d="M8 8v48M16 8v48M24 8v48"
        strokeOpacity="0.1"
        strokeDasharray="2 2"
      />

      {/* Design Tool Interface (Slides up on hover) */}
      <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1">
        {/* Sidebar Properties Panel */}
        <rect
          x="8"
          y="12"
          width="12"
          height="40"
          rx="2"
          fill="currentColor"
          fillOpacity="0.05"
        />
        <line x1="11" y1="18" x2="17" y2="18" strokeWidth="1" />
        <line x1="11" y1="22" x2="15" y2="22" strokeWidth="1" />
        <line x1="11" y1="26" x2="17" y2="26" strokeWidth="1" opacity="0.5" />

        {/* Main Canvas Window */}
        <rect x="24" y="12" width="32" height="40" rx="4" fill="#ffffff" />
        <rect
          x="24"
          y="12"
          width="32"
          height="40"
          rx="4"
          fill="currentColor"
          fillOpacity="0.02"
        />

        {/* Wireframe Elements inside Canvas */}
        <rect
          x="28"
          y="16"
          width="24"
          height="12"
          rx="2"
          fill="currentColor"
          fillOpacity="0.1"
          stroke="none"
        />
        <circle cx="34" cy="22" r="3" fill="#ffffff" stroke="none" />
        <line x1="40" y1="20" x2="48" y2="20" strokeWidth="1" />
        <line x1="40" y1="24" x2="45" y2="24" strokeWidth="1" />
      </g>

      {/* Bounding Box / Selection Tool (Scales on hover) */}
      <g className="transition-all duration-700 origin-[36px_40px] group-hover:scale-110">
        <rect
          x="28"
          y="32"
          width="16"
          height="16"
          strokeDasharray="2 2"
          strokeOpacity="0.7"
        />
        <rect x="26" y="30" width="4" height="4" fill="#ffffff" />
        <rect x="42" y="30" width="4" height="4" fill="#ffffff" />
        <rect x="26" y="46" width="4" height="4" fill="#ffffff" />
        <rect x="42" y="46" width="4" height="4" fill="#ffffff" />
      </g>

      {/* Precision Cursor (Moves into the corner node) */}
      <path
        d="M44 44 l 6 14 l -3 -2 l -2 5 l -3 -1 l 2 -5 l -4 -2 z"
        fill="currentColor"
        strokeLinejoin="miter"
        className="transition-all duration-500 ease-out origin-[44px_44px] group-hover:translate-y-2 group-hover:translate-x-2 group-hover:scale-95"
      />
    </svg>
  );
}

function AppIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transform transition-transform duration-700"
    >
      {/* Background Floating Code/Logic Panels */}
      <rect
        x="36"
        y="12"
        width="20"
        height="14"
        rx="3"
        fill="currentColor"
        fillOpacity="0.05"
        className="transition-transform duration-700 ease-out group-hover:translate-x-3 group-hover:-translate-y-2"
      />
      <path
        d="M40 19 h12 M40 23 h8"
        strokeWidth="1"
        strokeOpacity="0.5"
        className="transition-transform duration-700 ease-out group-hover:translate-x-3 group-hover:-translate-y-2"
      />

      {/* Phone Body & Hardware */}
      <g className="transition-transform duration-500 origin-[28px_32px] group-hover:scale-105">
        {/* Hardware Buttons */}
        <line
          x1="14"
          y1="20"
          x2="14"
          y2="26"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="14"
          y1="30"
          x2="14"
          y2="36"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="46"
          y1="24"
          x2="46"
          y2="32"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Phone Chassis */}
        <rect
          x="16"
          y="8"
          width="28"
          height="48"
          rx="6"
          fill="#ffffff"
          strokeWidth="1.5"
        />

        {/* Dynamic Island / Notch */}
        <rect
          x="25"
          y="12"
          width="10"
          height="3"
          rx="1.5"
          fill="currentColor"
          stroke="none"
        />

        {/* App Interface Details */}
        {/* Header Avatar & Lines */}
        <circle
          cx="22"
          cy="20"
          r="3"
          fill="currentColor"
          fillOpacity="0.15"
          stroke="none"
        />
        <line x1="28" y1="19" x2="38" y2="19" />
        <line x1="28" y1="23" x2="34" y2="23" opacity="0.6" />

        {/* Hero Image/Card inside App (Slides up slightly) */}
        <g className="transition-transform duration-500 delay-100 ease-out group-hover:-translate-y-1">
          <rect
            x="20"
            y="28"
            width="20"
            height="12"
            rx="2"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="none"
          />
          {/* Mini image icon inside card */}
          <path d="M20 36 l 6 -4 l 4 3 l 6 -5 l 4 6" strokeOpacity="0.5" />
          <circle
            cx="34"
            cy="31"
            r="1"
            stroke="none"
            fill="currentColor"
            opacity="0.5"
          />
        </g>

        {/* Bottom Tab Bar Nav */}
        <line
          x1="20"
          y1="46"
          x2="40"
          y2="46"
          strokeWidth="1"
          strokeOpacity="0.2"
        />
        <circle
          cx="24"
          cy="49"
          r="1"
          fill="currentColor"
          stroke="none"
          opacity="0.8"
        />
        <circle
          cx="30"
          cy="49"
          r="1"
          fill="currentColor"
          stroke="none"
          opacity="0.4"
        />
        <circle
          cx="36"
          cy="49"
          r="1"
          fill="currentColor"
          stroke="none"
          opacity="0.4"
        />

        {/* iOS Home Indicator */}
        <line x1="26" y1="53" x2="34" y2="53" strokeWidth="2" />
      </g>

      {/* Floating Notification Badge with Checkmark (Ripples and scales) */}
      <g className="origin-[48px_40px]">
        <circle
          cx="48"
          cy="40"
          r="7"
          strokeOpacity="0.3"
          className="group-hover:animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150"
        />
        <circle cx="48" cy="40" r="7" fill="#ffffff" />
        <path
          d="M45 40l2 2 4-4"
          strokeWidth="1.5"
          className="transition-transform duration-300 group-hover:scale-110 origin-center"
        />
      </g>
    </svg>
  );
}

function MarketingIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transform transition-transform duration-700"
    >
      {/* Background grid alignment dots */}
      <path
        d="M12 12h.01M24 12h.01M36 12h.01M48 12h.01"
        strokeWidth="2"
        strokeOpacity="0.25"
        strokeLinecap="round"
      />

      {/* BACKGROUND: The Campaign Dashboard UI */}
      <g className="transition-transform duration-700 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1">
        <rect
          x="6"
          y="16"
          width="34"
          height="32"
          rx="4"
          fill="currentColor"
          fillOpacity="0.02"
          strokeOpacity="0.5"
        />
        <path d="M6 24h34" strokeOpacity="0.5" />
        <circle
          cx="10"
          cy="20"
          r="1.5"
          fill="currentColor"
          stroke="none"
          opacity="0.4"
        />
        <circle
          cx="15"
          cy="20"
          r="1.5"
          fill="currentColor"
          stroke="none"
          opacity="0.2"
        />

        {/* Audience Target Map inside UI (Obscured beautifully by the megaphone) */}
        <g className="transition-transform duration-700 origin-[20px_38px] group-hover:rotate-45">
          <circle
            cx="20"
            cy="38"
            r="5"
            strokeDasharray="2 2"
            strokeOpacity="0.4"
          />
          <circle
            cx="20"
            cy="38"
            r="1.5"
            fill="currentColor"
            opacity="0.4"
            stroke="none"
          />
        </g>
      </g>

      {/* FOREGROUND: The Megaphone (Campaign Outreach) */}
      <g className="transition-transform duration-500 ease-out origin-[16px_32px] group-hover:rotate-[-6deg] group-hover:scale-105">
        {/* Handle (Tucked perfectly behind the cone) */}
        <path
          d="M 22 38 v 7 a 3 3 0 0 0 6 0 v -5"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Main Cone (Mathematically centered at Y=32) */}
        <path
          d="M 16 28 L 36 20 V 44 L 16 36 Z"
          fill="#ffffff"
          strokeWidth="1.5"
        />

        {/* Inner depth/contour line of the cone */}
        <line
          x1="30"
          y1="23"
          x2="30"
          y2="41"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />

        {/* Mouthpiece */}
        <rect
          x="12"
          y="29"
          width="4"
          height="6"
          rx="1"
          fill="currentColor"
          stroke="none"
        />
        <line x1="16" y1="28" x2="16" y2="36" strokeWidth="1.5" />
      </g>

      {/* THE BROADCAST: Soundwaves shaped as a Growth Bar Chart */}
      <g fill="currentColor" stroke="none">
        {/* Bar 1 */}
        <rect
          x="42"
          y="32"
          width="4"
          height="12"
          rx="2"
          className="transition-transform duration-500 origin-[44px_44px] group-hover:scale-y-[1.2]"
        />
        {/* Bar 2 */}
        <rect
          x="48"
          y="24"
          width="4"
          height="20"
          rx="2"
          className="transition-transform duration-500 delay-75 origin-[50px_44px] group-hover:scale-y-[1.1]"
        />
        {/* Bar 3 */}
        <rect
          x="54"
          y="16"
          width="4"
          height="28"
          rx="2"
          className="transition-transform duration-500 delay-150 origin-[56px_44px] group-hover:scale-y-[1.05]"
        />
      </g>

      {/* Trajectory line connecting the megaphone to the highest growth peak */}
      <path
        d="M 38 20 Q 46 14 54 16"
        fill="none"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        strokeOpacity="0.4"
        className="transition-all duration-500 group-hover:stroke-opacity-80 group-hover:-translate-y-1"
      />

      {/* THE CONVERSION: Digital Cursor clicking the highest bar */}
      <g className="transition-transform duration-500 ease-out origin-[56px_12px] group-hover:-translate-y-1 group-hover:-translate-x-1 group-hover:scale-95">
        <path
          d="M 56 12 l 5 12 l -2.5 -1 l -1.5 4 l -2 -1 l 1.5 -4 l -3 -1.5 z"
          fill="#ffffff"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="miter"
        />
      </g>

      {/* Interactive Ripple on click (Triggers at the tip of the highest bar) */}
      <circle
        cx="56"
        cy="16"
        r="6"
        strokeOpacity="0.3"
        fill="none"
        className="group-hover:animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200"
        strokeWidth="1.5"
      />
    </svg>
  );
}

// ---------------------------------------------------------
// Data & Component
// ---------------------------------------------------------

const services = [
  {
    Icon: WebIcon,
    iconBg: "bg-[#F3F0FE] border-[#E8E1FD] text-[#9A85F7]",
    title: "Web Development",
    desc:
      "There are many beautiful things worth developing. It brings in the right places, knowing how to do it.",
    accent: false,
  },
  {
    Icon: UIIcon,
    iconBg: "bg-white/20 border-white/30 backdrop-blur-md text-brand",
    title: "UI/UX Design",
    desc:
      "Create a platform with the best and clearest quality designs that engage users.",
    accent: true,
  },
  {
    Icon: AppIcon,
    iconBg: "bg-[#ECF9F1] border-[#D1F0DE] text-[#5BCB8C]",
    title: "App Development",
    desc:
      "We can convert your company from a traditional company to a modern web-based company.",
    accent: false,
  },
  {
    Icon: MarketingIcon,
    iconBg: "bg-[#FDF7E7] border-[#F8EBCD] text-[#F1C25D]",
    title: "Digital Marketing",
    desc:
      "Grow your online presence and reach your target customers. But first, your job is to fulfill them.",
    accent: false,
  },
];

export function IncludedServices() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
      });

      // Header fade up
      tl.fromTo(
        ".svc-header",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "expo.out" }
      )
        // SVG Underline draw effect
        .fromTo(
          ".services-underline path",
          { strokeDasharray: 200, strokeDashoffset: 200 },
          { strokeDashoffset: 0, duration: 1.2, ease: "power3.out" },
          "-=0.6"
        )
        // Staggered Card Reveal
        .fromTo(
          ".svc-card",
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 1,
            ease: "power3.out",
            clearProps: "all",
          },
          "-=0.8"
        );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto relative overflow-hidden"
    >
      {/* Subtle background dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02] -z-10"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      ></div>

      {/* Section heading */}
      <div className="svc-header text-center mb-20 flex flex-col items-center">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-2 h-2 rounded-full bg-brand"></span>
          <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
            What We Do
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-[#111] leading-tight">
          Our Included{" "}
          <span className="relative inline-block text-brand">
            Services
            <svg
              className="services-underline absolute bottom-0 md:bottom-1 left-0 w-full h-[8px] md:h-[12px] text-brand"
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
      </div>

      {/* Services Grid - Left-Aligned Editorial Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {services.map((s, idx) => (
          <div
            key={idx}
            className={`svc-card group relative rounded-[32px] p-8 h-full flex flex-col text-left transition-all duration-500 cursor-pointer border ${s.accent
                ? "bg-brand text-white border-brand shadow-[0_20px_50px_rgba(232,75,58,0.3)] hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(232,75,58,0.5)]"
                : "bg-white text-[#111] border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:border-gray-200"
              }`}
          >
            {/* Top row: Icon */}
            <div
              className={`w-[72px] h-[72px] rounded-[20px] border flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-105 group-hover:shadow-sm ${s.iconBg}`}
            >
              <div className="scale-[0.8] origin-center flex items-center justify-center">
                <s.Icon />
              </div>
            </div>

            {/* Middle: Content */}
            <div className="flex flex-col gap-4 mb-12">
              <h3 className="font-extrabold text-[22px] tracking-tight leading-snug">
                {s.title}
              </h3>
              <p
                className={`text-[15px] leading-relaxed ${s.accent ? "text-white/85 font-medium" : "text-gray-500"
                  }`}
              >
                {s.desc}
              </p>
            </div>

            {/* Bottom right: Sleek Action Button */}
            <div className="mt-auto flex justify-end">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ease-out transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 ${s.accent
                    ? "bg-white text-brand"
                    : "bg-gray-50 text-brand border border-gray-100 group-hover:bg-brand group-hover:text-white"
                  }`}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <line x1="5" y1="19" x2="19" y2="5"></line>
                  <polyline points="9 5 19 5 19 15"></polyline>
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
