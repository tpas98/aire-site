'use client'
import { useRef, type ReactNode } from 'react'
import WaterRipple from './WaterRipple'
import { stackWide } from './waterScenes'

const FIT = 'object-cover object-[82%_100%] md:object-[100%_62%]'

/**
 * The 4-pack, stacked on the same night water as the hero, with the text on
 * the left (above it on phones). Same picture as the shop page, so the last
 * thing people see here is the first thing they see there.
 */
export default function StackScene({ children, className = '', priority = false }: { children: ReactNode; className?: string; priority?: boolean }) {
  const img = useRef<HTMLImageElement>(null)
  return (
    <div className={`relative isolate overflow-hidden bg-ink text-white md:flex md:min-h-[max(46vw,560px)] md:items-center ${className}`}>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[400px] [mask-image:linear-gradient(180deg,transparent,#000_22%,#000_88%,transparent)] md:inset-y-0 md:h-auto md:[mask-image:linear-gradient(180deg,transparent,#000_18%,#000_86%,transparent)]">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/discover/stack-water-1500.webp" width={1500} height={900} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={img}
            src="/images/discover/stack-water.webp"
            alt="Four cans of Aire Calm Mint stacked on still, dark water"
            width={2400}
            height={1440}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            className={`absolute inset-0 h-full w-full ${FIT}`}
          />
        </picture>
        <WaterRipple img={img} wide={stackWide} className={FIT} />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(10,20,36,0.75),rgba(10,20,36,0.35)_45%,transparent_62%)] md:block" />
      <div className="edge w-full pb-[400px] pt-16 md:py-[6vw]">{children}</div>
    </div>
  )
}
