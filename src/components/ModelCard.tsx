import { useRef, useState } from 'react'
import Picture from './Picture'
import { Arrows, Swatches, resolveView, useSwipe } from './Gallery'
import { contatti, orologi } from '../data/content'
import { t, useContent, useLocale } from '../lib/i18n'
import type { Model, Variant } from '../data/types'
import { isVideo, posterOf } from '../data/media'
import { availabilityOf } from '../lib/catalogFilters'
import { BuyButton } from './Cart'
import { productHref } from '../lib/productLinks'

/** mailto link for an information request about a model (codes of the chosen variant). */
export function infoHref(model: Model, codes: string[] = model.codes): string {
  const subject = `${t(orologi.catalog.mailSubject)}${model.name} (${codes.join(', ')})`
  return `mailto:${contatti.email}?subject=${encodeURIComponent(subject)}`
}

/** Price style shared by the card, the dialog and the recommendations; colour comes from `priceTone`. */
export const priceClass = 'font-sans text-base font-medium tabular-nums'

/** Out-of-stock watches stay listed, with a quieter price; store-only watches keep theirs. */
export const priceTone = (model: Model, variant?: Variant) => (availabilityOf(model, variant) === 'out-of-stock' ? 'text-muted' : 'text-ink')

export function statusLabel(model: Model, variant?: Variant): string | null {
  const availability = availabilityOf(model, variant)
  return availability === 'out-of-stock' ? t('Esaurito') : availability === 'store-only' ? t('Solo in negozio') : null
}

// White ground, ink text and a hairline so labels stay legible on the white product photos.
const tag = 'inline-block border font-sans font-medium uppercase leading-[1.2]'
const plain = 'border-ink bg-bg text-ink'
// The only gold in the page UI: a single piece. Flat colour, no gradient; text 5.78:1 on its ground.
const gold = 'border-gold bg-gold-wash text-gold'
const sized = 'px-2 py-[5px] text-[0.6875rem] tracking-[0.08em] lg:tracking-[0.14em]'
export const statusTag = `${tag} ${plain} ${sized}`
/** Smaller labels laid over a card photo, so they never cover the watch. */
const overlaySized = 'px-1.5 py-[3px] text-[0.5625rem] tracking-[0.1em]'

/** One-of-one, new, limited-edition and status labels; the caller picks the direction (column on cards, row in the dialog). */
export function Tags({ model, variant, overlay = false, className = '' }: { model: Model; variant?: Variant; overlay?: boolean; className?: string }) {
  const status = statusLabel(model, variant)
  const oneOfOne = model.oneOfOne || variant?.oneOfOne
  const limited = model.limitedEdition || variant?.limitedEdition
  if (!oneOfOne && !model.isNew && !limited && !status) return null
  const size = overlay ? overlaySized : sized
  const label = `${tag} ${plain} ${size}`
  return (
    <span className={`flex items-start gap-1 ${className}`}>
      {oneOfOne && <span className={`${tag} ${gold} ${size}`}>1 of 1</span>}
      {model.isNew && <span className={label}>{t('Nuovo')}</span>}
      {limited && <span className={label}>{t('Edizione limitata')}</span>}
      {status && <span className={label}>{status}</span>}
    </span>
  )
}

/** «Only piece available» on a 1 of 1 watch until it sells; the remaining-pieces count is shown only in the admin. */
export function OnlyPieceNote({ model, variant, className = '' }: { model: Model; variant?: Variant; className?: string }) {
  if (!(model.oneOfOne || variant?.oneOfOne) || availabilityOf(model, variant) === 'out-of-stock') return null
  return (
    <p className={`border-l-2 border-ink pl-2 font-sans text-xs font-medium uppercase leading-snug tracking-[0.12em] text-ink ${className}`}>
      {t('Unico pezzo disponibile')}
    </p>
  )
}

interface Props {
  model: Model
  onOpen: (model: Model, trigger: HTMLElement, variant: number, image: number) => void
}

export default function ModelCard({ model, onOpen }: Props) {
  const { orologi, site } = useContent()
  const { locale } = useLocale()
  const [variant, setVariant] = useState(0)
  const [index, setIndex] = useState(0)
  const view = resolveView(model, variant)
  const image = view.stills[index] ?? view.stills[0]
  const count = view.stills.length
  // The dialog lists photos and videos; open it on the same photo (a poster opens its video).
  const mediaIndex = Math.max(0, view.images.findIndex((item) => item.src === image?.src || isVideo(item.src) && posterOf(item.src) === image?.src))
  const titleId = `model-${model.id}-name`
  const detailsRef = useRef<HTMLButtonElement>(null)
  const swipe = useSwipe((dir) => setIndex((i) => (i + dir + count) % count))

  return (
    <article aria-labelledby={titleId} className="group flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden bg-bg" {...swipe}>
        <button
          type="button"
          onClick={() => detailsRef.current && onOpen(model, detailsRef.current, variant, mediaIndex)}
          className="block h-full w-full cursor-pointer"
          tabIndex={-1}
          aria-hidden="true"
        >
          {image && (
            <Picture
              key={image.src}
              src={image.src.replace('img/models/', 'img/cards/')}
              alt={image.alt}
              sizes="(min-width: 1024px) 380px, 45vw"
              pictureClassName="block h-full w-full"
              className="h-full w-full object-contain transition-transform duration-500 ease-out-quint [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
            />
          )}
        </button>
        <Arrows
          count={count}
          index={index}
          onChange={setIndex}
          label={model.name}
          className="[@media(hover:hover)_and_(pointer:fine)]:opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
        />
        <Tags model={model} variant={view.current} overlay className="pointer-events-none absolute left-1.5 top-1.5 max-w-[calc(100%-0.75rem)] flex-col" />
      </div>
      <div className="flex flex-1 flex-col border-b border-line pt-4 pb-4">
        <h3 id={titleId} className="font-serif text-lg leading-snug lg:text-xl">
          <a href={productHref('model', model.id, locale, view.current?.id)}>{model.name}</a>
        </h3>
        <p className="mt-1 text-xs text-muted">
          <span className="sr-only">{view.codes.length > 1 ? site.labels.codes : site.labels.code}: </span>
          {view.codes.join(' · ')}
          {view.current && <span className="text-ink-2"> · {view.current.label}</span>}
        </p>
        <p className={`mt-1 ${priceClass} ${priceTone(model, view.current)}`}>
          <span className="sr-only">{site.labels.price}: </span>
          {view.price}
        </p>
        <OnlyPieceNote model={model} variant={view.current} className="mt-2" />
        <div className="-ml-3 mt-1">
          <Swatches
            model={model}
            value={variant}
            onChange={(i) => {
              setVariant(i)
              setIndex(0)
            }}
          />
        </div>
        <div className="mt-auto flex flex-col pt-3">
          <button
            ref={detailsRef}
            type="button"
            onClick={(e) => onOpen(model, e.currentTarget, variant, mediaIndex)}
            className="link-arrow min-h-11 w-full cursor-pointer text-left"
            aria-haspopup="dialog"
            aria-describedby={titleId}
          >
            <span>{orologi.catalog.details}</span>
          </button>
          <BuyButton modelId={model.id} variant={variant} />
          <a
            href={infoHref(model, view.codes)}
            aria-describedby={titleId}
            className="flex min-h-11 w-full items-center py-1 text-[0.8125rem] leading-tight tracking-normal text-ink-2 underline decoration-line underline-offset-4 [overflow-wrap:anywhere] hover:decoration-current lg:text-small"
          >
            {site.cta.info}
          </a>
        </div>
      </div>
    </article>
  )
}
