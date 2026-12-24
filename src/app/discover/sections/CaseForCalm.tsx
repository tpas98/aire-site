'use client'
import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion'
import { caseForCalm } from '../content'
import Dag, { Eyebrow, GRADIENT } from './Dag'

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

type StatData = (typeof caseForCalm.stats)[number]

/**
 * One number that visibly counts. Server / no-JS / reduced-motion all show the
 * final value (it is the initial markup); after hydration the count is reset to
 * its start and plays once, when 60% of the block is on screen.
 */
function Stat({ s, i, reduce }: { s: StatData; i: number; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const bar = useMotionValue(1)
  const [done, setDone] = useState(true)
  const down = s.to < s.from
  const warm = !down
  const gradient = warm ? 'linear-gradient(92deg,#d9715c,#e8a35a)' : 'linear-gradient(92deg,#5a9bbf,#2c6f8f)'

  // Arm the count after hydration: rewind to the start state.
  useEffect(() => {
    if (reduce) return
    if (numRef.current) {
      numRef.current.textContent = String(s.from)
      numRef.current.style.minWidth = '2.4ch'
      numRef.current.style.textAlign = down ? 'right' : 'left'
    }
    bar.set(0)
    setDone(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, 1, {
      duration: 2.4,
      delay: i * 0.12,
      ease: EASE_OUT,
      onUpdate: (p) => {
        if (numRef.current) numRef.current.textContent = String(Math.round(s.from + (s.to - s.from) * p))
        bar.set(p)
      },
      onComplete: () => {
        if (numRef.current) {
          numRef.current.textContent = String(s.to)
          numRef.current.style.minWidth = down ? '0' : '2.4ch'
          numRef.current.style.textAlign = 'left'
        }
        bar.set(1)
        setDone(true)
      },
    })
    return () => c.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce])

  return (
    <div ref={ref} className="border-t border-navy/15 pt-6">
      <div className="mb-2 text-[0.7rem] font-semibold tracking-[0.2em] text-navy-mid">{s.n}</div>
      <div
        className="font-serif leading-none tracking-[-0.03em]"
        style={{
          fontSize: 'clamp(4.2rem, 20vw, 8rem)',
          fontVariantNumeric: 'tabular-nums',
          backgroundImage: gradient,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          paddingBottom: '0.06em',
        }}
        role="img"
        aria-label={`${s.to} ${s.countUnit}`}
      >
        <span aria-hidden="true" ref={numRef} className="inline-block" style={{ minWidth: down ? 0 : '2.4ch' }}>
          {s.to}
        </span>
        <span aria-hidden="true" className="ml-2 align-baseline text-[0.32em] tracking-normal">
          {s.countUnit}
        </span>
      </div>

      <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-navy/10" aria-hidden="true">
        <motion.div className="h-full origin-left rounded-full" style={{ scaleX: bar, backgroundImage: gradient }} />
      </div>

      {/* Sub line. Stat 03 swaps its line when the count lands on zero. */}
      <div className="mt-3 grid text-[0.95rem] font-medium text-navy-mid" style={{ fontVariantNumeric: 'tabular-nums' }}>
        {s.subEnd ? (
          <>
            <span className="col-start-1 row-start-1 transition-opacity duration-500" style={{ opacity: done ? 0 : 1 }} aria-hidden={done}>
              {s.sub}
            </span>
            <span className="col-start-1 row-start-1 text-[#2c6f8f] transition-opacity duration-500" style={{ opacity: done ? 1 : 0 }} aria-hidden={!done}>
              {s.subEnd}
            </span>
          </>
        ) : (
          <span>{s.sub}</span>
        )}
      </div>

      <p className="mt-4 text-[1.08rem] font-semibold text-navy">
        {s.label}
        {s.src > 0 && (
          <a href="#sources" className="ml-1 align-super text-[0.65em] font-medium text-navy-mid underline-offset-2 hover:underline" aria-label={`Source ${s.src}`}>
            [{s.src}]
          </a>
        )}
      </p>
      <p className="mt-1.5 max-w-[360px] text-[0.95rem] font-light leading-[1.6] text-navy-mid">
        <Dag>{s.body}</Dag>
      </p>
    </div>
  )
}

export default function CaseForCalm() {
  const reduce = !!useReducedMotion()
  return (
    <section aria-labelledby="case-title" className="relative overflow-hidden bg-[linear-gradient(180deg,#edf4f9_0%,#ffffff_60%)] px-6 py-24 md:px-16 md:py-36">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ backgroundImage: GRADIENT.spectrumH }} />
      <div className="mx-auto max-w-[1180px]">
        <Eyebrow>{caseForCalm.eyebrow}</Eyebrow>
        <h2 id="case-title" className="mb-12 max-w-[14ch] font-serif leading-[1.02] tracking-[-0.02em] text-navy md:mb-16" style={{ fontSize: 'clamp(2.4rem, 9vw, 5rem)' }}>
          {caseForCalm.title}
        </h2>
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {caseForCalm.stats.map((s, i) => (
            <Stat key={s.n} s={s} i={i} reduce={reduce} />
          ))}
        </div>
      </div>
    </section>
  )
}
