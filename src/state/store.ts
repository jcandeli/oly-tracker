import type { Change, CycleState } from './cycle.ts'

export type StoreSnapshot = {
  state: CycleState
  /** True while changes made on this device have not reached the server yet. */
  pending: boolean
}

/** Where the cycle state is kept. */
export interface CycleStore {
  /** Calls `onSnapshot` now and after every change. Returns an unsubscribe function. */
  subscribe(onSnapshot: (snapshot: StoreSnapshot) => void, onError: (error: Error) => void): () => void
  apply(change: Change): Promise<void>
}
