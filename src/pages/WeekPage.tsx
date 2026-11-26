import { ExerciseRow } from '../components/ExerciseRow.tsx'
import { ResetCycle } from '../components/ResetCycle.tsx'
import { WEEKS_HREF, weekHref } from '../lib/route.ts'
import type { Program } from '../program/types.ts'
import { EMPTY_ENTRY, entryKey } from '../state/cycle.ts'
import type { Change, CycleState } from '../state/cycle.ts'

type Props = {
  program: Program
  state: CycleState
  apply: (change: Change) => void
  weekIndex: number
}

export function WeekPage({ program, state, apply, weekIndex }: Props) {
  const week = program.weeks[weekIndex]
  const lastWeekIndex = program.weeks.length - 1

  const resetCycle = () => {
    apply({ type: 'reset' })
    window.location.hash = WEEKS_HREF
  }

  return (
    <main>
      <nav className="week-nav" aria-label="Weeks">
        {weekIndex > 0 ? <a href={weekHref(weekIndex - 1)}>‹ Week {weekIndex}</a> : <span />}
        <a href={WEEKS_HREF}>All weeks</a>
        {weekIndex < lastWeekIndex ? <a href={weekHref(weekIndex + 1)}>Week {weekIndex + 2} ›</a> : <span />}
      </nav>

      <h1>Week {weekIndex + 1}</h1>

      {week.days.map((day, dayIndex) => (
        <section className="day" key={dayIndex}>
          <header className="day-head">
            <h2>Day {dayIndex + 1}</h2>
            {day.title && <span className="day-title">{day.title}</span>}
          </header>

          {day.exercises.length === 0 ? (
            <p className="empty">No exercises added yet.</p>
          ) : (
            <ul className="exercises">
              {day.exercises.map((exercise, exerciseIndex) => {
                const key = entryKey(weekIndex, dayIndex, exerciseIndex)
                return (
                  <ExerciseRow
                    key={key}
                    exercise={exercise}
                    entry={state.entries[key] ?? EMPTY_ENTRY}
                    lift={program.lifts.find((lift) => lift.key === exercise.maxOf)}
                    max={exercise.maxOf === undefined ? undefined : state.maxes[exercise.maxOf]}
                    rounding={state.settings.rounding}
                    onDone={(done) => apply({ type: 'done', key, done })}
                    onNote={(note) => apply({ type: 'note', key, note })}
                  />
                )
              })}
            </ul>
          )}

          {weekIndex === lastWeekIndex && dayIndex === week.days.length - 1 && <ResetCycle onReset={resetCycle} />}
        </section>
      ))}
    </main>
  )
}
