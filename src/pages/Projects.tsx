import { useEffect } from 'react'
import { ProjectsHero } from '../components/projects/ProjectsHero'
import { ProjectsGrid } from '../components/projects/ProjectsGrid'
import { ProjectsStats } from '../components/projects/ProjectsStats'
import { ProjectsCTA } from '../components/projects/ProjectsCTA'
import { SEO } from '../components/SEO'
import { organizationSchema, breadcrumbSchema, webPageSchema, itemListSchema, SITE_URL } from '../utils/seoSchemas'

const portfolioItems = [
  {
    name: 'Premium E-Commerce Platform',
    description: 'High-performance Shopify store with custom design and blazing-fast load times for a fashion brand.',
    url: `${SITE_URL}/projects`,
    image: `${SITE_URL}/agensy-design.webp`,
  },
  {
    name: 'SaaS Dashboard & Landing Page',
    description: 'Conversion-optimized landing page and admin dashboard for a B2B SaaS product.',
    url: `${SITE_URL}/projects`,
  },
  {
    name: 'Brand Identity & Website',
    description: 'Complete brand identity redesign with a premium website for a boutique consulting firm.',
    url: `${SITE_URL}/projects`,
  },
  {
    name: 'Digital Marketing Campaign',
    description: 'Multi-channel digital marketing campaign achieving 300% ROI for a healthcare startup.',
    url: `${SITE_URL}/projects`,
  },
]

export function Projects() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="pb-0">
      <SEO
        title="Our Projects — Portfolio of Award-Winning Digital Work"
        description="Explore Lush Software Development's portfolio of web design, branding, and app development projects. See how we help New Delhi businesses scale online."
        path="/projects"
        keywords="Lush Software Development portfolio, web design portfolio Delhi, digital marketing case studies, app development portfolio, branding projects New Delhi"
        dateModified="2026-05-19"
        jsonLd={[
          organizationSchema(),
          webPageSchema({
            name: 'Lush Software Development Portfolio — Award-Winning Digital Projects',
            description:
              'Explore Lush Software Development\'s portfolio of web design, branding, and app development projects. See how we help New Delhi businesses scale online.',
            path: '/projects',
            pageType: 'CollectionPage',
            keywords: ['portfolio', 'case studies', 'web design projects Delhi', 'digital marketing New Delhi'],
            lastModified: '2026-05-19',
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/projects' },
          ]),
          itemListSchema({
            name: 'Lush Software Development Portfolio',
            description:
              'Award-winning web design, branding, and digital marketing projects by Lush Software Development.',
            url: `${SITE_URL}/projects`,
            items: portfolioItems,
          }),
        ]}
      />
      <ProjectsHero />
      <ProjectsGrid />
      <ProjectsStats />
      <ProjectsCTA />
    </main>
  )
}
