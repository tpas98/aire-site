import DocPage from '@/components/DocPage'
import FourPackAnswer from '@/components/FourPackAnswer'
import Questions, { type Question } from '@/components/Questions'

// One list for the page and for the search data, so the two can never disagree.
const groups: { title: string; items: Question[] }[] = [
  {
    title: 'The pouch',
    items: [
      { q: 'What is Aire?', a: 'Aire is a mint pouch made for calm, clear focus.† You tuck it under your lip like any other pouch, but there is no nicotine, no caffeine and no tobacco in it. Its four active ingredients are L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron.' },
      { q: 'What’s in a pouch?', a: 'Each pouch is formulated with 185 mg of AireComplex Blend: 75 mg L-Theanine, 70 mg L-Tyrosine, 35 mg Rhodiola Rosea and 5 mg Saffron. The other ingredients are microcrystalline cellulose, propylene glycol, artificial flavor (mint), silica, sucralose and potassium sorbate.', more: { label: 'See the full label', href: '/ingredients' } },
      { q: 'What does each ingredient do?', a: 'L-Theanine supports calm alertness.† Rhodiola Rosea supports resilience to stress.† L-Tyrosine supports focus under pressure.† Saffron supports a balanced mood.†', more: { label: 'Read the research', href: '/science' } },
      { q: 'How many pouches do I get?', a: 'Each can holds 15 pouches. A 4-pack gives you 60 pouches. The regular price is $45.99; current offers are shown at checkout.', live: <FourPackAnswer /> },
      { q: 'What does it taste like?', a: 'Calm Mint is a smooth, cool mint that stays in the background, so it’s easy to use through the day.' },
      { q: 'How does Aire compare with other pouches?', a: 'Nicotine and energy pouches are stimulants, sleep pouches use melatonin, and many focus pouches use caffeine or something close to it. Aire has none of those.', more: { label: 'See them side by side', href: '/caffeine-free-pouches' } },
    ],
  },
  {
    title: 'Using Aire',
    items: [
      { q: 'How do I use a pouch?', a: 'Tuck one between your upper lip and gum and leave it there. A light mint tingle is normal. Keep it in for up to 60 minutes, then throw it away. Don’t chew or swallow it.' },
      { q: 'How long until I feel it?', a: 'Most people notice the effect within 5 to 15 minutes.†' },
      { q: 'How many can I use a day?', a: 'We suggest 4 to 6, spread through the day.' },
    ],
  },
  {
    title: 'Health and safety',
    items: [
      { q: 'Is Aire a way to quit nicotine?', a: 'No. Aire is a dietary supplement, not a nicotine replacement therapy or a cessation product. It’s for anyone who wants a mint pouch with no nicotine and no caffeine in it.' },
      { q: 'Are there any side effects?', a: 'Aire is generally well tolerated. Some people notice mild gum sensitivity when they first use pouches. If you have a medical condition, are pregnant or nursing, or take prescription medication, talk to your healthcare provider first.' },
      { q: 'Can I use Aire with medication or other supplements?', a: 'Check with your healthcare provider first, especially if you take SSRIs, anti-anxiety medication or blood thinners.' },
      { q: 'Is Aire FDA approved?', a: 'The FDA does not approve dietary supplements, and Aire is a dietary supplement. It’s made in an FDA-registered, GMP-certified facility. It has not been evaluated by the FDA to diagnose, treat, cure or prevent any disease.' },
    ],
  },
  {
    title: 'Orders',
    items: [
      { q: 'Where do you ship, and how long does it take?', a: 'We ship to all 50 U.S. states. Orders are packed in 1 to 2 business days and arrive 5 to 7 days after that. Shipping is $8, or free on orders over $50.' },
      { q: 'Can I return it?', a: 'You can return unopened cans within 30 days of delivery for a refund; you cover return postage. Opened cans can’t be returned. If your order arrives damaged, defective or incorrect, email us within 7 days of delivery for a free replacement or a full refund.', more: { label: 'Shipping and returns', href: '/shipping' } },
      { q: 'How do I reach you?', a: 'Email hello@airepouches.com. We reply within 2 business days.', more: { label: 'Send us a message', href: 'https://shop.airepouches.com/pages/contact' } },
    ],
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: groups.flatMap((g) => g.items).map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a.replace(/†/g, '') },
  })),
}

export const metadata = {
  title: 'Aire FAQ | Ingredients, How to Use, Side Effects, Shipping',
  description: 'Straight answers about Aire nicotine-free, caffeine-free pouches: what’s in them, how to use them, side effects, price, shipping and returns.',
  alternates: { canonical: 'https://airepouches.com/faq' },
  openGraph: {
    title: 'Aire FAQ | Ingredients, How to Use, Side Effects, Shipping',
    description: 'Straight answers about Aire nicotine-free, caffeine-free pouches.',
    images: ['/images/three-cans-full-frame-2026.png'],
  },
}

export default function FAQPage() {
  return (
    <DocPage title="Good questions." sub="What’s in Aire, how to use it, and how orders work.">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="space-y-12 md:space-y-16">
        {groups.map((g, i) => (
          <section key={g.title} className="!border-0 !pt-0">
            <h2 className="!mb-5">{g.title}</h2>
            <Questions items={g.items} openFirst={i === 0} />
          </section>
        ))}
      </div>
    </DocPage>
  )
}
