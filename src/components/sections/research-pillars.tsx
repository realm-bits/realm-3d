import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { PillarDiagram } from '@/components/diagrams'
import { Em, Kicker, pillChip, pillPrimary, titleClass } from '@/components/ui/section-heading'
import { projects, publications, researchPillars, type ResearchPillarTag } from '@/data/realmData'
import type { PillarSet } from '@/lib/realm'
import { reveal } from '@/lib/use-reveal'
import { cn } from '@/lib/utils'

type ResearchPillarsProps = {
  pillars: PillarSet
  onToggle: (tag: ResearchPillarTag) => void
  onBrowsePillar: (tag: ResearchPillarTag) => void
}

function LayerSwitch({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={cn(
        'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border outline-none transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ring/60',
        on ? 'border-accent bg-accent' : 'border-border bg-foreground/8 hover:bg-foreground/12',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-1 size-5 rounded-full shadow-sm transition-transform duration-200',
          on ? 'translate-x-5 bg-accent-foreground' : 'translate-x-0 bg-muted-foreground',
        )}
      />
    </button>
  )
}

/**
 * 01 / Research pillars, built as CONTOUR's "layers": each pillar has a switch that lights
 * its region of the terrain and filters the publications below. Selecting a card (rather
 * than its switch) opens that pillar's architecture in the side panel.
 */
export function ResearchPillars({ pillars, onToggle, onBrowsePillar }: ResearchPillarsProps) {
  const [activeId, setActiveId] = useState<string>(researchPillars[0].id)
  const active = researchPillars.find((p) => p.id === activeId) ?? researchPillars[0]

  const pillarPubs = publications.filter((p) => p.pillarTag === active.tag)
  const pillarProjects = projects.filter((p) => p.pillarTag === active.tag)
  const highlights = [...pillarPubs]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || (b.year ?? 9999) - (a.year ?? 9999))
    .slice(0, 3)

  const toggle = (tag: ResearchPillarTag, id: string) => {
    onToggle(tag)
    if (!pillars.has(tag)) setActiveId(id)
  }

  return (
    <section id="research" className="relative isolate py-24 md:py-36">
      {/* Legibility scrim: the terrain stays bright on the right, calmer behind the copy. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[color-mix(in_oklab,var(--background)_70%,transparent)] lg:bg-[linear-gradient(90deg,color-mix(in_oklab,var(--background)_88%,transparent)_0%,color-mix(in_oklab,var(--background)_70%,transparent)_42%,transparent_75%)]"
      />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[5fr_6fr] lg:gap-14">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-5" {...reveal()}>
            <Kicker index="01">Research pillars</Kicker>
            <h2 className={titleClass}>
              Four tracks, one question: <Em>how do machines come to know?</Em>
            </h2>
            <p className="max-w-md leading-relaxed text-foreground/75 text-pretty">
              Every paper sits on one of four pillars. Switch them on and off: the terrain behind this
              page recolours, and the publications below re-filter.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
              Active pillars · {pillars.size} of {researchPillars.length}
            </p>
            <ul className="flex flex-col gap-3" role="list">
              {researchPillars.map((pillar, index) => {
                const on = pillars.has(pillar.tag)
                const isActive = pillar.id === activeId
                const count = publications.filter((p) => p.pillarTag === pillar.tag).length
                return (
                  <li key={pillar.id} {...reveal(index + 1)}>
                    <div
                      className={cn(
                        'glass group relative flex flex-col gap-3 rounded-2xl p-5 transition-[border-color,transform] duration-200 has-[button[aria-pressed]:focus-visible]:ring-3 has-[button[aria-pressed]:focus-visible]:ring-ring/60',
                        isActive ? 'border-accent/60' : 'hover:border-foreground/25',
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex min-w-0 items-baseline gap-3">
                          <span className="font-mono text-xs text-muted-foreground" aria-hidden="true">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              'size-2 shrink-0 translate-y-[-1px] rounded-full transition-colors',
                              on ? 'bg-accent' : 'bg-muted-foreground/50',
                            )}
                          />
                          <h3 className="min-w-0 text-lg font-medium leading-tight tracking-tight">
                            <button
                              type="button"
                              onClick={() => setActiveId(pillar.id)}
                              aria-pressed={isActive}
                              aria-controls="pillar-detail"
                              className="text-left outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                            >
                              {pillar.title}
                            </button>
                          </h3>
                        </div>
                        {/* Above the card-wide button so the switch stays its own target. */}
                        <span className="relative z-10 flex items-center gap-3">
                          <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground sm:inline">
                            {count} {count === 1 ? 'paper' : 'papers'}
                          </span>
                          <LayerSwitch
                            on={on}
                            label={`Show ${pillar.title} on the map and in publications`}
                            onClick={() => toggle(pillar.tag, pillar.id)}
                          />
                        </span>
                      </div>
                      <p className="pl-7 text-sm leading-relaxed text-muted-foreground">{pillar.summary}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div
          id="pillar-detail"
          aria-live="polite"
          className="glass flex flex-col gap-6 rounded-3xl p-4 md:p-6 lg:sticky lg:top-28"
          {...reveal(2)}
        >
          <PillarDiagram key={active.id} tag={active.tag} className="animate-in fade-in duration-500" />

          <div className="flex flex-col gap-5 px-1 pb-1">
            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
                Pillar architecture
              </p>
              <h3 className="text-2xl font-medium leading-tight tracking-tight">{active.title}</h3>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs text-muted-foreground">Builds on</p>
              <ul className="flex flex-wrap gap-2">
                {active.legacyThemes.map((theme) => (
                  <li key={theme} className="rounded-full border px-3 py-1 text-xs text-foreground/85">
                    {theme}
                  </li>
                ))}
              </ul>
            </div>

            {highlights.length > 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-xs text-muted-foreground">Representative work</p>
                <ul className="flex flex-col gap-2.5">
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

            <div className="flex flex-wrap items-center gap-4 border-t pt-5">
              <button type="button" className={pillPrimary} onClick={() => onBrowsePillar(active.tag)}>
                Browse {pillarPubs.length} {pillarPubs.length === 1 ? 'paper' : 'papers'}
                <span className={pillChip}>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </button>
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
