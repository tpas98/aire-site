import { caseForCalm } from '../content'
import Dag from './Dag'

/**
 * Three numbers, set large enough to be the picture. Nicotine and caffeine in
 * slate; only Aire's zero is blue.
 */
export default function CaseForCalm() {
  return (
    <section aria-labelledby="case-title" className="edge bg-[linear-gradient(180deg,#edf4f9_0%,#ffffff_70%)] pb-16 pt-10 md:pb-[5vw] md:pt-[2vw]">
      <h2 id="case-title" className="h-section text-navy">{caseForCalm.title}</h2>
      <div className="mt-8 grid gap-10 md:mt-[2.6vw] md:grid-cols-3 md:gap-[3vw]">
        {caseForCalm.stats.map((s) => {
          const aire = s.value === 0
          return (
            <div key={s.label} className="border-t border-navy/20 pt-5 md:pt-[1.4vw]">
              <p className={`font-serif leading-[0.86] tracking-[-0.045em] ${aire ? 'text-deep' : 'text-[#5f7086]'}`}>
                <span className="text-[clamp(7rem,34vw,10rem)] md:text-[clamp(7rem,14.5vw,19rem)]">{s.value}</span>
                <span className="ml-[0.18em] text-[2.4rem] tracking-[-0.02em] md:text-[clamp(2rem,3.4vw,4.4rem)]">{s.unit}</span>
              </p>
              <h3 className="mt-5 font-serif text-[1.55rem] leading-[1.15] tracking-[-0.01em] text-navy md:text-[clamp(1.5rem,2vw,2.5rem)]">
                {s.label}
                {s.src > 0 && (
                  <a href="#sources" className="ml-1.5 align-super font-sans text-[0.875rem] tracking-normal text-navy-mid underline-offset-2 hover:underline" aria-label={`Source ${s.src}`}>
                    [{s.src}]
                  </a>
                )}
              </h3>
              <p className="body-lg mt-2 max-w-[30em] text-pretty text-navy-mid"><Dag>{s.body}</Dag></p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
