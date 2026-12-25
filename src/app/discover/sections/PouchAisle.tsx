'use client'
import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useBuyUrl } from '@/lib/useSale'
import { aisleStory } from '../content'
import Dag from './Dag'
import WaterRipple from './WaterRipple'
import { aisleTall, aisleWide } from './waterScenes'

/**
 * The pouch aisle in one picture: three plain cans tipping over in still
 * water, Aire floating level. The picture is rendered from the Aire can model
 * and its mist is the page colour (#edf4f9), so it has no visible edge.
 * Desktop hangs each caption from the left edge of its can; phones get an
 * upright version of the scene with the captions listed below.
 */
export default function PouchAisle() {
  const buyUrl = useBuyUrl()
  const reduce = !!useReducedMotion()
  const img = useRef<HTMLImageElement>(null)
  const { title, answer, alt, steps, aire } = aisleStory

  return (
    <section id="why" aria-labelledby="why-title" className="relative overflow-hidden bg-[#edf4f9] pb-20 md:pb-[5vw]">
      <h2
        id="why-title"
        className="relative z-10 px-6 pt-24 font-serif text-[clamp(2.3rem,10vw,3.2rem)] leading-[1.06] tracking-[-0.022em] text-navy md:px-[4vw] md:pt-[7vw] md:text-[4.7vw]"
      >
        <span className="block text-balance">{title}</span>
        <span className="mt-3 block text-balance text-[#2c6f8f] md:mt-0">
          {answer}
          <sup aria-hidden="true" className="relative -top-[0.8em] ml-0.5 align-baseline text-[0.32em] leading-none">†</sup>
        </span>
      </h2>

      <motion.div
        initial={reduce ? false : { scale: 1.045 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="-mt-10 md:absolute md:inset-x-0 md:top-[7vw] md:mt-0"
      >
        <div className="relative [mask-image:linear-gradient(180deg,transparent,#000_20%,#000_74%,rgba(0,0,0,0.7)_84%,rgba(0,0,0,0.22)_94%,transparent)] md:[mask-image:linear-gradient(180deg,transparent,#000_22%,#000_74%,rgba(0,0,0,0.75)_85%,rgba(0,0,0,0.25)_95%,transparent)]">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/discover/level-water-tall-3.webp" width={1200} height={1600} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={img}
              src="/images/discover/level-water-wide-3.webp"
              alt={alt}
              width={2400}
              height={1350}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </picture>
          <WaterRipple img={img} wide={aisleWide} tall={aisleTall} />
        </div>
      </motion.div>

      <ul className="relative z-10 -mt-6 px-6 md:mt-[28.4vw] md:h-[15vw] md:min-h-[210px] md:px-0">
        {[...steps, aire].map((s) => (
          <li
            key={s.title}
            style={{ '--x': `${s.x}%` } as React.CSSProperties}
            className="relative py-5 pl-7 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-navy/10 md:absolute md:left-[var(--x)] md:top-0 md:w-[19vw] md:!border-0 md:p-0"
          >
            <span aria-hidden="true" className="absolute left-0 top-[1.72rem] h-3 w-3 rounded-full md:hidden" style={{ background: s.swatch }} />
            <h3 className="text-balance font-serif text-[1.4rem] leading-[1.18] tracking-[-0.01em] text-navy md:text-[clamp(1.15rem,1.75vw,2.1rem)]">{s.title}</h3>
            <p className="mt-1.5 text-balance text-[1rem] leading-[1.5] text-navy md:mt-[0.6vw] md:max-w-[17vw] md:text-[clamp(0.9rem,1.08vw,1.25rem)]"><Dag>{s.sub}</Dag></p>
            {'cta' in s && (
              <a href={buyUrl} className="mt-6 inline-block rounded-full bg-navy px-8 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-navy-mid md:mt-[1.4vw]">
                {s.cta}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
