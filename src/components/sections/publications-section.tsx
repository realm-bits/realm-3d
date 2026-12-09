import { PublicationsBrowser } from '@/components/sections/publications-browser'
import { Em, Kicker, titleClass } from '@/components/ui/section-heading'
import { publications, researchPillars } from '@/data/realmData'
import type { PillarSet } from '@/lib/realm'
import { reveal } from '@/lib/use-reveal'

const years = publications.map((p) => p.year).filter((y): y is number => y !== null)
const span = years.length > 0 ? `${Math.min(...years)}–${Math.max(...years)}` : ''

type PublicationsSectionProps = {
  pillars: PillarSet
  onPillarsChange: (pillars: PillarSet) => void
}

/**
 * 02 / Publications. The first screen is a window onto the fly-over (every paper is a pin
 * on the terrain); the ranked table follows on a reading band.
 */
export function PublicationsSection({ pillars, onPillarsChange }: PublicationsSectionProps) {
  return (
    <section id="publications" className="relative isolate">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[78svh] bg-[linear-gradient(180deg,transparent_35%,color-mix(in_oklab,var(--background)_85%,transparent)_100%)]"
      />
      <div className="mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-end gap-5 px-6 pt-24 pb-12">
        <p className="terrain-only font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground" {...reveal()}>
          Fly-over · {publications.length} papers · {researchPillars.length} pillars · {span}
        </p>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between" {...reveal(1)}>
          <div className="flex max-w-2xl flex-col gap-5">
            <Kicker index="02">Publications</Kicker>
            <h2 className={titleClass}>
              Recent work <Em>from the lab.</Em>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-foreground/75 text-pretty">
            Every paper is a pin on the map above, placed in its pillar's region. Hover a row to find
            it; the pillars you switched on decide which papers are listed.
          </p>
        </div>
      </div>

      <div className="reading-band border-t py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <PublicationsBrowser pillars={pillars} onPillarsChange={onPillarsChange} />
        </div>
      </div>
    </section>
  )
}
