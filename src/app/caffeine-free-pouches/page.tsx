import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import SaleBanner from '@/components/SaleBanner'
import StickyMobileCTA from '@/components/StickyMobileCTA'
import { Footer } from '@/components/CTAFooter'
import { SALE_CODE, SALE_PERCENT } from '@/lib/sale'
import Dag, { Eyebrow } from '../discover/sections/Dag'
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

const H2 = 'font-serif text-[clamp(2.2rem,7vw,3.8rem)] leading-[1.05] tracking-[-0.02em]'

function Src({ n, dark = false }: { n: number; dark?: boolean }) {
  return (
    <a
      href="#sources"
      aria-label={`Source ${n}`}
      className={`ml-1 align-super text-[0.65em] font-medium underline-offset-2 hover:underline ${dark ? 'text-sky-deep' : 'text-navy-mid'}`}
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
        <section className="bg-hero-gradient px-6 pb-16 pt-[120px] md:px-16 md:pb-24 md:pt-[148px]">
          <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-16">
            <div>
              <Eyebrow>{intro.eyebrow}</Eyebrow>
              <h1 className="text-balance font-serif text-[clamp(2.7rem,9vw,4.6rem)] leading-[1.02] tracking-[-0.02em] text-navy">
                <span className="whitespace-nowrap">Caffeine-free</span> pouches, compared.
              </h1>
              <p className="mt-6 max-w-[520px] text-[1.08rem] leading-[1.65] text-navy md:text-[1.15rem]">{intro.answer}</p>
              <p className="mt-5 text-[0.85rem] text-navy-mid">{intro.disclosure}</p>
            </div>
            <Image
              src="/images/discover/open-can.webp"
              alt="An open can of Aire Calm Mint pouches"
              width={1254}
              height={1254}
              priority
              className="aspect-[4/3] w-full rounded-[26px] object-cover shadow-[0_30px_70px_-20px_rgba(26,46,74,0.4)] md:aspect-square"
            />
          </div>
        </section>

        {/* One table: a grid on desktop, one card per row on phones */}
        <section id="compare" className="bg-off-white px-6 py-20 md:px-16 md:py-32">
          <div className="mx-auto max-w-[1100px]">
            <Eyebrow>{table.eyebrow}</Eyebrow>
            <h2 className={`${H2} mb-10 text-navy md:mb-14`}>{table.title}</h2>
            <table className="block w-full border-separate border-spacing-0 text-left md:table">
              <caption className="sr-only">Kinds of oral pouches compared by main active, caffeine, nicotine and use</caption>
              <thead className="sr-only md:not-sr-only md:table-header-group">
                <tr>
                  {['Kind of pouch', ...cells.map((c) => table.cols[c])].map((h) => (
                    <th key={h} scope="col" className="px-5 pb-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-navy-mid">{h}</th>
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
                      className={`block pb-3 md:table-cell md:w-[23%] md:px-5 md:py-6 md:align-top ${r.aire ? 'md:rounded-l-2xl' : 'text-navy md:border-b md:border-navy/10'}`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: r.tone }} />
                        <span>
                          <span className="block font-serif text-[1.35rem] font-normal leading-tight">{r.name}</span>
                          {r.example && <span className="mt-1 block text-[0.8rem] font-medium text-sky-deep">Like {r.example}</span>}
                        </span>
                      </span>
                    </th>
                    {cells.map((c, i) => (
                      <td
                        key={c}
                        className={`grid grid-cols-[104px_1fr] gap-3 border-t py-2.5 text-[0.95rem] leading-snug md:table-cell md:border-t-0 md:px-5 md:py-6 md:align-top ${
                          r.aire ? `border-white/15 ${i === cells.length - 1 ? 'md:rounded-r-2xl' : ''}` : 'border-navy/10 md:border-b'
                        }`}
                      >
                        <span aria-hidden="true" className={`text-[0.8rem] md:hidden ${r.aire ? 'text-white/70' : 'text-navy-mid'}`}>{table.cols[c]}</span>
                        <span><Dag>{r[c]}</Dag></span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-8 max-w-[640px] text-xs leading-relaxed text-navy-mid">{table.footnote}<Src n={4} /></p>
          </div>
        </section>

        {/* The catch */}
        <section
          className="bg-ink px-6 py-20 text-white md:px-16 md:py-32"
          style={{ backgroundImage: 'radial-gradient(60% 60% at 80% 40%, rgba(126,194,223,0.18), transparent)' }}
        >
          <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-[1.2fr_1fr] md:gap-16">
            <div>
              <Eyebrow dark>{catchSection.eyebrow}</Eyebrow>
              <h2 className={`${H2} text-balance`}>{catchSection.title}</h2>
            </div>
            <div className="space-y-5 text-[1.05rem] leading-[1.7] text-white/80 md:pt-9">
              <p>{catchSection.body[0]}</p>
              <p>{catchSection.body[1]}<Src n={catchSection.src} dark /></p>
            </div>
          </div>
        </section>

        {/* Label checks */}
        <section className="bg-white px-6 py-20 md:px-16 md:py-32">
          <div className="mx-auto max-w-[1100px]">
            <Eyebrow>{checks.eyebrow}</Eyebrow>
            <h2 className={`${H2} mb-10 text-navy md:mb-14`}>{checks.title}</h2>
            <div className="grid gap-x-16 md:grid-cols-2">
              {checks.items.map((c) => (
                <div key={c.title} className="border-t border-navy/15 py-7">
                  <h3 className="font-serif text-[1.5rem] leading-tight text-navy">{c.title}</h3>
                  <p className="mt-2.5 max-w-[440px] leading-[1.65] text-navy-mid">{c.body}{c.src && <Src n={c.src} />}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Where Aire fits */}
        <section className="bg-section-gradient px-6 py-20 md:px-16 md:py-32">
          <div className="mx-auto max-w-[1100px]">
            <Eyebrow>{aire.eyebrow}</Eyebrow>
            <h2 className={`${H2} text-navy`}>{aire.title}</h2>
            <p className="mt-6 max-w-[620px] text-[1.05rem] leading-[1.65] text-navy">{aire.body}</p>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
              {inside.items.map((it, i) => (
                <div key={it.name} className="overflow-hidden rounded-2xl bg-white/80">
                  <Image src={inside.images[i]} alt={`${it.name}, ${it.from.toLowerCase()}`} width={1122} height={1402} className="aspect-square w-full object-cover" />
                  <div className="p-4 md:p-5">
                    <h3 className="font-serif text-[1.2rem] leading-tight text-navy md:text-[1.35rem]">{it.name}</h3>
                    <p className="mt-2 text-[0.85rem] leading-[1.55] text-navy-mid"><Dag>{it.known}</Dag></p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
              <dl>
                {aire.facts.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[120px_1fr] gap-4 border-t border-navy/15 py-3.5 text-[0.95rem]">
                    <dt className="text-navy-mid">{k}</dt>
                    <dd className="font-medium text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 className="font-serif text-[1.6rem] leading-tight text-navy">{aire.notForTitle}</h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-[1.6] text-navy-mid marker:text-accent">
                  {aire.notFor.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </div>
            <p className="mt-10 text-[0.95rem] text-navy-mid">
              See the <Link href="/ingredients" className="text-navy underline underline-offset-4 hover:text-accent">full ingredient list</Link> or{' '}
              <Link href="/science" className="text-navy underline underline-offset-4 hover:text-accent">the research, and its limits</Link>.
            </p>
          </div>
        </section>

        {/* Questions */}
        <section id="faq" className="bg-white px-6 py-20 md:py-32">
          <div className="mx-auto max-w-[760px]">
            <Eyebrow>Questions</Eyebrow>
            <h2 className={`${H2} mb-8 text-navy`}>Common questions.</h2>
            <div className="border-t border-navy/10">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0} className="group border-b border-navy/10">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.05rem] font-medium text-navy [&::-webkit-details-marker]:hidden">
                    <h3>{f.q}</h3>
                    <span aria-hidden="true" className="relative block h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-45">
                      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-navy" />
                      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-navy" />
                    </span>
                  </summary>
                  <p className="pb-5 pt-1 leading-[1.7] text-navy-mid"><Dag>{f.a}</Dag>{f.src && <Src n={f.src} />}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Offer sources={sources} />
      </main>
      <Footer />
      <StickyMobileCTA saleOffer={{ label: 'Black Friday', price: `${SALE_PERCENT}% off · ${SALE_CODE}`, cta: 'Try Aire' }} />
    </>
  )
}
