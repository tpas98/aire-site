/**
 * Copy for /discover, the education-first landing page for cold (TikTok) traffic.
 *
 * The argument, in consulting order:
 *   1. The pouch aisle has lanes and they all move you: nicotine, energy and focus
 *      pouches push you up, sleep pouches push you down.
 *   2. Up has a cost: nicotine fades in ~2 h (so the next pouch comes fast) and
 *      caffeine lingers ~5 h (so an afternoon pouch is still there at night).
 *   3. Aire is built for the middle: no nicotine, no caffeine, no stimulants.
 *
 * Compliance rules this file is written against (see CLAUDE.md):
 * - No competitor brand names. Categories only: nicotine / energy / focus / sleep pouches.
 * - No disease, cure or drug claims; no "quit", "cure", "withdrawal", "craving".
 * - Benefit lines are structure/function claims and carry the dagger.
 * - Per-active milligrams are formula amounts (the can declares the 185 mg blend): say "formulated with", never "tested".
 * - No "first", "only" or "missing middle": other nicotine-free calm pouches may exist.
 * - No "lip pouch" (Aire's call, 2026-10-06): say "pouch" and "pop one in".
 * - Category facts (caffeine strengths, half-lives) are sourced in `sources`.
 */

export const DISCLAIMER =
  '† These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.'

import type { Question } from '@/components/Questions'
import { SALE_CODE, SALE_PERCENT } from '@/lib/sale'

export const hero = {
  eyebrow: 'The balance pouch',
  chips: ['No nicotine', 'No caffeine', 'No stimulants'],
  titleLine1: 'Calm focus,',
  titleLine2: 'in a pouch.',
  sub: 'Aire is a mint pouch made with L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron for calm, clear focus.†',
  without: 'No nicotine. No caffeine. No stimulants.',
  ctaPrimary: 'Shop Aire',
  /** Shown while the sale is live; the percent comes from SALE_PERCENT. */
  ctaPrimarySale: `Shop Aire · ${SALE_PERCENT}% off`,
  ctaPrimarySaleAria: `Shop Aire · ${SALE_PERCENT}% off with code ${SALE_CODE}`,
  ctaSecondary: 'Why it’s different',
  /** Plain product facts, along the bottom of the hero on desktop. */
  facts: ['15 Calm Mint pouches in every can', '185 mg AireComplex Blend in every pouch', 'Free U.S. shipping over $50'],
  factLine: '15 pouches per can · Free shipping over $50',
}

/**
 * The pouch-aisle story, in one picture: three unbranded cans tipping over in
 * still water, and Aire floating level. `x` is the left edge of each can in
 * the desktop picture (% of its width); `swatch` is the can's colour, which
 * keys the list on phones, where the captions sit below the picture.
 */
export const aisleStory = {
  title: 'Most pouches tip you one way.',
  /** The section sets the dagger itself, sized for a headline. */
  answer: 'Aire is built to level you out.',
  alt: 'A graphite, a silver and a navy can tipping over in still water, beside a can of Aire Calm Mint floating level',
  steps: [
    { key: 'energy', x: 4.4, swatch: '#3b424d', title: 'Energy pouches wind you up.', sub: 'Many have 100\u2013200\u00a0mg of caffeine a pouch.' },
    { key: 'nicotine', x: 27.7, swatch: '#aab3bf', title: 'Nicotine pouches wear off fast.', sub: 'About two hours, so the next one comes sooner.' },
    { key: 'sleep', x: 51.4, swatch: '#22375a', title: 'Sleep pouches knock you out.', sub: 'Melatonin. Great at 11\u00a0p.m. Not at 2\u00a0p.m.' },
  ],
  aire: {
    x: 76.5,
    swatch: '#a9dcf0',
    title: 'No nicotine, caffeine or stimulants.',
    sub: 'Four ingredients for calm, clear focus.\u2020',
    cta: 'Shop Aire',
  },
}

