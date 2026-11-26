import { describe, expect, it } from 'vitest'
import type { Program } from '../program/types.ts'
import { applyChange, entryKey, normalizeState, weekProgress } from './cycle.ts'
import type { CycleState } from './cycle.ts'

const empty: CycleState = { maxes: {}, settings: { rounding: 5 }, entries: {} }

describe('entryKey', () => {
  it('counts weeks and days from 1 and exercises from 0', () => {
    expect(entryKey(2, 1, 0)).toBe('w3d2e0')
  })
})

describe('applyChange', () => {
  it('checks an exercise off without touching its note', () => {
    const noted = applyChange(empty, { type: 'note', key: 'w1d1e0', note: 'scaled to 135' })
    const done = applyChange(noted, { type: 'done', key: 'w1d1e0', done: true })
    expect(done.entries).toEqual({ w1d1e0: { done: true, note: 'scaled to 135' } })
  })

  it('edits a note without touching the checkmark', () => {
    const done = applyChange(empty, { type: 'done', key: 'w1d1e0', done: true })
    const noted = applyChange(done, { type: 'note', key: 'w1d1e0', note: 'felt heavy' })
    expect(noted.entries).toEqual({ w1d1e0: { done: true, note: 'felt heavy' } })
  })

  it('sets and clears a max', () => {
    const set = applyChange(empty, { type: 'max', lift: 'snatch', value: 185 })
    expect(set.maxes).toEqual({ snatch: 185 })
    expect(applyChange(set, { type: 'max', lift: 'snatch', value: null }).maxes).toEqual({})
  })

  it('changes the rounding increment', () => {
    expect(applyChange(empty, { type: 'rounding', value: 2.5 }).settings.rounding).toBe(2.5)
  })

  it('reset clears checkmarks and notes but keeps maxes and settings', () => {
    const used: CycleState = {
      maxes: { snatch: 185 },
      settings: { rounding: 2.5 },
      entries: { w1d1e0: { done: true, note: 'x' }, w12d3e4: { done: true, note: '' } },
    }
    expect(applyChange(used, { type: 'reset' })).toEqual({
      maxes: { snatch: 185 },
      settings: { rounding: 2.5 },
      entries: {},
    })
  })

  it('does not mutate the previous state', () => {
    applyChange(empty, { type: 'done', key: 'w1d1e0', done: true })
    expect(empty.entries).toEqual({})
  })
})

describe('normalizeState', () => {
  it('gives defaults when nothing is saved yet', () => {
    expect(normalizeState(undefined)).toEqual(empty)
  })

  it('fills in half-written entries', () => {
    const state = normalizeState({ entries: { w1d1e0: { done: true }, w1d1e1: { note: 'hi' } } })
    expect(state.entries).toEqual({
      w1d1e0: { done: true, note: '' },
      w1d1e1: { done: false, note: 'hi' },
    })
  })

  it('drops bad maxes and falls back from an unknown rounding', () => {
    const state = normalizeState({ maxes: { snatch: 185, jerk: 'lots', squat: -5 }, settings: { rounding: 3 } })
    expect(state.maxes).toEqual({ snatch: 185 })
    expect(state.settings.rounding).toBe(5)
  })
})

describe('weekProgress', () => {
  const day = (count: number) => ({
    exercises: Array.from({ length: count }, (_, i) => ({ name: `Exercise ${i}`, sets: [] })),
  })
  const program: Program = { lifts: [], weeks: [{ days: [day(2), day(1), day(0)] }] }

  it('counts checked exercises against the total for the week', () => {
    const state: CycleState = {
      ...empty,
      entries: {
        w1d1e0: { done: true, note: '' },
        w1d1e1: { done: false, note: 'skipped' },
        w1d2e0: { done: true, note: '' },
        w2d1e0: { done: true, note: '' },
      },
    }
    expect(weekProgress(program, state, 0)).toEqual({ done: 2, total: 3 })
  })
})
