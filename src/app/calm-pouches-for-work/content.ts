import type { Guide } from '@/components/GuidePage'

/** Same copy rules as src/app/discover/content.ts: no competitor names, no treatment or quit claims. */
export const guide: Guide = {
  path: '/calm-pouches-for-work',
  metaTitle: 'Calm Pouches for Work: How to Pick One for Focus | Aire',
  description: 'Which pouches suit a workday, what each kind does at your desk, and what research says about L-Theanine, L-Tyrosine and Rhodiola Rosea.',
  updated: '2026-12-26',
  title: 'Calm pouches for the workday.',
  answer: 'To stay calm and still think clearly, look for a pouch with L-Theanine and no caffeine or nicotine. Choose an energy pouch only if you want a lift, and save melatonin for bedtime.',
  disclosure: 'We make Aire, one of the calm pouches below. Updated December 2026.',
  table: {
    title: 'What each kind does at your desk.',
    caption: 'Kinds of oral pouches compared for use during a workday',
    cols: ['Main active', 'Good for', 'Know first'],
    rows: [
      { name: 'Calm pouches', example: 'Aire', tone: '#7ec2df', aire: true, cells: [{ text: 'L-Theanine, often with herbs or amino acids' }, { text: 'Meetings, deep work and late afternoons†' }, { text: 'There’s no lift. It won’t make up for a short night' }] },
      { name: 'Focus pouches', tone: '#5f7086', cells: [{ text: 'Often caffeine or paraxanthine' }, { text: 'A morning push' }, { text: 'Can say caffeine-free and still be stimulating' }] },
      { name: 'Energy pouches', tone: '#3b424d', cells: [{ text: 'Caffeine. Many have 100 to 200 mg' }, { text: 'Early starts' }, { text: 'About half the caffeine is still in you 5 hours later', src: 1 }] },
      { name: 'Nicotine pouches', tone: '#97a3b2', cells: [{ text: 'Nicotine' }, { text: 'Adults who already use nicotine' }, { text: 'Nicotine is addictive, and half is gone in about 2 hours', src: 2 }] },
      { name: 'Sleep pouches', tone: '#22375a', cells: [{ text: 'Melatonin, sometimes with herbs' }, { text: 'Bedtime' }, { text: 'Not for the workday' }] },
    ],
    footnote: 'Typical products in each category, from product labels and listings checked in December 2026. Individual products vary, so read the label.',
  },
  blocks: [
    {
      title: 'What the research says.',
      intro: 'Three ingredients you’ll often see in calm pouches have been studied in people.',
      items: [
        { title: 'L-Theanine', body: 'An amino acid found in tea. In human studies it has been linked with more alpha brain waves, a pattern seen when people are relaxed but awake.†', src: 3 },
        { title: 'L-Tyrosine', body: 'A review found it tends to help mental performance during stress or heavy mental demand, rather than at rest.†', src: 4 },
        { title: 'Rhodiola Rosea', body: 'In a placebo-controlled trial of 56 doctors on night duty, those taking an extract did better on mental tests over the first two weeks.†', src: 5 },
      ],
      after: 'These studies tested single ingredients, usually swallowed, and often at different amounts than a pouch has. None of them tested Aire or any other pouch.',
    },
    {
      title: 'Using one at work.',
      items: [
        { title: 'Start before you need it', body: 'With Aire, most people notice the effect within 5 to 15 minutes,† so pop one in before the meeting, not during it.' },
        { title: 'Leave it alone', body: 'Tuck it between your upper lip and gum. There’s nothing to chew, and you can talk normally.' },
        { title: 'Take it out within an hour', body: 'Keep Aire in for up to 60 minutes, then throw it away.' },
        { title: 'Count your coffee', body: 'If you drink coffee, a caffeine-free pouch keeps your daily total where it is.' },
      ],
    },
  ],
  aire: {
    title: 'Where Aire fits.',
    body: 'Aire is a calm pouch with no nicotine, no caffeine and no other stimulants. Each one has a 185 mg blend of L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron. The can gives the blend total, not an amount for each.',
    facts: [
      ['Made for', 'Calm, clear focus†'],
      ['Flavor', 'Calm Mint'],
      ['In a pack', '4 cans, 60 pouches'],
      ['Price', '$45.99, about 77¢ a pouch, plus $8 shipping'],
      ['Suggested use', '4 to 6 a day'],
    ],
    notForTitle: 'Pick something else if',
    notFor: [
      'You want energy. Aire won’t wake you up.',
      'You want help with anxiety or an attention condition. That’s a conversation for your doctor, and no pouch is a treatment for either.',
      'You’re pregnant, nursing, on medication or managing a condition and haven’t asked your doctor yet.',
    ],
  },
  faqs: [
    { q: 'What’s the best pouch for calm focus at work?', a: 'Look for L-Theanine, no caffeine, no nicotine and no melatonin. Aire is one option: it has L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron, and no stimulants.†' },
    { q: 'Will a calm pouch make me sleepy?', a: 'It depends on the ingredients. Melatonin and some calming herbs are used for sleep. Aire has no melatonin and is made for calm focus, not sedation.†' },
    { q: 'Can I use a calm pouch with coffee?', a: 'Aire has no caffeine, so it adds none to your day. If you take medication or have a medical condition, check with your doctor first.' },
    { q: 'Can people tell I’m using one?', a: 'Usually not. A pouch sits under your upper lip, with no smoke, vapor or spitting.' },
    { q: 'Do calm pouches treat anxiety?', a: 'No. They’re dietary supplements, not treatments. If anxiety is getting in the way of your work or life, talk to a healthcare provider.' },
  ],
  sources: [
    { n: 1, text: 'Caffeine average half-life about 5 hours. NIH StatPearls, Caffeine.', href: 'https://www.ncbi.nlm.nih.gov/books/NBK519490/' },
    { n: 2, text: 'Nicotine average elimination half-life about 2 hours. Benowitz et al. (PMC3262366).', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3262366/' },
    { n: 3, text: 'L-Theanine and mental state. Nobre et al., 2008 (PMID 18296328).', href: 'https://pubmed.ncbi.nlm.nih.gov/18296328/' },
    { n: 4, text: 'L-Tyrosine under stress or cognitive demands, a review. Jongkees et al., 2015 (PMID 26424423).', href: 'https://pubmed.ncbi.nlm.nih.gov/26424423/' },
    { n: 5, text: 'Rhodiola Rosea in physicians on night duty. Darbinyan et al., 2000 (PMID 11081987).', href: 'https://pubmed.ncbi.nlm.nih.gov/11081987/' },
  ],
}
