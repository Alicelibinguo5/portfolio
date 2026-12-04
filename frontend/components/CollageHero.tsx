'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

// Paper-collage hero: the top of the portrait is torn open and 3D objects pop out
// of the head. Three stacked layers in one box:
//   back  = hair above the tear, darkened, so it reads as the inside of the head
//   items = the objects; their lower edges hide behind the front layer
//   front = the portrait below the tear, with a paper border and torn lip
// Objects pop in one by one, bob, drift with the mouse by depth, and wobble on hover.
// 3D objects: Microsoft Fluent Emoji (MIT), see /collage/LICENSE-fluentui-emoji.txt.

type Item = {
  src: string
  alt: string
  left: number // % of the portrait box
  top: number // %
  width: number // %
  tilt: number // deg
  depth: number // mouse and scroll strength
  front?: boolean // in front of the portrait instead of inside the head
}

// The head sits at about 35%-69% across; the tear is at about 12% down.
const ITEMS: Item[] = [
  { src: 'open-book', alt: 'Open book', left: 35, top: -5, width: 21, tilt: -8, depth: 1.7 },
  { src: 'ice', alt: 'Ice cube, for the Iceberg lakehouse', left: 26, top: 6, width: 13, tilt: -16, depth: 1.1 },
  { src: 'bar-chart', alt: 'Bar chart', left: 50, top: 2, width: 14, tilt: 6, depth: 1.3 },
  { src: 'teddy-bear', alt: 'Teddy bear', left: 59, top: 1, width: 16, tilt: 12, depth: 1.4 },
  { src: 'hot-beverage', alt: 'Coffee', left: 68, top: 5, width: 12, tilt: 10, depth: 1 },
  { src: 'sparkles', alt: '', left: 70, top: -10, width: 9, tilt: 0, depth: 2.2, front: true },
]

export default function CollageHero() {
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

  const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const item = (it: Item, i: number) => (
    <div
      key={it.src}
      className={`collage-item ${it.front ? 'z-[3]' : 'z-[1]'}`}
      style={
        {
          '--d': it.depth,
          '--tilt': `${it.tilt}deg`,
          '--delay': `${0.55 + i * 0.12}s`,
          '--bob': `${3.2 + (i % 3) * 0.7}s`,
          left: `${it.left}%`,
          top: `${it.top}%`,
          width: `${it.width}%`,
        } as CSSProperties
      }
    >
      <div className="collage-bob">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}/collage/${it.src}.webp`} alt={it.alt} width={256} height={256} className="collage-pop" draggable={false} />
      </div>
    </div>
  )

  return (
    <div ref={ref} className="hero-art collage">
      <div className="collage-glow" aria-hidden="true" />
      <div className="collage-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}/collage/portrait-back.webp`} alt="" aria-hidden="true" className="collage-layer z-0" draggable={false} />
        {ITEMS.filter((it) => !it.front).map(item)}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${base}/collage/portrait-front.webp`}
          alt="Libin Guo"
          width={788}
          height={907}
          fetchPriority="high"
          className="collage-layer z-[2]"
          draggable={false}
        />
        {ITEMS.map((it, i) => (it.front ? item(it, i) : null))}
      </div>
    </div>
  )
}
