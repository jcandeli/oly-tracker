import type { Day, Exercise, Program, SetGroup } from './types.ts'

// The training program. This is the only file to edit when adding or changing
// workouts. See PROGRAM.md for the format and a worked example.
// Run `npm test` after editing: it fails if the program is malformed.

type MaxKey = 'snatch' | 'clean' | 'jerk' | 'back_squat' | 'front_squat'

const sets = (count: number, reps: number | string, percent?: number): SetGroup => ({
  sets: count,
  reps,
  ...(percent === undefined ? {} : { percent }),
})

const lift = (
  name: string,
  maxOf: MaxKey,
  groups: SetGroup[],
  detail?: string,
): Exercise => ({ name, maxOf, sets: groups, ...(detail ? { detail } : {}) })

const accessory = (
  name: string,
  count: number,
  reps: number | string,
  detail?: string,
): Exercise => ({ name, sets: [sets(count, reps)], ...(detail ? { detail } : {}) })

const warmUp = (detail: string): Exercise => ({
  name: 'Movement prep',
  detail,
  sets: [{ sets: 1, reps: '5–8 min' }],
})

const day = (title: string, exercises: Exercise[]): Day => ({ title, exercises })

const quality = 'All reps crisp; if technique breaks twice, reduce 5–10 lb and finish there.'
const jerkCue = 'Vertical dip, drive through the legs, then punch under into a balanced split.'

