import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import SaleBanner from '@/components/SaleBanner'
import StickyMobileCTA from '@/components/StickyMobileCTA'
import { Footer } from '@/components/CTAFooter'
import { SALE_CODE, SALE_PERCENT } from '@/lib/sale'
import Dag from '../discover/sections/Dag'
import Faq from '../discover/sections/Faq'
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

function Src({ n, dark = false }: { n: number; dark?: boolean }) {
  return (
    <a
      href="#sources"
      aria-label={`Source ${n}`}
      className={`ml-1 align-super text-[0.875rem] font-medium underline-offset-2 hover:underline ${dark ? 'text-sky-deep' : 'text-navy-mid'}`}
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
        <section className="edge grid items-center gap-10 bg-ink pb-14 pt-[120px] text-white md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-[4vw] md:pb-[4vw] md:pt-[136px]">
          <div>
            <h1 className="text-balance font-serif text-[clamp(2.8rem,11vw,4rem)] leading-[1.01] tracking-[-0.026em] md:text-[clamp(3.2rem,5.9vw,7.6rem)]">
              <span className="whitespace-nowrap">Caffeine-free</span> pouches, compared.
            </h1>
            <p className="body-lg mt-6 max-w-[33em] text-white/90">{intro.answer}</p>
            <p className="mt-5 text-[1rem] text-white/75">{intro.disclosure}</p>
          </div>
          <Image
            src="/images/discover/open-water-tall-3.webp"
            alt="An open can of Aire Calm Mint on dark, still water, filled with white pouches"
            width={1200}
            height={1445}
            priority
            className="aspect-[1/1] w-full rounded-[22px] object-cover object-[50%_24%] md:aspect-[1.08/1] md:rounded-[28px]"
          />
        </section>

        {/* One table: a grid on desktop, one card per row on phones */}
        <section id="compare" className="bg-off-white edge py-16 md:py-[5vw]">
          <div>
            <h2 className="h-section mb-10 text-navy md:mb-14">{table.title}</h2>
            <table className="block w-full border-separate border-spacing-0 text-left md:table">
              <caption className="sr-only">Kinds of oral pouches compared by main active, caffeine, nicotine and use</caption>
              <thead className="sr-only md:not-sr-only md:table-header-group">
                <tr>
                  {['Kind of pouch', ...cells.map((c) => table.cols[c])].map((h) => (
                    <th key={h} scope="col" className="px-6 pb-4 text-[1.0625rem] font-semibold text-navy-mid">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="block space-y-4 md:table-row-group">
                {table.rows.map((r) => (
                  <tr
                    key={r.name}
                    className={`block rounded-2xl p-5 md:table-row md:p-0 ${r.aire ? 'bg-navy text-white shadow-[0_24px_60px_rgba(26,46,74,0.25)]' : 'bg-white text-navy-mid md:bg-transparent'}`}
                  >
                    <th
                      scope="row"
                      className={`block pb-3 md:table-cell md:w-[23%] md:px-6 md:py-6 md:align-top ${r.aire ? 'md:rounded-l-2xl' : 'text-navy md:border-b md:border-navy/10'}`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: r.tone }} />
                        <span>
                          <span className="block font-serif text-[1.5rem] font-normal leading-tight md:text-[clamp(1.5rem,1.8vw,2.3rem)]">{r.name}</span>
                          {r.example && <span className="mt-1 block text-[1rem] font-medium text-sky-deep">Like {r.example}</span>}
                        </span>
                      </span>
                    </th>
                    {cells.map((c, i) => (
                      <td
                        key={c}
                        className={`grid grid-cols-[104px_1fr] gap-3 border-t py-2.5 text-[1.0625rem] leading-snug md:text-[clamp(1.0625rem,1.25vw,1.5rem)] md:table-cell md:border-t-0 md:px-6 md:py-6 md:align-top ${
                          r.aire ? `border-white/15 ${i === cells.length - 1 ? 'md:rounded-r-2xl' : ''}` : 'border-navy/10 md:border-b'
                        }`}
                      >
                        <span aria-hidden="true" className={`text-[1rem] md:hidden ${r.aire ? 'text-white/80' : 'text-navy-mid'}`}>{table.cols[c]}</span>
                        <span><Dag>{r[c]}</Dag></span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-8 max-w-[50em] text-[1rem] leading-relaxed text-navy-mid">{table.footnote}<Src n={4} /></p>
          </div>
        </section>

        {/* The catch */}
        <section
          className="bg-ink edge py-16 text-white md:py-[5vw]"
          style={{ backgroundImage: 'radial-gradient(60% 60% at 80% 40%, rgba(126,194,223,0.18), transparent)' }}
        >
          <div className="grid gap-8 md:grid-cols-2 md:gap-[5vw]">
            <div>
              <h2 className="h-section text-balance">{catchSection.title}</h2>
            </div>
            <div className="body-lg space-y-5 text-white/90 md:pt-2">
              <p>{catchSection.body[0]}</p>
              <p>{catchSection.body[1]}<Src n={catchSection.src} dark /></p>
            </div>
          </div>
        </section>

        {/* Label checks */}
        <section className="bg-white edge py-16 md:py-[5vw]">
          <div>
            <h2 className="h-section mb-10 text-navy md:mb-14">{checks.title}</h2>
            <div className="grid gap-x-[3vw] md:grid-cols-2 lg:grid-cols-4">
              {checks.items.map((c) => (
                <div key={c.title} className="border-t border-navy/15 py-7">
                  <h3 className="font-serif text-[1.6rem] leading-tight text-navy md:text-[clamp(1.6rem,2vw,2.6rem)]">{c.title}</h3>
                  <p className="body-lg mt-2.5 text-pretty text-navy-mid">{c.body}{c.src && <Src n={c.src} />}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Where Aire fits */}
        <section className="bg-section-gradient edge py-16 md:py-[5vw]">
          <div>
            <h2 className="h-section text-navy">{aire.title}</h2>
            <p className="body-lg mt-5 max-w-[42em] text-navy">{aire.body}</p>
            <div className="mt-10 grid gap-x-[3vw] sm:grid-cols-2 lg:grid-cols-4">
              {inside.items.map((it) => (
                <div key={it.name} className="border-t border-navy/25 py-5">
                  <h3 className="font-serif text-[1.6rem] leading-tight text-navy md:text-[clamp(1.6rem,2vw,2.6rem)]">{it.name}</h3>
                  <p className="body-lg mt-2 text-pretty text-navy-mid"><Dag>{it.known}</Dag></p>
                </div>
              ))}
            </div>
            <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-[5vw]">
              <dl>
                {aire.facts.map(([k, v]) => (
                  <div key={k} className="grid body-lg grid-cols-[130px_1fr] gap-4 border-t border-navy/20 py-3.5 md:grid-cols-[12em_1fr]">
                    <dt className="text-navy-mid">{k}</dt>
                    <dd className="font-medium text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 className="font-serif text-[1.7rem] leading-tight text-navy md:text-[clamp(1.7rem,2.2vw,2.8rem)]">{aire.notForTitle}</h3>
                <ul className="body-lg mt-4 list-disc space-y-3 pl-5 text-navy-mid marker:text-accent">
                  {aire.notFor.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </div>
            <p className="body-lg mt-8 text-navy-mid">
              See the <Link href="/ingredients" className="link">full ingredient list</Link> or{' '}
              <Link href="/science" className="link">the research, and its limits</Link>.
            </p>
          </div>
        </section>

        <Faq title="Common questions." items={faqs} />

        <Offer sources={sources} />
      </main>
      <Footer />
      <StickyMobileCTA saleOffer={{ label: 'Black Friday', price: `${SALE_PERCENT}% off · ${SALE_CODE}`, cta: 'Try Aire' }} />
    </>
  )
}
