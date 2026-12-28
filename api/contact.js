// Vercel Node function. Credentials stay on the server.
export default async function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const key = process.env.RESEND_API_KEY
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim()
  if (req.method === 'GET') return res.json({ available: Boolean(key), protected: Boolean(secret) })
  if (req.method !== 'POST') return res.status(405).end()
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return res.status(415).end()
  const { name, email, message, website, token, draft, page } = req.body ?? {}
  if (website) return res.status(400).end()
  if (typeof token !== 'string' || !token.trim() || token.length > 2048) return res.status(403).end()
  if (!secret) return res.status(503).end()
  if (draft !== !key) return res.status(409).end()
  if (!draft && (![name,email,message].every(s => typeof s === 'string' && s.trim())
      || name.length > 100 || message.length > 4000 || email.length > 254
      || /[\r\n]/.test(name) || !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email))) {
    return res.status(400).end()
  }
  try {
    const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(6000),
    })
    if (!verification.ok) return res.status(503).end()
    const result = await verification.json()
    if (result.success !== true || result.hostname !== 'stefe.app' || result.action !== 'contact') {
      return res.status(403).end()
    }
  } catch {
    return res.status(503).end()
  }
  const origin = typeof page === 'string' && /^\/(projets\/[a-z0-9-]{1,40})?$/.test(page) ? page : 'inconnue'
  if (draft) return res.json({ recipient: 'stefe@stefe.app' })
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Stefe <contact@stefe.app>',
        to: ['stefe@stefe.app'], reply_to: email,
        subject: 'Contact depuis le portfolio Stefe',
        text: name + ' <' + email + '>\nPage : ' + origin + '\n\n' + message,
      }),
    })
    if (response.ok && (await response.json()).id) return res.json({ sent: true })
  } catch {
    // Never log message contents or credentials.
  }
  return res.status(502).end()
}
