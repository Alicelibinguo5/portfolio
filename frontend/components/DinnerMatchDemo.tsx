'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Check, ExternalLink, RotateCcw, X } from 'lucide-react'

type Recipe = {
  id: string
  name: string
  cuisine: string
  minutes: number
  blurb: string
}

// Sample recipes for the simulation only. The live app ranks real recipes.
const RECIPES: Recipe[] = [
  { id: 'r1', name: 'Garlic butter shrimp pasta', cuisine: 'Italian', minutes: 25, blurb: 'Linguine, shrimp, lemon, plenty of garlic.' },
  { id: 'r2', name: 'Kung pao chicken', cuisine: 'Chinese', minutes: 30, blurb: 'Peanuts, dried chilies, and a glossy sauce.' },
  { id: 'r3', name: 'Chicken katsu curry', cuisine: 'Japanese', minutes: 45, blurb: 'Crisp cutlet over mild, sweet curry rice.' },
  { id: 'r4', name: 'Smash burgers', cuisine: 'American', minutes: 20, blurb: 'Thin, crispy-edged patties on soft buns.' },
  { id: 'r5', name: 'Bibimbap bowl', cuisine: 'Korean', minutes: 40, blurb: 'Rice, sauteed vegetables, egg, gochujang.' },
  { id: 'r6', name: 'Mapo tofu', cuisine: 'Chinese', minutes: 25, blurb: 'Silky tofu in a numbing, spicy sauce.' },
  { id: 'r7', name: 'Margherita flatbread', cuisine: 'Italian', minutes: 20, blurb: 'Tomato, mozzarella, basil, a hot oven.' },
  { id: 'r8', name: 'Salmon teriyaki', cuisine: 'Japanese', minutes: 25, blurb: 'Glazed salmon with steamed greens.' },
  { id: 'r9', name: 'Slow-cooker pulled pork', cuisine: 'American', minutes: 360, blurb: 'Set it in the morning, eat at dinner.' },
  { id: 'r10', name: 'Kimchi fried rice', cuisine: 'Korean', minutes: 15, blurb: 'Day-old rice, kimchi, a fried egg on top.' },
  { id: 'r11', name: 'Mushroom risotto', cuisine: 'Italian', minutes: 50, blurb: 'Creamy, slow-stirred, finished with parmesan.' },
  { id: 'r12', name: 'Dan dan noodles', cuisine: 'Chinese', minutes: 20, blurb: 'Chili oil, sesame, and ground pork over noodles.' },
]

const CUISINES = ['American', 'Italian', 'Chinese', 'Japanese', 'Korean']
const QUICK_MINUTES = 30
const SWIPE_THRESHOLD = 90

type Decision = 'like' | 'pass'
type Weights = { cuisine: Record<string, number>; quick: number }

const EMPTY: Weights = { cuisine: {}, quick: 0 }

function learn(w: Weights, r: Recipe, d: Decision): Weights {
  const step = d === 'like' ? 1 : -1
  return {
    cuisine: { ...w.cuisine, [r.cuisine]: (w.cuisine[r.cuisine] ?? 0) + step },
    quick: w.quick + (r.minutes <= QUICK_MINUTES ? step : -step) * 0.5,
  }
}

// Match score in percent. Deliberately simple: this is the idea, not the production model.
function score(w: Weights, r: Recipe): number {
  const raw = 50 + 14 * (w.cuisine[r.cuisine] ?? 0) + 8 * w.quick * (r.minutes <= QUICK_MINUTES ? 1 : -1)
  return Math.max(3, Math.min(99, Math.round(raw)))
}

