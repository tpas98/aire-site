'use client'
import { useRef } from 'react'
import Dag from './Dag'
import WaterRipple from './WaterRipple'
import { howItWorks } from '../content'
import { popTall } from './waterScenes'

/**
 * One pouch hovering above the open can, beside the three steps. The pouch is
 * its own layer so it can drift; can and water are the picture underneath.
 * The steps are a real sequence, so they are numbered.
 */
export default function HowItWorks() {
  const img = useRef<HTMLImageElement>(null)
  return (
    <section id="how" aria-labelledby="how-title" className="relative overflow-hidden bg-ink pt-16 text-white lg:pt-0">
      <h2 aria-hidden="true" className="edge h-section relative z-10 lg:hidden">{howItWorks.title}</h2>
      <div className="relative -mt-[8vw] [mask-image:linear-gradient(180deg,transparent,#000_16%,#000_84%,transparent)] md:mx-auto md:w-[min(78vw,640px)] md:[mask-composite:intersect] md:[mask-image:linear-gradient(180deg,transparent,#000_16%,#000_84%,transparent),linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent)] lg:mx-0 lg:absolute lg:inset-y-0 lg:left-0 lg:mt-0 lg:w-[50vw] lg:overflow-hidden lg:[mask-image:linear-gradient(180deg,transparent,#000_18%,#000_86%,transparent),linear-gradient(90deg,#000_72%,transparent)]">
        <div className="relative lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-[55%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={img} src="/images/discover/pop-water.webp" alt={howItWorks.alt} width={1200} height={1500} loading="lazy" decoding="async" className="block h-auto w-full" />
          <WaterRipple img={img} wide={popTall} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/discover/pop-pouch.webp" alt="" width={540} height={450} loading="lazy" decoding="async" className="hover-pouch absolute left-[30%] top-[20%] h-auto w-[45%]" />
        </div>
      </div>
      <div className="edge relative z-10 -mt-[6vw] pb-16 lg:ml-[50vw] lg:mt-0 lg:py-[6vw] lg:pl-[2vw]">
        <h2 id="how-title" className="h-section max-lg:sr-only">{howItWorks.title}</h2>
        <ol className="lg:mt-[2.8vw]">
          {howItWorks.steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2.6rem_1fr] border-t border-white/20 py-6 md:grid-cols-[clamp(3rem,4.4vw,6rem)_1fr] lg:py-[1.9vw]">
              <span aria-hidden="true" className="font-serif text-[1.7rem] leading-[1.1] text-sky-light md:text-[clamp(1.8rem,2.4vw,3rem)]">{i + 1}</span>
              <div>
                <h3 className="font-serif text-[1.7rem] leading-[1.1] tracking-[-0.01em] md:text-[clamp(1.8rem,2.4vw,3rem)]">{s.title}</h3>
                <p className="body-lg mt-2.5 max-w-[32em] text-pretty text-white/85"><Dag>{s.body}</Dag></p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
