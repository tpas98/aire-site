import Link from "next/link"
import Image from "next/image"
import FourPackAnswer from "@/components/FourPackAnswer"

const faqData = [
  { question: "What is Aire?", answer: "Aire is a premium oral pouch designed to support individuals in finding calmness, clarity, and mental presence. Each pouch contains 4 active ingredients: L-Theanine, Rhodiola Rosea, L-Tyrosine, and Saffron, working together to support mood, mental clarity, and stress resilience. 100% nicotine-free and caffeine-free." },
  { question: "How do I use Aire pouches?", answer: "Most people feel the effects within 5–15 minutes. Place the pouch between your upper lip and gum. The botanicals and adaptogens absorb through your gum tissue. A gentle tingle lets you know it's working. Enjoy for up to 60 minutes." },
  { question: "What's in a can? And what's in a pouch?", answer: "Each can of Aire contains 15 pouches. Active ingredients per pouch: the AireComplex Blend containing L-Theanine, Rhodiola Rosea Extract, L-Tyrosine, and Saffron. Other Ingredients: Microcrystalline Cellulose, Mint Extract, Menthol, Leaf Alcohol, Sweetener, Maltitol, Cooling Agent." },
  { question: "How many pouches are in each can?", answer: "Each can of Aire contains 15 pouches. A 4-pack gives you 60 pouches total. The regular price is $45.99; current offers are shown at checkout." },
  { question: "What does Aire taste like?", answer: "Aire comes in Calm Mint, a smooth, refreshing mint flavor that's not overpowering. It's designed to be pleasant and subtle so you can use it comfortably throughout the day." },
  { question: "Is Aire a nicotine replacement or cessation product?", answer: "Aire is not a nicotine replacement therapy or a cessation product. It's a dietary supplement pouch that contains no nicotine and no caffeine, for anyone who wants a mint pouch without either." },
  { question: "What are the active ingredients?", answer: "Each Aire pouch contains four active ingredients: L-Theanine for calm alertness, Rhodiola Rosea for stress resilience, L-Tyrosine for focus and cognitive performance under stress, and Saffron, a botanical extract to support mood balance." },
  { question: "Are there any side effects?", answer: "Aire is made with well-studied, naturally derived ingredients and is generally well-tolerated. Some people may experience mild gum sensitivity when first using oral pouches. If you have any medical conditions, are pregnant or nursing, or take prescription medication, we recommend consulting your healthcare provider before use." },
  { question: "Is Aire FDA approved?", answer: "Aire is classified as a dietary supplement and is manufactured in an FDA-registered, GMP-certified facility. Like all dietary supplements, Aire has not been evaluated by the FDA to diagnose, treat, cure, or prevent any disease." },
  { question: "Can I use Aire with other supplements or medications?", answer: "While Aire's ingredients are generally considered safe, we recommend consulting your healthcare provider before combining with other supplements or medications, especially if you take SSRIs, anti-anxiety medication, or blood thinners." },
  { question: "How many pouches can I use per day?", answer: "We recommend 4–6 pouches throughout the day. Aire contains no nicotine and no caffeine." },
  { question: "Where do you ship?", answer: "We currently ship within the United States. Orders are packed in 1 to 2 business days and arrive 5 to 7 days after that. Free shipping on orders over $50." },
  { question: "What is your return policy?", answer: "You can return unopened cans within 30 days of delivery for a refund; you cover return postage. Opened cans can't be returned. If your order arrives damaged, defective, or incorrect, email us within 7 days of delivery for a free replacement or full refund." },
  { question: "How do I contact Aire?", answer: "Have a question that's not covered here? Reach out to us at hello@airepouches.com and we'll get back to you within 24-48 hours." },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}

