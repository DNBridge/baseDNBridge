import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import Icon from '@/components/ui/Icon'
import { JsonLd } from '@/components/JsonLd'
import { buildServicePageJsonLd } from '@/lib/seo/json-ld'
import { absoluteUrl, buildPageMetadata } from '@/config/seo'
import { servicePagePath, servicePages } from '@/config/servicePages'

interface ServicePageProps {
  readonly params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }))
}

async function findPage(params: ServicePageProps['params']) {
  const { slug } = await params
  const page = servicePages.find((item) => item.slug === slug)
  if (!page) notFound()
  return page
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const page = await findPage(params)
  return buildPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    url: absoluteUrl(servicePagePath(page)),
  })
}

export default async function ServicePage({ params }: ServicePageProps) {
  const page = await findPage(params)
  const otherPages = servicePages.filter((item) => item.slug !== page.slug)

  return (
    <>
      <JsonLd data={buildServicePageJsonLd(page)} />
      <main className="overflow-x-hidden">
        <Header />

        <section className="section-dark pt-36 pb-16 md:pt-44 md:pb-24">
          <div className="absolute inset-0 bg-mesh-dark pointer-events-none" />
          <div className="container-custom relative z-10">
            <div className="mx-auto max-w-3xl">
              <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-white/60">
                <Link href="/" className="hover:text-white transition-colors">
                  Inicio
                </Link>
                <span className="mx-2" aria-hidden>
                  /
                </span>
                <span>{page.label}</span>
              </nav>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{page.title}</h1>
              <p className="text-lg md:text-xl text-[#E8E8FF]/80 leading-relaxed">{page.intro}</p>
            </div>
          </div>
        </section>

        <div className="section-light py-16 md:py-24">
          <div className="container-custom relative z-10">
            <div className="mx-auto max-w-3xl space-y-14">
              {page.sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-2xl md:text-3xl font-bold mb-5 text-primary-dark">
                    {section.title}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mb-4 text-lg text-dark-gray leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                  {section.items && (
                    <ul className="space-y-3">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-lg text-primary-dark">
                          <Icon name="fas fa-check" className="text-accent-orange w-4 h-4 mt-1.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.link && (
                    <a
                      href={section.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-lg font-semibold text-primary-blue hover:underline"
                    >
                      {section.link.label}
                      <Icon name="fas fa-arrow-right" className="ml-2 w-4 h-4" />
                    </a>
                  )}
                </section>
              ))}

              <section>
                <h2 className="text-2xl md:text-3xl font-bold mb-5 text-primary-dark">
                  Preguntas frecuentes
                </h2>
                <dl className="space-y-6">
                  {page.faqs.map((faq) => (
                    <div key={faq.question}>
                      <dt className="text-lg font-bold mb-1 text-primary-dark">{faq.question}</dt>
                      <dd className="text-lg text-dark-gray leading-relaxed">{faq.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <nav aria-label="Otros servicios">
                <h2 className="text-xl font-bold mb-3 text-primary-dark">También te puede servir</h2>
                <ul className="space-y-2">
                  {otherPages.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={servicePagePath(item)}
                        className="text-lg font-semibold text-primary-blue hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <CTA />
        <Footer />
      </main>
      <WhatsAppButton />
    </>
  )
}
