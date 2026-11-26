import { describe, expect, it } from 'vitest'
import { barWeight, formatLb } from './weights.ts'

describe('barWeight', () => {
  it('takes a percentage of the max', () => {
    expect(barWeight(200, 80, 5)).toBe(160)
  })

  it('rounds to the nearest 5 lb', () => {
    expect(barWeight(205, 70, 5)).toBe(145) // 143.5
    expect(barWeight(185, 65, 5)).toBe(120) // 120.25
    expect(barWeight(205, 50, 5)).toBe(105) // 102.5 rounds up
  })

  it('rounds to the nearest 2.5 lb', () => {
    expect(barWeight(205, 70, 2.5)).toBe(142.5) // 143.5
    expect(barWeight(185, 83, 2.5)).toBe(152.5) // 153.55
  })

  it('rounds to the nearest 1 lb', () => {
    expect(barWeight(185, 83, 1)).toBe(154) // 153.55
  })

  it('handles percentages over 100', () => {
    expect(barWeight(200, 110, 5)).toBe(220)
  })
})

describe('formatLb', () => {
  it('drops a trailing .0 and keeps .5', () => {
    expect(formatLb(160)).toBe('160 lb')
    expect(formatLb(142.5)).toBe('142.5 lb')
  })
})
