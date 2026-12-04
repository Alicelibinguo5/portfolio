'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

// Hero art in layers, like a paper collage: a torn-paper disc and doodles sit behind
// and in front of the portrait. Each layer moves by its own depth (--d) when the
// pointer moves or the page scrolls, so the stack reads as 3D without WebGL.
// The portrait is passed in as children so it stays a server-rendered next/image.
export default function DepthHero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let mx = 0
    let my = 0
    const apply = () => {
      frame = 0
      el.style.setProperty('--mx', mx.toFixed(3))
      el.style.setProperty('--my', my.toFixed(3))
      el.style.setProperty('--sy', Math.min(window.scrollY, 700).toFixed(0))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply)
    }
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mx = (e.clientX / window.innerWidth) * 2 - 1
      my = (e.clientY / window.innerHeight) * 2 - 1
      schedule()
    }

    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className="hero-art">
      {/* back */}
      <div className="depth-layer z-0" style={{ '--d': 0.35, left: '4%', top: '6%', width: '92%' } as CSSProperties}>
        <PaperDisc />
      </div>
      <div className="depth-layer z-0 hidden sm:block" style={{ '--d': 0.8, left: '-4%', top: '20%', width: '26%' } as CSSProperties}>
        <BookDoodle />
      </div>
      <div className="depth-layer z-0 hidden sm:block" style={{ '--d': 1, right: '-6%', top: '6%', width: '30%' } as CSSProperties}>
        <PipelineDoodle />
      </div>
      <div className="depth-layer z-0" style={{ '--d': 0.6, left: '24%', top: '2%', width: '5%' } as CSSProperties}>
        <Sparkle delay={1.6} />
      </div>

      {/* portrait */}
      <div className="depth-layer z-[1] inset-0" style={{ '--d': 0.5 } as CSSProperties}>
        {children}
      </div>

      {/* front */}
      <div className="depth-layer z-[2] hidden sm:block" style={{ '--d': 1.6, left: '-6%', bottom: '24%', width: '24%' } as CSSProperties}>
        <IcebergDoodle />
      </div>
      <div className="depth-layer z-[2]" style={{ '--d': 2, right: '6%', top: '42%', width: '7%' } as CSSProperties}>
        <Sparkle delay={1.9} filled />
      </div>
    </div>
  )
}

const stroke = {
  fill: 'none',
  strokeWidth: 2.2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

function PaperDisc() {
  return (
    <svg viewBox="0 0 200 200" className="doodle-pop w-full h-auto" aria-hidden="true">
      <defs>
        <filter id="torn-edge" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="9" />
        </filter>
      </defs>
      <circle cx="108" cy="106" r="86" fill="#AB4200" opacity="0.14" filter="url(#torn-edge)" />
      <circle cx="100" cy="100" r="86" fill="#DCE6F4" filter="url(#torn-edge)" />
      <circle cx="100" cy="100" r="93" {...stroke} strokeWidth={1.2} stroke="#0048AC" opacity="0.35" strokeDasharray="2 7" />
    </svg>
  )
}

// Literature: an open book.
function BookDoodle() {
  return (
    <svg viewBox="0 0 120 80" className="doodle w-full h-auto" style={{ '--delay': '0.9s' } as CSSProperties} aria-hidden="true">
      <g {...stroke} stroke="#0048AC">
        <path pathLength={1} d="M60 18 C45 10 25 10 8 16 L8 66 C25 60 45 60 60 68 Z" />
        <path pathLength={1} d="M60 18 C75 10 95 10 112 16 L112 66 C95 60 75 60 60 68" />
        <path pathLength={1} d="M18 30 C28 27 40 27 50 30" />
        <path pathLength={1} d="M18 40 C28 37 40 37 50 40" />
        <path pathLength={1} d="M18 50 C26 48 34 48 40 50" />
        <path pathLength={1} d="M70 30 C80 27 92 27 102 30" />
        <path pathLength={1} d="M70 40 C80 37 92 37 102 40" />
      </g>
    </svg>
  )
}

// Data platforms: sources flowing through a transform into a table.
function PipelineDoodle() {
  return (
    <svg viewBox="0 0 140 90" className="doodle w-full h-auto" style={{ '--delay': '1.1s' } as CSSProperties} aria-hidden="true">
      <g {...stroke} stroke="#AB4200">
        <circle pathLength={1} cx="15" cy="20" r="8" />
        <circle pathLength={1} cx="15" cy="70" r="8" />
        <circle pathLength={1} cx="65" cy="45" r="9" />
        <path pathLength={1} d="M23 22 C40 25 44 40 56 43" />
        <path pathLength={1} d="M23 68 C40 65 44 50 56 47" />
        <path pathLength={1} d="M74 45 C88 44 98 46 108 45" />
        <path pathLength={1} d="M102 39 L109 45 L102 51" />
        <path pathLength={1} d="M114 31 L136 31 L136 59 L114 59 Z M114 40 L136 40 M114 50 L136 50 M125 31 L125 59" />
      </g>
    </svg>
  )
}

// The lakehouse: an iceberg, mostly under water.
function IcebergDoodle() {
  return (
    <svg viewBox="0 0 110 100" className="doodle w-full h-auto" style={{ '--delay': '1.3s' } as CSSProperties} aria-hidden="true">
      <path d="M30 46 L22 70 L40 92 L72 94 L88 66 L80 46 Z" fill="#0048AC" opacity="0.08" />
      <g {...stroke} stroke="#0048AC">
        <path pathLength={1} d="M35 42 L48 18 L56 26 L64 12 L76 42" />
        <path pathLength={1} d="M30 46 L22 70 L40 92 L72 94 L88 66 L80 46" opacity="0.45" />
        <path pathLength={1} d="M4 43 C18 38 30 47 44 42 C58 37 70 47 84 42 C94 39 100 44 107 42" />
      </g>
    </svg>
  )
}

function Sparkle({ delay, filled = false }: { delay: number; filled?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className="doodle-pop w-full h-auto" style={{ '--delay': `${delay}s` } as CSSProperties} aria-hidden="true">
      <path
        d="M20 2 C21 14 26 19 38 20 C26 21 21 26 20 38 C19 26 14 21 2 20 C14 19 19 14 20 2 Z"
        fill={filled ? '#AB4200' : 'none'}
        stroke="#AB4200"
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </svg>
  )
}
