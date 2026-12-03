import { Hero } from '../components/Hero'
import { TrustLogos } from '../components/TrustLogos'
import { IncludedServices } from '../components/IncludedServices'
import { UniqueApproach } from '../components/UniqueApproach'
import { Inspirations } from '../components/Inspirations'
import { WorkProcess } from '../components/WorkProcess'
import { Testimonials } from '../components/Testimonials'
import { CreativeTeams } from '../components/CreativeTeams'
import { Clients } from '../components/Clients'
import { FAQ } from '../components/FAQ'
import { Pricing } from '../components/Pricing'
import { SEO } from '../components/SEO'
import {
  knowledgeGraphSchema,
  faqPageSchema,
  reviewSchema,
  webPageSchema,
  howToSchema,
  serviceAggregateOfferSchema,
} from '../utils/seoSchemas'

// ─── Expanded FAQ data — 10 high-intent, Delhi-targeted questions ─────────────
// Each question targets a specific search intent from Delhi/NCR searchers
const faqData = [
  {
    question: "How much does it cost to build a business website in Delhi?",
    answer: "Website design costs in Delhi range from ₹9,999 for a basic business website to ₹50,000+ for custom enterprise solutions. At Lush Software Development, our web design packages for Delhi startups and businesses include blazing-fast performance, mobile-first design, and on-page SEO as standard. We focus on high ROI to help you rank across Delhi NCR.",
  },
  {
    question: "Do you provide local SEO services for Delhi businesses?",
    answer: "Yes, we specialize in local SEO for Delhi NCR. We optimize your Google Business Profile, build local citations, target geo-specific long-tail keywords, and help you rank higher for searches like 'web design company in New Delhi' or 'digital marketing agency Connaught Place'. Our local SEO clients typically see results within 3–6 months.",
  },
  {
    question: "What is the best digital marketing agency in Delhi NCR?",
    answer: "Lush Software Development is one of Delhi NCR's top digital marketing agencies, offering comprehensive services including Google Ads, Meta Ads, SEO, content marketing, and social media management. We serve startups and established businesses across New Delhi, Noida, Gurugram, and Faridabad with data-driven campaigns that deliver measurable ROI.",
  },
  {
    question: "Can we meet in person for a project consultation in New Delhi?",
    answer: "While our primary operations are digital and we serve clients globally, our consultants are available for in-person meetings across New Delhi and the Delhi NCR region. We also offer free 30-minute virtual consultations. Contact us at support.eternovatech@gmail.com or call +91 79999 99477 to schedule a meeting.",
  },
  {
    question: "How long does it take to build a website in Delhi?",
    answer: "A standard business website typically takes 2–4 weeks. An e-commerce website takes 4–8 weeks. Custom enterprise web applications may take 8–16 weeks. Lush Software Development works on a structured 5-phase process: Discovery, Design, Development, Testing, and Launch — with regular milestone check-ins to keep you informed throughout.",
  },
  {
    question: "Do you help Delhi startups scale their online presence?",
    answer: "We offer end-to-end digital solutions for startups in Delhi, including custom web development, brand identity design, mobile app development, and targeted digital marketing campaigns tailored to the competitive Delhi market. We have helped multiple Delhi NCR startups achieve first-page Google rankings within 6 months.",
  },
  {
    question: "What SEO services do you offer for businesses in New Delhi?",
    answer: "Our SEO services for Delhi businesses include: Technical SEO audits, on-page optimization, local SEO for Google Maps, keyword research for Delhi-specific searches, content strategy, link building, Google Business Profile optimization, and Core Web Vitals optimization. We provide monthly ranking reports and transparent metrics.",
  },
  {
    question: "How much do Google Ads cost for Delhi businesses?",
    answer: "Google Ads costs in Delhi vary by industry and competition. For local service businesses, budgets typically start at ₹15,000–₹30,000 per month. Lush Software Development manages Google Ads campaigns for Delhi businesses with a focus on maximizing ROI — we set up conversion tracking, A/B test ad creatives, and optimize bids to get the most leads from your budget.",
  },
  {
    question: "Can you build an e-commerce website for my Delhi business?",
    answer: "Absolutely. Lush Software Development builds high-performance e-commerce stores on Shopify and WooCommerce for Delhi businesses. Our packages start at ₹23,999 and include product management, payment gateway integration (Razorpay, PayU, PayPal), GST-compliant invoicing, SEO optimization, and a mobile-first design. We have delivered e-commerce solutions for retail, fashion, and food brands across Delhi NCR.",
  },
  {
    question: "What makes Lush Software Development different from other web design companies in Delhi?",
    answer: "Lush Software Development combines world-class design with engineering excellence and data-driven digital marketing — most agencies only do one of these well. Our websites score 90+ on Lighthouse performance tests, load in under 2 seconds, and are pre-optimized for Google rankings. We treat your website as a business tool, not just a digital brochure, and we track ROI from day one.",
  },
]


