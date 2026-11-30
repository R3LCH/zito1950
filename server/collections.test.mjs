import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from './app.mjs'
import { hashPassword } from './password.mjs'
import { EMPTY_FILTERS, facetIndex, matches } from '../src/lib/catalogFilters.ts'

test('collection edits and assignments persist and drive combined filters', async (t) => {
  const dataDir = mkdtempSync(join(tmpdir(), 'zito-collections-'))
  const password = 'collections-local-test'
  const origin = 'http://localhost:5173'
  const application = createApp({ dataDir, env: { APP_ORIGIN: origin, ADMIN_PASSWORD_HASH: hashPassword(password) } })
  const server = application.app.listen(0, '127.0.0.1')
  await new Promise(resolve => server.once('listening', resolve))
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    application.close()
    rmSync(dataDir, { recursive: true, force: true })
  })
  const base = `http://127.0.0.1:${server.address().port}/api`
  let cookie = '', csrf = ''
  async function request(path, method = 'GET', body) {
    const response = await fetch(base + path, { method, headers: { Cookie: cookie, Origin: origin, 'X-CSRF-Token': csrf, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    cookie = response.headers.get('set-cookie')?.split(';')[0] ?? cookie
    const result = await response.json()
    csrf = result.csrf ?? csrf
    return { status: response.status, result }
  }
  const { result: original } = await request('/catalog')
  assert.deepEqual(original.collections.map(c => c.name), ['CLASSIC', 'HERITAGE', 'MANIFATTURA'])
  const collections = [{ ...original.collections[0], name: 'Classic Studio', image: { src: 'img/storia/perche-zito.jpg', alt: '' } }, ...original.collections.slice(1), { id: 'atelier', name: 'Atelier' }]
  const save = { collections, revision: original.revision }
  assert.equal((await request('/admin/collections', 'PUT', save)).status, 401)
  await request('/session')
  assert.equal((await request('/admin/login', 'POST', { password })).status, 200)
  const edited = await request('/admin/collections', 'PUT', save)
  assert.equal(edited.status, 200)
  assert.equal((await request('/admin/collections', 'PUT', save)).status, 409)
  const watch = edited.result.models.find(m => m.id === 'n7')
  const assign = { product: { ...watch, gender: 'uomo', collectionId: 'atelier' }, revision: edited.result.revision }
  assert.equal((await request('/admin/products/n7', 'PUT', { ...assign, product: { ...assign.product, collectionId: 'unknown' } })).status, 400)
  assert.equal((await request('/admin/products/n7', 'PUT', assign)).status, 200)
  const published = await fetch(base + '/catalog').then(r => r.json())
  assert.deepEqual(published.collections, collections)
  const facets = facetIndex(published.models)
  const visible = (filters) => published.models.filter(model => matches(model, facets(model), { ...EMPTY_FILTERS, ...filters }))
  assert.deepEqual(visible({ collections: ['atelier', 'classic'], gender: ['uomo'] }).map(m => m.id), ['n7'])
  assert.equal(visible({ collections: ['atelier'], gender: ['donna'] }).length, 0)
  assert.ok(visible({}).some(m => !m.collectionId))
})
