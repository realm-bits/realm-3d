import { useEffect, useRef } from 'react'
import { publications } from '@/data/realmData'
import { venueShort, yearLabel } from '@/lib/realm'
import { useTerrainState } from '@/lib/terrain-store'

function supportsWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'))
  } catch {
    return false
  }
}

const byId = new Map(publications.map((p) => [p.id, p]))

/** Label that the engine pins to the active paper's position every frame. */
function PinCallout() {
  const activeId = useTerrainState((s) => s.activePubId)
  const pub = activeId ? byId.get(activeId) : undefined
  const rank = pub?.coreRank ? `CORE ${pub.coreRank}` : pub?.quartile ? `${pub.quartile} JOURNAL` : null
  const title = pub ? pub.title.split(':')[0] : ''

  return (
    <div
      id="terrain-callout"
      className="terrain-only pointer-events-none absolute top-0 left-0 hidden opacity-0 transition-opacity duration-300 will-change-transform md:block"
    >
      {pub && (
        // Leader line out to the right of the pin, then the label (clear of the header above).
        <div className="absolute top-0 left-0 flex -translate-y-1/2 items-center">
          <span className="ml-5 h-px w-8 bg-accent/70" />
          <div className="w-max max-w-[15rem] border-l border-accent/70 bg-background/75 py-1.5 pr-2.5 pl-2.5 backdrop-blur-sm">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-accent">
              {[...new Set([venueShort(pub), yearLabel(pub)])].join(' · ')}
              {rank && <span className="text-foreground/70"> · {rank}</span>}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-foreground">{title}</p>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Fixed full-page canvas behind every section. three.js is fetched only after first paint;
 * without WebGL (or if it fails) html[data-terrain="off"] brings back the photo hero.
 */
export function TerrainLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const canvas = canvasRef.current
    if (!canvas || !supportsWebGL()) {
      root.dataset.terrain = 'off'
      return
    }
    let cancelled = false
    let dispose: (() => void) | undefined
    const fail = () => {
      root.dataset.terrain = 'off'
      dispose?.()
      dispose = undefined
    }
    import('./terrain-engine')
      .then(({ createTerrainEngine }) => {
        if (cancelled) return
        root.dataset.terrain = 'on' // un-hides the canvas so the engine can measure it
        dispose = createTerrainEngine(canvas, { onFail: fail }).dispose
      })
      .catch(fail)
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="terrain-only block h-lvh w-full opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"
      />
      <PinCallout />
    </div>
  )
}
