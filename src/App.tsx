import { useCallback, useState } from 'react'
import { Hero } from '@/components/sections/hero'
import { JoinContact } from '@/components/sections/join-contact'
import { News } from '@/components/sections/news'
import { Projects } from '@/components/sections/projects'
import { PublicationsSection } from '@/components/sections/publications-section'
import { ResearchPillars } from '@/components/sections/research-pillars'
import { SiteFooter } from '@/components/sections/site-footer'
import { SiteHeader } from '@/components/sections/site-header'
import { TeamRoster } from '@/components/sections/team-roster'
import type { ResearchPillarTag } from '@/data/realmData'

export function App() {
  const [pillar, setPillar] = useState<ResearchPillarTag | null>(null)

  const browsePillar = useCallback((tag: ResearchPillarTag) => {
    setPillar(tag)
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
      <SiteHeader />
      <main id="main">
        <Hero />
        <ResearchPillars onBrowsePillar={browsePillar} />
        <Projects />
        <PublicationsSection pillar={pillar} onPillarChange={setPillar} />
        <TeamRoster />
        <News />
        <JoinContact />
      </main>
      <SiteFooter />
    </>
  )
}
