import type { Metadata } from 'next'
import { Inter_Tight, Noto_Serif_SC, Source_Sans_3 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'
import { LayoutClient } from './LayoutClient'
import DepthEffects from '@/components/DepthEffects'

const display = Inter_Tight({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  display: 'swap',
})

// Chinese name in the header; Google serves only the glyphs the page uses
const notoSerifSC = Noto_Serif_SC({
  weight: '700',
  subsets: ['latin'],
  preload: false,
  variable: '--font-noto-serif-sc',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.libinguo.com'

export const metadata: Metadata = {
  title: {
    default: 'Libin Guo — Senior Software Engineer (Data)',
    template: '%s | Libin Guo',
  },
  description:
    'Senior Software Engineer (Data) building petabyte-scale lakehouses and AI training-data infrastructure with Spark, Ray, Iceberg, and Kubernetes. Previously Reka AI, Apple, and JPMorgan Chase.',
  keywords: [
    'senior data engineer',
    'data platform engineer',
    'AI training data',
    'ML data infrastructure',
    'Apache Spark',
    'Ray',
    'Apache Iceberg',
    'lakehouse',
    'Kubernetes',
    'Airflow',
    'Python',
    'Reka AI',
    'Apple',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Libin Guo',
    title: 'Libin Guo — Senior Software Engineer (Data)',
    description:
      'Senior Software Engineer (Data): petabyte-scale lakehouses and AI training-data pipelines. Spark, Ray, Iceberg, Kubernetes. Reka AI, Apple, JPMorgan.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Libin Guo — Senior Software Engineer (Data)',
    description:
      'Senior Software Engineer (Data): petabyte-scale lakehouses and AI training-data pipelines. Spark, Ray, Iceberg, Kubernetes. Reka AI, Apple, JPMorgan.',
  },
  metadataBase: new URL(siteUrl),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Libin Guo',
  jobTitle: 'Senior Software Engineer (Data)',
  alumniOf: [
    { '@type': 'Organization', name: 'Reka AI' },
    { '@type': 'Organization', name: 'Apple' },
    { '@type': 'Organization', name: 'JPMorgan Chase' },
    { '@type': 'CollegeOrUniversity', name: 'The University of Texas at Dallas' },
  ],
  knowsAbout: ['Apache Spark', 'Ray', 'Apache Iceberg', 'Kubernetes', 'Airflow', 'AI training data'],
  url: siteUrl,
  sameAs: [
    'https://www.linkedin.com/in/libinguo/',
    'https://github.com/Alicelibinguo5',
  ],
  description:
    'Senior Software Engineer (Data) building petabyte-scale lakehouses and AI training-data infrastructure with Spark, Ray, Iceberg, and Kubernetes. Previously Reka AI, Apple, and JPMorgan Chase.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${display.variable} ${sourceSans.variable} ${notoSerifSC.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LayoutClient>{children}</LayoutClient>
        <DepthEffects />
        <Analytics />
      </body>
    </html>
  )
}
