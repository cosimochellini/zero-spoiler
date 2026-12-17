import {
  accented,
  type Drawings,
  moved,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

import {
  APR,
  BLACK_WIDOW,
  KNOV_PORTAL,
  MOREL_PIPE,
  PALM_BALL,
  SHOOT_CAGE,
  SHOOT_HAND,
  SMOKE_RABBIT,
} from './chimera-ant-hunters'
import {
  IKALGO_FLEA,
  IKALGO_RIFLE,
  MELEORON_FADING,
  WELFIN_MISSILEMAN,
} from './chimera-ant-phase-3'
import { BODHISATTVA_PALM, NETERO_GETA } from './chimera-ant-phase-4'
import {
  DOCTOR_BLYTHE,
  PITOU_HEAD,
  POUF_SCALES,
  TERPSICHORA,
} from './chimera-ant-phase-5'
import { KITE_CARBINE, RAINBOW_HEAD } from './chimera-ant-returning'
import { POUF_WINGS } from './chimera-ant-royals'
import { ZAZAN_TAIL } from './chimera-ant-squads'
import { BISCUIT_COOKIE } from './greed-island'
import { DRAGON_HEAD } from './yorknew-abilities'
import {
  BONOLENOV_SPEAR,
  PHINKS_FIST,
  SHALNARK_ANTENNA,
  SHALNARK_PHONE,
} from './yorknew-city'
import { KALLUTO_FAN } from './zoldyck'

/**
 * A dragonfly seen from above, its body and head, the fore wings in tint
 * and the hind wings plain: Satellite Dragonflies and Super Eye draw it.
 */
const DRAGONFLY: Stroke[] = [
  {
    d: 'M80 56 C62 44 28 40 14 48 C20 58 56 62 80 60 M80 56 C98 44 132 40 146 48 C140 58 104 62 80 60',
    role: 'accent',
  },
  {
    d: 'M80 66 C62 62 28 68 18 80 C28 86 60 78 80 70 M80 66 C98 62 132 68 142 80 C132 86 100 78 80 70',
  },
  {
    d: `M77 46 Q75 54 77 62 L78 130 Q80 134 82 130 L83 62 Q85 54 83 46 Z ${circle(80, 40, 6)}`,
  },
  {
    d: 'M78 82 H82 M78 94 H82 M78 106 H82 M78 118 H82 M40 50 Q48 54 60 54 M120 50 Q112 54 100 54',
    role: 'soft',
  },
]

/**
 * One of Shaiapouf's small winged copies at the origin, a stalk and two
 * wings: Beelzebub and Wink Blue draw it. No face.
 */
const POUF_COPY = 'M0 0 v9 M0 2 q-8 -7 -9 1 q3 4 9 -1 q8 -7 9 1 q-3 4 -9 -1'

/** The bodhisattva's palm laid about its own centre, to be moved. */
const PALM_AT_ORIGIN = 'translate(-77 -45)'

/** A surfboard of Inamura, its rail and fin: three drawings keep it. */
const SURFBOARD: Stroke[] = [
  { d: 'M0 -70 C16 -50 18 40 0 70 C-18 40 -16 -50 0 -70 Z', role: 'accent' },
  { d: 'M0 -66 V66 M4 62 C10 40 12 -40 4 -64', role: 'soft' },
]

/**
 * The abilities first shown in Chimera Ant chapters 186–222 (#2095),
 * 223–260 (#2146) and 261–318 (#2147).
 */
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
  // face, its head in tint, the cord from Neferpitou's tail running to
  // it: the aura that takes shape as Neferpitou decides to fix Kite's
  // body, episode 86 / chapter 200. No tools: the wiki describes them only
  // from later chapters.
  'doctor-blythe': [
    ...moved(
      accented(DOCTOR_BLYTHE.slice(0, 3)),
      'translate(72 104) scale(2) translate(-30 -140)',
    ),
    { d: 'M96 122 l7 -5 M98 136 l7 -5 M96 150 l6 -4', role: 'ambient' },
    { d: 'M98 150 C124 156 146 146 156 118', role: 'soft' },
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
  // The birdcage of Hotel Rafflesia, in tint and empty, hanging from one
  // of Shoot's floating hands: the ability first shows at episode 90 /
  // chapter 212, where part of Killua's face is gone after Shoot's blow.
  // What the cage holds is told only at chapter 222 / episode 95, so
  // nothing is drawn inside it.
  'hotel-rafflesia': [
    ...moved(SHOOT_CAGE, 'translate(80 112) scale(2.6) translate(-130 -131)'),
    { d: SHOOT_HAND, transform: 'translate(80 24) rotate(180) scale(1.8)' },
    { d: `${circle(80, 56, 4)} M80 40 V52`, role: 'soft' },
    { d: 'M100 80 l6 -4 M104 110 l6 -4 M104 140 l6 -4', role: 'ambient' },
    shadow(80, 176, 44),
  ],
  // Zazan's stinger close up, the bulb and barb in tint as on her own
  // drawing, a drop at the barb's point and open lines round it: Queen
  // Shot, which turns a captured human into her servant, episode 96 /
  // chapter 224.
  'queen-shot': [
    ...moved(ZAZAN_TAIL, 'translate(84 96) scale(1.3) translate(-100 -76)'),
    {
      d: 'M64 152 C60 158 60 164 65 164 C70 164 70 158 64 152 Z',
      role: 'soft',
    },
    {
      d: 'M146 70 l10 -4 M148 92 h10 M144 114 l9 5 M100 54 l-4 -9 M118 50 l2 -10',
      role: 'ambient',
    },
  ],
  // Bonolenov's spear standing upright, in tint as on his stage, and on
  // both sides of it the open lines of the music his dance plays: Battle
  // Cantabile: Prologue, episode 96 / chapter 225. No body.
  'battle-cantabile-prologue': [
    ...moved(BONOLENOV_SPEAR, 'translate(-23 -4)'),
    {
      d: 'M58 60 Q50 70 58 80 M48 52 Q36 70 48 88 M38 44 Q22 70 38 96',
      role: 'ambient',
    },
    {
      d: 'M100 92 Q108 102 100 112 M110 84 Q122 102 110 120 M120 76 Q136 102 120 128',
      role: 'ambient',
    },
    { d: 'M4 174 H156', role: 'ambient', dashed: true },
    shadow(80, 184, 40),
  ],
  // A huge round boulder in tint, banded like the planet Jupiter, its far
  // side hatched, rushing over a crater with open lines of motion behind
  // it: Battle Cantabile: Jupiter, episode 96 / chapter 227.
  'battle-cantabile-jupiter': [
    { d: circle(80, 92, 46), role: 'accent' },
    {
      d: 'M37 76 Q80 88 123 76 M35 98 Q80 110 125 98 M42 118 Q80 128 118 118',
      role: 'soft',
    },
    {
      d: 'M112 112 l8 -6 M104 124 l8 -6 M94 132 l8 -6 M118 96 l6 -4',
      role: 'ambient',
    },
    { d: 'M24 74 H6 M28 92 H4 M24 110 H6', role: 'ambient' },
    { d: ellipse(80, 160, 66, 12), role: 'soft' },
    {
      d: 'M14 160 l-8 -4 M146 160 l8 -4 M40 170 l-4 8 M120 170 l4 8',
      role: 'ambient',
    },
  ],
  // Phinks's fist and forearm, the fist's outline in tint, with the open
  // lines of his arm's turns wound round it: Ripper Cyclotron, which kills
  // an Ant at the fifteenth turn, episode 96 / chapter 226.
  'ripper-cyclotron': [
    ...moved(
      accented(PHINKS_FIST),
      'translate(80 108) scale(1.6) translate(-118 -130)',
    ),
    { d: 'M30 128 C14 96 34 50 80 44 C120 40 148 70 140 104', role: 'ambient' },
    {
      d: 'M24 150 C10 120 16 84 36 62 M136 128 C146 148 140 168 124 180',
      role: 'ambient',
    },
    shadow(80, 192, 40),
  ],
  // Kalluto's paper fan held open, its leaf in tint as on his stage, and
  // a stream of confetti winding up from it: Dance of the Serpent's Bite,
  // which cuts an Ant apart, episode 96 / chapter 226.
  'dance-of-the-serpents-bite': [
    ...moved(KALLUTO_FAN, 'translate(64 150) scale(2) translate(-110 -165)'),
    {
      d: 'M90 98 C112 80 142 76 140 54 C138 34 110 40 112 22 C113 12 124 6 136 6',
      role: 'soft',
    },
    {
      d: 'M100 86 l4 2 M120 76 l3 3 M138 68 l4 -1 M134 42 l3 3 M116 34 l4 -1 M110 16 l3 3 M128 10 l4 1 M146 52 l3 2',
      role: 'ambient',
    },
    shadow(70, 186, 40),
  ],
  // One of Shalnark's antennas, tip down, in tint, with open lines of aura
  // bursting round it, and his phone small beside it: he stabs it into
  // himself and turns Autopilot on, episode 96 / chapter 227.
  'autopilot': [
    ...moved(accented(SHALNARK_ANTENNA), 'translate(70 150) scale(2.4)'),
    {
      d: 'M24 52 l-10 -6 M116 52 l10 -6 M14 96 h-10 M126 96 h10 M24 140 l-10 6 M70 4 V-6',
      role: 'ambient',
    },
    ...moved(softened(SHALNARK_PHONE), 'translate(100 104) scale(0.45)'),
    shadow(80, 180, 50),
  ],
  // A net of silk hanging from the ceiling and closing in a dome, its
  // outline in tint, its threads and rings soft: Love Shower, which Pike
  // casts over Shizuku, episode 97 / chapter 227.
  'love-shower': [
    {
      d: 'M14 166 C20 110 44 50 80 14 C116 50 140 110 146 166',
      role: 'accent',
    },
    {
      d: 'M80 14 C66 70 58 120 56 168 M80 14 V170 M80 14 C94 70 102 120 104 168',
      role: 'soft',
    },
    {
      d: 'M42 66 Q80 80 118 66 M28 108 Q80 126 132 108 M18 146 Q80 166 142 146',
      role: 'soft',
    },
    { d: 'M0 10 H160', role: 'soft' },
    { d: 'M10 6 l6 -6 M40 6 l6 -6 M110 6 l6 -6 M140 6 l6 -6', role: 'ambient' },
    { d: 'M4 172 H156', role: 'ambient', dashed: true },
    shadow(80, 182, 64),
  ],
  // The three inverted crosses of Feitan's suit, as a symbol, the middle
  // one in tint, with open lines of aura rising round them: Pain Packer,
  // which covers him once he is hurt, episode 97 / chapter 229.
  'pain-packer': [
    {
      d: 'M76 26 H84 V116 H100 V124 H84 V160 H76 V124 H60 V116 H76 Z',
      role: 'accent',
    },
    {
      d: 'M38 46 H46 V124 H58 V131 H46 V160 H38 V131 H26 V124 H38 Z M114 46 H122 V124 H134 V131 H122 V160 H114 V131 H102 V124 H114 Z',
    },
    { d: 'M84 26 l3 3 V113 M122 46 l3 3 V121', role: 'soft' },
    {
      d: 'M14 150 Q8 120 16 92 Q22 70 14 44 M146 150 Q152 120 144 92 Q138 70 146 44',
      role: 'ambient',
    },
    { d: 'M4 166 H156', role: 'ambient', dashed: true },
    shadow(80, 176, 60),
  ],
  // A small sun in tint rising over the ground, its rays and the heat
  // under it in open lines: Rising Sun, which burns Zazan to death,
  // episode 97 / chapter 229.
  'rising-sun': [
    { d: circle(80, 66, 30), role: 'accent' },
    { d: circle(80, 66, 20), role: 'soft' },
    {
      d: 'M80 26 V12 M80 106 V120 M40 66 H26 M120 66 H134 M52 38 l-10 -10 M108 38 l10 -10 M52 94 l-10 10 M108 94 l10 10',
      role: 'ambient',
    },
    {
      d: 'M44 140 Q52 132 60 140 Q68 148 76 140 Q84 132 92 140 Q100 148 108 140 Q116 132 124 140',
      role: 'ambient',
    },
    { d: 'M4 156 H156', role: 'ambient', dashed: true },
    shadow(80, 168, 50),
  ],
  // The bullet-shaped flea of Ikalgo's rifle close up, in tint, with its
  // motion lines, and the rifle small behind it: Fleadom, fired at Killua
  // from a high cliff, episode 100 / chapter 236.
  'fleadom': [
    ...moved(
      accented(IKALGO_FLEA.slice(0, 1)),
      'translate(104 70) scale(3.6) translate(-145 -36)',
    ),
    { d: 'M78 112 L92 98 M70 100 L84 86 M88 124 L100 112', role: 'ambient' },
    ...moved(softened(IKALGO_RIFLE), 'translate(-6 96) scale(0.62)'),
  ],
  // A dragonfly flying, its fore wings in tint, another small behind it
  // and the treetops below: Satellite Dragonflies, which keep watch from
  // above, episode 100 / chapter 237.
  'satellite-dragonflies': [
    ...DRAGONFLY,
    ...moved(softened(DRAGONFLY.slice(0, 3)), 'translate(116 2) scale(0.3)'),
    {
      d: 'M4 172 Q14 156 26 166 Q36 150 50 164 Q62 152 74 166 Q86 154 98 166 Q112 150 124 164 Q136 154 146 166 Q152 160 156 164',
      role: 'soft',
    },
    {
      d: 'M20 176 l6 -4 M60 176 l6 -4 M100 176 l6 -4 M140 176 l6 -4',
      role: 'ambient',
    },
  ],
  // A dragonfly high above a grid laid on the ground in perspective, its
  // fore wings in tint, the dashed lines of its sight falling on one
  // square: Super Eye, which shows Killua's position as coordinates,
  // episode 100 / chapter 237.
  'super-eye': [
    ...moved(DRAGONFLY, 'translate(80 18) scale(0.6) translate(-80 -40)'),
    {
      d: 'M36 120 H124 L156 186 H4 Z M58 120 L40 186 M80 120 V186 M102 120 L120 186 M28 136 H132 M18 158 H142',
      role: 'soft',
    },
    { d: 'M80 72 L92 146 M80 72 L108 146', role: 'ambient', dashed: true },
    { d: 'M88 136 H110 L116 158 H90 Z', role: 'ambient' },
  ],
  // A cave's ceiling with its stalactites and, from the tip of one, an
  // octopus tentacle hanging in tint, its suckers soft, over the ripples
  // of the lake below: Ikalgo, out of the body he moved once it was
  // struck down, as the fight in the cave ends, episode 101 / chapter 238.
  'living-dead-dolls': [
    { d: 'M0 8 H160', role: 'soft' },
    {
      d: 'M14 8 L24 40 L34 8 M56 8 L70 58 L84 8 M112 8 L120 36 L128 8 M140 8 L146 26 L152 8',
    },
    {
      d: 'M66 52 C58 76 78 90 68 112 C58 134 74 152 94 142 C106 134 100 118 88 122 M74 54 C70 78 88 92 78 114 C70 130 80 140 92 134',
      role: 'accent',
    },
    {
      d: dots([
        [64, 80],
        [66, 96],
        [60, 116],
        [64, 132],
      ]),
      role: 'soft',
    },
    {
      d: 'M14 166 Q30 160 46 166 M60 174 Q80 166 100 174 M112 164 Q128 158 146 164',
      role: 'ambient',
    },
    { d: `${circle(108, 154, 3)} ${circle(116, 144, 2)}`, role: 'ambient' },
  ],
  // Meleoron's tail fading out over its branch, the half still seen in
  // tint, as on his stage: Perfect Plan, which hides him while he holds
  // his breath, episode 102 / chapter 242.
  'perfect-plan': [
    ...moved(
      MELEORON_FADING,
      'translate(80 96) scale(1.25) translate(-76 -64)',
    ),
    shadow(84, 186, 36),
  ],
  // A small bird in tint on Meleoron's branch, and a finger touching it,
  // both inside the same open lines: God's Accomplice, which hides whoever
  // he touches, episode 102 / chapter 243. No face.
  'gods-accomplice': [
    { d: 'M0 132 Q80 118 160 104 M0 144 Q80 130 160 116' },
    {
      d: 'M24 140 l5 -4 M64 134 l5 -4 M112 126 l5 -4 M144 120 l5 -4',
      role: 'ambient',
    },
    {
      d: 'M74 102 C74 82 98 74 112 84 L126 78 L120 92 C124 108 110 118 94 118 C84 118 74 112 74 102 Z M74 106 L50 116 L56 102',
      role: 'accent',
    },
    { d: 'M92 118 V126 M102 118 V124 M84 110 Q92 114 100 112', role: 'soft' },
    {
      d: 'M0 76 H52 Q64 76 64 88 Q64 100 52 100 H0 M48 78 Q56 80 56 88 Q56 96 48 98',
      role: 'soft',
    },
    {
      d: 'M10 66 Q70 50 116 62 Q138 70 132 96 M10 110 Q40 118 66 114',
      role: 'ambient',
    },
  ],
  // The small device of Rental Pod in 3/4, its outline in tint, the
  // display soft and the side hatched, with a receipt printing out of its
  // top: Leol borrows Flutter's abilities with it, episode 104 / chapter
  // 248.
  'rental-pod': [
    {
      d: 'M60 70 H96 Q100 70 100 74 V156 Q100 160 96 160 H60 Q56 160 56 156 V74 Q56 70 60 70 Z',
      role: 'accent',
    },
    { d: 'M60 70 L66 64 H102 Q106 64 106 68 V150 L100 156 M100 74 L105 67' },
    { d: 'M62 78 H94 V110 H62 Z', role: 'soft' },
    { d: 'M68 67 L70 18 H94 L92 67', role: 'soft' },
    { d: 'M70 18 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4', role: 'soft' },
    { d: 'M101 96 l4 -4 M101 116 l4 -4 M101 136 l4 -4', role: 'ambient' },
    shadow(80, 176, 40),
  ],
  // Two hands held palm to palm and opened, and between them a portal of
  // Hide and Seek standing upright, its edge in tint: Scream, which Knov
  // closes round an Ant's head, episode 106 / chapter 251.
  'scream': [
    ...moved(
      KNOV_PORTAL,
      'translate(80 104) rotate(90) scale(1.2) translate(-116 -168)',
    ),
    {
      d: 'M22 182 L30 130 Q24 96 34 74 Q40 64 46 72 L52 100 Q60 114 58 136 L56 182 M138 182 L130 130 Q136 96 126 74 Q120 64 114 72 L108 100 Q100 114 102 136 L104 182',
    },
    { d: 'M34 120 Q42 116 50 122 M126 120 Q118 116 110 122', role: 'soft' },
  ],
  // A surfboard standing on its tail in tint, a small trident harpoon
  // beside it and rain falling across both, a wave rising behind: Inamura,
  // episode 107 / chapter 253.
  'inamura': [
    ...moved(SURFBOARD, 'translate(70 104) rotate(-12)'),
    {
      d: 'M120 48 V176 M112 48 V60 Q120 64 128 60 V48 M120 40 V60',
      role: 'soft',
    },
    {
      d: 'M14 20 l-6 12 M40 10 l-6 12 M108 12 l-6 12 M140 22 l-6 12 M22 70 l-6 12 M146 80 l-6 12',
      role: 'ambient',
    },
    {
      d: 'M2 178 C30 166 52 186 80 176 C108 166 130 186 158 176',
      role: 'soft',
    },
    shadow(80, 190, 50),
  ],
  // A whirlpool turning in on itself and, above its centre, the trident
  // harpoon pointing down in tint: Tornave, the move Leol calls his own,
  // episode 107 / chapter 253.
  'tornave': [
    {
      d: 'M14 136 C14 110 146 110 146 136 C146 158 34 160 34 138 C34 122 126 122 126 138 C126 150 56 152 56 140 C56 132 104 132 104 140 C104 146 80 146 80 142',
    },
    {
      d: 'M80 12 V100 M68 100 H92 M68 100 V112 L64 106 M80 100 V122 M92 100 V112 L96 106',
      role: 'accent',
    },
    {
      d: 'M14 136 C18 152 40 164 80 166 M146 136 C142 152 120 164 80 166',
      role: 'soft',
    },
    {
      d: 'M8 120 l-6 -6 M152 120 l6 -6 M20 108 l-4 -8 M140 108 l4 -8',
      role: 'ambient',
    },
    shadow(80, 180, 60),
  ],
  // A giant wave curling over, a surfboard in tint riding its crest:
  // Big Wall, which holds Morel under the water, episode 107 / chapter
  // 254.
  'big-wall': [
    {
      d: 'M4 182 C8 120 36 54 96 34 C136 22 158 44 150 64 C140 52 122 54 118 68 C114 86 128 98 142 96',
    },
    {
      d: 'M24 182 C30 130 54 80 100 62 M44 182 C50 146 70 110 104 92',
      role: 'soft',
    },
    ...moved(SURFBOARD, 'translate(96 22) rotate(70) scale(0.4)'),
    { d: 'M150 64 l6 -6 M146 50 l8 -2 M136 36 l6 -6', role: 'ambient' },
    { d: 'M60 188 Q90 180 120 188 Q140 194 158 186', role: 'ambient' },
  ],
  // Zeno's aura dragon diving head first, its horns in tint, a smaller
  // dragon falling beside it and the palace's roofs below: Dragon Dive,
  // which breaks the dragon apart over the palace, episode 111 / chapter
  // 263. No eye.
  'dragon-dive': [
    ...moved(
      DRAGON_HEAD,
      'translate(84 92) rotate(142) scale(0.85) translate(-80 -100)',
    ),
    ...moved(
      softened(DRAGON_HEAD.slice(0, 5)),
      'translate(28 56) rotate(142) scale(0.32) translate(-80 -100)',
    ),
    {
      d: 'M4 184 H34 V168 L42 158 L50 168 V184 H96 V166 Q108 150 120 166 V184 H156',
      role: 'ambient',
    },
  ],
  // The fingertips of Terpsichora, the puppet behind Neferpitou, in tint,
  // their strings running down to Neferpitou's head, as on its stage:
  // Neferpitou leaps at Netero in the sky, episode 111 / chapter 264. No
  // face.
  'terpsichora': [
    ...moved(accented(TERPSICHORA.slice(0, 1)), 'translate(10 6) scale(1.5)'),
    ...moved(TERPSICHORA.slice(1), 'translate(10 6) scale(1.5)'),
    ...moved(
      softened(PITOU_HEAD.slice(0, 3)),
      'translate(144 146) scale(0.3) translate(-80 -86)',
    ),
    { d: 'M18 108 l-8 6 M30 126 l-8 6 M100 34 l8 -6', role: 'ambient' },
    { d: 'M4 188 H156', role: 'ambient', dashed: true },
  ],
  // The bodhisattva's open palm in tint, striking out of a ring in the air,
  // with Netero's geta small below it: 100-Type Guanyin Bodhisattva sends
  // Neferpitou flying, episode 111 / chapter 264.
  'hundred-type-guanyin-bodhisattva': [
    ...moved(
      accented(BODHISATTVA_PALM),
      `translate(80 72) scale(1.5) ${PALM_AT_ORIGIN}`,
    ),
    { d: ellipse(80, 134, 30, 8), role: 'soft' },
    {
      d: 'M24 60 H8 M28 80 H6 M136 60 H152 M132 80 H154 M30 40 l-10 -8 M130 40 l10 -8',
      role: 'ambient',
    },
    ...moved(
      softened(NETERO_GETA.slice(0, 4)),
      'translate(80 168) scale(0.34) translate(-82 -115)',
    ),
    shadow(80, 186, 30),
  ],
  // A wall of smoke closing into a dome over the floor, its outline in
  // tint, and Morel's pipe small inside it: Smoky Jail shuts Shaiapouf in
  // the throne room with him, episode 113 / chapter 270.
  'smoky-jail': [
    {
      d: 'M14 170 Q6 150 18 138 Q10 116 28 104 Q26 80 48 74 Q54 52 80 54 Q106 52 112 74 Q134 80 132 104 Q150 116 142 138 Q154 150 146 170',
      role: 'accent',
    },
    {
      d: 'M34 160 Q28 140 40 128 Q36 108 52 98 Q56 80 80 78 Q104 80 108 98 Q124 108 120 128 Q132 140 126 160',
      role: 'soft',
    },
    ...moved(
      softened(MOREL_PIPE.slice(0, 4)),
      'translate(80 150) scale(0.46) translate(-78 -135)',
    ),
    { d: 'M70 50 Q64 40 72 30 M92 50 Q98 38 90 26', role: 'ambient' },
    { d: 'M4 170 H156', role: 'ambient' },
    shadow(80, 182, 70),
  ],
  // Shaiapouf's two pairs of wings, the near pair in tint, with the scales
  // shed from them drifting round as open dots: Spiritual Message, which he
  // turns on Morel inside the smoke, episode 113 / chapter 270.
  'spiritual-message': [
    ...moved(
      accented(POUF_WINGS),
      'translate(80 84) scale(0.9) translate(-78 -88)',
    ),
    POUF_SCALES,
    {
      d: 'M100 70 l8 -2 M108 92 l10 0 M100 116 l8 4 M118 60 l6 -4 M120 128 l6 4',
      role: 'ambient',
    },
  ],
  // Welfin's launcher, its four missiles' tips in tint, two of them flying
  // off on their trails: Missileman, which he readies when he senses
  // Meleoron, episode 115 / chapter 276. No face on the launcher's head.
  'missileman': [
    ...moved(
      WELFIN_MISSILEMAN,
      'translate(80 104) scale(1.5) translate(-80 -128)',
    ),
    {
      d: 'M50 44 Q44 30 52 18 M110 44 Q116 30 108 18',
      role: 'ambient',
      dashed: true,
    },
    { d: 'M48 18 L52 10 L56 18 M104 18 L108 10 L112 18', role: 'soft' },
    shadow(80, 172, 50),
  ],
  // A hand, in tint, closed round a fish-shaped dart the moment it touches,
  // electricity crackling round it: Whirlwind, which Killua first used to
  // catch the Ortho Siblings' last dart and names against Youpi, episode
  // 119 / chapter 281.
  'whirlwind': [
    {
      d: 'M54 90 Q52 70 68 66 L100 64 Q114 64 114 78 V104 Q114 118 100 120 L72 122 Q56 122 54 108 Z',
      role: 'accent',
    },
    {
      d: 'M68 66 Q62 78 68 86 M82 65 Q76 78 82 87 M96 64 Q90 78 96 88 M58 98 Q76 92 100 98',
      role: 'soft',
    },
    { d: 'M76 122 L72 176 M104 120 L110 176' },
    { d: 'M54 88 Q38 82 28 92 Q38 102 54 96 M28 92 L16 84 L18 100 Z' },
    { d: 'M114 92 H132 M128 88 L134 92 L128 96', role: 'soft' },
    {
      d: 'M42 62 l6 6 l-6 4 l6 6 M124 52 l-6 6 l6 4 l-6 6 M130 110 l8 4 l-4 6 M40 120 l-8 2 l4 6',
      role: 'ambient',
    },
  ],
  // A bolt of lightning lying level, in tint, with long speed lines trailing
  // it over the ground: Speed of Lightning, Killua faster than his limits
  // against Youpi, episode 119 / chapter 281.
  'speed-of-lightning': [
    {
      d: 'M150 80 L106 96 L112 84 L64 104 L70 92 L14 116 L58 110 L52 122 L100 104 L94 116 Z',
      role: 'accent',
    },
    { d: 'M106 96 L112 98 M64 104 L70 106', role: 'soft' },
    {
      d: 'M60 72 H20 M92 64 H40 M70 140 H12 M100 132 H50 M130 124 H90',
      role: 'ambient',
    },
    { d: 'M150 70 l6 -6 M154 92 l6 4 M140 62 l2 -8', role: 'ambient' },
    { d: 'M4 164 H156', role: 'ambient', dashed: true },
  ],
  // Several of Shaiapouf's small winged copies scattering, the largest in
  // tint and the rest soft or muted: Beelzebub, which breaks him into
  // hundreds of them, episode 120 / chapter 284. No faces.
  'beelzebub': [
    { d: POUF_COPY, role: 'accent', transform: 'translate(80 72) scale(3.6)' },
    {
      d: 'M30 40 v16.2 M30 43.6 q-14.4 -12.6 -16.2 1.8 q5.4 7.2 16.2 -1.8 q14.4 -12.6 16.2 1.8 q-5.4 7.2 -16.2 -1.8 M128 34 v14.4 M128 37.2 q-12.8 -11.2 -14.4 1.6 q4.8 6.4 14.4 -1.6 q12.8 -11.2 14.4 1.6 q-4.8 6.4 -14.4 -1.6 M44 128 v13.5 M44 131 q-12 -10.5 -13.5 1.5 q4.5 6 13.5 -1.5 q12 -10.5 13.5 1.5 q-4.5 6 -13.5 -1.5 M122 120 v15.3 M122 123.4 q-13.6 -11.9 -15.3 1.7 q5.1 6.8 15.3 -1.7 q13.6 -11.9 15.3 1.7 q-5.1 6.8 -15.3 -1.7',
      role: 'soft',
    },
    {
      d: 'M24 86 v10.8 M24 88.4 q-9.6 -8.4 -10.8 1.2 q3.6 4.8 10.8 -1.2 q9.6 -8.4 10.8 1.2 q-3.6 4.8 -10.8 -1.2 M140 78 v11.7 M140 80.6 q-10.4 -9.1 -11.7 1.3 q3.9 5.2 11.7 -1.3 q10.4 -9.1 11.7 1.3 q-3.9 5.2 -11.7 -1.3 M60 24 v8.1 M60 25.8 q-7.2 -6.3 -8.1 0.9 q2.7 3.6 8.1 -0.9 q7.2 -6.3 8.1 0.9 q-2.7 3.6 -8.1 -0.9 M100 18 v7.2 M100 19.6 q-6.4 -5.6 -7.2 0.8 q2.4 3.2 7.2 -0.8 q6.4 -5.6 7.2 0.8 q-2.4 3.2 -7.2 -0.8',
      role: 'ambient',
    },
    {
      d: 'M80 160 v9 M80 162 q-8 -7 -9 1 q3 4 9 -1 q8 -7 9 1 q-3 4 -9 -1 M108 150 v7.2 M108 151.6 q-6.4 -5.6 -7.2 0.8 q2.4 3.2 7.2 -0.8 q6.4 -5.6 7.2 0.8 q-2.4 3.2 -7.2 -0.8 M52 168 v6.3 M52 169.4 q-5.6 -4.9 -6.3 0.7 q2.1 2.8 6.3 -0.7 q5.6 -4.9 6.3 0.7 q-2.1 2.8 -6.3 -0.7',
      role: 'ambient',
    },
    { d: 'M64 112 l-8 8 M96 112 l8 8 M80 116 v10', role: 'ambient' },
  ],
  // The edge of a giant hand coming down, in tint, its fingers together
  // and the thumb folded, and the ground split under it: First Hand, the
  // bodhisattva's chop at the King, episode 122 / chapter 288.
  'first-hand': [
    {
      d: 'M62 14 L100 14 L102 92 Q104 124 90 146 Q80 156 70 146 Q58 124 58 92 Z',
      role: 'accent',
      transform: 'rotate(-16 80 80)',
    },
    {
      d: 'M70 116 Q70 136 74 146 M80 114 Q80 136 82 150 M90 116 Q92 134 88 146',
      role: 'soft',
      transform: 'rotate(-16 80 80)',
    },
    {
      d: 'M100 62 Q116 72 112 92 Q108 100 102 96',
      transform: 'rotate(-16 80 80)',
    },
    { d: 'M124 30 l12 -6 M128 52 l14 -2 M126 74 l12 4', role: 'ambient' },
    {
      d: 'M6 176 L50 170 L62 182 L80 166 L96 184 L108 172 L154 178',
      role: 'soft',
    },
    { d: 'M80 166 L76 190 M62 182 L56 194', role: 'ambient' },
  ],
  // Two of the bodhisattva's giant palms closing on each other from either
  // side, the near one in tint: Third Hand, its clap on the King, episode
  // 122 / chapter 290.
  'third-hand': [
    ...moved(
      accented(BODHISATTVA_PALM),
      `translate(40 100) rotate(90) scale(0.9) ${PALM_AT_ORIGIN}`,
    ),
    ...moved(
      BODHISATTVA_PALM,
      `matrix(-1 0 0 1 160 0) translate(40 100) rotate(90) scale(0.9) ${PALM_AT_ORIGIN}`,
    ),
    {
      d: 'M80 66 V54 M80 134 V146 M70 62 l-4 -8 M90 62 l4 -8 M70 138 l-4 8 M90 138 l4 8',
      role: 'ambient',
    },
    { d: 'M4 184 H156', role: 'ambient', dashed: true },
  ],
  // The bodhisattva's palms raining down fingers first, one in tint, into a
  // crater opening under them: Ninety-Ninth Hand, all its hands at once on
  // the King, episode 125 / chapter 291.
  'ninety-ninth-hand': [
    ...moved(
      accented(BODHISATTVA_PALM),
      `translate(80 120) rotate(180) scale(0.55) ${PALM_AT_ORIGIN}`,
    ),
    ...moved(
      BODHISATTVA_PALM,
      `translate(38 76) rotate(170) scale(0.45) ${PALM_AT_ORIGIN}`,
    ),
    ...moved(
      BODHISATTVA_PALM,
      `translate(122 76) rotate(190) scale(0.45) ${PALM_AT_ORIGIN}`,
    ),
    ...moved(
      BODHISATTVA_PALM,
      `translate(80 40) rotate(180) scale(0.4) ${PALM_AT_ORIGIN}`,
    ),
    {
      d: 'M4 166 Q40 162 50 176 Q80 196 110 176 Q120 162 156 166',
      role: 'soft',
    },
    { d: 'M36 182 l-6 6 M124 182 l6 6 M60 190 l-2 8', role: 'ambient' },
  ],
  // Palm's hair wrapped into a dress and a wide-brimmed hat, the brim in
  // tint, the orb on her forehead plain under it, as on her stage: Black
  // Widow, in which she charges Killua, episode 124 / chapter 293. No face.
  'black-widow': [
    ...moved(softened(PALM_BALL), 'translate(80 64) scale(0.8)'),
    ...accented(BLACK_WIDOW),
    shadow(80, 186, 50),
  ],
  // Two of the bodhisattva's giant palms raised side by side round
  // something unseen, the near one in tint, and the blast bursting up out
  // of them in open lines: Zero Hand, episode 126 / chapter 297. No face.
  'zero-hand': [
    ...moved(
      accented(BODHISATTVA_PALM),
      `translate(50 116) rotate(-6) ${PALM_AT_ORIGIN}`,
    ),
    ...moved(
      BODHISATTVA_PALM,
      `matrix(-1 0 0 1 160 0) translate(50 116) rotate(-6) ${PALM_AT_ORIGIN}`,
    ),
    {
      d: 'M80 76 V24 M72 76 L58 34 M88 76 L102 34 M66 80 L38 54 M94 80 L122 54',
      role: 'ambient',
    },
    { d: 'M4 184 H156', role: 'ambient', dashed: true },
    shadow(80, 194, 40),
  ],
  // Palm's orb large, its rim in tint, and inside it, small, one of
  // Shaiapouf's winged copies she is watching: Wink Blue, which shows her
  // his copy coming, episode 128 / chapter 301. No eye.
  'wink-blue': [
    ...moved(PALM_BALL, 'translate(80 96) scale(5)'),
    { d: POUF_COPY, role: 'soft', transform: 'translate(86 92) scale(2.4)' },
    {
      d: 'M14 96 H24 M136 96 H146 M80 30 V40 M80 152 V162 M34 50 l7 7 M126 50 l-7 7',
      role: 'ambient',
    },
  ],
} satisfies Drawings
