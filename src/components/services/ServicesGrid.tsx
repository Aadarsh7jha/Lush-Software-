import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

type ServiceItem = {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  accent: boolean;
  themeColor: string;
  icon: React.ReactNode;
  path?: string;
};

const services: ServiceItem[] = [
  {
    id: "01",
    title: "Brand Identity & Strategy",
    path: "/services/brand-identity",
    desc:
      "We craft distinctive brand personas — from logos and color systems to complete brand guidelines that resonate with your audience and stand the test of time.",
    tags: ["Logo Design", "Brand Guidelines", "Typography", "Color Systems"],
    accent: false,
    themeColor: "#E84B3A",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full transform transition-transform duration-700"
      >
        {/* Background Blueprint / Strategy Alignment Grid */}
        <g strokeOpacity="0.15" strokeWidth="1.5">
          {/* Outer orbital ring */}
          <circle
            cx="32"
            cy="32"
            r="26"
            strokeDasharray="4 4"
            className="transition-transform duration-1000 ease-out origin-center group-hover:rotate-45"
          />
          {/* Inner orbital ring */}
          <circle
            cx="32"
            cy="32"
            r="16"
            strokeDasharray="2 4"
            className="transition-transform duration-1000 ease-out origin-center group-hover:-rotate-90"
          />
          {/* Precise Crosshairs */}
          <path d="M32 4v56M4 32h56" />
        </g>

        {/* Floating measurement/scale markers (Blueprint Reticle) */}
        <path
          d="M8 28v8M56 28v8M28 8h8M28 56h8"
          strokeWidth="1.5"
          strokeOpacity="0.3"
          className="transition-all duration-500 ease-out group-hover:stroke-opacity-80 group-hover:scale-[1.15] origin-center"
        />

        {/* Brand Identity / North Star Mark */}
        <g className="transition-transform duration-700 ease-in-out origin-center group-hover:rotate-90">
          {/* Outer geometric bounding box (Diamond) */}
          <polygon
            points="32,16 48,32 32,48 16,32"
            strokeOpacity="0.4"
            className="transition-transform duration-700 ease-out group-hover:scale-[0.85]"
          />

          {/* The Strategic Core (Sweeping Star created via Quadratic Bézier curves) */}
          <path
            d="M32 12 Q32 32 52 32 Q32 32 32 52 Q32 32 12 32 Q32 32 32 12 Z"
            fill="currentColor"
            fillOpacity="0.1"
            strokeWidth="2"
            className="transition-transform duration-700 ease-out group-hover:scale-110"
          />

          {/* Central Core Element */}
          <circle
            cx="32"
            cy="32"
            r="3"
            fill="currentColor"
            className="transition-transform duration-500 group-hover:scale-150"
          />

          {/* Satellite Data Nodes */}
          <g className="transition-transform duration-700 delay-75 group-hover:scale-110 origin-center">
            <circle cx="32" cy="12" r="2" fill="currentColor" />
            <circle cx="52" cy="32" r="2" fill="currentColor" />
            <circle cx="32" cy="52" r="2" fill="currentColor" />
            <circle cx="12" cy="32" r="2" fill="currentColor" />
          </g>
        </g>
      </svg>
    ),
  },
  {
    id: "02",
    title: "Web Design & Development",
    path: "/services/web-design",
    desc:
      "Pixel-perfect, blazing fast websites built with the latest technologies. We design and develop experiences that convert visitors into loyal customers.",
    tags: ["UI/UX Design", "React / Next.js", "Performance", "SEO"],
    accent: true,
    themeColor: "#ffffff",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full transform transition-transform duration-700"
      >
        {/* Background Architectural Grid (Design System Base) */}
        <g strokeOpacity="0.15">
          <path
            d="M16 0v64M48 0v64"
            strokeDasharray="4 4"
            className="transition-transform duration-1000 group-hover:scale-y-110 origin-center"
          />
          <path d="M0 32h64" strokeDasharray="2 4" />
        </g>

        {/* Backend / Development Layer (Code IDE) */}
        <g className="transition-transform duration-700 ease-out group-hover:translate-x-3 group-hover:-translate-y-4">
          {/* IDE Frame */}
          <rect
            x="22"
            y="10"
            width="34"
            height="28"
            rx="4"
            strokeOpacity="0.4"
            fill="currentColor"
            fillOpacity="0.02"
          />
          <path d="M22 18h34" strokeOpacity="0.4" />
          {/* IDE Code Syntax < / > */}
          <g
            className="transition-all duration-500 delay-100 group-hover:stroke-opacity-100"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          >
            <path
              d="M30 26l-3 4 3 4"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            <path
              d="M40 26l3 4-3 4"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
            <path
              d="M37 24l-4 12"
              className="transition-transform duration-500 origin-center group-hover:rotate-12"
            />
          </g>
        </g>

        {/* Render / Compilation Linking Line (Appears on hover) */}
        <path
          d="M40 38 L24 44"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeOpacity="0.6"
          className="transition-all duration-700 ease-out opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 group-hover:-translate-y-1"
        />

        {/* Frontend / Web Design Layer (Browser UI) */}
        <g className="transition-transform duration-700 ease-out group-hover:-translate-x-3 group-hover:translate-y-2">
          {/* Browser Frame */}
          <rect
            x="8"
            y="24"
            width="34"
            height="28"
            rx="4"
            fill="currentColor"
            fillOpacity="0.05"
            className="transition-all duration-500 group-hover:fill-opacity-10"
          />
          <path d="M8 32h34" strokeWidth="1.5" />
          {/* Browser Controls */}
          <circle cx="14" cy="28" r="1.5" fill="currentColor" stroke="none" />
          <circle
            cx="20"
            cy="28"
            r="1.5"
            fill="currentColor"
            fillOpacity="0.4"
            stroke="none"
          />

          {/* UI Wireframe Elements */}
          {/* Hero Media Block */}
          <rect
            x="14"
            y="38"
            width="10"
            height="10"
            rx="2"
            strokeOpacity="0.8"
            className="transition-transform duration-300 delay-150 group-hover:scale-105 origin-[19px_43px]"
          />
          {/* Typography Lines */}
          <path
            d="M28 40h8M28 46h10"
            strokeWidth="1.5"
            strokeOpacity="0.8"
            className="transition-transform duration-500 group-hover:translate-x-1"
          />
        </g>

        {/* Interactive Precision Cursor */}
        <g className="transition-transform duration-700 ease-out origin-[48px_48px] group-hover:-translate-x-14 group-hover:-translate-y-2 group-hover:-rotate-12">
          <path
            d="M44 42 l 6 14 l -2.5 -1.5 l -2 4 l -2.5 -1 l 2 -4 l -3 -1.5 z"
            fill="currentColor"
            strokeLinejoin="miter"
            className="transition-transform duration-300 delay-200 group-hover:scale-90 origin-[44px_42px]"
          />
        </g>
      </svg>
    ),
  },
  {
    id: "03",
    title: "Mobile App Development",
    path: "/services/mobile-app-development",
    desc:
      "Native and cross-platform mobile apps that delight users on every screen. From ideation to App Store launch, we own every step of the process.",
    tags: ["iOS & Android", "React Native", "Expo", "App Store Launch"],
    accent: false,
    themeColor: "#5BCB8C",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full transform transition-transform duration-700"
      >
        {/* Background Framework / Compilation Grid */}
        <g strokeOpacity="0.15">
          <circle
            cx="32"
            cy="32"
            r="26"
            strokeDasharray="4 4"
            className="transition-transform duration-1000 origin-center group-hover:rotate-90"
          />
          <path d="M32 6v52" strokeDasharray="2 4" />
        </g>

        {/* Phase 1: Ideation & Code (React Native / Expo) */}
        <g className="transition-transform duration-500 ease-out origin-center group-hover:-translate-x-1 group-hover:-translate-y-1">
          <rect
            x="4"
            y="26"
            width="12"
            height="12"
            rx="3"
            fill="currentColor"
            fillOpacity="0.05"
            className="group-hover:animate-pulse"
          />
          <path d="M8 30l-2 2 2 2M12 30l2 2-2 2" strokeWidth="1.5" />
        </g>

        {/* Compilation Data Stream (Connects code to phone) */}
        <path
          d="M16 32h3"
          strokeWidth="1.5"
          strokeOpacity="0.5"
          strokeDasharray="2 2"
          className="transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
        />

        {/* Phase 2: Native Device Rendering */}
        <g className="transition-transform duration-500 origin-center group-hover:scale-[1.05]">
          {/* Device Hardware Frame - Perfectly Centered */}
          <rect
            x="19"
            y="8"
            width="26"
            height="48"
            rx="5"
            fill="currentColor"
            fillOpacity="0.05"
          />
          <path d="M28 14h8" strokeWidth="2.5" />
          <path d="M26 50h12" strokeWidth="1.5" strokeOpacity="0.4" />

          {/* App UI Construction (Assembles inside the screen) */}
          <g className="transition-transform duration-500 delay-75 ease-out group-hover:-translate-y-1">
            <rect
              x="24"
              y="20"
              width="16"
              height="12"
              rx="2"
              fill="currentColor"
              fillOpacity="0.15"
              stroke="none"
            />
            <path
              d="M24 38h10M24 44h12"
              strokeWidth="1.5"
              strokeOpacity="0.8"
            />
          </g>

          {/* Interactive User Touch Ring */}
          <g className="origin-[36px_44px]">
            <circle
              cx="36"
              cy="44"
              r="5"
              strokeOpacity="0.3"
              className="group-hover:animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150"
            />
            <circle
              cx="36"
              cy="44"
              r="1.5"
              fill="currentColor"
              stroke="none"
              className="transition-transform duration-300 group-hover:scale-[1.5]"
            />
          </g>
        </g>

        {/* Phase 3: App Store Launch / Deployment Node */}
        <g className="transition-all duration-700 ease-out origin-[54px_32px] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 scale-75 group-hover:scale-100">
          <circle cx="54" cy="32" r="6" fill="currentColor" fillOpacity="0.1" />
          <path d="M51 32l2 2 3-4" strokeWidth="1.5" />
        </g>

        {/* Deployment Data Stream (Connects phone to App Store) */}
        <path
          d="M45 32h3"
          strokeWidth="1.5"
          strokeOpacity="0.5"
          strokeDasharray="2 2"
          className="transition-all duration-300 delay-100 opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
        />
      </svg>
    ),
  },
  {
    id: "04",
    title: "Digital Marketing",
    path: "/services/digital-marketing",
    desc:
      "Data-driven campaigns that grow your brand, generate qualified leads, and increase ROI. We combine creativity with analytics to make every penny count.",
    tags: ["SEO & SEM", "Social Media", "Content Strategy", "Analytics"],
    accent: false,
    themeColor: "#F1C25D",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full transform transition-transform duration-700"
      >
        {/* Background ROI Growth Chart (Analytics) */}
        <g
          strokeWidth="3"
          strokeOpacity="0.15"
          className="transition-transform duration-700 ease-out origin-bottom group-hover:scale-y-[1.15]"
        >
          <path d="M 6 56 L 22 42 L 34 48 L 54 22" />
          <polyline points="46,22 54,22 54,30" />
        </g>

        {/* Top Right: SEO / Target Audience (Bullseye) */}
        <g className="transition-transform duration-700 origin-[48px_16px] group-hover:scale-110">
          <circle
            cx="48"
            cy="16"
            r="14"
            strokeOpacity="0.2"
            strokeDasharray="4 4"
            className="transition-transform duration-1000 group-hover:rotate-90 origin-[48px_16px]"
          />
          <circle cx="48" cy="16" r="8" fill="currentColor" fillOpacity="0.1" />
          <circle cx="48" cy="16" r="2" fill="currentColor" />

          {/* Precision Targeting Reticle */}
          <path
            d="M48 2v4M48 30v-4M34 16h4M62 16h-4"
            strokeWidth="1.5"
            strokeOpacity="0.6"
            className="transition-transform duration-500 ease-out group-hover:rotate-45 origin-[48px_16px]"
          />
        </g>

        {/* Bottom Left: Social Media / Campaigns (Megaphone) */}
        <g className="transition-transform duration-500 origin-[24px_44px] group-hover:scale-105 group-hover:-translate-y-1 group-hover:translate-x-1">
          {/* Mathematically rotated to point EXACTLY at the center of the target */}
          <g transform="rotate(-45 24 44)">
            {/* Speaker Cone */}
            <path
              d="M12 40 L28 32 V56 L12 48 Z"
              fill="currentColor"
              fillOpacity="0.05"
              className="transition-colors duration-300 group-hover:fill-opacity-10"
            />
            {/* Hardware Back Cap */}
            <rect x="8" y="38" width="4" height="12" rx="1" />
            {/* Ergonomic Handle */}
            <path d="M18 51 v4 h-6 v-5" strokeWidth="1.5" />

            {/* Emitting Broadcast Waves */}
            <g className="transition-all duration-500 opacity-60 group-hover:opacity-100">
              <path
                d="M34 38 Q38 44 34 50"
                strokeWidth="1.5"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
              <path
                d="M40 34 Q46 44 40 54"
                strokeWidth="1.5"
                className="transition-transform duration-300 delay-75 group-hover:translate-x-2"
              />
            </g>
          </g>
        </g>

        {/* The Conversion Path (Connecting Megaphone to Target) */}
        <path
          d="M 34 34 L 40 28"
          strokeWidth="2"
          strokeDasharray="2 4"
          strokeOpacity="0.6"
          className="transition-all duration-500 group-hover:stroke-dashoffset-8 group-hover:stroke-opacity-100"
        />

        {/* Floating Lead / Data Nodes */}
        <circle
          cx="37"
          cy="31"
          r="2.5"
          fill="currentColor"
          className="transition-transform duration-500 delay-100 group-hover:scale-150 origin-[37px_31px]"
        />
        <circle
          cx="28"
          cy="38"
          r="1.5"
          fill="currentColor"
          stroke="none"
          className="transition-transform duration-500 delay-150 group-hover:scale-150 origin-[28px_38px]"
        />

        {/* Lead Captured / Success Animation on Target */}
        <g className="origin-[48px_16px]">
          <circle
            cx="48"
            cy="16"
            r="14"
            strokeOpacity="0.4"
            className="group-hover:animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150"
          />
        </g>
      </svg>
    ),
  },
  {
    id: "05",
    title: "UI/UX Design",
    path: "/services/ui-ux-design",
    desc:
      "Research-backed, human-centred design. We map user journeys, build wireframes, and craft high-fidelity prototypes that teams love to build and users love to use.",
    tags: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    accent: false,
    themeColor: "#9A85F7",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full transform transition-transform duration-700"
      >
        {/* Background Design System Grid */}
        <path
          d="M4 4h56v56H4z"
          strokeOpacity="0.1"
          strokeDasharray="4 4"
          className="transition-transform duration-1000 origin-center group-hover:scale-[1.03]"
        />

        {/* Phase 1: UX / User Journey Mapping (Background Layer) */}
        <g
          strokeOpacity="0.3"
          strokeDasharray="2 3"
          className="transition-transform duration-700 ease-out group-hover:translate-x-1"
        >
          <path d="M10 32h12" />
          <path d="M22 32v-12h8" />
          <path d="M22 32v12h8" />
        </g>

        {/* UX Nodes (Wireframe flow points) */}
        <g className="transition-transform duration-700 delay-75 group-hover:scale-105 origin-[10px_32px]">
          <circle
            cx="10"
            cy="32"
            r="2.5"
            fill="currentColor"
            stroke="none"
            className="group-hover:animate-pulse"
          />
          <rect
            x="30"
            y="16"
            width="8"
            height="8"
            rx="2"
            strokeDasharray="2 2"
            strokeOpacity="0.5"
          />
          <rect
            x="30"
            y="40"
            width="8"
            height="8"
            rx="2"
            strokeDasharray="2 2"
            strokeOpacity="0.5"
          />
        </g>

        {/* Phase 2: UI / High-Fidelity Prototype (Foreground Layer) */}
        {/* Lifts up and snaps into focus on hover */}
        <g className="transition-transform duration-700 ease-out group-hover:-translate-x-2 group-hover:-translate-y-2">
          {/* Main UI Card */}
          <rect
            x="28"
            y="14"
            width="30"
            height="36"
            rx="4"
            fill="currentColor"
            fillOpacity="0.05"
            className="transition-all duration-500 group-hover:fill-opacity-10"
          />

          {/* High-Fidelity App Hero / Image Block */}
          <rect
            x="32"
            y="18"
            width="22"
            height="10"
            rx="2"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="none"
            className="transition-transform duration-500 origin-center group-hover:scale-[1.02]"
          />

          {/* Typography / Content Structure */}
          <path
            d="M32 34h18M32 40h12"
            strokeWidth="1.5"
            strokeOpacity="0.7"
            className="transition-transform duration-500 delay-100 group-hover:translate-x-1"
          />

          {/* Interactive CTA Button */}
          <rect
            x="32"
            y="44"
            width="10"
            height="4"
            rx="2"
            strokeOpacity="0.8"
            className="transition-all duration-300 delay-150 group-hover:stroke-opacity-100 group-hover:fill-currentColor"
          />
        </g>

        {/* Phase 3: User Testing & Interaction (The Cursor) */}
        {/* Cursor mathematically calculated to swoop from corner to exactly hit the CTA button (x=37, y=46) */}
        <g className="transition-transform duration-500 ease-out origin-[52px_52px] group-hover:-translate-x-[13px] group-hover:translate-y-[2px]">
          <path
            d="M50 44 l 5.5 13.5 l -2.5 -1.5 l -2 4 l -2 -1 l 2 -4 l -3 -1.5 z"
            fill="currentColor"
            strokeLinejoin="miter"
            strokeWidth="1.5"
            className="transition-transform duration-300 delay-200 origin-[50px_44px] group-hover:scale-90"
          />

          {/* Click Ripple Effect precisely on the button */}
          <circle
            cx="37"
            cy="46"
            r="6"
            strokeOpacity="0.4"
            strokeWidth="1.5"
            className="opacity-0 group-hover:animate-ping group-hover:opacity-100 transition-opacity duration-300 delay-[250ms]"
          />
        </g>
      </svg>
    ),
  },
];

