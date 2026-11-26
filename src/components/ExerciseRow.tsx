import { SETTINGS_HREF } from '../lib/route.ts'
import { useDraftField } from '../lib/useDraftField.ts'
import { barWeight, formatLb } from '../lib/weights.ts'
import type { Rounding } from '../lib/weights.ts'
import type { Exercise, Lift } from '../program/types.ts'
import type { Entry } from '../state/cycle.ts'

type Props = {
  exercise: Exercise
  entry: Entry
  /** The lift this exercise's percentages are based on, if any. */
  lift: Lift | undefined
  /** That lift's max in pounds, if it has been entered. */
  max: number | undefined
  rounding: Rounding
  onDone: (done: boolean) => void
  onNote: (note: string) => void
}

export function ExerciseRow({ exercise, entry, lift, max, rounding, onDone, onNote }: Props) {
  const note = useDraftField(entry.note, (text) => onNote(text.trim()))
  const hasPercent = exercise.sets.some((group) => group.percent !== undefined)

  return (
    <li className={entry.done ? 'exercise is-done' : 'exercise'}>
      <label className="exercise-head">
        <input type="checkbox" checked={entry.done} onChange={(event) => onDone(event.target.checked)} />
        <span className="exercise-name">{exercise.name}</span>
      </label>

      <div className="exercise-body">
        {exercise.detail && <p className="exercise-detail">{exercise.detail}</p>}

        {exercise.sets.length > 0 && (
          <ul className="sets">
            {exercise.sets.map((group, index) => (
              <li key={index} className="set">
                <span>
                  {group.sets} × {group.reps}
                </span>
                {group.percent !== undefined && <span className="set-percent">{group.percent}%</span>}
                {group.percent !== undefined && max !== undefined && (
                  <strong className="set-weight">{formatLb(barWeight(max, group.percent, rounding))}</strong>
                )}
              </li>
            ))}
          </ul>
        )}

        {hasPercent && lift && max === undefined && (
          <a className="missing-max" href={SETTINGS_HREF}>
            Add your {lift.name} max
          </a>
        )}

        <input
          className="note"
          type="text"
          placeholder="Add a note"
          aria-label={`Note for ${exercise.name}`}
          maxLength={300}
          enterKeyHint="done"
          {...note}
        />
      </div>
    </li>
  )
}
