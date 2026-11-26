/** Increments, in pounds, that a calculated bar weight can be rounded to. */
export const ROUNDING_OPTIONS = [5, 2.5, 1] as const
export type Rounding = (typeof ROUNDING_OPTIONS)[number]
export const DEFAULT_ROUNDING: Rounding = 5

/** The weight for `percent` of `max`, rounded to the nearest `rounding` pounds. */
export function barWeight(max: number, percent: number, rounding: Rounding): number {
  return Math.round((max * percent) / 100 / rounding) * rounding
}

export function formatLb(weight: number): string {
  return `${Number(weight.toFixed(1))} lb`
}
