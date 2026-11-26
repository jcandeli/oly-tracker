import { useCallback, useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'

/**
 * Props for a text input that saves a short while after typing stops, rather
 * than on every keystroke. It also saves when the field loses focus or is
 * removed from the page, so nothing typed is lost.
 */
export function useDraftField(value: string, save: (next: string) => void, delayMs = 800) {
  // The text being typed, or null when the field is not being edited.
  const [draft, setDraft] = useState<string | null>(null)
  const unsaved = useRef<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const latestSave = useRef(save)

  useEffect(() => {
    latestSave.current = save
  })

  const flush = useCallback(() => {
    clearTimeout(timer.current)
    if (unsaved.current !== null) {
      const next = unsaved.current
      unsaved.current = null
      latestSave.current(next)
    }
  }, [])

  // Save anything still waiting if the field is removed mid-edit.
  useEffect(() => flush, [flush])

  return {
    value: draft ?? value,
    onFocus: () => setDraft(value),
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      const next = event.target.value
      setDraft(next)
      unsaved.current = next
      clearTimeout(timer.current)
      timer.current = setTimeout(flush, delayMs)
    },
    onBlur: () => {
      flush()
      setDraft(null)
    },
  }
}
