import { DAYS_PER_WEEK, WEEKS_PER_CYCLE } from './types.ts'
import type { Program } from './types.ts'

const LIFT_KEY = /^[a-z][a-z0-9_]*$/

/** Returns a list of problems with the program. An empty list means it is valid. */
export function validateProgram(program: Program): string[] {
  const problems: string[] = []

  const liftKeys = new Set<string>()
  for (const lift of program.lifts) {
    if (!LIFT_KEY.test(lift.key)) {
      problems.push(
        `Lift key "${lift.key}" must be lowercase letters, digits and underscores, starting with a letter.`,
      )
    }
    if (liftKeys.has(lift.key)) problems.push(`Lift key "${lift.key}" is defined twice.`)
    liftKeys.add(lift.key)
    if (!lift.name.trim()) problems.push(`Lift "${lift.key}" needs a name.`)
  }

  if (program.weeks.length !== WEEKS_PER_CYCLE) {
    problems.push(`The program must have ${WEEKS_PER_CYCLE} weeks, found ${program.weeks.length}.`)
  }

  program.weeks.forEach((week, w) => {
    const days: unknown[] = week.days
    if (days.length !== DAYS_PER_WEEK) {
      problems.push(`Week ${w + 1} must have ${DAYS_PER_WEEK} days, found ${days.length}.`)
    }

    week.days.forEach((day, d) => {
      day.exercises.forEach((exercise, e) => {
        const where = `Week ${w + 1}, Day ${d + 1}, exercise ${e + 1} ("${exercise.name}")`

        if (!exercise.name.trim()) problems.push(`${where} needs a name.`)
        if (exercise.maxOf !== undefined && !liftKeys.has(exercise.maxOf)) {
          problems.push(`${where} uses maxOf "${exercise.maxOf}", which is not in the lifts list.`)
        }

        for (const group of exercise.sets) {
          if (!Number.isInteger(group.sets) || group.sets < 1) {
            problems.push(`${where} has a set count of ${group.sets}; it must be a whole number of 1 or more.`)
          }
          const repsOk =
            typeof group.reps === 'string'
              ? group.reps.trim() !== ''
              : Number.isInteger(group.reps) && group.reps >= 1
          if (!repsOk) {
            problems.push(`${where} has reps of "${group.reps}"; use a whole number of 1 or more, or text.`)
          }
          if (group.percent !== undefined) {
            if (!(group.percent > 1 && group.percent <= 200)) {
              problems.push(`${where} has percent ${group.percent}; write 80 for 80%, not 0.8.`)
            }
            if (exercise.maxOf === undefined) {
              problems.push(`${where} has a percent but no maxOf to base it on.`)
            }
          }
        }
      })
    })
  })

  return problems
}
