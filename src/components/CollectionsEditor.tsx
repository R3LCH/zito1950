import { useState } from 'react'
import { PRODUCTION_TILE_COUNT, type WatchCollection } from '../data/collections'
import type { Img } from '../data/types'
import { asset } from '../lib/asset'
import { t } from '../lib/i18n'
import { STATIC_PREVIEW } from '../lib/shop'

interface Props {
  collections: WatchCollection[]
  busy: boolean
  onUpload: (files: File[]) => Promise<Img[]>
  onSave: (collections: WatchCollection[]) => void
}

export default function CollectionsEditor({ collections, busy, onUpload, onSave }: Props) {
  const [draft, setDraft] = useState(collections)
  const update = (id: string, patch: Partial<WatchCollection>) =>
    setDraft((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item))
  const slots = ['In evidenza — prima', 'In evidenza — seconda', 'In evidenza — terza']
  const feature = (position: number, id: string) => setDraft((items) => {
    const index = items.findIndex((item) => item.id === id)
    if (index < 0 || index === position) return items
    return items.map((item, slot) => slot === position ? items[index] : slot === index ? items[position] : item)
  })
  return (
    <form className="max-w-3xl space-y-6" onSubmit={(event) => { event.preventDefault(); onSave(draft) }}>
      <h2 className="text-h2">{t('Collezioni')}</h2>
      <p className="text-ink-2">{t('Solo le tre collezioni in evidenza appaiono in Produzione. Le altre restano nei filtri del catalogo.')}</p>
      <fieldset disabled={busy} className="min-w-0 space-y-5">
        <legend className="sr-only">{t('Collezioni')}</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {draft.slice(0, PRODUCTION_TILE_COUNT).map((item, index) => (
            <label key={slots[index]} className="shop-label">{t(slots[index])}
              <select className="shop-input" value={item.id} onChange={(event) => feature(index, event.target.value)}>
                {draft.map(({ id, name }) => <option key={id} value={id} disabled={!name.trim()}>{name || t('Nome della collezione')}</option>)}
              </select>
            </label>
          ))}
        </div>
        {draft.map(({ id, name, image }, index) => (
          <div key={id} className="grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
            <label className="shop-label">{t('Nome della collezione')} {index + 1}
              {index < PRODUCTION_TILE_COUNT && <span className="self-start rounded-full border border-line px-2 py-0.5">{t(slots[index])}</span>}
              <input className="shop-input" value={name} onChange={(event) => update(id, { name: event.target.value })} required maxLength={60} />
            </label>
            <div className="space-y-2">
              <img src={asset(image?.src ?? 'logo.svg')} alt="" className={`aspect-[1.42] w-32 rounded-xl bg-well ${image ? 'object-cover' : 'object-contain p-2'}`} />
              <label className="shop-label">{t('Foto di copertina')} — {name}
                <input type="file" className="shop-input" accept="image/jpeg,image/png,image/webp" disabled={STATIC_PREVIEW} onChange={async (event) => {
                  const file = event.currentTarget.files?.[0]
                  event.currentTarget.value = ''
                  if (!file) return
                  const [uploaded] = await onUpload([file])
                  if (uploaded) update(id, { image: uploaded })
                }} />
              </label>
              {image && <button type="button" className="min-h-11 text-small underline" onClick={() => update(id, { image: null })}>{t('Ripristina il logo')}</button>}
            </div>
          </div>
        ))}
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn rounded-full" disabled={draft.length >= 50} onClick={() => setDraft((items) => [...items, { id: crypto.randomUUID(), name: '' }])}>{t('Aggiungi collezione')}</button>
          <button type="submit" className="btn rounded-full" disabled={STATIC_PREVIEW}>{t('Salva collezioni')}</button>
        </div>
      </fieldset>
    </form>
  )
}
