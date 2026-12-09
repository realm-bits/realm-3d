import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Check, ChevronDown, Code2, Copy, ExternalLink, FileText, Quote, Search, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BibtexDialog } from '@/components/sections/bibtex-dialog'
import { publications, type Publication } from '@/data/realmData'
import { ALL_PILLARS, FORTHCOMING, PILLAR_ORDER, isMember, venueShort, yearLabel, type PillarSet } from '@/lib/realm'
import { terrainStore } from '@/lib/terrain-store'
import { useCopy } from '@/lib/use-copy'
import { cn } from '@/lib/utils'

const INITIAL_VISIBLE = 8
const PRIMARY_VENUE_MIN_COUNT = 2

type Indexed = Publication & { venueLabel: string; yearKey: string; haystack: string }

const indexed: readonly Indexed[] = [...publications]
  .sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      (b.year ?? Number.MAX_SAFE_INTEGER) - (a.year ?? Number.MAX_SAFE_INTEGER) ||
      a.title.localeCompare(b.title),
  )
  .map((p) => {
    const venueLabel = venueShort(p)
    return {
      ...p,
      venueLabel,
      yearKey: yearLabel(p),
      haystack: [p.title, p.venue, venueLabel, p.pillarTag, p.abstract, ...p.authors].join(' ').toLowerCase(),
    }
  })

const yearOptions: string[] = Array.from(new Set(indexed.map((p) => p.yearKey))).sort((a, b) => {
  if (a === FORTHCOMING) return -1
  if (b === FORTHCOMING) return 1
  return Number(b) - Number(a)
})

const venueCounts = indexed.reduce<Map<string, number>>((acc, p) => {
  acc.set(p.venueLabel, (acc.get(p.venueLabel) ?? 0) + 1)
  return acc
}, new Map())

const venueOptions = [...venueCounts.entries()]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([label, count]) => ({ label, count }))
const primaryVenues = venueOptions.filter((v) => v.count >= PRIMARY_VENUE_MIN_COUNT)
const secondaryVenues = venueOptions.filter((v) => v.count < PRIMARY_VENUE_MIN_COUNT)

type FilterPillProps = {
  label: string
  active: boolean
  onClick: () => void
  count?: number
}

function FilterPill({ label, active, onClick, count }: FilterPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/60',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-transparent text-muted-foreground hover:border-foreground/30 hover:text-foreground',
      )}
    >
      {label}
      {count !== undefined && (
        <span className={cn('font-mono text-[0.65rem]', active ? 'opacity-70' : 'opacity-60')}>{count}</span>
      )}
    </button>
  )
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start" role="group" aria-label={`Filter by ${label.toLowerCase()}`}>
      <span className="w-16 shrink-0 pt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}

function rankLabel(p: Publication): string | null {
  if (p.coreRank) return `CORE ${p.coreRank}`
  if (p.quartile) return p.quartile
  return null
}

type PublicationsBrowserProps = {
  pillars: PillarSet
  onPillarsChange: (pillars: PillarSet) => void
}

