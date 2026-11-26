import { useState } from 'react'

/** The end-of-cycle reset, with a confirmation step so a stray tap cannot wipe the cycle. */
export function ResetCycle({ onReset }: { onReset: () => void }) {
  const [confirming, setConfirming] = useState(false)

  if (!confirming) {
    return (
      <div className="reset">
        <p>Finished the cycle? Reset to start again from Week 1.</p>
        <button type="button" className="button button-danger-outline" onClick={() => setConfirming(true)}>
          Reset cycle
        </button>
      </div>
    )
  }

  return (
    <div className="reset" role="alertdialog" aria-labelledby="reset-question" aria-describedby="reset-detail">
      <p id="reset-question">
        <strong>Reset the whole cycle?</strong>
      </p>
      <p id="reset-detail">
        This clears every checkmark and note in all weeks and cannot be undone. Your maxes are kept.
      </p>
      <div className="reset-actions">
        <button type="button" className="button" onClick={() => setConfirming(false)}>
          Cancel
        </button>
        <button type="button" className="button button-danger" onClick={onReset}>
          Yes, reset
        </button>
      </div>
    </div>
  )
}
