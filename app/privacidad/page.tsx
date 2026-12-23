import type { Metadata } from 'next'
import LegalContent from '@/components/LegalContent'
import { privacyPage } from '@/config/legal'
import { absoluteUrl, buildPageMetadata } from '@/config/seo'

export const metadata: Metadata = buildPageMetadata({
  title: privacyPage.metaTitle,
  description: privacyPage.metaDescription,
  url: absoluteUrl(privacyPage.path),
})

export default function PrivacyPage() {
  return <LegalContent page={privacyPage} />
}
