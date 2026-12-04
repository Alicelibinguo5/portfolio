import type { Metadata } from 'next'
import Link from 'next/link'
import { Download, ArrowRight } from 'lucide-react'
import SplitHeading from '@/components/SplitHeading'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const metadata: Metadata = {
  title: 'About & Resume',
  description:
    'Libin Guo — Senior Software Engineer (Data). Previously Reka AI, Apple, and JPMorgan Chase. Resume and background.',
}

export default function About() {
  const resumeUrl = `${basePath}/resume.pdf`
  const techStack = ['Python', 'SQL', 'Spark (PySpark)', 'Ray', 'Apache Iceberg', 'Kubernetes', 'Airflow', 'dbt', 'Snowflake', 'AWS', 'Terraform', 'WebDataset / Energon', 'MCP', 'LangGraph', 'FastAPI']

  return (
    <section className="space-y-12 md:space-y-16">
      <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-10 items-start">
        <div className="space-y-6 animate-fade-up">
          <SplitHeading as="h1" label="About" phrase="this human" />
          <div className="text-cobalt/80 space-y-4 text-lg max-w-2xl leading-relaxed">
            <p>
              I&apos;m a Senior Software Engineer (Data) who builds the infrastructure
              underneath analytics and AI. Most recently I was at Reka AI, building Ray-on-Kubernetes pipelines that turn raw
              video into training data for world models. Before that I spent four years on
              Apple&apos;s data platform, scaling a 20 PB Iceberg lakehouse that runs 2,000+ Spark
              jobs a day.
            </p>
            <p>
              I started as a data analyst detecting Medicare fraud with SQL, then moved into data
              engineering at a healthcare startup and JPMorgan Chase. That path left me with a habit I
              still rely on: make messy data reliable before anyone builds on top of it.
            </p>
            <p>
              I&apos;m looking for Senior or Staff Data Engineer roles, especially on data platform
              and AI data infrastructure teams.
            </p>
          </div>
          <Link href="/contact" className="btn-secondary inline-flex items-center gap-2">
            Get in touch
            <ArrowRight strokeWidth={1.5} size={18} />
          </Link>
        </div>

        <article className="card animate-fade-up [animation-delay:100ms]">
          <p className="eyebrow mb-4">Profile Snapshot</p>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="rounded-2xl bg-panel/60 p-4">
              <p className="font-display text-2xl text-cobalt">Reka AI</p>
              <p className="text-xs tracking-[0.16em] uppercase text-cobalt/60 mt-1">Most recent</p>
            </div>
            <div className="rounded-2xl bg-panel/60 p-4">
              <p className="font-display text-2xl text-cobalt">Apple</p>
              <p className="text-xs tracking-[0.16em] uppercase text-cobalt/60 mt-1">4 years</p>
            </div>
            <div className="rounded-2xl bg-panel/60 p-4">
              <p className="font-display text-xl leading-tight text-cobalt">Data Engineering &amp; Platform</p>
              <p className="text-xs tracking-[0.16em] uppercase text-cobalt/60 mt-1">Focus</p>
            </div>
            <div className="rounded-2xl bg-panel/60 p-4">
              <p className="font-display text-2xl text-cobalt">9+</p>
              <p className="text-xs tracking-[0.16em] uppercase text-cobalt/60 mt-1">Years in data</p>
            </div>
          </div>
        </article>
      </div>


      <div className="grid lg:grid-cols-[1fr,0.95fr] gap-8">
        <article className="card">
          <SplitHeading label="Technologies" phrase="tools I reach for" className="mb-4" />
          <p className="text-cobalt/80 mb-5 text-lg">
            The tools I use most for data platforms and AI data infrastructure:
          </p>
          <ul className="flex flex-wrap gap-2 text-cobalt/80">
            {techStack.map((tech) => (
              <li key={tech}>
                <span className="px-3 py-1.5 rounded-full bg-panel text-cobalt/80 text-sm">
                  {tech}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="card">
          <SplitHeading label="Resume" phrase="on the page" />
          <p className="text-cobalt/80 mt-2 text-lg">
            Open a PDF copy of my latest resume.
          </p>
          <div className="mt-5">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Download strokeWidth={1.5} size={18} />
              Download PDF
            </a>
          </div>
        </article>
      </div>

      <div className="hidden md:block rounded-3xl overflow-hidden border border-line/50 shadow-botanical" style={{ height: '80vh' }}>
        <iframe
          src={resumeUrl}
          title="Resume"
          className="w-full h-full bg-white"
        />
      </div>
    </section>
  )
}
