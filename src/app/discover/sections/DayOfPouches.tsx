'use client'
import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { dayOfPouches } from '../content'
import Dag from './Dag'

/**
 * "A day of pouches": one day, three lines, one above the other. All three
 * share the same hours and the same height scale, and each runs off the right
 * edge of the screen. The day draws itself once, morning to night, and the Aire
 * can sits on its own line.
 */
type Key = (typeof dayOfPouches.lines)[number]['key']
const START = 8
const HOURS = 12
const W = 1200
const H = 200
/** Each line takes the colour of its can in the section above. */
const COLOR: Record<Key, string> = { nic: '#c9d3df', caf: '#f2a14a', aire: '#7ec2df' }

const ease = (x: number) => x * x * (3 - 2 * x)

/** Eased path through [hour, value] turning points. 0 = wired, 0.5 = level, 1 = out. */
const through = (keys: [number, number][]) => (h: number) => {
  const i = keys.findIndex(([k]) => h <= k)
  if (i <= 0) return keys[i === 0 ? 0 : keys.length - 1][1]
  const [h0, v0] = keys[i - 1]
  const [h1, v1] = keys[i]
  return v0 + (v1 - v0) * ease((h - h0) / (h1 - h0))
}

/** Illustrative shapes, not data. Nicotine: a pouch every two hours. */
const POUCHES = [8, 10, 12, 14, 16, 18]
const PEAK = 0.4
const nic = (h: number) => {
  const i = Math.min(POUCHES.length - 1, Math.max(0, Math.floor((h - START) / 2)))
  const dt = h - POUCHES[i]
  const from = i ? 0.72 : 0.5
  if (dt < PEAK) return from + (0.12 - from) * ease(dt / PEAK)
  return 0.12 + 0.6 * ((1 - Math.exp(-(dt - PEAK) / 0.95)) / (1 - Math.exp(-(2 - PEAK) / 0.95)))
}
const caf = through([[8, 0.5], [9.2, 0.06], [13, 0.84], [14.8, 0.14], [22, 0.46]])
const aire = (h: number) => 0.5 + 0.018 * Math.sin((h - START) * 0.95) * (1 - ease(Math.min(1, (h - START) / 6)))

/** Rounds every corner: a small moving average over the raw shape. */
const soften = (f: (h: number) => number, r: number) => (h: number) => {
  let sum = 0
  for (let k = -6; k <= 6; k++) sum += f(Math.max(START, h + (k / 6) * r))
  return sum / 13
}
const FN: Record<Key, (h: number) => number> = { nic: soften(nic, 0.13), caf: soften(caf, 0.2), aire }

const STEPS = 360
const LINE = Object.fromEntries(
  (Object.keys(FN) as Key[]).map((k) => [
    k,
    Array.from({ length: STEPS + 1 }, (_, i) => `${((i / STEPS) * W).toFixed(1)},${(FN[k](START + (i / STEPS) * HOURS) * H).toFixed(2)}`).join('L'),
  ]),
) as Record<Key, string>

const at = (h: number) => `${((h - START) / HOURS) * 100}%`

