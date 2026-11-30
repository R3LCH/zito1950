import { collectionHash, PRODUCTION_IDS } from '../data/collections'
import { asset } from '../lib/asset'
import { t } from '../lib/i18n'
import { useShop } from '../lib/shop'

export default function Produzione() {
  const { collections } = useShop().catalog
  return (
    <section id="produzione" aria-labelledby="produzione-title" className="mb-6 scroll-mt-[calc(var(--header-h)+1rem)] md:mb-10">
      <h2 id="produzione-title" className="mb-5 flex items-center gap-3 text-center font-serif text-lg uppercase tracking-[.12em] before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line sm:text-h3 md:mb-8 md:gap-6">
        {t('Produzione')}
      </h2>
      <ul className="grid grid-cols-3 gap-1 sm:gap-4 lg:gap-6">
        {PRODUCTION_IDS.map((id) => {
          const tile = collections.find((item) => item.id === id)
          if (!tile) return null
          return (
            <li key={id} className="min-w-0">
              <a href={collectionHash(id)} className="group relative isolate flex aspect-[1.42] min-h-16 items-end justify-center bg-well text-center">
                <img src={asset(tile.image?.src ?? 'logo.svg')} alt="" loading="lazy" className={tile.image ? 'absolute inset-0 -z-10 size-full object-cover' : 'absolute inset-x-0 top-[15%] -z-10 mx-auto h-[45%] w-[65%] object-contain'} />
                <span className={`w-full px-0.5 py-1 font-serif text-[clamp(.65rem,3vw,1.5rem)] leading-tight [overflow-wrap:anywhere] group-hover:underline sm:py-2 ${tile.image ? 'bg-ink/80 text-white' : 'text-ink'}`}>
                  {tile.name}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
