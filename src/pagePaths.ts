export const SITE_URL = 'https://juhencleaningservices.ca'

export const DEFAULT_DESCRIPTION =
  'JuHen Cleaning Services — residential, office, and Airbnb cleaning in St. John’s, Mount Pearl, Paradise, and nearby. Book a free estimate.'

export const pageMeta = {
  '/': {
    title: 'JuHen Cleaning Services | House, Office & Airbnb Cleaning',
    description: DEFAULT_DESCRIPTION,
    heading: 'House, office, and Airbnb cleaning.',
    changefreq: 'weekly',
    priority: '1.0',
  },
  '/about': {
    title: 'About | JuHen Cleaning Services',
    description:
      'JuHen is a locally owned cleaning team serving St. John’s, Mount Pearl, Paradise, CBS, Torbay, and nearby.',
    heading: 'Homes and offices that feel looked after.',
    changefreq: 'monthly',
    priority: '0.7',
  },
  '/services': {
    title: 'Services | JuHen Cleaning Services',
    description:
      'Residential, office, Airbnb, and move-in/out cleaning in St. John’s, Mount Pearl, Paradise, CBS, Torbay, and nearby. See what’s included.',
    heading: 'Cleaning for homes, offices, and Airbnbs.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  '/contact': {
    title: 'Contact | JuHen Cleaning Services',
    description:
      'Email JuHen Cleaning Services. We serve St. John’s, Mount Pearl, Paradise, CBS, Torbay, and nearby, and usually reply within one business day.',
    heading: 'Tell us what you need.',
    changefreq: 'monthly',
    priority: '0.8',
  },
  '/faq': {
    title: 'FAQ | JuHen Cleaning Services',
    description:
      'Booking, weekends, what’s included, and how JuHen Cleaning Services works in St. John’s, Mount Pearl, Paradise, and nearby.',
    heading: 'Short answers, less hunting.',
    changefreq: 'monthly',
    priority: '0.7',
  },
  '/privacy': {
    title: 'Privacy Policy | JuHen Cleaning Services',
    description: DEFAULT_DESCRIPTION,
    heading: 'Privacy Policy',
    changefreq: 'yearly',
    priority: '0.3',
  },
  '/cookies': {
    title: 'Cookie Policy | JuHen Cleaning Services',
    description: DEFAULT_DESCRIPTION,
    heading: 'Cookie Policy',
    changefreq: 'yearly',
    priority: '0.3',
  },
  '/terms': {
    title: 'Terms of Use | JuHen Cleaning Services',
    description: DEFAULT_DESCRIPTION,
    heading: 'Terms of Use',
    changefreq: 'yearly',
    priority: '0.3',
  },
  '/estimate': {
    title: 'Estimate | JuHen Cleaning Services',
    description:
      'Get a free cleaning estimate for St. John’s, Mount Pearl, Paradise, CBS, Torbay, and nearby. Pick a preferred date, including weekends.',
    heading: 'Get a free estimate',
    changefreq: 'monthly',
    priority: '0.9',
  },
} as const

export type PagePath = keyof typeof pageMeta

export const pagePaths = Object.keys(pageMeta) as PagePath[]

export function isPagePath(path: string): path is PagePath {
  return Object.hasOwn(pageMeta, path)
}

export function pageUrl(path: PagePath) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}
