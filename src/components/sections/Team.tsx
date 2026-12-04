import Reveal from '../common/Reveal'
import { team } from '../../data/content'

export default function Team() {
  return (
    <section id="equipo" className="px-6 py-28 md:px-12">
      <Reveal>
        <p className="mb-5 text-sm uppercase tracking-[0.3em] text-violet">Equipo</p>
        <h2 className="max-w-3xl font-serif text-4xl md:text-6xl">Las personas detrás de Arbriza.</h2>
      </Reveal>
      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {team.map((m, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <div className="flex aspect-[4/5] items-center justify-center rounded-sm bg-gradient-to-b from-navy to-ink text-paper/20">
              <span className="font-serif text-7xl">{m.name.charAt(0)}</span>
            </div>
            <h3 className="mt-4 font-serif text-2xl">{m.name}</h3>
            <p className="text-sm text-violet">{m.role}</p>
            <p className="mt-2 text-paper/60">{m.bio}</p>
            <p className="mt-1 text-sm text-paper/40">{m.skill}</p>
            {m.link && <a href={m.link} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm hover:text-violet">Perfil profesional</a>}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