export default function DinnerMatchDemo() {
  const [index, setIndex] = useState(0)
  const [weights, setWeights] = useState<Weights>(EMPTY)
  const [decisions, setDecisions] = useState<Record<string, Decision>>({})
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startX = useRef(0)
  const regionRef = useRef<HTMLDivElement>(null)

  const done = index >= RECIPES.length
  const current = done ? null : RECIPES[index]
  const swiped = Object.keys(decisions).length

  const decide = useCallback(
    (d: Decision) => {
      if (index >= RECIPES.length) return
      const r = RECIPES[index]
      setWeights((w) => learn(w, r, d))
      setDecisions((prev) => ({ ...prev, [r.id]: d }))
      setIndex((i) => i + 1)
      setDragX(0)
    },
    [index],
  )

  const reset = () => {
    setIndex(0)
    setWeights(EMPTY)
    setDecisions({})
    setDragX(0)
  }

  // Tomorrow's deck: recipes not seen in this session, best match first, ties broken by order.
  const tomorrow = useMemo(() => {
    return RECIPES.filter((r) => !(r.id in decisions))
      .map((r, order) => ({ r, s: score(weights, r), order }))
      .sort((a, b) => b.s - a.s || a.order - b.order)
      .slice(0, 5)
  }, [weights, decisions])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      decide('like')
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      decide('pass')
    }
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) setDragX(e.clientX - startX.current)
  }
  const onPointerUp = () => {
    if (!dragging) return
    setDragging(false)
    if (dragX > SWIPE_THRESHOLD) decide('like')
    else if (dragX < -SWIPE_THRESHOLD) decide('pass')
    else setDragX(0)
  }

  // Keep keyboard shortcuts working after the first interaction without stealing page focus.
  useEffect(() => {
    if (swiped === 0) return
    regionRef.current?.focus({ preventScroll: true })
  }, [swiped])

  const maxAbs = Math.max(2, ...CUISINES.map((c) => Math.abs(weights.cuisine[c] ?? 0)))

  return (
    <section className="space-y-6" aria-labelledby="dml-demo-title">
      <div className="space-y-2">
        <p className="eyebrow">Try it</p>
        <h2 id="dml-demo-title" className="font-display text-3xl md:text-4xl font-semibold text-cobalt">
          Swipe, and watch tomorrow&apos;s picks change
        </h2>
        <p className="text-cobalt/70 max-w-3xl leading-relaxed">
          A small simulation of how Dinner Match Lab learns. Like or pass on a few recipes and the taste profile
          updates, recipes you have seen drop out, and the ranking for tomorrow reshuffles.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-6 items-start">
        {/* Swipe area */}
        <div
          ref={regionRef}
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="card focus:outline-none focus-visible:ring-2 focus-visible:ring-rust"
          aria-label="Recipe swipe demo. Use the left arrow to pass and the right arrow to like."
        >
          <div className="flex items-center justify-between text-sm text-cobalt/60 mb-4">
            <span>
              {done ? 'Deck complete' : `Recipe ${index + 1} of ${RECIPES.length}`}
            </span>
            <span>{swiped} swiped</span>
          </div>

          <div className="relative h-64 select-none">
            {current ? (
              <div
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                style={{
                  transform: `translateX(${dragX}px) rotate(${dragX / 25}deg)`,
                  transition: dragging ? 'none' : 'transform 200ms ease-out',
                  touchAction: 'pan-y',
                }}
                className="absolute inset-0 rounded-2xl border border-line bg-panel p-6 flex flex-col justify-between cursor-grab active:cursor-grabbing"
              >
                <div
                  className="absolute top-4 right-4 rounded-full border-2 border-emerald-600 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700"
                  style={{ opacity: Math.max(0, Math.min(1, dragX / SWIPE_THRESHOLD)) }}
                  aria-hidden="true"
                >
                  Like
                </div>
                <div
                  className="absolute top-4 left-4 rounded-full border-2 border-rust px-3 py-1 text-xs font-semibold uppercase tracking-widest text-rust"
                  style={{ opacity: Math.max(0, Math.min(1, -dragX / SWIPE_THRESHOLD)) }}
                  aria-hidden="true"
                >
                  Pass
                </div>
                <div className="space-y-3 pt-6">
                  <p className="text-xs uppercase tracking-[0.16em] text-cobalt/55">
                    {current.cuisine} · {current.minutes >= 60 ? `${Math.round(current.minutes / 60)} hr` : `${current.minutes} min`}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-cobalt leading-tight">{current.name}</h3>
                  <p className="text-cobalt/75">{current.blurb}</p>
                </div>
                <p className="text-xs text-cobalt/50">Drag the card, use the buttons, or press the left and right arrow keys.</p>
              </div>
            ) : (
              <div className="absolute inset-0 rounded-2xl border border-line bg-panel p-6 flex flex-col items-center justify-center text-center gap-3">
                <p className="font-display text-2xl font-semibold text-cobalt">You&apos;ve seen the whole deck</p>
                <p className="text-cobalt/70 max-w-sm">
                  In the real app, a fresh personalized top 10 is generated every day, and anything you saw or disliked
                  stays out for 7 days.
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => decide('pass')}
              disabled={done}
              className="btn-secondary gap-2 !px-6"
            >
              <X strokeWidth={1.5} size={18} aria-hidden="true" />
              Pass
            </button>
            <button type="button" onClick={() => decide('like')} disabled={done} className="btn-primary gap-2 !px-6">
              <Check strokeWidth={1.5} size={18} aria-hidden="true" />
              Like
            </button>
            <button
              type="button"
              onClick={reset}
              className="ml-auto inline-flex items-center gap-2 text-sm text-cobalt/70 hover:text-rust transition-colors"
            >
              <RotateCcw strokeWidth={1.5} size={16} aria-hidden="true" />
              Start over
            </button>
          </div>
        </div>

        {/* Learning panel */}
        <div className="space-y-6">
          <div className="card-muted space-y-4">
            <p className="eyebrow">Your taste profile</p>
            <ul className="space-y-3" aria-label="Taste profile by cuisine">
              {CUISINES.map((c) => {
                const v = weights.cuisine[c] ?? 0
                const pct = (Math.abs(v) / maxAbs) * 50
                return (
                  <li key={c} className="grid grid-cols-[5.5rem,1fr,2rem] items-center gap-3 text-sm">
                    <span className="text-cobalt/80">{c}</span>
                    <span className="relative h-2.5 rounded-full bg-line/60" role="img" aria-label={`${c} weight ${v}`}>
                      <span className="absolute top-0 bottom-0 left-1/2 w-px bg-cobalt/25" aria-hidden="true" />
                      <span
                        className={`absolute top-0 bottom-0 rounded-full transition-all duration-300 ${
                          v >= 0 ? 'bg-emerald-600 left-1/2' : 'bg-rust right-1/2'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </span>
                    <span className="text-right tabular-nums text-cobalt/60">{v > 0 ? `+${v}` : v}</span>
                  </li>
                )
              })}
            </ul>
            <p className="text-xs text-cobalt/55">
              Quick meals (30 min or less):{' '}
              <span className="tabular-nums">{weights.quick > 0 ? '+' : ''}{weights.quick.toFixed(1)}</span>
            </p>
          </div>

          <div className="card space-y-4" aria-live="polite">
            <p className="eyebrow">Tomorrow&apos;s top picks</p>
            {tomorrow.length === 0 ? (
              <p className="text-cobalt/70">No unseen recipes left in this sample.</p>
            ) : (
              <ol className="space-y-3">
                {tomorrow.map(({ r, s }, i) => (
                  <li key={r.id} className="flex items-baseline gap-3">
                    <span className="font-display text-sm text-rust w-4">{i + 1}</span>
                    <span className="flex-1">
                      <span className="block text-cobalt font-medium leading-snug">{r.name}</span>
                      <span className="block text-xs text-cobalt/55">
                        {r.cuisine} · {r.minutes} min
                      </span>
                    </span>
                    <span className="text-sm tabular-nums text-cobalt/70">{s}% match</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>

      <p className="text-sm text-cobalt/60 max-w-3xl leading-relaxed">
        This is a simulation on 12 sample recipes, using a simple cuisine and cooking-time score so the idea is easy to see.
        The production app uses a hybrid reranker, rule-based context signals plus a scikit-learn model trained on each
        user&apos;s recent interactions.{' '}
        <a
          href="https://www.dinnermatchlab.com/"
          target="_blank"
          rel="noreferrer noopener"
          className="text-rust hover:text-rust-deep font-medium inline-flex items-center gap-1"
        >
          Try the real app <ExternalLink strokeWidth={1.5} size={14} aria-hidden="true" />
        </a>
      </p>
    </section>
  )
}
