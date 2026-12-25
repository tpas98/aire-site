import DocPage from '@/components/DocPage'
import Link from "next/link"

// No per-active milligrams: the can label declares only the 185 mg AireComplex
// Blend. Publish an individual amount only once it is on the label.
const actives = [
  {
    name: "L-Theanine",
    kind: "Amino acid",
    source: "Naturally found in green tea (Camellia sinensis)",
    detail:
      "Promotes a relaxed but alert mental state. In human studies it has been associated with increased alpha-wave activity, an EEG pattern linked to calm focus rather than drowsiness.",
  },
  {
    name: "Rhodiola Rosea",
    kind: "Adaptogenic herb",
    source: "Root extract of Rhodiola Rosea",
    detail:
      "The one true adaptogen in the formula. Supports resilience to mental fatigue and stress, helping sustain clarity across a long day.",
  },
  {
    name: "Saffron",
    kind: "Botanical extract",
    source: "Standardized extract of Crocus sativus",
    detail:
      "Supports mood and emotional balance. Standardized saffron extracts have been studied in multiple randomized placebo-controlled trials.",
  },
  {
    name: "L-Tyrosine",
    kind: "Amino acid",
    source: "Produced by the body from phenylalanine",
    detail:
      "A precursor to dopamine and norepinephrine. Supports focus and motivation specifically under demanding or stressful conditions.",
  },
]

const other = [
  "Microcrystalline Cellulose",
  "Mint Extract",
  "Menthol",
  "Leaf Alcohol",
  "Maltitol (sweetener)",
  "Cooling Agent",
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Aire Ingredients & Dosages',
  url: 'https://airepouches.com/ingredients',
  description: 'The four actives in the 185 mg AireComplex Blend in every Aire nicotine-free, caffeine-free wellness pouch.',
  isPartOf: { '@type': 'WebSite', name: 'Aire', url: 'https://airepouches.com' },
}

export const metadata = {
  title: "Aire Ingredients | What's In a Nicotine-Free Wellness Pouch",
  description:
    "Full ingredient list for Aire wellness pouches: L-Theanine, Rhodiola Rosea, Saffron and L-Tyrosine in a 185 mg blend per pouch. No nicotine, no caffeine.",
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
      title={<>What&apos;s in an Aire pouch</>}
      sub={<>Four actives in one 185 mg blend. No nicotine, no caffeine.</>}
      note={<>† These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. Aire is a dietary supplement, not a nicotine replacement therapy or cessation product.</>}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="space-y-8">
          <section>
            <p className="mb-4">
              Each Aire pouch contains the AireComplex Blend: 185 mg of four active ingredients,
              L-Theanine, Rhodiola Rosea, Saffron and L-Tyrosine. There is no nicotine, no caffeine and
              no sugar.†
            </p>
          </section>

          <section>
            <h2>The four actives</h2>
            <div className="space-y-7">
              {actives.map((a) => (
                <div key={a.name} className="border-l-2 border-sky-deep/50 pl-5">
                  <h3 className="text-navy font-semibold text-[1.25rem]">
                    {a.name}
                  </h3>
                  <p className="text-[1rem] leading-[1.55] text-navy-mid mt-0.5">{a.kind} · {a.source}</p>
                  <p className="mt-2">{a.detail}†</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>Other ingredients</h2>
            <ul className="list-disc pl-5 space-y-1">
              {other.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </section>

          <section>
            <h2>What Aire does not contain</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>No nicotine</li>
              <li>No caffeine</li>
              <li>No sugar</li>
              <li>No tobacco</li>
            </ul>
          </section>

          <section>
            <h2>A note on terminology</h2>
            <p>
              Only Rhodiola Rosea is an adaptogen. L-Theanine and L-Tyrosine are amino acids, and saffron is a
              botanical extract. We mention this because the word &ldquo;adaptogen&rdquo; gets applied loosely
              across this category, and we would rather be precise than impressive.
            </p>
          </section>

          <section>
            <h2>Format and how to use</h2>
            <p className="mb-4">
              15 pouches per can, 4 cans per pack — 60 pouches total. Flavor: Calm Mint.
            </p>
            <p>
              Place one pouch between your upper lip and gum. No chewing needed. Ingredients absorb through gum
              tissue, and most people notice effects within 5–15 minutes. Enjoy for up to 60 minutes, then
              discard. Do not chew or swallow. We recommend 4–6 pouches throughout the day.
            </p>
          </section>

          <section>
            <h2>The research behind each ingredient</h2>
            <p>
              Every claim above traces to published human research. We list the studies — and what they do
              <em> not</em> establish — on <Link href="/science">the science page</Link>.
            </p>
          </section>
      </div>
    </DocPage>
  )
}
