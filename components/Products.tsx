import { products } from '@/config/content'
import Icon from './ui/Icon'
import SectionHeader from './ui/SectionHeader'
import AnimatedSection from './ui/AnimatedSection'
import ProductCarousel from './ProductCarousel'

export default function Products() {
  return (
    <section id="productos" className="section-light py-14 md:py-32">
      <div className="absolute inset-0 bg-mesh-light pointer-events-none" />

      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeader
            badge="Nuestros productos"
            title={
              <>
                Software propio,{' '}
                <span className="gradient-text">hecho por nosotros</span>
              </>
            }
            subtitle="Diseñamos, desarrollamos y mantenemos nuestros propios sistemas. Esa misma experiencia la ponemos en tu proyecto."
          />
        </AnimatedSection>

        <div className="space-y-6">
          {products.map((product) => (
            <AnimatedSection key={product.name}>
              <article className="bg-white/70 border border-white/60 rounded-2xl shadow-lg shadow-primary-dark/5 p-5 md:p-10">
                <div className={product.slides ? 'grid gap-8 lg:grid-cols-2 lg:gap-12' : ''}>
                  <div>
                    <span
                      className={`inline-block px-3 py-1 mb-4 rounded-full text-xs font-semibold text-white ${
                        product.status === 'live' ? 'bg-primary-blue' : 'bg-dark-gray'
                      }`}
                    >
                      {product.statusLabel}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2 text-primary-dark">
                      {product.name}
                    </h3>
                    <p className="font-semibold text-primary-blue mb-4">{product.tagline}</p>
                    <p className="text-dark-gray leading-relaxed">{product.description}</p>
                  </div>

                  {product.highlights.length > 0 && (
                    <div className="flex flex-col items-start lg:justify-end">
                      <ul className="space-y-3">
                        {product.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-3 text-primary-dark">
                            <Icon name="fas fa-check" className="text-accent-orange w-4 h-4 mt-1" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                      {product.url && (
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary inline-flex items-center mt-6"
                        >
                          {product.linkLabel}
                          <Icon name="fas fa-arrow-right" className="ml-2 w-4 h-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {product.slides && (
                  <div className="mt-10">
                    <ProductCarousel
                      slides={product.slides}
                      productName={product.name}
                      note={product.slidesNote}
                    />
                  </div>
                )}
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