export const metadata = {
  title: "FAQ: Aire Wellness Pouches | Ingredients, Usage, Shipping & More",
  description: "Everything you need to know about Aire nicotine-free wellness pouches: ingredients, how to use, pricing, side effects, shipping, and more.",
  alternates: {
    canonical: 'https://airepouches.com/faq',
  },
  openGraph: {
    title: "FAQ: Aire Wellness Pouches | Ingredients, Usage, Shipping & More",
    description: "Everything you need to know about Aire nicotine-free wellness pouches: ingredients, usage, pricing, and shipping.",
    images: ['/images/three-cans-full-frame-2026.png'],
  },
}

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white text-navy-mid font-sans text-[0.97rem] leading-relaxed">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <header className="flex items-center justify-between px-6 md:px-16 py-6 border-b border-navy/10">
        <Link href="/">
          <Image src="/images/logo-240.webp" alt="Aire" width={90} height={36} style={{ mixBlendMode: 'multiply' }} />
        </Link>
        <Link href="/" className="text-sm text-accent hover:underline">← Back to Home</Link>
      </header>

      <div className="max-w-3xl mx-auto px-6 md:px-16 py-16">
        <h1 className="font-serif text-[2.4rem] text-navy mb-2">Frequently Asked Questions</h1>
        <p className="text-muted mb-12">Everything you need to know about Aire.</p>

        <div className="space-y-10">

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">What is Aire?</h2>
            <p>Aire is a premium oral pouch designed to support individuals in finding calmness, clarity, and mental presence.† Each pouch contains 4 active ingredients: L-Theanine, Rhodiola Rosea, L-Tyrosine, and Saffron, working together to support mood, mental clarity, and stress resilience.† 100% nicotine-free and caffeine-free.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">How do I use Aire pouches?</h2>
            <p>Most people feel the effects within 5–15 minutes. Place the pouch between your upper lip and gum. The botanicals and adaptogens absorb through your gum tissue. A gentle tingle lets you know it&apos;s working. Enjoy for up to 60 minutes.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">What&apos;s in a can? And what&apos;s in a pouch?</h2>
            <p className="mb-4">Each can of Aire contains 15 pouches. Here are the full supplement facts per pouch:</p>
            <div className="border border-navy/20 rounded-xl overflow-hidden mb-4 max-w-[420px]">
              <div className="bg-navy text-white px-4 py-3">
                <div className="text-[0.95rem] font-bold tracking-wide">Supplement Facts</div>
                <div className="text-[0.72rem] text-white/70 mt-0.5">Serving Size: 1 Pouch &nbsp;|&nbsp; Servings Per Container: 15</div>
              </div>
              <div className="bg-white">
                <div className="grid grid-cols-[1fr_auto] px-4 py-2 border-b-2 border-navy/30 text-[0.72rem] font-bold text-navy uppercase tracking-wide">
                  <span>Amount Per Serving</span>
                  <span>% DV</span>
                </div>
                <div className="grid grid-cols-[1fr_auto] px-4 py-2.5 border-b border-navy/10 text-[0.82rem]">
                  <div>
                    <span className="font-bold text-navy">AireComplex Blend</span>
                  </div>
                  <span className="text-navy-mid">*</span>
                </div>
                <div className="px-4 py-2 text-[0.75rem] text-navy-mid border-b border-navy/10 pl-8">
                  L-Theanine, Rhodiola Rosea Extract, L-Tyrosine, Saffron
                </div>
                <div className="px-4 py-2.5 text-[0.7rem] text-navy-mid leading-relaxed">
                  <p>*Daily Value (DV) not established</p>
                </div>
              </div>
            </div>
            <p><strong className="text-navy">Other Ingredients:</strong> Microcrystalline Cellulose, Mint Extract, Menthol, Leaf Alcohol, Sweetener, Maltitol, Cooling Agent</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">How many pouches are in each can?</h2>
            <p><FourPackAnswer /></p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">What does Aire taste like?</h2>
            <p>Aire comes in Calm Mint, a smooth, refreshing mint flavor that&apos;s not overpowering. It&apos;s designed to be pleasant and subtle so you can use it comfortably throughout the day.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">Is Aire a nicotine replacement or cessation product?</h2>
            <p>Aire is not a nicotine replacement therapy or a cessation product. It&apos;s a dietary supplement pouch that contains no nicotine and no caffeine, for anyone who wants a mint pouch without either.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">What are the active ingredients?</h2>
            <p>Each Aire pouch contains four active ingredients: L-Theanine for calm alertness,† Rhodiola Rosea for stress resilience,† L-Tyrosine for focus and cognitive performance under stress,† and Saffron, a botanical extract to support mood balance.†</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">How does Aire compare with other pouches?</h2>
            <p>Our guide to <Link href="/caffeine-free-pouches" className="text-accent hover:underline">caffeine-free pouches, compared</Link> covers calm, focus, sleep, flavor-only, nicotine and energy pouches side by side.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">Are there any side effects?</h2>
            <p>Aire is made with well-studied, naturally derived ingredients and is generally well-tolerated. Some people may experience mild gum sensitivity when first using oral pouches. If you have any medical conditions, are pregnant or nursing, or take prescription medication, we recommend consulting your healthcare provider before use.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">Is Aire FDA approved?</h2>
            <p>Aire is classified as a dietary supplement and is manufactured in an FDA-registered, GMP-certified facility. Like all dietary supplements, Aire has not been evaluated by the FDA to diagnose, treat, cure, or prevent any disease.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">Can I use Aire with other supplements or medications?</h2>
            <p>While Aire&apos;s ingredients are generally considered safe, we recommend consulting your healthcare provider before combining with other supplements or medications, especially if you take SSRIs, anti-anxiety medication, or blood thinners.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">How many pouches can I use per day?</h2>
            <p>We recommend 4–6 pouches throughout the day. Aire contains no nicotine and no caffeine.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">Where do you ship?</h2>
            <p>We currently ship within the United States. Orders are packed in 1 to 2 business days and arrive 5 to 7 days after that. Free shipping on orders over $50.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">What is your return policy?</h2>
            <p>You can return unopened cans within 30 days of delivery for a refund; you cover return postage. Opened cans can&apos;t be returned. If your order arrives damaged, defective, or incorrect, email us within 7 days of delivery for a free replacement or full refund.</p>
          </section>

          <section>
            <h2 className="font-serif text-[1.4rem] text-navy mb-3">How do I contact Aire?</h2>
            <p>Have a question that&apos;s not covered here? Reach out to us at <a href="mailto:hello@airepouches.com" className="text-accent hover:underline">hello@airepouches.com</a> and we&apos;ll get back to you within 24–48 hours.</p>
          </section>

        </div>

        <p className="mt-12 text-[0.72rem] text-muted leading-relaxed">
          † These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
        </p>
      </div>

      <footer className="border-t border-navy/10 px-6 md:px-16 py-8 text-center">
        <p className="text-[0.72rem] text-muted">© 2026 Aire. All rights reserved. <Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link> · <Link href="/terms" className="hover:text-accent transition-colors">Terms of Service</Link></p>
      </footer>
    </div>
  )
}
