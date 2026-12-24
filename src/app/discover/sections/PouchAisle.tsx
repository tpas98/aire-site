'use client'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { useBuyUrl } from '@/lib/useSale'
import { aisleStory } from '../content'
import Dag from './Dag'

/**
 * The pouch aisle, told in one picture. The other three cans hang tilted in a
 * single sky; below them the sky clears and the Aire can swings from the same
 * tilt to dead level, once. That settle is the only motion in the section.
 */
const TITLE = 'font-serif tracking-[-0.02em] text-navy'
/** The tilt of the other cans in the artwork, so Aire starts where they are. */
const TILT = 24

export default function PouchAisle() {
  const buyUrl = useBuyUrl()
  const reduce = !!useReducedMotion()
  const { title, steps, aire } = aisleStory

  return (
    <section id="why" aria-labelledby="why-title" className="relative overflow-hidden bg-[linear-gradient(180deg,#8fc3ee_0%,#86bbe9_52%,#dcebf7_72%,#edf4f9_100%)] md:bg-none md:bg-[#edf4f9]">
      {/* Desktop: the whole picture, dissolving into the page colour */}
      <div className="absolute inset-x-0 top-0 hidden md:block" aria-hidden="true">
        <div className="relative aspect-[1672/1131] w-full [mask-image:linear-gradient(180deg,#000_58%,rgba(0,0,0,0.72)_70%,rgba(0,0,0,0.3)_83%,rgba(0,0,0,0.08)_93%,transparent_100%)]">
          <Image src="/images/discover/three-tilted-cans.webp" alt="" fill sizes="100vw" quality={85} className="object-cover" />
        </div>
      </div>

      <div className="relative">
        <h2
          id="why-title"
          className={`${TITLE} px-6 pt-24 text-[clamp(2.6rem,11vw,3.4rem)] leading-[1.02] md:px-0 md:pt-[8.2vw] md:text-center md:text-[clamp(2.8rem,5.2vw,6rem)]`}
        >
          {title}
        </h2>

        {/* Each caption hangs under its can: columns are spaced like the cans in the artwork */}
        <ul className="mt-6 md:mt-[41vw] md:grid md:grid-cols-[repeat(3,29.6vw)] md:pl-[6.1vw]">
          {steps.map((s) => (
            <li key={s.key} className="relative pb-10 md:pb-0 md:text-center">
              <div className="relative -mb-16 aspect-[10/11] w-full [mask-image:linear-gradient(180deg,transparent_0%,#000_20%,#000_72%,transparent_100%)] md:hidden">
                <Image src={s.img} alt="" fill sizes="100vw" className="object-cover object-[50%_40%]" />
              </div>
              <div className="relative px-6 md:mx-auto md:max-w-[300px] md:px-3">
                <h3 className="text-balance font-serif text-[1.7rem] leading-[1.12] tracking-[-0.01em] text-navy md:text-[clamp(1.35rem,1.9vw,1.9rem)]">{s.title}</h3>
                <p className="mt-2 text-balance text-[1rem] leading-[1.5] text-navy md:text-[1.02rem]">{s.sub}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mx-auto max-w-[1180px] px-6 pb-24 pt-16 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-x-16 md:px-16 md:pb-36 md:pt-40 xl:px-0">
          <div className="relative order-2 mb-10 md:mb-0">
            <span aria-hidden="true" className="absolute inset-x-[10%] bottom-[-3%] h-[14%] rounded-[50%] bg-navy/35 blur-2xl" />
            <motion.div
              initial={reduce ? false : { rotate: TILT }}
              whileInView={{ rotate: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ type: 'spring', stiffness: 14, damping: 4, mass: 1.1, delay: 0.15 }}
              className="relative"
            >
              <picture>
                <source media="(max-width: 767px)" srcSet={aire.imgSmall} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={aire.img} alt="A can of Aire Calm Mint, sitting level" width={1600} height={1086} loading="lazy" decoding="async" className="h-auto w-full" />
              </picture>
            </motion.div>
          </div>
          <div>
            <h3 className={`${TITLE} text-balance text-[clamp(2.6rem,11vw,3.4rem)] leading-[1.02] md:text-[clamp(2.8rem,4.6vw,4.4rem)]`}>{aire.title}<sup aria-hidden="true" className="relative -top-[0.75em] ml-0.5 align-baseline text-[0.36em] leading-none">†</sup></h3>
            <p className="mt-5 max-w-[36ch] text-[1.05rem] leading-[1.55] text-navy-mid md:text-[1.12rem]"><Dag>{aire.sub}</Dag></p>
            <a href={buyUrl} className="mt-8 inline-block rounded-full bg-navy px-8 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-navy-mid">
              {aire.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
