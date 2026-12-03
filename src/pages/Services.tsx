import { useEffect } from 'react'
import { ServicesHero } from '../components/services/ServicesHero'
import { ServicesGrid } from '../components/services/ServicesGrid'
import { ServicesProcess } from '../components/services/ServicesProcess'
import { ServicesCTA } from '../components/services/ServicesCTA'
import { SEO } from '../components/SEO'
import {
  professionalServiceSchema,
  breadcrumbSchema,
  webPageSchema,
  serviceSchema,
  howToSchema,
  SITE_URL,
} from '../utils/seoSchemas'

const workProcessSteps = [
  {
    name: 'Discovery & Strategy',
    text: 'We start with a deep-dive into your business goals, target audience, and competitive landscape to craft a tailored digital strategy.',
  },
  {
    name: 'Design & Prototyping',
    text: 'Our designers create high-fidelity mockups and interactive prototypes. We iterate until every detail matches your vision.',
  },
  {
    name: 'Development & Engineering',
    text: 'We build using modern, scalable technologies focused on performance, Core Web Vitals, SEO, and mobile-first responsiveness.',
  },
  {
    name: 'Testing & Quality Assurance',
    text: 'Rigorous cross-browser testing, performance audits, and accessibility checks before launch.',
  },
  {
    name: 'Launch & Ongoing Support',
    text: 'We deploy, set up analytics, and provide post-launch support and continuous optimization for measurable growth.',
  },
]

export function Services() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="pb-0">
      <SEO
        title="Web Design & Digital Marketing Services"
        description="Explore Lush Software Development's services: custom website design for Delhi startups, app development, and affordable web design in New Delhi to scale your business."
        path="/services"
        keywords="custom website design Delhi startups, affordable web design New Delhi, responsive website design Delhi"
        dateModified="2026-05-19"
        jsonLd={[
          professionalServiceSchema(),
          webPageSchema({
            name: 'Lush Software Development Services — Web Design, App Development & Digital Marketing',
            description:
              "Explore Lush Software Development's services: custom website design for Delhi startups, app development, and affordable web design in New Delhi to scale your business.",
            path: '/services',
            pageType: 'CollectionPage',
            keywords: [
              'custom website design Delhi startups',
              'affordable web design New Delhi',
              'responsive website design Delhi'
            ],
            lastModified: '2026-05-19',
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          serviceSchema({
            name: 'Web Design & Development',
            description:
              'Custom, conversion-focused website design and development using React, Next.js, and modern technologies.',
            url: `${SITE_URL}/services/web-design`,
          }),
          serviceSchema({
            name: 'Mobile App Development',
            description:
              'Native and cross-platform mobile apps for iOS and Android using React Native and Expo.',
            url: `${SITE_URL}/services/mobile-app-development`,
          }),
          serviceSchema({
            name: 'SEO & Digital Marketing',
            description:
              'Data-driven SEO and digital marketing campaigns to rank on Google and drive qualified traffic.',
            url: `${SITE_URL}/services/digital-marketing`,
          }),
          serviceSchema({
            name: 'Brand Identity & Strategy',
            description:
              'We craft distinctive brand personas, from logos to complete brand guidelines.',
            url: `${SITE_URL}/services/brand-identity`,
          }),
          serviceSchema({
            name: 'UI/UX Design',
            description:
              'Research-backed, human-centred design, wireframing, and high-fidelity prototyping.',
            url: `${SITE_URL}/services/ui-ux-design`,
          }),
          howToSchema({
            name: 'How to Work with Lush Software Development on Your Digital Project',
            description:
              'Our proven 5-step process to deliver world-class digital products — from initial discovery to launch and growth.',
            steps: workProcessSteps,
          }),
        ]}
      />
      <ServicesHero />
      <ServicesGrid />
      <ServicesProcess />
      <ServicesCTA />
    </main>
  )
}
