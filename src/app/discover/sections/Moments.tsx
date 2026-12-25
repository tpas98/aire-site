import Dag from './Dag'
import { moments } from '../content'

export default function Moments() {
  return (
    <section aria-labelledby="moments-title" className="edge bg-ink py-16 text-white md:py-[4.6vw]">
      <h2 id="moments-title" className="h-section">{moments.title}</h2>
      <ul className="mt-8 grid gap-x-[3vw] sm:grid-cols-2 md:mt-[2.8vw] lg:grid-cols-4">
        {moments.items.map((m) => (
          <li key={m.title} className="border-t border-white/25 py-5 md:pb-6 md:pt-[1.4vw]">
            <h3 className="font-serif text-[1.6rem] leading-[1.12] tracking-[-0.01em] text-sky-light md:text-[clamp(1.6rem,2.15vw,2.8rem)]">{m.title}</h3>
            <p className="body-lg mt-2 text-balance text-white/85"><Dag>{m.body}</Dag></p>
          </li>
        ))}
      </ul>
    </section>
  )
}
