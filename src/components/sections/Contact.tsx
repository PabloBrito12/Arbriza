import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Reveal from '../common/Reveal'
import { email, services, socials } from '../../data/content'

const schema = z.object({
  name: z.string().min(2, 'Escribe tu nombre'),
  email: z.string().email('Correo no válido'),
  business: z.string().min(2, 'Indica el nombre de tu negocio'),
  service: z.string().min(1, 'Elige un servicio'),
  budget: z.string().optional(),
  message: z.string().min(10, 'Cuéntanos un poco más sobre tu proyecto'),
  privacy: z.boolean().refine((v) => v, 'Debes aceptar la política de privacidad'),
  website: z.string().optional(), // honeypot
})
type FormData = z.infer<typeof schema>

const field = 'w-full rounded-sm border border-white/15 bg-navy/60 px-4 py-3 outline-none transition focus:border-violet'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error()
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }
  const err = (m?: string) => m && <p role="alert" className="mt-1 text-sm text-red-400">{m}</p>

  return (
    <section id="contacto" className="relative overflow-hidden px-6 py-28 md:px-12">
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[32rem] w-[32rem] rounded-full bg-indigo/30 blur-[140px]" />
      <div className="relative grid gap-16 md:grid-cols-2">
        <Reveal>
          <p className="mb-5 text-sm uppercase tracking-[0.3em] text-violet">Contacto</p>
          <h2 className="font-serif text-4xl leading-tight md:text-6xl">Tu próxima experiencia digital comienza aquí.</h2>
          <p className="mt-6 max-w-md text-lg text-paper/65">Cuéntanos tu idea. Nosotros te ayudamos a convertirla en una experiencia digital.</p>
          <a href={`mailto:${email}`} className="contact-email mt-8 inline-block">{email} ↗</a>
          <div className="mt-5 flex gap-5 text-sm">{socials.map((social) => <a key={social.href} href={social.href} target="_blank" rel="noreferrer" className="contact-social">{social.label} ↗</a>)}</div>
        </Reveal>
        <Reveal delay={0.1}>
          {status === 'success' ? (
            <div role="status" className="rounded-sm border border-violet/50 bg-navy/60 p-8">
              <h3 className="font-serif text-3xl">¡Mensaje enviado!</h3>
              <p className="mt-2 text-paper/65">Gracias por escribirnos. Te responderemos pronto.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <input {...register('website')} tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px]" />
              <div><label htmlFor="name" className="mb-1 block text-sm">Nombre</label><input id="name" className={field} {...register('name')} />{err(errors.name?.message)}</div>
              <div><label htmlFor="email" className="mb-1 block text-sm">Correo electrónico</label><input id="email" type="email" className={field} {...register('email')} />{err(errors.email?.message)}</div>
              <div><label htmlFor="business" className="mb-1 block text-sm">Nombre del negocio</label><input id="business" className={field} {...register('business')} />{err(errors.business?.message)}</div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="service" className="mb-1 block text-sm">Servicio de interés</label>
                  <select id="service" defaultValue="" className={field} {...register('service')}>
                    <option value="" disabled>Selecciona</option>
                    {services.map((s) => <option key={s.t} value={s.t}>{s.t}</option>)}
                  </select>
                  {err(errors.service?.message)}
                </div>
                <div>
                  <label htmlFor="budget" className="mb-1 block text-sm">Presupuesto estimado (opcional)</label>
                  <input id="budget" className={field} {...register('budget')} />
                </div>
              </div>
              <div><label htmlFor="message" className="mb-1 block text-sm">Describe tu proyecto</label><textarea id="message" rows={5} className={field} {...register('message')} />{err(errors.message?.message)}</div>
              <div>
                <label className="flex items-start gap-3 text-sm text-paper/70"><input type="checkbox" className="mt-1 accent-violet" {...register('privacy')} />Acepto la política de privacidad y el uso de mis datos para responder a mi solicitud.</label>
                {err(errors.privacy?.message)}
              </div>
              <button disabled={status === 'sending'} className="rounded-full bg-violet px-8 py-4 font-semibold transition hover:bg-indigo disabled:opacity-60">
                {status === 'sending' ? 'Enviando…' : 'Comenzar un proyecto'}
              </button>
              {status === 'error' && <p role="alert" className="text-red-400">No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.</p>}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
