import { applyChange, normalizeState } from './cycle.ts'
import type { CycleState } from './cycle.ts'
import type { CycleStore, StoreSnapshot } from './store.ts'

const STORAGE_KEY = 'oly-tracker:preview'

/**
 * Keeps the cycle in this browser only. Used until Firebase is configured, so
 * the site can be previewed without an account. Nothing here syncs.
 */
export function createLocalStore(): CycleStore {
  const listeners = new Set<(snapshot: StoreSnapshot) => void>()

  const read = (): CycleState => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return normalizeState(saved ? JSON.parse(saved) : undefined)
  }

  return {
    subscribe(onSnapshot, onError) {
      try {
        onSnapshot({ state: read(), pending: false })
      } catch (error) {
        onError(error instanceof Error ? error : new Error(String(error)))
      }
      listeners.add(onSnapshot)
      return () => listeners.delete(onSnapshot)
    },

    async apply(change) {
      const state = applyChange(read(), change)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      for (const listener of listeners) listener({ state, pending: false })
    },
  }
}
