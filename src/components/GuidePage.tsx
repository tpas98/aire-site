import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import SaleBanner from '@/components/SaleBanner'
import StickyMobileCTA from '@/components/StickyMobileCTA'
import { Footer } from '@/components/CTAFooter'
import type { Question } from '@/components/Questions'
import { SALE_CODE, SALE_PERCENT } from '@/lib/sale'
import Dag from '@/app/discover/sections/Dag'
import Faq from '@/app/discover/sections/Faq'
import Offer from '@/app/discover/sections/Offer'
import OpenCan from '@/app/discover/sections/OpenCan'

/**
 * Layout for the buyer guides (/calm-pouches-for-work, /nicotine-free-pouches).
 * Same look as /caffeine-free-pouches. All copy lives in each page's content.ts.
 */
type Source = { n: number; text: string; href: string }
type Row = { name: string; example?: string; tone: string; cells: { text: string; src?: number }[]; aire?: boolean }
export type Guide = {
  path: string
  metaTitle: string
  description: string
  updated: string
  title: string
  answer: string
  disclosure: string
  table: { title: string; firstCol?: string; caption: string; cols: string[]; rows: Row[]; footnote: string }
  blocks: { title: string; intro?: string; items: { title: string; body: string; src?: number }[]; after?: string }[]
  aire: { title: string; body: string; facts: string[][]; notForTitle: string; notFor: string[] }
  faqs: Question[]
  sources: Source[]
}

const strip = (s: string) => s.replace(/†/g, '')
const IMAGE = '/images/three-cans-full-frame-2026.png'
const url = (g: Guide) => `https://airepouches.com${g.path}`

export function guideMetadata(g: Guide): Metadata {
  return {
    title: g.metaTitle,
    description: g.description,
    alternates: { canonical: url(g) },
    openGraph: { title: strip(g.title), description: g.description, url: url(g), type: 'article', images: [IMAGE] },
  }
}

function Src({ n }: { n: number }) {
  return (
    <a href="#sources" aria-label={`Source ${n}`} className="ml-1 align-super text-[0.875rem] font-medium text-sky-light underline-offset-2 hover:underline">
      [{n}]
    </a>
  )
}

