import test from 'node:test'
import assert from 'node:assert/strict'
import contact from '../api/contact.js'

test('contact - validation, transport and confirmation', async t => {
  const valid = { name: 'Test', email: 'test@example.org', message: 'Bonjour', token: 'jeton', draft: false }
  const run = async (body, method = 'POST') => {
    const res = {
      code: 200, setHeader() {}, status(code) { this.code = code; return this },
      json(value) { this.value = value }, end() {},
    }
    await contact({ method, headers: { 'content-type': 'application/json' }, body }, res)
    return res
  }
  let verification = { success: true, hostname: 'stefe.app', action: 'contact' }
  const send = t.mock.method(globalThis, 'fetch', async url => Response.json(
    String(url).includes('siteverify') ? verification : { id: 'mock' }))
  delete process.env.RESEND_API_KEY
  delete process.env.TURNSTILE_SECRET_KEY
  assert.equal((await run({}, 'GET')).value.available, false)
  assert.equal((await run(valid)).code, 503)
  process.env.RESEND_API_KEY = 'test'
  process.env.TURNSTILE_SECRET_KEY = 'test'
  assert.equal((await run({ ...valid, token: '' })).code, 403)
  for (const bad of [{ email: 'bad' }, { message: ' ' }, { website: 'bot' }, { message: 'x'.repeat(4001) }]) {
    assert.equal((await run({ ...valid, ...bad })).code, 400)
  }
  assert.equal(send.mock.callCount(), 0)
  assert.equal((await run(valid)).value.sent, true)
  const sent = JSON.parse(send.mock.calls[1].arguments[1].body)
  assert.equal(sent.reply_to, valid.email)
  assert.deepEqual(sent.to, ['stefe@stefe.app'])
  assert.match(sent.text, /Page : inconnue/)
  const lastText = () => JSON.parse(send.mock.calls.at(-1).arguments[1].body).text
  await run({ ...valid, page: '/projets/repa' })
  assert.match(lastText(), /Page : \/projets\/repa\n/)
  await run({ ...valid, page: '/x\nBcc: a@b.fr' })
  assert.match(lastText(), /Page : inconnue/)
  verification = { ...verification, hostname: 'autre.example' }
  assert.equal((await run(valid)).code, 403)
  verification = { ...verification, hostname: 'stefe.app' }
  send.mock.mockImplementation(async url => String(url).includes('siteverify')
    ? Response.json(verification) : new Response(null, { status: 403 }))
  assert.equal((await run(valid)).code, 502)
})
