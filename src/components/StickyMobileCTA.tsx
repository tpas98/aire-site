'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import { useBuyUrl, useSaleActive } from '@/lib/useSale'

/** `saleOffer` is the copy used instead of the defaults while the sale is live. */
export default function StickyMobileCTA({
  label = '4 cans, 60 pouches',
  price = '$45.99',
  cta = 'Shop Aire',
  saleOffer,
}: {
  label?: string
  price?: string
  cta?: string
  saleOffer?: { label: string; price: string; cta: string }
} = {}) {
  const sale = useSaleActive()
  const buyUrl = useBuyUrl()
  if (sale && saleOffer) ({ label, price, cta } = saleOffer)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero (~600px)
      setVisible(window.scrollY > 600)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
    {/* Room at the end of the page so the fixed bar never covers the footer's
        last lines (the FDA disclaimer). Same ink as the footer. */}
    <div aria-hidden="true" className="bg-ink md:hidden" style={{ height: 'calc(72px + env(safe-area-inset-bottom))' }} />
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ transform: 'translateY(100px)', opacity: 0 }}
          animate={{ transform: 'translateY(0px)', opacity: 1 }}
          exit={{ transform: 'translateY(100px)', opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[80] md:hidden"
        >
          <div className="bg-navy border-t border-white/10 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-[0.875rem] text-white/80">{label}</span>
              <span className="text-[1rem] text-white font-semibold">{price}</span>
            </div>
            <a
              href={buyUrl}
              className="bg-white text-navy px-6 py-3 rounded-full text-[1rem] font-semibold whitespace-nowrap"
            >
              {cta}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  )
}