// ─── Testimonial reviews for Review schema ───────────────────────────────────
const reviewData = [
  {
    author: 'Sarah Jenkins',
    reviewBody:
      "Working with the team was a game-changer. They didn't just build a design; they crafted an experience that directly increased our conversions by 150%.",
    ratingValue: 5,
    datePublished: '2025-03-15',
  },
  {
    author: 'Marcus Chen',
    reviewBody:
      "Design is intelligence made visible. Their unique approach to problem-solving elevated our brand to new heights.",
    ratingValue: 5,
    datePublished: '2025-04-20',
  },
  {
    author: 'Elena Rodriguez',
    reviewBody:
      "A seamless process from start to finish. We're committed to giving brands an edge, and they delivered measurable results within the very first month.",
    ratingValue: 5,
    datePublished: '2025-05-01',
  },
]

// ─── Work process steps for HowTo schema ─────────────────────────────────────
const workProcessSteps = [
  {
    name: 'Discovery & Strategy',
    text: 'We begin with an in-depth discovery session to understand your business goals, target audience, and competitive landscape. We then craft a tailored digital strategy.',
  },
  {
    name: 'Design & Prototyping',
    text: 'Our designers create high-fidelity mockups and interactive prototypes. We iterate based on your feedback until every pixel matches your vision.',
  },
  {
    name: 'Development & Engineering',
    text: 'Our engineers build your product using modern, scalable technologies with a focus on performance, SEO, and mobile-first responsiveness.',
  },
  {
    name: 'Testing & Quality Assurance',
    text: 'We conduct rigorous cross-browser testing, performance audits, and accessibility checks before any code ships to production.',
  },
  {
    name: 'Launch & Growth',
    text: 'We deploy your project and provide dedicated post-launch support, analytics setup, and continuous optimization to drive measurable growth.',
  },
]

export function Home() {
  return (
    <main>
      <SEO
        title="#1 Web Design Agency New Delhi | Lush Software Development"
        noTitleSuffix
        description="Lush Software Development is New Delhi's top-rated web design and digital marketing agency. We build blazing-fast, SEO-optimized websites for startups and businesses across Delhi NCR, Noida, Gurugram, and India."
        path="/"
        keywords="web design agency Delhi, digital marketing company Delhi, website development New Delhi, branding agency Delhi NCR, SEO company Delhi, app development Delhi, e-commerce website Delhi, web design agency Noida, digital marketing Gurugram"
        dateModified="2026-05-23"
        datePublished="2024-01-01"
        jsonLd={[
          knowledgeGraphSchema(),
          faqPageSchema(faqData),
          reviewSchema(reviewData),
          serviceAggregateOfferSchema(),
          howToSchema({
            name: 'How Lush Software Development Delivers Your Digital Project in Delhi',
            description:
              'Our proven 5-step process to deliver world-class digital products for Delhi businesses — from discovery to launch and growth.',
            steps: workProcessSteps,
          }),
          webPageSchema({
            name: 'Lush Software Development — #1 Web Design & Digital Marketing Agency New Delhi',
            description:
              "Lush Software Development is New Delhi's top-rated digital agency. We build blazing-fast, SEO-optimized websites, run data-driven marketing campaigns, and develop mobile apps for businesses across Delhi NCR.",
            path: '/',
            pageType: 'WebPage',
            keywords: [
              'web design agency Delhi',
              'digital marketing company Delhi NCR',
              'website development New Delhi',
              'branding agency Delhi',
              'SEO company New Delhi',
              'mobile app development Delhi',
              'e-commerce website Delhi',
              'web design agency Noida',
              'digital marketing Gurugram',
            ],
            lastModified: '2026-05-23',
            datePublished: '2024-01-01',
          }),
        ]}
      />
      <div data-section="hero" data-section-name="Hero"><Hero /></div>
      <div data-section="trust" data-section-name="Trust Logos"><TrustLogos /></div>
      <div data-section="services" data-section-name="Included Services"><IncludedServices /></div>
      <div data-section="approach" data-section-name="Unique Approach"><UniqueApproach /></div>
      <div data-section="portfolio" data-section-name="Portfolio / Inspirations"><Inspirations /></div>
      <div data-section="process" data-section-name="Work Process"><WorkProcess /></div>
      <div data-section="testimonials" data-section-name="Testimonials"><Testimonials /></div>
      <div data-section="team" data-section-name="Creative Teams"><CreativeTeams /></div>
      <div data-section="pricing" data-section-name="Pricing"><Pricing /></div>
      <div data-section="clients" data-section-name="Clients"><Clients /></div>
      <div data-section="faq" data-section-name="FAQ"><FAQ /></div>
    </main>
  )
}
