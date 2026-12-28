import test from 'node:test'
import assert from 'node:assert/strict'
import contact from '../api/contact.js'

test('contact - validation, transport and confirmation', async t => {
  const valid = { name: 'Test', email: 'test@example.org', message: 'Bonjour' }
  const run = async (body, method = 'POST') => {
    const res = {
      code: 200, setHeader() {}, status(code) { this.code = code; return this },
      json(value) { this.value = value }, end() {},
    }
    await contact({ method, headers: { 'content-type': 'application/json' }, body }, res)
    return res
  }
  const send = t.mock.method(globalThis, 'fetch', async () => Response.json({ id: 'mock' }))
  delete process.env.RESEND_API_KEY
  assert.equal((await run({}, 'GET')).value.available, false)
  assert.equal((await run(valid)).code, 503)
  process.env.RESEND_API_KEY = 'test'
  for (const bad of [{ email: 'bad' }, { message: ' ' }, { website: 'bot' }, { message: 'x'.repeat(4001) }]) {
    assert.equal((await run({ ...valid, ...bad })).code, 400)
  }
  assert.equal(send.mock.callCount(), 0)
  assert.equal((await run(valid)).value.sent, true)
  const sent = JSON.parse(send.mock.calls[0].arguments[1].body)
  assert.equal(sent.reply_to, valid.email)
  assert.deepEqual(sent.to, ['stefe@stefe.app'])
  send.mock.mockImplementation(async () => new Response(null, { status: 403 }))
  assert.equal((await run(valid)).code, 502)
})
