import { describe, expect, it } from 'vitest'
import { parseRoute, weekHref } from './route.ts'

describe('parseRoute', () => {
  it('shows all weeks for an empty or unknown hash', () => {
    expect(parseRoute('', 12)).toEqual({ page: 'weeks' })
    expect(parseRoute('#/', 12)).toEqual({ page: 'weeks' })
    expect(parseRoute('#/nope', 12)).toEqual({ page: 'weeks' })
  })

  it('opens a week by its number', () => {
    expect(parseRoute('#/week/1', 12)).toEqual({ page: 'week', weekIndex: 0 })
    expect(parseRoute('#/week/12', 12)).toEqual({ page: 'week', weekIndex: 11 })
  })

  it('falls back to all weeks for a week outside the cycle', () => {
    expect(parseRoute('#/week/0', 12)).toEqual({ page: 'weeks' })
    expect(parseRoute('#/week/13', 12)).toEqual({ page: 'weeks' })
  })

  it('opens settings', () => {
    expect(parseRoute('#/settings', 12)).toEqual({ page: 'settings' })
  })

  it('round-trips with weekHref', () => {
    expect(parseRoute(weekHref(4), 12)).toEqual({ page: 'week', weekIndex: 4 })
  })
})
