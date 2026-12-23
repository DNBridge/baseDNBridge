'use client'

import { Analytics } from '@vercel/analytics/next'

const PRIVATE_PATHS = ['/admin', '/internal']

// Mide las visitas del sitio público, sin contar las del panel interno
export default function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const { pathname } = new URL(event.url)
        return PRIVATE_PATHS.some((path) => pathname.startsWith(path)) ? null : event
      }}
    />
  )
}
