import type { Img } from './types.ts'

export interface WatchCollection {
  id: string
  name: string
  image?: Img
}

export const PRODUCTION_IDS = ['classic', 'heritage', 'manifattura'] as const
export const DEFAULT_COLLECTIONS: WatchCollection[] = [
  { id: 'classic', name: 'CLASSIC' },
  { id: 'heritage', name: 'HERITAGE' },
  { id: 'manifattura', name: 'MANIFATTURA' },
]
export const collectionHash = (id: string) => `#collezione-${id}`
