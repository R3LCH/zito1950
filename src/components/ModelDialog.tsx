import { useEffect, useRef, useState } from 'react'
import Picture from './Picture'
import Recommended from './Recommended'
import { OnlyPieceNote, Tags, infoHref, priceClass, priceTone, statusTag } from './ModelCard'
import { Arrows, Swatches, resolveView, useSwipe } from './Gallery'
import { t, useContent, useLocale } from '../lib/i18n'
import { genderOf } from '../lib/catalogFilters'
import type { Model } from '../data/types'
import { dims } from '../lib/imageMeta'
import { isVideo, posterOf } from '../data/media'
import ProductVideo from './ProductVideo'
import { BuyButton } from './Cart'
import { setProductUrl } from '../lib/productLinks'

interface Props {
  model: Model | null
  /** Element focused again once the dialog closes. */
  trigger: HTMLElement | null
  /** Variant and photo shown on the card when it was opened. */
  initialVariant: number
  initialImage: number
  /** Public models offered under "Scopri anche". */
  models: Model[]
  onClose: () => void
  /** Switches the open dialog to another model. */
  onSelect: (model: Model) => void
}

export default function ModelDialog({ model, models, trigger, initialVariant, initialImage, onClose, onSelect }: Props) {
  const { orologi, site } = useContent()
  const { locale } = useLocale()
  const ref = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const switched = useRef(false)
  const swiped = useRef(false)
  const [active, setActive] = useState(0)
  const [variant, setVariant] = useState(0)
  const isOpen = !!model
  const modelId = model?.id

  // Open/close follows presence only, so switching models keeps the dialog (and its focus trap) in place.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !isOpen) return
    if (!dialog.open) dialog.showModal()
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
      if (dialog.open) dialog.close()
      trigger?.focus()
    }
  }, [isOpen, trigger])

  useEffect(() => {
    setActive(initialImage)
    setVariant(initialVariant)
    if (!switched.current) return
    switched.current = false
    // Instant jump: the new model replaces the old one in place; a long smooth scroll would only add latency.
    if (ref.current) ref.current.scrollTop = 0
    titleRef.current?.focus({ preventScroll: true })
  }, [modelId, initialVariant, initialImage])

  const select = (next: Model) => {
    switched.current = true
    onSelect(next)
  }

  const view = model ? resolveView(model, variant) : null
  const count = view?.images.length ?? 0
  const swipe = useSwipe((dir) => {
    if (count < 2) return
    swiped.current = true
    setActive((i) => (i + dir + count) % count)
  })
  const titleId = 'model-dialog-title'
  const image = view?.images[active] ?? view?.images[0]
  const video = !!image && isVideo(image.src)
  // Uploaded media carry their own pixel size; bundled photos come from the manifest.
  const size = image && (image.width && image.height ? { w: image.width, h: image.height } : dims(image.src))
  // The first gallery item determines the layout; switching photos cannot resize the dialog or move the arrows.
  const first = view?.images[0]
  const frame = first && (first.width && first.height ? { w: first.width, h: first.height } : dims(first.src))
  const ratio = frame ? frame.w / frame.h : 1
  const wide = ratio > 1.3
  const capVh = wide ? 60 : 70

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        // Clicks on the ::backdrop target the dialog element itself.
        if (e.target === e.currentTarget) onClose()
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-bg p-0 text-ink backdrop:bg-ink/30 md:m-auto md:h-auto md:max-h-[90dvh] md:w-[min(1040px,calc(100%-4rem))] md:border md:border-line"
    >
      {model && (
        <div className="relative">
          <div className="sticky top-0 z-10 flex justify-end bg-bg/95 p-2 md:top-4 md:h-0 md:bg-transparent md:p-0 md:pr-4">
            <button
              type="button"
              onClick={onClose}
              aria-label={site.labels.close}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-bg/90 text-ink backdrop-blur transition-colors duration-200 hover:border-ink hover:bg-well"
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M4 4l12 12M16 4L4 16" />
              </svg>
            </button>
          </div>
          <div className={`grid gap-8 px-5 pb-10 md:gap-12 md:p-12 ${wide ? '' : 'md:grid-cols-2'}`}>
            <div>
              {image && (
                // Swiping a video would fight its seek bar, so only photos swipe; the thumbnails switch media.
                <div className="flex justify-center" {...(video ? {} : swipe)}>
                  <div
                    className="relative w-full"
                    style={video
                      ? size && { maxWidth: `min(${size.w}px, calc(${capVh}vh * ${size.w / size.h}))` }
                      : { maxWidth: `min(${frame?.w ?? 940}px, ${capVh * ratio}vh)`, aspectRatio: ratio }}
                  >
                    {video ? (
                      <ProductVideo key={image.src} src={image.src} label={image.alt || model.name} width={size?.w} height={size?.h} />
                    ) : (
                      <>
                        <div
                          className={`absolute inset-0 ${count > 1 ? 'cursor-pointer select-none' : ''}`}
                          onPointerDown={() => { swiped.current = false }}
                          onDragStart={event => event.preventDefault()}
                          onClick={count > 1 ? event => {
                            if (swiped.current) return
                            const { left, width } = event.currentTarget.getBoundingClientRect()
                            const dir = event.clientX < left + width / 2 ? -1 : 1
                            setActive(i => (i + dir + count) % count)
                          } : undefined}
                        >
                          <Picture
                            key={image.src}
                            src={image.src}
                            alt={image.alt}
                            width={size?.w}
                            height={size?.h}
                            loading="eager"
                            sizes={wide ? '(min-width: 768px) 940px, 100vw' : '(min-width: 768px) 480px, 100vw'}
                            pictureClassName="block h-full w-full"
                            className="h-full w-full object-scale-down"
                          />
                        </div>
                        <Arrows count={count} index={active} onChange={setActive} label={model.name} />
                      </>
                    )}
                  </div>
                </div>
              )}
              {count > 1 && view && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {view.images.map((im, i) => (
                    <li key={im.src}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-pressed={i === active}
                        aria-label={`${isVideo(im.src) ? t('Mostra video') : orologi.catalog.viewImage} ${i + 1}${im.alt ? `: ${im.alt}` : ''}`}
                        className={`relative block h-14 w-14 cursor-pointer bg-bg ${i === active ? 'outline outline-1 outline-ink' : 'outline outline-1 outline-line'}`}
                      >
                        <Picture src={isVideo(im.src) ? posterOf(im.src) : im.src.replace('img/models/', 'img/cards/')} alt="" sizes="56px" pictureClassName="block h-full w-full" className="h-full w-full object-contain" />
                        {isVideo(im.src) && (
                          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-bg/90 text-ink">
                              <svg width="10" height="10" viewBox="0 0 14 14" fill="currentColor"><path d="M3.5 1.8v10.4L12 7z" /></svg>
                            </span>
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className={wide ? 'grid gap-8 md:grid-cols-2 md:gap-12' : 'max-w-[60ch]'}>
              <div className={wide ? 'max-w-[60ch]' : undefined}>
                <h2 id={titleId} ref={titleRef} tabIndex={-1} className="font-serif text-h2 focus:outline-none focus-visible:outline-none">
                  {model.name}
                </h2>
                <p className="mt-2 text-small text-muted">
                  {view!.codes.length > 1 ? site.labels.codes : site.labels.code}: {view!.codes.join(' · ')}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <p className={`${priceClass} ${priceTone(model, view!.current)}`}>
                    <span className="sr-only">{site.labels.price}: </span>
                    {view!.price}
                  </p>
                  <BuyButton modelId={model.id} variant={variant} beforeOpen={onClose} besidePrice />
                </div>
                <div className="mt-3 flex flex-wrap items-start gap-1">
                  <Tags model={model} variant={view!.current} className="flex-wrap" />
                  <span className={statusTag}>
                    <span className="sr-only">{t('Linea:')} </span>
                    {t({ uomo: 'Uomo', donna: 'Donna', unisex: 'Unisex' }[genderOf(model)])}
                  </span>
                </div>
                <OnlyPieceNote model={model} variant={view!.current} className="mt-3" />
                {model.engravable && <p className="mt-3 text-small text-muted">{t('Incisione sul retro della cassa disponibile: la scegli nel carrello.')}</p>}
                {model.variants && model.variants.length > 1 && (
                  <div className="-ml-3 mt-3">
                    <Swatches
                      model={model}
                      value={variant}
                      size="md"
                      onChange={(i) => {
                        setVariant(i)
                        setActive(0)
                        setProductUrl('model', model.id, locale, model.variants?.[i]?.id)
                      }}
                    />
                  </div>
                )}
                {(model.quote?.text.trim() || model.quote?.author?.trim()) && (
                  <figure className="mt-8 border-l border-line pl-5">
                    {model.quote.text.trim() && <blockquote className="font-serif text-xl italic leading-snug">“{model.quote.text}”</blockquote>}
                    {model.quote.author?.trim() && (
                      <figcaption className={`${model.quote.text.trim() ? 'mt-2 ' : ''}text-small text-muted`}>— {model.quote.author}</figcaption>
                    )}
                  </figure>
                )}
                {model.description && <p className="mt-6 text-ink-2">{model.description}</p>}
              </div>
              <div>
                {/* In the stacked layout the grid gap already separates the columns. */}
                <h3 className={`${wide ? '' : 'mt-8 '}font-sans text-eyebrow uppercase tracking-[0.18em] font-medium text-ink-2`}>
                  {site.labels.specs}
                </h3>
                <ul className="mt-3 border-t border-line">
                  {view!.specs.map((s) => (
                    <li key={s} className="border-b border-line py-2.5 text-small">
                      {s}
                    </li>
                  ))}
                </ul>
                <BuyButton modelId={model.id} variant={variant} beforeOpen={onClose} />
                <a href={infoHref(model, view!.codes)} className="btn btn-motion mt-8 w-full sm:w-auto">
                  {site.cta.info}
                </a>
              </div>
            </div>
          </div>
          <Recommended current={model} models={models} onSelect={select} />
        </div>
      )}
    </dialog>
  )
}
