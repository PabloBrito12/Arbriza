// Todo el contenido editable del sitio vive aquí. Reemplaza los placeholders (TODO).
export const nav = [
  ['Inicio', 'inicio'], ['Nosotros', 'nosotros'], ['Servicios', 'servicios'],
  ['Proyectos', 'proyectos'], ['Proceso', 'proceso'], ['Contacto', 'contacto'],
] as const

export const email = 'arbrizaagency@gmail.com'
export const socials: { label: string; href: string }[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/arbriza.agency/' },
]

export const services = [
  { t: 'Diseño y desarrollo web', d: 'Sitios a medida, pensados desde la marca y construidos con tecnología moderna.', b: 'Una presencia digital que transmite confianza.', s: 'md:col-span-2 md:row-span-2' },
  { t: 'Landing Pages', d: 'Páginas enfocadas en un objetivo: captar contactos, reservas o ventas.', b: 'Mensajes claros que invitan a actuar.', s: '' },
  { t: 'E-commerce', d: 'Tiendas en línea con catálogo, carrito y una experiencia de compra cuidada.', b: 'Vende tus productos con una tienda propia.', s: '' },
  { t: 'Soluciones digitales personalizadas', d: 'Herramientas y funcionalidades a la medida de cómo trabaja tu negocio.', b: 'Procesos más simples y menos tareas manuales.', s: 'md:col-span-2' },
  { t: 'Mantenimiento y optimización', d: 'Actualizaciones, mejoras de rendimiento y soporte continuo.', b: 'Un sitio estable que sigue evolucionando.', s: '' },
]

export const projects = [
  { name: 'Smile Factory', category: 'Clínica dental', desc: 'Clínica dental en San Salvador, El Salvador.', services: ['Diseño web', 'Desarrollo'], image: '', url: 'https://smileeefactory.com/', span: '' },
  { name: 'Melissa Velasquez', category: 'Sitio web', desc: 'Explora el sitio web de Melissa Velasquez.', services: ['Diseño web', 'Desarrollo'], image: '', url: 'https://melissavelasquezweb.vercel.app/', span: '' },
]

export const process = [
  { t: 'Descubrimiento y estrategia', r: 'Entendemos tu negocio y objetivos. Recibes un alcance claro del proyecto.' },
  { t: 'Planificación y diseño', r: 'Definimos estructura y diseño visual. Recibes propuestas para revisar y aprobar.' },
  { t: 'Desarrollo', r: 'Construimos el sitio por etapas. Recibes avances para dar tu opinión.' },
  { t: 'Lanzamiento', r: 'Probamos, ajustamos y publicamos. Recibes tu sitio en línea.' },
  { t: 'Soporte y optimización', r: 'Seguimos a tu lado después del lanzamiento. Recibes mejoras y asistencia.' },
]

export const team = [ // TODO: nombres, fotos (/public/images/team/) y redes reales
  { name: 'Nombre del integrante', role: 'Dirección comercial', bio: 'Captación de clientes y relaciones comerciales.', skill: 'Estrategia comercial', link: '' },
  { name: 'Nombre del integrante', role: 'Diseño UI/UX y dirección visual', bio: 'Diseño de interfaces y dirección de arte.', skill: 'UI/UX', link: '' },
  { name: 'Nombre del integrante', role: 'Desarrollo frontend y backend', bio: 'Desarrollo y arquitectura de las soluciones.', skill: 'Desarrollo web', link: '' },
]

export const faq = [
  { q: '¿Qué tipo de sitios web desarrollan?', a: 'Sitios web, landing pages, tiendas en línea y soluciones digitales a la medida de cada negocio.' },
  { q: '¿Cuánto tiempo tarda un proyecto?', a: 'Depende del alcance. Tras conocer tu proyecto te compartimos un tiempo estimado en la propuesta.' },
  { q: '¿Cómo se determina el precio?', a: 'Según el alcance, las funcionalidades y el contenido. Te enviamos una propuesta después de conversar.' },
  { q: '¿Necesito tener dominio y hosting?', a: 'No es indispensable. Podemos orientarte para elegirlos y configurarlos.' },
  { q: '¿Puedo solicitar cambios?', a: 'Sí. Las revisiones se acuerdan durante el proyecto y quedan indicadas en la propuesta.' },
  { q: '¿Ofrecen mantenimiento?', a: 'Sí, ofrecemos mantenimiento y optimización. Las condiciones se definen según cada proyecto.' },
  { q: '¿Trabajan con negocios pequeños?', a: 'Sí, trabajamos con emprendimientos, profesionales independientes y negocios en crecimiento.' },
  { q: '¿Pueden trabajar con clientes internacionales?', a: 'Nuestro mercado inicial es El Salvador y estamos abiertos a proyectos de otros países, con comunicación remota.' },
]
