import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import SaleBanner from '@/components/SaleBanner'
import NotFoundActions from '@/components/NotFoundActions'
import { Footer } from '@/components/CTAFooter'
import StackScene from './discover/sections/StackScene'

export const metadata: Metadata = {
  title: 'Page not found | Aire',
  robots: { index: false, follow: true },
}

/** Site-wide 404 (rendered inside the root layout, so the SaleProvider is available). */
export default function NotFound() {
  return (
    <>
      <SaleBanner />
      <Navbar />
      <main>
        <StackScene priority className="md:!min-h-[78vh]">
          <h1 className="h-section pt-14 md:pt-0">This page took a breath.</h1>
          <p className="body-lg mt-5 max-w-[30em] text-white/85">
            We couldn’t find what you were looking for. Head back home, or go straight to the shop.
          </p>
          <NotFoundActions />
        </StackScene>
      </main>
      <Footer />
    </>
  )
}
