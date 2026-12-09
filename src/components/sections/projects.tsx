import { ArrowUpRight, Building2, CalendarRange } from 'lucide-react'
import { PillarDiagram } from '@/components/diagrams'
import { CountUp } from '@/components/ui/count-up'
import { Em, Kicker, titleClass } from '@/components/ui/section-heading'
import { labMetadata, projects, publications } from '@/data/realmData'
import { principalInvestigator } from '@/lib/realm'
import { reveal } from '@/lib/use-reveal'

const AREA_LABELS: Record<string, string> = {
  cybersecurity: 'Cybersecurity',
  'trustworthy-cost-efficient-ai': 'Trustworthy & Cost-Efficient AI',
  'enterprise-feedback-analytics': 'Enterprise Feedback Analytics',
  'natural-language-processing': 'Natural-Language Processing',
}

function areaLabel(slug: string): string {
  return (
    AREA_LABELS[slug] ??
    slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
  )
}

/** Project summaries still marked as drafts are not shown publicly. */
function isDraftSummary(summary: string): boolean {
  return /draft placeholder/i.test(summary)
}

/** CONTOUR-style stat cards, from the PI's record (labelled as such). */
function RecordStats() {
  const pi = principalInvestigator
  const m = pi?.metrics
  if (!pi || !m) return null
  const stats = [
    { value: m.googleScholarCitations, label: 'Google Scholar citations' },
    { value: m.googleScholarHIndex, label: 'Google Scholar h-index' },
    { value: m.indexedJournals.q1, label: 'Q1 journal papers' },
    { value: m.coreConferences.aStar, label: 'CORE A* conference papers' },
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
    <div className="flex flex-col gap-4">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label={`Publication record of ${pi.name}`}>
        {stats.map((s, i) => (
          <div key={s.label} className="glass flex flex-col-reverse justify-end gap-3 rounded-2xl p-5 md:p-6" {...reveal(i)}>
            <dt className="text-sm leading-snug text-muted-foreground">{s.label}</dt>
            <dd className="text-4xl font-medium tracking-[-0.04em] md:text-5xl">
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>
          Record of {pi.name}, {m.totalPublicationsLabel} · Scopus {m.scopusCitations.toLocaleString('en-US')} citations,
          h-index {m.scopusHIndex}
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <span>
            Journals{' '}
            {journals.map((j) => (
              <span key={j.label} className="ml-1.5 text-foreground/85">
                {j.label} {j.value}
              </span>
            ))}
          </span>
          <span>
            CORE{' '}
            {conferences.map((c) => (
              <span key={c.label} className="ml-1.5 text-foreground/85">
                {c.label} {c.value}
              </span>
            ))}
          </span>
        </p>
      </div>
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
    </div>
  )
}

/** 03 / In the field: the record, the funded projects and the partners. */
export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-36">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" {...reveal()}>
          <div className="flex max-w-2xl flex-col gap-5">
            <Kicker index="03">In the field</Kicker>
            <h2 className={titleClass}>
              Sponsored research, <Em>in production settings.</Em>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-foreground/75 text-pretty">
            Funded collaborations with government agencies and industry partners.
          </p>
        </div>

        <RecordStats />

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" role="list">
          {projects.map((project, i) => {
            const related = publications.filter((p) => p.projectId === project.id)
            return (
              <li key={project.id} className="flex" {...reveal(i)}>
                <article className="glass flex w-full flex-col overflow-hidden rounded-2xl transition-[border-color] duration-200 hover:border-foreground/25">
                  <PillarDiagram tag={project.pillarTag} className="rounded-none border-0 border-b" />
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <p className="flex flex-wrap items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.14em]">
                      <span className="text-accent">Ongoing</span>
                      <span className="text-muted-foreground" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-muted-foreground">{project.pillarTag}</span>
                    </p>
                    <h3 className="text-lg font-medium leading-snug tracking-tight text-pretty">{project.title}</h3>
                    {!isDraftSummary(project.summary) && (
                      <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                    )}
                    <dl className="flex flex-col gap-2 text-sm">
                      <div className="flex items-start gap-2">
                        <dt className="sr-only">Sponsor</dt>
                        <Building2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                        <dd>{project.agency}</dd>
                      </div>
                      <div className="flex items-start gap-2">
                        <dt className="sr-only">Duration</dt>
                        <CalendarRange className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                        <dd className="font-mono text-xs leading-5 text-muted-foreground">{project.duration}</dd>
                      </div>
                    </dl>
                    <ul className="flex flex-wrap gap-1.5" aria-label="Research areas">
                      {project.areas.map((area) => (
                        <li key={area} className="rounded-full border px-2.5 py-0.5 text-xs text-foreground/85">
                          {areaLabel(area)}
                        </li>
                      ))}
                    </ul>
                    {related.length > 0 && (
                      <div className="mt-auto flex flex-col gap-2 border-t pt-4">
                        <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
                          Outputs · {related.length} {related.length === 1 ? 'paper' : 'papers'}
                        </p>
                        <ul className="flex flex-col gap-1.5">
                          {related.map((p) => (
                            <li key={p.id} className="text-sm leading-snug">
                              <a href={`#pub-${p.id}`} className="hover:underline hover:underline-offset-4">
                                {p.title.split(':')[0]}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              </li>
            )
          })}
        </ul>

        <div id="collaborations" className="flex scroll-mt-28 flex-col gap-6 border-t pt-10" {...reveal()}>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
            Collaborations · academic and industry partners we work with
          </p>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-3 lg:grid-cols-5" role="list">
            {labMetadata.collaborations.map((c, i) => (
              <li key={c.id} className="flex min-h-28 flex-col justify-between gap-3 bg-background/85 p-5">
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">{c.type}</span>
                {/* Typographic wordmarks: no partner logo files are on record. */}
                <span
                  className={
                    i % 2 === 0
                      ? 'text-lg font-semibold leading-tight tracking-tight'
                      : 'font-serif text-xl leading-tight italic'
                  }
                >
                  {c.name}
                </span>
              </li>
            ))}
          </ul>
          {labMetadata.collaborations
            .filter((c) => c.focusAreas && c.focusAreas.length > 0)
            .map((c) => (
              <p key={c.id} className="text-sm text-muted-foreground">
                <span className="text-foreground">{c.name}</span> — {c.focusAreas!.join(' · ')}
              </p>
            ))}
        </div>
      </div>
    </section>
  )
}
