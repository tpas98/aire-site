import Dag from './Dag'

export type FaqItem = { q: string; a: string; src?: number; more?: { label: string; href: string } }

/** Heading on the left, questions on the right; stacked on phones. The first answer starts open. */
export default function Faq({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="edge grid gap-8 bg-white py-16 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-[5vw] md:py-[5vw]">
      <div className="md:sticky md:top-28 md:self-start">
        <h2 id="faq-title" className="h-section text-navy">{title}</h2>
        <p className="body-lg mt-4 text-navy-mid">
          Something else? Write to <a href="mailto:hello@airepouches.com" className="link">hello@airepouches.com</a>.
        </p>
      </div>
      <div className="border-t border-navy/20">
        {items.map((f, i) => (
          <details key={f.q} open={i === 0} className="group border-b border-navy/20">
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-serif text-[1.3rem] leading-[1.25] text-navy md:py-[1.25vw] md:text-[clamp(1.35rem,1.65vw,2.1rem)] [&::-webkit-details-marker]:hidden">
              <h3>{f.q}</h3>
              <span aria-hidden="true" className="relative block h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-open:rotate-45">
                <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-navy" />
                <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-navy" />
              </span>
            </summary>
            <p className="body-lg max-w-[40em] pb-6 text-pretty text-navy-mid">
              <Dag>{f.a}</Dag>
              {f.src && <a href="#sources" aria-label={`Source ${f.src}`} className="ml-1 align-super text-[0.875rem] underline-offset-2 hover:underline">[{f.src}]</a>}
              {f.more && <> <a href={f.more.href} className="link">{f.more.label}</a></>}
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}
