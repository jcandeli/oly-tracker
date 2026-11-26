import { describe, expect, it } from 'vitest'
import { program } from './program.ts'
import type { Day, Exercise, Program, Week } from './types.ts'
import { validateProgram } from './validate.ts'

function programWith(exercise: Exercise, overrides: Partial<Program> = {}): Program {
  const emptyDay = (): Day => ({ exercises: [] })
  const weeks: Week[] = Array.from({ length: 12 }, () => ({
    days: [emptyDay(), emptyDay(), emptyDay()],
  }))
  weeks[0].days[0].exercises.push(exercise)
  return { lifts: [{ key: 'snatch', name: 'Snatch' }], weeks, ...overrides }
}

const snatch: Exercise = {
  name: 'Snatch',
  maxOf: 'snatch',
  sets: [{ sets: 5, reps: 2, percent: 80 }],
}

describe('the program in program.ts', () => {
  it('is valid', () => {
    expect(validateProgram(program)).toEqual([])
  })
})

describe('validateProgram', () => {
  it('accepts a well-formed program', () => {
    expect(validateProgram(programWith(snatch))).toEqual([])
  })

  it('accepts exercises with no percentage and text reps', () => {
    const plank: Exercise = { name: 'Plank', sets: [{ sets: 3, reps: '45 sec' }] }
    expect(validateProgram(programWith(plank))).toEqual([])
  })

  it('accepts an exercise based on another lift', () => {
    const pull: Exercise = { name: 'Snatch pull', maxOf: 'snatch', sets: [{ sets: 4, reps: 3, percent: 100 }] }
    expect(validateProgram(programWith(pull))).toEqual([])
  })

  it('rejects the wrong number of weeks', () => {
    const short = programWith(snatch)
    short.weeks.pop()
    expect(validateProgram(short)).toEqual(['The program must have 12 weeks, found 11.'])
  })

  it('rejects a week without three days', () => {
    const bad = programWith(snatch)
    ;(bad.weeks[4].days as Day[]).pop()
    expect(validateProgram(bad)).toEqual(['Week 5 must have 3 days, found 2.'])
  })

  it('rejects a maxOf that is not a defined lift', () => {
    const problems = validateProgram(programWith({ ...snatch, maxOf: 'snach' }))
    expect(problems).toHaveLength(1)
    expect(problems[0]).toContain('uses maxOf "snach"')
    expect(problems[0]).toContain('Week 1, Day 1, exercise 1')
  })

  it('rejects a percent with no maxOf', () => {
    const problems = validateProgram(programWith({ name: 'Snatch', sets: [{ sets: 5, reps: 2, percent: 80 }] }))
    expect(problems).toHaveLength(1)
    expect(problems[0]).toContain('no maxOf')
  })

  it('rejects a percent written as a fraction', () => {
    const problems = validateProgram(programWith({ ...snatch, sets: [{ sets: 5, reps: 2, percent: 0.8 }] }))
    expect(problems).toHaveLength(1)
    expect(problems[0]).toContain('write 80 for 80%')
  })

  it('rejects duplicate and badly formed lift keys', () => {
    const problems = validateProgram(
      programWith(snatch, {
        lifts: [
          { key: 'snatch', name: 'Snatch' },
          { key: 'snatch', name: 'Snatch again' },
          { key: 'Clean & Jerk', name: 'Clean & Jerk' },
        ],
      }),
    )
    expect(problems).toHaveLength(2)
    expect(problems.join('\n')).toContain('"snatch" is defined twice')
    expect(problems.join('\n')).toContain('"Clean & Jerk" must be lowercase')
  })

  it('rejects zero sets and zero reps', () => {
    const problems = validateProgram(programWith({ ...snatch, sets: [{ sets: 0, reps: 0, percent: 80 }] }))
    expect(problems).toHaveLength(2)
  })
})
