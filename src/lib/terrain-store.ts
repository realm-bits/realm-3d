import { useSyncExternalStore } from 'react'

/**
 * Tiny shared store between the React sections and the WebGL terrain, so the lazily
 * loaded engine never needs props threaded through the tree.
 *  - layers: which research pillars are switched on (PILLAR_ORDER order)
 *  - visiblePubIds: papers that pass the current publication filters
 *  - activePubId: the paper whose pin pulses and gets the callout
 */
export type TerrainState = {
  readonly layers: readonly boolean[]
  readonly visiblePubIds: ReadonlySet<string> | null
  readonly activePubId: string | null
}

let state: TerrainState = {
  layers: [true, true, true, true],
  visiblePubIds: null,
  activePubId: null,
}

const listeners = new Set<() => void>()

export const terrainStore = {
  get: (): TerrainState => state,
  set(patch: Partial<TerrainState>) {
    state = { ...state, ...patch }
    listeners.forEach((l) => l())
  },
  subscribe(listener: () => void): () => void {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
}

export function useTerrainState<T>(select: (s: TerrainState) => T): T {
  return useSyncExternalStore(terrainStore.subscribe, () => select(state))
}
