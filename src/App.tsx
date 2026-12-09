import { useCallback, useEffect, useState } from 'react'
import { Hero } from '@/components/sections/hero'
import { JoinContact } from '@/components/sections/join-contact'
import { News } from '@/components/sections/news'
import { Projects } from '@/components/sections/projects'
import { PublicationsSection } from '@/components/sections/publications-section'
import { ResearchPillars } from '@/components/sections/research-pillars'
import { SiteFooter } from '@/components/sections/site-footer'
import { SiteHeader } from '@/components/sections/site-header'
import { TeamRoster } from '@/components/sections/team-roster'
import { TerrainLayer } from '@/components/three/terrain-layer'
import type { ResearchPillarTag } from '@/data/realmData'
import { ALL_PILLARS, PILLAR_ORDER, type PillarSet } from '@/lib/realm'
import { terrainStore } from '@/lib/terrain-store'
import { useRevealOnScroll } from '@/lib/use-reveal'

export function App() {
  // Pillars work like CONTOUR's layers: several can be on at once. They recolour the
  // terrain and filter the publications table.
  const [pillars, setPillars] = useState<PillarSet>(ALL_PILLARS)

  useEffect(() => {
    terrainStore.set({ layers: PILLAR_ORDER.map((tag) => pillars.has(tag)) })
  }, [pillars])

  useRevealOnScroll()

  const togglePillar = useCallback((tag: ResearchPillarTag) => {
    setPillars((prev) => {
      const next = new Set(prev)
      if (next.has(tag)) next.delete(tag)
      else next.add(tag)
      return next
    })
  }, [])

  const browsePillar = useCallback((tag: ResearchPillarTag) => {
    setPillars(new Set([tag]))
    document.getElementById('publications')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <TerrainLayer />
      <SiteHeader />
      <main id="main" className="relative z-10">
        <Hero />
        <ResearchPillars pillars={pillars} onToggle={togglePillar} onBrowsePillar={browsePillar} />
        <PublicationsSection pillars={pillars} onPillarsChange={setPillars} />
        <Projects />
        <TeamRoster />
        <News />
        <JoinContact />
      </main>
      <SiteFooter />
    </>
  )
}
