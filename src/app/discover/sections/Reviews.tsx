import { reviews } from '../content'

/** Four quotes set as type, two by two. */
export default function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="edge bg-[linear-gradient(180deg,#d8ecf8_0%,#c3ddee_100%)] py-16 md:py-[5vw]">
      <h2 id="reviews-title" className="h-section text-navy">{reviews.title}</h2>
      <div className="mt-8 grid gap-x-[5vw] md:mt-[2.8vw] md:grid-cols-2">
        {reviews.items.map((r) => (
          <figure key={r.author} className="flex flex-col justify-between border-t border-navy/25 py-7 md:py-[2.2vw]">
            <blockquote className="text-pretty font-serif text-[1.4rem] leading-[1.32] tracking-[-0.005em] text-navy md:text-[clamp(1.45rem,1.95vw,2.5rem)]">“{r.text}”</blockquote>
            <figcaption className="body-lg mt-5 text-navy">
              <span className="font-semibold">{r.author}</span>, {r.tag.toLowerCase()}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="text-[0.95rem] text-navy">{reviews.footnote}</p>
    </section>
  )
}
