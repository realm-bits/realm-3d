import { Building2, CalendarRange, GraduationCap } from 'lucide-react'
import { PillarDiagram } from '@/components/diagrams'
import { Badge } from '@/components/ui/badge'
import { labMetadata, projects, publications } from '@/data/realmData'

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

export function Projects() {
  return (
    <section id="projects" className="border-t bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Ongoing Projects
            </p>
            <h2 className="font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
              Sponsored research, <span className="italic">in production settings</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">
            Funded collaborations with government agencies and industry partners.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
          {projects.map((project) => {
            const related = publications.filter((p) => p.projectId === project.id)
            return (
              <li key={project.id} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg hover:shadow-primary/5">
                  <PillarDiagram
                    tag={project.pillarTag}
                    className="rounded-none border-0 border-b"
                  />
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-accent text-accent-foreground">Ongoing</Badge>
                      <Badge variant="outline">{project.pillarTag}</Badge>
                    </div>
                    <h3 className="font-serif text-xl leading-snug text-pretty">{project.title}</h3>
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
                        <dd className="text-muted-foreground">{project.duration}</dd>
                      </div>
                    </dl>
                    <ul className="flex flex-wrap gap-1.5" aria-label="Research areas">
                      {project.areas.map((area) => (
                        <li
                          key={area}
                          className="rounded-full border bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground"
                        >
                          {areaLabel(area)}
                        </li>
                      ))}
                    </ul>
                    {related.length > 0 && (
                      <div className="mt-auto flex flex-col gap-2 border-t pt-4">
                        <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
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

        <div id="collaborations" className="flex flex-col gap-5 rounded-xl border bg-card p-6 md:p-8">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Collaborations
            </p>
            <p className="text-sm text-muted-foreground">
              Academic and industry partners we work with.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5" role="list">
            {labMetadata.collaborations.map((c) => (
              <li key={c.id} className="flex flex-col gap-2 rounded-lg border bg-background p-4">
                <span className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {c.type === 'academic' ? (
                    <GraduationCap className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Building2 className="size-3.5" aria-hidden="true" />
                  )}
                  {c.type}
                </span>
                <span className="font-serif text-lg leading-tight">{c.name}</span>
                {c.focusAreas && c.focusAreas.length > 0 && (
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {c.focusAreas.join(' · ')}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
