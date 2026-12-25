'use client'
import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { dayOfPouches } from '../content'
import Dag from './Dag'
import WaterRipple from './WaterRipple'
import { nightWide } from './waterScenes'

/**
 * "A day of pouches": one day, three lines, one above the other. All three
 * share the same hours and the same height scale. Nicotine and caffeine move
 * across the night sky; Aire's line is the horizon of the water below, where
 * the can floats. The day draws itself once, morning to night.
 */
type Key = (typeof dayOfPouches.lines)[number]['key']
const START = 8
const HOURS = 12
const W = 1200
const H = 200
/** Each line takes the colour of its can in the section above. */
const COLOR: Record<Key, string> = { nic: '#8fa1b8', caf: '#e4eaf1', aire: '#7ec2df' }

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

/** Rounds every corner: a small moving average over the raw shape. */
const soften = (f: (h: number) => number, r: number) => (h: number) => {
  let sum = 0
  for (let k = -6; k <= 6; k++) sum += f(Math.max(START, h + (k / 6) * r))
  return sum / 13
}
const FN: Record<Key, (h: number) => number> = { nic: soften(nic, 0.13), caf: soften(caf, 0.2), aire: () => 0.5 }

const STEPS = 360
const LINE = Object.fromEntries(
  (Object.keys(FN) as Key[]).map((k) => [
    k,
    Array.from({ length: STEPS + 1 }, (_, i) => `${((i / STEPS) * W).toFixed(1)},${(FN[k](START + (i / STEPS) * HOURS) * H).toFixed(2)}`).join('L'),
  ]),
) as Record<Key, string>

const at = (h: number) => `${((h - START) / HOURS) * 100}%`

const EDGE = 'md:pl-[max(2.5rem,4.4vw)]'
const LANE = 'md:grid md:grid-cols-[clamp(230px,21vw,400px)_minmax(0,1fr)] md:gap-x-10'
/** Where the horizon sits in night-water.webp, from its top edge. */
const HORIZON = '28.2%'

function Name({ line }: { line: (typeof dayOfPouches.lines)[number] }) {
  return (
    <>
      <h3 className="font-serif text-[1.7rem] leading-tight tracking-[-0.01em] md:text-[clamp(2rem,2.6vw,3.3rem)]" style={{ color: line.key === 'aire' ? '#c8e6f5' : COLOR[line.key] }}>{line.name}</h3>
      <p className="body-lg mt-0.5 text-white"><Dag>{line.body}</Dag></p>
      <p className="mt-1 text-[1rem] leading-[1.5] text-white/75 md:text-[clamp(0.95rem,1.1vw,1.35rem)]">
        {line.src ? line.fact.replace(/\s*\S+$/, ' ') : line.fact}
        {line.src && (
          <span className="whitespace-nowrap">
            {line.fact.split(' ').pop()}
            <a href="#sources" aria-label={`Source ${line.src}`} className="ml-1 align-super text-[0.8rem] text-sky-light underline-offset-2 hover:underline">[{line.src}]</a>
          </span>
        )}
      </p>
    </>
  )
}

