import type { VercelRequest, VercelResponse } from '@vercel/node'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  business: z.string().min(2).max(160),
  service: z.string().min(1).max(120),
  otherService: z.string().max(200).optional(),
  budget: z.string().max(80).optional(),
  message: z.string().min(10).max(4000),
  privacy: z.literal(true),
  website: z.string().optional(), // honeypot: los humanos lo dejan vacío
}).superRefine((data, ctx) => {
  if (data.service === 'Otro servicio' && !data.otherService?.trim()) {
    ctx.addIssue({ code: 'custom', path: ['otherService'], message: 'Indica el servicio' })
  }
})

// Límite básico por IP. En serverless la memoria no se comparte entre instancias:
// para algo más robusto usa un almacén externo (ver README).
const hits = new Map<string, number[]>()

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false })

  const ip = String(req.headers['x-forwarded-for'] ?? 'unknown').split(',')[0].trim()
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000)
  if (recent.length >= 3) return res.status(429).json({ ok: false })
  hits.set(ip, [...recent, now])

  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ ok: false })
  const d = parsed.data
  if (d.website) return res.status(200).json({ ok: true }) // bot: se ignora en silencio

  const { RESEND_API_KEY, CONTACT_EMAIL, FROM_EMAIL } = process.env
  if (!RESEND_API_KEY || !CONTACT_EMAIL || !FROM_EMAIL) return res.status(500).json({ ok: false })

  const service = d.service === 'Otro servicio' ? `Otro servicio: ${d.otherService!.trim()}` : d.service
  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: FROM_EMAIL,
    to: CONTACT_EMAIL,
    replyTo: d.email,
    subject: `Nuevo proyecto: ${d.business} (${service})`,
    text: `Nombre: ${d.name}\nCorreo: ${d.email}\nNegocio: ${d.business}\nServicio: ${service}\nPresupuesto: ${d.budget || '—'}\n\n${d.message}`,
  })
  if (error) return res.status(502).json({ ok: false })
  return res.status(200).json({ ok: true })
}
