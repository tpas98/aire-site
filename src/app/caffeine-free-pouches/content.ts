/**
 * Copy for /caffeine-free-pouches, the category comparison page.
 *
 * Written to answer buyer questions directly so search and AI assistants can cite it.
 * Same compliance rules as src/app/discover/content.ts: pouch categories only (no
 * competitor brand names), no quit / craving / withdrawal language, benefit lines carry
 * the dagger, no per-active milligrams, no "first" or "only".
 */

export const UPDATED = '2026-12-23'
export const UPDATED_LABEL = 'December 2026'

export const intro = {
  eyebrow: 'Pouch guide',
  title: 'Caffeine-free pouches, compared.',
  answer:
    'Pouches without caffeine come in five main kinds: calm, focus, sleep, flavor-only and nicotine. They do very different jobs, and some still contain a stimulant. Check the main active before you check the flavor.',
  disclosure: `We make Aire, one of the calm pouches below. Updated ${UPDATED_LABEL}.`,
}

export type Row = {
  name: string
  example?: string
  tone: string
  active: string
  caffeine: string
  nicotine: string
  bestFor: string
  aire?: boolean
}

export const table = {
  eyebrow: 'Side by side',
  title: 'What’s actually in each kind.',
  cols: { active: 'Main active', caffeine: 'Caffeine', nicotine: 'Nicotine', bestFor: 'Pick it for' },
  rows: [
    { name: 'Calm pouches', example: 'Aire', tone: '#7ec2df', active: 'L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron', caffeine: 'None', nicotine: 'None', bestFor: 'Calm, clear focus, day or night†', aire: true },
    { name: 'Focus pouches', tone: '#f5d78e', active: 'Often paraxanthine, a stimulant the body makes from caffeine', caffeine: 'Varies. Some have none', nicotine: 'None', bestFor: 'A lift' },
    { name: 'Sleep pouches', tone: '#5f74a6', active: 'Melatonin, sometimes with herbs', caffeine: 'None', nicotine: 'None', bestFor: 'Bedtime only' },
    { name: 'Flavor-only pouches', tone: '#84afb5', active: 'None. Just flavor', caffeine: 'None', nicotine: 'None', bestFor: 'Something minty to have in' },
    { name: 'Nicotine pouches', tone: '#8794a6', active: 'Nicotine', caffeine: 'Rarely any', nicotine: 'Yes', bestFor: 'Adults who already use nicotine' },
    { name: 'Energy pouches', tone: '#e8907e', active: 'Caffeine', caffeine: 'About 25 to 200 mg', nicotine: 'None', bestFor: 'Energy. Not caffeine-free' },
  ] as Row[],
  footnote:
    'Typical products in each category, from product labels and listings checked in December 2026. Individual products vary, so read the label on the one you’re buying.',
}

export const catchSection = {
  eyebrow: 'The catch',
  title: 'Caffeine-free doesn’t always mean stimulant-free.',
  body: [
    'Some focus pouches say “caffeine-free” on the can and use paraxanthine instead. Paraxanthine is the main thing your body turns caffeine into.',
    'In research it promotes wakefulness much like caffeine does. That may be exactly what you want at 9 a.m. It’s worth knowing about at 9 p.m.',
  ],
  src: 1,
}

export const checks = {
  eyebrow: 'Before you buy',
  title: 'Four things to check on the label.',
  items: [
    { title: 'The main active', body: 'It tells you what the pouch is for. If you can’t find one, it’s probably flavor only.' },
    { title: 'Caffeine by another name', body: 'Look for paraxanthine, guarana, green coffee, yerba mate and coffee extract, not just the word “caffeine”.' },
    { title: 'Nicotine', body: 'Nicotine pouches sold in the US must carry a warning that nicotine is an addictive chemical.', src: 2 },
    { title: 'How many a day', body: 'Suggested use varies a lot. Follow the label, and count everything else you take that day.' },
  ],
}

export const aire = {
  eyebrow: 'Where Aire fits',
  title: 'Made for calm, not a lift.',
  body: 'Each Aire pouch has a 185 mg blend of four ingredients. We don’t list an amount for each one, because the can gives only the total. There’s no nicotine, no caffeine, no sugar and no melatonin.',
  facts: [
    ['Flavor', 'Calm Mint'],
    ['In a can', '15 pouches'],
    ['In a pack', '4 cans, 60 pouches'],
    ['Price', '$45.99, about 77¢ a pouch'],
    ['Suggested use', '4 to 6 a day, up to 60 minutes each'],
    ['Ships to', 'United States'],
  ],
  notForTitle: 'Aire isn’t the right pick if',
  notFor: [
    'You want an energy boost. A caffeine pouch does that, and Aire doesn’t.',
    'You want something to put you to sleep. Aire has no melatonin.',
    'You’re looking for nicotine replacement. Aire is a dietary supplement, not a cessation product.',
    'You’re pregnant, nursing, on medication or managing a condition and haven’t asked your doctor yet.',
  ],
}

export const faqs: { q: string; a: string; src?: number }[] = [
  { q: 'Are there pouches with no nicotine and no caffeine?', a: 'Yes. Calm, sleep and flavor-only pouches usually have neither. Aire is a calm pouch with no nicotine and no caffeine, made with L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron.' },
  { q: 'How much caffeine is in an energy pouch?', a: 'Most have somewhere between about 25 and 200 mg each, depending on the product. The FDA cites 400 mg a day as an amount not generally associated with negative effects for most adults, so two of the strongest pouches can get you there.', src: 3 },
  { q: 'Is paraxanthine the same as caffeine?', a: 'No, but they’re closely related. Your body turns most of the caffeine you take in into paraxanthine, and studies describe similar wake-promoting effects. A pouch made with it can be labeled caffeine-free and still be stimulating.' },
  { q: 'Can I use a caffeine-free pouch at night?', a: 'It depends on what’s in it. Nicotine and paraxanthine are both stimulants, so a caffeine-free label alone doesn’t tell you. Aire has neither, and it has no melatonin, so it isn’t a sleep aid either.' },
  { q: 'What do caffeine-free pouches feel like?', a: 'That depends on the active. With Aire, expect a light mint tingle and no buzz. It’s made to support a calm, clear headspace.†' },
  { q: 'Do you swallow or chew them?', a: 'Neither, with Aire. Tuck one between your upper lip and gum, leave it for up to 60 minutes, then throw it away. For other pouches, follow the label.' },
]

export const sources = [
  { n: 1, text: 'Paraxanthine as the main metabolite of caffeine, with comparable wake-promoting effects: PMC8849224.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8849224' },
  { n: 2, text: 'Required nicotine warning statement: 21 CFR 1143.3.', href: 'https://www.law.cornell.edu/cfr/text/21/1143.3' },
  { n: 3, text: 'Caffeine guidance of 400 mg a day for most adults: US Food and Drug Administration.', href: 'https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much' },
  { n: 4, text: 'Actives and caffeine amounts by category: product labels and listings, checked December 2026.', href: '' },
]