/** One day, three lines on the same scale. `notes` sit on the line at that hour. */
/** `clear`: hour whose height the note sits at, when its own would cross the line. */
type DayNote = { hour: number; text: string; below?: boolean; end?: boolean; clear?: number }
/** `fact` is the number behind the line; `src` points to `sources`. */
type DayLine = { key: 'nic' | 'caf' | 'aire'; name: string; body: string; fact: string; src?: number; notes: DayNote[] }
export const dayOfPouches: { title: string; caption: string; lines: DayLine[]; hours: { at: number; label: string }[] } = {
  title: 'A day of pouches.',
  caption: 'Illustration of the pattern, not clinical data.',
  lines: [
    {
      key: 'nic',
      name: 'Nicotine',
      body: 'Up, down, then the next pouch.',
      fact: 'Half is gone in about 2 hours.',
      src: 1,
      notes: [8, 10, 12, 14, 16, 18].map((h, i) => ({ hour: h + 0.42, text: String(i + 1) })),
    },
    {
      key: 'caf',
      name: 'Caffeine',
      body: 'A spike, then the slide.',
      fact: 'Half is still there after about 5 hours.',
      src: 2,
      notes: [
        { hour: 13, text: 'The 1 p.m. slide', below: true },
        { hour: 19.6, text: 'Still in you at 8 p.m.', end: true, clear: 16 },
      ],
    },
    { key: 'aire', name: 'Aire', body: 'Built to keep you level.\u2020', fact: 'No nicotine and no caffeine to wear off.', notes: [] },
  ],
  hours: [
    { at: 8, label: '8 a.m.' },
    { at: 12, label: 'Noon' },
    { at: 16, label: '4 p.m.' },
    { at: 20, label: '8 p.m.' },
  ],
}

export const inside = {
  titleLine1: 'Four ingredients.',
  titleLine2: 'Zero stimulants.',
  alt: 'An open can of Aire Calm Mint on dark, still water, filled with white pouches, its lid resting behind it',
  note: 'What each pouch is formulated with: 185 mg of AireComplex Blend in all.',
  items: [
    { name: 'L-Theanine', mg: 75, from: 'From green tea', known: 'Supports a relaxed but alert state, without drowsiness.†' },
    { name: 'L-Tyrosine', mg: 70, from: 'Amino acid', known: 'Supports focus and mental performance under pressure.†' },
    { name: 'Rhodiola Rosea', mg: 35, from: 'Arctic adaptogen root', known: 'Supports resilience to everyday stress and mental fatigue.†' },
    { name: 'Saffron', mg: 5, from: 'From the crocus flower', known: 'Supports a positive mood and emotional balance.†' },
  ],
}

/** Factual category rows. Short values so four columns fit a phone. */
export const aisle = {
  title: 'Same format. Different job.',
  cols: ['Nicotine', 'Energy', 'Focus', 'Aire'],
  rows: [
    { label: 'Nicotine', vals: ['Yes', 'No', 'No', 'No'] },
    { label: 'Caffeine', vals: ['Rarely', 'Many 100\u2060\u2013\u2060200 mg', 'Some', 'None'] },
    { label: 'Main active', vals: ['Nicotine', 'Caffeine', 'Stimulant blend', '4 calm actives'] },
    { label: 'Addiction warning', vals: ['Required', '–', '–', '–'] },
    { label: 'Built for', vals: ['A buzz', 'Energy', 'A lift', 'Calm focus†'] },
  ],
  footnote: 'Typical products in each category of pouch; individual products vary.',
}

export const howItWorks = {
  title: 'Pop one in. Settle in.',
  alt: 'One white pouch hovering above an open can of Aire Calm Mint on dark, still water',
  steps: [
    { title: 'Pop one in', body: 'Tuck a pouch under your top lip. Nothing to chew, nothing to light, nothing to spit.' },
    { title: 'Give it a few minutes', body: 'A light mint tingle and no buzz. Most people notice a calmer, steadier headspace within 5 to 15 minutes.†' },
    { title: 'Keep it in up to an hour', body: 'Then toss it. Most people use 4 to 6 a day, morning or night. No caffeine to keep you up.' },
  ],
}

/**
 * Each quote is paired with the moment it describes. Lower-risk quotes from the
 * customer set (calm / focus / routine), no "Verified" badge. Confirm these are
 * real, consenting customers before paid traffic.
 */
