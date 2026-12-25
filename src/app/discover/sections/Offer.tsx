'use client'
import StackScene from './StackScene'
import { offer, sources as homeSources } from '../content'
import { useBuyUrl, useSaleActive } from '@/lib/useSale'
import { LIST_PACK_PRICE, SALE_PACK_PRICE } from '@/lib/sale'

/** `sources` defaults to the homepage list; other pages pass their own. */
export default function Offer({ sources = homeSources }: { sources?: typeof homeSources } = {}) {
  const buyUrl = useBuyUrl()
  const sale = useSaleActive()
  return (
    <section id="shop" aria-labelledby="shop-title" className="bg-ink text-white">
      <StackScene>
        <h2 id="shop-title" className="font-serif text-[clamp(3rem,13vw,4rem)] leading-[1] tracking-[-0.026em] md:text-[clamp(3.6rem,6.6vw,8.6rem)]">{offer.title}</h2>
        <p className="mt-6 flex items-baseline gap-3 md:mt-[2vw]">
          <span className="font-serif text-[2rem] leading-none tracking-[-0.015em] text-sky-light md:text-[clamp(2rem,2.7vw,3.4rem)]">${sale ? SALE_PACK_PRICE : LIST_PACK_PRICE}</span>
          {sale && <s className="body-lg text-white/70">${LIST_PACK_PRICE}</s>}
          <span className="body-lg text-white/90">{offer.pack}</span>
        </p>
        <p className="body-lg mt-3 max-w-[28em] text-white/85">{sale ? offer.saleNote : offer.note}</p>
        <a href={buyUrl} aria-label={sale ? offer.ctaAria : undefined} className="btn mt-8 bg-white text-navy hover:bg-sky-light">
          {offer.cta}
        </a>
      </StackScene>
      <div id="sources" className="edge pb-10 text-[0.95rem] leading-[1.6] text-white/75 md:pb-[3vw]">
        <h3 className="mb-2 font-semibold text-white">Sources</h3>
        <ol className="list-decimal gap-x-[5vw] space-y-1.5 pl-5 lg:columns-2 lg:[&>li]:break-inside-avoid">
          {sources.map((s) => (
            <li key={s.n}>
              {s.href ? (
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-white/35 underline-offset-[3px] hover:text-white">
                  {s.text}
                </a>
              ) : (
                s.text
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
