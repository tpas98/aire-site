import DocPage from '@/components/DocPage'
import Link from "next/link"
import Dag from '../discover/sections/Dag'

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
      sub={<>A pouch for the part of the day when you just want to feel level.</>}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="space-y-8">
          <section>
            <p>
              Aire makes one thing: a mint pouch with no nicotine and no caffeine. The company is Drifts LLC, based in
              Northville, Michigan. We sell direct and ship within the United States.
            </p>
          </section>

          <section>
            <h2>Why we built it</h2>
            <p className="mb-4">
              Most pouches are built to move you. Nicotine and caffeine push you up, and sleep pouches bring you
              down. We wanted something for the hours in between: before a meeting, deep in a project, on the
              drive home.
            </p>
            <p>
              <Dag>So we made a pouch for calm, clear focus.† It has four active ingredients in one 185 mg blend, and no stimulants.</Dag>
            </p>
          </section>

          <section>
            <h2>What we won’t do</h2>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                We don’t market Aire as a way to quit nicotine. It’s a dietary supplement, and we say so everywhere.
              </li>
              <li>
                We don’t hide what’s in it. Every active, how much of it we use and the other ingredients
                are on the <Link href="/ingredients">ingredients page</Link>.
              </li>
              <li>
                We don’t overstate the research. Our{' '}
                <Link href="/science">science page</Link> lists the
                studies behind each ingredient <em>and</em> what they don’t establish.
              </li>
            </ul>
          </section>

          {founders.length > 0 && (
            <section>
              <h2>Who’s behind Aire</h2>
              <div className="space-y-5">
                {founders.map((f) => (
                  <div key={f.name}>
                    <h3>{f.name}, {f.role}</h3>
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
              We reply within 2 business days.
            </p>
          </section>
      </div>
    </DocPage>
  )
}
