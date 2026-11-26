import { weekHref } from '../lib/route.ts'
import type { Program } from '../program/types.ts'
import { weekProgress } from '../state/cycle.ts'
import type { CycleState } from '../state/cycle.ts'

type Props = { program: Program; state: CycleState }

export function WeeksPage({ program, state }: Props) {
  return (
    <main>
      <h1>Your cycle</h1>
      <ol className="weeks">
        {program.weeks.map((_, weekIndex) => {
          const { done, total } = weekProgress(program, state, weekIndex)
          const status = total === 0 ? 'empty' : done === total ? 'complete' : 'open'
          const summary = { empty: 'Empty', complete: 'Done', open: `${done} / ${total}` }[status]
          const spoken = {
            empty: 'no workouts yet',
            complete: 'complete',
            open: `${done} of ${total} done`,
          }[status]

          return (
            <li key={weekIndex}>
              <a
                className={`week-card is-${status}`}
                href={weekHref(weekIndex)}
                aria-label={`Week ${weekIndex + 1}, ${spoken}`}
              >
                <span className="week-label">Week</span>
                <span className="week-number">{weekIndex + 1}</span>
                <span className="week-summary">{summary}</span>
                <span className="week-bar">
                  <span style={{ width: total === 0 ? 0 : `${(done / total) * 100}%` }} />
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </main>
  )
}
