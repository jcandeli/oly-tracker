import { useCallback, useEffect, useState } from 'react'
import { applyChange } from './cycle.ts'
import type { Change, CycleState } from './cycle.ts'
import type { CycleStore } from './store.ts'

export type Cycle = {
  /** Null until the first load finishes. */
  state: CycleState | null
  /** True while changes made on this device have not reached the server yet. */
  pending: boolean
  error: string | null
  apply: (change: Change) => void
}

export function useCycle(store: CycleStore): Cycle {
  const [state, setState] = useState<CycleState | null>(null)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(
    () =>
      store.subscribe(
        (snapshot) => {
          setState(snapshot.state)
          setPending(snapshot.pending)
        },
        (problem) => setError(problem.message),
      ),
    [store],
  )

  const apply = useCallback(
    (change: Change) => {
      // Show the change straight away; the store confirms it with a snapshot.
      setState((current) => (current ? applyChange(current, change) : current))
      store.apply(change).then(
        () => setError(null),
        (problem: unknown) => setError(problem instanceof Error ? problem.message : String(problem)),
      )
    },
    [store],
  )

  return { state, pending, error, apply }
}
