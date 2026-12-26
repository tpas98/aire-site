import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import SaleBanner from '@/components/SaleBanner'
import StickyMobileCTA from '@/components/StickyMobileCTA'
import { Footer } from '@/components/CTAFooter'
import { SALE_CODE, SALE_PERCENT } from '@/lib/sale'
import Dag from '../discover/sections/Dag'
import Faq from '../discover/sections/Faq'
import OpenCan from '../discover/sections/OpenCan'
import Offer from '../discover/sections/Offer'
import { inside } from '../discover/content'
import { UPDATED, aire, catchSection, checks, faqs, intro, sources, table } from './content'

const URL = 'https://airepouches.com/caffeine-free-pouches'
const TITLE = 'Caffeine-Free Pouches Compared: Calm, Focus, Sleep & More | Aire'
const DESCRIPTION =
  'What’s in each kind of caffeine-free pouch, which ones still contain a stimulant or nicotine, and what to check on the label before you buy.'
const strip = (s: string) => s.replace(/†/g, '')

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: 'Caffeine-Free Pouches, Compared',
    description: DESCRIPTION,
    url: URL,
    type: 'article',
    images: ['/images/three-cans-full-frame-2026.png'],
  },
}

const org = { '@type': 'Organization', name: 'Aire', url: 'https://airepouches.com' }
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: strip(intro.title),
  description: DESCRIPTION,
  url: URL,
  image: 'https://airepouches.com/images/three-cans-full-frame-2026.png',
  datePublished: UPDATED,
  dateModified: UPDATED,
  author: org,
  publisher: org,
  citation: sources.filter((s) => s.href).map((s) => s.href),
}
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: strip(f.a) },
  })),
}

export const revalidate = 3600

function Src({ n }: { n: number }) {
  return (
    <a
      href="#sources"
      aria-label={`Source ${n}`}
      className="ml-1 align-super text-[0.875rem] font-medium text-sky-light underline-offset-2 hover:underline"
    >
      [{n}]
    </a>
  )
}

