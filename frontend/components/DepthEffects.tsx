'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Site-wide depth effects, mounted once in the root layout.
// - [data-tilt]: the card tilts toward the mouse, with a soft glare (mouse only).
// - [data-reveal]: the element swings up into place when it scrolls into view.
//   Stagger with style={{ '--i': index }}. Without JavaScript, nothing is hidden.
export default function DepthEffects() {
  const pathname = usePathname()

  // Reveal on scroll; re-run on each route change to pick up the new page.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)')
    if (!els.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'))
      return
    }
    document.documentElement.classList.add('reveal-ready')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  // Tilt, by event delegation so it works on every page without wiring each card.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let current: HTMLElement | null = null
    const reset = (el: HTMLElement) => {
      el.style.removeProperty('rotate')
      el.style.removeProperty('--gx')
      el.style.removeProperty('--gy')
      el.classList.remove('is-tilting')
    }
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest<HTMLElement>('[data-tilt]') ?? null
      if (current && current !== card) reset(current)
      current = card
      if (!card) return
      const r = card.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      const mag = Math.hypot(px, py)
      if (mag < 0.01) return
      card.classList.add('is-tilting')
      card.style.setProperty('rotate', `${(-py).toFixed(3)} ${px.toFixed(3)} 0 ${(mag * 9).toFixed(2)}deg`)
      card.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`)
      card.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`)
    }
    const onLeave = () => {
      if (current) reset(current)
      current = null
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return null
}
