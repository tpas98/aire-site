import DocPage from '@/components/DocPage'
import Link from "next/link"
import Dag from '../discover/sections/Dag'

const evidence = [
  {
    name: "L-Theanine",
    claim:
      "Promotes a relaxed but alert state. In human studies, L-theanine has been associated with increased alpha-wave activity in the brain, an EEG pattern linked to relaxed alertness rather than drowsiness.",
    cite: "Nobre AC, Rao A, Owen GN. L-theanine, a natural constituent in tea, and its effect on mental state. Asia Pac J Clin Nutr. 2008;17(S1):167–168.",
    pmid: "18296328",
  },
  {
    name: "Rhodiola Rosea",
    claim:
      "In a double-blind, placebo-controlled crossover trial, a standardized Rhodiola Rosea extract (SHR-5) was associated with reduced stress-induced fatigue and improved mental performance in healthy physicians working night duty.",
    cite: "Darbinyan V, et al. Rhodiola rosea in stress induced fatigue — a double blind cross-over study of a standardized extract SHR-5 on the mental performance of healthy physicians during night duty. Phytomedicine. 2000;7(5):365–371.",
    pmid: "11081987",
  },
  {
    name: "L-Tyrosine",
    claim:
      "A review of the human literature found that tyrosine supplementation tends to support cognitive performance specifically under stress or high cognitive demand, when neurotransmitter turnover is elevated, rather than producing a general effect at rest.",
    cite: "Jongkees BJ, Hommel B, Kühn S, Colzato LS. Effect of tyrosine supplementation on clinical and healthy populations under stress or cognitive demands — A review. J Psychiatr Res. 2015;70:50–57.",
    pmid: "26424423",
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'The Science Behind Aire',
  url: 'https://airepouches.com/science',
  description: 'Published human research on L-Theanine, Rhodiola Rosea and L-Tyrosine, with citations and stated limitations.',
  publisher: { '@type': 'Organization', name: 'Aire', url: 'https://airepouches.com' },
  citation: evidence.map((e) => ({
    '@type': 'ScholarlyArticle',
    name: e.cite,
    url: `https://pubmed.ncbi.nlm.nih.gov/${e.pmid}/`,
  })),
}

export const metadata = {
  title: "The Science Behind Aire | Research on L-Theanine, Rhodiola Rosea & L-Tyrosine",
  description:
    "The published human research on L-Theanine, Rhodiola Rosea and L-Tyrosine, with PubMed citations and an honest account of what the evidence does and does not show.",
  alternates: { canonical: 'https://airepouches.com/science' },
  openGraph: {
    title: "The Science Behind Aire",
    description: "Human research on the ingredients, with citations and stated limitations.",
    images: ['/images/three-cans-full-frame-2026.png'],
  },
}

export default function SciencePage() {
  return (
    <DocPage
      title={<>The science behind Aire.</>}
      sub={<>What the research shows, and what it doesn’t.</>}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="space-y-8">
          <section>
            <p>
              Aire contains four active ingredients. Below is what the published human research actually shows
              for three of them, followed by a plain account of what it does <em>not</em> show.
            </p>
          </section>

          {evidence.map((e) => (
            <section key={e.name}>
              <h2>{e.name}</h2>
              <p className="mb-3"><Dag>{`${e.claim}†`}</Dag></p>
              <p className="text-[1rem] leading-[1.55] text-white/70">
                {e.cite}{' '}
                <a
                  href={`https://pubmed.ncbi.nlm.nih.gov/${e.pmid}/`}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  {`PMID\u00a0${e.pmid}`}
                </a>
              </p>
            </section>
          ))}

          <section>
            <h2>Saffron</h2>
            <p>
              <Dag>{'Saffron comes from the Crocus sativus flower. It is in the blend to support a balanced mood.†'}</Dag>{' '}
              We don’t cite a saffron study on this page.
            </p>
          </section>

          <section>
            <h2>What this evidence does and does not show</h2>
            <p className="mb-4">
              We would rather state the limits plainly than let the citations imply more than they support.
            </p>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                These studies tested the <strong>individual ingredients</strong>,
                generally as oral capsules or tablets. None of them tested Aire, and none tested this
                specific combination.
              </li>
              <li>
                Study doses often differ from the amount delivered by a single pouch. Ingredient research is
                the rationale for the formula, not a claim about the finished product.
              </li>
              <li>
                Aire is absorbed through the gum, which is a different route than the oral capsules used in most of
                this research.
              </li>
              <li>
                Aire is a <strong>dietary supplement</strong>. It is not a drug, not a
                nicotine replacement therapy, and not a smoking or nicotine cessation product.
              </li>
            </ul>
          </section>

          <section>
            <h2>Before you use Aire</h2>
            <p>
              Consult your healthcare provider before use if you are pregnant, nursing, taking medication, or
              managing a medical condition. Take extra care with SSRIs, anti-anxiety medication and blood thinners.
            </p>
          </section>

          <section>
            <h2>See what’s in a pouch</h2>
            <p>
              All four actives and the 185 mg blend total are on the{' '}
              <Link href="/ingredients">ingredients page</Link>.
            </p>
          </section>
      </div>
    </DocPage>
  )
}