export default function GuidePage({ guide: g }: { guide: Guide }) {
  const org = { '@type': 'Organization', name: 'Aire', url: 'https://airepouches.com' }
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: strip(g.title),
      description: g.description,
      url: url(g),
      image: `https://airepouches.com${IMAGE}`,
      datePublished: g.updated,
      dateModified: g.updated,
      author: org,
      publisher: org,
      citation: g.sources.filter((s) => s.href).map((s) => s.href),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: g.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })),
    },
  ]
  const last = g.table.cols.length - 1
  return (
    <>
      {schemas.map((s) => (
        <script key={s['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <SaleBanner />
      <Navbar />
      <main>
        <section className="relative isolate flex overflow-hidden bg-ink text-white max-lg:flex-col lg:min-h-[max(56vw,680px)] lg:items-center">
          <OpenCan priority className="max-lg:order-last max-lg:-mt-[5vw] lg:absolute lg:inset-0 lg:-z-10" />
          <div className="edge relative z-10 pt-[116px] lg:w-[62vw] lg:pb-[4vw] lg:pr-0">
            <h1 className="text-balance font-serif text-[clamp(2.8rem,11vw,4rem)] leading-[1.01] tracking-[-0.026em] md:text-[clamp(3.2rem,5.9vw,7.6rem)]">
              {/* Hyphenated words stay in one piece */}
              {g.title.split(' ').map((w, i) => (
                <span key={i}>{i > 0 && ' '}<span className="whitespace-nowrap">{w}</span></span>
              ))}
            </h1>
            <p className="body-lg mt-6 max-w-[33em] text-white/90"><Dag>{g.answer}</Dag></p>
            <p className="mt-5 text-[1rem] text-white/75">{g.disclosure}</p>
          </div>
        </section>

        <section id="compare" className="edge bg-ink py-16 text-white md:py-[5vw]">
          <h2 className="h-section mb-10 md:mb-14">{g.table.title}</h2>
          <table className="block w-full border-separate border-spacing-0 text-left md:table">
            <caption className="sr-only">{g.table.caption}</caption>
            <thead className="sr-only md:not-sr-only md:table-header-group">
              <tr>
                {[g.table.firstCol ?? 'Kind of pouch', ...g.table.cols].map((h) => (
                  <th key={h} scope="col" className="px-6 pb-4 text-[1.0625rem] font-semibold text-white/75">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="block space-y-4 md:table-row-group">
              {g.table.rows.map((r) => (
                <tr key={r.name} className={`block rounded-2xl p-5 md:table-row md:p-0 ${r.aire ? 'bg-sky-light text-navy' : 'bg-white/[0.06] text-white/85 md:bg-transparent'}`}>
                  <th scope="row" className={`block pb-3 md:table-cell md:w-[23%] md:px-6 md:py-6 md:align-top ${r.aire ? 'md:rounded-l-2xl' : 'text-white md:border-b md:border-white/15'}`}>
                    <span className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-white/50" style={{ background: r.tone }} />
                      <span>
                        <span className="block font-serif text-[1.5rem] font-normal leading-tight md:text-[clamp(1.5rem,1.8vw,2.3rem)]">{r.name}</span>
                        {r.example && <span className="mt-1 block text-[1rem] font-medium text-deep">Like {r.example}</span>}
                      </span>
                    </span>
                  </th>
                  {r.cells.map((c, i) => (
                    <td
                      key={g.table.cols[i]}
                      className={`grid grid-cols-[104px_1fr] gap-3 border-t py-2.5 text-[1.0625rem] leading-snug md:table-cell md:border-t-0 md:px-6 md:py-6 md:align-top md:text-[clamp(1.0625rem,1.25vw,1.5rem)] ${
                        r.aire ? `border-navy/15 ${i === last ? 'md:rounded-r-2xl' : ''}` : 'border-white/15 md:border-b'
                      }`}
                    >
                      <span aria-hidden="true" className={`text-[1rem] md:hidden ${r.aire ? 'text-navy-mid' : 'text-white/70'}`}>{g.table.cols[i]}</span>
                      <span><Dag>{c.text}</Dag>{c.src && <Src n={c.src} />}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-8 max-w-[50em] text-[1rem] leading-relaxed text-white/75">{g.table.footnote}</p>
        </section>

        {g.blocks.map((b) => (
          <section key={b.title} className="edge border-t border-white/10 bg-ink py-16 text-white md:py-[5vw]">
            <h2 className="h-section">{b.title}</h2>
            {b.intro && <p className="body-lg mt-5 max-w-[42em] text-white/90"><Dag>{b.intro}</Dag></p>}
            <div className={`mt-10 grid gap-x-[3vw] md:mt-14 md:grid-cols-2 ${b.items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
              {b.items.map((c) => (
                <div key={c.title} className="border-t border-white/20 py-7">
                  <h3 className="font-serif text-[1.6rem] leading-tight md:text-[clamp(1.6rem,2vw,2.6rem)]"><Dag>{c.title}</Dag></h3>
                  <p className="body-lg mt-2.5 text-pretty text-white/85"><Dag>{c.body}</Dag>{c.src && <Src n={c.src} />}</p>
                </div>
              ))}
            </div>
            {b.after && <p className="body-lg mt-6 max-w-[42em] text-white/85"><Dag>{b.after}</Dag></p>}
          </section>
        ))}

        <section className="edge border-t border-white/10 bg-ink py-16 text-white md:py-[5vw]" style={{ backgroundImage: 'radial-gradient(70% 50% at 85% 0%, rgba(126,194,223,0.16), transparent)' }}>
          <h2 className="h-section">{g.aire.title}</h2>
          <p className="body-lg mt-5 max-w-[42em] text-white/90"><Dag>{g.aire.body}</Dag></p>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-[5vw]">
            <dl>
              {g.aire.facts.map(([k, v]) => (
                <div key={k} className="body-lg grid grid-cols-[130px_1fr] gap-4 border-t border-white/20 py-3.5 md:grid-cols-[12em_1fr]">
                  <dt className="text-white/75">{k}</dt>
                  <dd className="font-medium"><Dag>{v}</Dag></dd>
                </div>
              ))}
            </dl>
            <div>
              <h3 className="font-serif text-[1.7rem] leading-tight md:text-[clamp(1.7rem,2.2vw,2.8rem)]">{g.aire.notForTitle}</h3>
              <ul className="body-lg mt-4 list-disc space-y-3 pl-5 text-white/85 marker:text-sky-deep">
                {g.aire.notFor.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
          <p className="body-lg mt-8 text-white/85">
            See the <Link href="/ingredients" className="link">full ingredient list</Link>,{' '}
            <Link href="/science" className="link">the research and its limits</Link>, or{' '}
            <Link href="/caffeine-free-pouches" className="link">caffeine-free pouches compared</Link>.
          </p>
        </section>

        <Faq title="Common questions." items={g.faqs} />
        <Offer sources={g.sources} />
      </main>
      <Footer />
      <StickyMobileCTA saleOffer={{ label: 'Black Friday', price: `${SALE_PERCENT}% off · ${SALE_CODE}`, cta: 'Shop Aire' }} />
    </>
  )
}