export const reviews = {
  title: 'When people reach for it.',
  items: [
    { when: 'Before a big meeting', text: 'I keep a can in my desk and use one before big meetings instead of reaching for caffeine. It takes the edge off without killing my energy.', author: 'Vivek', tag: 'Entrepreneur' },
    { when: 'Deep in the work', text: 'I work long hours and get irritable deep in problem-solving. These help me stay level. Calm, steady focus without feeling dulled out.', author: 'Anthony', tag: 'Computer scientist' },
    { when: 'When the mind won’t stop', text: 'When my mind is racing I’ll pop one in, and within about 10 minutes I feel more centered. Not sleepy, just clearer.', author: 'Mitch', tag: 'Engineering student' },
    { when: 'After dinner', text: 'I can use these morning or night and not worry about my sleep. One during work, maybe another after dinner. No jitters. Just steady.', author: 'Alex', tag: 'Private equity' },
  ],
  footnote: 'Individual experiences vary.',
}

export const faqs: Question[] = [
  { q: 'Is Aire a nicotine pouch?', a: 'No. Aire comes in the pouch format you know, but it contains no nicotine and no tobacco. It’s a dietary supplement pouch made with L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron.' },
  { q: 'How is it different from energy or focus pouches?', a: 'Energy pouches are built on caffeine, and many have 100 to 200 mg a pouch. Many focus pouches use caffeine or a caffeine metabolite such as paraxanthine. Aire has no caffeine and no stimulants. It’s built for calm, clear focus rather than a lift.†' },
  { q: 'Is Aire a nootropic?', a: 'Aire is a dietary supplement. Its ingredients are common in focus and stress-support formulas, but we don’t promise cognitive enhancement. We built it to help you feel calm and clear.†' },
  { q: 'Will it make me drowsy?', a: 'Aire is designed for calm focus, not sedation, and contains no melatonin. L-Theanine is known for supporting a relaxed but alert state.†' },
  { q: 'Can I use it if I also use nicotine pouches?', a: 'Aire contains no nicotine, so it adds none. Plenty of people keep a can around for the moments they’d like a pouch without nicotine. Aire is not a smoking-cessation or nicotine replacement product.' },
  { q: 'How many can I use a day?', a: 'We suggest 4 to 6 pouches spread through the day, each for up to 60 minutes. If you are pregnant, nursing, taking medication or have a medical condition, check with your doctor first.' },
  { q: 'What’s in a can?', a: '15 Calm Mint pouches. Each pouch is formulated with 185 mg of AireComplex Blend: 75 mg L-Theanine, 70 mg L-Tyrosine, 35 mg Rhodiola Rosea and 5 mg Saffron.' },
  { q: 'Shipping and returns?', a: 'We ship within the US, free on orders over $50 and $8 under that. Unopened cans can come back within 30 days.', more: { label: 'Shipping and returns', href: '/shipping' } },
]

export const offer = {
  title: 'Find your balance.',
  pack: '4 cans, 60 pouches',
  note: 'Calm Mint. $8 shipping in the U.S., free over $50.',
  saleNote: `Calm Mint. ${SALE_PERCENT}% off for Black Friday with code ${SALE_CODE}, applied automatically.`,
  cta: 'Shop Aire',
  ctaAria: `Shop Aire, ${SALE_PERCENT}% off with code ${SALE_CODE}`,
}

/** Category facts behind the numbers. Kept generic: no brand names on the page. */
export const sources = [
  { n: 1, text: 'Nicotine average elimination half-life about 2 hours. Benowitz et al., Clin Pharmacol Ther (PMC3262366).', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3262366/' },
  { n: 2, text: 'Caffeine average half-life about 5 hours (range 1.5 to 9.5 hours). NIH StatPearls, Caffeine.', href: 'https://www.ncbi.nlm.nih.gov/books/NBK519490/' },
  { n: 3, text: 'Energy pouch strengths of 100 and 200 mg caffeine, and focus pouches built on paraxanthine: manufacturer listings, 2026.', href: '' },
]
