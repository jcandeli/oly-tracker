# Oly Tracker

A single-user tracker for a 12-week Olympic weightlifting cycle, three days a week.

- See all 12 weeks and how much of each is done.
- Open a week to see its three days, check off each exercise, and add a note.
- Enter your maxes once; the bar weight for every percentage is worked out in pounds.
- On Week 12, Day 3, reset the cycle to clear checkmarks and notes and start again. Maxes are kept.

Progress is saved to Firebase and syncs between devices. It keeps working without a connection and syncs when the connection returns.

## Where things live

| What | Where |
| --- | --- |
| The training program | [`src/program/program.ts`](src/program/program.ts), format in [PROGRAM.md](PROGRAM.md) |
| Firebase project settings | [`src/firebase/config.ts`](src/firebase/config.ts) |
| Database access rules | [`firestore.rules`](firestore.rules) |
| Deploy to GitHub Pages | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) |

Checkmarks, notes, maxes and the rounding setting are stored in one Firestore document, `users/{uid}/state/cycle`.

## Commands

```
npm install
npm run dev      # run locally
npm test         # unit tests, including the check that the program is well formed
npm run build    # type-check and build into dist/
```

Every push to `main` runs the tests, builds, and deploys to GitHub Pages.

## Firebase setup

One-time, in the [Firebase console](https://console.firebase.google.com):

1. Create a project (the free Spark plan is enough) and add a web app to it.
2. Build > Firestore Database: create a database in production mode.
3. Firestore Database > Rules: paste the contents of [`firestore.rules`](firestore.rules) and publish.
4. Build > Authentication > Sign-in method: enable Google.
5. Authentication > Settings > Authorized domains: add the GitHub Pages domain, `<github-username>.github.io`.
6. Project settings > Your apps: copy the `firebaseConfig` values into [`src/firebase/config.ts`](src/firebase/config.ts).

The config values identify the project and are safe to commit. The rules are what protect the data: each signed-in account can read and write only its own document.

Until the config is filled in, the site runs in preview mode: there is no sign-in and changes are saved in the current browser only.

If the repository is renamed, update `base` in [`vite.config.ts`](vite.config.ts) to match.