export function ServicesGrid() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      });

      tl.fromTo(
        ".sg-header",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "expo.out" }
      )
        .fromTo(
          ".sg-underline path",
          { strokeDasharray: 300, strokeDashoffset: 300 },
          { strokeDashoffset: 0, duration: 1.2, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ".sg-card",
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.1,
            duration: 1,
            ease: "expo.out",
            clearProps: "transform",
          },
          "-=0.8"
        );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto"
    >
      {/* Header */}
      <div className="sg-header flex flex-col items-center text-center mb-20">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-2 h-2 rounded-full bg-brand" />
          <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
            Full Service Suite
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111] leading-tight max-w-3xl">
          Everything you need to{" "}
          <span className="text-brand relative inline-block">
            scale.
            <svg
              className="sg-underline absolute bottom-0 md:bottom-1 left-0 w-full h-[8px] md:h-[12px] text-brand"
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

      {/* Bento Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((svc) => {
          const className = `sg-card group rounded-[32px] md:rounded-[40px] p-8 md:p-10 flex flex-col h-full border cursor-pointer transition-all duration-500 relative overflow-hidden block ${
            svc.accent
              ? "bg-[#111] text-white border-transparent shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
              : "bg-white text-[#111] border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:border-gray-200"
          }`;

          const content = (
            <>
              {/* Accent card glow */}
              {svc.accent && (
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-brand/20 via-transparent to-transparent opacity-60 pointer-events-none group-hover:scale-110 transition-transform duration-700" />
              )}

              {/* Top Row: Icon & Number */}
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div
                  className="w-16 h-16 rounded-[20px] flex items-center justify-center shrink-0 p-3.5 transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundColor: svc.accent
                      ? "rgba(255,255,255,0.1)"
                      : `${svc.themeColor}15`,
                    color: svc.themeColor,
                  }}
                >
                  {svc.icon}
                </div>
                <span
                  className={`text-sm font-black tracking-[0.2em] transition-colors duration-500 ${
                    svc.accent
                      ? "text-white/20 group-hover:text-white/40"
                      : "text-gray-200 group-hover:text-gray-300"
                  }`}
                >
                  {svc.id}
                </span>
              </div>

              {/* Title + Desc */}
              <div className="flex flex-col gap-4 mb-8 flex-grow relative z-10">
                <h3
                  className={`text-2xl xl:text-3xl font-black tracking-tight ${
                    svc.accent ? "text-white" : "text-[#111]"
                  }`}
                >
                  {svc.title}
                </h3>
                <p
                  className={`text-[15px] leading-relaxed ${
                    svc.accent ? "text-gray-400 font-medium" : "text-gray-500"
                  }`}
                >
                  {svc.desc}
                </p>
              </div>

              {/* Footer: Tags & CTA */}
              <div className="mt-auto flex flex-col xl:flex-row xl:items-end justify-between gap-6 relative z-10">
                {/* Dynamic Monochromatic Tags */}
                <div className="flex flex-wrap gap-2">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-lg transition-all duration-300"
                      style={{
                        backgroundColor: svc.accent
                          ? "rgba(255,255,255,0.05)"
                          : `${svc.themeColor}10`,
                        color: svc.accent ? "#a1a1aa" : svc.themeColor,
                        border: `1px solid ${
                          svc.accent
                            ? "rgba(255,255,255,0.1)"
                            : `${svc.themeColor}20`
                        }`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* PERFECTED Animated CTA Button */}
                <div
                  className={`relative w-12 h-12 rounded-full shrink-0 flex items-center overflow-hidden transition-all duration-500 ease-out group-hover:w-[120px] ${
                    svc.accent
                      ? "bg-brand text-white"
                      : "bg-gray-50 border border-gray-100 text-[#111] group-hover:bg-[#111] group-hover:text-white"
                  }`}
                >
                  <span className="absolute left-5 text-[11px] font-bold tracking-widest uppercase whitespace-nowrap opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    Explore
                  </span>

                  {/* Arrow is securely pinned to the right side so it never jumps */}
                  <div className="absolute right-0 w-12 h-12 flex items-center justify-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </div>
              </div>
            </>
          );

          if (svc.path) {
            return (
              <Link key={svc.id} to={svc.path} className={className}>
                {content}
              </Link>
            );
          }

          return (
            <div key={svc.id} className={className}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
