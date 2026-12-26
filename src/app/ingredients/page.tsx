import DocPage from '@/components/DocPage'
import Link from "next/link"
import SupplementFacts from '@/components/SupplementFacts'
import Dag from '../discover/sections/Dag'

// Amounts are the manufacturer's formula, largest first, and add up to the 185 mg
// blend on the can. No lab has measured them: say "formulated with", never "tested".
const actives = [
  {
    name: "L-Theanine",
    mg: 75,
    kind: "Amino acid",
    source: "Naturally found in green tea (Camellia sinensis)",
    detail:
      "Promotes a relaxed but alert mental state. In human studies it has been associated with increased alpha-wave activity, an EEG pattern linked to calm focus rather than drowsiness.",
  },
  {
    name: "L-Tyrosine",
    mg: 70,
    kind: "Amino acid",
    source: "Produced by the body from phenylalanine",
    detail:
      "A precursor to dopamine and norepinephrine. Supports focus and motivation specifically under demanding or stressful conditions.",
  },
  {
    name: "Rhodiola Rosea",
    mg: 35,
    kind: "Adaptogenic herb",
    source: "The root of the Rhodiola Rosea plant",
    detail:
      "The one true adaptogen in the formula. Supports resilience to mental fatigue and stress, helping sustain clarity across a long day.",
  },
  {
    name: "Saffron",
    mg: 5,
    kind: "Botanical",
    source: "The stigma of the Crocus sativus flower",
    detail:
      "Supports mood and emotional balance. Standardized saffron extracts have been studied in multiple randomized placebo-controlled trials.",
  },
]

// Word for word from the can. Keep it, the FAQ and SupplementFacts the same.
const other = [
  "Microcrystalline cellulose",
  "propylene glycol",
  "artificial flavor (mint)",
  "silica",
  "sucralose",
  "potassium sorbate",
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Aire Ingredients',
  url: 'https://airepouches.com/ingredients',
  description: 'Each Aire pouch is formulated with 75 mg L-Theanine, 70 mg L-Tyrosine, 35 mg Rhodiola Rosea and 5 mg Saffron, 185 mg in all, with no nicotine and no caffeine.',
  isPartOf: { '@type': 'WebSite', name: 'Aire', url: 'https://airepouches.com' },
}

export const metadata = {
  title: "Aire Ingredients | What's In a Nicotine-Free Wellness Pouch",
  description:
    "Each Aire pouch is formulated with 75 mg L-Theanine, 70 mg L-Tyrosine, 35 mg Rhodiola Rosea and 5 mg Saffron. See the full ingredient list. No nicotine, no caffeine.",
  alternates: { canonical: 'https://airepouches.com/ingredients' },
  openGraph: {
    title: "Aire Ingredients",
    description: "Every active in an Aire pouch: four ingredients in a 185 mg blend.",
    images: ['/images/three-cans-full-frame-2026.png'],
  },
}

export default function IngredientsPage() {
  return (
    <DocPage
      title={<>What’s in an Aire pouch.</>}
      sub={<>Four actives in one 185 mg blend. No nicotine, no caffeine.</>}
      note={<>Aire is a dietary supplement, not a nicotine replacement therapy or cessation product.</>}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="space-y-8">
          <section>
            <h2>The label</h2>
            <p className="mb-6">Every pouch has 185 mg of AireComplex Blend, made from four active ingredients.</p>
            <SupplementFacts />
          </section>

          <section>
            <h2>How much of each</h2>
            <p>This is what each pouch is formulated with. It adds up to the 185 mg on the can.</p>
            <div className="mt-5 space-y-7">
              {actives.map((a) => (
                <div key={a.name}>
                  <h3 className="flex items-baseline justify-between gap-4 !font-normal font-serif text-[1.45rem] leading-tight"><span>{a.name}</span><span className="whitespace-nowrap">{a.mg} mg</span></h3>
                  <p className="mt-1 text-[1rem] leading-[1.55] text-sky-light">{a.kind}. {a.source}.</p>
                  <p className="mt-2"><Dag>{`${a.detail}†`}</Dag></p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>Everything else</h2>
            <p>{other.join(', ')}.</p>
          </section>

          <section>
            <h2>What’s not in it</h2>
            <p>Nicotine, caffeine, sugar or tobacco.</p>
          </section>

          <section>
            <h2>Is it an adaptogen?</h2>
            <p>
              Only Rhodiola Rosea is. <Dag>L-Theanine and L-Tyrosine are amino acids, and saffron is a botanical.</Dag> The
              word “adaptogen” gets used loosely, and we would rather be precise than impressive.
            </p>
          </section>

          <section>
            <h2>How to use it</h2>
            <p className="mb-4">
              Place one pouch between your upper lip and gum. Most people notice the effect within 5 to 15 minutes.
              Keep it in for up to 60 minutes, then throw it away. Don’t chew or swallow it. We suggest 4 to 6 a day.
            </p>
            <p>There are 15 pouches in a can and 4 cans in a pack, so 60 pouches in all. The flavor is Calm Mint.</p>
          </section>

          <section>
            <h2>The research</h2>
            <p>
              We list the published human studies behind each ingredient, and what they don’t show, on{' '}
              <Link href="/science">the science page</Link>.
            </p>
          </section>
      </div>
    </DocPage>
  )
}
