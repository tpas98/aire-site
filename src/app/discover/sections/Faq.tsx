import Questions, { type Question } from '@/components/Questions'

/** Heading on the left, questions on the right; stacked on phones. The first answer starts open. */
export default function Faq({ title, items }: { title: string; items: Question[] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="edge grid gap-8 border-t border-white/10 bg-ink py-16 text-white md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-[5vw] md:py-[5vw]">
      <div className="md:sticky md:top-28 md:self-start">
        <h2 id="faq-title" className="h-section">{title}</h2>
        <p className="body-lg mt-4 text-white/85">
          See the <a href="/faq" className="link">full FAQ</a>, or write to <a href="mailto:hello@airepouches.com" className="link">hello@airepouches.com</a>.
        </p>
      </div>
      <Questions items={items} openFirst />
    </section>
  )
}
