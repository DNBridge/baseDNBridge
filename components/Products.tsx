'use client'

import Image from 'next/image'
import { products } from '@/config/content'
import Icon from './ui/Icon'
import SectionHeader from './ui/SectionHeader'
import AnimatedSection from './ui/AnimatedSection'

export default function Products() {
  return (
    <section id="productos" className="section-light py-24 md:py-32">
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
              <article
                className={`glass-card overflow-hidden ${
                  product.image ? 'grid grid-cols-1 lg:grid-cols-5' : ''
                }`}
              >
                <div className={`p-6 md:p-10 ${product.image ? 'lg:col-span-2' : ''}`}>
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

                  {product.highlights.length > 0 && (
                    <ul className="mt-6 space-y-3">
                      {product.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3 text-sm text-primary-dark">
                          <Icon name="fas fa-check" className="text-accent-orange w-4 h-4 mt-0.5" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}

                  {product.url && (
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary inline-flex items-center mt-8"
                    >
                      {product.linkLabel}
                      <Icon name="fas fa-arrow-right" className="ml-2 w-4 h-4" />
                    </a>
                  )}
                </div>

                {product.image && (
                  <div className="lg:col-span-3 flex items-center bg-color-2 p-4 md:p-8">
                    <Image
                      src={product.image.src}
                      alt={product.image.alt}
                      width={product.image.width}
                      height={product.image.height}
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="w-full h-auto rounded-xl border border-white shadow-xl shadow-primary-dark/10"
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
