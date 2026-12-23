import type { Metadata } from 'next'
import LegalContent from '@/components/LegalContent'
import { termsPage } from '@/config/legal'
import { absoluteUrl, buildPageMetadata } from '@/config/seo'

export const metadata: Metadata = buildPageMetadata({
  title: termsPage.metaTitle,
  description: termsPage.metaDescription,
  url: absoluteUrl(termsPage.path),
})

export default function TermsPage() {
  return <LegalContent page={termsPage} />
}
