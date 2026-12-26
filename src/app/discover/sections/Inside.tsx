import { inside } from '../content'
import Dag from './Dag'
import OpenCan from './OpenCan'

/**
 * What's inside: the can itself, open on the same night water as the hero, its
 * fifteen pouches showing. The four ingredients are set as a plain list beside
 * it (below it on phones and upright tablets). No plants, no cards, no pinning:
 * the product is the only thing to look at.
 */
export default function Inside() {
  return (
    <section id="ingredients" aria-labelledby="inside-title" className="relative overflow-hidden bg-ink text-white lg:flex lg:min-h-[max(63.4vw,680px)] lg:items-center">
      <h2
        id="inside-title"
        className="relative z-10 edge pt-16 font-serif text-[clamp(2.3rem,10vw,4.4rem)] leading-[1.04] tracking-[-0.022em] lg:hidden"
      >
        <span className="block">{inside.titleLine1}</span>
        <span className="block text-sky-light">{inside.titleLine2}</span>
      </h2>

      <OpenCan className="-mt-2 md:-mt-10 lg:absolute lg:inset-0 lg:mt-0" />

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
                <span className="whitespace-nowrap font-serif text-[1.6rem] leading-tight text-sky-light max-[389px]:text-[1.35rem] lg:text-[clamp(1.6rem,2.15vw,2.8rem)]">{it.mg} mg</span>
              </dt>
              <dd className="body-lg mt-1.5 text-pretty text-white/90"><span className="text-sky-light">{it.from}.</span> <Dag>{it.known}</Dag></dd>
            </div>
          ))}
        </dl>
        <p className="body-lg mt-6">{inside.note}</p>
      </div>
    </section>
  )
}
