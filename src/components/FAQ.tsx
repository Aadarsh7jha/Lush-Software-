import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export type FAQItem = {
  question: string;
  answer: string;
}

interface FAQProps {
  faqs?: FAQItem[];
  heading?: string;
  highlightText?: string;
  subtitle?: string;
  contactEmail?: string;
}

const defaultFaqs: FAQItem[] = [
  {
    question: "How much does it cost to build a business website in Delhi?",
    answer: "Website design costs in Delhi range from ₹9,999 for a basic business website to ₹50,000+ for custom enterprise solutions. Lush Software Development's web design packages include blazing-fast performance, mobile-first design, and on-page SEO as standard deliverables.",
  },
  {
    question: "What is the best digital marketing agency in Delhi NCR?",
    answer: "Lush Software Development is one of Delhi NCR's top digital marketing agencies, offering Google Ads, Meta Ads, SEO, content marketing, and social media management. We serve businesses across New Delhi, Noida, Gurugram, and Faridabad with ROI-driven campaigns.",
  },
  {
    question: "Do you provide local SEO services for Delhi businesses?",
    answer: "Yes, we specialize in local SEO for Delhi NCR. We optimize your Google Business Profile, build local citations, and target geo-specific long-tail keywords to help you rank for searches like 'web design company in New Delhi'. Clients typically see results in 3–6 months.",
  },
  {
    question: "How long does it take to build a website in Delhi?",
    answer: "A standard business website takes 2–4 weeks. An e-commerce website takes 4–8 weeks. Custom enterprise applications may take 8–16 weeks. We follow a 5-phase process: Discovery, Design, Development, Testing, and Launch — with regular milestone check-ins.",
  },
  {
    question: "Can we meet in person for a project consultation in New Delhi?",
    answer: "Yes! Our consultants are available for in-person meetings across New Delhi and Delhi NCR. We also offer free 30-minute virtual consultations. Reach us at support.eternovatech@gmail.com or call +91 79999 99477.",
  },
  {
    question: "Can you build an e-commerce website for my Delhi business?",
    answer: "Absolutely. We build high-performance Shopify and WooCommerce stores for Delhi businesses starting at ₹23,999. Packages include product management, Razorpay/PayU payment integration, GST-compliant invoicing, SEO optimization, and mobile-first design.",
  },
  {
    question: "What SEO services do you offer for businesses in New Delhi?",
    answer: "Our SEO services include: technical audits, on-page optimization, local SEO for Google Maps, keyword research for Delhi-specific searches, link building, Google Business Profile optimization, and Core Web Vitals optimization — with monthly ranking reports.",
  },
  {
    question: "What makes Lush Software Development different from other web design companies in Delhi?",
    answer: "We combine world-class design with engineering excellence and data-driven marketing — most agencies only do one well. Our websites score 90+ on Lighthouse, load in under 2 seconds, and are pre-optimized for Google rankings. We track ROI from day one.",
  },
]

export function FAQ({ 
  faqs = defaultFaqs, 
  heading = "Frequently Asked", 
  highlightText = "Questions",
  subtitle = "Couldn't find the answers you were looking for? We'd be happy to help!",
  contactEmail = "support.eternovatech@gmail.com"
}: FAQProps) {
  const ref = useRef<HTMLElement>(null)
  const answerRefs = useRef<(HTMLDivElement | null)[]>([])
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".faq-heading",
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" }
        }
      )
      gsap.fromTo(".faq-item",
        { x: 50, opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" }
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  const toggle = (i: number) => {
    const el = answerRefs.current[i]
    if (!el) return

    if (openIndex === i) {
      // Close
      gsap.to(el, { height: 0, opacity: 0, duration: 0.3, ease: "power2.in" })
      setOpenIndex(null)
    } else {
      // Close previous
      if (openIndex !== null && answerRefs.current[openIndex]) {
        gsap.to(answerRefs.current[openIndex]!, { height: 0, opacity: 0, duration: 0.25 })
      }
      // Open new
      gsap.set(el, { height: "auto" })
      const h = el.offsetHeight
      gsap.fromTo(el, { height: 0, opacity: 0 }, { height: h, opacity: 1, duration: 0.4, ease: "power2.out" })
      setOpenIndex(i)
    }
  }

  return (
    <section ref={ref} className="py-20 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-14">

        {/* Left heading */}
        <div className="faq-heading w-full lg:w-[38%] flex-shrink-0">
          <p className="text-brand text-xs font-bold uppercase tracking-[0.25em] mb-3">FAQ's</p>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mb-6 text-[#111]">
            {heading}<br />
            <span className="text-brand inline-block">
              {highlightText}
            </span>
          </h2>
          <p className="text-sm text-gray-500 max-w-xs mb-4">
            {subtitle}
          </p>
          <a href={`mailto:${contactEmail}`} className="text-brand text-sm font-semibold hover:underline">
            {contactEmail}
          </a>
        </div>

        {/* Right accordion */}
        <div className="w-full space-y-3">
          {faqs.map((f, i) => (
            <div
              key={i}
              className={`faq-item border rounded-2xl overflow-hidden transition-colors duration-300 ${openIndex === i ? "border-brand/30 bg-white" : "border-gray-200 bg-white hover:border-gray-300"
                }`}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-semibold text-sm text-[#111]">{f.question}</span>
                {/* Chevron */}
                <span className={`flex-shrink-0 ml-4 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 ${openIndex === i ? "bg-brand border-brand text-white rotate-180" : "border-gray-200 text-gray-400"
                  }`}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
              <div
                ref={(el) => { answerRefs.current[i] = el }}
                className="overflow-hidden"
                style={{ height: 0, opacity: 0 }}
              >
                <p className="px-6 pb-5 text-sm text-gray-500 leading-relaxed">{f.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
