/**
 * Product feed for Google Merchant Center (fetched daily by Google).
 * Price and stock come from the live Shopify product, so the feed cannot drift
 * from what the product page charges. If Shopify is unreachable this answers 503
 * and Google keeps its last good copy. Not prerendered, so a Shopify outage can
 * never fail a site build.
 */
import { PRODUCT_URL } from '@/lib/checkout'

export const dynamic = 'force-dynamic'

const unavailable = () => new Response('Product data unavailable', { status: 503 })

const CDN = 'https://cdn.shopify.com/s/files/1/0804/1676/8248/files'

const DESCRIPTION =
  'Aire Calm Mint pouches are nicotine-free, caffeine-free and sugar-free. Each pouch contains a 185 mg blend of L-Theanine, Rhodiola Rosea, L-Tyrosine and Saffron. ' +
  'Place one between your lip and gum for up to 60 minutes, then discard. No chewing. ' +
  'The 4-pack has 4 cans of 15 pouches, 60 pouches in total, in one flavor: Calm Mint. ' +
  'Aire is a dietary supplement. It is not a nicotine replacement therapy or a cessation product. For adults 18 and over.'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function GET() {
  const product = await fetch(`${PRODUCT_URL}.js`, { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .catch(() => null)
  // Shopify's product .js endpoint gives the price in cents.
  const variant = product?.variants?.[0]
  if (typeof variant?.price !== 'number') return unavailable()

  const fields: [string, string][] = [
    ['id', 'AIRE-CALMMINT-4PK'],
    ['title', 'Aire Calm Mint Pouches, Nicotine-Free and Caffeine-Free, 4-Pack (60 Pouches)'],
    ['description', DESCRIPTION],
    ['link', PRODUCT_URL],
    ['image_link', `${CDN}/aire-calm-mint-can-2026.jpg`],
    ['availability', variant.available ? 'in_stock' : 'out_of_stock'],
    ['price', `${(variant.price / 100).toFixed(2)} USD`],
    ['brand', 'Aire'],
    ['mpn', 'AIRE-CM-4PK'],
    ['condition', 'new'],
    ['google_product_category', 'Health & Beauty > Health Care > Fitness & Nutrition > Vitamins & Supplements'],
    ['product_type', 'Wellness Pouches'],
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Aire</title>
    <link>https://airepouches.com</link>
    <description>Aire products</description>
    <item>
${fields.map(([k, v]) => `      <g:${k}>${esc(v)}</g:${k}>`).join('\n')}
      <g:shipping>
        <g:country>US</g:country>
        <g:service>Standard</g:service>
        <g:price>${variant.price >= 5000 ? '0.00' : '8.00'} USD</g:price>
      </g:shipping>
    </item>
  </channel>
</rss>
`
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600',
    },
  })
}
