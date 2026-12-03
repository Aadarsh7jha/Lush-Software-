export const SITE_URL = 'https://eternovatech.com'
export const SITE_NAME = 'Lush Software Development'
export const SITE_PHONE = '+91 79999 99477'
export const SITE_EMAIL = 'support.eternovatech@gmail.com'
export const SITE_ADDRESS = {
  streetAddress: 'R-254, Greater Kailash-1',
  postalCode: '110048',
  locality: 'New Delhi',
  region: 'Delhi',
  regionCode: 'DL',
  country: 'IN',
  countryName: 'India',
}

// ─── Core Entity Schemas ─────────────────────────────────────────────────────

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: 'Lush Software Development',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: `${SITE_URL}/logo.png`,
      contentUrl: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
      caption: 'Lush Software Development — Premium Digital Agency New Delhi',
    },
    image: `${SITE_URL}/og-home.png`,
    description: 'Lush Software Development is a premium digital agency based in New Delhi, India. We specialize in web design, mobile app development, digital marketing, local SEO for Delhi businesses, branding, and e-commerce solutions. Founded in 2024, we help startups, SMEs, and enterprises build high-converting digital presences.',
    foundingDate: '2024',
    foundingLocation: {
      '@type': 'Place',
      name: 'New Delhi, Delhi, India',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'New Delhi',
        addressRegion: 'Delhi',
        addressCountry: 'IN',
      },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'New Delhi',
      addressRegion: 'DL',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.6139,
      longitude: 77.2090,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE_PHONE,
        contactType: 'customer service',
        email: SITE_EMAIL,
        availableLanguage: ['English', 'Hindi'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
        areaServed: 'IN',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE_EMAIL,
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: [
      'https://www.instagram.com/lush_softwaredevelopment/',
    ],
    knowsAbout: [
      'Web Design',
      'Web Development',
      'React Development',
      'Next.js Development',
      'Mobile App Development',
      'React Native Development',
      'Digital Marketing',
      'Search Engine Optimization',
      'Local SEO Delhi',
      'Google Ads Management',
      'Social Media Marketing',
      'Branding & Identity Design',
      'E-Commerce Development',
      'Shopify Development',
      'WooCommerce Development',
      'UI/UX Design',
      'Conversion Rate Optimization',
    ],
    areaServed: [
      { '@type': 'City', name: 'New Delhi', sameAs: 'https://www.wikidata.org/wiki/Q1353' },
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Gurugram' },
      { '@type': 'City', name: 'Faridabad' },
      { '@type': 'City', name: 'Greater Noida' },
      { '@type': 'State', name: 'Delhi', sameAs: 'https://www.wikidata.org/wiki/Q1507' },
      { '@type': 'Country', name: 'India', sameAs: 'https://www.wikidata.org/wiki/Q668' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'United Arab Emirates' },
    ],
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      value: 10,
    },
    slogan: 'Crafting digital experiences that scale.',
    priceRange: '₹₹–₹₹₹',
    currenciesAccepted: 'INR, USD',
    paymentAccepted: 'Bank Transfer, UPI, PayPal, Credit Card',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
  }
}

