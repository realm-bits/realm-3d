import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PillarDiagram } from '@/components/diagrams'
import { Button } from '@/components/ui/button'
import {
  projects,
  publications,
  researchPillars,
  type ResearchPillarTag,
} from '@/data/realmData'
import { cn } from '@/lib/utils'

type ResearchPillarsProps = {
  onBrowsePillar: (tag: ResearchPillarTag) => void
}

export function ResearchPillars({ onBrowsePillar }: ResearchPillarsProps) {
  const [activeId, setActiveId] = useState<string>(researchPillars[0].id)
  const active = researchPillars.find((p) => p.id === activeId) ?? researchPillars[0]

  const pillarPubs = publications.filter((p) => p.pillarTag === active.tag)
  const pillarProjects = projects.filter((p) => p.pillarTag === active.tag)
  const highlights = [...pillarPubs]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || (b.year ?? 9999) - (a.year ?? 9999))
    .slice(0, 3)

  return (
    <section id="research" className="bg-background py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Research Pillars
            </p>
            <h2 className="font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
              Four tracks, one question: <span className="italic">how do machines come to know?</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">
            Select a pillar to see its architecture, themes, and the papers behind it.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" role="list">
          {researchPillars.map((pillar, index) => {
            const isActive = pillar.id === activeId
            const count = publications.filter((p) => p.pillarTag === pillar.tag).length
            return (
              <li key={pillar.id} className="flex">
                <div
                  className={cn(
                    'group relative flex w-full flex-col gap-5 rounded-xl border p-6 transition-all duration-300 has-[button:focus-visible]:ring-3 has-[button:focus-visible]:ring-ring/60',
                    isActive
                      ? 'border-primary bg-primary text-primary-foreground shadow-xl shadow-primary/15'
                      : 'border-border bg-card text-card-foreground hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg hover:shadow-primary/5',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'flex size-10 items-center justify-center rounded-lg border font-mono text-sm transition-colors',
                        isActive
                          ? 'border-accent/40 bg-accent text-accent-foreground'
                          : 'border-border bg-secondary text-foreground',
                      )}
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={cn(
                        'size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                        isActive ? 'text-accent' : 'text-muted-foreground',
                      )}
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <h3 className="font-serif text-2xl leading-tight text-balance">
                      <button
                        type="button"
                        onClick={() => setActiveId(pillar.id)}
                        aria-pressed={isActive}
                        aria-controls="pillar-detail"
                        className="text-left outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']"
                      >
                        {pillar.title}
                      </button>
                    </h3>
                    <p
                      className={cn(
                        'text-sm leading-relaxed',
                        isActive ? 'text-primary-foreground/75' : 'text-muted-foreground',
                      )}
                    >
                      {pillar.summary}
                    </p>
                  </div>

                  <p
                    className={cn(
                      'mt-auto font-mono text-xs',
                      isActive ? 'text-accent' : 'text-muted-foreground',
                    )}
                  >
                    {count} {count === 1 ? 'paper' : 'papers'}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

        <div
          id="pillar-detail"
          aria-live="polite"
          className="grid grid-cols-1 items-start gap-8 rounded-2xl border bg-card p-4 md:p-6 lg:grid-cols-[7fr_5fr]"
        >
          <PillarDiagram key={active.id} tag={active.tag} className="animate-in fade-in duration-500" />

          <div className="flex flex-col gap-6 p-2">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Pillar architecture
              </p>
              <h3 className="font-serif text-3xl leading-tight">{active.title}</h3>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs text-muted-foreground">Builds on</p>
              <ul className="flex flex-wrap gap-2">
                {active.legacyThemes.map((theme) => (
                  <li
                    key={theme}
                    className="rounded-full border bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                  >
                    {theme}
                  </li>
                ))}
              </ul>
            </div>

            {highlights.length > 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-xs text-muted-foreground">Representative work</p>
                <ul className="flex flex-col gap-3">
                  {highlights.map((p) => (
                    <li key={p.id} className="flex gap-3 text-sm leading-snug">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <a href={`#pub-${p.id}`} className="hover:underline hover:underline-offset-4">
                        {p.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 border-t pt-5">
              <Button size="lg" className="h-10 px-4" onClick={() => onBrowsePillar(active.tag)}>
                Browse {pillarPubs.length} {pillarPubs.length === 1 ? 'paper' : 'papers'}
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
              {pillarProjects.length > 0 && (
                <a href="#projects" className="text-sm text-muted-foreground hover:text-foreground">
                  {pillarProjects.length} ongoing {pillarProjects.length === 1 ? 'project' : 'projects'}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
