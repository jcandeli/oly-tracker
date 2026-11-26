import { DEFAULT_ROUNDING, ROUNDING_OPTIONS } from '../lib/weights.ts'
import type { Rounding } from '../lib/weights.ts'
import type { Program } from '../program/types.ts'

/** What you did for one exercise on one day. */
export type Entry = { done: boolean; note: string }

/** Everything saved for the current cycle. The program itself lives in the repo. */
export type CycleState = {
  /** Lift key to max, in pounds. */
  maxes: Record<string, number>
  settings: { rounding: Rounding }
  /** Keyed by position; see `entryKey`. */
  entries: Record<string, Entry>
}

export type Change =
  | { type: 'done'; key: string; done: boolean }
  | { type: 'note'; key: string; note: string }
  | { type: 'max'; lift: string; value: number | null }
  | { type: 'rounding'; value: Rounding }
  | { type: 'reset' }

export const EMPTY_ENTRY: Entry = { done: false, note: '' }

/** Week and day are counted from 1 and the exercise from 0, e.g. `w3d2e0`. */
export function entryKey(weekIndex: number, dayIndex: number, exerciseIndex: number): string {
  return `w${weekIndex + 1}d${dayIndex + 1}e${exerciseIndex}`
}

export function applyChange(state: CycleState, change: Change): CycleState {
  switch (change.type) {
    case 'done': {
      const entry = state.entries[change.key] ?? EMPTY_ENTRY
      return { ...state, entries: { ...state.entries, [change.key]: { ...entry, done: change.done } } }
    }
    case 'note': {
      const entry = state.entries[change.key] ?? EMPTY_ENTRY
      return { ...state, entries: { ...state.entries, [change.key]: { ...entry, note: change.note } } }
    }
    case 'max': {
      const maxes = { ...state.maxes }
      if (change.value === null) delete maxes[change.lift]
      else maxes[change.lift] = change.value
      return { ...state, maxes }
    }
    case 'rounding':
      return { ...state, settings: { ...state.settings, rounding: change.value } }
    case 'reset':
      return { ...state, entries: {} }
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Turns whatever is in storage (possibly nothing) into a complete state. */
export function normalizeState(raw: unknown): CycleState {
  const data = isRecord(raw) ? raw : {}

  const maxes: Record<string, number> = {}
  if (isRecord(data.maxes)) {
    for (const [lift, value] of Object.entries(data.maxes)) {
      if (typeof value === 'number' && Number.isFinite(value) && value > 0) maxes[lift] = value
    }
  }

  const savedRounding = isRecord(data.settings) ? data.settings.rounding : undefined
  const rounding = ROUNDING_OPTIONS.find((option) => option === savedRounding) ?? DEFAULT_ROUNDING

  const entries: Record<string, Entry> = {}
  if (isRecord(data.entries)) {
    for (const [key, value] of Object.entries(data.entries)) {
      if (!isRecord(value)) continue
      entries[key] = {
        done: value.done === true,
        note: typeof value.note === 'string' ? value.note : '',
      }
    }
  }

  return { maxes, settings: { rounding }, entries }
}

export function weekProgress(
  program: Program,
  state: CycleState,
  weekIndex: number,
): { done: number; total: number } {
  let done = 0
  let total = 0
  program.weeks[weekIndex].days.forEach((day, dayIndex) => {
    day.exercises.forEach((_, exerciseIndex) => {
      total += 1
      if (state.entries[entryKey(weekIndex, dayIndex, exerciseIndex)]?.done) done += 1
    })
  })
  return { done, total }
}
