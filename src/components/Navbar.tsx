'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

import { useBuyUrl, useSaleActive } from '@/lib/useSale'

import { CONTACT_URL } from '@/lib/checkout'

const MENU_LINKS: [string, string][] = [
  ['Ingredients', '/ingredients'],
  ['Science', '/science'],
  ['Compare pouches', '/caffeine-free-pouches'],
  ['FAQ', '/faq'],
  ['About', '/about'],
  ['Contact', CONTACT_URL],
]

/**
 * Sits under the fixed SaleBanner (36px) while the sale is live.
 * Every page opens on dark water, so the bar starts clear with white type and
 * turns to ink once you scroll. `solid` keeps it ink from the start.
 */
export default function Navbar({ solid: always = false }: { solid?: boolean }) {
  const sale = useSaleActive()
  const buyUrl = useBuyUrl()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(always)

  useEffect(() => {
    if (always) return
    const on = () => setSolid(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [always])

  const openMenu = () => {
    dialogRef.current?.showModal()
    setOpen(true)
  }
  const closeMenu = () => dialogRef.current?.close()

  // The native <dialog> traps focus (the page behind is inert) and closes on
  // Escape. The close event keeps state in sync and returns focus to the button.
  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    const onClose = () => {
      setOpen(false)
      buttonRef.current?.focus()
    }
    d.addEventListener('close', onClose)
    return () => d.removeEventListener('close', onClose)
  }, [])

  // Body scroll lock while open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  // If the viewport grows past the mobile breakpoint, drop the sheet.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const h = () => mq.matches && dialogRef.current?.open && dialogRef.current.close()
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [])

  return (
    <nav
      className={`nav-in fixed ${sale ? 'top-9' : 'top-0'} left-0 right-0 z-50 edge max-md:!px-4 flex items-center justify-between h-[64px] md:h-[72px] border-b transition-[background-color,border-color] duration-300 border-white/10 ${solid ? 'bg-ink' : 'bg-transparent'}`}
    >
      <a href="/" className="flex h-11 items-center">
        <Image src="/images/logo-240.webp" alt="Aire" width={120} height={40} className="h-7 w-auto brightness-0 invert md:h-8" />
      </a>
      <ul className="hidden md:flex items-center gap-10 list-none">
        {[['Why Aire', '/#why'], ['Ingredients', '/#ingredients'], ['Compare', '/caffeine-free-pouches'], ['FAQ', '/#faq']].map(([item, href]) => (
          <li key={item}>
            <a href={href} className="text-[1rem] font-medium text-white/90 transition-colors duration-200 hover:text-white">{item}</a>
          </li>
        ))}
        <li>
          <a href={buyUrl} className={`rounded-full px-6 py-2.5 text-[1rem] font-semibold transition-colors duration-200 ${solid ? 'bg-white text-navy hover:bg-sky-light' : 'bg-white/10 text-white ring-1 ring-white/35 hover:bg-white hover:text-navy'}`}>Shop Aire</a>
        </li>
      </ul>

      <div className="md:hidden flex items-center gap-1">
        <a href={buyUrl} className={`rounded-full px-5 py-2.5 text-[0.95rem] font-semibold transition-colors duration-300 ${solid ? 'bg-white text-navy' : 'bg-white/10 text-white ring-1 ring-white/35'}`}>
          Shop Aire
        </a>
        <button
          ref={buttonRef}
          type="button"
          onClick={openMenu}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 items-center justify-center rounded-full text-white"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeMenu()
        }}
        className="m-0 ml-auto h-full max-h-none w-[min(86vw,340px)] bg-navy p-0 text-white shadow-[-20px_0_60px_rgba(4,9,18,0.6)] backdrop:bg-ink/70"
      >
        <div className="flex h-full flex-col px-6 pb-8 pt-4">
          <div className="flex items-center justify-between">
            <span className="font-serif text-[1.4rem]">Menu</span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <ul className="mt-6 list-none">
            <li>
              <a href={buyUrl} className="flex min-h-[52px] items-center border-b border-white/15 font-serif text-[1.5rem] text-sky-light">Shop Aire</a>
            </li>
            {MENU_LINKS.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="flex min-h-[52px] items-center border-b border-white/15 font-serif text-[1.5rem]">{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </nav>
  )
}
