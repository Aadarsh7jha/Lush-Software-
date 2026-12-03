import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const pricingPlans = [
  {
    name: "Budget-Friendly Website",
    idealFor: "A clean, mobile-friendly website to establish your online presence and capture leads.",
    price: "₹9,999",
    period: "starting price",
    description: "",
    features: [
      "Up to 5 custom pages",
      "Mobile-First Responsive Design",
      "Direct WhatsApp & enquiry form integration",
      "Basic on-page SEO & speed optimization",
      "2 rounds of design revisions",
      "Delivery in 48 hours",
    ],
    isPopular: false,
    buttonText: "Discuss Your Budget",
    serviceType: "Web Design",
  },
  {
    name: "E-commerce Website",
    idealFor: "A complete online storefront built for smooth shopping and higher conversions.",
    price: "₹23,999",
    period: "starting price",
    description: "",
    features: [
      "Up to 15 pages + product catalog setup",
      "Payment gateway (UPI, Cards, NetBanking) & shipping setup",
      "Mobile-optimized cart & fast checkout",
      "3 rounds of revisions",
      "Delivery in 4–6 days",
    ],
    isPopular: true,
    buttonText: "Get a Website Quote",
    serviceType: "Web Design",
  },
  {
    name: "Custom Solution",
    idealFor: "Tailored web platforms, booking systems, or workflows built around your operations.",
    price: "Let's talk",
    period: "custom quote",
    description: "",
    features: [
      "Custom scope & page architecture",
      "Custom features, dashboards & API integrations",
      "Performance & security optimization",
      "Dedicated milestone reviews",
      "Delivery in 7–14 days",
    ],
    isPopular: false,
    buttonText: "Discuss Your Project",
    serviceType: "Custom Development",
  },
  {
    name: "App Development",
    idealFor: "A custom Android, iOS, or web application engineered around your users and goals.",
    price: "₹73,999",
    period: "starting price",
    description: "",
    features: [
      "End-to-end UI/UX design & app architecture",
      "Android / iOS / Cross-platform build",
      "Admin panel & backend API integration",
      "Milestone-based testing & revisions",
      "Delivery in 2–4 weeks",
    ],
    isPopular: false,
    buttonText: "Discuss App Development",
    serviceType: "App Development",
  },
];

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      tl.fromTo(
        ".pricing-header",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "expo.out" }
      ).fromTo(
        ".pricing-underline path",
        { strokeDasharray: 200, strokeDashoffset: 200 },
        { strokeDashoffset: 0, duration: 1.2, ease: "power3.out" },
        "-=0.6"
      );

      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: index * 0.1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
            },
            clearProps: "all",
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-24 relative overflow-hidden">
      {/* Background dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 relative z-10">

        {/* Section Header */}
        <div className="pricing-header text-center mb-12 md:mb-16 xl:mb-20 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-brand" />
            <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
              Transparent Pricing
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-[#111] leading-tight">
            Plans built for your{" "}
            <span className="relative inline-block text-brand">
              growth
              <svg
                className="pricing-underline absolute bottom-0 md:bottom-1 left-0 w-full h-[8px] md:h-[12px] text-brand"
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

        {/* 4 Equal Pricing Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 xl:gap-5 2xl:gap-6">
          {pricingPlans.map((plan, index) => (
            <div key={plan.name} className="relative group/card">
              {plan.isPopular && (
                <div className="absolute -inset-2 bg-gradient-to-r from-brand to-orange-400 blur-xl opacity-20 z-0 rounded-[40px] transition-opacity duration-500 group-hover/card:opacity-40" />
              )}
              <div
                ref={(el) => { cardsRef.current[index] = el; }}
                className={`relative h-full flex flex-col rounded-[28px] p-6 xl:p-5 2xl:p-7 transition-transform duration-500 hover:-translate-y-2 border cursor-default z-10 ${
                  plan.isPopular
                    ? "bg-[#111] text-white border-[#111] shadow-[0_20px_50px_rgba(0,0,0,0.2)] scale-[1.02]"
                    : "bg-white text-[#111] border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:border-gray-200"
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand text-white px-5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em] shadow-[0_8px_20px_rgba(232,75,58,0.3)]">
                    Most Popular
                  </div>
                )}

                {/* Plan Info */}
                <div className="mb-6">
                  <h3 className={`text-lg xl:text-xl 2xl:text-xl font-black tracking-tight mb-1 ${plan.isPopular ? "text-white" : "text-[#111]"}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-[11px] xl:text-xs 2xl:text-xs leading-relaxed mb-5 ${plan.isPopular ? "text-gray-400" : "text-gray-500"}`}>
                    {plan.idealFor}
                  </p>

                  <div className="flex items-baseline gap-1 flex-wrap">
                    <span className={`text-3xl xl:text-[34px] 2xl:text-4xl font-black ${plan.isPopular ? "text-white" : "text-[#111]"}`}>
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-xs mt-1 text-gray-400">
                    {plan.period}
                  </p>
                  <p className={`mt-4 text-sm leading-relaxed ${plan.isPopular ? "text-gray-300" : "text-gray-600"}`}>
                    {plan.description}
                  </p>
                </div>

                {/* Features */}
                <div className="flex-grow">
                  <div className={`h-px w-full mb-5 ${plan.isPopular ? "bg-white/10" : "bg-gray-100"}`} />
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 transition-transform duration-300 group-hover/card:translate-x-1"
                        style={{ transitionDelay: `${i * 50}ms` }}
                      >
                        <div className={`mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-colors duration-300 ${
                          plan.isPopular
                            ? "bg-brand/20 text-brand group-hover/card:bg-brand group-hover/card:text-white"
                            : "bg-gray-100 text-gray-400 group-hover/card:text-brand"
                        }`}>
                          <Check size={12} strokeWidth={3} />
                        </div>
                        <span className={`text-[13px] xl:text-sm 2xl:text-sm font-medium leading-tight ${plan.isPopular ? "text-gray-300" : "text-gray-600 group-hover/card:text-gray-900"}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <Link
                  to={`/contact?plan=${encodeURIComponent(plan.name)}&service=${encodeURIComponent(plan.serviceType)}`}
                  className={`w-full group/btn px-5 py-3.5 rounded-full font-black tracking-widest uppercase text-xs text-center flex items-center justify-between transition-all duration-300 mt-auto ${
                    plan.isPopular
                      ? "bg-brand text-white hover:bg-white hover:text-brand shadow-[0_8px_20px_rgba(232,75,58,0.3)]"
                      : "bg-[#111] text-white hover:bg-brand shadow-xl"
                  }`}
                >
                  <span>{plan.buttonText}</span>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover/btn:rotate-45 ${
                    plan.isPopular
                      ? "bg-white/20 group-hover/btn:bg-brand/10"
                      : "bg-white/20 group-hover/btn:bg-white group-hover/btn:text-brand"
                  }`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
