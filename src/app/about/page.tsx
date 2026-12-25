import DocPage from '@/components/DocPage'
import Link from "next/link"

// TODO: add founders here and the section renders automatically.
const founders: { name: string; role: string; bio: string }[] = []

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: 'https://airepouches.com/about',
  mainEntity: {
    '@type': 'Organization',
    name: 'Aire',
    legalName: 'Drifts LLC',
    url: 'https://airepouches.com',
    email: 'hello@airepouches.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Northville',
      addressRegion: 'MI',
      addressCountry: 'US',
    },
  },
}

export const metadata = {
  title: "About Aire | Nicotine-Free Wellness Pouches by Drifts LLC",
  description:
    "Aire is a nicotine-free, caffeine-free wellness pouch made by Drifts LLC in Northville, Michigan. Why we built it, what we believe, and what we won't do.",
  alternates: { canonical: 'https://airepouches.com/about' },
  openGraph: {
    title: "About Aire",
    description: "Why we built a pouch with no nicotine and no caffeine.",
    images: ['/images/three-cans-full-frame-2026.png'],
  },
}

export default function AboutPage() {
  return (
    <DocPage
      title={<>About Aire</>}
      sub={<>Built for the gap nobody filled.</>}
      note={<>† These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.</>}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="space-y-8">
          <section>
            <p>
              Aire makes nicotine-free, caffeine-free wellness pouches. The company is Drifts LLC, based in
              Northville, MI. We sell direct at airepouches.com and ship within the United States.
            </p>
          </section>

          <section>
            <h2>Why we built it</h2>
            <p className="mb-4">
              Every pouch on the market was one of three things: nicotine-loaded and addictive, caffeine-heavy
              and anxiety-inducing, or a single-note nootropic aimed only at focus. None of them worked across
              a whole day without a trade-off you eventually pay for.
            </p>
            <p>
              So we built Aire from scratch — a pouch for people who want to stay grounded without dependency
              and without a crash. Four active ingredients in one 185 mg blend.†
            </p>
          </section>

          <section>
            <h2>What we won&apos;t do</h2>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                We don&apos;t market Aire as a nicotine cessation product. It&apos;s a dietary supplement, and
                we say so everywhere.
              </li>
              <li>
                We don&apos;t hide what&apos;s in it. Every active, the blend total and the other ingredients
                are on the <Link href="/ingredients">ingredients page</Link>.
              </li>
              <li>
                We don&apos;t overstate the research. Our{' '}
                <Link href="/science">science page</Link> lists the
                studies behind each ingredient <em>and</em> what they don&apos;t establish.
              </li>
            </ul>
          </section>

          {founders.length > 0 && (
            <section>
              <h2>Who&apos;s behind Aire</h2>
              <div className="space-y-5">
                {founders.map((f) => (
                  <div key={f.name}>
                    <h3 className="text-navy font-semibold">{f.name} — {f.role}</h3>
                    <p className="mt-1">{f.bio}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section id="contact">
            <h2>Contact</h2>
            <p>
              Email <a href="mailto:hello@airepouches.com">hello@airepouches.com</a>.
              We reply to most messages within one business day. Aire is made by Drifts LLC, Northville, MI,
              United States.
            </p>
          </section>
      </div>
    </DocPage>
  )
}
