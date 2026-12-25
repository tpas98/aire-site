'use client'

import Image from 'next/image'
import Dag from './Dag'
import { offer, DISCLAIMER, sources as homeSources } from '../content'
import { useBuyUrl, useSaleActive } from '@/lib/useSale'

/** `sources` defaults to the homepage list; other pages pass their own. */
export default function Offer({ sources = homeSources }: { sources?: typeof homeSources } = {}) {
  const buyUrl = useBuyUrl()
  const sale = useSaleActive()
  return (
    <section
      id="shop"
      aria-labelledby="shop-title"
      className="edge bg-ink pb-12 pt-14 text-white md:pb-[3.4vw] md:pt-[3.6vw]"
      style={{ backgroundImage: 'radial-gradient(52% 70% at 74% 34%, rgba(126,194,223,0.3), transparent)' }}
    >
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] md:gap-[4vw]">
        <div>
          <h2 id="shop-title" className="font-serif text-[clamp(3rem,13vw,4rem)] leading-[1] tracking-[-0.026em] md:text-[clamp(3.6rem,6.6vw,8.6rem)]">{offer.title}</h2>
          <p className="body-lg mt-5 max-w-[28em] text-white/90">{sale ? offer.sub : offer.subRegular}</p>
          <p className="body-lg mt-1 font-medium">{offer.stamp}</p>
          <a href={buyUrl} aria-label={sale ? offer.ctaAria : undefined} className="btn mt-8 bg-white text-navy hover:bg-sky-light">
            {offer.cta}
          </a>
        </div>
        <Image
          src="/images/discover/can-34-1600.webp"
          alt="A can of Aire Calm Mint pouches"
          width={1600}
          height={1086}
          className="h-auto w-full max-md:order-first"
        />
      </div>

      <div id="sources" className="mt-12 grid gap-8 border-t border-white/20 pt-8 text-[0.95rem] leading-[1.6] text-white/75 md:mt-[3vw] md:grid-cols-2 md:gap-[4vw]">
        <div>
          <h3 className="mb-2 font-semibold text-white">Sources</h3>
          <ol className="list-decimal space-y-1.5 pl-5">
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
        <div>
          <h3 className="mb-2 font-semibold text-white">About these statements</h3>
          <p><Dag>{DISCLAIMER}</Dag></p>
        </div>
      </div>
    </section>
  )
}
