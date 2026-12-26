import type { Guide } from '@/components/GuidePage'

/** Same copy rules as src/app/discover/content.ts: no competitor names, no treatment or quit claims. */
export const guide: Guide = {
  path: '/l-theanine-pouches',
  metaTitle: 'L-Theanine Pouches: How to Choose One | Aire',
  description: 'What L-Theanine pouches do, which ones also contain caffeine, how much research used, and what to check before you buy.',
  updated: '2026-12-26',
  title: 'L-Theanine pouches, explained.',
  answer: 'An L-Theanine pouch sits under your lip and carries an amino acid found in tea. Some pair it with caffeine for a smoother lift. Others leave stimulants out and are made for calm. Decide which you want first.',
  disclosure: 'We make Aire, one of the stimulant-free pouches below. Updated December 2026.',
  table: {
    title: 'What it’s paired with matters.',
    caption: 'Kinds of L-Theanine pouches compared by what else they contain',
    cols: ['Paired with', 'Stimulant?', 'Pick it for'],
    rows: [
      { name: 'Calm blends', example: 'Aire', tone: '#7ec2df', aire: true, cells: [{ text: 'Herbs or other amino acids. In Aire, Rhodiola Rosea, L-Tyrosine and Saffron' }, { text: 'No' }, { text: 'Calm, clear focus†' }] },
      { name: 'Energy blends', tone: '#3b424d', cells: [{ text: 'Caffeine' }, { text: 'Yes' }, { text: 'A lift' }] },
      { name: 'Focus blends', tone: '#5f7086', cells: [{ text: 'Often paraxanthine' }, { text: 'Yes, even if it says caffeine-free', src: 1 }, { text: 'A lift without caffeine itself' }] },
      { name: 'Sleep blends', tone: '#22375a', cells: [{ text: 'Melatonin, sometimes with herbs' }, { text: 'No' }, { text: 'Bedtime only' }] },
    ],
    footnote: 'Typical products of each kind, from product labels and listings checked in December 2026. Individual products vary, so read the label.',
  },
  blocks: [
    {
      title: 'What the research says.',
      intro: 'L-Theanine is one of the better-studied calm ingredients. The studies are still small.',
      items: [
        { title: 'Relaxed but awake', body: 'In human studies it has been linked with more alpha brain waves, a pattern seen when people are relaxed but not drowsy.†', src: 2 },
        { title: 'Thinking', body: 'In a trial of 30 healthy adults, verbal fluency and executive function scores improved after four weeks at 200 mg a day.† Two of the authors worked for the supplier.', src: 3 },
        { title: 'How much was used', body: 'A review of 13 trials found daily amounts from 50 to 900 mg. Its authors pointed to 200 to 450 mg a day.', src: 4 },
      ],
      after: 'These studies used L-Theanine on its own, mostly swallowed. None of them tested Aire or any other pouch.',
    },
    {
      title: 'Four things to check.',
      items: [
        { title: 'Caffeine, by any name', body: 'Look for caffeine, paraxanthine, guarana, green coffee and yerba mate.' },
        { title: 'The amount', body: 'Some labels list the L-Theanine in each pouch. Others give one total for a blend. If you want to match a study, you need the first kind.' },
        { title: 'Pouches per day', body: 'Studies count milligrams per day, so the suggested number of pouches matters as much as what’s in one.' },
        { title: 'Medication', body: 'If you take any, including for blood pressure or sleep, ask your doctor or pharmacist before you start.' },
      ],
    },
  ],
  aire: {
    title: 'Where Aire fits.',
    body: 'Aire has L-Theanine with Rhodiola Rosea, L-Tyrosine and Saffron, and no stimulants. The whole blend is 185 mg a pouch. The can gives that total, not an amount for each, so one pouch has less L-Theanine than the 200 mg a day used in the trial above.',
    facts: [
      ['Made for', 'Calm, clear focus†'],
      ['Nicotine and caffeine', 'None'],
      ['In a pack', '4 cans, 60 pouches'],
      ['Price', '$45.99, about 77¢ a pouch, plus $8 shipping'],
      ['Suggested use', '4 to 6 a day, up to 60 minutes each'],
    ],
    notForTitle: 'Pick something else if',
    notFor: [
      'You want L-Theanine on its own, or an exact amount of it. A single-ingredient capsule does that better.',
      'You want it paired with caffeine. Aire has none.',
      'You’re pregnant, nursing, on medication or managing a condition and haven’t asked your doctor yet.',
    ],
  },
  faqs: [
    { q: 'Are there L-Theanine pouches without caffeine?', a: 'Yes. Aire is one, with L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron and no caffeine or nicotine. Many other L-Theanine pouches do include caffeine, so read the label.' },
    { q: 'How much L-Theanine is in Aire?', a: 'It’s part of a 185 mg blend of four ingredients. The can gives the total for the blend, not an amount for each.' },
    { q: 'Does L-Theanine make you sleepy?', a: 'It’s usually described as relaxing without sedation. People vary, so see how you respond before you drive or do anything that needs full attention.†' },
    { q: 'Does it work better in a pouch than in a capsule?', a: 'We don’t know of a good study comparing the two, so we won’t claim it does. The difference we can vouch for is the format: no water, no pill, and something to have under your lip.' },
    { q: 'Why do energy pouches add L-Theanine?', a: 'The two are often combined, and people say the lift feels smoother. It’s still a caffeine pouch, so count it toward your day.', more: { label: 'Compare caffeine-free pouches', href: '/caffeine-free-pouches' } },
  ],
  sources: [
    { n: 1, text: 'Paraxanthine as the main metabolite of caffeine, with comparable wake-promoting effects: PMC8849224.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8849224' },
    { n: 2, text: 'L-Theanine and mental state. Nobre et al., 2008 (PMID 18296328).', href: 'https://pubmed.ncbi.nlm.nih.gov/18296328/' },
    { n: 3, text: 'L-Theanine in healthy adults, a four-week randomized trial. Hidese et al., 2019 (PMID 31623400).', href: 'https://pubmed.ncbi.nlm.nih.gov/31623400/' },
    { n: 4, text: 'L-Theanine supplementation trials, a systematic review. Cotter et al., 2026 (PMID 41176609).', href: 'https://pubmed.ncbi.nlm.nih.gov/41176609/' },
  ],
}
