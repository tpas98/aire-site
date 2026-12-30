import type { Guide } from '@/components/GuidePage'

/** Same copy rules as src/app/discover/content.ts: no competitor names, no treatment or quit claims. */
export const guide: Guide = {
  path: '/nicotine-free-pouches',
  metaTitle: 'Nicotine-Free Pouches: 2026 Buyer’s Guide | Aire',
  description: 'The five kinds of nicotine-free pouches, what’s in each, which ones are stimulants, and how to compare labels and prices before you buy.',
  updated: '2026-12-26',
  title: 'Nicotine-free pouches, explained.',
  answer: 'There are five main kinds: calm, focus, energy, sleep and flavor-only. They look alike and do very different things. Decide how you want to feel, then check the label for stimulants.',
  disclosure: 'We make Aire, one of the calm pouches below. Updated December 2026.',
  table: {
    title: 'The five kinds.',
    caption: 'Kinds of nicotine-free oral pouches compared by main active, stimulants and use',
    cols: ['Main active', 'Stimulant?', 'Pick it for'],
    rows: [
      { name: 'Calm pouches', example: 'Aire', tone: '#7ec2df', aire: true, cells: [{ text: 'L-Theanine, often with herbs or amino acids' }, { text: 'Usually none. None in Aire' }, { text: 'Calm, clear focus, day or night†' }] },
      { name: 'Focus pouches', tone: '#5f7086', cells: [{ text: 'Caffeine, paraxanthine or a blend' }, { text: 'Often' }, { text: 'A lift' }] },
      { name: 'Energy pouches', tone: '#3b424d', cells: [{ text: 'Caffeine. Many have 100 to 200 mg' }, { text: 'Yes' }, { text: 'Energy' }] },
      { name: 'Sleep pouches', tone: '#22375a', cells: [{ text: 'Melatonin, sometimes with herbs' }, { text: 'No' }, { text: 'Bedtime only' }] },
      { name: 'Flavor-only pouches', tone: '#c5ced8', cells: [{ text: 'None. Just flavor' }, { text: 'No' }, { text: 'Something to have in' }] },
    ],
    footnote: 'Typical products in each category, from product labels and listings checked in December 2026. Individual products vary, so read the label.',
  },
  blocks: [
    {
      title: 'If you know nicotine pouches.',
      items: [
        { title: 'What’s the same', body: 'The format. It’s a small pouch between your upper lip and gum, with no smoke, vapor or spitting.' },
        { title: 'What’s different', body: 'There’s no nicotine, so don’t expect the nicotine buzz. What you feel, if anything, comes from the other ingredients.' },
        { title: 'What it isn’t', body: 'A nicotine-free pouch isn’t automatically a nicotine replacement product. Aire isn’t one, and it isn’t made to help you stop using nicotine.' },
      ],
    },
    {
      title: 'How to compare two cans.',
      items: [
        { title: 'Read the main active', body: 'If you can’t find one, it’s probably flavor only.' },
        { title: 'Look for hidden stimulants', body: 'Paraxanthine, guarana, green coffee and yerba mate can all be stimulating, even when the front of the can says caffeine-free.', src: 1 },
        { title: 'See how amounts are listed', body: 'Some labels give an amount for every ingredient. Others, ours included, give one total for the blend.' },
        { title: 'Work out the price per pouch', body: 'Cans hold different counts, so divide the price, with shipping, by the number of pouches.' },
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
      'You want energy. An energy pouch does that, and Aire doesn’t.',
      'You want something to put you to sleep. Aire has no melatonin.',
      'You want help stopping nicotine. Talk to your doctor about options that are approved for that.',
      'You’re pregnant, nursing, on medication or managing a condition and haven’t asked your doctor yet.',
    ],
  },
  faqs: [
    { q: 'What’s the best nicotine-free pouch?', a: 'It depends on what you want. Pick an energy pouch for a lift, a sleep pouch for bedtime, a flavor-only pouch for taste, or a calm pouch such as Aire for calm, clear focus without stimulants.†' },
    { q: 'What can I use instead of a nicotine pouch?', a: 'If you like having a pouch in, a nicotine-free pouch uses the same format without the nicotine. Flavor-only and calm pouches usually have no stimulants, while energy pouches and many focus pouches do. Aire is a dietary supplement, not a nicotine replacement product.', more: { label: 'See Zyn alternatives compared', href: '/zyn-alternatives' } },
    { q: 'Are nicotine-free pouches also caffeine-free?', a: 'Not always. Energy pouches are built on caffeine, and many have 100 to 200 mg each. Calm, sleep and flavor-only pouches usually have none.', more: { label: 'Compare caffeine-free pouches', href: '/caffeine-free-pouches' } },
    { q: 'Are nicotine-free pouches safe?', a: 'Nicotine-free doesn’t mean risk-free. It depends on the ingredients and on you. Any pouch can irritate your gums, and some ingredients don’t mix with medication, so read the label and ask your doctor if you’re not sure.' },
    { q: 'How much do nicotine-free pouches cost?', a: 'Prices vary by brand and pack size, so compare the price per pouch. Aire is $45.99 for 60 pouches, about 77¢ each before the $8 shipping. Shipping is free on orders over $50.' },
  ],
  sources: [
    { n: 1, text: 'Paraxanthine as the main metabolite of caffeine, with comparable wake-promoting effects: PMC8849224.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8849224' },
    { n: 2, text: 'Actives and caffeine amounts by category: product labels and listings, checked December 2026.', href: '' },
  ],
}