export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: 'Premium creative agency — web design, digital marketing, app development, and branding based in New Delhi, India.',
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-US',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    alternateName: ['Lush Software Development Delhi', 'Lush Software Development', 'Lush Software Development Digital Agency'],
    url: SITE_URL,
    image: [
      `${SITE_URL}/og-home.png`,
      `${SITE_URL}/hero_img-new2.png`,
    ],
    logo: `${SITE_URL}/logo.png`,
    description: 'Lush Software Development is a premium web design and digital marketing agency based in New Delhi, India. We build high-performance websites, mobile apps, and run ROI-focused digital marketing campaigns for businesses across Delhi NCR and worldwide.',
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    priceRange: '₹₹–₹₹₹',
    currenciesAccepted: 'INR, USD',
    paymentAccepted: 'Bank Transfer, UPI, PayPal, Credit Card',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'R-254, Greater Kailash-1',
      // Using a fake/placeholder street address (e.g. 'New Delhi') fails
      // Google's LocalBusiness validation. Only include real, verifiable fields.
      addressLocality: 'New Delhi',
      addressRegion: 'DL',
      postalCode: '110048',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.6139,
      longitude: 77.2090,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    hasMap: 'https://maps.google.com/?q=New+Delhi,+Delhi,+India',
    sameAs: [
      'https://www.instagram.com/lush_softwaredevelopment/',
    ],
    serviceArea: [
      { '@type': 'City', name: 'New Delhi', containedIn: { '@type': 'State', name: 'Delhi' } },
      { '@type': 'City', name: 'Noida', containedIn: { '@type': 'State', name: 'Uttar Pradesh' } },
      { '@type': 'City', name: 'Gurugram', containedIn: { '@type': 'State', name: 'Haryana' } },
      { '@type': 'City', name: 'Faridabad', containedIn: { '@type': 'State', name: 'Haryana' } },
      { '@type': 'City', name: 'Greater Noida', containedIn: { '@type': 'State', name: 'Uttar Pradesh' } },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Web Design Delhi',
      'Digital Marketing Delhi',
      'App Development Delhi NCR',
      'SEO Services New Delhi',
      'Branding Agency Delhi',
      'E-Commerce Website Development Delhi',
      'UI UX Design Delhi',
      'Shopify Development New Delhi',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Agency Services Delhi NCR',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Design & Development Delhi', url: `${SITE_URL}/services` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mobile App Development Delhi', url: `${SITE_URL}/services` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO Services New Delhi', url: `${SITE_URL}/services` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Digital Marketing Delhi NCR', url: `${SITE_URL}/services` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mobile App Development Delhi', url: `${SITE_URL}/services/mobile-app-development`, price: '45000', priceCurrency: 'INR' } },
      ],
    },
  }
}

export function faqPageSchema(faqs: Array<{ question: string; answer: string }>, path = '/') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    // NOTE: @id is path-scoped so each page has a unique FAQ entity.
    // A static @id like '/#faq' on every page causes entity ID conflicts
    // when Google processes multiple pages simultaneously.
    '@id': `${SITE_URL}${path}#faq`,
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  }
}

export function professionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_NAME,
    url: `${SITE_URL}/services`,
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    description: 'We offer web design, app development, SEO, branding, and digital marketing services for businesses across India and worldwide.',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Agency Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Web Design & Development',
            description: 'Custom, conversion-focused website design and development using React, Next.js, and modern technologies.',
            url: `${SITE_URL}/services`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Mobile App Development',
            description: 'Native and cross-platform mobile application development for iOS and Android.',
            url: `${SITE_URL}/services`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Digital Marketing',
            description: 'Data-driven digital marketing campaigns for measurable growth.',
            url: `${SITE_URL}/services`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Branding & Identity',
            description: 'Strategic brand identity design including logos, color systems, and brand guidelines.',
            url: `${SITE_URL}/services`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'SEO',
            description: 'Technical, on-page, and off-page SEO to rank on the first page of Google.',
            url: `${SITE_URL}/services`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Web & App Development',
            description: 'High-performance websites and mobile apps engineered for scale and conversion.',
            url: `${SITE_URL}/services/web-design`,
          },
          price: '21999',
          priceCurrency: 'INR',
        },
      ],
    },
  }
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Page & Content Schemas
// ─────────────────────────────────────────────────────────────────────────────

/**
 * WebPage schema — for inner pages (About, Services, Projects, Contact).
 * Helps Google understand page type, author, and content purpose.
 */
export function webPageSchema(opts: {
  name: string
  description: string
  path: string
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'ItemPage'
  keywords?: string[]
  lastModified?: string
  datePublished?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.pageType ?? 'WebPage',
    '@id': `${SITE_URL}${opts.path}/#webpage`,
    name: opts.name,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    ...(opts.keywords ? { keywords: opts.keywords.join(', ') } : {}),
    ...(opts.lastModified ? { dateModified: opts.lastModified } : {}),
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-US',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '[data-speakable]'],
    },
  }
}

/**
 * Service schema — individual service rich result.
 */
