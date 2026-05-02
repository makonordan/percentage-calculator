const BASE = 'https://percentcalc.com'

const TOOLS = [
  'percentage-of',
  'what-percent-of',
  'percentage-change',
  'percentage-increase',
  'percentage-difference',
  'discount-calculator',
  'tip-calculator',
  'tax-calculator',
  'margin-calculator',
  'grade-calculator',
  'ratio-calculator',
]

export default function sitemap() {
  const toolUrls = TOOLS.map((slug) => ({
    url: `${BASE}/tools/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  return [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...toolUrls,
    {
      url: `${BASE}/blog`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}
