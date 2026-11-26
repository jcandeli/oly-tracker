export const WEEKS_PER_CYCLE = 12
export const DAYS_PER_WEEK = 3

/** A lift whose max is entered in the app, e.g. { key: 'snatch', name: 'Snatch' }. */
export type Lift = {
  /** Lowercase id used by `Exercise.maxOf`, e.g. 'clean_and_jerk'. */
  key: string
  /** Label shown on the Maxes page. */
  name: string
}

/** One line of a prescription, e.g. 5 sets of 2 reps at 80%. */
export type SetGroup = {
  sets: number
  /** A number, or text such as '2+1' or 'max'. */
  reps: number | string
  /** Whole-number percentage of the `maxOf` lift: 80 means 80%. */
  percent?: number
}

export type Exercise = {
  name: string
  /** Key of the lift the percentages are based on. Required if any set has a `percent`. */
  maxOf?: string
  sets: SetGroup[]
  /** Optional cue shown under the name, e.g. 'pause at the knee'. */
  detail?: string
}

export type Day = {
  /** Optional label shown next to "Day 1", e.g. 'Snatch focus'. */
  title?: string
  exercises: Exercise[]
}

export type Week = { days: [Day, Day, Day] }

export type Program = {
  /** The maxes the app asks for. */
  lifts: Lift[]
  /** Exactly 12 weeks. */
  weeks: Week[]
}
