import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { getSubstackPosts, SUBSTACK_URL } from '@/lib/substack'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Essays by Libin Guo on data engineering, AI, and life in tech, published on Substack.',
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'America/Chicago',
})

function SubscribeLink() {
  return (
    <a
      href={SUBSTACK_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm font-medium text-rust hover:text-rust-deep transition-colors"
    >
      Subscribe on Substack
      <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
    </a>
  )
}

export default async function BlogPage() {
  const posts = await getSubstackPosts()

  return (
    <section className="max-w-3xl mx-auto space-y-12 md:space-y-16">
      <div className="animate-fade-up space-y-4">
        <p className="eyebrow">Writing</p>
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold text-cobalt">Blog</h1>
        <p className="text-lg text-cobalt/70">
          Notes on data, AI, and a career in tech. I publish on Substack.
        </p>
        <SubscribeLink />
      </div>

      {posts.length === 0 ? (
        <div className="card-muted text-center space-y-3">
          <p className="text-lg text-cobalt/80">The post list could not load right now.</p>
          <p className="text-cobalt/70">
            You can read every post on{' '}
            <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer" className="text-rust hover:text-rust-deep underline-offset-4 hover:underline">
              Substack
            </a>
            .
          </p>
        </div>
      ) : (
        <ol className="divide-y divide-line/80 border-t border-b border-line/80">
          {posts.map((post) => (
            <li key={post.url} className="py-8 sm:py-10">
              <article className="group flex flex-col sm:flex-row gap-5 sm:gap-8">
                {post.image && (
                  <a href={post.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt=""
                      loading="lazy"
                      className="w-full sm:w-48 aspect-[16/9] object-cover rounded-2xl border border-line/60 bg-panel"
                    />
                  </a>
                )}
                <div className="min-w-0 space-y-2">
                  {post.date && (
                    <time dateTime={post.date} className="block text-sm text-cobalt/60">
                      {dateFormat.format(new Date(post.date))}
                    </time>
                  )}
                  <h2 className="font-display text-2xl md:text-3xl font-semibold leading-snug text-cobalt">
                    <a href={post.url} target="_blank" rel="noopener noreferrer" className="group-hover:text-rust transition-colors">
                      {post.title}
                    </a>
                  </h2>
                  {post.subtitle && <p className="text-cobalt/70 truncate">{post.subtitle}</p>}
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-medium text-rust hover:text-rust-deep transition-colors"
                    aria-label={`Read “${post.title}” on Substack`}
                  >
                    Read on Substack →
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
