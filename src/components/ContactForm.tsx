import { useEffect, useRef, useState } from 'react'
import { Turnstile } from './Turnstile'
import { countView } from '../analytics'
import { Mail, Send, X } from 'lucide-react'

interface ContactFormProps { origin: string; open: boolean; onClose: () => void }

export function ContactForm({ origin, open, onClose }: ContactFormProps) {
  const panel = useRef<HTMLDialogElement>(null)
  const [mode, setMode] = useState<'loading' | 'offline' | 'draft' | 'send'>('loading')
  const [token, setToken] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [recipient, setRecipient] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    const dialog = panel.current!
    if (!open) return
    dialog.showModal()
    document.body.classList.add('dialog-open')
    const controller = new AbortController()
    setMode('loading')
    setRecipient('')
    fetch('/api/contact', { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]) })
      .then(r => r.json()).then(data => {
        if (!controller.signal.aborted) setMode(!data.protected || location.hostname !== 'stefe.app'
          ? 'offline' : data.available ? 'send' : 'draft')
      })
      .catch(() => { if (!controller.signal.aborted) setMode('offline') })
    return () => {
      controller.abort()
      dialog.close()
      document.body.classList.remove('dialog-open')
    }
  }, [open])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!token || status === 'sending' || (mode !== 'send' && mode !== 'draft')) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const draft = mode === 'draft'
    const payload = draft ? { website: data.website, token, draft } : { ...data, page: origin, token, draft }
    setStatus('sending')
    try {
      const result = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), signal: AbortSignal.timeout(20000),
      })
      if (!result.ok) throw new Error()
      const response = await result.json()
      if (draft && response.recipient) {
        setRecipient(response.recipient)
        setStatus('idle')
        const body = data.message + '\n\n' + data.name + ' · ' + data.email
        location.href = 'mailto:' + response.recipient + '?subject=Portfolio&body=' + encodeURIComponent(body)
        return
      }
      if (!response.sent) throw new Error()
      form.reset()
      countView('/contact/envoye')
      setStatus('sent')
      panel.current?.querySelector('button')?.focus()
    } catch { setStatus('error') }
    finally { setToken(''); setAttempt(n => n + 1) }
  }

  return <dialog ref={panel} className="contact-form-panel" aria-labelledby="contact-title"
    onKeyDown={event => {
      if (event.key !== 'Tab') return
      const targets = event.currentTarget.querySelectorAll<HTMLElement>(
        'button:enabled, input:not([tabindex="-1"]), textarea, iframe, a[href]'
      )
      const first = targets[0]
      const last = targets[targets.length - 1]
      if (event.shiftKey ? event.target === first : event.target === last) {
        event.preventDefault()
        const next = event.shiftKey ? last : first
        next.focus()
      }
    }}
    onCancel={onClose} onClick={e => {
      const box = e.currentTarget.getBoundingClientRect()
      if (e.target === e.currentTarget && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) onClose()
    }}>
    <button className="contact-form__close" onClick={onClose} aria-label="Fermer"><X /></button>
    <div className="contact-form__header">
      <Mail aria-hidden="true" />
      <h3 id="contact-title">On en parle ?</h3>
      <p>Un projet, une question ou une idée à partager ?</p>
    </div>
    {status === 'sent' ? <div className="contact-form__success">
      <p role="status">Merci ! Ton message a été envoyé.</p>
      <button onClick={() => setStatus('idle')}>Nouveau message</button>
    </div> : <form onSubmit={submit} className="contact-form__body">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-form__hp" />
      <div className="contact-form__row">
        <label className="contact-form__field"><span>Ton nom</span>
          <input name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className="contact-form__field"><span>Ton e-mail</span>
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
      </div>
      <label className="contact-form__field"><span>Ton message</span>
        <textarea name="message" rows={5} maxLength={4000} required />
      </label>
      {mode === 'offline' && <p role="alert">Vérification indisponible. Réessaie sur <a href="https://stefe.app/">stefe.app</a> ou contacte-moi sur <a href="https://www.linkedin.com/in/stephanie-martinot-tellier-b046004b/">LinkedIn</a>.</p>}
      {open && (mode === 'draft' || mode === 'send') && <Turnstile key={attempt} onToken={setToken} />}
      {mode === 'draft' && <p>Ta messagerie ouvrira un brouillon. Il faudra encore l’envoyer.</p>}
      {status === 'error' && <p role="alert">Opération non confirmée. Vérifie la connexion et réessaie.</p>}
      <button className="contact-form__submit" disabled={!token || status === 'sending'}>
        <Send aria-hidden="true" />{status === 'sending' ? 'Vérification…' : mode === 'send' ? 'Envoyer le message' : 'Ouvrir ma messagerie'}
      </button>
      {recipient && <p className="contact-form__footer">Si le brouillon ne s’ouvre pas, écris à <a href={'mailto:' + recipient}>{recipient}</a>.</p>}
    </form>}
  </dialog>
}
