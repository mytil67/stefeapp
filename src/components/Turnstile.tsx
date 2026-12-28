import { useEffect, useRef, useState } from 'react'

type Widget = {
  render: (node: HTMLElement, options: Record<string, unknown>) => string
  remove: (id: string) => void
}

let loading: Promise<Widget> | undefined
function loadWidget() {
  if (!loading) loading = new Promise<Widget>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.onload = () => resolve((window as unknown as { turnstile: Widget }).turnstile)
    script.onerror = () => {
      loading = undefined
      script.remove()
      reject(new Error('Turnstile indisponible'))
    }
    document.head.append(script)
  })
  return loading
}

export function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    let remove: (() => void) | undefined
    const fail = () => {
      if (active) { onToken(''); setFailed(true) }
    }
    loadWidget().then(api => {
      if (!active || !box.current) return
      const id = api.render(box.current, {
        sitekey: '0x4AAAAAAHD9Sx22kqo-VasL',
        action: 'contact', language: 'fr', theme: 'dark',
        size: box.current.clientWidth < 300 ? 'compact' : 'flexible',
        callback: (token: string) => {
          if (active) { setFailed(false); onToken(token) }
        },
        'expired-callback': () => { if (active) onToken('') },
        'error-callback': fail, 'timeout-callback': fail,
      })
      remove = () => api.remove(id)
    }).catch(fail)
    return () => { active = false; remove?.(); onToken('') }
  }, [attempt, onToken])

  return <div>
    <div ref={box} />
    {failed && <p role="alert">Vérification indisponible. <button type="button" onClick={() => {
      setFailed(false)
      setAttempt(n => n + 1)
    }}>Réessayer</button></p>}
  </div>
}
