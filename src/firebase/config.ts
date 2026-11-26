import type { FirebaseOptions } from 'firebase/app'

// Paste the values from the Firebase console here:
// Project settings > General > Your apps > Web app > SDK setup and configuration.
// These values identify the project; they are not secrets and are safe to commit.
// Access to the data is controlled by firestore.rules.
export const firebaseConfig: FirebaseOptions = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
}

/** Until the config is filled in, the app runs as a preview saved in this browser only. */
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)
