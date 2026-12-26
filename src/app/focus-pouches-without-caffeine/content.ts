import type { Guide } from '@/components/GuidePage'

/** Same copy rules as src/app/discover/content.ts: no competitor names, no treatment or quit claims. */
export const guide: Guide = {
  path: '/focus-pouches-without-caffeine',
  metaTitle: 'Focus Pouches Without Caffeine: What to Look For | Aire',
  description: 'How to choose a focus or nootropic pouch with no caffeine or nicotine, which ingredients are still stimulants, and what the research can and can’t tell you.',
  updated: '2026-12-26',
  title: 'Focus pouches without caffeine.',
  answer: 'For focus without caffeine, look for L-Tyrosine, L-Theanine or Rhodiola Rosea on the label. Then check for paraxanthine. It’s a stimulant, and a pouch made with it can still say caffeine-free.',
  disclosure: 'We make Aire, one of the stimulant-free pouches below. Updated December 2026.',
  table: {
    title: 'Two very different kinds of focus.',
    caption: 'Focus pouch ingredients compared by whether they are stimulants',
    cols: ['What’s in it', 'Stimulant?', 'Pick it for'],
    rows: [
      { name: 'Calm focus', example: 'Aire', tone: '#7ec2df', aire: true, cells: [{ text: 'L-Theanine and L-Tyrosine, often with an herb such as Rhodiola' }, { text: 'No caffeine, nicotine or paraxanthine' }, { text: 'Long reading, studying and deep work†' }] },
      { name: 'Paraxanthine focus', tone: '#5f7086', cells: [{ text: 'Paraxanthine, which your body also makes from caffeine' }, { text: 'Yes', src: 1 }, { text: 'A lift, earlier in the day' }] },
      { name: 'Caffeine focus', tone: '#3b424d', cells: [{ text: 'Caffeine, often with L-Theanine or B vitamins' }, { text: 'Yes' }, { text: 'Waking up' }] },
      { name: 'Nicotine', tone: '#97a3b2', cells: [{ text: 'Nicotine' }, { text: 'Yes, and it’s addictive' }, { text: 'Adults who already use nicotine' }] },
    ],
    footnote: 'Typical products of each kind, from product labels and listings checked in December 2026. Individual products vary, so read the label.',
  },
  blocks: [
    {
      title: 'What the research says.',
      intro: 'Three non-stimulant ingredients in Aire have been studied for mental performance in people.',
      items: [
        { title: 'L-Tyrosine', body: 'A review found it tends to help mental performance during short-term stress or heavy mental demand, rather than at rest.†', src: 2 },
        { title: 'L-Theanine', body: 'In a trial of 30 healthy adults, verbal fluency and executive function scores improved after four weeks at 200 mg a day.† Two of the authors worked for the company that supplied it.', src: 3 },
        { title: 'Rhodiola Rosea', body: 'In a placebo-controlled trial, 56 doctors on night duty did better on mental tests over the first two weeks.†', src: 4 },
      ],
      after: 'These studies tested single ingredients, usually swallowed, and often at larger amounts than a pouch has. None of them tested Aire or any other pouch. The NIH also says there isn’t yet enough reliable evidence on what Rhodiola helps with (source 5).',
    },
    {
      title: 'Reading a “nootropic” label.',
      items: [
        { title: 'Nootropic isn’t a standard', body: 'It’s a marketing word for ingredients meant to support thinking. It doesn’t tell you what’s inside or whether it’s a stimulant.' },
        { title: 'Check for a hidden lift', body: 'Paraxanthine, guarana, green coffee and yerba mate can all be stimulating.' },
        { title: 'See how amounts are listed', body: 'An amount for every ingredient lets you compare with research. A blend total, which is what our can gives, doesn’t.' },
        { title: 'Try it on an ordinary day', body: 'Don’t make an exam or a big deadline your first time with any new supplement.' },
      ],
    },
  ],
  aire: {
    title: 'Where Aire fits.',
    body: 'Aire is made for calm, clear focus.† It has no caffeine, nicotine or paraxanthine. Each pouch has a 185 mg blend of L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron. The can gives the blend total, not an amount for each.',
    facts: [
      ['Made for', 'Calm, clear focus†'],
      ['Felt within', '5 to 15 minutes for most people†'],
      ['In a pack', '4 cans, 60 pouches'],
      ['Price', '$45.99, about 77¢ a pouch, plus $8 shipping'],
      ['Suggested use', '4 to 6 a day, up to 60 minutes each'],
    ],
    notForTitle: 'Pick something else if',
    notFor: [
      'You want to feel a lift. Aire won’t wake you up or replace sleep.',
      'You want the exact amount of every ingredient. Our can gives only the total.',
      'You want help with an attention condition. That’s a conversation for your doctor, and no pouch is a treatment for one.',
      'You’re pregnant, nursing, on medication or managing a condition and haven’t asked your doctor yet.',
    ],
  },
  faqs: [
    { q: 'Are there focus pouches without caffeine or nicotine?', a: 'Yes. Aire is one: it has L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron, and no caffeine, nicotine or paraxanthine. Other brands make them too, so check each label for stimulants.' },
    { q: 'What’s a good pouch for studying?', a: 'If caffeine makes you jittery or you study late, look for one with no stimulants. If you need waking up, a caffeine pouch does that job and a calm one won’t.' },
    { q: 'Is paraxanthine a stimulant?', a: 'Yes. It’s the main thing your body turns caffeine into, and research describes similar wake-promoting effects. It isn’t caffeine, which is why a pouch made with it can say caffeine-free.', more: { label: 'Compare caffeine-free pouches', href: '/caffeine-free-pouches' } },
    { q: 'Will I feel a pouch with no stimulants?', a: 'Don’t expect a buzz. With Aire, expect a light mint tingle and support for a calm, clear headspace.†' },
    { q: 'Do nootropic pouches work?', a: 'Some of the ingredients have small human studies behind them, usually swallowed and often at larger amounts. We don’t know of a published trial of a finished calm pouch, including ours.' },
  ],
  sources: [
    { n: 1, text: 'Paraxanthine as the main metabolite of caffeine, with comparable wake-promoting effects: PMC8849224.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8849224' },
    { n: 2, text: 'L-Tyrosine under stress or cognitive demands, a review. Jongkees et al., 2015 (PMID 26424423).', href: 'https://pubmed.ncbi.nlm.nih.gov/26424423/' },
    { n: 3, text: 'L-Theanine in healthy adults, a four-week randomized trial. Hidese et al., 2019 (PMID 31623400).', href: 'https://pubmed.ncbi.nlm.nih.gov/31623400/' },
    { n: 4, text: 'Rhodiola Rosea in physicians on night duty. Darbinyan et al., 2000 (PMID 11081987).', href: 'https://pubmed.ncbi.nlm.nih.gov/11081987/' },
    { n: 5, text: 'Rhodiola: usefulness and safety. National Center for Complementary and Integrative Health.', href: 'https://www.nccih.nih.gov/health/rhodiola' },
  ],
}
