import { Fragment } from 'react'

/** Names and numbers that must never break at a hyphen ("L-" / "Tyrosine"). */
const WHOLE = /(L-Theanine|L-Tyrosine|1-800-QUIT-NOW)/

/** Renders copy: each dagger (U+2020) as a small superscript, each ingredient name in one piece. */
export default function Dag({ children }: { children: string }) {
  return (
    <>
      {children.split('†').map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <sup aria-hidden="true" className="relative -top-[0.42em] ml-[0.04em] align-baseline text-[0.62em] leading-none">†</sup>}
          {part.split(WHOLE).map((t, j) => (j % 2 ? <span key={j} className="whitespace-nowrap">{t}</span> : t))}
        </Fragment>
      ))}
    </>
  )
}
