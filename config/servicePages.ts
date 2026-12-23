import type { FAQItem } from './content'

export interface ServicePage {
  slug: string
  // Texto corto para enlaces y migas de pan
  label: string
  metaTitle: string
  metaDescription: string
  title: string
  intro: string
  sections: {
    title: string
    paragraphs?: string[]
    items?: string[]
    link?: { label: string; href: string }
  }[]
  faqs: FAQItem[]
}

export const servicePages: ServicePage[] = [
  {
    slug: 'software-a-medida',
    label: 'Software a medida',
    metaTitle: 'Desarrollo de software a medida en Argentina',
    metaDescription:
      'Desarrollamos sistemas web, apps móviles e integraciones a medida para empresas de Argentina y Brasil. Contanos tu proyecto: la primera consulta es gratuita.',
    title: 'Desarrollo de software a medida',
    intro:
      'Creamos sistemas web, apps móviles e integraciones pensados para la forma en que trabaja tu empresa. Estamos en Córdoba, Argentina, y en Bombinhas, Brasil, y trabajamos de forma remota.',
    sections: [
      {
        title: 'Cuándo conviene un sistema a medida',
        items: [
          'Tu operación depende de planillas, mensajes y carga manual de datos.',
          'Usás varios programas que no se comunican entre sí.',
          'Los sistemas que probaste te obligan a cambiar tu forma de trabajar.',
          'Querés ofrecer un servicio digital propio a tus clientes.',
        ],
      },
      {
        title: 'Qué podemos desarrollar',
        items: [
          'Sistemas de gestión y paneles internos.',
          'Plataformas web con usuarios, roles y permisos.',
          'Apps para iOS y Android.',
          'APIs e integraciones con los sistemas que ya usás.',
          'Funciones con inteligencia artificial cuando le sirven al proyecto.',
        ],
      },
      {
        title: 'Cómo trabajamos',
        paragraphs: [
          'Primero escuchamos qué necesitás y definimos los objetivos. Después te presentamos una propuesta con alcance, plan de trabajo y presupuesto orientativo.',
          'Desarrollamos por etapas cortas, con demos frecuentes, para que veas avances y puedas pedir ajustes. Cuando el sistema está en producción, te acompañamos con soporte.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Cuánto cuesta un software a medida?',
        answer:
          'Depende del alcance, las integraciones y los plazos. En la consulta gratuita entendemos qué necesitás y después te pasamos un presupuesto orientativo.',
      },
      {
        question: '¿Pueden integrarse con un sistema que ya tenemos?',
        answer:
          'Sí, siempre que ese sistema permita conectarse, por ejemplo con una API o con exportación de datos. Lo revisamos antes de hacer la propuesta.',
      },
      {
        question: '¿Trabajan con empresas de otras ciudades?',
        answer:
          'Sí. Trabajamos de forma remota, con reuniones por videollamada y entregas que podés probar desde donde estés.',
      },
    ],
  },
  {
    slug: 'desarrollo-mvp-saas',
    label: 'MVP y plataformas SaaS',
    metaTitle: 'Desarrollo de MVP y plataformas SaaS',
    metaDescription:
      'Te ayudamos a llevar tu idea a un MVP y a convertirlo en una plataforma SaaS. Lo hacemos con la experiencia de haber creado nuestro propio SaaS, Bourgi.',
    title: 'Desarrollo de MVP y plataformas SaaS',
    intro:
      'Llevamos tu idea a una primera versión que se pueda usar y la hacemos crecer. Sabemos lo que implica porque creamos y mantenemos nuestro propio SaaS: Bourgi.',
    sections: [
      {
        title: 'Empezar por lo que hay que comprobar',
        paragraphs: [
          'Un MVP es la versión más chica de tu producto que ya resuelve un problema real. Te ayudamos a elegir qué entra en esa versión y qué puede esperar, para que llegues antes a tus primeros usuarios.',
        ],
      },
      {
        title: 'Qué necesita un SaaS para funcionar',
        items: [
          'Cuentas separadas para cada cliente, con sus datos aislados.',
          'Usuarios con distintos roles y permisos.',
          'Planes, cobros y facturación.',
          'Infraestructura en la nube que pueda crecer con el uso.',
          'Despliegues automatizados y monitoreo.',
        ],
      },
      {
        title: 'Lo que aprendimos con Bourgi',
        paragraphs: [
          'Bourgi es nuestro sistema de gestión para clínicas veterinarias. Lo diseñamos y desarrollamos de punta a punta: agenda, historias clínicas, internación, inventario, caja, facturación electrónica y un asistente con IA.',
          'Las decisiones que tomamos ahí, desde la arquitectura hasta el soporte, son las que ponemos a trabajar en tu proyecto.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Cuánto tarda un MVP?',
        answer:
          'Un MVP puede llevar algunas semanas, según el alcance. Una plataforma más completa puede llevar varios meses. Te proponemos un cronograma después de la consulta inicial.',
      },
      {
        question: '¿Qué necesito para empezar?',
        answer:
          'Alcanza con que puedas contarnos qué problema querés resolver y para quién. El alcance y las prioridades los definimos juntos.',
      },
      {
        question: '¿Pueden seguir con el producto después del lanzamiento?',
        answer:
          'Sí. Podemos seguir con mejoras, correcciones, monitoreo y mantenimiento, según lo que acordemos en la propuesta.',
      },
    ],
  },
  {
    slug: 'software-para-clinicas',
    label: 'Software para clínicas',
    metaTitle: 'Software a medida para clínicas y veterinarias',
    metaDescription:
      'Desarrollamos software a medida para clínicas, veterinarias, laboratorios y centros de salud: turnos, historia clínica, inventario y facturación.',
    title: 'Software a medida para clínicas, veterinarias y centros de salud',
    intro:
      'Conocemos el día a día de una clínica: creamos Bourgi, un sistema de gestión veterinaria, con experiencia veterinaria dentro del equipo. Con esa base desarrollamos software para salud humana y animal.',
    sections: [
      {
        title: 'Qué podemos resolver',
        items: [
          'Agenda de turnos por profesional y reservas online.',
          'Historia clínica digital con permisos según el rol.',
          'Inventario, caja y cobros pendientes.',
          'Facturación electrónica con ARCA.',
          'Integraciones con los sistemas que ya usa tu clínica.',
          'Asistentes con IA que preparan borradores para que el profesional los revise.',
        ],
      },
      {
        title: '¿Bourgi o un desarrollo a medida?',
        paragraphs: [
          'Si tenés una clínica veterinaria y buscás un sistema de gestión listo para usar, lo más simple es empezar por Bourgi.',
          'Un desarrollo a medida tiene sentido si necesitás algo que un sistema estándar no cubre, si querés integrar lo que ya usás o si estás creando un producto nuevo para el sector.',
        ],
        link: { label: 'Conocer Bourgi', href: 'https://bourgi.app' },
      },
      {
        title: 'A quién podemos ayudar',
        items: [
          'Clínicas y cadenas veterinarias.',
          'Laboratorios de diagnóstico.',
          'Consultorios y centros de salud.',
          'Startups de salud y de cuidado de mascotas.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Tienen un sistema listo para veterinarias?',
        answer:
          'Sí, se llama Bourgi. Incluye agenda, historias clínicas, internación, inventario, caja y facturación electrónica. Podés conocerlo en bourgi.app.',
      },
      {
        question: '¿Y para consultorios de salud humana?',
        answer:
          'Estamos preparando un producto para consultorios. Mientras tanto, podemos desarrollar una solución a medida para tu centro.',
      },
      {
        question: '¿Pueden trabajar sobre el sistema que ya usamos?',
        answer:
          'Depende de cómo esté hecho y de qué accesos haya. Lo revisamos con vos y te decimos si conviene integrarlo, mejorarlo o reemplazarlo.',
      },
    ],
  },
]

export function servicePagePath(page: ServicePage): string {
  return `/servicios/${page.slug}`
}
