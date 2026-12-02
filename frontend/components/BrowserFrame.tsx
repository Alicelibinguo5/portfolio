import Image from 'next/image'
import type { ReactNode } from 'react'

// A thin browser-style frame (three dots + label) around a 16:10 preview.
// Pass either an image (src/alt) or children (e.g. an inline SVG diagram).
type Props = {
  label: string
  src?: string
  alt?: string
  priority?: boolean
  sizes?: string
  children?: ReactNode
}

export default function BrowserFrame({ label, src, alt = '', priority, sizes = '(min-width: 768px) 560px, 100vw', children }: Props) {
  return (
    <div className="rounded-2xl overflow-hidden border border-line/80 bg-white shadow-botanical">
      <div className="flex items-center gap-1.5 px-3 h-7 bg-panel border-b border-line/80" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-[#E5A39A]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#E8CB8A]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#A9CFA0]" />
        <span className="ml-2 flex-1 truncate text-[11px] text-cobalt/60 text-center pr-10">{label}</span>
      </div>
      <div className="relative aspect-[16/10] bg-panel">
        {src ? (
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={750}
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        ) : (
          children
        )}
      </div>
    </div>
  )
}
