import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { createApp } from './app.mjs'
import { hashPassword } from './password.mjs'
import { EMPTY_FILTERS, facetIndex, matches } from '../src/lib/catalogFilters.ts'
import { collectionHash, collectionName, PRODUCTION_TILE_COUNT } from '../src/data/collections.ts'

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
  const expected = {
    en: ['Classic', 'Heritage', 'Manufacture'],
    de: ['Klassik', 'Tradition', 'Manufaktur'],
    pl: ['Klasyka', 'Dziedzictwo', 'Manufaktura'],
    ru: ['Классика', 'Наследие', 'Мануфактура'],
    uk: ['Класика', 'Спадщина', 'Мануфактура'],
  }
  for (const [locale, names] of Object.entries(expected)) {
    assert.deepEqual(original.collections.map(c => collectionName(c, locale)), names)
  }
  const defaultPaths = original.collections.map(c => c.image.src)
  assert.equal(new Set(defaultPaths).size, 3)
  for (const path of defaultPaths) {
    assert.match(path, /^img\/produzione\//)
    assert.ok(existsSync(new URL('../public/' + path, import.meta.url)))
    assert.ok(!original.siteImages.some(image => image.src === path))
    assert.ok(original.models.every(model => !model.images.some(image => image.src === path)))
  }
  const ownerCover = { src: 'img/storia/perche-zito.jpg', alt: '' }
  const db = new DatabaseSync(join(dataDir, 'shop.sqlite'))
  const legacy = JSON.parse(db.prepare('SELECT body FROM catalog WHERE id=1').get().body)
  legacy.collections = [
    { id: 'classic', name: 'Classic Studio', image: ownerCover },
    { id: 'heritage', name: 'Prestigio', nameTranslations: { en: 'Owner’s Prestige', de: '' } },
    { id: 'manifattura', name: 'MANIFATTURA' },
  ]
  db.prepare('UPDATE catalog SET body=? WHERE id=1').run(JSON.stringify(legacy))
  db.close()
  const { result: upgraded } = await request('/catalog')
  assert.deepEqual(upgraded.collections.map(c => c.image.src), [ownerCover.src, ...defaultPaths.slice(1)])
  assert.equal(upgraded.collections[0].name, 'Classic Studio')
  assert.equal(collectionName(upgraded.collections[0], 'en'), 'Classic Studio')
  assert.equal(collectionName(upgraded.collections[1], 'en'), 'Owner’s Prestige')
  assert.equal(collectionName(upgraded.collections[1], 'de'), 'Prestigio')
  assert.equal(collectionName(upgraded.collections[1], 'pl'), 'Prestiż')
  assert.equal(collectionName(upgraded.collections[2], 'de'), 'Manufaktur')
  const collections = [
    { ...upgraded.collections[0], nameTranslations: { en: 'Classic Studio Collection', de: 'Klassikstudio' } },
    ...upgraded.collections.slice(1),
    { id: 'atelier', name: 'Atelier' },
  ]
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
  assert.deepEqual(published.collections.slice(0, PRODUCTION_TILE_COUNT).map(c => c.id), ['classic', 'heritage', 'manifattura'])
  const facets = facetIndex(published.models)
  const visible = (filters) => published.models.filter(model => matches(model, facets(model), { ...EMPTY_FILTERS, ...filters }))
  assert.deepEqual(visible({ collections: ['atelier', 'classic'], gender: ['uomo'] }).map(m => m.id), ['n7'])
  assert.equal(visible({ collections: ['atelier'], gender: ['donna'] }).length, 0)
  assert.ok(visible({}).some(m => !m.collectionId))
  const [classic, heritage, manifattura, atelier] = published.collections
  const reordered = [heritage, { ...atelier, image: { src: 'img/produzione/classic.webp', alt: '' } }, { ...manifattura, image: null }, classic]
  assert.equal((await request('/admin/collections', 'PUT', {
    revision: published.revision, collections: [reordered[0], reordered[0], ...reordered.slice(2)],
  })).status, 400)
  assert.equal((await request('/admin/collections', 'PUT', {
    revision: published.revision, collections: reordered,
  })).status, 200)
  const after = await fetch(base + '/catalog').then(r => r.json())
  assert.deepEqual(after.collections.slice(0, PRODUCTION_TILE_COUNT).map(c => collectionHash(c.id)), [
    '#collezione-heritage', '#collezione-atelier', '#collezione-manifattura',
  ])
  assert.deepEqual(after.collections.find(c => c.id === 'classic').image, ownerCover)
  assert.equal(after.collections.find(c => c.id === 'classic').nameTranslations.en, 'Classic Studio Collection')
  assert.equal(after.collections.find(c => c.id === 'manifattura').image, null)
  assert.deepEqual(after.hero, published.hero)
  assert.deepEqual(after.siteImages, published.siteImages)
  assert.deepEqual(after.models, published.models)
})
