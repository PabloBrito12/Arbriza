import assert from 'node:assert/strict'
import handler from '../api/contact.ts'

const cases = []
function test(name, run) {
  cases.push({ name, run })
}

function makeResponse() {
  return {
    code: undefined,
    body: undefined,
    status(code) {
      this.code = code
      return this
    },
    json(body) {
      this.body = body
      return this
    },
  }
}

function makeRequest(method, body, ip = `test-${Math.random()}`) {
  return { method, body, headers: { 'x-forwarded-for': ip } }
}

test('rejects methods other than POST', async () => {
  const res = makeResponse()
  await handler(makeRequest('GET'), res)

  assert.equal(res.code, 405)
  assert.deepEqual(res.body, { ok: false })
})

test('rejects invalid contact data', async () => {
  const res = makeResponse()
  await handler(makeRequest('POST', { name: 'A' }), res)

  assert.equal(res.code, 400)
  assert.deepEqual(res.body, { ok: false })
})

test('silently accepts a filled honeypot without sending email', async () => {
  const originalEnv = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_EMAIL: process.env.CONTACT_EMAIL,
    FROM_EMAIL: process.env.FROM_EMAIL,
  }
  delete process.env.RESEND_API_KEY
  delete process.env.CONTACT_EMAIL
  delete process.env.FROM_EMAIL

  try {
    const res = makeResponse()
    await handler(makeRequest('POST', {
      name: 'Test Person',
      email: 'person@example.com',
      business: 'Test Business',
      service: 'Web design',
      message: 'This is a valid test message.',
      privacy: true,
      website: 'https://spam.example',
    }), res)

    assert.equal(res.code, 200)
    assert.deepEqual(res.body, { ok: true })
  } finally {
    for (const [key, value] of Object.entries(originalEnv)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
})

let failures = 0
for (const { name, run } of cases) {
  try {
    await run()
    console.log(`PASS ${name}`)
  } catch (error) {
    failures++
    console.error(`FAIL ${name}`, error)
  }
}

console.log(`${cases.length - failures}/${cases.length} tests passed`)
if (failures > 0) process.exitCode = 1
