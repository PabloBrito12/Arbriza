import { email, nav, services, socials } from '../../data/content'
import isotipo from '../../assets/isotipo.svg'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-16 md:px-12">
      <div className="grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <img src={isotipo} alt="Arbriza" className="mb-5 h-9 w-auto" />
          <p className="max-w-sm text-paper/60">Estudio digital que transforma ideas y negocios en experiencias digitales que conectan marcas con personas.</p>
          {email && <a href={`mailto:${email}`} className="mt-4 inline-block text-violet">{email}</a>}
        </div>
        <div>
          <h2 className="mb-4 text-sm uppercase tracking-widest text-paper/40">Navegación</h2>
          <ul className="space-y-2">{nav.map(([l, id]) => <li key={id}><a href={`#${id}`} className="hover:text-violet">{l}</a></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm uppercase tracking-widest text-paper/40">Servicios</h2>
          <ul className="space-y-2 text-paper/70">{services.map((s) => <li key={s.t}>{s.t}</li>)}</ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-4">{socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer" className="hover:text-violet">{s.label}</a></li>)}</ul>
          )}
        </div>
      </div>
      <p className="mt-14 text-sm text-paper/40">© {new Date().getFullYear()} Arbriza Agency. Todos los derechos reservados. · Política de privacidad (pendiente)</p>
    </footer>
  )
}
