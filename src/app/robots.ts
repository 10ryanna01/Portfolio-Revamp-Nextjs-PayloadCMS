import type { MetadataRoute } from 'next'

const siteUrl = process.env.ROBOTS_SITE_URL ?? ''

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/admin/'] },
      { userAgent: 'GPTBot', disallow: '/' },
      { userAgent: ['OAI-SearchBot', 'PerplexityBot', 'ClaudeBot'], allow: '/' },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
