'use client'
import Image from 'next/image'
import FadeUp from './FadeUp'
import { motion } from 'framer-motion'

import { useBuyUrl, useSaleActive } from '@/lib/useSale'
import { SALE_PERCENT } from '@/lib/sale'
import { CONTACT_URL } from '@/lib/checkout'
import { DISCLAIMER } from '@/app/discover/content'

const grain = "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"

const trust = [
  { icon: '✦', label: 'Free Shipping Over $50' },
  { icon: '✦', label: '4 Active Ingredients' },
  { icon: '✦', label: 'Zero Nicotine. Zero Caffeine.' },
]

const footerLinks = (buyUrl: string) => ({
  Explore: [
    { label: 'Shop Aire', href: buyUrl },
    { label: 'Ingredients', href: '/ingredients' },
    { label: 'Science', href: '/science' },
    { label: 'Compare pouches', href: '/caffeine-free-pouches' },
    { label: 'Nicotine-free guide', href: '/nicotine-free-pouches' },
    { label: 'Pouches for work', href: '/calm-pouches-for-work' },
    { label: 'Focus pouches', href: '/focus-pouches-without-caffeine' },
    { label: 'L-Theanine pouches', href: '/l-theanine-pouches' },
    { label: 'Evening pouches', href: '/evening-pouches' },
    { label: 'About', href: '/about' },
  ],
  Support: [
    { label: 'FAQ', href: '/faq' },
    { label: 'Shipping & returns', href: '/shipping' },
    { label: 'Contact', href: CONTACT_URL },
  ],
  Legal: [
    { label: 'Privacy policy', href: '/privacy' },
    { label: 'Terms of service', href: '/terms' },
  ],
})

export function CTA() {
  const buyUrl = useBuyUrl()
  const sale = useSaleActive()
  return (
    <section id="shop" className="bg-navy py-24 px-6 md:px-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none z-0"
        style={{ backgroundImage: grain, backgroundRepeat: 'repeat', backgroundSize: '128px' }} />
      <div className="relative z-10 max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <FadeUp>
          <div className="flex items-center gap-3 mb-6">
            <span className="block w-5 h-px bg-sky-deep" />
            <span className="text-[0.67rem] font-semibold tracking-[0.2em] uppercase text-sky-deep">Ready to Feel the Difference</span>
          </div>
          <h2 className="font-serif text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.1] text-white tracking-[-0.02em] mb-5">
            Your <em className="italic text-sky-deep">balance</em> is<br />one pouch away.
          </h2>
          <p className="text-[0.96rem] text-white/55 font-light leading-[1.84] max-w-[400px] mb-8">
            Join the Aire community. L-theanine, Rhodiola Rosea, L-tyrosine, and Saffron, delivered to your door.
          </p>
          <div className="flex flex-col gap-3 mb-8">
            {trust.map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-3 text-[0.83rem] text-white/60">
                <span className="w-5 text-center text-sky-deep flex-shrink-0">{icon}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a href={buyUrl} className="btn-primary inline-block bg-white text-navy px-8 py-4 rounded-full text-[0.8rem] font-semibold tracking-[0.08em] uppercase text-center">
              {sale ? `Order Now · ${SALE_PERCENT}% off` : 'Order Now - $45.99 / 4-Pack'}
            </a>
            <a href="#ingredients" className="inline-block text-white border border-white/30 px-8 py-4 rounded-full text-[0.8rem] font-medium tracking-[0.08em] uppercase hover:border-white/60 transition-all duration-200 text-center">
              Learn the Science
            </a>
          </div>
          <p className="text-[0.65rem] text-white/60 leading-relaxed max-w-[420px]">
            † These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </FadeUp>
        <FadeUp delay={0.2} className="flex justify-center items-center">
          <motion.div
            className="relative"
            animate={{ y: [0, -18, 0], rotate: [0, 1.2, -1.2, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-10%] bg-[radial-gradient(circle_at_52%_44%,rgba(255,255,255,0.12)_0%,rgba(126,194,223,0.12)_22%,rgba(126,194,223,0.04)_34%,rgba(126,194,223,0)_62%)] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[14%] bottom-[4%] h-[18%] rounded-full bg-[radial-gradient(circle,rgba(5,12,22,0.30)_0%,rgba(5,12,22,0.14)_44%,rgba(5,12,22,0)_76%)] blur-2xl"
            />
            <Image src="/images/open-can-updated-cutout-2026-site-safe.png" alt="Open Aire Calm Mint can with its lid beside it, showing white pouches inside" width={1212} height={776}
              className="relative z-10 w-full max-w-[240px] md:max-w-[440px] object-contain [filter:drop-shadow(0_20px_26px_rgba(5,12,22,0.18))_drop-shadow(0_40px_80px_rgba(5,12,22,0.16))]" />
          </motion.div>
        </FadeUp>
      </div>
    </section>
  )
}

export function Footer() {
  const buyUrl = useBuyUrl()
  return (
    <footer className="bg-ink border-t border-white/10 edge pt-12 md:pt-16 pb-10">
      <div className="grid grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-8 md:gap-12 mb-12">
        <div className="col-span-2 md:col-span-1">
          <Image src="/images/logo-240.webp" alt="Aire" width={100} height={36} className="h-8 w-auto mb-4"
            style={{ filter: 'brightness(0) invert(1)' }} />
          <p className="max-w-[26em] text-[1rem] text-white/80 leading-[1.6] mb-5">A calm mint pouch. No nicotine. No caffeine. Pure balance.</p>
          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/airepouches"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aire on Instagram"
              className="w-11 h-11 rounded-full border border-white/35 flex items-center justify-center text-white/85 hover:border-sky-deep hover:text-sky-deep transition-all duration-200"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
        {Object.entries(footerLinks(buyUrl)).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="text-[1rem] font-semibold text-white mb-1.5">{heading}</h3>
            <ul>
              {links.map(({ label, href }) => (
                <li key={label}><a href={href} className="inline-block py-2 text-[1rem] md:py-1.5 text-white/80 hover:text-sky-deep transition-colors duration-200">{label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between gap-4">
        <span className="whitespace-nowrap text-[0.95rem] text-white/75">© Aire. All rights reserved.</span>
        <span className="text-[0.95rem] text-white/75 max-w-[44em] leading-relaxed">{DISCLAIMER}</span>
      </div>
    </footer>
  )
}
