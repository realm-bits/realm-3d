import { ArrowUpRight } from 'lucide-react'
import { PublicationsBrowser } from '@/components/sections/publications-browser'
import type { ResearchPillarTag } from '@/data/realmData'
import { principalInvestigator } from '@/lib/realm'

const numberFormat = new Intl.NumberFormat('en-US')

function MetricsCard() {
  const pi = principalInvestigator
  const m = pi?.metrics
  if (!pi || !m) return null

  const headline = [
    { label: 'Google Scholar citations', value: numberFormat.format(m.googleScholarCitations) },
    { label: 'Google Scholar h-index', value: String(m.googleScholarHIndex) },
    { label: 'Scopus citations', value: numberFormat.format(m.scopusCitations) },
    { label: 'Scopus h-index', value: String(m.scopusHIndex) },
  ]
  const journals = [
    { label: 'Q1', value: m.indexedJournals.q1 },
    { label: 'Q2', value: m.indexedJournals.q2 },
    { label: 'Q3', value: m.indexedJournals.q3 },
  ]
  const conferences = [
    { label: 'A*', value: m.coreConferences.aStar },
    { label: 'A', value: m.coreConferences.a },
    { label: 'B', value: m.coreConferences.b },
    { label: 'C', value: m.coreConferences.c },
  ]

  return (
    <aside className="flex flex-col gap-4 lg:sticky lg:top-24" aria-label="Publication record">
      <section className="flex flex-col gap-5 rounded-xl bg-hero p-5 text-hero-foreground">
        <div className="flex flex-col gap-1">
          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-hero-muted">Publication record</h3>
          <p className="font-serif text-2xl leading-tight">{m.totalPublicationsLabel}</p>
          <p className="text-xs text-hero-muted">Group record led by {pi.name}</p>
        </div>
        <dl className="grid grid-cols-2 gap-4 border-t border-hero-line pt-4">
          {headline.map((h) => (
            <div key={h.label} className="flex flex-col gap-0.5">
              <dt className="text-[0.7rem] leading-tight text-hero-muted">{h.label}</dt>
              <dd className="font-serif text-2xl tabular-nums">{h.value}</dd>
            </div>
          ))}
        </dl>
        {pi.links?.googleScholar && (
          <a
            href={pi.links.googleScholar}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 self-start text-sm text-accent hover:underline hover:underline-offset-4"
          >
            Google Scholar profile
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        )}
      </section>

      <section className="flex flex-col gap-4 rounded-xl border bg-card p-5">
        <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Venue profile</h3>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">Indexed journals</p>
          <ul className="grid grid-cols-3 gap-2">
            {journals.map((j) => (
              <li key={j.label} className="flex flex-col items-center rounded-lg border bg-background py-2">
                <span className="font-serif text-xl tabular-nums">{j.value}</span>
                <span className="font-mono text-xs text-muted-foreground">{j.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">CORE-ranked conferences</p>
          <ul className="grid grid-cols-4 gap-2">
            {conferences.map((c) => (
              <li key={c.label} className="flex flex-col items-center rounded-lg border bg-background py-2">
                <span className="font-serif text-xl tabular-nums">{c.value}</span>
                <span className="font-mono text-xs text-muted-foreground">{c.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </aside>
  )
}

type PublicationsSectionProps = {
  pillar: ResearchPillarTag | null
  onPillarChange: (pillar: ResearchPillarTag | null) => void
}

export function PublicationsSection({ pillar, onPillarChange }: PublicationsSectionProps) {
  return (
    <section id="publications" className="border-t bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-6 lg:grid-cols-[7fr_3fr]">
        <PublicationsBrowser pillar={pillar} onPillarChange={onPillarChange} />
        <MetricsCard />
      </div>
    </section>
  )
}
