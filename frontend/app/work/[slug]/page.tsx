import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { CASE_STUDIES, getCaseStudy } from '@/lib/caseStudies'
import DinnerMatchDemo from '@/components/DinnerMatchDemo'
import MoriartyArchitecture from '@/components/MoriartyArchitecture'
import BrowserFrame from '@/components/BrowserFrame'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = getCaseStudy((await params).slug)
  if (!study) return {}
  return {
    title: study.subtitle ? `${study.title}: ${study.subtitle}` : study.title,
    description: `${study.tagline} Project by Libin Guo (${study.company}).`,
  }
}

export default async function CaseStudyPage({ params }: Params) {
  const study = getCaseStudy((await params).slug)
  if (!study) notFound()

  const others = CASE_STUDIES.filter((c) => c.slug !== study.slug)

  return (
    <section className="space-y-12 md:space-y-16">
      <Link href="/projects" className="nav-link inline-flex items-center gap-2 text-sm font-medium">
        <ArrowLeft strokeWidth={1.5} size={16} />
        Back to Projects
      </Link>

      <div className={study.heroImage ? 'grid lg:grid-cols-[1fr,0.95fr] gap-10 lg:gap-12 items-center' : ''}>
      <div className="space-y-5 animate-fade-up">
        <p className="eyebrow">
          {study.company} · {study.period}
        </p>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-cobalt leading-[1.1]">
          {study.title}
        </h1>
        {study.subtitle && (
          <p className="font-display text-2xl md:text-3xl text-cobalt/90 max-w-3xl leading-snug">{study.subtitle}</p>
        )}
        <p className="text-lg md:text-xl text-cobalt/80 max-w-3xl leading-relaxed">{study.tagline}</p>
        <p className="text-sm text-cobalt/60">{study.role}</p>
        {study.liveUrl && (
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-primary inline-flex items-center gap-2"
          >
            {study.liveLabel ?? 'Visit the live app'}
            <ExternalLink strokeWidth={1.5} size={18} />
          </a>
        )}
      </div>
      {study.heroImage && (
        <a
          href={study.liveUrl ?? study.heroImage.src}
          target="_blank"
          rel="noreferrer noopener"
          className="block animate-fade-up [animation-delay:100ms]"
          aria-label={`Open ${study.heroImage.domain}`}
        >
          <BrowserFrame
            label={study.heroImage.domain}
            src={study.heroImage.src}
            alt={study.heroImage.alt}
            priority
            sizes="(min-width: 1024px) 600px, 100vw"
          />
        </a>
      )}
      </div>

      <div className="impact-strip animate-fade-up [animation-delay:100ms]">
        {study.metrics.map((m) => (
          <div key={m.label}>
            <p className="impact-label">{m.label}</p>
            <p className="impact-value">{m.value}</p>
          </div>
        ))}
      </div>

      {study.slug === 'moriarty-ai' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="eyebrow">Architecture</p>
            <h2 className="font-display text-3xl font-semibold text-cobalt">How one interview turn flows</h2>
          </div>
          <MoriartyArchitecture />
        </div>
      )}

      <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-8">
        <div className="space-y-8">
          <article className="card">
            <p className="eyebrow mb-3">Problem</p>
            <p className="text-cobalt/80 text-lg leading-relaxed">{study.problem}</p>
          </article>
          <article className="card">
            <p className="eyebrow mb-3">{study.approachHeading ?? 'Approach'}</p>
            <ul className="space-y-3 text-cobalt/80 text-lg leading-relaxed list-disc pl-5">
              {study.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
        <div className="space-y-8">
          <article className="card">
            <p className="eyebrow mb-3">{study.resultsHeading ?? 'Results'}</p>
            <ul className="space-y-3 text-cobalt/80 text-lg leading-relaxed list-disc pl-5">
              {study.results.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="card">
            <p className="eyebrow mb-3">Stack</p>
            <ul className="flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <li key={tech}>
                  <span className="px-3 py-1.5 rounded-full bg-panel text-cobalt/80 text-sm">{tech}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>

      {study.sections && study.sections.length > 0 && (
        <div className="grid md:grid-cols-2 gap-8">
          {study.sections.map((sec) => (
            <article key={sec.heading} className="card">
              <p className="eyebrow mb-3">{sec.heading}</p>
              <ul className="space-y-3 text-cobalt/80 text-lg leading-relaxed list-disc pl-5">
                {sec.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}

      {study.slug === 'dinner-match-lab' && <DinnerMatchDemo />}

      {others.length > 0 && (
        <div className="space-y-4">
          <p className="eyebrow">More projects</p>
          <div className="grid md:grid-cols-2 gap-6">
            {others.map((c) => (
              <Link key={c.slug} href={`/work/${c.slug}`} className="card group block">
                <p className="text-sm text-cobalt/60">{c.company}</p>
                <h2 className="font-display text-xl font-semibold text-cobalt mt-1 group-hover:text-rust-deep transition-colors inline-flex items-center gap-2">
                  {c.title}
                  <ArrowRight strokeWidth={1.5} size={16} />
                </h2>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
