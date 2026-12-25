import Dag from './Dag'
import ProductFilm from './ProductFilm'
import { howItWorks } from '../content'

/** The product film beside the three steps. The steps are a real sequence, so they are numbered. */
export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="edge grid items-center gap-10 bg-white py-16 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-[5vw] md:py-[5vw]">
      <ProductFilm />
      <div className="max-md:order-first">
        <h2 id="how-title" className="h-section text-navy">{howItWorks.title}</h2>
        <ol className="mt-8 md:mt-[2.8vw]">
          {howItWorks.steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2.6rem_1fr] border-t border-navy/20 py-6 md:grid-cols-[clamp(3.5rem,5.5vw,7rem)_1fr] md:py-[1.9vw]">
              <span aria-hidden="true" className="font-serif text-[1.7rem] leading-[1.1] text-deep md:text-[clamp(1.8rem,2.4vw,3rem)]">{i + 1}</span>
              <div>
                <h3 className="font-serif text-[1.7rem] leading-[1.1] tracking-[-0.01em] text-navy md:text-[clamp(1.8rem,2.4vw,3rem)]">{s.title}</h3>
                <p className="body-lg mt-2.5 max-w-[32em] text-pretty text-navy-mid"><Dag>{s.body}</Dag></p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
