# Adding the training program

This is the brief for whoever writes the workouts into the site. The site itself is finished; it only needs the program.

## What to edit

Edit one file: [`src/program/program.ts`](src/program/program.ts). Do not change anything else.

It exports a `program` object with two parts:

- `lifts`: the lifts whose maxes the athlete enters in the app.
- `weeks`: exactly 12 weeks, each with exactly 3 days, each with a list of exercises.

The file ships with 12 empty weeks and no lifts. Fill them in. The types are in [`src/program/types.ts`](src/program/types.ts).

## Format

```ts
export const program: Program = {
  lifts: [
    { key: 'snatch', name: 'Snatch' },
    { key: 'clean_and_jerk', name: 'Clean & Jerk' },
    { key: 'back_squat', name: 'Back Squat' },
  ],

  weeks: [
    // Week 1
    {
      days: [
        // Day 1
        {
          title: 'Snatch focus',
          exercises: [
            {
              name: 'Snatch',
              maxOf: 'snatch',
              detail: 'pause at the knee',
              sets: [
                { sets: 3, reps: 2, percent: 70 },
                { sets: 5, reps: 2, percent: 80 },
              ],
            },
            { name: 'Snatch pull', maxOf: 'snatch', sets: [{ sets: 4, reps: 3, percent: 100 }] },
            { name: 'Back squat', maxOf: 'back_squat', sets: [{ sets: 5, reps: 5, percent: 75 }] },
            { name: 'Plank', sets: [{ sets: 3, reps: '45 sec' }] },
          ],
        },
        // Day 2
        { exercises: [] },
        // Day 3
        { exercises: [] },
      ],
    },
    // Weeks 2 to 12 follow the same shape.
  ],
}
```

With a snatch max of 185 lb, the app shows the Snatch as 3 × 2 at 70% = 130 lb and 5 × 2 at 80% = 150 lb, and the Snatch pull as 4 × 3 at 100% = 185 lb.

## Rules

- **Lift keys** are lowercase letters, digits and underscores, starting with a letter (`clean_and_jerk`). Each key appears once. The `name` is what the athlete sees on the Maxes page.
- **`maxOf`** names the lift a percentage is taken from. It can be a different lift from the exercise, such as snatch pulls based on the snatch max. Every `maxOf` must be a key in `lifts`.
- **`percent`** is a whole number: write `80` for 80%, not `0.8`. An exercise with any `percent` needs a `maxOf`.
- **`sets`** is a list so one exercise can have several lines (warm-up sets, then working sets). Each line has a set count and reps.
- **`reps`** is a number, or text for anything else: `'2+1'`, `'45 sec'`, `'max'`.
- **No percentage** is fine. Leave out `percent` and `maxOf` for accessory work and it shows as `3 × 45 sec`.
- **`detail`** and a day's **`title`** are optional.
- All weights are in pounds. The app does the rounding; do not put weights in the program.

## Check your work

```
npm test
npm run build
```

`npm test` fails with a message naming the week, day and exercise if anything breaks the rules above. The same test runs before every deploy, so a broken program never reaches the live site.

To look at the result, run `npm run dev` and open the address it prints.

## Changing the program mid-cycle

Checkmarks and notes are saved by position (week, day, and place in the day's list), not by exercise name. Adding an exercise to the end of a day is safe. Inserting, removing or reordering exercises in a day that already has checkmarks will attach those checkmarks to the wrong exercises. Make that kind of change between cycles, after a reset.
