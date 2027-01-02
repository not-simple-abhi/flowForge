import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createApp } from '../src/app.ts'
import { readConfig } from '../src/config.ts'

const { origin } = readConfig({})
const server = createApp(origin).listen(0, '127.0.0.1')
await once(server, 'listening')
after(() => {
  server.close()
})
const address = server.address()
assert(address && typeof address !== 'string')
const url = 'http://127.0.0.1:' + address.port + '/api/health'

test('health and allowed browser origin', async () => {
  const r = await fetch(url, { headers: { origin } })
  assert.equal(r.status, 200)
  assert.equal(r.headers.get('access-control-allow-origin'), origin)
  assert.deepEqual(await r.json(), {
    success: true,
    message: 'FlowForge backend is running',
  })
})
test('preflight', async () => {
  const r = await fetch(url, {
    method: 'OPTIONS',
    headers: { origin, 'Access-Control-Request-Method': 'GET' },
  })
  assert.equal(r.status, 204)
  assert.equal(r.headers.get('access-control-allow-origin'), origin)
})
test('unlisted origin gets no CORS permission', async () => {
  const r = await fetch(url, { headers: { origin: 'https://example.org' } })
  assert.equal(r.headers.get('access-control-allow-origin'), null)
})
for (const [body, status] of [
  ['{}', 404],
  ['{', 400],
  ['["' + 'a'.repeat(110000) + '"]', 413],
] as const) {
  test('POST returns ' + status, async () => {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })
    assert.equal(r.status, status)
    assert.equal((await r.json()).success, false)
  })
}
test('rejects invalid configuration', () => {
  assert.throws(() => readConfig({ PORT: '-1' }))
  assert.throws(() => readConfig({ FRONTEND_URL: 'https://example.com/path' }))
})

test('liveness is independent of missing database configuration', async () => {
  const response = await fetch(new URL('/api/ready', url))
  assert.equal(response.status, 503)
  assert.equal((await fetch(url)).status, 200)
})

test('readiness follows database availability without exposing internal errors', async (t) => {
  let available = false
  const app = createApp(origin, async () => {
    if (!available) throw new Error('private connection details')
  })
  const instance = app.listen(0, '127.0.0.1')
  t.after(() => {
    instance.close()
  })
  await once(instance, 'listening')
  const host = instance.address()
  assert(host && typeof host !== 'string')
  const endpoint = 'http://127.0.0.1:' + host.port + '/api/ready'
  const failed = await fetch(endpoint)
  assert.equal(failed.status, 503)
  assert.deepEqual(await failed.json(), {
    success: false,
    message: 'Database unavailable',
  })
  available = true
  assert.equal((await fetch(endpoint)).status, 200)
})
