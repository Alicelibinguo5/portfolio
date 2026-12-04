import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Linkedin, Github, Mail, ArrowRight, FileText, MessageCircle, MapPin } from 'lucide-react'
import { CASE_STUDIES } from '@/lib/caseStudies'

const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/libinguo/'
const githubUrl = 'https://github.com/Alicelibinguo5'
const substackUrl = 'https://substack.com/@aliceguo/posts'
const email = 'libinguo89@gmail.com'
const resumeUrl = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/resume.pdf`

export const metadata: Metadata = {
  title: { absolute: 'Libin Guo — Senior Software Engineer (Data)' },
  description:
    'Libin Guo — Senior Software Engineer (Data). Petabyte-scale lakehouses and AI training-data pipelines with Spark, Ray, Iceberg, and Kubernetes. Previously Reka AI, Apple, JPMorgan Chase.',
}

// Company marks (simple-icons, CC0), drawn in the current text color.
const LOGO_PATHS: Record<string, string> = {
  'JPMorgan Chase': 'M0 15.415c0 .468.38.85.848.85h5.937V.575L0 7.72v7.695m15.416 8.582c.467 0 .846-.38.846-.849v-5.937H.573l7.146 6.785h7.697M24 8.587a.844.844 0 0 0-.847-.846h-5.938V23.43l6.782-7.148L24 8.586M8.585.003a.847.847 0 0 0-.847.847v5.94h15.688L16.282.003H8.585Z',
  Apple: 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
}

const PATH = [
  { when: '2015', org: 'UT Dallas', role: 'M.S., Information Technology & Management', note: 'Where it started' },
  { when: '2016', org: 'Qlarant', role: 'Senior Data Analyst', note: 'Medicare fraud analytics' },
  { when: '2018', org: 'Healthmine', role: 'Data Engineer', note: 'Healthcare ETL pipelines and a Postgres analytics warehouse' },
  { when: '2020', org: 'JPMorgan Chase', role: 'Data Engineer', note: 'Real-time ingestion on AWS' },
  { when: '2021', org: 'Apple', role: 'Senior Software Engineer, Data Platform', note: 'Scaled the lakehouse platform · Modernized legacy pipelines: on‑prem to cloud, pandas to Spark' },
  { when: '2026', org: 'Reka AI', role: 'Member of Technical Staff, Data Platform', note: 'Video training data for world models' },
]

const STATS = [
  { value: '9+', label: 'years building data pipelines and platforms' },
  { value: '20 PB', label: 'Iceberg lakehouse at Apple' },
  { value: '2,000+', label: 'Spark jobs run daily' },
  { value: '$0.5M', label: 'saved per year through Spark tuning' },
]

const KEY_SKILLS = ['Spark', 'Python', 'Airflow', 'Kubernetes', 'AWS']

const FOCUS = [
  {
    title: 'Spark data pipelines & Iceberg lakehouses',
    body: 'Large-scale Spark pipelines on Apache Iceberg — tuned for speed and cost, and run reliably at thousands of jobs a day.',
  },
  {
    title: 'AI training-data pipelines',
    body: 'Ray-on-Kubernetes extraction and batch inference, data-quality gates, and WebDataset delivery for pretraining and fine-tuning.',
  },
  {
    title: 'AI agents for data platforms',
    body: 'MCP-based agents and LLM evaluation frameworks that automate platform work, like migration assessment.',
  },
]

const mediumUrl = 'https://medium.com/@glbviolin'

const SOCIALS: { href: string; label: string; icon: React.ReactNode }[] = [
  { href: linkedinUrl, label: 'LinkedIn', icon: <Linkedin strokeWidth={1.5} size={18} /> },
  { href: githubUrl, label: 'GitHub', icon: <Github strokeWidth={1.5} size={18} /> },
  {
    href: substackUrl,
    label: 'Substack',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 4.5h18v2.8H3V4.5zM3 9.7h18v2.8H3V9.7zM3 14.9h18v4.6l-9 0-9-4.6z" />
      </svg>
    ),
  },
  {
    href: mediumUrl,
    label: 'Medium',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 12c0 3.6-2.7 6.5-6 6.5S1.5 15.6 1.5 12 4.2 5.5 7.5 5.5s6 2.9 6 6.5zm6.7 0c0 3.4-1.3 6.1-3 6.1s-3-2.7-3-6.1 1.3-6.1 3-6.1 3 2.7 3 6.1zm2.3 0c0 3-0.5 5.5-1 5.5s-1-2.5-1-5.5.5-5.5 1-5.5 1 2.5 1 5.5z" />
      </svg>
    ),
  },
  { href: `mailto:${email}`, label: 'Email', icon: <Mail strokeWidth={1.5} size={18} /> },
]

export default function Home() {
  return (
    <div className="space-y-20 md:space-y-28 -mb-16 md:-mb-24 lg:-mb-32">
      {/* Hero + Path: the portrait stands directly on the Path band */}
      <div>
      <section className="grid lg:grid-cols-[1.2fr,0.8fr] gap-10 lg:gap-16 items-end">
        <div className="space-y-8 animate-fade-up self-center lg:pb-20">
          <figure className="space-y-4">
            <blockquote>
              <h1 className="font-display text-5xl sm:text-6xl xl:text-[4rem] font-semibold text-cobalt tracking-tight leading-[1.05] [text-wrap:balance]">
                &ldquo;I have no special talent. I am only passionately curious.&rdquo;
              </h1>
            </blockquote>
            <figcaption className="text-base text-cobalt/60">— Albert Einstein</figcaption>
          </figure>
          <p className="text-lg md:text-xl text-cobalt/80 max-w-2xl leading-relaxed">
            I&apos;m a Senior Software Engineer (Data) with 9+ years building large-scale data pipelines and data
            platforms.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/about" className="btn-primary inline-flex items-center gap-2">
              View resume
              <FileText strokeWidth={1.5} size={18} />
            </Link>
            <Link href="/projects" className="btn-secondary inline-flex items-center gap-2">
              See projects
              <ArrowRight strokeWidth={1.5} size={18} />
            </Link>
          </div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-cobalt/75">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-800">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to Senior Data, Data Platform, AI &amp; Applied AI Engineer roles
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin strokeWidth={1.5} size={16} aria-hidden="true" />
              Austin, TX
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs uppercase tracking-[0.16em] text-cobalt/55 mr-1">Follow</span>
            {SOCIALS.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="p-2 rounded-full bg-panel/80 text-cobalt/80 hover:text-rust hover:bg-rust/10 transition-all duration-300"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-art">
          <Image
            src="/portrait-cutout.webp"
            alt="Libin Guo"
            width={760}
            height={879}
            priority
            className="hero-portrait"
          />
        </div>
      </section>

      {/* Path */}
      <section className="full-bleed path-band" aria-label="Career path">
        <div className="container-app">
          <div className="path-head">
            <b>Path</b>
            <span>From fraud analytics to petabyte-scale platforms to AI training data — each move closer to the data models learn from.</span>
          </div>
          <ol className="path-list">
            {PATH.map((step) => (
              <li key={step.org}>
                <span className="when">{step.when}</span>
                <b className="items-center gap-2" style={{ display: 'flex' }}>
                  {LOGO_PATHS[step.org] && (
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[0.9em] w-[0.9em] shrink-0">
                      <path d={LOGO_PATHS[step.org]} />
                    </svg>
                  )}
                  {step.org}
                </b>
                <span className="role">{step.role}</span>
                <span className="note">{step.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      </div>

      {/* Proof */}
      <section className="space-y-10" aria-label="Numbers and skills">
        <div className="stat-row">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl md:text-5xl font-semibold text-cobalt">{s.value}</p>
              <p className="mt-2 text-sm text-cobalt/65 leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="vine-divider" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="text-xs uppercase tracking-[0.16em] text-cobalt/55">Key skills</span>
          <ul className="flex flex-wrap gap-2">
            {KEY_SKILLS.map((skill) => (
              <li key={skill} className="rounded-full bg-panel px-4 py-1.5 font-display text-lg text-cobalt">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Focus areas */}
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="eyebrow">What I Do</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-cobalt">Focus areas</h2>
        </div>
        <ol className="grid md:grid-cols-3 gap-8">
          {FOCUS.map((f, i) => (
            <li key={f.title} className="card">
              <p className="font-display text-sm text-rust">0{i + 1}</p>
              <h3 className="font-display text-xl font-semibold text-cobalt mt-2">{f.title}</h3>
              <p className="text-cobalt/75 mt-3 leading-relaxed">{f.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Selected work */}
      <section className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="eyebrow">Selected Work</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-cobalt">Production projects</h2>
          </div>
          <Link href="/projects" className="text-rust hover:text-rust-deep font-medium inline-flex items-center gap-1 transition-colors">
            All projects <ArrowRight strokeWidth={1.5} size={16} />
          </Link>
        </div>
        <ul className="divide-y divide-line/80 border-y border-line/80">
          {CASE_STUDIES.filter((c) => !c.sideProject).map((c) => (
            <li key={c.slug}>
              <Link href={`/work/${c.slug}`} className="group grid md:grid-cols-[10rem,1fr,auto] gap-2 md:gap-8 py-6 items-baseline">
                <span className="text-sm text-cobalt/60">{c.company} · {c.period}</span>
                <span>
                  <span className="block font-display text-xl md:text-2xl font-semibold text-cobalt group-hover:text-rust-deep transition-colors">
                    {c.title}
                  </span>
                  <span className="block mt-1 text-cobalt/70 leading-relaxed">{c.tagline}</span>
                </span>
                <ArrowRight strokeWidth={1.5} size={20} className="hidden md:block text-rust group-hover:translate-x-1 transition-transform" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing CTA */}
      <section className="full-bleed path-band text-center">
        <div className="container-app py-8 md:py-12 space-y-6">
          <h2 className="font-display text-4xl md:text-5xl font-semibold">Hiring for a senior data role?</h2>
          <p className="text-paper/75 max-w-xl mx-auto text-lg">
            I&apos;d like to hear about the platform you&apos;re building and the data problems behind it.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-paper text-cobalt text-sm font-medium tracking-widest uppercase hover:bg-sand transition-colors"
            >
              <MessageCircle strokeWidth={1.5} size={18} />
              Get in touch
            </Link>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full border border-paper/50 text-paper text-sm font-medium tracking-widest uppercase hover:bg-paper/10 transition-colors"
            >
              <FileText strokeWidth={1.5} size={18} />
              Resume PDF
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
