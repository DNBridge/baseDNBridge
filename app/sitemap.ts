import type { MetadataRoute } from 'next'
import { absoluteUrl, seoConfig } from '@/config/seo'
import { servicePagePath, servicePages } from '@/config/servicePages'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: seoConfig.siteUrl },
    ...servicePages.map((page) => ({ url: absoluteUrl(servicePagePath(page)) })),
  ]
}
