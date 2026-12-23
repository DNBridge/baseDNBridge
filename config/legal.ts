import { companyConfig } from './company'

// Textos legales. Lo escrito entre corchetes dobles falta completar:
// mientras quede alguno, estas páginas son un borrador y no se publican.
export interface LegalSection {
  title: string
  paragraphs?: string[]
  items?: string[]
}

export interface LegalPage {
  path: string
  title: string
  metaTitle: string
  metaDescription: string
  updatedAt: string
  intro: string
  sections: LegalSection[]
}

const CONTACT = companyConfig.email

export const privacyPage: LegalPage = {
  path: '/privacidad',
  title: 'Política de Privacidad',
  metaTitle: 'Política de Privacidad',
  metaDescription:
    'Qué datos personales pide el sitio de DNBridge, para qué se usan, dónde se guardan y cómo pedir que se corrijan o se borren.',
  updatedAt: '22 de diciembre de 2026',
  intro:
    'Acá te contamos qué datos tuyos recibe este sitio, para qué los usamos y cómo podés verlos, corregirlos o borrarlos.',
  sections: [
    {
      title: 'Quién es responsable de tus datos',
      paragraphs: [
        'El responsable es [[COMPLETAR: nombre y apellido o razón social]], CUIT [[COMPLETAR]], con domicilio en [[COMPLETAR: calle, número y ciudad]], que usa el nombre DNBridge.',
        `Por cualquier tema de datos personales, escribinos a ${CONTACT}.`,
      ],
    },
    {
      title: 'Qué datos recibimos',
      items: [
        'Si completás el formulario: tu nombre, tu email, el tipo de proyecto y tu mensaje. Esos datos son necesarios para poder responderte. El teléfono y la empresa son opcionales.',
        'Si nos escribís por WhatsApp o por email: tu número o tu dirección, y lo que nos cuentes. En WhatsApp también se aplica la política de privacidad de ese servicio.',
        'Al visitar el sitio: tu dirección IP, que se usa para mostrarte la página y para limitar los envíos repetidos del formulario.',
        'Estadísticas de visitas: página visitada, sitio de origen, ubicación aproximada, tipo de dispositivo, sistema operativo y navegador. No se guardan junto con tu nombre ni con tu dirección IP.',
      ],
      paragraphs: [
        'No nos mandes por el formulario datos sensibles, como información de salud, ni contraseñas. No los necesitamos para responder una consulta.',
      ],
    },
    {
      title: 'Para qué los usamos',
      items: [
        'Responder tu consulta y prepararte una propuesta.',
        'Hacer el seguimiento de esa conversación.',
        'Proteger el formulario del spam.',
        'Entender, en números generales, cómo se usa el sitio.',
      ],
      paragraphs: [
        'Usamos los datos del formulario porque nos das tu consentimiento al enviarlo. Podés retirarlo cuando quieras. Si no nos das los datos obligatorios, no vamos a poder responderte por ese medio. Si son incorrectos, puede que la respuesta no te llegue.',
        'No vendemos tus datos ni los usamos para mandarte publicidad de otras empresas.',
      ],
    },
    {
      title: 'Quién más los recibe',
      paragraphs: [
        'El equipo de DNBridge lee las consultas. Además, usamos estos proveedores, que tratan los datos para darnos su servicio:',
      ],
      items: [
        'Vercel: aloja el sitio y mide las visitas.',
        'Neon: guarda la base de datos con las consultas del formulario.',
        'Google (Gmail): envía y recibe los emails, incluida la copia de tu consulta y la confirmación que te mandamos.',
        'WhatsApp (Meta): solo si elegís escribirnos por ahí.',
      ],
    },
    {
      title: 'Datos fuera de Argentina y Brasil',
      paragraphs: [
        'Estos proveedores son empresas de Estados Unidos y pueden guardar o procesar datos en ese país o en otros. Sus leyes pueden no dar la misma protección que las de Argentina o Brasil. Por eso te pedimos que lo aceptes de forma expresa antes de enviar el formulario.',
      ],
    },
    {
      title: 'Cuánto tiempo los guardamos',
      paragraphs: [
        'Guardamos tu consulta mientras sirva para responderte, hacer el seguimiento o mantener una relación de trabajo. Después la borramos, salvo que una ley nos obligue a conservarla. También podés pedirnos que la borremos antes.',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: [
        'No usamos cookies de publicidad ni de seguimiento. La medición de visitas funciona sin cookies. La única cookie del sitio es la de acceso al panel interno del equipo.',
      ],
    },
    {
      title: 'Tus derechos',
      paragraphs: [
        `Podés pedirnos ver tus datos, corregirlos, actualizarlos o borrarlos, y retirar tu consentimiento. Escribí a ${CONTACT} desde el email que usaste en la consulta. Si hace falta, te vamos a pedir que confirmes tu identidad.`,
        'Según la ley argentina 25.326, respondemos los pedidos de acceso dentro de los 10 días corridos, y corregimos o borramos los datos dentro de los 5 días hábiles. El acceso es gratuito a intervalos de al menos seis meses, salvo que demuestres un interés legítimo para pedirlo antes.',
        'LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.',
        'Si estás en Brasil, también tenés los derechos que te da la ley de protección de datos de ese país (LGPD, ley 13.709), y podés reclamar ante su autoridad, la ANPD.',
      ],
    },
    {
      title: 'Seguridad',
      paragraphs: [
        'El sitio usa conexión cifrada y solo el equipo puede entrar al panel con las consultas. Ningún sistema es totalmente seguro, así que no podemos garantizar que nunca haya un incidente.',
      ],
    },
    {
      title: 'Cambios en esta política',
      paragraphs: [
        'Si cambiamos algo, actualizamos esta página y la fecha de arriba.',
      ],
    },
  ],
}

export const termsPage: LegalPage = {
  path: '/terminos',
  title: 'Términos de Servicio',
  metaTitle: 'Términos de Servicio',
  metaDescription:
    'Condiciones de uso del sitio de DNBridge: consultas, propuestas, contenido y responsabilidades.',
  updatedAt: '22 de diciembre de 2026',
  intro:
    'Estas condiciones valen para el uso de este sitio y para las consultas que nos hagas desde acá.',
  sections: [
    {
      title: 'Quiénes somos',
      paragraphs: [
        'Este sitio es de [[COMPLETAR: nombre y apellido o razón social]], CUIT [[COMPLETAR]], que usa el nombre DNBridge. Desarrollamos software propio y a medida.',
      ],
    },
    {
      title: 'Consultas y propuestas',
      items: [
        'La consulta inicial es gratuita y no te obliga a contratar.',
        'Lo que dice el sitio es información general. No es una oferta cerrada ni un presupuesto.',
        'Cada proyecto se acuerda por escrito aparte: alcance, precio, plazos, propiedad del código, confidencialidad y soporte. Si ese acuerdo dice algo distinto de esta página, vale el acuerdo.',
      ],
    },
    {
      title: 'Uso del sitio',
      paragraphs: [
        'Te pedimos que uses datos verdaderos en el formulario, que no envíes spam y que no intentes entrar a zonas restringidas ni afectar el funcionamiento del sitio.',
      ],
    },
    {
      title: 'Contenido y marcas',
      paragraphs: [
        'Los textos, el diseño, las imágenes y las marcas DNBridge y Bourgi son nuestros o los usamos con permiso. Podés compartir enlaces al sitio, pero no copiar el contenido con fines comerciales sin nuestra autorización.',
        'Lo que nos cuentes sobre tu proyecto sigue siendo tuyo.',
      ],
    },
    {
      title: 'Productos propios',
      paragraphs: [
        'Bourgi tiene su propio sitio y sus propias condiciones. Las pantallas que mostramos acá tienen datos y respuestas de ejemplo. Los productos marcados como "Próximamente" están en desarrollo y pueden cambiar.',
      ],
    },
    {
      title: 'Enlaces y servicios de otros',
      paragraphs: [
        'El sitio enlaza a servicios de terceros, como WhatsApp, LinkedIn y GitHub. Cada uno tiene sus condiciones y no los controlamos.',
      ],
    },
    {
      title: 'Disponibilidad y responsabilidad',
      paragraphs: [
        'Cuidamos que el sitio funcione y que la información sea correcta, pero puede tener errores o interrupciones. Dentro de lo que permite la ley, no respondemos por daños que surjan de esas interrupciones o de decisiones tomadas solo con la información general del sitio. Nada de esto limita los derechos que te da la ley como consumidor.',
      ],
    },
    {
      title: 'Datos personales',
      paragraphs: [
        'La Política de Privacidad explica cómo tratamos tus datos.',
      ],
    },
    {
      title: 'Ley aplicable',
      paragraphs: [
        'Estas condiciones se rigen por las leyes de la República Argentina. Los conflictos se resuelven en los tribunales de [[CONFIRMAR: ciudad de Córdoba]], salvo que la ley de defensa del consumidor te permita elegir los de tu domicilio.',
      ],
    },
    {
      title: 'Cambios y contacto',
      paragraphs: [
        `Si cambiamos estas condiciones, actualizamos esta página y la fecha de arriba. Por cualquier duda, escribinos a ${CONTACT}.`,
      ],
    },
  ],
}
