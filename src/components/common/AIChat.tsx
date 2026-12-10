import { FormEvent, useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'

type Message = { role: 'user' | 'assistant'; content: string }

export default function AIChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '¡Hola! Soy el asistente de Arbriza. ¿Qué te gustaría crear para tu negocio?' },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const suggestions = ['¿Qué servicios ofrecen?', 'Quiero una landing page', '¿Cómo cotizan un proyecto?']

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, sending, open])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const content = input.trim()
    if (!content || sending) return
    const next = [...messages, { role: 'user' as const, content }]
    setMessages(next)
    setInput('')
    setSending(true)
    setError('')
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-8) }),
      })
      const raw = await response.text()
      let data: { reply?: string; error?: string } = {}
      try {
        data = raw ? JSON.parse(raw) : {}
      } catch {
        data = {}
      }
      const reply = data.reply
      if (!response.ok || typeof reply !== 'string') {
        const messages: Record<string, string> = {
          CHAT_NOT_CONFIGURED: 'El asistente aún no está conectado. Puedes escribirnos por el formulario.',
          CHAT_UPSTREAM_ERROR: 'El proveedor de IA no pudo responder. Inténtalo nuevamente en un momento.',
          CHAT_EMPTY_RESPONSE: 'Recibimos una respuesta vacía. Inténtalo de nuevo.',
          CHAT_UNAVAILABLE: 'La conexión tardó demasiado. Inténtalo nuevamente.',
          RATE_LIMITED: 'Has enviado muchos mensajes seguidos. Espera unos minutos e inténtalo otra vez.',
          INVALID_REQUEST: 'No pudimos interpretar tu mensaje. Escríbelo de nuevo.',
        }
        throw new Error((data.error && messages[data.error]) || 'No pudimos responder. Inténtalo de nuevo en un momento.')
      }
      setMessages((current) => [...current, { role: 'assistant', content: reply }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos responder. Inténtalo de nuevo en un momento.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && <section aria-label="Chat con Arbriza" className="mb-3 flex h-[min(70vh,560px)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111827]/95 shadow-[0_24px_80px_rgba(0,0,0,.45)] backdrop-blur-xl">
        <header className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan/15 text-cyan"><MessageCircle size={18} /></span>
            <div><p className="text-sm font-semibold">Hablemos de tu proyecto</p><p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/55"><span className="h-1.5 w-1.5 rounded-full bg-cyan" />Asistente de Arbriza</p></div>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar chat" className="rounded-full p-2 text-white/65 transition hover:bg-white/10 hover:text-white"><X size={18} /></button>
        </header>
        <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((message, index) => <p key={index} className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${message.role === 'user' ? 'ml-auto rounded-br-md bg-cyan text-ink' : 'rounded-bl-md border border-white/8 bg-white/[0.07] text-white/85'}`}>{message.content}</p>)}
          {messages.length === 1 && <div className="flex flex-wrap gap-2 pt-1">{suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => setInput(suggestion)} className="rounded-full border border-cyan/25 px-3 py-1.5 text-xs text-cyan transition hover:border-cyan hover:bg-cyan/10">{suggestion}</button>)}</div>}
          {sending && <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/8 bg-white/[0.07] px-3.5 py-3" aria-label="El asistente está escribiendo"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50 [animation-delay:150ms]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50 [animation-delay:300ms]" /></div>}
          {error && <p role="alert" className="text-xs leading-relaxed text-red-300">{error}</p>}
          <div ref={bottomRef} />
        </div>
        <form onSubmit={submit} className="border-t border-white/10 p-3">
          <div className="flex gap-2"><label htmlFor="chat-message" className="sr-only">Escribe tu mensaje</label><input id="chat-message" value={input} onChange={(event) => setInput(event.target.value)} maxLength={700} placeholder="Escribe tu mensaje…" className="min-w-0 flex-1 border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus-visible:outline-2 focus-visible:outline-cyan" /><button type="submit" aria-label="Enviar mensaje" disabled={sending || !input.trim()} className="px-3 text-cyan disabled:opacity-40"><Send size={18} /></button></div>
          <p className="mt-2 text-[10px] leading-relaxed text-white/45">Tus mensajes se envían a OpenAI para generar respuestas. Evita compartir información sensible.</p>
        </form>
      </section>}
      <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Cerrar chat' : 'Abrir chat con Arbriza'} className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-cyan text-ink shadow-lg transition-colors hover:bg-white">{open ? <X size={22} /> : <MessageCircle size={23} />}</button>
    </div>
  )
}