export function serviceSchema(opts: {
  name: string
  description: string
  url?: string
  price?: string
  priceCurrency?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url ?? `${SITE_URL}/services`,
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    areaServed: {
      '@type': 'Place',
      name: 'Worldwide',
    },
    ...(opts.price
      ? {
          offers: {
            '@type': 'Offer',
            price: opts.price,
            priceCurrency: opts.priceCurrency ?? 'INR',
          },
        }
      : {}),
    serviceType: opts.name,
  }
}

/**
 * reviewSchema — Review entities attached to a Service entity.
 *
 * FIXES APPLIED (Google Rich Results validator — 2 errors resolved):
 *
 *  FIX 1 — "Multiple reviews without aggregateRating object" (CRITICAL):
 *    When a Service/Product has multiple Review items, Google REQUIRES an
 *    aggregateRating sibling field summarising those reviews. Without it,
 *    the entire review block is disqualified from rich results.
 *    Solution: dynamically compute aggregateRating from the reviews array.
 *
 *  FIX 2 — "Nested object can't contain 'itemReviewed' field" (WARNING):
 *    itemReviewed is only valid on a STANDALONE top-level Review node.
 *    When Review is already nested inside a parent entity via the 'review'
 *    array, the parent IS the reviewed item — adding itemReviewed inside
 *    creates an invalid circular/nesting conflict that Google rejects.
 *    Solution: remove itemReviewed from all nested Review objects entirely.
 */
export function reviewSchema(
  reviews: Array<{
    author: string
    reviewBody: string
    ratingValue: number
    datePublished?: string
  }>,
  opts: {
    serviceName?: string
    serviceDescription?: string
    serviceUrl?: string
  } = {}
) {
  const serviceName = opts.serviceName ?? 'Web Design & Digital Marketing Services'
  const serviceDescription =
    opts.serviceDescription ??
    'Premium web design, mobile app development, SEO, and digital marketing services for businesses in Delhi NCR and worldwide.'
  const serviceUrl = opts.serviceUrl ?? `${SITE_URL}/services`

  // FIX 1 — Compute aggregateRating from reviews (required when >1 review)
  const totalRating = reviews.reduce((sum, r) => sum + r.ratingValue, 0)
  const avgRating   = reviews.length > 0 ? (totalRating / reviews.length).toFixed(1) : '5.0'

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description: serviceDescription,
    url: serviceUrl,
    provider: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    // FIX 1 — aggregateRating REQUIRED when multiple reviews are present
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avgRating,
      reviewCount: String(reviews.length),
      bestRating: '5',
      worstRating: '1',
    },
    review: reviews.map(r => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: r.author,
      },
      reviewBody: r.reviewBody,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: String(r.ratingValue),
        bestRating: '5',
        worstRating: '1',
      },
      ...(r.datePublished ? { datePublished: r.datePublished } : {}),
      // FIX 2 — itemReviewed REMOVED from nested Review nodes.
      // When Review is already inside a parent Service's 'review' array,
      // the parent IS the itemReviewed. Adding it here creates an invalid
      // nesting conflict ("nested object can't contain itemReviewed field").
    })),
  }
}


/**
 * HowTo schema — enables HowTo rich results for process/step pages.
 */
export function howToSchema(opts: {
  name: string
  description: string
  steps: Array<{ name: string; text: string }>
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: opts.name,
    description: opts.description,
    step: opts.steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.name,
      text: step.text,
    })),
    supplier: { '@id': `${SITE_URL}/#organization` },
  }
}

/**
 * ItemList schema — for portfolio/projects collection pages.
 */
export function itemListSchema(opts: {
  name: string
  description: string
  url: string
  items: Array<{ name: string; description: string; url?: string; image?: string }>
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      description: item.description,
      ...(item.url ? { url: item.url } : {}),
      ...(item.image
        ? { image: { '@type': 'ImageObject', url: item.image } }
        : {}),
    })),
  }
}

/**
 * WebApplication schema — for PWA signal.
 */
export function webApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE_NAME,
    url: SITE_URL,
    description: 'Lush Software Development — Premium Web Design & Digital Marketing Agency. Available as a Progressive Web App.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
  }
}

/**
 * AggregateRating schema — shows star ratings in search results.
 * Use this once you have verifiable reviews (Google Reviews, Clutch, etc.)
 * Note: Only add real ratings — Google penalizes fake/fabricated ratings.
 */
