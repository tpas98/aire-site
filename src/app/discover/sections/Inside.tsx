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
        className="relative z-10 edge pt-16 font-serif text-[clamp(2.3rem,10vw,4.4rem)] leading-[1.04] tracking-[-0.022em] lg:hidden"
      >
        <span className="block">{inside.titleLine1}</span>
        <span className="block text-sky-light">{inside.titleLine2}</span>
      </h2>

      <div className="relative -mt-2 [mask-image:linear-gradient(180deg,transparent,#000_10%,#000_82%,transparent)] md:-mt-10 lg:absolute lg:inset-0 lg:mt-0 lg:[mask-image:linear-gradient(180deg,transparent,#000_9%,#000_84%,transparent)]">
        <picture>
          <source media="(max-width: 1023px)" srcSet="/images/discover/open-water-tall-3.webp" width={1200} height={1445} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={img}
            src="/images/discover/open-water-wide-3.webp"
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

      <div className="relative z-10 edge pb-16 lg:w-[52vw] lg:py-[4vw] lg:pr-0">
        <p aria-hidden="true" className="hidden font-serif leading-[1.02] tracking-[-0.022em] lg:block lg:text-[clamp(3rem,4.7vw,5.6rem)]">
          <span className="block">{inside.titleLine1}</span>
          <span className="block text-sky-light">{inside.titleLine2}</span>
        </p>
        <dl className="lg:mt-[2.6vw] lg:max-w-[44vw]">
          {inside.items.map((it) => (
            <div key={it.name} className="border-t border-white/15 py-5 last:border-b lg:py-[clamp(0.9rem,1.35vw,1.6rem)]">
              <dt className="flex items-baseline justify-between gap-4">
                <span className="whitespace-nowrap font-serif text-[1.6rem] leading-tight tracking-[-0.01em] max-[389px]:text-[1.35rem] lg:text-[clamp(1.6rem,2.15vw,2.8rem)]">{it.name}</span>
                <span className="text-balance text-right text-[1rem] leading-snug text-sky-light max-[420px]:text-[0.9rem] lg:text-[clamp(1rem,1.2vw,1.5rem)]">{it.from}</span>
              </dt>
              <dd className="body-lg mt-1.5 text-pretty text-white/90"><Dag>{it.known}</Dag></dd>
            </div>
          ))}
        </dl>
        <p className="body-lg mt-6">{inside.note}</p>
      </div>
    </section>
  )
}
