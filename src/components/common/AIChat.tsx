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

  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages, sending, open])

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
      const data = await response.json()
      if (!response.ok || typeof data.reply !== 'string') throw new Error(data.error === 'CHAT_NOT_CONFIGURED' ? 'El chat aún no está configurado. Escríbenos por el formulario.' : 'No pudimos responder. Inténtalo de nuevo en un momento.')
      setMessages((current) => [...current, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos responder. Inténtalo de nuevo en un momento.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && <section aria-label="Chat con Arbriza" className="mb-3 flex h-[min(70vh,520px)] w-[min(24rem,calc(100vw-2rem))] flex-col border border-white/15 bg-[#111827] shadow-2xl">
        <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div><p className="text-sm font-semibold">Hablemos de tu proyecto</p><p className="mt-0.5 text-xs text-white/55">Asistente de Arbriza</p></div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar chat" className="p-2 text-white/65 hover:text-white"><X size={18} /></button>
        </header>
        <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((message, index) => <p key={index} className={`max-w-[88%] whitespace-pre-wrap px-3 py-2.5 text-sm leading-relaxed ${message.role === 'user' ? 'ml-auto bg-cyan text-ink' : 'bg-white/8 text-white/85'}`}>{message.content}</p>)}
          {sending && <p className="text-xs text-white/55">Escribiendo…</p>}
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
