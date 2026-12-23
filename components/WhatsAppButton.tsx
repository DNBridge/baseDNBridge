import { companyConfig } from '@/config/company'
import SocialIcon from './ui/SocialIcon'

const MESSAGE = 'Hola, vi la página de DNBridge y quiero hacerles una consulta.'

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${companyConfig.whatsapp}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 min-w-14 items-center justify-center gap-2 rounded-full
        bg-[#25D366] text-primary-dark font-bold shadow-lg shadow-primary-dark/30 transition-transform duration-300
        hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-primary-blue lg:px-5"
    >
      <SocialIcon name="fab fa-whatsapp" className="w-7 h-7" />
      <span className="hidden lg:inline">WhatsApp</span>
    </a>
  )
}
