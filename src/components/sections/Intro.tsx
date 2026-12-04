import Reveal from '../common/Reveal'

const pillars = [
  ['Qué hacemos', 'Diseñamos y desarrollamos sitios web, landing pages, tiendas en línea y soluciones digitales.'],
  ['Filosofía', 'Cada negocio es distinto. Partimos de tu marca y tus objetivos, no de una plantilla.'],
  ['Visión', 'Crecer como un estudio digital desde El Salvador con proyección internacional.'],
]
const diff = ['Atención personalizada', 'Diseño estratégico', 'Desarrollo moderno', 'Comunicación durante el proyecto']

export default function Intro() {
  return (
    <section id="nosotros" className="px-6 py-28 md:px-12">
      <Reveal className="max-w-5xl">
        <p className="mb-5 text-sm uppercase tracking-[0.3em] text-violet">Nosotros</p>
        <h2 className="font-serif text-4xl leading-tight md:text-6xl">El futuro de una marca también se construye en digital.</h2>
        <p className="mt-8 max-w-2xl text-lg text-paper/65">
          Hoy muchas personas conocen un negocio primero en internet. Una presencia digital cuidada comunica profesionalismo y facilita que tus clientes te encuentren y te contacten.
        </p>
      </Reveal>
      <div className="mt-20 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="font-serif text-3xl leading-snug">Somos un estudio digital que combina estrategia, diseño y tecnología para transformar ideas en experiencias digitales significativas.</p>
          <ul className="mt-8 flex flex-wrap gap-2">{diff.map((d) => <li key={d} className="rounded-full border border-white/15 px-4 py-2 text-sm text-paper/75">{d}</li>)}</ul>
        </Reveal>
        <div className="space-y-8 md:col-span-6 md:col-start-7">
          {pillars.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="border-t border-white/10 pt-6">
              <h3 className="mb-2 text-sm uppercase tracking-widest text-paper/40">{t}</h3>
              <p className="text-paper/80">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
