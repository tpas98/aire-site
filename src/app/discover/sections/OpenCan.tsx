'use client'
import { useRef } from 'react'
import { inside } from '../content'
import WaterRipple from './WaterRipple'
import { insideTall, insideWide } from './waterScenes'

/** The open can on night water: an upright picture up to 1023px, a wide one (can on the right) above. */
export default function OpenCan({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  const img = useRef<HTMLImageElement>(null)
  return (
    <div className={`relative [mask-image:linear-gradient(180deg,transparent,#000_10%,#000_82%,transparent)] lg:[mask-image:linear-gradient(180deg,transparent,#000_9%,#000_84%,transparent)] ${className}`}>
      <picture>
        <source media="(max-width: 1023px)" srcSet="/images/discover/open-water-tall-3.webp" width={1200} height={1445} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={img}
          src="/images/discover/open-water-wide-3.webp"
          alt={inside.alt}
          width={2400}
          height={1520}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className="block h-auto w-full lg:h-full lg:object-cover lg:object-[100%_50%]"
        />
      </picture>
      <WaterRipple img={img} wide={insideWide} tall={insideTall} tallWhen="(max-width: 1023px)" className="lg:object-cover lg:object-[100%_50%]" />
    </div>
  )
}
