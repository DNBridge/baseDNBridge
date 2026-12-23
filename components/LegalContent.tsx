import Header from './Header'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import type { LegalPage } from '@/config/legal'

// Resalta los datos que faltan completar, escritos entre corchetes dobles
function LegalText({ children }: { readonly children: string }) {
  return children.split(/(\[\[.+?\]\])/).map((part, index) =>
    part.startsWith('[[') ? (
      <mark key={index} className="bg-accent-yellow px-1 font-semibold text-primary-dark">
        {part.slice(1, -1)}
      </mark>
    ) : (
      part
    ),
  )
}

export default function LegalContent({ page }: { readonly page: LegalPage }) {
  return (
    <>
      <main className="overflow-x-hidden">
        <Header />

        <section className="section-dark pt-36 pb-12 md:pt-44 md:pb-16">
          <div className="absolute inset-0 bg-mesh-dark pointer-events-none" />
          <div className="container-custom relative z-10">
            <div className="mx-auto max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{page.title}</h1>
              <p className="text-lg text-[#E8E8FF]/80 leading-relaxed">{page.intro}</p>
              <p className="mt-4 text-sm text-white/60">Última actualización: {page.updatedAt}</p>
            </div>
          </div>
        </section>

        <div className="section-light py-12 md:py-20">
          <div className="container-custom relative z-10">
            <div className="mx-auto max-w-3xl space-y-10">
              {page.sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-xl md:text-2xl font-bold mb-3 text-primary-dark">
                    {section.title}
                  </h2>
                  {section.items && !section.paragraphs?.[0]?.endsWith(':') && (
                    <LegalList items={section.items} />
                  )}
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mb-3 text-dark-gray leading-relaxed">
                      <LegalText>{paragraph}</LegalText>
                    </p>
                  ))}
                  {section.items && section.paragraphs?.[0]?.endsWith(':') && (
                    <LegalList items={section.items} />
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>

        <Footer />
      </main>
      <WhatsAppButton />
    </>
  )
}

function LegalList({ items }: { readonly items: string[] }) {
  return (
    <ul className="mb-3 list-disc space-y-2 pl-5 text-dark-gray leading-relaxed">
      {items.map((item) => (
        <li key={item}>
          <LegalText>{item}</LegalText>
        </li>
      ))}
    </ul>
  )
}
