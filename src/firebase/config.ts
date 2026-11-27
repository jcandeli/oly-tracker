import type { FirebaseOptions } from 'firebase/app'

// Paste the values from the Firebase console here:
// Project settings > General > Your apps > Web app > SDK setup and configuration.
// These values identify the project; they are not secrets and are safe to commit.
// Access to the data is controlled by firestore.rules.
export const firebaseConfig: FirebaseOptions = {
  apiKey: 'AIzaSyCjf7ZtXDy98GEQUaXvgaMmt9MwEN-w0BQ',
  authDomain: 'oly-tracker-9d2d7.firebaseapp.com',
  projectId: 'oly-tracker-9d2d7',
  storageBucket: 'oly-tracker-9d2d7.firebasestorage.app',
  messagingSenderId: '1056749102359',
  appId: '1:1056749102359:web:6f0df312615289bcc7c352',
}

/** Until the config is filled in, the app runs as a preview saved in this browser only. */
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)
