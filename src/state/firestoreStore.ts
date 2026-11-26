import { FirebaseError } from 'firebase/app'
import { deleteField, doc, onSnapshot, setDoc } from 'firebase/firestore'
import { getFirebase } from '../firebase/client.ts'
import { normalizeState } from './cycle.ts'
import type { Change } from './cycle.ts'
import type { CycleStore } from './store.ts'

function toError(problem: unknown): Error {
  if (problem instanceof FirebaseError && problem.code === 'permission-denied') {
    return new Error(
      'The database refused the request. Check that the rules in firestore.rules are published in the Firebase console.',
    )
  }
  return problem instanceof Error ? problem : new Error(String(problem))
}

/** The fields to merge into the saved document for a change. */
function toPatch(change: Change) {
  switch (change.type) {
    case 'done':
      return { entries: { [change.key]: { done: change.done } } }
    case 'note':
      return { entries: { [change.key]: { note: change.note } } }
    case 'max':
      return { maxes: { [change.lift]: change.value ?? deleteField() } }
    case 'rounding':
      return { settings: { rounding: change.value } }
    case 'reset':
      return { entries: deleteField() }
  }
}

/** Keeps the cycle in one Firestore document that only this user can read or write. */
export function createFirestoreStore(uid: string): CycleStore {
  const ref = doc(getFirebase().db, 'users', uid, 'state', 'cycle')

  return {
    subscribe(onNext, onError) {
      return onSnapshot(
        ref,
        { includeMetadataChanges: true },
        (snapshot) =>
          onNext({ state: normalizeState(snapshot.data()), pending: snapshot.metadata.hasPendingWrites }),
        (problem) => onError(toError(problem)),
      )
    },

    async apply(change) {
      try {
        await setDoc(ref, toPatch(change), { merge: true })
      } catch (problem) {
        throw toError(problem)
      }
    },
  }
}
