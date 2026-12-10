export const nav = [
  ['Inicio', '/'], ['Nosotros', '/#nosotros'], ['Servicios', '/#servicios'],
  ['Proyectos', '/proyectos'], ['Proceso', '/proyectos#proceso'], ['Contacto', '/contacto'],
] as const

export const email = 'arbrizaagency@gmail.com'
export const socials: { label: string; href: string }[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/arbriza.agency/' },
]

export const services = [
  { t: 'Diseño y desarrollo web', d: 'Sitios a medida, pensados desde tu marca y construidos con tecnología moderna.', b: 'Una presencia digital que transmite confianza.', s: 'md:col-span-7 md:row-span-2' },
  { t: 'Landing pages', d: 'Páginas enfocadas en un objetivo: captar contactos, reservas o ventas.', b: 'Un recorrido claro que invita a actuar.', s: 'md:col-span-5' },
  { t: 'E-commerce', d: 'Tiendas en línea con catálogo, carrito y una experiencia de compra cuidada.', b: 'Vende tus productos en tu propio espacio.', s: 'md:col-span-5' },
  { t: 'Soluciones digitales a medida', d: 'Herramientas y funcionalidades ajustadas a cómo trabaja tu negocio.', b: 'Procesos más simples y menos tareas manuales.', s: 'md:col-span-7' },
  { t: 'Mantenimiento y optimización', d: 'Actualizaciones, mejoras de rendimiento y soporte continuo.', b: 'Un sitio que sigue evolucionando.', s: 'md:col-span-5' },
]

export const projects = [
  { name: 'Smile Factory', category: 'Clínica dental', desc: 'Clínica dental en San Salvador, El Salvador.', services: ['Diseño web', 'Desarrollo'], image: '/images/smile-factory.jpg', imageAlt: 'Profesional dental de Smile Factory trabajando con un modelo de ortodoncia', imagePosition: 'center 48%', url: 'https://smileeefactory.com/' },
  { name: 'Melissa Velásquez', category: 'Estrategia climática', desc: 'Economista y estratega climática.', services: ['Diseño web', 'Desarrollo'], image: '/images/melissa-velasquez.jpg', imageAlt: 'Melissa Velásquez en una presentación profesional', imagePosition: 'center 40%', url: 'https://melissavelasquezweb.vercel.app/' },
]

export const process = [
  { t: 'Descubrimiento y estrategia', r: 'Entendemos tu negocio y objetivos. Recibes un alcance claro del proyecto.' },
  { t: 'Planificación y diseño', r: 'Definimos estructura y diseño visual. Revisas y apruebas las propuestas.' },
  { t: 'Desarrollo', r: 'Construimos el sitio por etapas y compartimos avances para recibir tu opinión.' },
  { t: 'Lanzamiento', r: 'Probamos, ajustamos y publicamos tu sitio en línea.' },
  { t: 'Soporte y optimización', r: 'Seguimos a tu lado después del lanzamiento con mejoras y asistencia.' },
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
