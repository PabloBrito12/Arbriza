import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Reveal from '../common/Reveal'
import { email, services, socials } from '../../data/content'

const schema = z.object({
  name: z.string().min(2, 'Escribe tu nombre'),
  email: z.string().email('Escribe un correo válido'),
  business: z.string().min(2, 'Indica el nombre de tu negocio'),
  service: z.string().min(1, 'Elige un servicio'),
  otherService: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, 'Cuéntanos un poco más sobre tu proyecto'),
  privacy: z.boolean().refine((value) => value, 'Debes aceptar el uso de tus datos para responder a tu solicitud'),
  website: z.string().optional(),
}).superRefine((value, ctx) => {
  if (value.service === 'Otro servicio' && !value.otherService?.trim()) {
    ctx.addIssue({ code: 'custom', path: ['otherService'], message: 'Cuéntanos qué servicio necesitas' })
  }
})
type FormData = z.infer<typeof schema>

const field = 'w-full rounded border border-white/15 bg-navy/70 px-4 py-3 text-white outline-none transition placeholder:text-white/35'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })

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
  const error = (message?: string) => message && <p role="alert" className="mt-1.5 text-sm text-red-300">{message}</p>

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-white/10 px-6 py-24 md:px-12 md:py-32">
      <div className="section-shell relative grid gap-14 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-5">
          <img src="/icons/logo_cian.svg" alt="" aria-hidden="true" className="contact-mark mb-7" />
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-cyan">Tu siguiente paso</p>
          <h2 className="max-w-xl text-4xl font-semibold leading-[1.06] tracking-[-.06em] md:text-6xl">Hagamos que tu idea avance.</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">Cuéntanos qué tienes en mente. Hablemos de cómo convertirlo en una experiencia digital para tu negocio.</p>
          <a href={`mailto:${email}`} className="contact-email mt-8 inline-block">{email}</a>
          <div className="mt-5 flex gap-5 text-sm">{socials.map((social) => <a key={social.href} href={social.href} target="_blank" rel="noreferrer" className="contact-social inline-flex items-center gap-2 text-white/65"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>{social.label}</a>)}</div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
          {status === 'success' ? (
            <div role="status" className="border border-cyan/40 bg-navy/60 p-8">
              <h3 className="text-3xl font-semibold tracking-tight">¡Gracias por escribirnos!</h3>
              <p className="mt-3 text-white/65">Recibimos tu mensaje y te responderemos pronto.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <input {...register('website')} tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px]" />
              <div><label htmlFor="name" className="mb-1.5 block text-sm font-medium">Nombre</label><input id="name" autoComplete="name" className={field} aria-invalid={!!errors.name} {...register('name')} />{error(errors.name?.message)}</div>
              <div><label htmlFor="email" className="mb-1.5 block text-sm font-medium">Correo electrónico</label><input id="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} {...register('email')} />{error(errors.email?.message)}</div>
              <div><label htmlFor="business" className="mb-1.5 block text-sm font-medium">Nombre del negocio</label><input id="business" autoComplete="organization" className={field} aria-invalid={!!errors.business} {...register('business')} />{error(errors.business?.message)}</div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="service" className="mb-1.5 block text-sm font-medium">Servicio de interés</label><select id="service" defaultValue="" className={field} aria-invalid={!!errors.service} {...register('service')}><option value="" disabled>Selecciona un servicio</option>{services.map((service) => <option key={service.t} value={service.t}>{service.t}</option>)}<option value="Otro servicio">Otro servicio</option></select>{error(errors.service?.message)}</div>
                <div><label htmlFor="budget" className="mb-1.5 block text-sm font-medium">Presupuesto estimado <span className="text-white/60">(opcional)</span></label><input id="budget" className={field} {...register('budget')} /></div>
              </div>
              {watch('service') === 'Otro servicio' && <div><label htmlFor="otherService" className="mb-1.5 block text-sm font-medium">¿Qué servicio necesitas?</label><input id="otherService" className={field} aria-invalid={!!errors.otherService} {...register('otherService')} />{error(errors.otherService?.message)}</div>}
              <div><label htmlFor="message" className="mb-1.5 block text-sm font-medium">Cuéntanos sobre tu proyecto</label><textarea id="message" rows={5} className={field} aria-invalid={!!errors.message} {...register('message')} />{error(errors.message?.message)}</div>
              <div><label className="flex items-start gap-3 text-sm leading-relaxed text-white/65"><input type="checkbox" className="mt-1 accent-cyan" {...register('privacy')} />Autorizo el uso de mis datos para responder a esta solicitud.</label>{error(errors.privacy?.message)}</div>
              <button disabled={status === 'sending'} className="rounded-full bg-cyan px-7 py-3.5 text-sm font-bold text-ink transition hover:bg-white disabled:cursor-wait disabled:opacity-60">
                {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
              </button>
              {status === 'error' && <p role="alert" className="text-sm text-red-300">No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.</p>}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
