'use client'
import { useRef } from 'react'
import { inside } from '../content'
import Dag from './Dag'
import WaterRipple from './WaterRipple'
import { insideTall, insideWide } from './waterScenes'

/**
 * What's inside: the can itself, open on the same night water as the hero, its
 * fifteen pouches showing. The four ingredients are set as a plain list beside
 * it (below it on phones and upright tablets). No plants, no cards, no pinning:
 * the product is the only thing to look at.
 */
export default function Inside() {
  const img = useRef<HTMLImageElement>(null)

  return (
    <section id="ingredients" aria-labelledby="inside-title" className="relative overflow-hidden bg-ink text-white lg:flex lg:min-h-[max(63.4vw,680px)] lg:items-center">
      <h2
        id="inside-title"
        className="relative z-10 px-6 pt-20 font-serif text-[clamp(2.3rem,10.4vw,4.4rem)] leading-[1.04] tracking-[-0.022em] md:px-16 lg:hidden"
      >
        <span className="block">{inside.titleLine1}</span>
        <span className="block text-sky-light">{inside.titleLine2}</span>
      </h2>

      <div className="relative -mt-2 [mask-image:linear-gradient(180deg,transparent,#000_10%,#000_82%,transparent)] md:-mt-10 lg:absolute lg:inset-0 lg:mt-0 lg:[mask-image:linear-gradient(180deg,transparent,#000_9%,#000_84%,transparent)]">
        <picture>
          <source media="(max-width: 1023px)" srcSet="/images/discover/open-water-tall.webp" width={1200} height={1445} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={img}
            src="/images/discover/open-water-wide.webp"
            alt={inside.alt}
            width={2400}
            height={1520}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full lg:h-full lg:object-cover lg:object-[100%_50%]"
          />
        </picture>
        <WaterRipple img={img} wide={insideWide} tall={insideTall} tallWhen="(max-width: 1023px)" className="lg:object-cover lg:object-[100%_50%]" />
      </div>

      <div className="relative z-10 px-6 pb-20 md:px-16 lg:w-[54vw] lg:py-[7vw] lg:pl-[max(4rem,calc((100vw-1280px)/2+4rem))] lg:pr-0">
        <p aria-hidden="true" className="hidden font-serif leading-[1.02] tracking-[-0.022em] lg:block lg:text-[clamp(3rem,4.7vw,5.6rem)]">
          <span className="block">{inside.titleLine1}</span>
          <span className="block text-sky-light">{inside.titleLine2}</span>
        </p>
        <dl className="lg:mt-[3.4vw] lg:max-w-[clamp(400px,37vw,600px)]">
          {inside.items.map((it) => (
            <div key={it.name} className="border-t border-white/15 py-5 last:border-b lg:py-[clamp(0.9rem,1.35vw,1.6rem)]">
              <dt className="flex items-baseline justify-between gap-4">
                <span className="whitespace-nowrap font-serif text-[1.6rem] leading-tight tracking-[-0.01em] max-[389px]:text-[1.35rem] lg:text-[clamp(1.45rem,1.95vw,2.2rem)]">{it.name}</span>
                <span className="whitespace-nowrap text-right text-[0.92rem] text-sky-light max-[389px]:text-[0.85rem]">{it.from}</span>
              </dt>
              <dd className="mt-1.5 text-pretty text-[1rem] leading-[1.5] text-white/85"><Dag>{it.known}</Dag></dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[1rem] leading-[1.5]">{inside.note}</p>
      </div>
    </section>
  )
}
