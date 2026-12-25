'use client'
import { Fragment } from 'react'

/**
 * Shared primitives for the homepage.
 *
 * Colour story: other pouches are metal (graphite, silver, navy, slate) and only
 * Aire is in colour (sky-light -> sky -> teal). No warm or purple accents.
 */
export const GRADIENT = {
  cool: 'linear-gradient(92deg, #c8e6f5 0%, #7ec2df 55%, #84afb5 100%)',
} as const

/** Renders text, setting each dagger (U+2020) as a small superscript. */
export default function Dag({ children }: { children: string }) {
  const parts = children.split('†')
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {p}
          {i < parts.length - 1 && <sup aria-hidden="true" className="text-[0.6em] align-super">†</sup>}
        </Fragment>
      ))}
    </>
  )
}

/** Section eyebrow. `dark` for use on ink / navy backgrounds. */
export function Eyebrow({ children, dark = false, center = false, light }: { children: React.ReactNode; dark?: boolean; center?: boolean; light?: boolean }) {
  const onDark = dark || light
  return (
    <div className={`mb-4 flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
      <span aria-hidden="true" className={`block h-px w-8 ${onDark ? 'bg-sky-deep/70' : 'bg-accent'}`} />
      <span className={`text-[0.68rem] font-semibold uppercase tracking-[0.22em] ${onDark ? 'text-sky-deep' : 'text-navy-mid'}`}>{children}</span>
    </div>
  )
}