export const program: Program = {
  // Enter these starting training maxes on the Maxes page:
  // Snatch 125, Clean 205, Jerk 135, Back Squat 225, Front Squat 185.
  // They are deliberately based on current ability rather than old PRs.
  lifts: [
    { key: 'snatch', name: 'Snatch — start with 125 lb' },
    { key: 'clean', name: 'Clean — start with 205 lb' },
    { key: 'jerk', name: 'Jerk — start with 135 lb' },
    { key: 'back_squat', name: 'Back Squat — start with 225 lb' },
    { key: 'front_squat', name: 'Front Squat — start with 185 lb' },
  ],

  weeks: [
    // Weeks 1–3: rebuild positions and repeatable technique.
    {
      days: [
        day('Snatch positions + back squat', [
          warmUp('Ankles, overhead squat, tall snatch, then 3 light high-hang snatches.'),
          lift('High-hang snatch', 'snatch', [sets(5, 2, 60)], quality),
          lift('Snatch pull', 'snatch', [sets(3, 3, 90)], 'Stay over the bar; finish tall without leaning back.'),
          lift('Back squat', 'back_squat', [sets(3, 5, 65)], 'Leave 3 good reps in reserve.'),
        ]),
        day('Clean + jerk mechanics', [
          warmUp('Front-rack mobility, tall clean, press in split, then jerk footwork without the bar.'),
          lift('Clean', 'clean', [sets(5, 2, 65)], quality),
          lift('Jerk from rack', 'jerk', [sets(6, 2, 60)], jerkCue),
          lift('Front squat', 'front_squat', [sets(3, 4, 65)], 'Controlled descent; stand without a grind.'),
        ]),
        day('Full-lift practice', [
          warmUp('Snatch balance footwork, clean turnover drills, and 3 empty-bar split jerks.'),
          lift('Snatch', 'snatch', [sets(6, 1, 70)], quality),
          lift('Clean', 'clean', [sets(4, 2, 70)], quality),
          lift('Jerk from rack', 'jerk', [sets(5, 1, 70)], jerkCue),
          accessory('Dead bug', 3, '8 / side', 'Slow reps; keep the low back against the floor.'),
        ]),
      ],
    },
    {
      days: [
        day('Snatch positions + back squat', [
          warmUp('Ankles, overhead squat, tall snatch, then 3 light high-hang snatches.'),
          lift('High-hang snatch', 'snatch', [sets(5, 2, 65)], quality),
          lift('Snatch pull', 'snatch', [sets(3, 3, 95)], 'Stay over the bar; finish tall without leaning back.'),
          lift('Back squat', 'back_squat', [sets(4, 4, 68)], 'Leave 2–3 good reps in reserve.'),
        ]),
        day('Clean + jerk mechanics', [
          warmUp('Front-rack mobility, tall clean, press in split, then jerk footwork without the bar.'),
          lift('Clean', 'clean', [sets(5, 2, 68)], quality),
          lift('Jerk from rack', 'jerk', [sets(6, 2, 65)], jerkCue),
          lift('Front squat', 'front_squat', [sets(4, 3, 68)], 'Drive straight up; no pause in the sticking point.'),
        ]),
        day('Full-lift practice', [
          warmUp('Snatch balance footwork, clean turnover drills, and 3 empty-bar split jerks.'),
          lift('Snatch', 'snatch', [sets(6, 1, 73)], quality),
          lift('Clean', 'clean', [sets(5, 1, 75)], quality),
          lift('Jerk from rack', 'jerk', [sets(5, 1, 75)], jerkCue),
          accessory('Side plank', 3, '30 sec / side'),
        ]),
      ],
    },
    {
      days: [
        day('Snatch positions + back squat', [
          warmUp('Ankles, overhead squat, tall snatch, then 3 light high-hang snatches.'),
          lift('Hang snatch below knee', 'snatch', [sets(5, 2, 68)], quality),
          lift('Snatch pull', 'snatch', [sets(3, 3, 100)], 'Match the first and second pull of your snatch.'),
          lift('Back squat', 'back_squat', [sets(4, 4, 72)], 'Leave 2 good reps in reserve.'),
        ]),
        day('Clean + jerk mechanics', [
          warmUp('Front-rack mobility, tall clean, press in split, then jerk footwork without the bar.'),
          lift('Clean', 'clean', [sets(5, 2, 72)], quality),
          lift('Jerk with 2-sec dip pause', 'jerk', [sets(6, 1, 70)], 'Hold a vertical dip for 2 seconds, then drive and split.'),
          lift('Front squat', 'front_squat', [sets(4, 3, 72)], 'Elbows high; stand each rep aggressively.'),
        ]),
        day('Full-lift practice', [
          warmUp('Snatch balance footwork, clean turnover drills, and 3 empty-bar split jerks.'),
          lift('Snatch', 'snatch', [sets(5, 1, 77)], quality),
          lift('Clean', 'clean', [sets(5, 1, 78)], quality),
          lift('Jerk from rack', 'jerk', [sets(5, 1, 78)], jerkCue),
          accessory('Strict press', 3, 8, 'Use a light load you could press for 10–12 reps.'),
        ]),
      ],
    },
    // Week 4: deload.
    {
      days: [
        day('Deload snatch + squat', [
          warmUp('Easy mobility and empty-bar snatch positions.'),
          lift('High-hang snatch', 'snatch', [sets(4, 2, 55)], 'Fast, easy reps only.'),
          lift('Snatch pull', 'snatch', [sets(2, 3, 80)]),
          lift('Back squat', 'back_squat', [sets(2, 5, 55)], 'This should feel easy.'),
        ]),
        day('Deload clean + jerk', [
          warmUp('Easy front-rack mobility and split-jerk footwork.'),
          lift('Clean', 'clean', [sets(4, 2, 60)], 'Fast, easy reps only.'),
          lift('Jerk from rack', 'jerk', [sets(4, 2, 55)], jerkCue),
          lift('Front squat', 'front_squat', [sets(2, 3, 55)], 'This should feel easy.'),
        ]),
        day('Technique singles', [
          warmUp('Keep the whole session relaxed and technical.'),
          lift('Snatch', 'snatch', [sets(4, 1, 65)], quality),
          lift('Clean', 'clean', [sets(3, 1, 65)], quality),
          lift('Jerk from rack', 'jerk', [sets(3, 1, 65)], jerkCue),
        ]),
      ],
    },
    // Weeks 5–7: intensify while retaining technical volume.
    {
      days: [
        day('Snatch strength + back squat', [
          warmUp('Overhead squat, tall snatch, then 3 hang snatches building to work weight.'),
          lift('Hang snatch below knee', 'snatch', [sets(5, 2, 72)], quality),
          lift('Snatch pull', 'snatch', [sets(3, 3, 100)], 'Keep the bar close and finish vertically.'),
          lift('Back squat', 'back_squat', [sets(4, 4, 72)], 'Leave 2 reps in reserve.'),
        ]),
        day('Clean strength + jerk timing', [
          warmUp('Tall clean, jerk dip holds, press in split, then 3 light jerks.'),
          lift('Clean', 'clean', [sets(5, 2, 75)], quality),
          lift('Jerk with 2-sec dip pause', 'jerk', [sets(6, 1, 75)], 'Stay vertical through the pause; finish with fast footwork.'),
          lift('Front squat', 'front_squat', [sets(4, 3, 72)], 'Stand each rep with speed.'),
        ]),
        day('Heavy technical singles', [
          warmUp('Build gradually; every warm-up rep should look like the work reps.'),
          lift('Snatch', 'snatch', [sets(6, 1, 80)], quality),
          lift('Clean', 'clean', [sets(5, 1, 80)], quality),
          lift('Jerk from rack', 'jerk', [sets(5, 1, 80)], jerkCue),
          accessory('Hollow hold', 3, '25 sec'),
        ]),
      ],
    },
    {
      days: [
        day('Snatch strength + back squat', [
          warmUp('Overhead squat, tall snatch, then 3 hang snatches building to work weight.'),
          lift('Hang snatch below knee', 'snatch', [sets(5, 2, 75)], quality),
          lift('Snatch pull', 'snatch', [sets(3, 3, 105)], 'Keep the bar close and finish vertically.'),
          lift('Back squat', 'back_squat', [sets(4, 3, 77)], 'Leave 2 reps in reserve.'),
        ]),
        day('Clean strength + jerk timing', [
          warmUp('Tall clean, jerk dip holds, press in split, then 3 light jerks.'),
          lift('Clean', 'clean', [sets(5, 2, 78)], quality),
          lift('Jerk from rack', 'jerk', [sets(5, 1, 80)], jerkCue),
          lift('Front squat', 'front_squat', [sets(4, 3, 75)], 'Stand each rep with speed.'),
        ]),
        day('Heavy technical singles', [
          warmUp('Build gradually; every warm-up rep should look like the work reps.'),
          lift('Snatch', 'snatch', [sets(5, 1, 83)], quality),
          lift('Clean', 'clean', [sets(5, 1, 83)], quality),
          lift('Jerk from rack', 'jerk', [sets(5, 1, 83)], jerkCue),
          accessory('Strict press', 3, 6, 'Moderate load; finish every rep with a solid lockout.'),
        ]),
      ],
    },
    {
      days: [
        day('Snatch strength + back squat', [
          warmUp('Overhead squat, tall snatch, then 3 hang snatches building to work weight.'),
          lift('Hang snatch below knee', 'snatch', [sets(4, 2, 78)], quality),
          lift('Snatch pull', 'snatch', [sets(3, 2, 110)], 'Patient from the floor; do not turn it into a deadlift.'),
          lift('Back squat', 'back_squat', [sets(4, 3, 80)], 'No grinders; leave 1–2 reps in reserve.'),
        ]),
        day('Clean strength + jerk timing', [
          warmUp('Tall clean, jerk dip holds, press in split, then 3 light jerks.'),
          lift('Clean', 'clean', [sets(4, 2, 80)], quality),
          lift('Jerk from rack', 'jerk', [sets(5, 1, 85)], jerkCue),
          lift('Front squat', 'front_squat', [sets(4, 2, 80)], 'Strong brace and fast recovery.'),
        ]),
        day('Heavy technical singles', [
          warmUp('Build gradually; take 2 minutes between the final warm-ups and work sets.'),
          lift('Snatch', 'snatch', [sets(5, 1, 86)], quality),
          lift('Clean', 'clean', [sets(4, 1, 86)], quality),
          lift('Jerk from rack', 'jerk', [sets(4, 1, 86)], jerkCue),
          accessory('Dead bug', 2, '8 / side'),
        ]),
      ],
    },
    // Week 8: second deload.
    {
      days: [
        day('Deload snatch + squat', [
          warmUp('Easy mobility and empty-bar snatch positions.'),
          lift('Hang snatch', 'snatch', [sets(4, 2, 60)], 'Smooth and fast.'),
          lift('Snatch pull', 'snatch', [sets(2, 3, 85)]),
          lift('Back squat', 'back_squat', [sets(3, 3, 60)], 'This should feel easy.'),
        ]),
        day('Deload clean + jerk', [
          warmUp('Easy front-rack mobility and split-jerk footwork.'),
          lift('Clean', 'clean', [sets(4, 2, 65)], 'Smooth and fast.'),
          lift('Jerk from rack', 'jerk', [sets(4, 1, 65)], jerkCue),
          lift('Front squat', 'front_squat', [sets(3, 3, 60)], 'This should feel easy.'),
        ]),
        day('Technique singles', [
          warmUp('Keep the whole session relaxed and technical.'),
          lift('Snatch', 'snatch', [sets(4, 1, 70)], quality),
          lift('Clean', 'clean', [sets(3, 1, 70)], quality),
          lift('Jerk from rack', 'jerk', [sets(3, 1, 70)], jerkCue),
        ]),
      ],
    },
    // Weeks 9–10: peak with heavier singles and lower volume.
    {
      days: [
        day('Heavy snatch + back squat', [
          warmUp('Build with doubles through 60%, then singles. Do not rush the setup.'),
          lift('Snatch', 'snatch', [sets(5, 1, 85)], quality),
          lift('Snatch pull', 'snatch', [sets(3, 2, 105)], 'Same positions as the lift; no hitching.'),
          lift('Back squat', 'back_squat', [sets(3, 3, 80)], 'Leave 1–2 reps in reserve.'),
        ]),
        day('Heavy clean + jerk', [
          warmUp('Build cleans and jerks separately; rehearse a vertical dip every time.'),
          lift('Clean', 'clean', [sets(4, 1, 87)], quality),
          lift('Jerk from rack', 'jerk', [sets(5, 1, 85)], jerkCue),
          lift('Front squat', 'front_squat', [sets(3, 2, 80)], 'No grinders.'),
        ]),
        day('Competition-lift singles', [
          warmUp('Take normal meet-style warm-up jumps and reset fully before each single.'),
          lift('Snatch', 'snatch', [sets(4, 1, 88)], quality),
          lift('Clean', 'clean', [sets(3, 1, 90)], quality),
          lift('Jerk from rack', 'jerk', [sets(4, 1, 88)], jerkCue),
        ]),
      ],
    },
    {
      days: [
        day('Heavy snatch + back squat', [
          warmUp('Build with doubles through 60%, then singles. Do not rush the setup.'),
          lift('Snatch', 'snatch', [sets(4, 1, 88)], quality),
          lift('Snatch pull', 'snatch', [sets(2, 2, 110)], 'Same positions as the lift; no hitching.'),
          lift('Back squat', 'back_squat', [sets(3, 2, 85)], 'Strong doubles, not max-effort doubles.'),
        ]),
        day('Heavy clean + jerk', [
          warmUp('Build cleans and jerks separately; rehearse a vertical dip every time.'),
          lift('Clean', 'clean', [sets(4, 1, 90)], quality),
          lift('Jerk from rack', 'jerk', [sets(4, 1, 90)], jerkCue),
          lift('Front squat', 'front_squat', [sets(3, 2, 83)], 'No grinders.'),
        ]),
        day('Competition-lift singles', [
          warmUp('Take normal meet-style warm-up jumps; rest 2–3 minutes for work singles.'),
          lift('Snatch', 'snatch', [sets(3, 1, 92)], quality),
          lift('Clean', 'clean', [sets(3, 1, 92)], quality),
          lift('Jerk from rack', 'jerk', [sets(3, 1, 92)], jerkCue),
        ]),
      ],
    },
    // Week 11: taper. Finish every session feeling capable of more.
    {
      days: [
        day('Snatch opener practice', [
          warmUp('Use the same sequence you plan to use on test day.'),
          lift('Snatch', 'snatch', [sets(3, 1, 90)], 'These are opener-style reps. Stop after one miss.'),
          lift('Snatch pull', 'snatch', [sets(2, 2, 95)], 'Fast and precise.'),
          lift('Back squat', 'back_squat', [sets(2, 2, 70)], 'Easy, fast doubles.'),
        ]),
        day('Clean and jerk opener practice', [
          warmUp('Use the same sequence you plan to use on test day.'),
          lift('Clean', 'clean', [sets(3, 1, 90)], 'Opener-style reps; stop after one miss.'),
          lift('Jerk from rack', 'jerk', [sets(3, 1, 90)], 'Opener-style reps; balanced recovery.'),
          lift('Front squat', 'front_squat', [sets(2, 2, 65)], 'Easy, fast doubles.'),
        ]),
        day('Speed singles', [
          warmUp('Short warm-up; the goal is to leave fresh.'),
          lift('Snatch', 'snatch', [sets(3, 1, 75)], 'Fast and confident.'),
          lift('Clean', 'clean', [sets(2, 1, 75)], 'Fast and confident.'),
          lift('Jerk from rack', 'jerk', [sets(3, 1, 75)], jerkCue),
        ]),
      ],
    },
    // Week 12: test each lift on its own day. The final day exposes the reset button.
    {
      days: [
        day('Snatch test — goal 135 lb', [
          warmUp('Bar work, then 75, 95, 105 and 115 lb. Rest 2–3 minutes between attempts.'),
          lift(
            'Snatch attempts',
            'snatch',
            [sets(1, 1, 96), sets(1, 1, 100), sets(1, 1, 104), sets(1, 1, 108)],
            'With a 125 lb max: 120, 125, 130, then 135. Take 135 only after a solid 130. Stop after two misses.',
          ),
          accessory('Easy back squat', 2, 3, 'Use about 50% and move quickly, or skip if the test was taxing.'),
        ]),
        day('Clean test', [
          warmUp('Bar work, then 95, 135, 165 and 185 lb. Rest 2–3 minutes between attempts.'),
          lift(
            'Clean attempts',
            'clean',
            [sets(1, 1, 93), sets(1, 1, 98), sets(1, 1, 100), sets(1, 1, 102.5)],
            'With a 205 lb max: about 190, 200, 205, then 210. Stop after two misses or any unsafe recovery.',
          ),
          accessory('Front-rack breathing', 2, '5 breaths', 'Light bar, full brace and relaxed hands.'),
        ]),
        day('Jerk test', [
          warmUp('Press in split and jerk footwork, then 75, 95, 115 and 125 lb from the rack.'),
          lift(
            'Jerk attempts from rack',
            'jerk',
            [sets(1, 1, 96), sets(1, 1, 100), sets(1, 1, 104), sets(1, 1, 108)],
            'With a 135 lb max: about 130, 135, 140, then 145. Take the next jump only after a stable lockout.',
          ),
          accessory('Cooldown', 1, '5 min', 'Easy walk, shoulders and hips. Record what worked before resetting.'),
        ]),
      ],
    },
  ],
}
