import type { MetadataRoute } from 'next'
import { siteUrl } from '../../next-sitemap.config.cjs'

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
