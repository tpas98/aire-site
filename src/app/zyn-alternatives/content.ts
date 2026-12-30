import type { Guide } from '@/components/GuidePage'

/**
 * The one page that names another brand: "Zyn" is the word people search with.
 * Name no other brand here. Same copy rules as src/app/discover/content.ts otherwise:
 * no quit, craving or withdrawal claims for Aire, and no per-ingredient amounts.
 */
export const guide: Guide = {
  path: '/zyn-alternatives',
  metaTitle: 'Zyn Alternatives Compared: 2026 Guide | Aire',
  description: 'What to use instead of Zyn: nicotine-free pouches, other nicotine pouches, nicotine gum and lozenges, or plain gum. What’s in each, and who each one suits.',
  updated: '2026-12-30',
  title: 'Zyn alternatives, compared.',
  answer: 'The best Zyn alternative depends on what you want to change. To keep the pouch without the nicotine, choose a calm or flavor-only pouch. For a lift, choose an energy pouch. To stop using nicotine, start with a doctor or a free quitline, not another pouch.',
  disclosure: 'We make Aire, one of the calm pouches below. We have no connection to Zyn. Updated December 2026.',
  table: {
    title: 'Six things to use instead.',
    firstCol: 'Option',
    caption: 'Alternatives to Zyn compared by nicotine, other stimulants and who each one suits',
    cols: ['Nicotine', 'Other stimulants', 'Pick it if'],
    rows: [
      { name: 'Calm pouches', example: 'Aire', tone: '#7ec2df', aire: true, cells: [{ text: 'None' }, { text: 'Usually none. None in Aire' }, { text: 'You like having a pouch in and want calm, clear focus†' }] },
      { name: 'Flavor-only pouches', tone: '#c5ced8', cells: [{ text: 'None' }, { text: 'None' }, { text: 'You only want the pouch and the taste' }] },
      { name: 'Energy pouches', tone: '#3b424d', cells: [{ text: 'None' }, { text: 'Caffeine. Many have 100 to 200 mg' }, { text: 'You want a lift' }] },
      { name: 'Gum or mints', tone: '#22375a', cells: [{ text: 'None' }, { text: 'Usually none' }, { text: 'You want something cheap that every store has' }] },
      { name: 'Other nicotine pouches', tone: '#97a3b2', cells: [{ text: 'Yes. Strengths vary' }, { text: 'Rarely any' }, { text: 'You’re 21 or older, already use nicotine and plan to keep using it' }] },
      { name: 'Nicotine gum, lozenges or patches', tone: '#5f7086', cells: [{ text: 'Yes, in measured doses' }, { text: 'None' }, { text: 'You want to stop. They’re FDA-approved for quitting smoking, so ask a doctor about using them to stop pouches', src: 1 }] },
    ],
    footnote: 'Typical products in each category, from product labels and listings checked in December 2026. Individual products vary, so read the label. Zyn is a trademark of its owner, which isn’t connected to Aire and hasn’t endorsed this page.',
  },
  blocks: [
    {
      title: 'Start with what you want to change.',
      items: [
        { title: 'Keep the pouch, lose the nicotine', body: 'A calm or flavor-only pouch sits in the same place, with no smoke, vapor or spitting. Don’t expect it to feel like nicotine.' },
        { title: 'Keep the lift', body: 'An energy pouch has caffeine instead of nicotine. Check the amount per pouch, and count your coffee too.' },
        { title: 'Stay with nicotine', body: 'Another nicotine pouch is the closest match, because it has the same active ingredient. Compare the milligrams per pouch before you switch.' },
        { title: 'Stop using nicotine', body: 'That’s a job for a doctor or trained coach. In the US, 1-800-QUIT-NOW is a free place to start.', src: 2 },
      ],
    },
    {
      title: 'What to know about Zyn.',
      items: [
        { title: 'It contains nicotine', body: 'The 20 Zyn products the FDA first authorized come in 3 mg and 6 mg. A newer line has 9 mg and 11 mg.', src: 3 },
        { title: 'Nicotine is addictive', body: 'Nicotine pouches sold in the US must carry a warning that says so.', src: 5 },
        { title: 'Authorized isn’t approved', body: 'The FDA lets certain Zyn products be sold to adults 21 and older. It says that doesn’t make them safe or “FDA approved”.', src: 6 },
      ],
    },
  ],
  aire: {
    title: 'Where Aire fits.',
    body: 'Aire is a calm pouch with no nicotine, no caffeine and no other stimulants. Each one has a 185 mg blend of L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron.',
    facts: [
      ['Made for', 'Calm, clear focus†'],
      ['Flavor', 'Calm Mint'],
      ['In a pack', '4 cans, 60 pouches'],
      ['Price', '$45.99, about 77¢ a pouch, plus $8 shipping'],
      ['Returns', 'Unopened cans, within 30 days'],
    ],
    notForTitle: 'Pick something else if',
    notFor: [
      'You want the feeling nicotine gives you. Aire has none, and it won’t feel the same.',
      'You want help stopping nicotine. Aire is a dietary supplement. It isn’t a nicotine replacement and isn’t made for quitting.',
      'You want energy. An energy pouch does that, and Aire doesn’t.',
      'You want to buy one can at a store today. Aire is sold online in packs of 4 cans.',
      'You’re pregnant, nursing, on medication or managing a condition and haven’t asked your doctor yet.',
    ],
  },
  faqs: [
    { q: 'What’s the best Zyn alternative?', a: 'It depends on what you want. For a pouch without nicotine, pick a calm pouch such as Aire or a flavor-only pouch. For a lift, pick an energy pouch. If you’re staying with nicotine, another nicotine pouch is the closest match. If you want to stop, talk to a doctor first.' },
    { q: 'What can I use instead of Zyn without nicotine?', a: 'Calm, flavor-only, energy and sleep pouches all use the same format without nicotine. Plain gum and mints work too, if the pouch itself doesn’t matter to you.', more: { label: 'Compare nicotine-free pouches', href: '/nicotine-free-pouches' } },
    { q: 'Is there something like Zyn, but relaxing?', a: 'Calm pouches are the closest. They sit under your lip the same way, and most are built on L-Theanine instead of nicotine. Aire adds Rhodiola Rosea, L-Tyrosine and Saffron, for a calm, clear headspace.†' },
    { q: 'Can Aire help me quit Zyn?', a: 'Aire isn’t made for that, and we don’t claim it. It’s a dietary supplement, not a nicotine replacement. For help stopping, talk to your doctor or call 1-800-QUIT-NOW.', src: 2 },
    { q: 'Are nicotine-free pouches safer than Zyn?', a: 'They don’t have nicotine, which is addictive. That doesn’t make them risk-free. It depends on the ingredients and on you, so read the label and ask your doctor if you take medication or have a condition.' },
  ],
  sources: [
    { n: 1, text: 'Nicotine gum, lozenges and patches for quitting smoking: US Food and Drug Administration.', href: 'https://www.fda.gov/consumers/consumer-updates/want-quit-smoking-fda-approved-and-fda-cleared-cessation-products-can-help' },
    { n: 2, text: 'Nicotine pouches and 1-800-QUIT-NOW: US Centers for Disease Control and Prevention.', href: 'https://www.cdc.gov/tobacco/nicotine-pouches/addressing-use-of-nicotine-pouches.html' },
    { n: 3, text: 'Zyn in 3 mg and 6 mg: US Food and Drug Administration, June 2026.', href: 'https://www.fda.gov/tobacco-products/ctp-newsroom/fda-authorizes-20-zyn-nicotine-pouches-be-marketed-specific-modified-risk-claim' },
    { n: 4, text: 'Newer Zyn line in 9 mg and 11 mg: US Food and Drug Administration, August 2026.', href: 'https://www.fda.gov/tobacco-products/ctp-newsroom/fda-authorizes-11-new-nicotine-pouches' },
    { n: 5, text: 'Required nicotine warning statement: 21 CFR 1143.3.', href: 'https://www.law.cornell.edu/cfr/text/21/1143.3' },
    { n: 6, text: 'What authorization does and doesn’t mean: US Food and Drug Administration, January 2025.', href: 'https://www.fda.gov/news-events/press-announcements/fda-authorizes-marketing-20-zyn-nicotine-pouch-products-after-extensive-scientific-review' },
    { n: 7, text: 'Actives and caffeine amounts by category: product labels and listings, checked December 2026.', href: '' },
  ],
}
