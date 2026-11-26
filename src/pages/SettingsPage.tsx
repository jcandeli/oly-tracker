import { WEEKS_HREF } from '../lib/route.ts'
import { useDraftField } from '../lib/useDraftField.ts'
import { ROUNDING_OPTIONS } from '../lib/weights.ts'
import type { Lift, Program } from '../program/types.ts'
import type { Change, CycleState } from '../state/cycle.ts'

export type Account = { email: string | null; signOut: () => void }

type Props = {
  program: Program
  state: CycleState
  apply: (change: Change) => void
  /** Missing in preview mode, where there is no sign-in. */
  account: Account | undefined
}

const MAX_ALLOWED = 2000

/** A max in pounds, null if the field was cleared, or undefined if the text is not a usable number. */
function parseMax(text: string): number | null | undefined {
  const trimmed = text.trim()
  if (trimmed === '') return null
  const value = Number(trimmed)
  return Number.isFinite(value) && value > 0 && value <= MAX_ALLOWED ? value : undefined
}

function MaxField({ lift, max, onSave }: { lift: Lift; max: number | undefined; onSave: (value: number | null) => void }) {
  const field = useDraftField(max === undefined ? '' : String(max), (text) => {
    const parsed = parseMax(text)
    if (parsed !== undefined) onSave(parsed)
  })
  const invalid = parseMax(field.value) === undefined

  return (
    <li className="max-row">
      <label htmlFor={`max-${lift.key}`}>{lift.name}</label>
      <span className="max-input">
        <input
          id={`max-${lift.key}`}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          aria-invalid={invalid}
          aria-describedby={invalid ? `max-${lift.key}-problem` : undefined}
          {...field}
        />
        <span aria-hidden="true">lb</span>
      </span>
      {invalid && (
        <p className="field-problem" id={`max-${lift.key}-problem`}>
          Enter a weight in pounds, like 185.
        </p>
      )}
    </li>
  )
}

export function SettingsPage({ program, state, apply, account }: Props) {
  return (
    <main>
      <nav className="back-nav" aria-label="Back">
        <a href={WEEKS_HREF}>‹ All weeks</a>
      </nav>

      <h1>Maxes</h1>

      <section className="panel">
        {program.lifts.length === 0 ? (
          <p className="empty">The program has no lifts yet. Once it does, you will enter your maxes here.</p>
        ) : (
          <>
            <p className="hint">Your best lift for each, in pounds. Percentages in the program are worked out from these.</p>
            <ul className="maxes">
              {program.lifts.map((lift) => (
                <MaxField
                  key={lift.key}
                  lift={lift}
                  max={state.maxes[lift.key]}
                  onSave={(value) => apply({ type: 'max', lift: lift.key, value })}
                />
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="panel">
        <fieldset className="rounding">
          <legend>Round calculated weights to the nearest</legend>
          <div className="segmented">
            {ROUNDING_OPTIONS.map((option) => (
              <label key={option}>
                <input
                  type="radio"
                  name="rounding"
                  checked={state.settings.rounding === option}
                  onChange={() => apply({ type: 'rounding', value: option })}
                />
                <span>{option} lb</span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      {account && (
        <section className="panel account">
          <p>Signed in as {account.email ?? 'your Google account'}</p>
          <button type="button" className="button" onClick={account.signOut}>
            Sign out
          </button>
        </section>
      )}
    </main>
  )
}
