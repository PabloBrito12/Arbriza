import { useState } from 'react'

const cookieName = 'arbriza_cookie_choice'

function hasConsentCookie() {
  return document.cookie.split('; ').some((cookie) => cookie.startsWith(`${cookieName}=`))
}

export default function CookieNotice() {
  const [visible, setVisible] = useState(() => !hasConsentCookie())

  const acknowledge = () => {
    document.cookie = `${cookieName}=acknowledged; Max-Age=31536000; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`
    setVisible(false)
  }

  if (!visible) return null
  return (
    <aside aria-label="Aviso de cookies" className="fixed bottom-5 left-5 z-40 max-w-md border border-white/15 bg-[#111827] p-5 shadow-xl max-sm:bottom-3 max-sm:left-3 max-sm:right-20">
      <p className="text-sm font-semibold">Preferencia de cookies</p>
      <p className="mt-2 text-xs leading-relaxed text-white/65">Guardamos una cookie necesaria para recordar que viste este aviso. No usamos cookies de seguimiento ni publicidad.</p>
      <button type="button" onClick={acknowledge} className="mt-4 border-b border-cyan/60 pb-1 text-sm font-semibold text-cyan hover:text-white">Entendido</button>
    </aside>
  )
}
