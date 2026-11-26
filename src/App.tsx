import { useMemo } from 'react'
import { Tracker } from './components/Tracker.tsx'
import { isFirebaseConfigured } from './firebase/config.ts'
import { useAuth } from './firebase/useAuth.ts'
import { SignInPage } from './pages/SignInPage.tsx'
import { createFirestoreStore } from './state/firestoreStore.ts'
import { createLocalStore } from './state/localStore.ts'

function SyncedApp() {
  const { user, error, signIn, signOut } = useAuth()
  const uid = user?.uid
  const store = useMemo(() => (uid ? createFirestoreStore(uid) : undefined), [uid])

  if (user === undefined) return <p className="loading">Loading…</p>
  if (!user || !store) return <SignInPage error={error} onSignIn={signIn} />
  return <Tracker key={user.uid} store={store} account={{ email: user.email, signOut }} />
}

const previewStore = createLocalStore()

function PreviewApp() {
  return <Tracker store={previewStore} />
}

export default function App() {
  return isFirebaseConfigured ? <SyncedApp /> : <PreviewApp />
}
