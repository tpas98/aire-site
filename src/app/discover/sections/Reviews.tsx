import { reviews } from '../content'

/** One quote set large, three beside each other below it. Each sits under the moment it describes. */
export default function Reviews() {
  const [lead, ...rest] = reviews.items
  const Who = ({ r }: { r: (typeof reviews.items)[number] }) => (
    <figcaption className="mt-5 text-[1rem] text-white/75 md:text-[clamp(1rem,1.15vw,1.4rem)]">
      <span className="font-semibold text-white">{r.author}</span>, {r.tag.toLowerCase()}
    </figcaption>
  )
  return (
    <section
      aria-labelledby="reviews-title"
      className="edge bg-ink py-16 text-white md:py-[5vw]"
      style={{ backgroundImage: 'radial-gradient(60% 46% at 88% 46%, rgba(126,194,223,0.13), transparent)' }}
    >
      <div className="grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-[5vw]">
        <h2 id="reviews-title" className="h-section">{reviews.title}</h2>
        <figure>
          <p className="body-lg font-medium text-sky-light">{lead.when}</p>
          <blockquote className="mt-3 text-pretty font-serif text-[1.75rem] leading-[1.24] tracking-[-0.01em] md:text-[clamp(1.9rem,2.9vw,3.7rem)]">“{lead.text}”</blockquote>
          <Who r={lead} />
        </figure>
      </div>
      <div className="mt-10 grid md:mt-[4.4vw] md:grid-cols-3 md:gap-x-[3vw]">
        {rest.map((r) => (
          <figure key={r.author} className="border-t border-white/20 py-7 md:pb-0 md:pt-[1.8vw]">
            <p className="body-lg font-medium text-sky-light">{r.when}</p>
            <blockquote className="body-lg mt-2.5 text-pretty text-white/90">“{r.text}”</blockquote>
            <Who r={r} />
          </figure>
        ))}
      </div>
      <p className="mt-2 text-[0.95rem] text-white/75 md:mt-[2.4vw]">{reviews.footnote}</p>
    </section>
  )
}
