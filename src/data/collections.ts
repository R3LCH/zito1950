import type { Img } from './types.ts'
import type { Locale, TranslationLocale } from './localization.ts'

export interface WatchCollection {
  id: string
  name: string
  nameTranslations?: Partial<Record<TranslationLocale, string>>
  /** Omitted in legacy catalogues; null explicitly uses the logo. */
  image?: Img | null
}

/** Catalogue order is owner-managed: only its first three entries are featured. */
export const PRODUCTION_TILE_COUNT = 3

const covers = {
  classic: 'img/produzione/classic.webp',
  heritage: 'img/produzione/heritage.webp',
  manifattura: 'img/produzione/manifattura.webp',
} as const

const seeds = [
  { id: 'classic', name: 'CLASSIC', italian: 'Classica', nameTranslations: { en: 'Classic', de: 'Klassik', pl: 'Klasyka', ru: 'Классика', uk: 'Класика' } },
  { id: 'heritage', name: 'HERITAGE', italian: 'Prestigio', nameTranslations: { en: 'Heritage', de: 'Tradition', pl: 'Dziedzictwo', ru: 'Наследие', uk: 'Спадщина' } },
  { id: 'manifattura', name: 'MANIFATTURA', italian: 'Eccellenza', nameTranslations: { en: 'Manufacture', de: 'Manufaktur', pl: 'Manufaktura', ru: 'Мануфактура', uk: 'Мануфактура' } },
] as const

const italianNames = {
  classic: { en: 'Classic', de: 'Klassik', pl: 'Klasyka', ru: 'Классика', uk: 'Класика' },
  heritage: { en: 'Prestige', de: 'Prestige', pl: 'Prestiż', ru: 'Престиж', uk: 'Престиж' },
  manifattura: { en: 'Excellence', de: 'Exzellenz', pl: 'Doskonałość', ru: 'Совершенство', uk: 'Досконалість' },
}

export const DEFAULT_COLLECTIONS: WatchCollection[] = seeds.map(({ id, name, nameTranslations }) => ({
  id, name, nameTranslations, image: { src: covers[id], alt: '' },
}))

export function withCollectionDefaults(collections: WatchCollection[] = DEFAULT_COLLECTIONS): WatchCollection[] {
  return collections.map((item) => {
    const seed = seeds.find(({ id }) => id === item.id)
    if (!seed) return item
    const name = item.name.trim().toUpperCase()
    const defaults = name === seed.name ? seed.nameTranslations
      : name === seed.italian.toUpperCase() ? italianNames[seed.id] : undefined
    return {
      ...item,
      ...(item.image === undefined && { image: { src: covers[seed.id], alt: '' } }),
      ...(defaults && { nameTranslations: { ...defaults, ...item.nameTranslations } }),
    }
  })
}
export const collectionHash = (id: string) => `#collezione-${id}`

export function collectionName(collection: WatchCollection, locale: Locale): string {
  return (locale !== 'it' && collection.nameTranslations?.[locale]?.trim()) || collection.name
}
