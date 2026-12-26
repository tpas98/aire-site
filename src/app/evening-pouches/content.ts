import type { Guide } from '@/components/GuidePage'

/** Same copy rules as src/app/discover/content.ts: no competitor names, no treatment or quit claims. */
export const guide: Guide = {
  path: '/evening-pouches',
  metaTitle: 'Evening Pouches Without Melatonin or Caffeine | Aire',
  description: 'Which pouches suit the evening, which ones have stimulants, and how a calm pouch differs from a sleep pouch.',
  updated: '2026-12-26',
  title: 'Pouches for the evening.',
  answer: 'To wind down without melatonin, look for a calm pouch with L-Theanine and no caffeine, nicotine or paraxanthine. If you want help falling asleep, that’s a sleep product, and a calm pouch isn’t one.',
  disclosure: 'We make Aire, one of the calm pouches below. Updated December 2026.',
  table: {
    title: 'What each kind does after dark.',
    caption: 'Kinds of oral pouches compared for evening use',
    cols: ['Main active', 'In the evening', 'Know first'],
    rows: [
      { name: 'Calm pouches', example: 'Aire', tone: '#7ec2df', aire: true, cells: [{ text: 'L-Theanine, often with herbs or amino acids' }, { text: 'After work, a book, a film†' }, { text: 'Not a sleep aid. Try it early in the evening first' }] },
      { name: 'Sleep pouches', tone: '#22375a', cells: [{ text: 'Melatonin, sometimes with herbs' }, { text: 'Right before bed' }, { text: 'Not for an evening when you still have to drive' }] },
      { name: 'Flavor-only pouches', tone: '#c5ced8', cells: [{ text: 'None. Just flavor' }, { text: 'Any time' }, { text: 'Nothing in it to help you unwind' }] },
      { name: 'Energy pouches', tone: '#3b424d', cells: [{ text: 'Caffeine. Many have 100 to 200 mg' }, { text: 'Best skipped' }, { text: 'About half the caffeine is still in you 5 hours later', src: 1 }] },
      { name: 'Focus pouches', tone: '#5f7086', cells: [{ text: 'Often caffeine or paraxanthine' }, { text: 'Best skipped if it has either' }, { text: 'Can say caffeine-free and still be stimulating', src: 2 }] },
      { name: 'Nicotine pouches', tone: '#97a3b2', cells: [{ text: 'Nicotine' }, { text: 'It’s a stimulant' }, { text: 'Nicotine is addictive' }] },
    ],
    footnote: 'Typical products in each category, from product labels and listings checked in December 2026. Individual products vary, so read the label.',
  },
  blocks: [
    {
      title: 'Calm and sleepy aren’t the same.',
      items: [
        { title: 'Calm', body: 'L-Theanine has been linked with a relaxed but awake state in human studies.† That suits an evening you still want to enjoy.', src: 3 },
        { title: 'Sleepy', body: 'Melatonin is the hormone your body uses to time sleep. It’s for bedtime, not for the sofa at 7 p.m.' },
        { title: 'Still switched on', body: 'Caffeine, paraxanthine and nicotine are all stimulants, whatever the front of the can says.' },
      ],
    },
    {
      title: 'Trying one at night.',
      items: [
        { title: 'Go early the first time', body: 'Rhodiola, one of Aire’s ingredients, can cause trouble sleeping in some people. Start after dinner, not at bedtime.', src: 4 },
        { title: 'Take it out before you lie down', body: 'Never fall asleep with any pouch in your mouth.' },
        { title: 'Look at the whole day', body: 'A late coffee will still be working, even if your pouch has no caffeine.' },
        { title: 'If sleep is the problem', body: 'Trouble sleeping that keeps coming back is worth raising with a doctor. A pouch isn’t the answer to it.' },
      ],
    },
  ],
  aire: {
    title: 'Where Aire fits.',
    body: 'Aire has no caffeine, nicotine, paraxanthine or melatonin. Each pouch has a 185 mg blend of L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron. The can gives the blend total, not an amount for each. We haven’t tested how it affects sleep.',
    facts: [
      ['Made for', 'Calm, clear headspace†'],
      ['Flavor', 'Calm Mint, no sugar'],
      ['In a pack', '4 cans, 60 pouches'],
      ['Price', '$45.99, about 77¢ a pouch, plus $8 shipping'],
      ['Suggested use', '4 to 6 across the day, up to 60 minutes each'],
    ],
    notForTitle: 'Pick something else if',
    notFor: [
      'You want to be put to sleep. Aire isn’t made for that.',
      'Rhodiola keeps you up, or you already sleep lightly. Keep Aire to the daytime.',
      'You’re pregnant, nursing, on medication or managing a condition and haven’t asked your doctor yet.',
    ],
  },
  faqs: [
    { q: 'Is there a pouch to help me unwind without melatonin?', a: 'Yes. Calm pouches are made for that. Aire has L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron, with no melatonin, caffeine or nicotine.†' },
    { q: 'Will a caffeine-free pouch keep me awake?', a: 'It can if it has another stimulant, such as paraxanthine or nicotine. Aire has none, but rhodiola bothers some people’s sleep, so try it earlier in the evening first.', src: 4 },
    { q: 'Is Aire a sleep aid?', a: 'No. It has no melatonin, and it’s made for a calm, clear headspace, not to make you drowsy.†' },
    { q: 'How late can I use one?', a: 'There’s no set cutoff. Start with early evening, see how you sleep, and move it earlier if you notice a difference.' },
  ],
  sources: [
    { n: 1, text: 'Caffeine average half-life about 5 hours. NIH StatPearls, Caffeine.', href: 'https://www.ncbi.nlm.nih.gov/books/NBK519490/' },
    { n: 2, text: 'Paraxanthine as the main metabolite of caffeine, with comparable wake-promoting effects: PMC8849224.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8849224' },
    { n: 3, text: 'L-Theanine and mental state. Nobre et al., 2008 (PMID 18296328).', href: 'https://pubmed.ncbi.nlm.nih.gov/18296328/' },
    { n: 4, text: 'Rhodiola side effects, including insomnia. National Center for Complementary and Integrative Health.', href: 'https://www.nccih.nih.gov/health/rhodiola' },
  ],
}
