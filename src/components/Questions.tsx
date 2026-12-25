import type { ReactNode } from 'react'
import Dag from '@/app/discover/sections/Dag'

export type Question = {
  q: string
  a: string
  /** Shown instead of `a` when the answer has to change on the page (a sale price). */
  live?: ReactNode
  src?: number
  more?: { label: string; href: string }
}

/** Questions that open in place. The first one starts open when `openFirst` is set. */
export default function Questions({ items, openFirst = false }: { items: Question[]; openFirst?: boolean }) {
  return (
    <div className="border-t border-white/20">
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className="group border-b border-white/20">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-serif text-[1.3rem] leading-[1.25] text-white transition-colors duration-200 hover:text-sky-light md:py-[1.25vw] md:text-[clamp(1.35rem,1.65vw,2.1rem)] [&::-webkit-details-marker]:hidden">
            <h3 className="!font-normal"><Dag>{f.q}</Dag></h3>
            <span aria-hidden="true" className="relative block h-[18px] w-[18px] shrink-0 text-sky-light transition-transform duration-300 group-open:rotate-45">
              <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current" />
              <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-current" />
            </span>
          </summary>
          <p className="body-lg max-w-[40em] pb-6 text-pretty text-white/85">
            {f.live ?? <Dag>{f.a}</Dag>}
            {f.src && <a href="#sources" aria-label={`Source ${f.src}`} className="ml-1 align-super text-[0.875rem] text-sky-light underline-offset-2 hover:underline">[{f.src}]</a>}
            {f.more && <> <a href={f.more.href} className="link">{f.more.label}</a></>}
          </p>
        </details>
      ))}
    </div>
  )
}
