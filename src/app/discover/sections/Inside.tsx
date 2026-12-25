'use client'
import { useRef } from 'react'
import { inside } from '../content'
import Dag from './Dag'
import WaterRipple from './WaterRipple'
import { insideTall, insideWide } from './waterScenes'

/**
 * What's inside. The same night water as "A day of pouches", now seen from
 * straight above: the four ingredients float down one long picture, each in its
 * own rings, with its name beside it (below it on phones). It scrolls like any
 * other part of the page, nothing is pinned.
 *
 * Caption positions are in vw from the top of the picture, so they stay with
 * their ingredient at every width: [phone top, desktop top, desktop left].
 */
const PLACE = [
  [69, 26, 5],
  [181, 54, 57],
  [288, 89, 15],
  [410, 120, 57],
]

export default function Inside() {
  const img = useRef<HTMLImageElement>(null)

  return (
    <section id="ingredients" aria-labelledby="inside-title" className="relative overflow-hidden bg-ink pb-[68vw] text-white md:pb-0">
      <h2
        id="inside-title"
        className="relative z-10 px-6 pt-20 font-serif text-[clamp(2.3rem,10.4vw,3.4rem)] leading-[1.04] tracking-[-0.022em] md:absolute md:left-[5vw] md:top-[6vw] md:p-0 md:text-[4.7vw]"
      >
        <span className="block">{inside.titleLine1}</span>
        <span className="block text-sky-light">{inside.titleLine2}</span>
      </h2>

      <div className="relative">
        <div className="relative [mask-image:linear-gradient(180deg,transparent,#000_5%,#000_95%,transparent)] md:[mask-image:linear-gradient(180deg,transparent,#000_9%,#000_91%,transparent)]">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/discover/ingredients-water-tall.webp" width={960} height={4032} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={img}
              src="/images/discover/ingredients-water-wide.webp"
              alt={inside.alt}
              width={2400}
              height={3840}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </picture>
          <WaterRipple img={img} wide={insideWide} tall={insideTall} />
        </div>

        <ul>
          {inside.items.map((it, i) => (
            <li
              key={it.name}
              style={{ '--m': `${PLACE[i][0]}vw`, '--y': `${PLACE[i][1]}vw`, '--x': `${PLACE[i][2]}vw` } as React.CSSProperties}
              className="absolute inset-x-6 top-[var(--m)] md:inset-x-auto md:left-[var(--x)] md:top-[var(--y)] md:w-[36vw]"
            >
              <h3 className="font-serif text-[clamp(2.1rem,9.6vw,3rem)] leading-[1.04] tracking-[-0.02em] md:text-[4vw]">{it.name}</h3>
              <p className="mt-1 text-[1rem] text-sky-light md:mt-[0.5vw] md:text-[clamp(1rem,1.3vw,1.6rem)]">{it.from}</p>
              <p className="mt-2 max-w-[21em] text-balance text-[1.05rem] leading-[1.5] text-white/90 md:mt-[0.9vw] md:text-[clamp(1rem,1.3vw,1.6rem)]"><Dag>{it.known}</Dag></p>
              {i === inside.items.length - 1 && (
                <p className="mt-8 max-w-[21em] text-balance text-[1.05rem] font-medium leading-[1.5] md:mt-[3.4vw] md:text-[clamp(1rem,1.3vw,1.6rem)]">{inside.note}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
