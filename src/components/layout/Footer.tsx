import { email, nav, socials } from '../../data/content'

const logo = '/icons/logo_blanco.svg'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12 md:px-12 md:py-16">
      <div className="section-shell">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a href="/#inicio" aria-label="Arbriza, volver al inicio" className="brand-lockup inline-flex items-center gap-3 text-xl font-extrabold tracking-[-.07em]"><img src={logo} alt="" className="h-8 w-auto" />arbriza<span className="brand-dot">.</span></a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">Transformamos ideas y negocios en experiencias digitales que conectan marcas con personas.</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[.16em] text-white/65">Design. Develop. Grow.</p>
          </div>
          <div className="md:col-span-2 md:col-start-7">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-white/60">Explorar</h2>
            <ul className="space-y-2.5 text-sm">{nav.map(([label, href]) => <li key={href}><a href={href} className="transition-colors hover:text-cyan">{label}</a></li>)}</ul>
          </div>
          <div className="md:col-span-3">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-white/60">Hablemos</h2>
            <a href={`mailto:${email}`} className="text-sm font-semibold transition-colors hover:text-cyan">{email}</a>
            <div className="mt-4 flex gap-4 text-sm">{socials.map((social) => <a key={social.href} href={social.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/65 transition-colors hover:text-cyan"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>{social.label}</a>)}</div>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Arbriza Agency. Todos los derechos reservados.</p>
          <a href="/#inicio" className="transition-colors hover:text-cyan">Volver arriba</a>
        </div>
      </div>
    </footer>
  )
}
