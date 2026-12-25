'use client'
import { useBuyUrl, useSaleActive } from '@/lib/useSale'
import { SALE_PERCENT } from '@/lib/sale'

/** Home link + buy button for the 404 page. The buy URL carries the sale code while the sale runs. */
export default function NotFoundActions() {
  const buyUrl = useBuyUrl()
  const sale = useSaleActive()
  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
      <a href={buyUrl} className="btn bg-white text-navy hover:bg-sky-light">
        {sale ? `Shop Aire · ${SALE_PERCENT}% off` : 'Shop Aire'}
      </a>
      <a href="/" className="link inline-flex min-h-[44px] items-center text-[1.0625rem] font-medium">
        Back to home
      </a>
    </div>
  )
}
