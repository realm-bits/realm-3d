import { ArrowRight } from 'lucide-react'
import { pillChip, pillOutline, pillPrimary } from '@/components/ui/section-heading'
import { labMetadata, publications, researchPillars } from '@/data/realmData'
import { CAMPUS_COORDS, assetUrl, principalInvestigator } from '@/lib/realm'
import { reveal } from '@/lib/use-reveal'

/** Shown only when WebGL is unavailable (html[data-terrain="off"]). */
const HERO_FALLBACK = assetUrl('images/bits-pilani-clock-tower.webp')

const [acronymLead, ...nameRest] = labMetadata.name
  .replace(/^.*\((.*)\)$/, '$1')
  .split(' and ')

const publicationLabel = principalInvestigator?.metrics?.totalPublicationsLabel ?? `${publications.length} papers`

const stats = [
  { label: 'Research pillars', value: `${researchPillars.length} tracks` },
  { label: 'Publication record', value: publicationLabel },
  { label: 'Based in', value: labMetadata.location.replace(/, India$/, '') },
]

/** Decorative terrain readout; the engine fills the data-hud cells as the pointer moves. */
function TerrainHud() {
  const rows: Array<[string, string, string | null]> = [
    ['LAT', CAMPUS_COORDS.lat, null],
    ['LON', CAMPUS_COORDS.lon, null],
    ['X', '0.00', 'x'],
    ['Y', '0.00', 'y'],
    ['H', '0.00', 'h'],
    ['VIEW', 'PLAN', 'view'],
  ]
  return (
    <dl
      aria-hidden="true"
      className="terrain-only absolute top-28 right-6 hidden grid-cols-[3rem_auto] gap-x-3 gap-y-0.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground lg:grid"
    >
      {rows.map(([k, v, key]) => (
        <div key={k} className="contents">
          <dt>{k}</dt>
          <dd className="text-foreground/85 tabular-nums" data-hud={key ?? undefined}>
            {v}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-dvh flex-col overflow-hidden text-foreground">
      {/* No-WebGL fallback: the campus photo under a navy tint (the previous hero). */}
      <div aria-hidden="true" className="terrain-fallback pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat grayscale-[35%]"
          style={{ backgroundImage: `url("${HERO_FALLBACK}")` }}
        />
        <div className="absolute inset-0 bg-[rgba(15,23,42,0.8)]" />
        <div className="hero-grid absolute inset-0" />
      </div>
      {/* Legibility scrim over the terrain, strongest behind the headline. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_0%,color-mix(in_oklab,var(--background)_45%,transparent)_35%,color-mix(in_oklab,var(--background)_45%,transparent)_85%,transparent_100%)] md:bg-[radial-gradient(ellipse_75%_65%_at_22%_58%,color-mix(in_oklab,var(--background)_78%,transparent)_20%,transparent_78%)]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col">
        <TerrainHud />

        <div className="flex flex-1 flex-col justify-center gap-8 px-6 pt-36 pb-16 md:pt-40">
          <div className="flex" {...reveal()}>
            <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-foreground/90">
              <span className="text-accent" aria-hidden="true">
                ✳
              </span>
              {publicationLabel} · {researchPillars.length} research pillars
            </span>
          </div>

          <h1
            className="max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.045em] text-balance sm:text-6xl md:text-7xl lg:text-8xl"
            {...reveal(1)}
          >
            {acronymLead}{' '}
            <em className="font-serif font-normal italic tracking-[-0.01em] text-accent">&amp;</em>{' '}
            {nameRest.join(' and ')}
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-foreground/80 text-pretty" {...reveal(2)}>
            {labMetadata.tagline} We study how machines reason, ground what they know, and scale
            reliably — across language, vision, and production ML systems.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row" {...reveal(3)}>
            <a href="#publications" className={pillPrimary}>
              Explore publications
              <span className={pillChip}>
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </a>
            <a href="#research" className={pillOutline}>
              Research pillars
            </a>
          </div>

          <dl className="mt-4 grid max-w-3xl grid-cols-1 gap-5 border-t border-border pt-6 sm:grid-cols-3" {...reveal(4)}>
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">{s.label}</dt>
                <dd className="text-xl tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex items-center justify-between gap-4 px-6 pb-6 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
          <span className="flex items-center gap-3">
            <span className="h-px w-10 bg-muted-foreground/60" aria-hidden="true" />
            Scroll to explore the field
          </span>
          <span className="hidden text-right sm:inline">
            {labMetadata.institution} · Dept. of CSIS
          </span>
        </div>
      </div>
    </section>
  )
}