export function aggregateRatingSchema(opts: {
  ratingValue: number   // e.g. 4.9
  reviewCount: number   // e.g. 47
  bestRating?: number   // default 5
  worstRating?: number  // default 1
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(opts.ratingValue),
      reviewCount: String(opts.reviewCount),
      bestRating: String(opts.bestRating ?? 5),
      worstRating: String(opts.worstRating ?? 1),
    },
  }
}

/**
 * VideoObject schema — for video content / showreel.
 * Enables video rich results in Google Search.
 */
export function videoObjectSchema(opts: {
  name: string
  description: string
  thumbnailUrl: string
  uploadDate: string
  duration?: string       // ISO 8601 duration, e.g. "PT2M30S"
  contentUrl?: string     // Direct video URL if self-hosted
  embedUrl?: string       // YouTube/Vimeo embed URL
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: opts.name,
    description: opts.description,
    thumbnailUrl: opts.thumbnailUrl,
    uploadDate: opts.uploadDate,
    publisher: { '@id': `${SITE_URL}/#organization` },
    ...(opts.duration ? { duration: opts.duration } : {}),
    ...(opts.contentUrl ? { contentUrl: opts.contentUrl } : {}),
    ...(opts.embedUrl ? { embedUrl: opts.embedUrl } : {}),
  }
}

/**
 * SiteLinks SearchBox — triggers Google's search box within your site listing.
 */
export function sitelinksSearchBoxSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: SITE_URL,
    potentialAction: [
      {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    ],
  }
}

/**
 * Person schema — for founding team members. Builds E-E-A-T and author authority.
 * Helps AI systems attribute content to verified human entities.
 */
export function personSchema(opts: {
  name: string
  jobTitle: string
  description?: string
  url?: string
  image?: string
  sameAs?: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person-${opts.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: opts.name,
    jobTitle: opts.jobTitle,
    ...(opts.description ? { description: opts.description } : {}),
    url: opts.url ?? SITE_URL,
    ...(opts.image ? { image: { '@type': 'ImageObject', url: opts.image } } : {}),
    worksFor: { '@id': `${SITE_URL}/#organization` },
    ...(opts.sameAs ? { sameAs: opts.sameAs } : {}),
    knowsAbout: ['Web Design', 'Digital Marketing', 'SEO', 'App Development'],
  }
}

/**
 * AggregateOffer schema — for service pricing overview.
 */
export function serviceAggregateOfferSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Digital Agency Services by Lush Software Development',
    description: 'Web design, digital marketing, app development, SEO, and branding services for businesses in Delhi NCR and worldwide.',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [
      { '@type': 'City', name: 'New Delhi' },
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Gurugram' },
      { '@type': 'Country', name: 'India' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Lush Software Development Service Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Basic Web Design Package',
          description: 'Professional business website design starting at ₹9,999',
          price: '9999',
          priceCurrency: 'INR',
          itemOffered: { '@type': 'Service', name: 'Web Design Delhi', url: `${SITE_URL}/services` },
        },
        {
          '@type': 'Offer',
          name: 'Mobile App Development Package',
          description: 'Full-featured native or cross-platform mobile apps starting at ₹45,000',
          price: '45000',
          priceCurrency: 'INR',
          itemOffered: { '@type': 'Service', name: 'Mobile App Development Delhi', url: `${SITE_URL}/services/mobile-app-development` },
        },
      ],
    },
  }
}

/**
 * Knowledge Graph — connects all entities in a single @graph for the homepage.
 * This is the modern, recommended way to help Google's Knowledge Graph index entities.
 * AI search engines and Google use this to build a connected entity graph about Lush Software Development.
 */
export function knowledgeGraphSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...organizationSchema(),
        '@context': undefined,
      },
      {
        ...webSiteSchema(),
        '@context': undefined,
      },
      {
        ...localBusinessSchema(),
        '@context': undefined,
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: 'Lush Software Development — Premium Web Design & Digital Marketing Agency in New Delhi',
        description: 'Lush Software Development is New Delhi\'s top-rated digital agency specializing in web design, digital marketing, mobile app development, and local SEO for Delhi NCR businesses.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/og-home.png`,
          width: 1200,
          height: 630,
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.hero-headline', '[data-speakable]'],
        },
        inLanguage: 'en-US',
        datePublished: '2024-01-01',
        dateModified: '2026-05-23',
        publisher: { '@id': `${SITE_URL}/#organization` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }],
        },
      },
    ].map(item => { const { '@context': _context, ...rest } = item as Record<string, unknown>; void _context; return rest }),
  }
}

