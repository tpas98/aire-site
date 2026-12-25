'use client'
import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

/**
 * 10% WELCOME10 capture. The subscribe request is unchanged.
 *
 * The homepage (formerly /discover) always skips the popup: it already leads
 * with the product, and a 10% modal would cover that.
 *
 * Every page skips it through 11:59:59 PM America/New_York on December 15,
 * 2026 so the 10% offer does not undercut the public BF40 sale. On that date
 * Eastern time is EST (UTC−5). After that instant the popup returns on its own
 * everywhere except the homepage.
 */
const POPUP_RETURNS_AT = new Date('2026-12-16T00:00:00-05:00')

export function emailPopupSuppressed(pathname: string, now: Date = new Date()): boolean {
  if (now < POPUP_RETURNS_AT) return true
  return pathname === '/' || pathname.startsWith('/discover')
}

export default function EmailPopup() {
  const pathname = usePathname()
  const suppressed = emailPopupSuppressed(pathname ?? '')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // The native <dialog> traps focus, closes on Escape and sits above everything.
  useEffect(() => {
    if (suppressed || sessionStorage.getItem('aire-popup-dismissed')) return
    const timer = setTimeout(() => {
      // Never stack on top of the open menu.
      if (document.querySelector('dialog[open]')) return
      dialogRef.current?.showModal()
      // Focus the card, not the close button, so it opens without a focus ring.
      dialogRef.current?.focus()
    }, 5000)
    return () => clearTimeout(timer)
  }, [suppressed])

  const close = () => dialogRef.current?.close()
  const onClose = () => sessionStorage.setItem('aire-popup-dismissed', 'true')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, company }),
      })
      if (!res.ok) throw new Error('Failed')
      setSubmitted(true)
      setTimeout(close, 4000)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-label="Get 10% off your first order"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) close()
      }}
      className="popup mx-0 mb-0 mt-auto max-h-[100dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-navy p-0 text-white outline-none md:m-auto md:max-w-[500px] md:rounded-3xl"
    >
      <div className="relative px-6 pt-10 pb-[calc(1.25rem+env(safe-area-inset-bottom))] md:px-10 md:pt-12 md:pb-7">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-white/85 transition-colors hover:text-white"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {!submitted ? (
          <>
            <h2 className="font-serif text-[2.4rem] leading-[1.05] tracking-[-0.022em]">
              Find your balance.
              <span className="block text-sky-light">Save 10%.</span>
            </h2>
            <p className="mt-3 text-[1.0625rem] leading-[1.55] text-white/90">
              Get 10% off your first order, plus early access to new drops.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
              {/* Honeypot: hidden from people, irresistible to bots.
                  Anything submitted here is silently discarded server-side. */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="absolute left-[-9999px] w-px h-px opacity-0"
              />
              {/* 16px or more, or iPhones zoom the page when the field is tapped. */}
              <input
                type="email"
                required
                aria-label="Email address"
                autoComplete="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-[54px] w-full rounded-full border border-white/35 bg-white/10 px-6 text-[1.0625rem] text-white placeholder:text-white/65 focus:border-sky-light focus:outline-none"
              />
              <button type="submit" disabled={loading} className="btn min-h-[54px] w-full bg-white text-navy hover:bg-sky-light disabled:opacity-60">
                {loading ? 'Saving…' : 'Get 10% off'}
              </button>
            </form>
            {error && <p role="alert" className="mt-3 text-[1rem] text-white">{error}</p>}
            <button type="button" onClick={close} className="mt-2 min-h-[44px] w-full text-center text-[1rem] text-white/80 transition-colors hover:text-white">
              No thanks
            </button>
          </>
        ) : (
          <div role="status" className="pb-6">
            <h2 className="font-serif text-[2.4rem] leading-[1.05] tracking-[-0.022em]">You&apos;re in.</h2>
            <p className="mt-3 text-[1.0625rem] leading-[1.55] text-white/90">Check your inbox for your code.</p>
          </div>
        )}
      </div>
    </dialog>
  )
}
