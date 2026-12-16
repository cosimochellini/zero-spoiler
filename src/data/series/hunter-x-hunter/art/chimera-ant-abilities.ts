import { type Drawings, moved, softened, type Stroke } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

import {
  APR,
  KNOV_PORTAL,
  MOREL_PIPE,
  SHOOT_CAGE,
  SHOOT_HAND,
  SMOKE_RABBIT,
} from './chimera-ant-hunters'
import { DOCTOR_BLYTHE } from './chimera-ant-phase-5'
import { KITE_CARBINE, RAINBOW_HEAD } from './chimera-ant-returning'
import { BISCUIT_COOKIE } from './greed-island'

/** The strokes with the first, the object's outline, put in tint. */
function accented(strokes: Stroke[]): Stroke[] {
  return strokes.map((stroke, at) =>
    at === 0 ? { ...stroke, role: 'accent' } : stroke,
  )
}

/** The abilities first shown in Chimera Ant chapters 186–222 (#2095). */
export const CHIMERA_ANT_ABILITY_DRAWINGS = {
  // Pokkle's arrow of aura flying up to the right, its head in tint as on
  // his own stage, the shaft in open muted lines and flames bursting from
  // the head: Red Arrow, which kills an Ant, episode 79 / chapter 190.
  'red-arrow': [
    ...moved(RAINBOW_HEAD, 'translate(104 70) scale(1.5) translate(-117 -85)'),
    { d: 'M80.6 70 L84 74 L104 93.4', role: 'soft' },
    {
      d: 'M88 80 L72 96 M66 102 L50 118 M44 124 L28 140 M93 85 L77 101 M71 107 L55 123 M49 129 L33 145',
      role: 'ambient',
    },
    {
      d: 'M124 38 Q134 30 130 18 M132 50 Q146 50 152 40 M116 34 Q110 24 116 12 M138 60 Q150 64 156 58',
      role: 'ambient',
    },
    { d: 'M26 150 l-8 4 M22 142 l-10 -2 M34 154 l-2 8', role: 'ambient' },
  ],
  // The same arrowhead turned to fly level, with the shaft and long speed
  // lines trailing it: Orange Arrow, the fastest of Pokkle's arrows, which
  // an Ant catches in flight, episode 80 / chapter 190.
  'orange-arrow': [
    ...moved(
      RAINBOW_HEAD,
      'translate(116 100) rotate(45) scale(1.3) translate(-117 -85)',
    ),
    { d: 'M101.7 85.7 L104 90 L101.7 114.3', role: 'soft' },
    { d: 'M102 96 H40 M102 104 H40', role: 'ambient' },
    {
      d: 'M30 96 H14 M30 104 H6 M60 82 H20 M70 118 H28 M86 74 H58 M92 126 H64',
      role: 'ambient',
    },
    shadow(84, 160, 60),
  ],
  // A bolt of lightning striking the ground, its outline in tint and its
  // second face drawn behind it, with crackles and the burst where it
  // lands: Thunderbolt, which Killua brings down on Rammot from a leap,
  // episode 81 / chapter 191.
  'thunderbolt': [
    { d: 'M58 6 H104 L82 64 H112 L66 150 L76 88 H46 Z', role: 'accent' },
    { d: 'M104 6 L109 10 L88 64 M112 64 L117 68 L72 148', role: 'soft' },
    {
      d: 'M30 34 l-6 6 l6 4 l-6 6 M130 24 l6 6 l-6 4 l6 6 M132 96 l8 4 l-4 6 M24 110 l-8 2 l4 6',
      role: 'ambient',
    },
    {
      d: 'M44 148 l-12 -6 M88 148 l12 -6 M58 138 l-6 -10 M76 138 l6 -10',
      role: 'ambient',
    },
    { d: 'M4 152 H156', role: 'ambient', dashed: true },
    shadow(66, 164, 44),
  ],
  // The long carbine of Crazy Slots, its barrel in tint, with the flash of
  // a shot at its muzzle: the weapon Kite draws in his first scene, episode
  // 76, and shoots the Ants with in chapter 193. The clown at one end is
  // left off: the wiki does not say how it looks.
  'crazy-slots': [
    ...moved(
      accented(KITE_CARBINE),
      'translate(80 104) rotate(-14) scale(1.15) translate(-84 -154)',
    ),
    {
      d: 'M150 64 l6 -8 M154 72 h6 M152 80 l6 4 M142 62 l0 -8',
      role: 'ambient',
    },
    shadow(80, 150, 66),
  ],
  // Gon's right hand held up in the scissors of his chant, the hand's
  // outline in tint, and the blade of aura along the two fingers in open
  // lines: Scissors, which cuts an Ant in two, episode 82 / chapter 193.
  'scissors': [
    {
      d: 'M58 176 L56 122 Q54 108 62 104 V52 Q62 44 68 44 Q74 44 74 52 V102 H76 V44 Q76 36 82 36 Q88 36 88 44 V104 Q100 102 108 108 Q114 114 110 124 Q112 134 104 138 L102 176',
      role: 'accent',
    },
    {
      d: 'M88 104 Q98 110 96 122 M94 124 Q102 128 104 138 M68 92 V102 M82 92 V102',
      role: 'soft',
    },
    { d: 'M56 124 Q72 116 92 124 Q98 128 92 134 Q74 132 58 136', role: 'soft' },
    { d: 'M58 50 L76 2 L92 40', role: 'ambient' },
    { d: 'M70 34 L77 12 M84 26 L78 10', role: 'ambient' },
    { d: 'M98 150 l6 -4 M98 162 l6 -4 M100 138 l6 -4', role: 'ambient' },
    {
      d: 'M52 176 L50 196 M108 176 L110 196 M52 176 Q80 184 108 176',
      role: 'soft',
    },
  ],
  // Kite's huge scythe of aura, its blade in tint, the circle of its swing
  // in open lines and two tree stumps cut clean beside it: Silent Waltz,
  // episode 83 / chapter 196. No clown is drawn.
  'silent-waltz': [
    { d: 'M116 26 C92 6 50 8 20 36 C50 24 86 24 112 40 Z', role: 'accent' },
    { d: 'M112 34 L34 178 M121 39 L43 182 M34 178 L43 182' },
    { d: 'M108 30 L124 38 M76 110 l10 5 M64 132 l10 5', role: 'soft' },
    { d: 'M100 54 l6 3 M88 76 l6 3 M52 142 l6 3', role: 'ambient' },
    {
      d: 'M6 112 C24 98 136 98 154 112 M6 112 C24 126 136 126 154 112',
      role: 'ambient',
    },
    {
      d: 'M14 162 V134 L32 128 V162 M128 162 V130 L148 136 V162',
      role: 'soft',
    },
    { d: 'M4 162 H156', role: 'ambient', dashed: true },
  ],
  // Doctor Blythe, the giant doll Neferpitou conjures, sitting with no
  // face, its head in tint, the cord from Neferpitou's tail running to it,
  // and a scalpel and a curved needle at its feet: the aura that takes
  // shape as Neferpitou decides to fix Kite's body, episode 86 / chapter
  // 200.
  'doctor-blythe': [
    ...moved(
      accented(DOCTOR_BLYTHE.slice(0, 3)),
      'translate(72 104) scale(2) translate(-30 -140)',
    ),
    { d: 'M96 122 l7 -5 M98 136 l7 -5 M96 150 l6 -4', role: 'ambient' },
    { d: 'M98 150 C124 156 146 146 156 118', role: 'soft' },
    { d: 'M14 184 L52 176 L53 179 L16 187 Z M52 176 L66 174 L53 179' },
    { d: 'M100 184 Q108 174 124 178', role: 'soft' },
    shadow(72, 180, 50),
  ],
  // One of Cookie's hands pressing on a sleeper's back, its outline in
  // tint, with the quick strokes of the massage above the fingers and her
  // other hand behind it: Piano Massage, which gives Gon and Killua a
  // night's rest in half an hour, episode 86 / chapter 201. No figure and
  // no face.
  'piano-massage': [
    ...moved(
      accented(BISCUIT_COOKIE.slice(0, 2)),
      'translate(-142 52) scale(1.5)',
    ),
    ...moved(
      softened(BISCUIT_COOKIE.slice(0, 1)),
      'translate(302 70) scale(-1.3 1.3)',
    ),
    {
      d: 'M44 168 l-2 -6 M53 170 l0 -7 M62 170 l2 -6 M70 168 l3 -6',
      role: 'ambient',
    },
    { d: 'M2 176 Q40 160 86 166 Q124 170 158 158', role: 'soft' },
    { d: 'M2 190 Q60 184 158 184', role: 'soft' },
    { d: 'M30 182 l6 -4 M72 182 l6 -4 M114 180 l6 -4', role: 'ambient' },
  ],
  // A portal of Hide and Seek on the ground, its edge in tint, with the
  // long bundle wrapped in cloth rising out of it, its far side hatched:
  // Knov pulls Morel's pipe out of the ground, episode 86 / chapter 202.
  'hide-and-seek': [
    ...moved(KNOV_PORTAL, 'translate(80 160) scale(1.7) translate(-116 -168)'),
    { d: 'M66 158 L104 32 M92 162 L128 40' },
    { d: ellipse(116, 36, 12, 5), role: 'soft' },
    {
      d: 'M74 132 Q88 138 100 140 M84 98 Q98 104 110 106 M94 64 Q108 70 120 72',
      role: 'soft',
    },
    { d: 'M108 116 l6 -3 M114 92 l6 -3 M120 66 l5 -3', role: 'ambient' },
  ],
  // Smoke rising from the bowl of Morel's pipe, lying small at the bottom,
  // and taking the shape of rabbits running off to the right, the nearest
  // in tint: Deep Purple, which he sends towards the nest, episode 86 /
  // chapter 202.
  'deep-purple': [
    ...moved(softened(MOREL_PIPE), 'translate(2 82) scale(0.6)'),
    {
      d: 'M81 148 Q72 136 80 124 Q88 112 76 100 Q66 90 72 78',
      role: 'ambient',
    },
    {
      d: SMOKE_RABBIT,
      role: 'accent',
      transform: 'translate(60 78) scale(2.6)',
    },
    {
      d: SMOKE_RABBIT,
      role: 'soft',
      transform: 'translate(106 64) scale(1.8)',
    },
    {
      d: SMOKE_RABBIT,
      role: 'ambient',
      transform: 'translate(136 44) scale(1.2)',
    },
    {
      d: 'M72 78 Q96 72 100 64 M100 64 Q122 52 130 44 M130 44 Q144 36 150 30',
      role: 'ambient',
    },
  ],
  // A.P.R., Hakoware's winged mascot, seen from behind and clinging to a
  // forearm, its body in tint: Knuckle's first punch lends Gon aura,
  // episode 90 / chapter 210. No face and no number.
  'hakoware': [
    ...moved(accented(APR), 'translate(80 86) scale(2.6) translate(-136 -30)'),
    { d: 'M94 66 l6 -5 M98 78 l6 -5 M96 90 l5 -4', role: 'ambient' },
    { d: 'M0 140 C44 130 100 124 160 116 M0 182 C46 172 102 162 160 152' },
    { d: 'M124 132 l6 -4 M138 130 l6 -4 M150 128 l6 -4', role: 'ambient' },
    { d: 'M40 40 Q34 30 40 20 M120 40 Q126 30 120 20', role: 'ambient' },
  ],
  // The birdcage of Hotel Rafflesia, in tint, hanging from one of Shoot's
  // floating hands, with a dark swirl inside it: after his blow, part of
  // Killua's face is gone as if into a dark hole, episode 90 / chapter
  // 212.
  'hotel-rafflesia': [
    ...moved(SHOOT_CAGE, 'translate(80 112) scale(2.6) translate(-130 -131)'),
    { d: SHOOT_HAND, transform: 'translate(80 24) rotate(180) scale(1.8)' },
    { d: `${circle(80, 56, 4)} M80 40 V52`, role: 'soft' },
    {
      d: 'M90 120 C92 106 70 104 68 118 C66 130 86 134 88 122 C90 114 76 112 76 120',
      role: 'ambient',
    },
    { d: 'M100 80 l6 -4 M104 110 l6 -4 M104 140 l6 -4', role: 'ambient' },
    shadow(80, 176, 44),
  ],
} satisfies Drawings
