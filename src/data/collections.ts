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

export const DEFAULT_COLLECTIONS: WatchCollection[] = [
  { id: 'classic', name: 'CLASSIC', image: { src: covers.classic, alt: '' } },
  { id: 'heritage', name: 'HERITAGE', image: { src: covers.heritage, alt: '' } },
  { id: 'manifattura', name: 'MANIFATTURA', image: { src: covers.manifattura, alt: '' } },
]

export function withCollectionCovers(collections: WatchCollection[] = DEFAULT_COLLECTIONS): WatchCollection[] {
  return collections.map((item) => {
    const cover = item.image === undefined && DEFAULT_COLLECTIONS.find((entry) => entry.id === item.id)?.image
    return cover ? { ...item, image: cover } : item
  })
}
export const collectionHash = (id: string) => `#collezione-${id}`

export function collectionName(collection: WatchCollection, locale: Locale): string {
  return (locale !== 'it' && collection.nameTranslations?.[locale]?.trim()) || collection.name
}
