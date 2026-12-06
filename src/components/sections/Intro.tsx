import Reveal from '../common/Reveal'

const pillars = [
  ['Estrategia', 'Empezamos por entender tu negocio, tus clientes y lo que necesitas lograr.'],
  ['Diseño', 'Creamos una experiencia clara, coherente con tu marca y sencilla de usar.'],
  ['Tecnología', 'Desarrollamos soluciones actuales, rápidas y preparadas para crecer contigo.'],
]
const values = ['Atención cercana', 'Diseño con propósito', 'Desarrollo a medida', 'Acompañamiento de principio a fin']

export default function Intro() {
  return (
    <section id="nosotros" className="px-6 py-24 md:px-12 md:py-32">
      <div className="section-shell">
        <Reveal className="max-w-6xl">
          <p className="mb-5 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.3em] text-cyan"><img src="/icons/logo_cian.svg" alt="" aria-hidden="true" className="section-mark" />Digital experiences</p>
          <h2 className="text-[clamp(2.5rem,6vw,5.8rem)] font-medium leading-[1.03] tracking-[-.065em]">Transformamos ideas y negocios en experiencias digitales que conectan <span className="intro-statement">marcas con personas.</span></h2>
        </Reveal>
        <div className="mt-16 grid gap-12 border-t border-white/10 pt-8 md:mt-24 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-4">
            <p className="text-lg leading-relaxed text-white/70">Somos un estudio digital de El Salvador con visión internacional. Trabajamos de cerca contigo para convertir una buena idea en una presencia digital que tenga sentido para tu negocio.</p>
            <ul className="mt-7 flex flex-wrap gap-2">{values.map((value) => <li key={value} className="rounded-full border border-white/15 px-3.5 py-2 text-xs text-white/75">{value}</li>)}</ul>
          </Reveal>
          <div className="md:col-span-7 md:col-start-6">
            {pillars.map(([title, description], i) => (
              <Reveal key={title} delay={i * 0.08} className="grid grid-cols-[56px_1fr] gap-4 border-b border-white/10 py-5 first:pt-0">
                <span className="text-sm font-semibold text-cyan">0{i + 1}</span>
                <div><h3 className="mb-2 text-lg font-semibold">{title}</h3><p className="max-w-xl leading-relaxed text-white/60">{description}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
