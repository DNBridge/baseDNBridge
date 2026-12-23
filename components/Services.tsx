'use client'

import { services } from '@/config/content'
import Link from 'next/link'
import { servicePagePath, servicePages } from '@/config/servicePages'
import Icon from './ui/Icon'
import SectionHeader from './ui/SectionHeader'
import AnimatedSection from './ui/AnimatedSection'

export default function Services() {
  return (
    <section id="servicios" className="section-dark py-14 md:py-32">
      <div className="absolute inset-0 bg-mesh-dark pointer-events-none" />

      <div className="container-custom relative z-10">
        <AnimatedSection>
          <SectionHeader
            dark
            badge="Servicios"
            title={
              <>
                Soluciones integrales de{' '}
                <span className="gradient-text">desarrollo</span>
              </>
            }
            subtitle="Desde MVPs hasta plataformas en producción: web, mobile, APIs, cloud y productos propios para distintos tipos de negocio."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {services.map((service, index) => (
            <AnimatedSection
              key={service.title}
              delay={index * 100}
              className={index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <div
                className={`glass-card-dark flex items-start gap-4 p-4 md:block md:p-8 h-full group ${
                  index === 0 ? 'lg:row-span-1 bg-gradient-to-br from-primary-blue/10 to-accent-violet/5' : ''
                }`}
              >
                <div className="flex shrink-0 items-start justify-between md:mb-5">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white/10 flex items-center justify-center
                    group-hover:bg-primary-blue/20 transition-all duration-500 group-hover:scale-110">
                    <Icon name={service.icon} className="text-primary-blue w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <span className="hidden md:block text-white/20 text-4xl font-bold group-hover:text-primary-blue/30 transition-colors duration-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 className="text-base md:text-xl font-bold mb-1 md:mb-3 text-white group-hover:text-primary-blue transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-white/60 leading-snug md:leading-relaxed text-sm">{service.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <nav aria-label="Más sobre nuestros servicios" className="mt-8 md:mt-12">
          <ul className="flex flex-col md:flex-row md:justify-center gap-4 md:gap-10">
            {servicePages.map((page) => (
              <li key={page.slug}>
                <Link
                  href={servicePagePath(page)}
                  className="inline-flex items-center font-semibold text-white hover:text-brand-blue transition-colors"
                >
                  {page.label}
                  <Icon name="fas fa-arrow-right" className="ml-2 w-4 h-4 text-accent-orange" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
