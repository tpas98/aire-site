'use client'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * The 13-second product film (rendered from code: ingredients into the pouch,
 * pouch into the real can, brand card). Muted, inline, looping; it only loads
 * when it is about to scroll into view and pauses when it leaves, so it costs
 * nothing for people who bounce from the hero. Reduced motion: poster only, no video bytes.
 */
export default function ProductFilm() {
  const reduce = !!useReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string | undefined>(undefined)
  const [visible, setVisible] = useState(false)

  // Near the viewport: attach the source (first time only) and mark visible.
  useEffect(() => {
    const v = ref.current
    if (!v || reduce) return
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting)
        if (e.isIntersecting) setSrc((s) => s ?? '/images/discover/film-4x5.mp4')
      },
      { rootMargin: '200px 0px', threshold: 0.25 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduce])

  // Play/pause after the source is attached (play() with no src would reject).
  useEffect(() => {
    const v = ref.current
    if (!v || !src) return
    if (visible) v.play().catch(() => {})
    else v.pause()
  }, [visible, src])

  return (
    <video
      ref={ref}
      src={reduce ? undefined : src}
      poster="/images/discover/film-4x5-poster.webp"
      muted
      loop
      playsInline
      preload="none"
      aria-label="Product film: four ingredients go into an Aire pouch, the pouch goes into the can"
      className="aspect-[4/5] h-auto w-full rounded-[22px] bg-ink object-cover md:rounded-[28px]"
    />
  )
}