export default function DayOfPouches() {
  const reduce = !!useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  // The finished chart is the initial markup; it is only hidden once JS can draw it.
  const [armed, setArmed] = useState(false)
  useEffect(() => setArmed(!reduce), [reduce])
  const drawn = !armed || inView
  const draw = {
    clipPath: drawn ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
    transition: drawn && armed ? 'clip-path 3.2s cubic-bezier(0.45,0.05,0.35,1)' : undefined,
  }
  const moving = dayOfPouches.lines.filter((l) => l.key !== 'aire')
  const level = dayOfPouches.lines.find((l) => l.key === 'aire')!

  return (
    <section id="day" aria-labelledby="day-title" className="relative overflow-hidden bg-ink pt-16 text-white md:pt-[5vw]">
      <h2 id="day-title" className={`px-6 font-serif text-[clamp(2.6rem,11vw,3.4rem)] leading-[1.02] tracking-[-0.022em] md:text-[clamp(2.8rem,4.7vw,6rem)] ${EDGE}`}>
        {dayOfPouches.title}
      </h2>

      <div ref={ref} className={`relative z-10 mt-10 md:mt-[2vw] ${EDGE}`}>
        {moving.map((l) => (
          <div key={l.key} className={`mb-10 md:mb-0 md:items-center ${LANE}`}>
            <div className="px-6 md:px-0"><Name line={l} /></div>
            <div aria-hidden="true" className="relative mt-6 h-[130px] md:mt-0 md:h-[clamp(190px,15.5vw,250px)]">
              <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-white/20 to-white/5" />
              <div className="absolute -inset-y-6 inset-x-0" style={draw}>
                <div className="absolute inset-x-0 inset-y-6">
                  <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 block h-full w-full overflow-visible opacity-30 blur-[8px]">
                    <path d={`M${LINE[l.key]}`} fill="none" stroke={COLOR[l.key]} strokeWidth={5} vectorEffect="non-scaling-stroke" />
                  </svg>
                  <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 block h-full w-full overflow-visible">
                    <path d={`M${LINE[l.key]}`} fill="none" stroke={COLOR[l.key]} strokeWidth={1.75} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                  {l.notes.map((note) => (
                    <span
                      key={note.text}
                      className={`absolute whitespace-nowrap text-[0.9rem] leading-none text-white/85 md:text-[clamp(1rem,1.15vw,1.4rem)] ${note.end ? '-translate-x-full' : '-translate-x-1/2'}`}
                      style={{ left: at(note.hour), top: `calc(${FN[l.key](note.clear ?? note.hour) * 100}% + ${note.below ? 12 : -24}px)` }}
                    >
                      {note.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Aire's line is the horizon itself */}
      <div className="relative -mt-6 h-[460px] md:-mt-[2vw] lg:-mt-[7vw] md:aspect-[2400/1120] md:h-auto">
        <div className="absolute inset-0 [mask-image:linear-gradient(180deg,transparent,#000_26%,#000_86%,transparent)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={img}
            src="/images/discover/night-water-2.webp"
            alt="A can of Aire Calm Mint floating level on still water at night"
            width={2400}
            height={1120}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[76%_50%]"
          />
          <WaterRipple img={img} wide={nightWide} className="object-cover object-[76%_50%]" />
        </div>
        <div className={`absolute inset-x-0 px-6 pb-4 md:px-0 md:pb-5 ${EDGE}`} style={{ bottom: `calc(100% - ${HORIZON})` }}>
          <Name line={level} />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0" style={{ top: HORIZON }}>
          <div className="h-[2px] w-full -translate-y-1/2 bg-[linear-gradient(90deg,#7ec2df_0%,#c8e6f5_70%,#7ec2df_100%)] shadow-[0_0_14px_1px_rgba(126,194,223,0.7)]" style={draw} />
          <div className={`mt-3 ${EDGE}`}>
            <div className={LANE}>
              <div className="relative h-5 text-[0.9rem] text-white max-[389px]:text-[0.8rem] md:col-start-2 md:text-[clamp(1rem,1.15vw,1.4rem)]">
                {dayOfPouches.hours.map((h) => (
                  <span key={h.at} className={`absolute whitespace-nowrap ${h.at === START ? 'left-6 max-[389px]:left-3 md:left-0' : h.at === START + HOURS ? 'right-6 max-[389px]:right-3 md:right-[max(2.5rem,4.4vw)]' : '-translate-x-1/2'}`} style={h.at === START || h.at === START + HOURS ? undefined : { left: at(h.at) }}>
                    {h.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        </div>
      <p className={`relative px-6 pb-12 pt-5 text-[0.95rem] text-white/75 md:absolute md:bottom-12 md:left-0 md:p-0 ${EDGE}`}>{dayOfPouches.caption}</p>
    </section>
  )
}