export function PublicationsBrowser({ pillars, onPillarsChange }: PublicationsBrowserProps) {
  const [query, setQuery] = useState('')
  const [year, setYear] = useState<string | null>(null)
  const [venue, setVenue] = useState<string | null>(null)
  const [showAllVenues, setShowAllVenues] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [citing, setCiting] = useState<Publication | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const { copiedKey, copy } = useCopy()

  const allPillarsOn = pillars.size === ALL_PILLARS.size

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return indexed.filter((p) => {
      if (year !== null && p.yearKey !== year) return false
      if (venue !== null && p.venueLabel !== venue) return false
      if (!pillars.has(p.pillarTag)) return false
      return terms.every((t) => p.haystack.includes(t))
    })
  }, [query, year, venue, pillars])

  const hasFilters = query !== '' || year !== null || venue !== null || !allPillarsOn
  const visible = expanded || hasFilters ? filtered : filtered.slice(0, INITIAL_VISIBLE)
  const hiddenCount = filtered.length - visible.length

  // Keep the terrain in step: filtered papers stay lit, the hovered (or top) one pulses.
  const activeId =
    (hoverId && filtered.some((p) => p.id === hoverId) ? hoverId : null) ?? focusId ?? filtered[0]?.id ?? null
  useEffect(() => {
    terrainStore.set({ visiblePubIds: new Set(filtered.map((p) => p.id)) })
  }, [filtered])
  useEffect(() => {
    terrainStore.set({ activePubId: activeId })
  }, [activeId])

  const togglePillar = (tag: (typeof PILLAR_ORDER)[number]) => {
    const next = new Set(pillars)
    if (next.has(tag)) next.delete(tag)
    else next.add(tag)
    onPillarsChange(next)
  }

  const clearFilters = useCallback(() => {
    setQuery('')
    setYear(null)
    setVenue(null)
    onPillarsChange(ALL_PILLARS)
  }, [onPillarsChange])

  // Links elsewhere on the page (news, pillars, projects) point at #pub-<id>.
  // Make sure the target is rendered — clear filters and expand — then scroll to it.
  const focusPublication = useCallback(
    (id: string) => {
      if (!indexed.some((p) => p.id === id)) return
      clearFilters()
      setExpanded(true)
      setFocusId(id)
    },
    [clearFilters],
  )

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const anchor = (e.target as Element | null)?.closest?.('a[href^="#pub-"]')
      if (!anchor) return
      e.preventDefault()
      const id = anchor.getAttribute('href')!.slice('#pub-'.length)
      history.replaceState(null, '', `#pub-${id}`)
      focusPublication(id)
    }
    document.addEventListener('click', onClick)
    if (window.location.hash.startsWith('#pub-')) {
      focusPublication(window.location.hash.slice('#pub-'.length))
    }
    return () => document.removeEventListener('click', onClick)
  }, [focusPublication])

  useEffect(() => {
    if (!focusId) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(`pub-${focusId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
    const timer = window.setTimeout(() => setFocusId(null), 2400)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [focusId])

  const venueList =
    showAllVenues || (venue !== null && secondaryVenues.some((v) => v.label === venue)) ? venueOptions : primaryVenues

  return (
    <div className="flex flex-col gap-6">
      <div className="glass flex flex-col gap-4 rounded-2xl p-4 md:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="publication-search" className="sr-only">
            Search publications
          </label>
          <Input
            id="publication-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, venue, or keyword"
            className="h-11 rounded-full bg-background/60 pl-10"
            autoComplete="off"
          />
        </div>

        <div className="flex flex-col gap-3">
          <FilterRow label="Pillars">
            <FilterPill label="All" active={allPillarsOn} onClick={() => onPillarsChange(ALL_PILLARS)} />
            {PILLAR_ORDER.map((tag) => (
              <FilterPill key={tag} label={tag} active={!allPillarsOn && pillars.has(tag)} onClick={() => togglePillar(tag)} />
            ))}
          </FilterRow>
          <FilterRow label="Year">
            <FilterPill label="All" active={year === null} onClick={() => setYear(null)} />
            {yearOptions.map((y) => (
              <FilterPill key={y} label={y} active={year === y} onClick={() => setYear(y)} />
            ))}
          </FilterRow>
          <FilterRow label="Venue">
            <FilterPill label="All" active={venue === null} onClick={() => setVenue(null)} />
            {venueList.map((v) => (
              <FilterPill key={v.label} label={v.label} count={v.count} active={venue === v.label} onClick={() => setVenue(v.label)} />
            ))}
            {secondaryVenues.length > 0 && venueList.length !== venueOptions.length && (
              <button
                type="button"
                onClick={() => setShowAllVenues(true)}
                className="h-8 rounded-full px-2 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                +{secondaryVenues.length} more
              </button>
            )}
            {showAllVenues && (
              <button
                type="button"
                onClick={() => setShowAllVenues(false)}
                className="h-8 rounded-full px-2 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Fewer
              </button>
            )}
          </FilterRow>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        <p aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'paper' : 'papers'}
          {hasFilters && ` of ${indexed.length}`}
        </p>
        {hasFilters && (
          <Button variant="ghost" size="sm" className="font-mono uppercase tracking-[0.14em]" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>

      {pillars.size === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed py-16 text-center">
          <p className="text-lg">Switch on at least one pillar to see its papers.</p>
          <Button variant="outline" size="lg" className="h-10 rounded-full px-5" onClick={() => onPillarsChange(ALL_PILLARS)}>
            Switch all pillars on
          </Button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed py-16 text-center">
          <p className="text-lg">No papers match</p>
          <p className="text-sm text-muted-foreground">Try a different search or clear the filters.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border bg-card">
          <div
            aria-hidden="true"
            className="hidden grid-cols-[3.25rem_1fr_4.5rem_7.5rem_5.5rem] gap-4 border-b px-5 py-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground md:grid"
          >
            <span>#</span>
            <span>Paper</span>
            <span>Year</span>
            <span>Venue</span>
            <span>Rank</span>
          </div>
          <ol className="flex flex-col divide-y">
            {visible.map((p, index) => {
              const isActive = p.id === activeId
              const rank = rankLabel(p)
              return (
                <li
                  key={p.id}
                  id={`pub-${p.id}`}
                  onMouseEnter={() => setHoverId(p.id)}
                  onFocus={() => setHoverId(p.id)}
                  className={cn(
                    'relative grid scroll-mt-28 grid-cols-1 gap-3 px-5 py-5 transition-colors duration-300 md:grid-cols-[3.25rem_1fr_4.5rem_7.5rem_5.5rem] md:gap-4 md:py-6',
                    focusId === p.id ? 'bg-accent/15' : isActive ? 'bg-foreground/[0.035]' : 'hover:bg-foreground/[0.03]',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-y-0 left-0 w-0.5 bg-accent transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                  <span
                    className={cn(
                      'hidden items-center gap-1.5 self-start pt-1 font-mono text-xs md:flex',
                      isActive ? 'text-accent' : 'text-muted-foreground',
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                    <span
                      aria-hidden="true"
                      className={cn('size-1.5 rounded-full', isActive ? 'bg-accent' : 'border border-muted-foreground/60')}
                    />
                  </span>

                  <div className="flex min-w-0 flex-col gap-2.5">
                    {/* Compact meta line for phones, where the side columns collapse. */}
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground md:hidden">
                      <span className={isActive ? 'text-accent' : undefined}>{String(index + 1).padStart(2, '0')}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-foreground/90">{p.venueLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{p.yearKey}</span>
                      {rank && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{rank}</span>
                        </>
                      )}
                    </p>
                    <h3 className="text-lg leading-snug font-medium tracking-tight text-pretty">
                      {p.featured && (
                        <Star className="mr-1.5 inline size-3.5 -translate-y-0.5 fill-accent text-accent" aria-label="Featured" />
                      )}
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.authors.map((author, i) => (
                        <span key={`${author}-${i}`}>
                          <span className={cn(isMember(author) && 'font-medium text-foreground')}>{author}</span>
                          {i < p.authors.length - 1 && ', '}
                        </span>
                      ))}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      <span className="italic">{p.venue}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em]">{p.pillarTag}</span>
                    </p>

                    <details className="group text-sm">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
                        <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
                        Abstract
                      </summary>
                      <p className="mt-2 max-w-prose leading-relaxed text-foreground/75">{p.abstract}</p>
                    </details>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {p.pdfUrl && (
                        <Button
                          variant="outline"
                          size="xs"
                          className="rounded-full"
                          nativeButton={false}
                          render={<a href={p.pdfUrl} target="_blank" rel="noopener noreferrer" aria-label={`PDF of ${p.title}`} />}
                        >
                          <FileText data-icon="inline-start" />
                          PDF
                        </Button>
                      )}
                      {p.pageUrl && (
                        <Button
                          variant="outline"
                          size="xs"
                          className="rounded-full"
                          nativeButton={false}
                          render={
                            <a href={p.pageUrl} target="_blank" rel="noopener noreferrer" aria-label={`Publisher page for ${p.title}`} />
                          }
                        >
                          <ExternalLink data-icon="inline-start" />
                          Paper
                        </Button>
                      )}
                      {p.codeUrl && (
                        <Button
                          variant="outline"
                          size="xs"
                          className="rounded-full"
                          nativeButton={false}
                          render={<a href={p.codeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${p.title}`} />}
                        >
                          <Code2 data-icon="inline-start" />
                          Code
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="xs"
                        className="rounded-full"
                        onClick={() => copy(p.id, p.bibtex)}
                        aria-label={`Copy BibTeX citation for ${p.title}`}
                      >
                        {copiedKey === p.id ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
                        {copiedKey === p.id ? 'Copied' : 'BibTeX'}
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        className="rounded-full"
                        onClick={() => setCiting(p)}
                        aria-label={`View BibTeX citation for ${p.title}`}
                      >
                        <Quote data-icon="inline-start" />
                        Cite
                      </Button>
                    </div>
                  </div>

                  <span className="hidden self-start pt-1 font-mono text-sm tabular-nums md:block">{p.yearKey}</span>
                  <span className="hidden self-start pt-1 font-mono text-sm break-words md:block">{p.venueLabel}</span>
                  <span className="hidden self-start pt-0.5 md:block">
                    {rank ? (
                      <span
                        className="inline-flex rounded-full border px-2 py-0.5 font-mono text-[0.68rem] whitespace-nowrap"
                        title={p.coreRank ? 'CORE conference ranking' : 'Journal quartile'}
                      >
                        {rank}
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-muted-foreground">—</span>
                    )}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      )}

      {hiddenCount > 0 && (
        <Button variant="outline" size="lg" className="h-11 self-center rounded-full px-5" onClick={() => setExpanded(true)}>
          Show all {filtered.length} papers
          <ChevronDown data-icon="inline-end" aria-hidden="true" />
        </Button>
      )}

      <p className="sr-only" aria-live="polite">
        {copiedKey ? 'BibTeX copied to clipboard' : ''}
      </p>

      <BibtexDialog publication={citing} onOpenChange={(open) => !open && setCiting(null)} />
    </div>
  )
}
