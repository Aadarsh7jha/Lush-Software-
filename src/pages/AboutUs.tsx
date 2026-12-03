import { useEffect } from 'react'
import { AboutHero } from '../components/about/AboutHero'
import { AboutStory } from '../components/about/AboutStory'
import { AboutVision } from '../components/about/AboutVision'
import { AboutTeam } from '../components/about/AboutTeam'
import { AboutCTA } from '../components/about/AboutCTA'
import { SEO } from '../components/SEO'
import { organizationSchema, breadcrumbSchema, webPageSchema } from '../utils/seoSchemas'
import { SITE_URL } from '../utils/seoSchemas'

export function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="pb-20">
      <SEO
        title="About Us — Creative Digital Agency in New Delhi"
        description="Learn about Lush Software Development — our mission, talented team, and commitment to helping brands worldwide grow through creative web design, app development, and digital marketing."
        path="/about"
        keywords="about Lush Software Development, New Delhi digital agency, creative agency team India, web design experts Delhi, digital marketing specialists Delhi NCR"
        dateModified="2026-05-19"
        datePublished="2024-01-01"
        jsonLd={[
          organizationSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
          webPageSchema({
            name: 'About Lush Software Development — Creative Digital Agency',
            description: 'Learn about Lush Software Development, our mission, talented team, and commitment to helping brands worldwide.',
            path: '/about',
            pageType: 'AboutPage',
            keywords: ['about Lush Software Development', 'digital agency Delhi', 'creative agency New Delhi'],
            lastModified: '2026-05-19',
            datePublished: '2024-01-01',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            '@id': `${SITE_URL}/about/#webpage`,
            name: 'About Lush Software Development',
            description:
              'Learn about Lush Software Development, our mission, talented team, and commitment to helping brands worldwide grow through creative web design and digital marketing.',
            url: `${SITE_URL}/about`,
            mainEntity: {
              '@type': 'Organization',
              name: 'Lush Software Development',
              url: SITE_URL,
              foundingDate: '2024',
              foundingLocation: {
                '@type': 'Place',
                name: 'New Delhi, Delhi, India',
              },
              numberOfEmployees: {
                '@type': 'QuantitativeValue',
                value: 10,
              },
              description:
                'Premium creative agency specializing in web design, digital marketing, app development, and branding.',
              knowsAbout: [
                'Web Design',
                'App Development',
                'Digital Marketing',
                'SEO',
                'Branding',
                'E-Commerce',
              ],
            },
          },
        ]}
      />
      <AboutHero />
      <AboutStory />
      <AboutVision />
      <AboutTeam />
      <AboutCTA />
    </main>
  )
}
