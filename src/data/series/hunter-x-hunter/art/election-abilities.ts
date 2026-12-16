import type { Drawings } from '~/data/art/stroke'
import { circle } from '~/lib/svg/primitives'

import { MOTORBIKE } from './election'

/** The abilities first shown in the Election arc (#2096). */
export const ELECTION_ABILITY_DRAWINGS = {
  // Three people seen from behind, each with one long needle standing out of
  // the back of the head, the near needle's round head in tint and short
  // open lines of aura around it: Needle People, the passers-by Illumi turns
  // into soldiers, episode 142 / chapter 328. No faces.
  'needle-people': [
    { d: circle(111.5, 29.5, 4.5), role: 'accent' },
    { d: 'M89 74 L108.5 33.5' },
    { d: circle(80, 92, 22) },
    { d: 'M58 94 Q53 96 56 103 M102 94 Q107 96 104 103', role: 'soft' },
    { d: 'M73 113 L71 124 M87 113 L89 124', role: 'soft' },
    { d: 'M108 26.5 Q110 24.5 113 25', role: 'soft' },
    { d: 'M36 170 Q40 128 80 124 Q120 128 124 170' },
    { d: circle(32, 74, 13) },
    { d: 'M10 120 Q12 94 32 90 Q52 94 54 112' },
    { d: 'M27 62 L17 41', role: 'soft' },
    { d: circle(15.5, 37.5, 3.5), role: 'soft' },
    { d: circle(128, 72, 13) },
    { d: 'M106 112 Q108 92 128 88 Q148 92 150 120' },
    { d: 'M133 60 L143 39', role: 'soft' },
    { d: circle(144.5, 35.5, 3.5), role: 'soft' },
    { d: 'M118 22 l6 -5 M121 32 l8 1 M104 22 l-4 -7', role: 'ambient' },
  ],
  // Tsubone's motorbike, its headlamp in tint as on her own stage, with
  // the riders' aura rising off the seat in open lines and speed lines
  // trailing behind: Rider's High, which Amane and Canary fuel with their
  // aura, episode 142 / chapter 328. The riders are left off.
  'riders-high': [
    ...MOTORBIKE,
    {
      d: 'M68 90 Q72 82 68 74 M80 88 Q84 80 80 72 M92 90 Q96 82 92 74',
      role: 'ambient',
    },
    { d: 'M2 112 H24 M8 124 H20 M0 136 H12', role: 'ambient' },
  ],
} satisfies Drawings
