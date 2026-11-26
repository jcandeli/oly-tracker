import { FirebaseError } from 'firebase/app'
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth'
import type { User } from 'firebase/auth'
import { useCallback, useEffect, useState } from 'react'
import { getFirebase } from './client.ts'

export type AuthState = {
  /** Undefined while Firebase works out whether you are already signed in. */
  user: User | null | undefined
  error: string | null
  signIn: () => void
  signOut: () => void
}

function describeSignInError(problem: unknown): string | null {
  if (problem instanceof FirebaseError) {
    switch (problem.code) {
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return null
      case 'auth/popup-blocked':
        return 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.'
      case 'auth/unauthorized-domain':
        return `Sign-in is not allowed from ${location.hostname} yet. Add it under Authentication > Settings > Authorized domains in the Firebase console.`
      case 'auth/operation-not-allowed':
        return 'Google sign-in is not turned on. Enable it under Authentication > Sign-in method in the Firebase console.'
    }
  }
  return problem instanceof Error ? problem.message : String(problem)
}

export function useAuth(): AuthState {
  const [user, setUser] = useState<User | null | undefined>(undefined)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => onAuthStateChanged(getFirebase().auth, setUser), [])

  const signIn = useCallback(() => {
    setError(null)
    signInWithPopup(getFirebase().auth, new GoogleAuthProvider()).catch((problem: unknown) =>
      setError(describeSignInError(problem)),
    )
  }, [])

  const signOut = useCallback(() => {
    firebaseSignOut(getFirebase().auth).catch((problem: unknown) => setError(describeSignInError(problem)))
  }, [])

  return { user, error, signIn, signOut }
}
