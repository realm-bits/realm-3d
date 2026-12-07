import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  Check,
  ChevronDown,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Quote,
  Search,
  Star,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BibtexDialog } from '@/components/sections/bibtex-dialog'
import { publications, type Publication, type ResearchPillarTag } from '@/data/realmData'
import { FORTHCOMING, PILLAR_ORDER, isMember, venueShort, yearLabel } from '@/lib/realm'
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
      haystack: [p.title, p.venue, venueLabel, p.pillarTag, p.abstract, ...p.authors]
        .join(' ')
        .toLowerCase(),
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
        'inline-flex h-7 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground',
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
      <span className="w-14 shrink-0 pt-1.5 text-xs text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}

type PublicationsBrowserProps = {
  pillar: ResearchPillarTag | null
  onPillarChange: (pillar: ResearchPillarTag | null) => void
}

export function PublicationsBrowser({ pillar, onPillarChange }: PublicationsBrowserProps) {
  const [query, setQuery] = useState('')
  const [year, setYear] = useState<string | null>(null)
  const [venue, setVenue] = useState<string | null>(null)
  const [showAllVenues, setShowAllVenues] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [citing, setCiting] = useState<Publication | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const { copiedKey, copy } = useCopy()

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return indexed.filter((p) => {
      if (year !== null && p.yearKey !== year) return false
      if (venue !== null && p.venueLabel !== venue) return false
      if (pillar !== null && p.pillarTag !== pillar) return false
      return terms.every((t) => p.haystack.includes(t))
    })
  }, [query, year, venue, pillar])

  const hasFilters = query !== '' || year !== null || venue !== null || pillar !== null
  const visible = expanded || hasFilters ? filtered : filtered.slice(0, INITIAL_VISIBLE)
  const hiddenCount = filtered.length - visible.length

  const clearFilters = useCallback(() => {
    setQuery('')
    setYear(null)
    setVenue(null)
    onPillarChange(null)
  }, [onPillarChange])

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

  const venueList = showAllVenues || (venue !== null && secondaryVenues.some((v) => v.label === venue))
    ? venueOptions
    : primaryVenues

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Selected Publications
        </p>
        <h2 className="font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
          Recent work from the lab
        </h2>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border bg-card p-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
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
            className="h-10 pl-9"
            autoComplete="off"
          />
        </div>

        <div className="flex flex-col gap-3">
          <FilterRow label="Pillar">
            <FilterPill label="All" active={pillar === null} onClick={() => onPillarChange(null)} />
            {PILLAR_ORDER.map((tag) => (
              <FilterPill key={tag} label={tag} active={pillar === tag} onClick={() => onPillarChange(tag)} />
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
              <FilterPill
                key={v.label}
                label={v.label}
                count={v.count}
                active={venue === v.label}
                onClick={() => setVenue(v.label)}
              />
            ))}
            {secondaryVenues.length > 0 && venueList.length !== venueOptions.length && (
              <button
                type="button"
                onClick={() => setShowAllVenues(true)}
                className="h-7 rounded-full px-2 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                +{secondaryVenues.length} more
              </button>
            )}
            {showAllVenues && (
              <button
                type="button"
                onClick={() => setShowAllVenues(false)}
                className="h-7 rounded-full px-2 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Fewer
              </button>
            )}
          </FilterRow>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'paper' : 'papers'}
          {hasFilters && ` of ${indexed.length}`}
        </p>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed py-16 text-center">
          <p className="font-serif text-xl">No papers match</p>
          <p className="text-sm text-muted-foreground">Try a different search or clear the filters.</p>
        </div>
      ) : (
        <ol className="flex flex-col divide-y rounded-xl border bg-card">
          {visible.map((p) => (
            <li
              key={p.id}
              id={`pub-${p.id}`}
              className={cn(
                'flex scroll-mt-24 flex-col gap-3 p-5 transition-colors duration-700 md:p-6',
                focusId === p.id ? 'bg-accent/20' : 'hover:bg-secondary/40',
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-primary font-mono tracking-wide text-primary-foreground">{p.venueLabel}</Badge>
                <span className="text-xs text-muted-foreground">{p.yearKey}</span>
                <span className="text-xs text-muted-foreground" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-muted-foreground">{p.pillarTag}</span>
                {p.coreRank && (
                  <Badge variant="outline" title="CORE conference ranking">
                    CORE {p.coreRank}
                  </Badge>
                )}
                {p.quartile && (
                  <Badge variant="outline" title="Journal quartile">
                    {p.quartile}
                  </Badge>
                )}
                {p.featured && (
                  <Badge className="bg-accent text-accent-foreground">
                    <Star aria-hidden="true" data-icon="inline-start" />
                    Featured
                  </Badge>
                )}
              </div>
              <h3 className="font-serif text-xl leading-snug text-pretty">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {p.authors.map((author, i) => (
                  <span key={`${author}-${i}`}>
                    <span className={cn(isMember(author) && 'font-medium text-foreground')}>{author}</span>
                    {i < p.authors.length - 1 && ', '}
                  </span>
                ))}
              </p>
              <p className="text-xs italic text-muted-foreground">{p.venue}</p>

              <details className="group text-sm">
                <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                  <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
                  Abstract
                </summary>
                <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">{p.abstract}</p>
              </details>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {p.pdfUrl && (
                  <Button
                    variant="outline"
                    size="xs"
                    nativeButton={false}
                    render={
                      <a href={p.pdfUrl} target="_blank" rel="noopener noreferrer" aria-label={`PDF of ${p.title}`} />
                    }
                  >
                    <FileText data-icon="inline-start" />
                    PDF
                  </Button>
                )}
                {p.pageUrl && (
                  <Button
                    variant="outline"
                    size="xs"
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
                    nativeButton={false}
                    render={
                      <a href={p.codeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${p.title}`} />
                    }
                  >
                    <Code2 data-icon="inline-start" />
                    Code
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => copy(p.id, p.bibtex)}
                  aria-label={`Copy BibTeX citation for ${p.title}`}
                >
                  {copiedKey === p.id ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
                  {copiedKey === p.id ? 'Copied' : 'BibTeX'}
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => setCiting(p)}
                  aria-label={`View BibTeX citation for ${p.title}`}
                >
                  <Quote data-icon="inline-start" />
                  Cite
                </Button>
              </div>
            </li>
          ))}
        </ol>
      )}

      {hiddenCount > 0 && (
        <Button variant="outline" size="lg" className="h-10 self-center px-5" onClick={() => setExpanded(true)}>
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
