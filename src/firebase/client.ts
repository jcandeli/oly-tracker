import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import type { Auth } from 'firebase/auth'
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore'
import type { Firestore } from 'firebase/firestore'
import { firebaseConfig } from './config.ts'

let services: { auth: Auth; db: Firestore } | undefined

/** Starts Firebase on first use. Only call this when `isFirebaseConfigured` is true. */
export function getFirebase(): { auth: Auth; db: Firestore } {
  if (!services) {
    const app = initializeApp(firebaseConfig)
    services = {
      auth: getAuth(app),
      // The persistent cache keeps the tracker usable with no signal: changes
      // are saved on the device and sent when the connection comes back.
      db: initializeFirestore(app, {
        localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
      }),
    }
  }
  return services
}