export default function CaffeineFreePouchesPage() {
  const cells = ['active', 'caffeine', 'nicotine', 'bestFor'] as const
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SaleBanner />
      <Navbar />
      <main>
        {/* Answer first */}
        <section className="relative isolate overflow-hidden bg-ink text-white flex max-lg:flex-col lg:min-h-[max(56vw,680px)] lg:items-center">
          <OpenCan priority className="max-lg:order-last max-lg:-mt-[5vw] lg:absolute lg:inset-0 lg:-z-10" />
          <div className="edge relative z-10 pt-[116px] lg:w-[62vw] lg:pb-[4vw] lg:pr-0">
            <h1 className="text-balance font-serif text-[clamp(2.8rem,11vw,4rem)] leading-[1.01] tracking-[-0.026em] md:text-[clamp(3.2rem,5.9vw,7.6rem)]">
              <span className="whitespace-nowrap">Caffeine-free</span> pouches, compared.
            </h1>
            <p className="body-lg mt-6 max-w-[33em] text-white/90">{intro.answer}</p>
            <p className="mt-5 text-[1rem] text-white/75">{intro.disclosure}</p>
          </div>
        </section>

        {/* One table: a grid on desktop, one card per row on phones */}
        <section id="compare" className="edge bg-ink py-16 text-white md:py-[5vw]">
          <div>
            <h2 className="h-section mb-10 md:mb-14">{table.title}</h2>
            <table className="block w-full border-separate border-spacing-0 text-left md:table">
              <caption className="sr-only">Kinds of oral pouches compared by main active, caffeine, nicotine and use</caption>
              <thead className="sr-only md:not-sr-only md:table-header-group">
                <tr>
                  {['Kind of pouch', ...cells.map((c) => table.cols[c])].map((h) => (
                    <th key={h} scope="col" className="px-6 pb-4 text-[1.0625rem] font-semibold text-white/75">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="block space-y-4 md:table-row-group">
                {table.rows.map((r) => (
                  <tr
                    key={r.name}
                    className={`block rounded-2xl p-5 md:table-row md:p-0 ${r.aire ? 'bg-sky-light text-navy' : 'bg-white/[0.06] text-white/85 md:bg-transparent'}`}
                  >
                    <th
                      scope="row"
                      className={`block pb-3 md:table-cell md:w-[23%] md:px-6 md:py-6 md:align-top ${r.aire ? 'md:rounded-l-2xl' : 'text-white md:border-b md:border-white/15'}`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-white/50" style={{ background: r.tone }} />
                        <span>
                          <span className="block font-serif text-[1.5rem] font-normal leading-tight md:text-[clamp(1.5rem,1.8vw,2.3rem)]">{r.name}</span>
                          {r.example && <span className="mt-1 block text-[1rem] font-medium text-deep">Like {r.example}</span>}
                        </span>
                      </span>
                    </th>
                    {cells.map((c, i) => (
                      <td
                        key={c}
                        className={`grid grid-cols-[104px_1fr] gap-3 border-t py-2.5 text-[1.0625rem] leading-snug md:text-[clamp(1.0625rem,1.25vw,1.5rem)] md:table-cell md:border-t-0 md:px-6 md:py-6 md:align-top ${
                          r.aire ? `border-navy/15 ${i === cells.length - 1 ? 'md:rounded-r-2xl' : ''}` : 'border-white/15 md:border-b'
                        }`}
                      >
                        <span aria-hidden="true" className={`text-[1rem] md:hidden ${r.aire ? 'text-navy-mid' : 'text-white/70'}`}>{table.cols[c]}</span>
                        <span><Dag>{r[c]}</Dag></span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-8 max-w-[50em] text-[1rem] leading-relaxed text-white/75">{table.footnote}<Src n={4} /></p>
          </div>
        </section>

        {/* The catch */}
        <section
          className="edge border-t border-white/10 bg-ink py-16 text-white md:py-[5vw]"
          style={{ backgroundImage: 'radial-gradient(60% 60% at 80% 40%, rgba(126,194,223,0.18), transparent)' }}
        >
          <div className="grid gap-8 md:grid-cols-2 md:gap-[5vw]">
            <div>
              <h2 className="h-section">
                {catchSection.title.split(' ').map((w, i) => (
                  <span key={i}>{i > 0 && ' '}<span className="whitespace-nowrap">{w}</span></span>
                ))}
              </h2>
            </div>
            <div className="body-lg space-y-5 text-white/90 md:pt-2">
              <p>{catchSection.body[0]}</p>
              <p>{catchSection.body[1]}<Src n={catchSection.src} /></p>
            </div>
          </div>
        </section>

        {/* Label checks */}
        <section className="edge border-t border-white/10 bg-ink py-16 text-white md:py-[5vw]">
          <div>
            <h2 className="h-section mb-10 md:mb-14">{checks.title}</h2>
            <div className="grid gap-x-[3vw] md:grid-cols-2 lg:grid-cols-4">
              {checks.items.map((c) => (
                <div key={c.title} className="border-t border-white/20 py-7">
                  <h3 className="font-serif text-[1.6rem] leading-tight md:text-[clamp(1.6rem,2vw,2.6rem)]">{c.title}</h3>
                  <p className="body-lg mt-2.5 text-pretty text-white/85">{c.body}{c.src && <Src n={c.src} />}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Where Aire fits */}
        <section className="edge border-t border-white/10 bg-ink py-16 text-white md:py-[5vw]" style={{ backgroundImage: 'radial-gradient(70% 50% at 85% 0%, rgba(126,194,223,0.16), transparent)' }}>
          <div>
            <h2 className="h-section">{aire.title}</h2>
            <p className="body-lg mt-5 max-w-[42em] text-white/90">{aire.body}</p>
            <div className="mt-10 grid gap-x-[3vw] sm:grid-cols-2 lg:grid-cols-4">
              {inside.items.map((it) => (
                <div key={it.name} className="border-t border-white/20 py-5">
                  <h3 className="font-serif text-[1.6rem] leading-tight text-sky-light md:text-[clamp(1.6rem,2vw,2.6rem)]">{it.name}</h3>
                  <p className="body-lg mt-1 font-medium">{it.mg} mg</p>
                  <p className="body-lg mt-2 text-pretty text-white/85"><Dag>{it.known}</Dag></p>
                </div>
              ))}
            </div>
            <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-[5vw]">
              <dl>
                {aire.facts.map(([k, v]) => (
                  <div key={k} className="grid body-lg grid-cols-[130px_1fr] gap-4 border-t border-white/20 py-3.5 md:grid-cols-[12em_1fr]">
                    <dt className="text-white/75">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 className="font-serif text-[1.7rem] leading-tight md:text-[clamp(1.7rem,2.2vw,2.8rem)]">{aire.notForTitle}</h3>
                <ul className="body-lg mt-4 list-disc space-y-3 pl-5 text-white/85 marker:text-sky-deep">
                  {aire.notFor.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </div>
            <p className="body-lg mt-8 text-white/85">
              See the <Link href="/ingredients" className="link">full ingredient list</Link> or{' '}
              <Link href="/science" className="link">the research, and its limits</Link>.
            </p>
          </div>
        </section>

        <Faq title="Common questions." items={faqs} />

        <Offer sources={sources} />
      </main>
      <Footer />
      <StickyMobileCTA saleOffer={{ label: 'Black Friday', price: `${SALE_PERCENT}% off · ${SALE_CODE}`, cta: 'Shop Aire' }} />
    </>
  )
}
