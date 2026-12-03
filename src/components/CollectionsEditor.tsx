import { useState } from 'react'
import { PRODUCTION_TILE_COUNT, type WatchCollection } from '../data/collections'
import type { Img } from '../data/types'
import { LANGUAGE_NAMES, LOCALES, type Locale } from '../data/localization'
import { AutoTranslateHint, Field, useAutoTranslate, type TranslatableField } from '../lib/autoTranslate'
import { asset } from '../lib/asset'
import { t } from '../lib/i18n'
import { STATIC_PREVIEW } from '../lib/shop'

const FEATURED_TAGS = ['In evidenza — prima', 'In evidenza — seconda', 'In evidenza — terza']

interface Props {
  collections: WatchCollection[]
  busy: boolean
  onUpload: (files: File[]) => Promise<Img[]>
  onSave: (collections: WatchCollection[]) => void
}

export default function CollectionsEditor({ collections, busy, onUpload, onSave }: Props) {
  const [draft, setDraft] = useState(collections)
  const [language, setLanguage] = useState<Locale>('it')
  const { status, busy: translating, translate } = useAutoTranslate()
  const [featuredIds, setFeaturedIds] = useState(() => collections.slice(0, PRODUCTION_TILE_COUNT).map(({ id }) => id))
  const update = (id: string, patch: Partial<WatchCollection>) =>
    setDraft((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item))
  const writeName = (id: string, locale: Locale, name: string, overwrite = true) => {
    setDraft(items => items.map(item => {
      if (item.id !== id) return item
      const current = locale === 'it' ? item.name : item.nameTranslations?.[locale]
      if (!overwrite && current?.trim()) return item
      return locale === 'it' ? { ...item, name } : { ...item, nameTranslations: { ...item.nameTranslations, [locale]: name } }
    }))
  }
  const canSave = !translating && draft.every(item => item.name.trim())
  const feature = (position: number, id: string) => setFeaturedIds((ids) => {
    const previousPosition = ids.indexOf(id)
    return ids.map((currentId, index) => {
      if (index === position) return id
      return index === previousPosition ? ids[position] : currentId
    })
  })
  return (
    <form className="max-w-3xl space-y-6" onSubmit={(event) => {
      event.preventDefault()
      if (!canSave) return
      onSave([
        ...featuredIds.flatMap((id) => draft.find((item) => item.id === id) ?? []),
        ...draft.filter(({ id }) => !featuredIds.includes(id)),
      ])
    }}>
      <h2 className="text-h2">{t('Collezioni')}</h2>
      <p className="text-ink-2">{t('Solo le tre collezioni in evidenza appaiono in Produzione. Le altre restano nei filtri del catalogo.')}</p>
      <label className="shop-label">
        {t('Lingua dei contenuti')}
        <select className="shop-input self-start" value={language} onChange={(event) => {
          const next = LOCALES.find(code => code === event.target.value)
          if (next) setLanguage(next)
        }}>
          {LOCALES.map(code => <option key={code} value={code}>{LANGUAGE_NAMES[code]}</option>)}
        </select>
      </label>
      <AutoTranslateHint status={status} />
      <fieldset disabled={busy} className="min-w-0 space-y-5">
        <legend className="sr-only">{t('Collezioni')}</legend>
        {draft.map(({ id, name, image, nameTranslations }, index) => {
          const position = featuredIds.indexOf(id)
          return (
            <div key={id} className="grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
              <div className="space-y-3">
                <Field label={`${t('Nome della collezione')} ${index + 1}`} busy={translating} onTranslate={() => {
                  const field: TranslatableField = {
                    read: locale => locale === 'it' ? name : nameTranslations?.[locale],
                    fill: (locale, value, overwrite) => {
                      if (typeof value !== 'string' || value.trim().length > 60) throw new Error('Invalid collection name translation')
                      writeName(id, locale, value, overwrite)
                    },
                  }
                  translate(language, field)
                }}>
                  {inputId => <input id={inputId} className="shop-input" value={language === 'it' ? name : nameTranslations?.[language] ?? ''}
                    placeholder={language === 'it' ? undefined : name} onChange={event => writeName(id, language, event.target.value)}
                    required={language === 'it'} maxLength={60} readOnly={translating} />}
                </Field>
                <label className="shop-label">{t('Posizione in Produzione')}<span className="sr-only"> — {name || index + 1}</span>
                  <select className="shop-input self-start rounded-full" value={position} onChange={(event) => feature(Number(event.target.value), id)}>
                    <option value={-1} disabled={position !== -1}>{t('Non in evidenza')}</option>
                    {FEATURED_TAGS.map((tag, slot) => <option key={tag} value={slot}>{t(tag)}</option>)}
                  </select>
                </label>
              </div>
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
          )
        })}
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn rounded-full" disabled={draft.length >= 50} onClick={() => setDraft((items) => [...items, { id: crypto.randomUUID(), name: '' }])}>{t('Aggiungi collezione')}</button>
          <button type="submit" className="btn rounded-full" disabled={STATIC_PREVIEW || !canSave}>{t('Salva collezioni')}</button>
        </div>
      </fieldset>
    </form>
  )
}
