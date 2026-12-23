import Link from 'next/link'
import { companyConfig } from '@/config/company'
import { servicePagePath, servicePages } from '@/config/servicePages'
import { brandConfig } from '@/config/brand'
import { privacyPage, termsPage } from '@/config/legal'
import Icon from './ui/Icon'
import SocialIcon from './ui/SocialIcon'
import BrandLogo from './BrandLogo'

const FOOTER_LINKS = {
  servicios: [
    ...servicePages.map((page) => ({ label: page.label, href: servicePagePath(page) })),
    { label: 'Todos los servicios', href: '/#servicios' },
    { label: 'Productos propios', href: '/#productos' },
  ],
  empresa: [
    { label: 'Sobre Nosotros', href: '/#nosotros' },
    { label: 'Tecnologías', href: '/#tecnologias' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Contacto', href: '/#contacto' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-10 md:pt-16 pb-24 border-t border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 md:gap-10 mb-8 md:mb-12">
          <div className="col-span-2 md:col-span-1 flex flex-col items-start">
            <Link
              href="/"
              className="inline-flex -my-1 mb-1 transition-transform duration-300 hover:scale-105"
              aria-label="Volver al inicio"
            >
              {/* El logo tiene mucho margen transparente: en el celular se recorta */}
              <BrandLogo className={`max-md:-ml-10 max-md:!h-20 max-md:!w-56 max-md:!object-cover ${brandConfig.logo.footerClassName}`} />
            </Link>
            <p className="text-white/50 mb-6 leading-relaxed text-sm max-w-xs mt-2 md:-mt-1">
              Productos propios y proyectos a medida para distintos sectores e industrias.
            </p>
            <div className="flex gap-3">
              {[
                { icon: 'fab fa-linkedin-in' as const, label: 'LinkedIn', url: companyConfig.socialMedia.linkedin },
                { icon: 'fab fa-twitter' as const, label: 'X', url: companyConfig.socialMedia.twitter },
                { icon: 'fab fa-github' as const, label: 'GitHub', url: companyConfig.socialMedia.github },
                { icon: 'fab fa-instagram' as const, label: 'Instagram', url: companyConfig.socialMedia.instagram },
              ]
                .filter((s) => s.url)
                .map((social) => (
                  <a
                    key={social.icon}
                    href={social.url!}
                    aria-label={`DNBridge en ${social.label}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center
                      transition-all duration-300 hover:bg-primary-blue/20 hover:border-primary-blue/40 hover:-translate-y-1"
                  >
                    <SocialIcon name={social.icon} className="text-white/70 w-4 h-4" />
                  </a>
                ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">Servicios</h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.servicios.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-primary-blue transition-all duration-300 text-sm inline-flex items-center gap-1 hover:translate-x-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">Empresa</h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.empresa.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-primary-blue transition-all duration-300 text-sm inline-flex items-center gap-1 hover:translate-x-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${companyConfig.email}`}
                  className="text-white/60 hover:text-primary-blue transition-colors text-sm inline-flex items-center gap-2"
                >
                  <Icon name="fas fa-envelope" className="text-primary-blue/60 w-4 h-4" />
                  {companyConfig.email}
                </a>
              </li>
              <li className="space-y-2">
                <a
                  href={`tel:${companyConfig.phone.replace(/\s/g, '')}`}
                  className="text-white/60 hover:text-primary-blue transition-colors text-sm inline-flex items-center gap-2"
                >
                  <Icon name="fas fa-phone" className="text-primary-blue/60 w-4 h-4" />
                  {companyConfig.phone}
                </a>
                <p className="text-white/60 text-sm flex items-start gap-2">
                  <Icon name="fas fa-map-marker-alt" className="text-primary-blue/60 w-4 h-4 mt-0.5" />
                  {companyConfig.address}
                </p>
              </li>
              <li className="space-y-2">
                <a
                  href={`tel:${companyConfig.phone2.replace(/\s/g, '')}`}
                  className="text-white/60 hover:text-primary-blue transition-colors text-sm inline-flex items-center gap-2"
                >
                  <Icon name="fas fa-phone" className="text-primary-blue/60 w-4 h-4" />
                  {companyConfig.phone2}
                </a>
                <p className="text-white/60 text-sm flex items-start gap-2">
                  <Icon name="fas fa-map-marker-alt" className="text-primary-blue/60 w-4 h-4 mt-0.5" />
                  {companyConfig.address2}
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} DNBridge. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href={privacyPage.path} className="hover:text-white/70 transition-colors">Política de Privacidad</Link>
            <Link href={termsPage.path} className="hover:text-white/70 transition-colors">Términos de Servicio</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
