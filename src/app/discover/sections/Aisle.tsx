import Dag from './Dag'
import { aisle } from '../content'

/**
 * Category comparison. One real table: on phones each row's label sits above
 * its four values so the columns stay readable; from tablet up it gets its own column.
 */
export default function Aisle() {
  const last = aisle.cols.length - 1
  const cols = 'grid grid-cols-4 md:grid-cols-[1.25fr_1fr_1.15fr_1.1fr_1.2fr]'
  return (
    <section aria-labelledby="aisle-title" className="edge bg-[#edf4f9] py-16 md:py-[5vw]">
      <h2 id="aisle-title" className="h-section text-navy">{aisle.title}</h2>

      <div role="table" aria-labelledby="aisle-title" className="relative mt-8 md:mt-[2.8vw]">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/4 rounded-[18px] bg-navy md:w-[calc(100%*1.2/5.7)] md:rounded-[24px]" />
        <div role="row" className={`relative ${cols} items-end pb-4 pt-5 md:pb-[1.3vw] md:pt-[1.8vw]`}>
          <span role="columnheader" className="hidden md:block"><span className="sr-only">Compared on</span></span>
          {aisle.cols.map((c, i) => (
            <span key={c} role="columnheader" className={`px-1 text-center font-serif text-[1.15rem] leading-tight max-[389px]:px-0.5 max-[389px]:text-[1rem] md:px-5 md:text-left md:text-[clamp(1.5rem,2.1vw,2.7rem)] ${i === last ? 'text-white' : 'text-navy'}`}>{c}</span>
          ))}
        </div>
        {aisle.rows.map((r) => (
          <div key={r.label} role="row" className={`relative ${cols} items-center gap-y-1.5 pb-4 pt-3 md:gap-y-0 md:py-[1.3vw]`}>
            <span aria-hidden="true" className="absolute left-0 right-1/4 top-0 h-px bg-navy/15 md:right-[calc(100%*1.2/5.7)]" />
            <span aria-hidden="true" className="absolute right-0 top-0 h-px w-1/4 bg-white/15 md:w-[calc(100%*1.2/5.7)]" />
            <span role="rowheader" className="col-span-3 text-[0.95rem] font-semibold text-navy md:col-span-1 md:text-[clamp(1.05rem,1.3vw,1.6rem)]">{r.label}</span>
            <span aria-hidden="true" className="md:hidden" />
            {r.vals.map((v, i) => (
              <span key={i} role="cell" className={`px-1 text-center text-[0.95rem] leading-snug max-[389px]:px-0.5 max-[389px]:text-[0.875rem] max-[339px]:text-[0.8rem] md:px-5 md:text-left md:text-[clamp(1.05rem,1.3vw,1.6rem)] ${i === last ? 'font-semibold text-white' : 'text-navy-mid'}`}>
                <Dag>{v}</Dag>
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-x-10 gap-y-3 md:mt-[1.8vw] md:flex-row md:items-baseline md:justify-between">
        <a href="/caffeine-free-pouches" className="link body-lg font-medium">See every kind of caffeine-free pouch compared</a>
        <p className="text-[0.95rem] text-navy-mid">{aisle.footnote}</p>
      </div>
    </section>
  )
}
