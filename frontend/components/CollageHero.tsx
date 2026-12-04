// Hero portrait: a paper cut-out (cream border) on a soft pink glow.
// It rises in on load, then floats very slightly.
export default function CollageHero() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
  return (
    <div className="hero-art collage">
      <div className="collage-glow" aria-hidden="true" />
      <div className="collage-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${base}/collage/portrait-sticker.webp`}
          alt="Libin Guo"
          width={788}
          height={907}
          fetchPriority="high"
          className="collage-layer"
          draggable={false}
        />
      </div>
    </div>
  )
}
