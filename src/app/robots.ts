import type { MetadataRoute } from 'next'

const siteUrl = process.env.ROBOTS_SITE_URL ?? ''

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/', '/private/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
