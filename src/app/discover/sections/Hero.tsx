'use client'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion, useScroll } from 'framer-motion'
import { useBuyUrl, useSaleActive } from '@/lib/useSale'
import { hero } from '../content'
import { Keyframes, timeline, useScrub } from '../scrollAnim'
import Dag from './Dag'
import WaterRipple from './WaterRipple'
import { heroTall, heroWide } from './waterScenes'

// Scroll-away parallax, on the compositor (see scrollAnim.tsx). The intro
// zoom is a plain CSS animation so it stays smooth while the page hydrates.
const CSS =
  '@keyframes hero-img{from{transform:translateY(0)}to{transform:translateY(120px)}}' +
  '@keyframes hero-text{0%{transform:translateY(0);opacity:1}65%{opacity:0}100%{transform:translateY(-60px);opacity:0}}' +
  '@keyframes hero-in{from{transform:scale(1.08);opacity:.6}to{transform:none;opacity:1}}' +
  '.hero-in{animation:hero-in 2.2s cubic-bezier(.16,1,.3,1) both}'

/**
 * Full-bleed hero: the Aire can floating dead level on still water, with first
 * light on the horizon. Rendered from the Aire can model, in the same scene as
 * "A day of pouches" further down. Art-directed: an upright picture on phones
 * and upright tablets (headline in the dark sky, can below the horizon), a wide one on desktop
 * (can right, headline left). Headline, sub and CTA are in the first paint;
 * only the picture drifts.
 */
export default function Hero() {
  // Applied after hydration so the first client render matches the server's.
  const prefersReduced = !!useReducedMotion()
  const [reduce, setReduce] = useState(false)
  useEffect(() => setReduce(prefersReduced), [prefersReduced])
  const sale = useSaleActive()
  const buyUrl = useBuyUrl()
  const ref = useRef<HTMLElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  useScrub(ref, scrollYProgress)

  return (
    <section ref={ref} style={reduce ? undefined : timeline('--hero', 'exit-crossing')} className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      {!reduce && <Keyframes css={CSS} />}
      <div style={reduce ? undefined : { animationName: 'hero-img' }} className={`absolute inset-0 ${reduce ? '' : 'sa'}`}>
        <div className={`h-full w-full ${reduce ? '' : 'hero-in'}`}>
          <picture>
            <source media="(min-width: 768px) and (min-aspect-ratio: 1/1)" srcSet="/images/discover/hero-night-wide.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={img}
              src="/images/discover/hero-night-tall.webp"
              alt="The Aire Calm Mint can floating level on still water"
              fetchPriority="high"
              className="h-full w-full object-cover object-[50%_100%] wide:object-[78%_60%]"
            />
          </picture>
          <WaterRipple img={img} wide={heroWide} tall={heroTall} tallWhen="(max-width: 767px), (max-aspect-ratio: 999/1000)" className="object-cover object-[50%_100%] wide:object-[78%_60%]" />
        </div>
      </div>
      {/* Legibility scrims */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,20,36,0.7)_0%,rgba(10,20,36,0.46)_40%,transparent_58%,transparent_76%,rgba(10,20,36,0.8)_100%)] wide:bg-[linear-gradient(90deg,rgba(10,20,36,0.8)_0%,rgba(10,20,36,0.5)_34%,transparent_62%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-ink/60 to-transparent wide:block" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-ink/80 to-transparent wide:block" />

      <div
        style={reduce ? undefined : { animationName: 'hero-text' }}
        className={`${reduce ? '' : 'sa '}relative z-10 edge flex min-h-[100svh] flex-col justify-between pb-10 pt-[112px] wide:justify-center wide:pb-32`}
      >
        <div className="max-w-[720px] wide:max-w-[max(720px,50vw)]">
          <h1 className="font-serif text-[clamp(2.9rem,12vw,6.6rem)] wide:text-[clamp(4rem,7.6vw,9.4rem)] leading-[1] tracking-[-0.026em] [@media(max-height:720px)_and_(max-width:767px)]:text-[2.6rem]">
            {hero.titleLine1}
            <br />
            <span className="text-sky-light">{hero.titleLine2}</span>
          </h1>
          <p className="mt-4 max-w-[27em] text-[1.0625rem] leading-[1.55] text-white/90 md:mt-7 md:text-[clamp(1.18rem,1.4vw,1.7rem)]">
            <Dag>{hero.sub}</Dag>
          </p>
          <p className="mt-3 text-[1rem] font-medium leading-[1.55] text-white max-[374px]:text-[0.92rem] md:mt-4 md:text-[clamp(1.18rem,1.4vw,1.7rem)]">{hero.without}</p>
        </div>

        <div className="wide:mt-8">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={buyUrl}
              aria-label={sale ? hero.ctaPrimarySaleAria : undefined}
              className="btn bg-white text-navy hover:bg-sky-light"
            >
              {sale ? hero.ctaPrimarySale : hero.ctaPrimary}
            </a>
            <a href="#why" className="hidden min-h-[44px] items-center whitespace-nowrap px-1 text-[1.0625rem] font-medium text-white underline decoration-white/35 underline-offset-[6px] transition-colors hover:decoration-white md:flex">
              {hero.ctaSecondary}
            </a>
          </div>
          <p className="mt-3.5 text-[0.95rem] text-white/85 wide:hidden">{hero.factLine}</p>
        </div>

        {/* Desktop: plain product facts along the bottom */}
        <ul className="edge absolute inset-x-0 bottom-9 hidden gap-x-12 text-[1rem] text-white/85 wide:flex">
          {hero.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