export default function DayOfPouches() {
  const reduce = !!useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  // The finished chart is the initial markup; it is only hidden once JS can draw it.
  const [armed, setArmed] = useState(false)
  useEffect(() => setArmed(!reduce), [reduce])
  const drawn = !armed || inView

  return (
    <section id="day" aria-labelledby="day-title" className="overflow-hidden bg-ink bg-[linear-gradient(100deg,#1a3252_0%,#0f1d33_45%,#0a1424_80%)] pb-20 pt-24 text-white md:pb-28 md:pt-32">
      <div className="px-6 md:pl-[max(4rem,calc((100vw-1180px)/2))]">
        <h2 id="day-title" className="font-serif text-[clamp(2.6rem,11vw,3.4rem)] leading-[1.02] tracking-[-0.02em] md:text-[clamp(2.8rem,5.2vw,5rem)]">
          {dayOfPouches.title}
        </h2>
      </div>

      <div ref={ref} className="mt-12 md:mt-16 md:pl-[max(4rem,calc((100vw-1180px)/2))]">
        {dayOfPouches.lines.map((l) => (
          <div key={l.key} className="mb-10 md:mb-0 md:grid md:grid-cols-[250px_minmax(0,1fr)] md:items-center md:gap-x-10">
            <div className="px-6 md:px-0">
              <h3 className="font-serif text-[1.7rem] leading-tight md:text-[2rem]" style={{ color: COLOR[l.key] }}>{l.name}</h3>
              <p className="mt-1 max-w-[34ch] text-[1rem] leading-[1.5] text-white/75"><Dag>{l.body}</Dag></p>
            </div>

            <div aria-hidden="true" className="relative mt-5 h-[140px] md:mt-0 md:h-[clamp(200px,17vw,270px)]">
              <div className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
              <div
                className="absolute -inset-y-6 inset-x-0"
                style={{
                  clipPath: drawn ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
                  transition: drawn && armed ? 'clip-path 3.2s cubic-bezier(0.45,0.05,0.35,1)' : undefined,
                }}
              >
                <div className="absolute inset-x-0 inset-y-6">
                  <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-full w-full overflow-visible">
                    <defs>
                      <linearGradient id={`day-${l.key}`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={H}>
                        <stop offset="0" stopColor={COLOR[l.key]} stopOpacity="0.42" />
                        <stop offset="0.5" stopColor={COLOR[l.key]} stopOpacity="0.06" />
                        <stop offset="1" stopColor={COLOR[l.key]} stopOpacity="0.42" />
                      </linearGradient>
                    </defs>
                    {/* Shade the distance from level */}
                    <path d={`M0,${H / 2}L${LINE[l.key]}L${W},${H / 2}Z`} fill={`url(#day-${l.key})`} />
                    <path d={`M${LINE[l.key]}`} fill="none" stroke={COLOR[l.key]} strokeWidth={l.key === 'aire' ? 4 : 2.25} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                  {l.notes.map((note) => (
                    <span
                      key={note.text}
                      className={`absolute whitespace-nowrap text-[0.82rem] leading-none text-white/75 md:text-[0.9rem] ${note.end ? '-translate-x-full' : '-translate-x-1/2'}`}
                      style={{ left: at(note.hour), top: `calc(${FN[l.key](note.clear ?? note.hour) * 100}% + ${note.below ? 10 : -22}px)` }}
                    >
                      {note.text}
                    </span>
                  ))}
                </div>
              </div>
              {l.key === 'aire' && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src="/images/discover/can-34-900.webp"
                  alt=""
                  width={900}
                  height={611}
                  loading="lazy"
                  decoding="async"
                  className="absolute left-[74%] top-1/2 h-auto w-[150px] -translate-x-1/2 -translate-y-[78%] md:w-[clamp(200px,19vw,300px)]"
                  style={{ opacity: drawn ? 1 : 0, transition: drawn && armed ? 'opacity 0.7s ease 2.1s' : undefined }}
                />
              )}
            </div>
          </div>
        ))}

        <div className="md:grid md:grid-cols-[250px_minmax(0,1fr)] md:gap-x-10">
          <div aria-hidden="true" className="relative h-5 text-[0.85rem] text-white/60 md:col-start-2">
            {dayOfPouches.hours.map((h) => (
              <span key={h.at} className={`absolute whitespace-nowrap ${h.at === START ? 'left-6 md:left-0' : '-translate-x-1/2'}`} style={h.at === START ? undefined : { left: at(h.at) }}>
                {h.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-10 px-6 text-[0.85rem] text-white/60 md:pl-[max(4rem,calc((100vw-1180px)/2))]">{dayOfPouches.caption}</p>
    </section>
  )
}