// ─── BlogPosting / Article Schema (International-level) ──────────────────────
export function blogPostingSchema(post: {
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  author: string
  tags: string[]
  readTime: string
  createdAt: string
  updatedAt?: string
  metaTitle?: string
  metaDescription?: string
}) {
  const url = `${SITE_URL}/blog/${post.slug}`
  const wordCount = post.content.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}/#article`,
    headline: post.metaTitle || post.title,
    name: post.title,
    description: post.metaDescription || post.excerpt,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${url}/#webpage`,
      url,
      name: post.metaTitle || post.title,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      inLanguage: 'en',
      // NOTE: breadcrumb is intentionally NOT nested here.
      // Embedding a BreadcrumbList inside a WebPage node creates a nesting
      // conflict in Google's Rich Results validator. Breadcrumb must be
      // emitted as a SEPARATE top-level schema object alongside BlogPosting.
    },
    image: {
      '@type': 'ImageObject',
      url: post.coverImage || `${SITE_URL}/og-home.png`,
      width: 1200,
      height: 630,
    },
    author: {
      '@type': 'Person',
      name: post.author || 'Lush Software Development Team',
      url: `${SITE_URL}/about`,
      worksFor: { '@id': `${SITE_URL}/#organization` },
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon.png`,
        width: 512,
        height: 512,
      },
    },
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    keywords: post.tags.join(', '),
    articleSection: post.tags[0] || 'Digital Marketing',
    wordCount,
    timeRequired: post.readTime,
    inLanguage: 'en',
    contentLocation: {
      '@type': 'Place',
      name: 'New Delhi, India',
      sameAs: 'https://www.wikidata.org/wiki/Q1353',
    },
    about: post.tags.map(tag => ({ '@type': 'Thing', name: tag })),
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    copyrightHolder: { '@id': `${SITE_URL}/#organization` },
    copyrightYear: new Date(post.createdAt).getFullYear(),
  }
}

// ─── Blog Listing Page Schema ─────────────────────────────────────────────────
export function blogListingSchema(posts: Array<{ title: string; slug: string; excerpt: string; createdAt: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_URL}/blog/#blog`,
    name: 'Lush Software Development Blog — Digital Marketing & Web Design Insights',
    description: "Expert articles on web design, SEO, digital marketing, e-commerce, and app development from Lush Software Development — New Delhi's leading digital agency.",
    url: `${SITE_URL}/blog`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
    about: [
      { '@type': 'Thing', name: 'Web Design' },
      { '@type': 'Thing', name: 'Digital Marketing' },
      { '@type': 'Thing', name: 'SEO' },
      { '@type': 'Thing', name: 'App Development' },
    ],
    blogPost: posts.map(p => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      description: p.excerpt,
      datePublished: p.createdAt,
    })),
  }
}

// ─── FAQ Schema ───────────────────────────────────────────────────────────────
export function faqSchemaFromArray(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  }
}

// ─── Corporation Schema (International B2B Authority) ────────────────────────
export function corporationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    '@id': `${SITE_URL}/#corporation`,
      name: SITE_NAME,
      legalName: 'Lush Software Development',
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
    description: 'Lush Software Development is a technology company providing premium web design, digital marketing, mobile app development, and e-commerce solutions to businesses globally, headquartered in New Delhi, India.',
    foundingDate: '2024',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'New Delhi',
      addressRegion: 'DL',
      postalCode: '110048',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_PHONE,
      contactType: 'customer service',
      email: SITE_EMAIL,
      // NOTE: contactOption 'TollFree' removed — only applicable to
      // actual toll-free numbers. Private business lines must not
      // declare contactOption per schema.org ContactPoint spec.
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [
      'https://www.instagram.com/lush_softwaredevelopment/',
    ],
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    subOrganization: { '@id': `${SITE_URL}/#localbusiness` },
  }
}
