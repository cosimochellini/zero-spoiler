import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, ellipse, SEA, shadow } from '~/lib/svg/primitives'

import { MERRY_JOLLY_ROGER } from './east-blue'
import { KOZUKI_CREST_LIT } from './whole-cake'

/**
 * One neck of Orochi's shadow behind the paper door, base at (0, 0), the head
 * turned right with one horn: a plain silhouette, no eye and no mouth.
 */
const OROCHI_NECK =
  'M-6 0 C-14 -22 6 -38 -2 -58 C-6 -68 -2 -80 6 -84 C16 -90 32 -88 37 -80 C33 -74 22 -72 14 -72 C12 -68 10 -63 10 -58 C18 -38 -2 -22 6 0 M4 -85 L-2 -98 L12 -87'

/**
 * One of Komurasaki's tall geta, its toe at the back, origin under the front
 * of the board: the board seen from above, its edge, the tall tooth, the thong.
 */
const KOMURASAKI_GETA: Stroke[] = [
  { d: 'M-22 0 L-17 -40 Q-16 -46 -9 -46 H9 Q16 -46 17 -40 L22 0 Z' },
  { d: 'M-22 0 V5 H22 V0' },
  { d: 'M-17 5 V46 H17 V5' },
  { d: 'M-12 -18 C-8 -28 -2 -34 0 -38 C2 -34 8 -28 12 -18' },
]

/** One object of this file drawn again, set down at `transform`. */
function placed(strokes: Stroke[], transform: string): Stroke[] {
  return strokes.map((stroke) => ({ ...stroke, transform }))
}

/** One of the short swords Black Maria wears in her hair: point up and right, guard, grip. */
const MARIA_HAIR_SWORD =
  'M0 0 L46 -30 L52 -36 L48 -28 L3 4 M-2 -5 L6 7 M-1 1 L-16 11 L-13 15 L2 5'

/** Black Maria's pipe, set down on the crossing of her two hair swords. */
const MARIA_PIPE = 'translate(0 12)'

/** Who's-Who's scabbard and hilt, drawn level and then laid at a slant on the floor. */
const WHOS_WHO_LAY = 'translate(0 26) rotate(-12 80 112)'

/** His hilt drawn out of the scabbard, tipped up on the dagger's blade. */
const WHOS_WHO_DRAWN = 'translate(16 -12) rotate(-18 40 112)'

/** Wado Ichimonji drawn level and then laid along the slope of Kozaburo's rock. */
const KOZABURO_WADO = 'translate(0 -12) rotate(-5 80 120)'

/** Hotei's sword that is still whole, laid above the other. */
const HOTEI_WHOLE = 'translate(0 30)'

/**
 * One of Hotei's two swords, sheathed and laid aslant, set down at `lay`:
 * the bound hilt, the guard, the scabbard in `role`.
 */
function hoteiSword(lay: string, role?: Stroke['role']): Stroke[] {
  const guard = `${lay} rotate(-18 49 78)`

  return [
    { d: 'M14 86 L44 76 L46 82 L16 92 Z', transform: lay },
    { d: 'M18 86 L24 80 L30 86 L36 78 L42 84', role: 'soft', transform: lay },
    { d: ellipse(49, 78, 3, 8), transform: guard },
    {
      d: 'M49 70 C52 70 53.5 74 53 79 C52.5 84 50.5 87 48 86',
      role: 'soft',
      transform: guard,
    },
    {
      d: 'M53 74 L146 44 Q152 46 148 52 L55 82 Z',
      transform: lay,
      ...(role !== undefined && { role }),
    },
    { d: 'M55 82 L57 87 L149 57 Q153 55 148 52', role: 'soft', transform: lay },
    {
      d: 'M72 82 l2 -4 M92 76 l2 -4 M112 69 l2 -4 M132 63 l2 -4',
      role: 'ambient',
      transform: lay,
    },
  ]
}

/**
 * Shinobu's katana, level, the guard at (0, 0) and the sheath to the right:
 * the black sheath with its purple wrapping, the guard, the bound grip.
 * Both of her drawings lay it down.
 */
const SHINOBU_KATANA: Stroke[] = [
  { d: 'M0 -5 H104 Q112 -5 112 0 Q112 5 104 5 H0 Z' },
  {
    d: 'M12 -5 l7 10 M28 -5 l7 10 M44 -5 l7 10 M60 -5 l7 10 M76 -5 l7 10 M92 -5 l7 10',
    role: 'accent',
  },
  { d: 'M4 -2 H104', role: 'soft' },
  { d: ellipse(-3, 0, 3.5, 12) },
  { d: 'M-6 -4 H-40 Q-45 0 -40 4 H-6' },
  { d: 'M-12 -4 l5 8 M-21 -4 l5 8 M-30 -4 l5 8 M-39 -4 l4 8', role: 'soft' },
]

/**
 * Ashura Doji's open kimono folded, the flowers on it in his colour, its
 * sides hatched: what he wears as the bandit Shutenmaru. Both of his later
 * drawings lay it down.
 */
const ASHURA_KIMONO: Stroke[] = [
  { d: 'M20 118 L104 100 L144 122 L60 142 Z' },
  { d: 'M20 118 V132 L60 156 V142 M60 156 L144 136 V122' },
  { d: 'M66 108 L84 126 L98 104', role: 'soft' },
  { d: 'M40 114 L120 98 M36 126 L128 108', role: 'soft' },
  {
    d: 'M42 126 Q38.4 120.1 42 120 Q45.6 120.1 42 126 Q46.5 120.8 47.7 124.1 Q48.7 127.6 42 126 Q48.4 128.6 45.5 130.9 Q42.5 132.9 42 126 Q41.5 132.9 38.5 130.9 Q35.6 128.6 42 126 Q35.3 127.6 36.3 124.1 Q37.5 120.8 42 126 M64 134 Q60.4 128.1 64 128 Q67.6 128.1 64 134 Q68.5 128.8 69.7 132.1 Q70.7 135.6 64 134 Q70.4 136.6 67.5 138.9 Q64.5 140.9 64 134 Q63.5 140.9 60.5 138.9 Q57.6 136.6 64 134 Q57.3 135.6 58.3 132.1 Q59.5 128.8 64 134 M124 118 Q120.4 112.1 124 112 Q127.6 112.1 124 118 Q128.5 112.8 129.7 116.1 Q130.7 119.6 124 118 Q130.4 120.6 127.5 122.9 Q124.5 124.9 124 118 Q123.5 124.9 120.5 122.9 Q117.6 120.6 124 118 Q117.3 119.6 118.3 116.1 Q119.5 112.8 124 118 M108 108 Q105 103.1 108 103 Q111 103.1 108 108 Q111.7 103.6 112.8 106.5 Q113.6 109.3 108 108 Q113.3 110.2 110.9 112 Q108.4 113.7 108 108 Q107.6 113.7 105.1 112 Q102.7 110.2 108 108 Q102.4 109.3 103.2 106.5 Q104.3 103.6 108 108 M52 112 Q49 107.1 52 107 Q55 107.1 52 112 Q55.7 107.6 56.8 110.5 Q57.6 113.3 52 112 Q57.3 114.2 54.9 116 Q52.4 117.7 52 112 Q51.6 117.7 49.1 116 Q46.7 114.2 52 112 Q46.4 113.3 47.2 110.5 Q48.3 107.6 52 112',
    role: 'accent',
  },
  {
    d: 'M26 136 l6 -6 M36 142 l6 -6 M46 148 l6 -6 M78 150 l6 -6 M100 146 l6 -6 M122 140 l6 -6',
    role: 'ambient',
  },
]

/** Ashura Doji's long katana, drawn: the blade, the guard, the bound grip. */
const ASHURA_KATANA: Stroke[] = [
  { d: 'M44 160 Q104 128 152 84 L156 82 L154 88 Q108 134 48 166 Z' },
  { d: 'M50 160 Q106 130 150 90', role: 'soft' },
  { d: ellipse(44, 164, 4, 9), transform: 'rotate(-30 44 164)' },
  { d: 'M41 161 L16 176 L19 181 L45 167' },
  { d: 'M22 173 l3 5 M28 169 l3 5 M34 166 l3 5', role: 'soft' },
]

/** The fire on King's back, over the leading edge of either of his wings. */
const KING_FIRE: Stroke[] = [
  { d: 'M54 56 c-4 -12 8 -14 6 -26 c8 10 16 12 10 26', role: 'accent' },
  { d: 'M88 40 c-4 -12 8 -14 6 -26 c8 10 16 12 10 26', role: 'accent' },
]

/**
 * One of Izo's flintlocks, side on and pointing right, the trigger at
 * (0, 0): barrel, muzzle, the curved wooden grip, the lock and its cock,
 * the trigger guard, the ramrod and the grip's hatching.
 */
const IZO_FLINTLOCK: Stroke[] = [
  { d: 'M-6 -22 H62 V-12 H-4' },
  { d: ellipse(62, -17, 2.5, 5) },
  {
    d: 'M-6 -22 C-14 -22 -22 -20 -28 -14 L-46 10 Q-48 18 -40 20 L-30 22 Q-24 20 -24 14 C-20 2 -14 -6 -4 -12',
  },
  {
    d: 'M-20 -22 L-8 -22 L-6 -14 L-18 -14 Z M-15 -22 C-20 -26 -24 -30 -22 -34 L-15 -34',
    role: 'accent',
  },
  { d: 'M-4 -12 C-6 -2 6 0 8 -12 M1 -12 Q0 -7 3 -5', role: 'soft' },
  { d: 'M4 -14.5 H58', role: 'soft' },
  { d: 'M-40 12 l5 4 M-36 4 l5 4 M-31 -4 l5 4', role: 'ambient' },
]

/**
 * One of his flintlocks dropped flat on the floor, smoke still rising from its
 * muzzle: he and Maha bring each other down in the castle.
 */
const IZO_DROPPED: Stroke[] = [
  ...placed(IZO_FLINTLOCK, 'translate(72 150) rotate(4)'),
  {
    d: 'M136 134 C130 126 140 120 134 110 C130 102 138 96 134 86',
    role: 'ambient',
    dashed: true,
  },
  { d: 'M6 180 H154', role: 'ambient', dashed: true },
]

/**
 * One of the folding fans Izo dances with as a boy, open, the rivet at
 * (0, 0) and the leaf above it: the paper leaf in his colour, the pleats,
 * the sticks that run from the rivet to the leaf, and the hatching on every
 * other pleat, the ones that fold away from the viewer.
 */
const IZO_FAN: Stroke[] = [
  {
    d: 'M-58.3 -21.2 A62 62 0 0 1 58.3 -21.2 L22.6 -8.2 A24 24 0 0 0 -22.6 -8.2 Z',
    role: 'accent',
  },
  {
    d: 'M-19 -14.6 L-49.2 -37.7 M-13.8 -19.7 L-35.6 -50.8 M-7.2 -22.9 L-18.6 -59.1 M0 -24 L0 -62 M7.2 -22.9 L18.6 -59.1 M13.8 -19.7 L35.6 -50.8 M19 -14.6 L49.2 -37.7',
    role: 'soft',
  },
  {
    d: 'M0 0 L-22.6 -8.2 M0 0 L-13.8 -19.7 M0 0 L0 -24 M0 0 L13.8 -19.7 M0 0 L22.6 -8.2',
  },
  { d: circle(0, 0, 3) },
  {
    d: 'M-33.2 -34.7 L-40.8 -42.6 M-7.3 -47.4 L-9 -58.3 M21.2 -43 L26.1 -52.9 M42.1 -23.1 L51.7 -28.4',
    role: 'ambient',
  },
]

/**
 * One of Ulti's red high heels, side on, the toe at (0, 0) on the floor and
 * the heel to the right: the shoe with its stiletto, and the edge of the
 * opening along the near side.
 */
const ULTI_HEEL: Stroke[] = [
  {
    d: 'M0 0 C-3 -7 2 -14 10 -15 C22 -20 34 -28 42 -38 C46 -44 50 -50 55 -50 C59 -50 61 -46 60 -40 L60 -30 L57 0 H53 L53 -26 C46 -22 38 -14 30 -6 C22 -1 12 0 0 0 Z',
    role: 'accent',
  },
  { d: 'M10 -15 C20 -12 32 -18 42 -30 C48 -38 54 -42 60 -40', role: 'soft' },
]

/**
 * One of Solitaire's four swords, point up, the end of the grip at (0, 0):
 * the blade and the grip, then the ridge down the blade and the wrap.
 */
const SOLITAIRE_SWORD: Stroke[] = [
  { d: 'M-3.5 -28 V-114 L0 -124 L3.5 -114 V-28 M-2.5 -20 V0 H2.5 V-20' },
  { d: 'M0 -30 V-118 M-2.5 -15 L2.5 -11 M-2.5 -8 L2.5 -4', role: 'soft' },
]

/** The guard of one of her swords, seen a little from above, with its edge. */
const SOLITAIRE_GUARD = `${ellipse(0, -25, 9, 3)} M-9 -25 V-22 A9 3 0 0 0 9 -22 V-25`

/** One of the four fireballs on Raijin's ring, its flame licking up. */
const RAIJIN_FIREBALL =
  'M0 8 C-9 8 -12 0 -10 -6 C-8 -12 -2 -14 0 -22 C4 -16 2 -12 6 -10 C12 -6 11 8 0 8 Z'

/**
 * The flanks of the mountain Oden Castle stood on, above Okobore, with the
 * far one hatched, the ground and the sea: Kuri's two drawings share them.
 */
const KURI_FLANKS: Stroke[] = [
  { d: 'M2 150 C16 138 26 122 36 104 M124 104 C134 122 144 138 158 150' },
  { d: 'M124 104 C128 120 134 134 142 146', role: 'soft' },
  {
    d: 'M128 116 l8 -4 M132 128 l9 -5 M138 138 l9 -5 M146 146 l7 -4',
    role: 'ambient',
  },
  { d: 'M-4 150 H164', role: 'ambient' },
  ...SEA.slice(1),
]

/**
 * Kiku's gold clover guard, face on about (0, 0): four round lobes meeting
 * in the middle. Her drawing tips it with the blade, at two sizes for the
 * rim and the inner edge.
 */
const KIKU_CLOVER =
  'M-2.5 -2.5 A7 7 0 1 1 2.5 -2.5 A7 7 0 1 1 2.5 2.5 A7 7 0 1 1 -2.5 2.5 A7 7 0 1 1 -2.5 -2.5 Z'

/** One small flower of the tattoo on Hyogoro's back: five round petals about (x, y). */
function blossom(x: number, y: number): string {
  return [0, 72, 144, 216, 288]
    .map((angle) => {
      const a = ((angle - 90) * Math.PI) / 180
      return circle(x + 3.6 * Math.cos(a), y + 3.6 * Math.sin(a), 2.6)
    })
    .join(' ')
}

/**
 * Kyoshiro's sword in its sheath, level, the guard at (0, 0) and the hilt
 * to the left: the sheath and its ridge, the round guard seen edge on, the
 * bound grip. The sheath is the record's mark in both of his drawings.
 */
const KYOSHIRO_SWORD: Stroke[] = [
  { d: 'M4 -5 H112 Q120 -5 120 0 Q120 5 112 5 H4 Z', role: 'accent' },
  { d: 'M8 -2 H112', role: 'soft' },
  { d: ellipse(0, 0, 3.5, 11) },
  { d: 'M-4 -4 H-42 Q-47 0 -42 4 H-4' },
  { d: 'M-10 -4 l5 8 M-19 -4 l5 8 M-28 -4 l5 8 M-37 -4 l4 8', role: 'soft' },
]

/**
 * One of Oden's two swords in its sheath, level, the guard at (0, 0) and
 * the hilt to the left: the lacquered sheath with its round far edge, the
 * cap past its knobbed ring, three of the flowers on it, the lacquered hilt
 * with its bands and the trefoil cap at its end. Enma and Ame no Habakiri
 * are made alike, so one shape serves both.
 */
const ODEN_SWORD: Stroke[] = [
  { d: 'M6 -4.5 C40 -6 80 -8 104 -11 L106 -2 C82 1 42 3 6 4.5 Z' },
  {
    d: 'M104 -11 C110 -12 114 -10 114 -6.5 C114 -3 110 -2 106 -2 M101 -10.5 L103 -1.5',
    role: 'soft',
  },
  { d: 'M10 1.5 C44 0 80 -2 104 -5', role: 'soft' },
  {
    d: `${circle(60, -2, 2)} ${circle(76, -3, 2)} ${circle(92, -5, 2)}`,
    role: 'soft',
  },
  {
    d: 'M-5 -4 H-38 Q-44 0 -38 4 H-5 M-38 -4 C-46 -8 -50 -2 -46 0 C-50 2 -46 8 -38 4',
  },
  { d: 'M-14 -4 V4 M-17 -4 V4 M-28 -4 V4', role: 'soft' },
]

/**
 * The trefoil guard of one of Oden's swords about (x, 128), where both of
 * his drawing's guards sit, turned by `angle` degrees: three round lobes,
 * each holed in the middle as the wiki has it.
 */
function trefoil(x: number, angle: number): string {
  return [0, 120, 240]
    .map((turn) => {
      const a = ((angle + turn) * Math.PI) / 180
      return circle(x + 5.5 * Math.cos(a), 128 + 5.5 * Math.sin(a), 5.2)
    })
    .join(' ')
}

/**
 * Higurashi's headband ring seen from a little above: the front of the band
 * with its depth, which turns accent when the candles go out.
 */
const HIGURASHI_BAND_FRONT =
  'M24 118 C40 138 120 138 136 118 V130 C120 150 40 150 24 130 Z'

/** The back of the ring, the inside of it hatched, and the knot's two ends. */
const HIGURASHI_BAND: Stroke[] = [
  { d: 'M24 118 C30 104 130 104 136 118', role: 'soft' },
  {
    d: 'M30 116 C40 108 120 108 130 116 M34 120 l6 -6 M48 116 l5 -5 M108 112 l5 5 M122 114 l5 5',
    role: 'ambient',
  },
  {
    d: 'M136 124 C146 126 152 132 150 142 M138 128 C144 136 144 146 140 154',
    role: 'soft',
  },
]

/** The two candles fastened to the front of the band: tops, wicks, drips, the shade down one side. */
const HIGURASHI_CANDLES: Stroke[] = [
  { d: 'M54 132 V78 M66 133 V78 M94 133 V78 M106 132 V78' },
  { d: `${ellipse(60, 78, 6, 2)} ${ellipse(100, 78, 6, 2)}` },
  { d: 'M60 76 v-5 M100 76 v-5', role: 'soft' },
  { d: 'M63 84 C64 90 62 94 63 98 M97 86 C96 92 98 96 97 100', role: 'soft' },
  { d: 'M62 82 V130 M102 82 V130', role: 'ambient' },
]

/**
 * Semimaru's biwa leaning back, the body low and the neck up and to the
 * right: the teardrop body with its depth, the far side hatched, the neck,
 * the pegbox bent back with its pegs, the frets, three strings and the
 * bridge they run to.
 */
const SEMIMARU_BIWA: Stroke[] = [
  {
    d: 'M52 164 C34 150 36 120 58 108 C68 102 80 100 90 96 C96 102 98 112 96 122 C96 146 76 170 52 164 Z',
  },
  {
    d: 'M52 164 C48 168 56 172 62 170 C82 166 100 146 100 122 L96 122',
    role: 'soft',
  },
  { d: 'M64 160 l6 3 M78 152 l6 4 M88 140 l6 4 M94 128 l5 3', role: 'ambient' },
  { d: 'M86 98 L112 58 M93 104 L117 64' },
  {
    d: 'M112 58 L117 64 L126 58 L122 48 Z M120 54 l6 -2 M116 50 l-4 -4 M124 50 l-2 -5',
  },
  { d: 'M96 88 l6 4 M101 80 l6 4 M106 72 l6 4', role: 'soft' },
  { d: 'M58 146 L106 70 M62 148 L109 72 M66 150 L112 74', role: 'soft' },
  { d: 'M54 142 L70 152' },
]

/**
 * The hilt of Who's-Who's blade, level at y 104-120 with the guard to the
 * right: the pink wrap crossing in diamonds over the white beneath it, and
 * the gold quatrefoil guard in his colour.
 */
const WHOS_WHO_HILT: Stroke[] = [
  { d: 'M2 104 H38 V120 H2 Q-3 112 2 104 Z' },
  { d: 'M6 104 L12 120 L18 104 L24 120 L30 104 L36 120', role: 'soft' },
  {
    d: 'M43 102 C38 94 52 92 49 102 C58 99 58 113 49 110 C52 120 38 118 43 110 C34 113 34 99 43 102 Z',
    role: 'accent',
  },
]

/**
 * His long pink scabbard, level, mouth to the left: the near face, the
 * underside turning away and hatched, and the white flowers on it.
 */
const WHOS_WHO_SCABBARD: Stroke[] = [
  { d: 'M54 104 H150 Q158 112 150 120 H54 Z' },
  { d: 'M54 120 L57 124 H151 Q157 122 156 116', role: 'soft' },
  {
    d: 'M66 124 l3 -4 M84 124 l3 -4 M102 124 l3 -4 M120 124 l3 -4 M138 124 l3 -4',
    role: 'ambient',
  },
  {
    d: 'M80 109 v8 M76.5 111 l7 4 M76.5 115 l7 -4 M106 109 v8 M102.5 111 l7 4 M102.5 115 l7 -4 M132 109 v8 M128.5 111 l7 4 M128.5 115 l7 -4',
    role: 'soft',
  },
]

/** The cigarette he always has, set down and still smoking. */
const WHOS_WHO_CIGARETTE: Stroke[] = [
  { d: 'M92 170 L128 164 L129 170 L93 176 Z M120 165 l1 6' },
  {
    d: 'M130 167 C138 162 132 156 138 150 C142 146 138 142 142 138',
    role: 'ambient',
    dashed: true,
  },
]

/** The foot of the plant the shogun's castle stands on, below where its leaves spring. */
const FLOWER_CAPITAL_STEM_FOOT: Stroke[] = [
  { d: 'M66 150 C68 140 70 128 70.5 116 M94 150 C92 140 90 128 89.5 116' },
  { d: 'M84 148 C83 138 82.5 128 82.6 118', role: 'soft' },
  { d: 'M86 140 l6 -3 M86 126 l6 -3', role: 'ambient' },
]

/** The plant's two broad leaves, and the castle on top of it: stone base, two storeys. */
const FLOWER_CAPITAL_CASTLE: Stroke[] = [
  {
    d: 'M69.8 130 C56 116 38 116 24 126 C38 136 56 138 69.8 130 Z M89.8 124 C102 110 120 108 136 116 C124 128 106 132 89.8 124 Z',
  },
  {
    d: 'M68 130 C54 126 40 126 28 126 M92 124 C106 118 120 116 132 116',
    role: 'soft',
  },
  { d: 'M46 72 H114 L108 62 H52 Z' },
  { d: 'M58 62 V48 H102 V62 M66 36 V28 H94 V36' },
  { d: 'M70 48 V62 M80 48 V62 M90 48 V62 M74 28 V36 M86 28 V36', role: 'soft' },
]

/** The castle's three tiers of curved eaves. */
const FLOWER_CAPITAL_ROOFS =
  'M42 50 Q52 48 58 44 H102 Q108 48 118 50 M52 38 Q60 36 64 32 H96 Q100 36 108 38 M64 22 Q72 20 76 14 H84 Q88 20 96 22'

/** The capital's roofs at the plant's foot, the ground and the sea. */
const FLOWER_CAPITAL_TOWN: Stroke[] = [
  {
    d: 'M-4 150 V136 L10 128 L24 136 V150 M24 140 L38 132 L52 140 V150 M108 140 L122 132 L136 140 V150 M136 136 L150 128 L164 136 V150',
    role: 'soft',
  },
  { d: 'M-4 150 H164', role: 'ambient' },
  ...SEA.slice(1),
]

/**
 * The two clay pots of Denjiro's first scene, the large one he walks off
 * with and the small one he hands back (ch. 960 p. 11): the big pot's lip
 * and the dark of its mouth, its shoulder, its far side hatched, its foot,
 * and the small pot beside it. His own first drawing and the Kyoshiro
 * stage both stand them up.
 */
const DENJIRO_POTS: Stroke[] = [
  { d: ellipse(68, 84, 30, 7) },
  {
    d: `${ellipse(68, 84, 25, 5)} M28 106 C50 116 86 116 108 106`,
    role: 'soft',
  },
  {
    d: 'M38 85 C20 104 20 146 42 162 H94 C116 146 116 104 98 85 M46 162 L48 168 H88 L90 162',
  },
  {
    d: 'M100 110 l6 -5 M104 124 l6 -5 M104 138 l6 -5 M100 152 l6 -5 M144 152 l4 -4 M144 162 l4 -4',
    role: 'ambient',
  },
  {
    d: `${ellipse(134, 140, 14, 4)} M120 141 C114 154 120 166 128 170 H140 C148 166 154 154 148 141`,
  },
]

/**
 * The sunglasses Denjiro always wears before Oden's death, folded and laid
 * in front of the pots: two lenses, the bridge, the folded arms.
 */
const DENJIRO_GLASSES: Stroke = {
  d: `${ellipse(46, 189, 9, 6)} ${ellipse(68, 189, 9, 6)} M55 188 Q57 185 59 188 M37 187 L30 181 M77 187 L84 181`,
  role: 'accent',
}

/**
 * Kyoshiro's sword in its sheath laid in front of Denjiro's pots, the
 * sheath the one accent and no sunglasses: Kyoshiro is Denjiro, told at
 * 976 (ch. 973 p. 12-17). Both records take this drawing at that pair.
 */
const KYOSHIRO_IS_DENJIRO: Stroke[] = [
  ...DENJIRO_POTS,
  ...placed(KYOSHIRO_SWORD, 'translate(44 190) rotate(-3) scale(0.86)'),
  shadow(86, 197, 66),
]

/**
 * Hitetsu's red tengu mask on its back: the shell and its rim's thickness,
 * the nose rising as a cone in his colour, its base and far side shaded.
 * Sukiyaki's 1080 stage lays it behind his scroll.
 */
const HITETSU_MASK: Stroke[] = [
  { d: 'M14 146 C16 120 46 104 80 104 C112 104 140 120 142 146' },
  {
    d: 'M14 146 Q78 158 142 146 M16 152 Q78 164 140 152 M14 146 V152 M142 146 V152',
  },
  { d: 'M34 130 Q58 118 76 118', role: 'soft' },
  {
    d: 'M66 118 C76 94 98 60 124 30 C128 26 136 28 134 36 C116 66 102 98 96 120 Q80 126 66 118 Z',
    role: 'accent',
  },
  { d: 'M70 112 l9 2 M74 102 l9 2 M79 92 l8 2', role: 'ambient' },
  { d: 'M86 116 C94 92 108 66 128 34', role: 'soft' },
]

/** Komurasaki's pair of tall geta set down side by side, hatched, with their shadow. */
const KOMURASAKI_PAIR: Stroke[] = [
  ...placed(KOMURASAKI_GETA, 'translate(54 112)'),
  ...placed(KOMURASAKI_GETA, 'translate(106 102) rotate(8)'),
  {
    d: 'M41 122 l-4 6 M41 136 l-4 6 M120 114 l-4 6 M118 128 l-4 6',
    role: 'ambient',
  },
  shadow(80, 166, 58),
]

/** Two of the golden hairpins she wears, laid in front of her geta. */
const KOMURASAKI_HAIRPINS: Stroke[] = [
  { d: 'M14 186 L86 174 M40 194 L112 186', role: 'accent' },
  {
    d: 'M86 174 L100 166 L104 178 Z M112 186 L126 178 L128 190 Z',
    role: 'accent',
  },
  { d: 'M100 172 v10 M103 174 v9 M125 184 v8', role: 'soft' },
]

/**
 * The oiran is Hiyori, Oden's daughter: Komurasaki's geta and hairpins set
 * back, and the Kozuki crest standing in front of them as the one accent.
 * She tells Zoro who she is at 935 (ch. 938 p. 12-13), and both of her
 * records take this drawing at that pair.
 */
const KOMURASAKI_IS_HIYORI: Stroke[] = [
  ...moved(KOMURASAKI_PAIR, 'translate(34 0) scale(0.8)'),
  ...moved(softened(KOMURASAKI_HAIRPINS), 'translate(62 48) scale(0.6)'),
  ...moved(KOZUKI_CREST_LIT, 'translate(4 0)'),
]

/** The ink pooled at the end of Kanjuro's last stroke, its dark hatched. */
const KAZENBO_POOL: Stroke[] = [
  {
    d: 'M20 176 C40 162 70 168 92 160 C110 154 126 150 142 156 C124 164 108 170 90 174 C66 180 40 184 20 176 Z',
  },
  {
    d: 'M40 174 l6 -6 M56 174 l6 -6 M72 172 l6 -6 M90 168 l6 -6 M108 162 l6 -6',
    role: 'ambient',
  },
]

/** Kanjuro's brush laid down at the end of the stroke: the handle and the inked tip. */
const KANJURO_BRUSH: Stroke[] = [
  { d: 'M10 112 L48 150 L54 145 L16 106 Z' },
  { d: 'M22 118 l6 -6 M34 130 l6 -6', role: 'soft' },
  { d: 'M48 150 L54 145 C62 150 70 160 74 172 C62 168 52 160 48 150 Z' },
  { d: 'M56 154 l4 -3 M60 160 l5 -3', role: 'ambient' },
]

/** The drawings of the records filed in the wano stretch of the route. */
export const wanoArt = {
  // A cloud belt divides the high peak from the sweeping rooftops below (891).
  'wano': [
    {
      d: 'M47 70 Q61 51 71 20 H89 Q99 51 112 66 M29 95 L6 117 M132 95 L154 117',
    },
    { d: 'M59 49 L70 45 L77 55 L87 40 L99 46 ' },
    {
      d: 'M8 87 Q8 73 25 76 Q31 60 49 70 Q60 62 70 73 H100 Q115 58 128 72 Q149 67 152 87 H8 Z M41 97 H84 M105 96 H124',
      role: 'accent',
    },
    {
      d: 'M22 131 Q48 128 59 108 H101 Q112 128 138 131 Q80 143 22 131 Z M42 135 V155 M118 135 V155 M66 138 V155 M94 138 V155',
    },
    {
      d: 'M5 155 H155 M9 42 H40 M20 32 H49 M116 37 H151 M127 48 H143',
      role: 'ambient',
    },
    ...SEA.slice(1),
  ],

  // The ruins of Oden Castle on the top of its mountain above Okobore: the
  // stone base, a stump of the first storey, what is left of the curved eave
  // and two charred posts in the record's colour, a slab of roof fallen down
  // the far flank. The mountain is shown at 900 (ch. 914) and Kin'emon says
  // Kaido burned the castle down at 910 (ch. 920); arc latitude covers both.
  // Kaido's fire breath wipes the ruins off the top at 913, in `wanoRedrawn`.
  'kuri': [
    ...KURI_FLANKS,
    { d: 'M36 104 H124' },
    { d: 'M46 104 L52 90 H108 L114 104' },
    {
      d: 'M49 97 H111 M66 90 l-2 7 M80 90 v7 M94 90 l2 7 M58 97 l-2 7 M73 97 l-1 7 M87 97 l1 7 M102 97 l2 7',
      role: 'soft',
    },
    { d: 'M60 90 V74 M100 90 V76 M72 76 V90 M88 76 V90', role: 'soft' },
    { d: 'M60 74 H100' },
    {
      d: 'M38 76 Q52 74 58 64 Q66 60 80 60 L84 66 L88 58 L92 68 L96 62 L102 72 L108 70 M68 60 V42 L71 36 L73 44 L76 40 V60 M86 60 V50 L89 54 L91 46',
      role: 'accent',
    },
    { d: 'M62 74 l6 -6 M74 74 l6 -6 M86 74 l6 -6', role: 'ambient' },
    { d: 'M108 90 L113 86 L119 100 L114 104', role: 'soft' },
    { d: 'M112 92 L136 104 L134 108 L110 96 Z' },
  ],

  // A bowl of red bean soup, its far side hatched, and three of the dango
  // she makes from her cheek set down beside it in her colour: loose and
  // round, no skewer. She tames Hihimaru with one at 893 (ch. 911), and
  // Tsuru gives her the oshiruko at 900 (ch. 914), after her record opens,
  // in the same arc: arc latitude.
  'tama': [
    { d: 'M18 106 C22 142 40 160 62 160 C84 160 102 142 106 106' },
    { d: ellipse(62, 106, 44, 10) },
    { d: ellipse(62, 108, 36, 7), role: 'soft' },
    {
      d: dots([
        [48, 107],
        [62, 112],
        [76, 106],
        [56, 103],
        [70, 101],
      ]),
      role: 'soft',
    },
    { d: 'M48 160 Q62 166 76 160 M50 160 V166 Q62 171 74 166 V160' },
    {
      d: 'M84 146 l8 -8 M92 150 l9 -10 M96 130 l7 -7 M100 120 l5 -5',
      role: 'ambient',
    },
    { d: 'M26 122 C30 140 42 152 56 156', role: 'soft' },
    shadow(62, 176, 46),
    {
      d: `${circle(117, 170, 10)} ${circle(139, 170, 10)} M120.4 160.6 A10 10 0 1 1 135.6 160.6`,
      role: 'accent',
    },
    {
      d: 'M110 166 q2 -5 7 -5 M132 166 q2 -5 7 -5 M122 148 q2 -4 6 -4',
      role: 'soft',
    },
    shadow(128, 186, 24),
  ],

  // His red tengu mask laid flat on its back and seen from the side: the
  // shell of the mask with its rim's thickness, the long nose rising out of
  // it in profile as a cone in his colour, its base hatched, no eyes and no
  // mouth. The sword he draws on Luffy lies in front of it. He wears the
  // mask from his first scene, at Amigasa (894).
  'tenguyama-hitetsu': [
    ...HITETSU_MASK,
    { d: 'M108 112 l8 4 M118 116 l8 5 M128 122 l7 5', role: 'ambient' },
    { d: 'M44 176 L148 164 L149 171 L45 183 Z' },
    { d: ellipse(42, 179, 3, 8) },
    { d: 'M40 176 L14 179 L15 185 L41 183' },
    { d: 'M20 179 l1 6 M26 178 l1 6 M32 177 l1 6', role: 'soft' },
    shadow(82, 192, 66),
  ],

  // Her katana drawn, the gentle curve of the blade with its ridge, the gold
  // clover guard in her colour tipped with the blade, the bound red hilt,
  // and the orange scabbard laid in front, its underside hatched. Tsurujo
  // says she can use it and she ties back her sleeves to fight at 901
  // (ch. 914 p. 14-15), two episodes after her record opens: arc latitude.
  'kiku': [
    { d: 'M58 122 C78 97 104 66 136 30 C134 40 112 70 63 126' },
    { d: 'M61 124 C84 97 108 68 135 34', role: 'soft' },
    { d: 'M58 122 l5 4', role: 'soft' },
    {
      d: KIKU_CLOVER,
      role: 'accent',
      transform: 'translate(53 133) rotate(-51) scale(0.85 1.3)',
    },
    {
      d: KIKU_CLOVER,
      role: 'soft',
      transform: 'translate(53 133) rotate(-51) scale(0.55 0.85)',
    },
    { d: 'M47 136 L27 162 L34 168 L54 142' },
    { d: 'M44 140 l7 5 M40 145 l7 5 M36 150 l7 5 M32 155 l7 5', role: 'soft' },
    { d: 'M26 162 L22 168 L30 173 L34 168', role: 'soft' },
    { d: 'M54 178 L146 160 Q151 162 149 167 L56 186 Z' },
    { d: 'M56 186 Q50 186 50 182 Q50 178 54 178' },
    {
      d: 'M60 184 l4 -5 M76 181 l4 -5 M92 178 l4 -5 M108 175 l4 -5 M124 172 l4 -5',
      role: 'ambient',
    },
    { d: 'M70 175 l2 7 M74 174 l2 7', role: 'soft' },
    shadow(96, 192, 56),
  ],

  // Two plain swords at the moment a blow is caught, one held almost level
  // and the other coming down on it, the sparks in his colour, over plain
  // ground: his duel with Oden in Kin'emon's story of Kuri's lawless days
  // (910, ch. 920). The story keeps him a silhouette, so
  // neither sword is marked as his and nothing here is what he wears.
  'ashura-doji': [
    { d: 'M38.8 131.8 L132.7 111.8 L123.2 125.1 L41.1 142.5' },
    { d: 'M44 137.3 L120.3 121.1', role: 'soft' },
    { d: ellipse(36, 138, 3.4, 9), transform: 'rotate(-12 36 138)' },
    { d: 'M31.4 135.7 L4 141.5 L5.4 147.8 L32.8 142' },
    {
      d: 'M22.6 137.6 L27.9 143 M16.7 138.8 L22 144.2 M10.9 140.1 L16.1 145.5 M5 141.3 L10.3 146.7',
      role: 'soft',
    },
    {
      d: 'M123.6 66.6 L95.9 118.6 M88 133.6 L75.7 156.7 L71.6 140.9 L73.9 136.6 M81.9 121.6 L113.9 61.4',
    },
    { d: 'M116 67.1 L87.6 120.4 M79.7 135.4 L76.5 141.3', role: 'soft' },
    { d: ellipse(120.6, 60.5, 3.4, 9), transform: 'rotate(118 120.6 60.5)' },
    { d: 'M125.3 58.5 L138.4 33.7 L132.8 30.7 L119.7 55.5' },
    {
      d: 'M129.5 50.5 L122 51.1 M132.3 45.2 L124.8 45.8 M135.2 39.9 L127.6 40.5 M138 34.6 L130.5 35.2',
      role: 'soft',
    },
    {
      d: 'M66 121.6 L52 119.6 M70.9 116.4 L62.5 110.6 M76.7 112.7 L69.5 99.5 M84 107 L83.5 97 M101 110.6 L109.5 103',
      role: 'accent',
    },
    { d: 'M8 172 H46 M58 172 H108 M120 172 H152', role: 'ambient' },
  ],

  // The spinosaurus he walks into the capital as, seen a little from the
  // front: the near face of the sail and its spines in his colour, the far
  // face showing past it and hatched, the far legs and the belly drawn
  // light, no eye. His power is shown with him, and named, the night he is
  // sent after the soba seller (923, ch. 929 p. 17-18).
  'page-one': [
    {
      d: 'M2 96 C8 86 24 82 36 82 C46 82 50 90 52 98 C54 106 56 110 60 112 C78 110 104 108 124 112 C138 114 150 122 158 134 C146 132 132 130 120 136 C110 146 92 150 74 146 C62 144 50 138 44 128 C40 118 36 108 28 104 C20 102 8 102 2 96 Z',
    },
    { d: 'M60 112 C64 70 82 42 100 40 C118 40 132 72 128 114', role: 'soft' },
    {
      d: 'M112 52 l8 2 M118 64 l8 2 M122 78 l7 2 M124 92 l6 2 M126 104 l5 1',
      role: 'ambient',
    },
    { d: 'M54 112 C56 70 74 46 92 46 C110 46 124 76 122 114', role: 'accent' },
    {
      d: 'M66 111 L68 66 M80 110 L83 50 M94 110 L95 46 M108 111 L110 56 M118 113 L119 80',
      role: 'soft',
    },
    {
      d: 'M100 146 C102 156 98 166 96 176 H108 M84 148 C86 158 84 168 82 176 H92',
    },
    {
      d: 'M56 138 C54 150 54 164 56 176 H66 M46 132 C44 146 42 162 44 176 H52',
      role: 'soft',
    },
    { d: 'M48 130 Q72 138 98 134', role: 'soft' },
    {
      d: 'M62 142 l4 4 M72 144 l4 4 M112 142 l4 4 M122 140 l4 4',
      role: 'ambient',
    },
    shadow(80, 182, 64),
  ],

  // The paper door in his castle with the shadow behind it: one body and
  // several necks rising, each a serpent's head with a horn, no eye and no
  // mouth. At 921 (ch. 927) the shogun is only this shadow; his face, crown
  // and kimono come at 922. His deaths and returns, from 994, are in
  // `wanoRedrawn`.
  'kurozumi-orochi': [
    { d: 'M16 30 H144 V150 H16 Z' },
    { d: 'M16 30 L22 24 H150 L144 30 M144 150 L150 144 V24', role: 'soft' },
    { d: 'M80 30 V150' },
    {
      d: 'M37.3 30 V150 M58.7 30 V150 M101.3 30 V150 M122.7 30 V150 M16 60 H144 M16 90 H144 M16 120 H144',
      role: 'ambient',
    },
    {
      d: 'M24 150 C30 132 54 126 80 126 C106 126 130 132 136 150',
      role: 'accent',
    },
    {
      d: OROCHI_NECK,
      role: 'accent',
      transform: 'translate(44 140) scale(-0.76 0.7)',
    },
    {
      d: OROCHI_NECK,
      role: 'accent',
      transform: 'translate(64 130) scale(-0.9 0.96)',
    },
    {
      d: OROCHI_NECK,
      role: 'accent',
      transform: 'translate(96 130) scale(0.9 0.9)',
    },
    {
      d: OROCHI_NECK,
      role: 'accent',
      transform: 'translate(118 140) scale(0.76 0.68)',
    },
    { d: 'M4 150 H156', role: 'ambient' },
  ],

  // Her katana in its black sheath, the purple wrapping in her colour, laid
  // down at a slant: she carries it from the day she meets the crew (911).
  // Her fruit waits for 916, in wanoRedrawn.
  'shinobu': [
    ...placed(SHINOBU_KATANA, 'translate(44 146) rotate(-22)'),
    {
      d: 'M50 156 l8 4 M72 147 l8 4 M94 138 l8 4 M116 129 l8 4',
      role: 'ambient',
    },
    shadow(80, 176, 56),
  ],

  // Hyogoro seen from behind, as the Udon prison shows him from his first
  // scene (919, ch. 926): the flame-like tuft of hair, the small scarf at his
  // neck, his bare shoulders and back with the tattoo that looks like a vest
  // of flowers, its border, the flowers in his colour, the side that turns
  // away hatched, and the striped prison yukata undone and fallen round his
  // waist. Who he really is is told at 929 (ch. 934), before his record opens.
  'hyogoro': [
    { d: 'M70 46 C68 32 92 32 90 46 C90 54 86 58 80 58 C74 58 70 54 70 46 Z' },
    {
      d: 'M76 34 C72 26 78 22 76 14 C82 18 84 24 82 30 C86 26 88 22 86 18 C92 24 90 32 84 36',
      role: 'soft',
    },
    {
      d: 'M74 58 C72 62 66 64 62 66 M86 58 C88 62 94 64 98 66 M68 64 Q80 70 92 64 M80 68 l-4 8 M80 68 l5 7',
      role: 'soft',
    },
    {
      d: 'M62 66 C46 68 36 74 34 86 C32 104 34 124 36 140 M98 66 C114 68 124 74 126 86 C128 104 126 124 124 140',
    },
    {
      d: 'M44 92 C46 108 48 124 52 138 M116 92 C114 108 112 124 108 138',
      role: 'soft',
    },
    {
      d: 'M44 80 C50 74 58 70 66 70 C72 76 88 76 94 70 C102 70 110 74 116 80 C116 98 114 112 110 120 C96 126 64 126 50 120 C46 112 44 98 44 80 Z',
    },
    {
      d: 'M50 84 C54 80 60 76 66 76 M110 84 C106 80 100 76 94 76 M54 116 C68 120 92 120 106 116',
      role: 'soft',
    },
    {
      d: `${blossom(64, 92)} ${blossom(96, 92)} ${blossom(80, 106)} ${blossom(58, 110)} ${blossom(102, 110)} ${blossom(80, 86)}`,
      role: 'accent',
    },
    {
      d: 'M120 96 l6 -4 M120 110 l6 -4 M118 124 l6 -4 M116 136 l6 -4',
      role: 'ambient',
    },
    {
      d: 'M36 140 C30 150 26 166 28 184 H132 C134 166 130 150 124 140 C110 134 50 134 36 140 Z',
    },
    {
      d: 'M30 150 C16 152 10 166 14 180 H28 M130 150 C144 152 150 166 146 180 H132',
      role: 'soft',
    },
    {
      d: 'M46 140 l-4 44 M60 138 l-2 46 M74 137 v47 M88 137 v47 M102 138 l2 46 M116 140 l4 44',
      role: 'ambient',
    },
  ],

  // His blond braid hanging through its eight ties down to the stinger-shaped
  // tuft, and the cigar he always has, set down beside it, still lit. Both are
  // his when he takes the stage at Udon (930). His brachiosaurus waits for
  // 944, in `wanoRedrawn`.
  'queen': [
    {
      d: 'M62.6 14 C47.6 16 54.6 28 69.6 30 M69.6 30 C55.2 32 63.4 44 77.8 46 M77.8 46 C64 48 69.4 60 83.2 62 M83.2 62 C70 64 70.2 76 83.4 78 M83.4 78 C70.8 80 65.6 92 78.2 94 M78.2 94 C66.2 96 58.1 108 70.1 110 M70.1 110 C58.7 112 51.5 124 62.9 126 M62.9 126 C52.1 128 49.2 140 60 142',
    },
    {
      d: 'M62.6 14 C77.6 16 84.6 28 69.6 30 M69.6 30 C84 32 92.2 44 77.8 46 M77.8 46 C91.6 48 97 60 83.2 62 M83.2 62 C96.4 64 96.6 76 83.4 78 M83.4 78 C96 80 90.8 92 78.2 94 M78.2 94 C90.2 96 82.1 108 70.1 110 M70.1 110 C81.5 112 74.3 124 62.9 126 M62.9 126 C73.7 128 70.8 140 60 142',
    },
    {
      d: 'M59.6 17 C55.6 21 62.6 24 66.6 27 M65.6 17 C68.6 21 75.6 24 72.6 27 M66.6 33 C62.6 37 70.8 40 74.8 43 M72.6 33 C75.6 37 83.8 40 80.8 43 M74.8 49 C70.8 53 76.2 56 80.2 59 M80.8 49 C83.8 53 89.2 56 86.2 59 M80.2 65 C76.2 69 76.4 72 80.4 75 M86.2 65 C89.2 69 89.4 72 86.4 75 M80.4 81 C76.4 85 71.2 88 75.2 91 M86.4 81 C89.4 85 84.2 88 81.2 91 M75.2 97 C71.2 101 63.1 104 67.1 107 M81.2 97 C84.2 101 76.1 104 73.1 107 M67.1 113 C63.1 117 55.9 120 59.9 123 M73.1 113 C76.1 117 68.9 120 65.9 123 M59.9 129 C55.9 133 53 136 57 139 M65.9 129 C68.9 133 66 136 63 139',
      role: 'soft',
    },
    {
      d: 'M55.6 14 H69.6 M62.6 30 H76.6 M70.8 46 H84.8 M76.2 62 H90.2 M76.4 78 H90.4 M71.2 94 H85.2 M63.1 110 H77.1 M55.9 126 H69.9',
      role: 'accent',
    },
    {
      d: 'M53 142 C42 154 52 170 60 184 C68 170 78 154 67 142 M53 142 H67',
      role: 'accent',
    },
    { d: 'M56 150 C53 160 56 170 60 178', role: 'soft' },
    { d: 'M100 176 L138 166 C142 165 144 171 140 172 L102 182 Z' },
    { d: 'M130 168 l2 6', role: 'soft' },
    {
      d: 'M141 168 C150 160 140 152 148 142 C154 134 146 126 150 118',
      role: 'ambient',
      dashed: true,
    },
    shadow(96, 190, 52),
  ],

  // One of his black feathered wings, hatched, with the fire that burns on
  // his back rising over it in his colour. Both are there from his first
  // scene on Onigashima (918); the mask is not drawn, a mask is a face.
  'king': [
    {
      d: 'M24 116 C36 70 74 40 122 36 C130 50 128 64 118 76 L130 90 L106 90 L114 106 L90 102 L94 118 L72 112 L72 126 L52 118 L48 130 C38 128 28 124 24 116 Z',
    },
    {
      d: 'M118 76 L100 74 M106 90 L88 86 M90 102 L74 96 M72 112 L60 104 M52 118 L44 110',
      role: 'soft',
    },
    {
      d: 'M30 104 C50 80 80 60 120 48 M36 112 C56 92 84 74 118 64',
      role: 'soft',
    },
    {
      d: 'M58 116 l6 -8 M76 106 l6 -8 M94 94 l6 -8 M108 80 l6 -8',
      role: 'ambient',
    },
    ...KING_FIRE,
    { d: 'M4 188 H156', role: 'ambient' },
  ],

  // The oiran's tall geta, a pair set down side by side, and two of the golden
  // hairpins she wears laid in front of them: she parades through the capital
  // on them at 921.
  'komurasaki': [...KOMURASAKI_PAIR, ...KOMURASAKI_HAIRPINS],

  // Her purple obi with its pink dots, untied and lying in a loose curve, the
  // end that turns over hatched, and the small yellow bow it is tied with in
  // her colour. She wears it from her first scene, at the soba stand (920).
  'toko': [
    {
      d: 'M14 150 C30 128 56 128 74 140 C92 152 112 150 128 132 L146 146 C128 168 100 172 78 160 C60 150 40 152 30 168 Z',
    },
    {
      d: 'M128 132 C134 122 140 110 136 96 L152 104 C156 120 152 134 146 146 Z',
    },
    { d: 'M138 104 l8 4 M140 114 l8 4 M140 124 l8 4', role: 'ambient' },
    {
      d: 'M22 156 C36 142 58 142 76 152 C94 162 116 158 134 142',
      role: 'soft',
    },
    {
      d: `${circle(32, 150, 2.5)} ${circle(50, 146, 2.5)} ${circle(66, 152, 2.5)} ${circle(86, 158, 2.5)} ${circle(104, 158, 2.5)} ${circle(122, 150, 2.5)} ${circle(46, 158, 2.5)} ${circle(96, 166, 2.5)}`,
      role: 'soft',
    },
    {
      d: 'M60 112 C46 96 28 98 30 112 C32 126 50 122 60 116 C70 122 88 126 90 112 C92 98 74 96 60 112 Z',
      role: 'accent',
    },
    {
      d: 'M56 118 C52 126 50 132 46 138 M64 118 C68 126 72 130 76 136',
      role: 'accent',
    },
    { d: ellipse(60, 115, 4, 4), role: 'accent' },
    shadow(84, 186, 66),
  ],

  // His sword in its sheath, the sheath in his colour, laid in front of his
  // kimono folded on its side with the circles and targets on it, the
  // folded edges hatched where they turn away. Both are his from his first
  // scene as Kyoshiro (909, ch. 919). That he is Denjiro waits for 976, in
  // `wanoRedrawn`.
  'kyoshiro': [
    { d: 'M18 112 L98 94 L144 116 L64 136 Z' },
    { d: 'M18 112 V126 L64 150 V136 M64 150 L144 130 V116' },
    {
      d: 'M24 130 l6 -6 M36 136 l6 -6 M48 142 l6 -6 M84 144 l6 -6 M106 138 l6 -6 M128 132 l6 -6',
      role: 'ambient',
    },
    { d: 'M30 117 L108 99.5 M44 122 L120 105', role: 'soft' },
    {
      d: `${ellipse(44, 118, 7, 3.6)} ${ellipse(44, 118, 2.6, 1.4)} ${ellipse(74, 126, 7, 3.6)} ${ellipse(74, 126, 2.6, 1.4)} ${ellipse(116, 116, 7, 3.6)} ${ellipse(116, 116, 2.6, 1.4)} ${ellipse(104, 104, 5, 2.6)} ${ellipse(34, 110, 4, 2)}`,
      role: 'soft',
    },
    ...placed(KYOSHIRO_SWORD, 'translate(50 172) rotate(-9) scale(0.9)'),
    shadow(82, 188, 70),
  ],

  // Tonoyasu's polka-dot bandana, still tied in the ring it makes round his
  // head, set down on its side with the knot's two ends standing up. He wears
  // it from the day he meets Zoro (922).
  'shimotsuki-yasuie': [
    { d: 'M18 132 C18 100 142 100 142 132 C142 164 18 164 18 132 Z' },
    { d: 'M38 126 C42 112 118 112 122 124 C118 140 42 142 38 126 Z' },
    {
      d: 'M38 126 C36 136 34 144 32 150 M122 124 C124 134 126 142 128 148',
      role: 'soft',
    },
    {
      d: 'M24 146 l6 -6 M28 152 l6 -6 M128 152 l6 -6 M124 156 l6 -6',
      role: 'ambient',
    },
    { d: 'M70 110 C68 100 76 94 82 98 C88 94 96 100 92 110' },
    {
      d: 'M82 98 C72 80 52 72 42 80 C50 90 64 96 76 102 M84 98 C94 80 114 72 124 80 C116 90 102 96 88 102',
    },
    {
      d: 'M54 82 C60 86 66 92 72 96 M112 82 C106 86 100 92 94 96',
      role: 'soft',
    },
    {
      d: `${circle(32, 132, 3.5)} ${circle(52, 144, 3.5)} ${circle(78, 148, 3.5)} ${circle(104, 146, 3.5)} ${circle(124, 136, 3.5)} ${circle(30, 116, 3)} ${circle(130, 114, 3)} ${circle(108, 105, 2.5)}`,
      role: 'accent',
    },
    shadow(80, 176, 64),
  ],

  // A naginata on the bridge, the stolen swords piled at its foot. The fox
  // he really is waits for 954, in `wanoRedrawn`.
  'gyukimaru': [
    { d: 'M8 148 C40 106 120 106 152 148' },
    { d: 'M8 158 C40 118 120 118 152 158' },
    { d: 'M22 118 C52 96 108 96 138 118' },
    { d: 'M30 130 V116 M56 114 V100 M104 114 V100 M130 130 V116' },
    { d: 'M34 184 L92 72', role: 'accent' },
    {
      d: 'M92 72 C104 54 118 40 134 32 C128 50 116 66 100 80 Z',
      role: 'accent',
    },
    { d: 'M86 82 l12 6' },
    { d: 'M108 166 L150 154 M110 178 L148 166 M106 172 L146 184' },
    { d: 'M4 190 H156', role: 'ambient' },
  ],

  // His left forearm raised, seen from the palm: the index finger up, the
  // other three folded side by side and the thumb across them. "Only once",
  // the one chance he gives Robin when his ninja catch her in the castle, as
  // the ch. 931 panel and the ep. 925 frame show it. The tattoo is the one on
  // that arm: three of its five ninja stars, the ones on the face we see, in
  // his colour, over two zigzag stripes that stop where the arm turns away
  // into the hatching. The earlobes he fights with come much later.
  'fukurokuju': [
    { d: 'M66 72 V24 Q66 14 72.5 14 Q79 14 79 24 V62' },
    { d: 'M67 37 q5.5 1.5 11 0 M67 52 q5.5 1.5 11 0', role: 'soft' },
    {
      d: 'M79 62 Q79 56 85.5 56 Q92 56 92 62 Q92 57 98 57 Q104 57 104 63 Q104 59 108.5 60 Q113 62 112 70 C112 86 109 100 101 110',
    },
    { d: 'M92 62 V72 M104 63 V72', role: 'soft' },
    {
      d: 'M66 72 C62 80 62 92 64 98 C76 88 90 84 102 82 Q108 82 107 88 Q106 93 98 93 C86 94 74 98 66 112',
    },
    { d: 'M66 112 C63 128 59 144 56 160 C54 172 53 186 53 198' },
    { d: 'M101 110 C106 126 111 144 114 160 C116 172 117 186 117 198' },
    {
      d: 'M73.5 110.8 L75.5 116 L80.7 118 L75.5 120 L73.5 125.2 L71.5 120 L66.3 118 L71.5 116 Z M84.5 123.3 L86.5 128.5 L91.7 130.5 L86.5 132.5 L84.5 137.7 L82.5 132.5 L77.3 130.5 L82.5 128.5 Z M95.5 135.8 L97.5 141 L102.7 143 L97.5 145 L95.5 150.2 L93.5 145 L88.3 143 L93.5 141 Z',
      role: 'accent',
    },
    {
      d: 'M57.8 156 l4.4 -4 l4.4 4 l4.4 -4 l4.4 4 l4.4 -4 l4.4 4 l4.4 -4 l4.4 4 l4.4 -4 M56 164 l4.4 -4 l4.4 4 l4.4 -4 l4.4 4 l4.4 -4 l4.4 4 l4.4 -4 l4.4 4 l4.4 -4 l4.4 4',
    },
    {
      d: 'M97 124 l6 -4 M103 140 l5.5 -4 M104.5 152 l6 -4 M107 166 l6 -4 M108.5 180 l6 -4',
      role: 'ambient',
    },
  ],

  // The arched iron door of his cell at the back of the Udon jail, the dark
  // behind its bars, and the day's poisoned fish set down in front of it, as
  // Udon is shown at 916. He is let out at 948, in `wanoRedrawn`.
  'kawamatsu': [
    { d: 'M30 150 V66 C30 30 110 30 110 66 V150' },
    { d: 'M40 150 V68 C40 42 100 42 100 68 V150', role: 'soft' },
    {
      d: 'M52 150 V50 M64 150 V44 M76 150 V44 M88 150 V50 M40 78 H100 M40 106 H100 M40 134 H100',
    },
    {
      d: 'M44 96 l6 -6 M56 96 l6 -6 M68 96 l6 -6 M80 96 l6 -6 M92 96 l6 -6 M44 124 l6 -6 M56 124 l6 -6 M68 124 l6 -6 M80 124 l6 -6 M92 124 l6 -6',
      role: 'ambient',
    },
    {
      d: 'M4 56 H24 M116 56 H156 M4 92 H30 M110 92 H156 M4 128 H30 M110 128 H156 M14 56 V92 M136 56 V92 M20 92 V128 M128 92 V128 M12 128 V150 M140 128 V150',
      role: 'ambient',
    },
    { d: 'M4 150 H156', role: 'ambient' },
    {
      d: 'M78 170 C92 156 120 156 134 168 C120 180 92 182 78 170 Z M134 168 L150 158 L148 178 Z',
      role: 'accent',
    },
    {
      d: 'M90 162 C86 166 86 172 90 176 M104 158 C108 152 116 152 120 160 M96 169 C108 166 120 166 132 168',
      role: 'soft',
    },
    shadow(112, 186, 40),
  ],

  // The top of a mast, whole, and the crew's Jolly Roger hanging from its
  // yard over a ship's rail: the burning skull in the record's colour, its
  // flames rising like two horns, the flag's folds and the side turning away
  // hatched. Sengoku tells of the crew at 958 (ch. 957); the Jolly Roger
  // itself is first shown on their ship in Kaido's story at 1076 (ch. 1049
  // p. 5), within the arc. Rocks is long dead when the record opens; the
  // wiki gives the ship's fate as unknown, so nothing on it is broken.
  'rocks-d-xebec': [
    { d: 'M76 150 V118 M84 150 V118 M76 45 V30 H84 V45 M74 30 H86 V24 H74 Z' },
    { d: 'M81 40 l3 -2 M81 128 l3 -2 M81 140 l3 -2', role: 'ambient' },
    { d: 'M24 42 Q80 36 136 42 M24 42 v-4 M136 42 v-4' },
    {
      d: 'M30 44 C50 48 110 48 130 44 L132 116 C116 122 104 112 88 118 C72 124 60 114 44 120 C38 122 32 120 28 118 Z',
    },
    {
      d: 'M48 50 C46 74 50 98 46 118 M114 50 C116 74 112 96 116 116',
      role: 'soft',
    },
    { d: 'M118 60 l8 6 M118 76 l8 6 M118 92 l8 6', role: 'ambient' },
    {
      d: `M70 98 C62 96 60 88 60 82 C60 72 70 66 80 66 C90 66 100 72 100 82 C100 88 98 96 90 98 V104 Q80 107 70 104 Z M66 70 C58 66 54 58 58 48 C60 56 64 58 68 58 C66 52 68 48 72 46 C72 54 74 60 78 66 M94 70 C102 66 106 58 102 48 C100 56 96 58 92 58 C94 52 92 48 88 46 C88 54 86 60 82 66 ${circle(72, 84, 4.5)} ${circle(88, 84, 4.5)} M78 96 l2 -5 l2 5`,
      role: 'accent',
    },
    { d: 'M24 42 L6 100 M136 42 L154 100', role: 'ambient', dashed: true },
    {
      d: 'M-4 150 H164 M-4 140 H164 M10 140 V150 M30 140 V150 M50 140 V150 M110 140 V150 M130 140 V150 M150 140 V150',
      role: 'soft',
    },
    ...SEA.slice(1),
  ],

  // His two swords, Enma and Ame no Habakiri, crossed in their sheaths, the
  // hilts down: the lacquered sheaths with their flowers, the caps past the
  // knobbed rings, the trefoil caps on the hilts, and the two trefoil guards
  // in his colour. He wears both at his hip through his story; they are
  // named at 955 (ch. 954) and he cuts the Mountain God with them at 961
  // (ch. 961). His death is told before his record opens, so no stage.
  'kozuki-oden': [
    ...placed(ODEN_SWORD, 'translate(56 128) rotate(-38)'),
    ...placed(ODEN_SWORD, 'translate(104 128) scale(-1 1) rotate(-38)'),
    { d: `${trefoil(56, -38)} ${trefoil(104, 218)}`, role: 'accent' },
    shadow(80, 186, 60),
  ],

  // An hourglass with cherry petals falling through it.
  'kozuki-toki': [
    { d: 'M36 34 H124 M36 172 H124' },
    { d: 'M44 34 V172 M116 34 V172' },
    { d: 'M52 42 H108 L86 103 L108 164 H52 L74 103 Z' },
    { d: 'M62 164 q18 -14 36 0', role: 'soft' },
    { d: 'M80 108 V150', role: 'ambient', dashed: true },
    {
      d: 'M66 60 c-5 -4 0 -10 6 -8 c5 2 2 10 -6 8z M94 74 c-5 -4 0 -10 6 -8 c5 2 2 10 -6 8z M78 98 c-5 -4 0 -10 6 -8 c5 2 2 10 -6 8z M68 142 c-5 -4 0 -10 6 -8 c5 2 2 10 -6 8z M92 152 c-5 -4 0 -10 6 -8 c5 2 2 10 -6 8z',
      role: 'accent',
    },
    shadow(80, 184, 48),
  ],

  // Her headband ring seen from a little above, the inside hatched and the
  // knot's two ends hanging, and the two candles fastened to its front with
  // their flames in her colour: how she wears them when she finds Orochi
  // (965, ch. 965). The flames go out when Kaido has her killed, at 974, in
  // `wanoRedrawn`.
  'kurozumi-higurashi': [
    { d: HIGURASHI_BAND_FRONT },
    ...HIGURASHI_BAND,
    ...HIGURASHI_CANDLES,
    {
      d: 'M60 70 c-7 -8 -2 -16 0 -26 c5 10 7 18 0 26 Z M100 70 c-7 -8 -2 -16 0 -26 c5 10 7 18 0 26 Z',
      role: 'accent',
    },
    shadow(80, 172, 56),
  ],

  // His biwa, leaning back on the ground under the dome of one of his
  // barriers, the dome in his colour with a glint along it: the biwa priest
  // stops Oden's blade in mid-air with a barrier at 970 (ch. 969 p. 2-4).
  'kurozumi-semimaru': [
    { d: 'M10 172 C10 34 150 34 150 172', role: 'accent' },
    { d: 'M24 130 C28 104 42 84 62 74', role: 'soft' },
    ...placed(SEMIMARU_BIWA, 'translate(22 40) scale(0.78)'),
    { d: 'M2 172 H158', role: 'ambient' },
  ],

  // Two open folding fans, the smaller one tipped the other way over the
  // corner of the first: as a boy he dances with a fan in each hand for
  // coins in the snow of Ringo when Oden finds him (961, ch. 962). His
  // flintlocks wait for 995, in `wanoRedrawn`.
  'izo': [
    ...placed(IZO_FAN, 'translate(64 134) rotate(-20)'),
    ...placed(IZO_FAN, 'translate(100 162) rotate(40) scale(0.8)'),
    shadow(82, 188, 62),
  ],

  // Her red high heels on the trailing hem of her dark cape: one standing,
  // the other tipped onto its toe with the heel in the air. The cape lies in
  // folds, hatched where it is dark, its light fur in uneven tufts along the
  // edge. She wears all of it when the Tobiroppo wait to be called at 982
  // (ch. 978). Her Zoan waits for 990, in `wanoRedrawn`.
  'ulti': [
    {
      d: 'M4 160 C6.3 156.1 9 152.5 11.9 149.4 M84.2 128.1 C88.1 130.1 90.1 134 94 136 C95.2 135.1 96.6 134.2 98 133.4 M121 126.1 C122 126 123 126 124 126 C130 130 132 134 136 138 C144 140 152 146 156 154',
    },
    { d: 'M4 160 C40 172 120 174 156 154' },
    {
      d: 'M5.1 160.4 C6.1 166.4 13.8 169 14.7 163 C16.3 171 28.6 173.9 30.2 165.9 C31.3 170.9 40 172.3 41.1 167.3 C43.6 176.3 63.6 177.9 66.1 168.9 C67.5 173.9 78.6 174 80 169 C82.2 177 100.2 175.8 102.4 167.8 C104.6 173.8 121.6 170.8 123.7 164.8 C124.9 172.8 134.5 170 135.7 162 C137.4 168 150.9 161.7 152.6 155.7',
      role: 'soft',
    },
    { d: 'M136 138 C140 146 140 154 136 164', role: 'soft' },
    { d: 'M142 154 L148 148', role: 'ambient' },
    ...placed(ULTI_HEEL, 'translate(14 158) scale(1.15)'),
    ...placed(ULTI_HEEL, 'translate(98 150) rotate(-30) scale(0.85)'),
    shadow(80, 188, 72),
  ],

  // His long pink scabbard with the white flowers on it, its underside
  // hatched, the hilt and its quatrefoil guard in his colour, laid at a
  // slant, and the cigarette left burning beside it: he walks into
  // Onigashima with both at 982 (ch. 977). What the scabbard holds is not
  // the katana it looks like: his saber-toothed tiger waits for 1013 and the
  // short dagger he draws from it for 1039, in `wanoRedrawn`.
  'whos-who': [
    ...placed(WHOS_WHO_HILT, WHOS_WHO_LAY),
    ...placed(WHOS_WHO_SCABBARD, WHOS_WHO_LAY),
    ...WHOS_WHO_CIGARETTE,
    shadow(80, 186, 70),
  ],

  // Her long pipe, the bowl still smoking, laid on the two short swords she
  // wears in her hair: how she walks into Onigashima at 982. Her spider
  // waits for 1013, in `wanoRedrawn`.
  'black-maria': [
    { d: MARIA_HAIR_SWORD, transform: 'translate(52 170)' },
    { d: MARIA_HAIR_SWORD, transform: 'translate(108 170) scale(-1 1)' },
    {
      d: 'M-10 6 l2 4 M-6 4 l2 4',
      role: 'soft',
      transform: 'translate(52 170)',
    },
    {
      d: 'M-10 6 l2 4 M-6 4 l2 4',
      role: 'soft',
      transform: 'translate(108 170) scale(-1 1)',
    },
    {
      d: 'M12 140 L28 133 L30 138 L14 145 Z',
      role: 'accent',
      transform: MARIA_PIPE,
    },
    { d: 'M28 133 L124 94 M30 138 L126 99', transform: MARIA_PIPE },
    {
      d: 'M124 94 L134 90 C134 84 136 80 140 78 L152 78 C152 86 146 94 136 98 L126 99',
      role: 'accent',
      transform: MARIA_PIPE,
    },
    { d: ellipse(146, 78, 6, 2), role: 'accent', transform: MARIA_PIPE },
    { d: 'M60 120 l2 5 M90 108 l2 5', role: 'soft', transform: MARIA_PIPE },
    {
      d: 'M146 72 C138 62 150 56 142 46 C136 38 146 32 140 22',
      role: 'ambient',
      dashed: true,
      transform: MARIA_PIPE,
    },
    shadow(80, 190, 60),
  ],

  // His cap: the puffed white crown dented along the top, the black band with
  // its row of gold studs, the black visor, and the two slender golden horns
  // curving up from the front, as he walks into Onigashima at 982. His
  // triceratops waits for 1012, in `wanoRedrawn`.
  'sasaki': [
    {
      d: 'M24 120 C14 96 26 66 58 66 C66 60 92 58 104 64 C134 62 150 92 138 118',
    },
    {
      d: 'M82 62 C76 80 74 100 78 124 M58 66 C66 72 82 72 104 64',
      role: 'soft',
    },
    { d: 'M24 120 C54 132 108 132 138 118 V130 C108 144 54 144 24 132 Z' },
    {
      d: dots([
        [34, 128],
        [46, 132],
        [58, 134],
        [70, 136],
        [94, 136],
        [106, 134],
        [118, 131],
        [130, 127],
      ]),
      role: 'soft',
    },
    { d: 'M126 132 l6 -8 M132 128 l4 -6', role: 'ambient' },
    { d: 'M24 132 C30 152 70 160 104 150 C92 146 60 144 24 132' },
    {
      d: 'M36 146 l6 -6 M48 150 l6 -6 M60 152 l6 -6 M72 152 l6 -6 M84 152 l6 -5',
      role: 'ambient',
    },
    { d: 'M66 132 C40 124 20 96 28 36 C36 90 54 114 74 126 Z', role: 'accent' },
    {
      d: 'M86 132 C112 122 132 94 126 38 C118 90 100 114 80 126 Z',
      role: 'accent',
    },
    shadow(80, 172, 64),
  ],

  // The studded kanabo he carries when he first fights at 990 (ch. 983),
  // leaning on its grip, its far face dark. His wolf's tail waits for 1041,
  // in `wanoRedrawn`.
  'yamato': [
    { d: 'M26 182 L50 150 M34 188 L58 156 M26 182 L34 188' },
    { d: 'M30 176 l7 5 M36 168 l7 5 M42 160 l7 5', role: 'soft' },
    { d: 'M46 148 L104 36 L122 30 L138 42 L62 160 Z' },
    { d: 'M104 36 L120 46 L138 42 M120 46 L58 156', role: 'soft' },
    {
      d: 'M114.1 60.2 L127.4 53.2 M105.4 75.6 L116.7 69.7 M96.7 91 L106.1 86.2 M88 106.4 L95.5 102.7 M79.3 121.8 L84.8 119.2',
      role: 'ambient',
    },
    {
      d: `${circle(108, 50, 2.5)} ${circle(98, 68, 2.5)} ${circle(88, 86, 2.5)} ${circle(78, 104, 2.5)} ${circle(68, 122, 2.5)} ${circle(114, 62, 2.5)} ${circle(104, 80, 2.5)} ${circle(94, 98, 2.5)} ${circle(84, 116, 2.5)} ${circle(74, 134, 2.5)}`,
      role: 'accent',
    },
    shadow(70, 194, 56),
  ],

  // Her big long-handled fan, the paper on its ribs left blank, and the
  // flying squirrel's tail curling up behind it: both are hers from 985.
  'bao-huang': [
    {
      d: 'M70 184 C44 186 22 172 18 150 q-8 -6 -2 -14 q-6 -8 0 -15 q-2 -10 6 -15 q2 -9 12 -10 q6 -7 16 -3 q10 -2 14 8 C68 110 60 118 52 114',
    },
    { d: 'M70 184 C54 178 42 162 42 144 C42 128 46 118 52 114', role: 'soft' },
    {
      d: 'M26 160 l6 -4 M24 140 l6 -2 M28 120 l5 0 M38 104 l3 3',
      role: 'soft',
    },
    {
      d: 'M44 72 C40 34 70 14 100 18 C132 22 148 50 140 82 C132 110 106 122 82 116 C58 110 46 94 44 72 Z',
      role: 'accent',
    },
    {
      d: 'M90 112 L52 74 M90 112 L60 40 M90 112 L82 22 M90 112 L108 22 M90 112 L132 42 M90 112 L140 74',
      role: 'soft',
    },
    { d: 'M48 94 C60 112 80 120 100 118', role: 'ambient' },
    { d: 'M86 114 L80 184 M94 114 L88 184 M80 184 H88' },
    { d: 'M82 160 h7 M81 170 h7', role: 'soft' },
    shadow(80, 190, 56),
  ],
  // The golden crane she wears in her hair, large, in flight on the end of
  // its pin, no eye; the side-handled pot she brews the cure in stands
  // small behind it, steaming. Both are hers at the tea house (899).
  'tsurujo': [
    { d: 'M40 96 C52 86 82 86 100 94 C86 104 56 106 40 96 Z', role: 'accent' },
    { d: 'M42 94 C34 88 26 80 16 76 L6 80 L16 82', role: 'accent' },
    {
      d: 'M62 90 C66 70 78 52 96 36 L98 44 L104 38 L104 48 L112 44 C102 60 90 74 80 90',
      role: 'accent',
    },
    {
      d: 'M58 102 C50 116 38 128 22 136 L26 128 L18 130 L22 122 C34 116 44 108 50 100',
      role: 'accent',
    },
    { d: 'M100 94 L132 92 M98 98 L130 104', role: 'accent' },
    {
      d: 'M70 88 C78 74 88 62 100 50 M50 104 C42 114 34 120 26 126',
      role: 'soft',
    },
    { d: 'M72 104 L128 176 L124 179 L68 107 Z' },
    { d: 'M108 150 C104 136 112 128 128 128 C144 128 152 136 148 150 Z' },
    { d: ellipse(128, 128, 12, 3.5), role: 'soft' },
    { d: 'M148 140 L158 134 L159 138 L148 146', role: 'soft' },
    { d: 'M138 120 C134 112 142 108 138 100', role: 'soft' },
    { d: 'M140 146 l5 -5 M144 150 l3 -3', role: 'ambient' },
    shadow(100, 184, 50),
  ],

  // The ring at Bakura where he is the star of the sumo exhibition (902):
  // the raised square of clay seen corner-on, resting on the ground, its
  // far side hatched, the ring of straw bales on top with the rope round
  // each (the bales on a raised edge in the ch. 916 panel). On the clay lies
  // his pink topknot, square at the cut, bound tight next to it, the hair
  // fanning out loose beyond: Kiku cuts it off in the same episode.
  'urashima': [
    { d: 'M10 108 L80 80 L150 108 L80 136 Z' },
    { d: 'M10 108 L12 122 L80 150 L148 122 L150 108 M80 136 V150' },
    {
      d: 'M92 144.1 l5 -10 M106 138.3 l5 -10 M120 132.6 l5 -10 M134 126.8 l5 -10',
      role: 'ambient',
    },
    { d: ellipse(80, 108, 50, 20) },
    { d: ellipse(80, 108, 41, 15) },
    {
      d: 'M129.8 110 L120.8 109.5 M125 116.7 L116.9 114.5 M114.9 122.3 L108.6 118.7 M100.6 126.2 L96.9 121.7 M83.7 127.9 L83.1 123 M66.4 127.3 L68.9 122.4 M50.8 124.2 L56.1 120.2 M38.7 119.3 L46.1 116.4 M31.5 112.9 L40.3 111.7 M30.2 106 L39.2 106.5 M35 99.3 L43.1 101.5 M45.1 93.7 L51.4 97.3 M59.4 89.8 L63.1 94.3 M76.3 88.1 L76.9 93 M93.6 88.7 L91.1 93.6 M109.2 91.8 L103.9 95.8 M121.3 96.7 L113.9 99.6 M128.5 103.1 L119.7 104.3',
      role: 'soft',
    },
    { d: ellipse(46, 104, 3.5, 8), role: 'accent' },
    {
      d: 'M46 96 H60 C63 99 63 109 60 112 H46 M52.5 96 L55 112',
      role: 'accent',
    },
    {
      d: 'M62 99 C74 92.5 95 89 116 99 M62 104 C74 99 95 100 116 109 M62 109 C74 105.5 95 111 116 119',
      role: 'accent',
    },
    shadow(80, 157, 70),
  ],

  // The belt round his belly and the lion set in its front, a round striped
  // mane round a plain head with no face, the belt showing either side of
  // it; his tall dark hat, narrowing to its crown, set down beside it.
  // Both lion and hat are his at 901.
  'holdem': [
    { d: 'M72 94.6 L62 96 V116 L72 114.6 M143 93.2 L158 96 V116 L143 113.2' },
    { d: 'M148 98 l6 -4 M148 108 l6 -4', role: 'ambient' },
    {
      d: 'M138 104 Q144.1 112.2 135 117 Q136.9 127.1 126.7 127.5 Q124.1 137.3 114.7 133.2 Q108 141 101.3 133.2 Q91.9 137.3 89.3 127.5 Q79.1 127.1 81 117 Q71.9 112.2 78 104 Q71.9 95.8 81 91 Q79.1 80.9 89.3 80.5 Q91.9 70.7 101.3 74.8 Q108 67 114.7 74.8 Q124.1 70.7 126.7 80.5 Q136.9 80.9 135 91 Q144.1 95.8 138 104 Z',
      role: 'accent',
    },
    {
      d: 'M128 104 L137 104 M126 112.7 L134.1 116.6 M120.5 119.6 L126.1 126.7 M112.5 123.5 L114.5 132.3 M103.5 123.5 L101.5 132.3 M95.5 119.6 L89.9 126.7 M90 112.7 L81.9 116.6 M88 104 L79 104 M90 95.3 L81.9 91.4 M95.5 88.4 L89.9 81.3 M103.5 84.5 L101.5 75.7 M112.5 84.5 L114.5 75.7 M120.5 88.4 L126.1 81.3 M126 95.3 L134.1 91.4',
      role: 'accent',
    },
    {
      d: 'M92 100 C92 88 124 88 124 100 C124 114 116 122 108 122 C100 122 92 114 92 100 Z',
    },
    { d: 'M20 70 C20 64 44 64 44 70 L50 148 C40 152 24 152 14 148 Z' },
    {
      d: 'M20 70 C20 76 44 76 44 70 M6 152 C6 146 58 146 58 152 C58 160 6 160 6 152 Z',
    },
    { d: 'M36 86 l8 -6 M37 102 l9 -7 M38 118 l9 -7', role: 'ambient' },
    { d: 'M15 136 C26 140 40 140 49 136', role: 'soft' },
    shadow(84, 172, 72),
  ],

  // A food cart built like a ship on two wheels, a sail on its mast and
  // produce heaped on deck.
  'speed': [
    { d: 'M24 122 H136 L124 148 H36 Z' },
    { d: circle(52, 156, 12) },
    { d: circle(108, 156, 12) },
    {
      d: dots([
        [52, 156],
        [108, 156],
      ]),
    },
    { d: 'M80 122 V36' },
    {
      d: 'M56 44 H104 C100 62 100 80 104 98 H56 C60 80 60 62 56 44 Z',
      role: 'accent',
    },
    { d: circle(46, 114, 8), role: 'soft' },
    { d: circle(64, 112, 9), role: 'soft' },
    { d: circle(98, 112, 9), role: 'soft' },
    { d: circle(116, 115, 7), role: 'soft' },
    { d: 'M64 103 l-5 -9 M64 103 l5 -9', role: 'soft' },
    shadow(80, 174, 58),
  ],

  // The shogun's castle on the large plant at the centre of the capital,
  // the castle's three tiers of curved eaves in the record's colour, the
  // stem hatched where it turns away, two broad leaves, and the capital's
  // roofs at the plant's foot. The wiki says only "a large plant"; the leaves
  // are there so the stem reads as one. The castle is shown at 920 (ch. 927
  // p. 13), within the arc. The Straw Hat banner hangs under it from 1148, in
  // `wanoRedrawn`.
  'flower-capital': [
    ...FLOWER_CAPITAL_STEM_FOOT,
    {
      d: 'M70.5 116 C71 104 70 94 66 86 C62 78 54 74 46 72 M89.5 116 C89 104 90 94 94 86 C98 78 106 74 114 72',
    },
    {
      d: 'M82.6 118 C82.8 108 84 98 88 90 M86 112 l6 -3 M88 98 l6 -3',
      role: 'soft',
    },
    ...FLOWER_CAPITAL_CASTLE,
    { d: FLOWER_CAPITAL_ROOFS, role: 'accent' },
    ...FLOWER_CAPITAL_TOWN,
  ],
  // Three dumplings left on a plate, two daggers crossed beneath it.
  'dobon': [
    { d: ellipse(80, 96, 48, 12) },
    { d: ellipse(80, 96, 36, 8), role: 'soft' },
    { d: circle(70, 84, 10), role: 'accent' },
    { d: circle(90, 84, 10), role: 'accent' },
    { d: circle(80, 67, 10), role: 'accent' },
    { d: 'M44 170 L96 142 M114 132 L100 140' },
    { d: 'M92 136 L100 150' },
    { d: 'M116 170 L64 142 M46 132 L60 140' },
    { d: 'M68 136 L60 150' },
    shadow(80, 184, 46),
  ],

  // A scorpion's tail and stinger, what his SMILE makes of his hair, curled
  // in his colour over two of the camp's meal tickets: he beats Hyo for
  // eating on tickets he did not earn at 929 (ch. 934).
  'daifugo': [
    { d: 'M60 110 H122 V144 H60 Z', role: 'soft' },
    { d: 'M38 122 H100 V156 H38 Z' },
    { d: 'M48 134 h30 M48 145 h40', role: 'soft' },
    {
      d: 'M126 150 C146 128 148 96 132 76 C118 58 96 58 88 74 M88 74 L78 66 L82 84 Z',
      role: 'accent',
    },
    {
      d: 'M136 130 l9 3 M141 111 l9 0 M137 92 l8 -4 M124 76 l5 -7 M106 67 l0 -8',
    },
    shadow(80, 172, 48),
  ],

  // Her four swords, one for each of her four lower hands, fanned out, each
  // blade with its ridge and each guard with its edge; one guard is in her
  // colour. She has them at her side when she learns the keys are gone
  // (930, ch. 935).
  'solitaire': [
    ...placed(SOLITAIRE_SWORD, 'translate(50 178) rotate(-30)'),
    ...placed(SOLITAIRE_SWORD, 'translate(70 172) rotate(-10)'),
    ...placed(SOLITAIRE_SWORD, 'translate(90 172) rotate(10)'),
    ...placed(SOLITAIRE_SWORD, 'translate(110 178) rotate(30)'),
    { d: SOLITAIRE_GUARD, transform: 'translate(50 178) rotate(-30)' },
    {
      d: SOLITAIRE_GUARD,
      transform: 'translate(70 172) rotate(-10)',
      role: 'accent',
    },
    { d: SOLITAIRE_GUARD, transform: 'translate(90 172) rotate(10)' },
    { d: SOLITAIRE_GUARD, transform: 'translate(110 178) rotate(30)' },
    shadow(80, 188, 46),
  ],

  // His open leather jacket over the yellow cape with its frill of
  // feathers, turned a little so the far front shows its lining, the dark
  // leather hatched, and the two chains across the opening in his colour:
  // what he wears when he spits on Luffy (929, ch. 934). The sabres of one
  // fight (ch. 939) keep the drawing.
  'alpacaman': [
    {
      d: 'M48 40 C32 62 22 120 16 168 C24 164 26 176 34 170 C40 178 46 168 52 176 C58 168 64 180 70 172 L68 60 M112 40 C128 62 138 120 144 168 C136 164 134 176 126 170 C120 178 114 168 108 176 C102 168 96 180 90 172 L92 60',
      role: 'soft',
    },
    {
      d: 'M56 40 C46 46 38 56 36 68 L30 160 Q46 168 62 164 L68 58 M104 40 C112 46 118 56 120 68 L124 158 Q112 164 100 160 L92 58',
    },
    { d: 'M56 40 Q80 28 104 40 Q100 48 96 52 Q80 44 64 52 Q60 48 56 40 Z' },
    {
      d: 'M68 58 L58 78 L64 160 M92 58 L102 76 L98 158 M64 52 L58 78',
      role: 'soft',
    },
    {
      d: 'M98 92 l4 -4 M98 110 l4 -4 M98 128 l4 -4 M98 146 l4 -4 M34 98 l6 -4 M33 122 l6 -4 M32 146 l6 -4',
      role: 'ambient',
    },
    {
      d: 'M61 80 a3 1.8 0 1 0 6 0 a3 1.8 0 1 0 -6 0 M67.9 85.6 a1.4 2.2 0 1 0 2.8 0 a1.4 2.2 0 1 0 -2.8 0 M71.7 88.9 a3 1.8 0 1 0 6 0 a3 1.8 0 1 0 -6 0 M78.6 90 a1.4 2.2 0 1 0 2.8 0 a1.4 2.2 0 1 0 -2.8 0 M82.3 88.9 a3 1.8 0 1 0 6 0 a3 1.8 0 1 0 -6 0 M89.3 85.6 a1.4 2.2 0 1 0 2.8 0 a1.4 2.2 0 1 0 -2.8 0 M93 80 a3 1.8 0 1 0 6 0 a3 1.8 0 1 0 -6 0 M59 98 a3 1.8 0 1 0 6 0 a3 1.8 0 1 0 -6 0 M66.6 105.8 a1.4 2.2 0 1 0 2.8 0 a1.4 2.2 0 1 0 -2.8 0 M71 110.4 a3 1.8 0 1 0 6 0 a3 1.8 0 1 0 -6 0 M78.6 112 a1.4 2.2 0 1 0 2.8 0 a1.4 2.2 0 1 0 -2.8 0 M83 110.4 a3 1.8 0 1 0 6 0 a3 1.8 0 1 0 -6 0 M90.6 105.8 a1.4 2.2 0 1 0 2.8 0 a1.4 2.2 0 1 0 -2.8 0 M95 98 a3 1.8 0 1 0 6 0 a3 1.8 0 1 0 -6 0',
      role: 'accent',
    },
    shadow(80, 188, 60),
  ],

  // His great belt, still buckled, standing in a hoop as wide as he is, the
  // inside of the far side hatched, the large round buckle at the front, and
  // the trunk of the elephant on his chest hanging down over the buckle in
  // his colour, its wrinkles across it, with no head and no eye. Belt,
  // buckle and elephant are his from his first scene (929, ch. 934 p. 13;
  // his record opens later, at 930/935); how far the trunk reaches is not
  // checked against a frame.
  'babanuki': [
    {
      d: 'M18 118 C18 108.7 40.4 103.3 66.2 101.9 M89.7 101.7 C117.2 102.7 142 108.2 142 118',
      role: 'soft',
    },
    {
      d: 'M32 110 l6 8 M48 106 l6 8 M104 106 l6 8 M120 110 l6 8',
      role: 'ambient',
    },
    {
      d: 'M142 118 C142 127.6 118.5 133 92 134.2 M68 134.2 C41.5 133 18 127.6 18 118 V138 C18 148.2 40.4 154.1 66.2 155.6 M111.2 153.8 C128.9 151.1 142 145.8 142 138 V118',
    },
    {
      d: 'M22 128 C25.3 133.7 43.8 137.1 65.2 138.1 M94.8 138.1 C116.2 137.1 134.7 133.7 138 128',
      role: 'soft',
    },
    {
      d: 'M87.8 132 A16 16 0 0 1 94.5 152.8 M77.5 161.8 A16 16 0 0 1 68.9 134.5',
    },
    {
      d: 'M58 10 C60 50 68 92 70 128 C71 146 74 160 84 166 C96 172 108 164 110 152 L106 150 M100 10 C96 50 88 90 86 126 C86 140 88 150 94 154 C100 158 104 156 106 150',
      role: 'accent',
    },
    {
      d: 'M60 40 Q79 45 97.5 40 M64.5 72 Q79 77 92.5 72 M68.6 104 Q78.5 108 88 104',
      role: 'soft',
    },
    shadow(80, 182, 64),
  ],
  // His bull-horned headpiece in 3/4, the near horn swept forward and the
  // far one partly behind it, its inside hatched; his long katana lies
  // beneath, the dark sheath hatched (925).
  'daikoku': [
    { d: 'M42 112 C42 80 62 66 84 66 C106 66 122 82 122 108' },
    {
      d: 'M42 112 C60 124 104 124 122 108 C120 100 116 96 112 94 C96 104 64 104 48 98 C44 102 42 106 42 112 Z',
    },
    { d: 'M58 74 Q84 64 112 80', role: 'soft' },
    { d: 'M48 98 C30 92 18 74 22 46 C30 62 44 74 58 82', role: 'accent' },
    {
      d: 'M112 92 C122 86 130 72 128 54 C122 66 116 74 108 78',
      role: 'accent',
    },
    { d: 'M116 66 l6 4 M118 74 l5 4', role: 'ambient' },
    { d: 'M18 150 H126 V160 H18 Z' },
    { d: ellipse(128, 155, 3, 9) },
    { d: 'M130 151 H154 V159 H130' },
    { d: 'M136 151 l4 8 M144 151 l4 8', role: 'soft' },
    {
      d: 'M24 158 l4 -8 M40 158 l4 -8 M56 158 l4 -8 M72 158 l4 -8 M88 158 l4 -8 M104 158 l4 -8',
      role: 'ambient',
    },
    shadow(84, 176, 64),
  ],

  // The ring he wears on his back, stood on its edge and turned, the far
  // inside hatched, its four fireballs in his colour, and a shuriken of the
  // kind he throws at Robin beside it (926).
  'raijin': [
    { d: ellipse(74, 104, 36, 58), transform: 'rotate(10 74 104)' },
    {
      d: ellipse(74, 104, 28, 49),
      transform: 'rotate(10 74 104)',
      role: 'soft',
    },
    { d: 'M50 74 l7 4 M47 88 l7 3 M46 102 l7 2 M47 116 l7 1', role: 'ambient' },
    { d: RAIJIN_FIREBALL, transform: 'translate(64 54)', role: 'accent' },
    { d: RAIJIN_FIREBALL, transform: 'translate(84 164)', role: 'accent' },
    { d: RAIJIN_FIREBALL, transform: 'translate(39 110)', role: 'accent' },
    { d: RAIJIN_FIREBALL, transform: 'translate(110 104)', role: 'accent' },
    {
      d: 'M122 170 L130 160 L138 170 L130 174 Z M130 160 L134 152 M138 170 L148 172 M130 174 L126 182 M122 170 L112 168',
    },
    shadow(80, 186, 54),
  ],

  // Sugamichi, the round catfish he rides on land, turned a little toward
  // us with its long whiskers and no eye, its belly hatched where it turns
  // under, and his puffed-up cape swelling over its back like cloud in his
  // colour. He rides it through the shogun's castle at 928 (ch. 933).
  'fujin': [
    {
      d: 'M30 130 C30 102 58 90 88 92 C118 94 140 106 142 126 C144 148 122 162 88 162 C56 162 30 154 30 130 Z',
    },
    {
      d: 'M32 122 C24 114 16 106 8 104 C12 118 12 134 8 148 C16 146 24 140 32 136',
    },
    {
      d: 'M140 130 C150 132 156 140 154 152 M137 138 C143 148 141 158 135 164 M141 120 C152 114 156 104 152 96',
    },
    {
      d: 'M40 132 C70 140 110 138 138 128 M100 144 C104 154 112 158 120 156 C116 150 112 146 110 142',
      role: 'soft',
    },
    {
      d: 'M58 158 l6 -6 M74 160 l6 -6 M90 160 l6 -6 M106 158 l6 -6 M120 154 l5 -5',
      role: 'ambient',
    },
    {
      d: 'M48 100 C40 86 52 72 66 78 C70 62 92 60 98 74 C108 64 128 72 124 88 C134 92 136 104 128 110 C110 100 70 96 48 100 Z',
      role: 'accent',
    },
    { d: 'M56 98 C70 92 104 92 122 104', role: 'soft' },
    shadow(84, 178, 70),
  ],

  // The captain's two swords (951), both sheathed, one laid above the other,
  // the lower scabbard in his colour.
  'hotei': [
    ...hoteiSword(HOTEI_WHOLE),
    ...hoteiSword('translate(0 80)', 'accent'),
    shadow(82, 184, 70),
  ],

  // His high hat in 3/4, the band in his colour and hatched, the crown's far
  // side hatched, and the long stick he holds upright laid down in front of
  // it (922).
  'maha': [
    { d: 'M56 112 V34 C56 26 104 26 104 34 V112' },
    { d: ellipse(80, 32, 24, 6), role: 'soft' },
    { d: ellipse(80, 114, 46, 12) },
    {
      d: 'M56 96 C64 102 96 102 104 96 V108 C96 114 64 114 56 108 Z',
      role: 'accent',
    },
    {
      d: 'M64 99 l6 10 M74 101 l6 10 M84 101 l6 10 M94 99 l6 10',
      role: 'ambient',
    },
    {
      d: 'M94 40 l6 -4 M96 56 l6 -4 M96 72 l6 -4 M96 86 l6 -4',
      role: 'ambient',
    },
    { d: 'M10 170 L148 152 L149 157 L11 175 Z' },
    { d: 'M8 168 l4 9 M146 150 l4 9', role: 'soft' },
    shadow(80, 186, 66),
  ],
  // His white bowler in 3/4, the round crown with its far side hatched and
  // the brim curling up at either side, set down beside the dark scarf he
  // wears, folded over on itself, the fold hatched, its dots in his colour:
  // hat and scarf side by side, not one on the other. He wears both from
  // his first scene, at Dressrosa (635); dead before his record opens, he
  // is drawn by what he wore.
  'guernica': [
    { d: 'M20 126 C18 94 36 82 52 82 C70 82 86 96 82 126' },
    { d: 'M74 96 l6 -3 M78 106 l6 -3 M80 116 l5 -3', role: 'ambient' },
    {
      d: 'M6 128 C4 118 12 116 20 122 C34 132 70 132 82 122 C90 116 98 118 96 128 C94 142 72 148 50 148 C28 148 8 142 6 128 Z',
    },
    { d: 'M20 122 C32 138 70 138 82 122', role: 'soft' },
    {
      d: 'M86 168 C80 150 98 140 112 146 C126 152 150 148 152 160 C154 172 138 180 120 176 C104 172 92 182 86 168 Z',
    },
    { d: 'M100 146 C96 138 104 132 114 136 C126 140 140 138 146 150' },
    { d: 'M104 140 l4 -4 M118 141 l4 -4 M132 142 l4 -4', role: 'ambient' },
    {
      d: 'M96 160 C108 152 124 160 140 154 M98 170 C112 164 126 172 144 166',
      role: 'soft',
    },
    {
      d: `${circle(102, 152, 2.5)} ${circle(118, 150, 2.5)} ${circle(134, 156, 2.5)} ${circle(110, 166, 2.5)} ${circle(128, 168, 2.5)} ${circle(146, 162, 2.5)} ${circle(94, 172, 2.5)}`,
      role: 'accent',
    },
    shadow(80, 186, 70),
  ],
  // Her father's castle burning twenty years ago, as the anime shows it in
  // Kin'emon's flashback at 910 (ch. 920): three storeys on a stone base,
  // fire out of the windows and off the roofs, smoke going up.
  'kozuki-hiyori': [
    { d: 'M26 150 L38 120 H122 L134 150 Z' },
    {
      d: 'M122 120 L134 150 M118 128 l6 -6 M122 138 l7 -7 M126 148 l7 -7',
      role: 'ambient',
    },
    { d: 'M32 136 H128', role: 'soft' },
    { d: 'M46 120 V102 H114 V120 M58 92 V80 H102 V92 M66 70 V60 H94 V70' },
    {
      d: 'M32 104 Q46 102 54 92 H106 Q114 102 128 104 M46 82 Q58 80 64 70 H96 Q102 80 114 82 M56 62 Q68 58 80 42 Q92 58 104 62',
    },
    {
      d: 'M62 120 V108 h10 V120 M88 120 V108 h10 V120 M74 92 V84 h12 V92',
      role: 'soft',
    },
    {
      d: 'M66 106 C58 96 68 90 64 78 C74 86 78 98 70 106 M92 106 C86 98 94 90 92 80 C100 88 102 98 96 106 M108 80 C102 70 110 64 108 52 C116 60 118 72 112 80 M48 92 C42 84 50 76 46 66 C54 72 58 84 52 92',
      role: 'accent',
    },
    {
      d: 'M80 40 C70 30 84 24 76 14 M98 54 C108 44 96 36 108 26 C114 20 110 12 116 6',
      role: 'ambient',
      dashed: true,
    },
    { d: 'M4 150 H156', role: 'ambient' },
    { d: 'M14 162 H146 M30 174 H130', role: 'ambient', dashed: true },
  ],

  // A mine entrance cut into a rock face, framed in timber and shut with iron bars, rails running out of it.
  // Overgrown by Ryokugyu's tree at 1080, in `wanoRedrawn`.
  'udon': [
    {
      d: 'M-4 150 L10 96 L34 72 L58 54 L92 50 L120 62 L146 84 L164 110',
      role: 'ambient',
    },
    { d: 'M44 150 V92 H116 V150 M38 92 H122', role: 'soft' },
    { d: 'M52 150 V100 a28 22 0 0 1 56 0 V150' },
    { d: 'M62 150 V84 M74 150 V80 M86 150 V80 M98 150 V84', role: 'accent' },
    { d: 'M54 118 H106', role: 'accent' },
    { d: 'M60 150 L40 190 M100 150 L120 190', role: 'soft' },
    { d: 'M56 158 H104 M50 170 H110 M45 182 H115', role: 'ambient' },
    {
      d: 'M16 132 l8 -6 M132 120 l10 4 M24 104 l6 -8 M136 100 l8 6',
      role: 'ambient',
    },
    { d: 'M-4 150 H44 M116 150 H164', role: 'ambient' },
  ],

  // An island off the coast whose peak is a great rock dome with two horns, crags around its foot.
  // Sent aloft at 1011, a horn cut off at 1017, set down by the Flower
  // Capital at 1076, in `wanoRedrawn`.
  'onigashima': [
    {
      d: 'M8 150 L22 128 L34 132 L44 116 H116 L126 132 L138 128 L152 150',
      role: 'soft',
    },
    { d: 'M44 116 C40 70 58 44 80 44 C102 44 120 70 116 116', role: 'accent' },
    {
      d: 'M52 62 C40 50 36 34 40 18 C48 34 58 44 64 50 M108 62 C120 50 124 34 120 18 C112 34 102 44 96 50',
      role: 'accent',
    },
    {
      d: 'M60 116 l4 -16 l-3 -12 l5 -10 M100 116 l-3 -14 l4 -10 l-2 -8',
      role: 'soft',
    },
    {
      d: 'M18 100 q12 -8 24 0 M118 94 q12 -8 24 0 M-4 74 q16 -8 32 0',
      role: 'ambient',
      dashed: true,
    },
    { d: 'M28 140 l6 -6 M128 138 l6 -4', role: 'ambient' },
    ...SEA,
  ],

  // The large clay pot he swaps a small one for at no extra cost, and the
  // small one beside it, with his sunglasses folded in front of them in his
  // colour: Oden's flashback shows him first at that shop (960, ch. 960
  // p. 11). That he is Kyoshiro waits for 976, in `wanoRedrawn`.
  'denjiro': [...DENJIRO_POTS, shadow(84, 175, 66), DENJIRO_GLASSES],

  // The note that disowns his son, an open scroll seen a little from the
  // side: the rolled end standing as a roll with its far side hatched, the
  // sheet curving away, columns of writing too faint to read, and the
  // sheet's leading edge curling back on itself in his colour. He sends it
  // at 960 (ch. 960); the wiki gives the note no seal, brush or cord.
  'kozuki-sukiyaki': [
    { d: `${ellipse(32, 50, 8, 3)} M24 50 V148 A8 3 0 0 0 40 148 V50` },
    { d: 'M32 47 V40 M32 151 V158', role: 'soft' },
    {
      d: 'M36 58 l3 -3 M36 76 l3 -3 M36 116 l3 -3 M36 134 l3 -3',
      role: 'ambient',
    },
    { d: 'M40 52 C70 46 100 50 128 46 V144 C100 148 70 144 40 150' },
    {
      d: 'M128 46 C136 44 140 50 136 56 C133 60 128 58 129 54 M128 144 C136 142 140 148 136 154 C133 158 128 156 129 152 M138 52 V150',
      role: 'accent',
    },
    {
      d: 'M114 60 V128 M100 62 V134 M86 62 V118 M72 64 V126 M58 66 V110',
      role: 'soft',
      dashed: true,
    },
    shadow(80, 176, 60),
  ],
  // Ringo's graves in the snow, each marked by the sword of the one buried
  // there, the shaded side of the mound hatched; his fox lies curled at
  // their foot in his colour, no eye. Kawamatsu tells of both (954).
  'shimotsuki-ushimaru': [
    { d: 'M8 170 C30 140 116 136 152 170' },
    {
      d: 'M110 150 l6 -6 M120 156 l6 -6 M130 162 l6 -6 M140 168 l5 -5',
      role: 'ambient',
    },
    { d: 'M86 148 V80 H94 V146' },
    { d: 'M90 144 V82', role: 'soft' },
    { d: ellipse(90, 76, 15, 4) },
    { d: 'M86.5 72 V36 H93.5 V72 M85 35 h10' },
    { d: 'M86.5 66 l7 -6 M86.5 56 l7 -6 M86.5 46 l7 -6', role: 'soft' },
    {
      d: 'M128 146 V112 M124 108 h8 M126 108 V96 h4 V108 M48 140 V110 M44 106 h8 M46 106 V94 h4 V106',
      role: 'soft',
    },
    {
      d: 'M24 170 C14 168 12 152 24 146 C34 140 52 140 60 150 C64 156 62 166 54 170 Z M60 150 L66 140 L68 132 L62 138 L58 134 L56 142 C50 140 46 142 44 146',
      role: 'accent',
    },
    {
      d: 'M24 170 C30 176 46 178 60 172 C66 168 70 164 72 158',
      role: 'accent',
    },
    { d: 'M66 162 C70 158 72 152 72 158', role: 'soft' },
    {
      d: dots([
        [36, 40],
        [118, 30],
        [52, 80],
        [130, 70],
        [24, 112],
        [108, 108],
        [140, 120],
      ]),
      role: 'soft',
    },
    { d: 'M0 176 H160', role: 'ambient' },
  ],

  // Wado Ichimonji, the sword he made, laid on a shore rock by the sea he
  // fished beside: the white sheath with its underside and its end cap, the
  // round guard in his colour, the white hilt with its diamond wrap; his
  // kiseru set down in front of it, the rock's face hatched. The sword is
  // what he left: he is dead when his record opens, and Zoro works out at
  // 1060 (ch. 1033 p. 11-15) that the old man made Wado and Enma.
  'shimotsuki-kozaburo': [
    {
      d: 'M12 120 L28 104 L62 98 L104 97 L134 103 L150 116 L134 125 L92 129 L46 127 Z',
    },
    { d: 'M12 120 L6 138 L12 150 L4 166 M150 116 L156 134 L148 148 L156 166' },
    { d: 'M46 127 L40 146 L48 166 M92 129 L98 148 L90 166', role: 'soft' },
    {
      d: 'M16 150 l6 -6 M24 162 l6 -6 M60 146 l6 -6 M66 160 l6 -6 M108 146 l6 -6 M114 160 l6 -6 M134 140 l6 -6 M136 156 l6 -6',
      role: 'ambient',
    },
    {
      d: 'M22 116 H46 V124 H22 Q17 120 22 116 Z M53 116.5 H142 Q148 120 142 123.5 H53 Z',
      transform: KOZABURO_WADO,
    },
    {
      d: 'M25 116 L29 124 L33 116 L37 124 L41 116 L45 124 M53 123.5 L55 126 H143 Q147 125 146 121.5 M136 116.5 V123.5',
      role: 'soft',
      transform: KOZABURO_WADO,
    },
    { d: ellipse(49, 120, 3.5, 9), role: 'accent', transform: KOZABURO_WADO },
    { d: 'M34 121 L104 117.5 M26 115.5 h8 v6 q-4 4 -8 0 z M104 115.8 v3.4' },
    ...SEA.slice(1),
  ],

  // His spiked club, a morning star on a short haft: the round head in his
  // colour with spikes all round its edge, the side turning away hatched and
  // the light along its near shoulder, the haft with its bands; and his
  // oval sunglasses left at its foot. He swings it at the intruders in his
  // first scene (987, ch. 981).
  'hatcha': [
    { d: circle(96, 70, 24), role: 'accent' },
    { d: 'M110 84 l5 -5 M102 90 l5 -5 M114 75 l4 -4', role: 'ambient' },
    { d: 'M78 54 Q86 48 96 47', role: 'soft' },
    {
      d: 'M100.4 46.4 L109.8 36.7 L109.6 50.2 M115.8 56.4 L129.3 56.2 L119.6 65.6 M119.6 74.4 L129.3 83.8 L115.8 83.6 M109.6 89.8 L109.8 103.3 L100.4 93.6 M91.6 93.6 L82.2 103.3 L82.4 89.8 M76.2 83.6 L62.7 83.8 L72.4 74.4 M72.4 65.6 L62.7 56.2 L76.2 56.4 M82.4 50.2 L82.2 36.7 L91.6 46.4',
      role: 'accent',
    },
    { d: 'M75.4 85.3 L41.4 156.3 M82.6 88.7 L48.6 159.7' },
    { d: 'M41.4 156.3 L48.6 159.7' },
    { d: 'M50 140 l7 3.4 M54.5 131 l7 3.4 M59 122 l7 3.4', role: 'soft' },
    { d: ellipse(104, 172, 11, 7) },
    { d: ellipse(130, 172, 11, 7) },
    { d: 'M115 171 Q117 167 119 171 M141 170 l8 -4' },
    shadow(96, 188, 52),
  ],

  // The barrel he drinks from in the Cave Chamber, in 3/4 with its far side
  // hatched and its two iron hoops studded with rivets (accent). It is his
  // alone: in ch. 1030 (pp. 2-3) he lifts the whole barrel to drink while the
  // other two eat, and episode 1055 stands it at his feet. His horse's body
  // is not shown before ch. 1032 (episode 1058), in `wanoRedrawn`.
  'fuga': [
    { d: ellipse(80, 50, 34, 10) },
    { d: ellipse(80, 51, 28, 7), role: 'soft' },
    {
      d: 'M46 50 C38 80 37 124 48 156 C60 168 100 168 112 156 C123 124 122 80 114 50',
    },
    { d: 'M43.4 66 Q80 84 116.6 66 M41.8 76 Q80 94 118.2 76', role: 'accent' },
    {
      d: 'M41.6 128 Q80 146 118.4 128 M43.1 138 Q80 156 116.9 138',
      role: 'accent',
    },
    {
      d: dots([
        [51.6, 74.8],
        [65, 78.6],
        [80, 80],
        [95, 78.6],
        [108.4, 74.8],
        [51.3, 136.8],
        [64.9, 140.6],
        [80, 142],
        [95.1, 140.6],
        [108.7, 136.8],
      ]),
      role: 'accent',
    },
    {
      d: 'M60 62 C56 96 56 132 62 164 M100 62 C104 96 104 132 98 164',
      role: 'soft',
    },
    {
      d: 'M108 96 l8 -8 M108 108 l9 -9 M108 120 l8 -8 M106 154 l6 -6',
      role: 'ambient',
    },
    shadow(80, 176, 48),
  ],

  // Kanjuro's brush laid down at the end of its last stroke, the ink pooled
  // and hatched, and the flame rising out of the stroke in the record's
  // colour: he draws the clan's grudge as he dies (1055).
  'kazenbo': [
    ...KAZENBO_POOL,
    {
      d: 'M86 164 C70 140 74 116 84 98 C80 82 84 62 96 44 C98 60 106 66 110 56 C118 74 122 92 112 110 C124 104 128 92 126 82 C138 104 134 134 116 158',
      role: 'accent',
    },
    { d: 'M98 156 C92 140 96 126 102 116', role: 'accent' },
    ...KANJURO_BRUSH,
    shadow(80, 188, 64),
  ],
} satisfies Drawings

/** Queen's braid, its two chains of links and the eight ties, without the twists or the tuft. */
const QUEEN_BRAID = [...wanoArt.queen.slice(0, 2), ...wanoArt.queen.slice(3, 4)]

/** Black Maria's pipe as her first drawing lays it: mouthpiece, stem, bowl, rim and smoke. */
const MARIA_LAID_PIPE = [
  ...wanoArt['black-maria'].slice(4, 8),
  ...wanoArt['black-maria'].slice(9, 10),
]

/**
 * One cut neck of Orochi's fallen shadow, base at (0, 0), leaning right: its
 * two sides and the blunt end where it was cut.
 */
const OROCHI_STUB =
  'M-6 0 C-8 -10 -4 -20 2 -26 M6 0 C6 -8 10 -14 14 -18 M2 -26 Q11 -26 14 -18 Q6 -16 2 -26'

/**
 * Orochi's serpent body slumped on the floor behind his door, its far side
 * in folds, and three of its four necks cut short.
 */
const OROCHI_SLUMPED: Stroke[] = [
  {
    d: 'M20 150 C20 128 36 116 54 114 C66 102 98 100 112 110 C128 114 140 130 140 150',
    role: 'accent',
  },
  {
    d: 'M34 140 C56 128 100 126 128 136 M50 126 C70 118 92 118 108 124',
    role: 'soft',
  },
  {
    d: OROCHI_STUB,
    role: 'accent',
    transform: 'translate(40 126) rotate(-56) scale(1.1)',
  },
  {
    d: OROCHI_STUB,
    role: 'accent',
    transform: 'translate(56 112) rotate(-30) scale(1.5)',
  },
  {
    d: OROCHI_STUB,
    role: 'accent',
    transform: 'translate(80 104) rotate(-4) scale(1.1)',
  },
]

/**
 * Sukiyaki's scroll rolled shut, lying on its side: the roll and its near
 * end, the ends of the roller, the sheet's edges, and the cord it is tied
 * with in his colour.
 */
const SUKIYAKI_SCROLL_SHUT: Stroke[] = [
  { d: `${ellipse(28, 132, 8, 14)} M28 118 H132 A8 14 0 0 1 132 146 H28` },
  { d: 'M20 128 h-6 v8 h6 M140 128 h6 v8 h-6' },
  { d: 'M48 120 V144 M108 120 V144', role: 'soft' },
  { d: 'M74 118 V146 M82 118 V146', role: 'accent' },
  {
    d: 'M78 146 C70 156 66 162 62 172 M78 146 C86 156 92 164 98 170',
    role: 'accent',
  },
  {
    d: 'M40 144 l4 -4 M60 145 l4 -4 M96 145 l4 -4 M116 145 l4 -4',
    role: 'ambient',
  },
]

/**
 * Orochi's small spiked crown, side on: the band and its rim, and the
 * points round the top.
 */
const OROCHI_CROWN: Stroke[] = [
  { d: 'M54 174 Q80 182 106 174 L104 162 Q80 169 56 162 Z', role: 'accent' },
  {
    d: 'M56 162 L58 148 L66 160 L72 142 L80 161 L88 142 L94 160 L102 148 L104 162',
    role: 'accent',
  },
  { d: 'M58 168 Q80 175 102 168', role: 'soft' },
]

/**
 * Onimaru, the fox Gyukimaru was, side on and facing left: the two tall
 * ears with their dark edge, the long snout with no eye, the ruff down the
 * chest, the legs dark from the elbow and the hock down, the far legs drawn
 * light, and the flame he has for a tail in his colour.
 */
const ONIMARU: Stroke[] = [
  { d: 'M40 62 L36 26 L54 54 M62 54 L74 26 L74 62' },
  { d: 'M39 34 L42 56 M72 34 L71 54', role: 'ambient' },
  {
    d: 'M14 76 L34 66 C40 60 50 52 64 56 C70 64 74 74 82 78 C96 82 108 80 122 80 C132 80 138 88 138 98 C138 106 134 112 128 116',
  },
  {
    d: 'M14 76 C22 80 32 82 40 83 C36 89 40 93 44 93 C38 99 42 105 48 103 C42 111 48 117 56 112',
  },
  { d: 'M64 58 q6 4 4 10 q7 3 3 10 q7 3 3 10', role: 'soft' },
  { d: 'M56 112 C72 106 102 106 120 114', role: 'soft' },
  {
    d: 'M54 108 L52 172 H44 M62 110 L60 172 M118 112 L126 140 L120 172 H112 M128 114 L134 140 L127 172',
  },
  {
    d: 'M53 140 l8 -4 M53 150 l7 -4 M53 160 l7 -4 M53 170 l7 -4 M126 148 l7 -4 M124 158 l7 -4 M122 168 l7 -4',
    role: 'ambient',
  },
  { d: 'M70 110 L72 168 H66 M108 112 L104 168 H98', role: 'soft' },
  {
    d: 'M132 96 C150 92 158 74 150 56 C148 66 142 70 140 62 C146 48 142 36 132 24 C130 36 122 42 118 34 C112 50 116 66 124 80',
    role: 'accent',
  },
  { d: 'M136 86 C144 76 144 64 138 52', role: 'accent' },
]

/**
 * Soto Muso in its scabbard, level, the butt of the hilt at (0, 0): the
 * black hilt with its white diamonds and no guard, the pale collar, the long
 * straight scabbard with the light wave along its edge.
 */
const SOTO_MUSO: Stroke[] = [
  { d: 'M0 -4.5 H40 V4.5 H0 Z' },
  {
    d: 'M3 0 l3.5 -3 l3.5 3 l-3.5 3 Z M13 0 l3.5 -3 l3.5 3 l-3.5 3 Z M23 0 l3.5 -3 l3.5 3 l-3.5 3 Z',
    role: 'soft',
  },
  { d: 'M11 -4 l-1 8 M21 -4 l-1 8 M31 -4 l-1 8', role: 'ambient' },
  { d: 'M40 -5 H48 V5 H40 M44 -5 V5' },
  { d: 'M48 -4 H150 Q153 0 150 4 H48' },
  {
    d: 'M54 2 q4 -2 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0',
    role: 'soft',
  },
]

/** Onigashima without its horns: the crags at its foot, the dome and the cracks in it. */
const ONIGASHIMA_HULL = [
  ...wanoArt.onigashima.slice(0, 2),
  ...wanoArt.onigashima.slice(3, 4),
]

/** The horn on the right as the first drawing has it. */
const ONIGASHIMA_RIGHT_HORN =
  'M108 62 C120 50 124 34 120 18 C112 34 102 44 96 50'

/** The horn on the left cut short by Zoro's missed slash, the cut flat. */
const ONIGASHIMA_CUT_HORN =
  'M52 62 C42 52 38 42 38 34 L46 37 C50 43 58 47 64 50'

/** The island raised into the sky and drawn a little smaller. */
const ONIGASHIMA_ALOFT = 'translate(16 -12) scale(0.8)'

/**
 * What lifting the island off the sea leaves: the band of flame-cloud round
 * its waist and, under it, the torn rock of its underside with its drips.
 */
const ONIGASHIMA_TORN: Stroke[] = [
  {
    d: 'M-6 152 C-8 142 4 140 8 146 C12 140 22 142 22 150 C34 144 46 146 50 154 C62 148 74 148 80 156 C88 148 100 148 110 154 C116 146 128 144 138 150 C138 142 148 140 152 146 C156 140 168 142 166 152 C168 160 156 164 150 160 C144 166 132 166 128 160 C118 166 104 166 96 162 C88 168 72 168 64 162 C54 168 40 166 34 160 C26 166 14 166 10 160 C2 164 -6 160 -6 152',
    role: 'soft',
  },
  {
    d: 'M12 162 L20 174 L28 168 L38 186 L50 176 L62 194 L74 182 L86 196 L98 184 L110 192 L120 178 L132 184 L140 170 L148 162',
  },
  {
    d: 'M30 170 v8 M54 178 v12 M78 184 v8 M104 182 v6 M126 176 v8',
    role: 'ambient',
  },
]

/** The spray the sea throws up under the island while it hangs over it. */
const ONIGASHIMA_SPRAY: Stroke = {
  d: 'M30 158 l-4 -10 M36 156 l0 -12 M42 158 l4 -10 M118 158 l-4 -10 M124 156 l0 -12 M130 158 l4 -10',
  role: 'ambient',
}

/** The records of this stretch drawn again, from the episode the story changes them. */
export const wanoRedrawn: Redrawings = {
  // One of his two swords broken in two, the point fallen apart from the
  // hilt, the other still whole above it: Hyogoro breaks it as he beats him
  // (ep 1022, ch. 1006 p. 12).
  'hotei': [
    {
      episode: 1022,
      chapter: 1006,
      value: [
        ...hoteiSword(HOTEI_WHOLE),
        { d: 'M14 160 L44 154 L45 160 L15 166 Z' },
        { d: 'M18 162 L24 156 L30 161 L36 154 L42 159', role: 'soft' },
        { d: ellipse(48, 156, 3, 8), transform: 'rotate(-10 48 156)' },
        {
          d: 'M52 153 L76 149 L79 152 L76 154 L78 157 L53 159 Z M92 166 L95 162 L93 160 L96 157 L140 150 L152 151 L142 156 L94 169 Z',
          role: 'accent',
        },
        { d: 'M98 163 L142 153.5', role: 'soft' },
        shadow(82, 184, 70),
      ],
    },
  ],
  // Her katana laid lower down, with fruit ripening beside it: she names
  // the Ripe-Ripe Enticement Jutsu at 916 (ch. 924, below her record's
  // chapter, so pinned at 930 with her record).
  'shinobu': [
    {
      episode: 916,
      chapter: 930,
      value: [
        ...placed(SHINOBU_KATANA, 'translate(44 172) rotate(-12)'),
        {
          d: `${circle(50, 98, 16)} ${circle(36, 132, 13)} ${circle(70, 130, 15)}`,
          role: 'accent',
        },
        {
          d: 'M44 83 l3 -4 l3 3 l3 -3 l3 4 M50 79 q6 -8 14 -6 M30 120 l3 -4 l3 3 l3 -3 l3 4 M36 116 q4 -8 12 -7 M64 116 l3 -4 l3 3 l3 -3 l3 4',
        },
        shadow(84, 188, 60),
      ],
    },
  ],
  // The same fire over a pteranodon's wing in place of the feathered one,
  // the long finger running out to its tip and the membrane scalloped
  // between the bones: he is captioned with the fruit and flies at 924
  // (ch. 930, below his record's chapter, so pinned at 935 with his record).
  'king': [
    {
      episode: 924,
      chapter: 935,
      value: [
        {
          d: 'M24 116 C36 72 70 48 104 40 L150 26 C140 40 128 50 114 54 C116 64 104 72 92 72 C92 84 78 94 64 94 C62 106 46 116 24 116 Z',
        },
        {
          d: 'M30 108 C44 80 70 58 104 42 M104 42 C102 52 96 62 90 70 M104 42 L146 28',
          role: 'soft',
        },
        {
          d: 'M40 106 l6 -6 M56 98 l6 -6 M72 86 l6 -6 M96 66 l5 -5',
          role: 'ambient',
        },
        ...KING_FIRE,
        { d: 'M4 188 H156', role: 'ambient' },
      ],
    },
  ],
  // His two flintlocks, one laid across the other at another angle: barrel,
  // muzzle, ramrod, the dark wooden grip hatched, and the lock with its cock
  // in his colour. He disarms King with a single shot at 995 (ch. 986).
  'izo': [
    {
      episode: 995,
      chapter: 986,
      value: [
        ...placed(IZO_FLINTLOCK, 'translate(74 98) rotate(-16)'),
        ...placed(IZO_FLINTLOCK, 'translate(86 150) rotate(8)'),
        shadow(80, 182, 60),
      ],
    },
    // His death: episode 1068 for the anime, chapter 1052 for the manga.
    { episode: 1068, chapter: 1041, source: 'episode', value: IZO_DROPPED },
    { episode: 1079, chapter: 1052, source: 'chapter', value: IZO_DROPPED },
  ],
  // The pachycephalosaur she turns into, side on: the thick dome of its skull
  // in her colour with the knobbed ridge along its base, the heavy body, the
  // belly hatched where it turns under, no eye. She shows the fruit when she
  // headbutts Luffy at 990 (ch. 983).
  'ulti': [
    {
      episode: 990,
      chapter: 983,
      value: [
        {
          d: 'M10 128 C8 120 10 114 14 110 C12 94 26 84 38 84 C52 84 62 94 58 112 C62 114 66 112 70 108 C82 96 102 88 120 94 C136 100 148 114 158 132 C144 128 132 124 122 128 C118 144 102 154 84 154 C70 154 62 148 58 140 C52 134 44 132 36 134 C24 136 12 134 10 128 Z',
        },
        { d: 'M14 110 C12 94 26 84 38 84 C52 84 62 94 58 112', role: 'accent' },
        {
          d: 'M15 110 q5 -5 10 -3 q5 -5 11 -2 q5 -4 11 0 q5 -3 9 4',
          role: 'soft',
        },
        { d: 'M60 138 l-6 7 l4 2', role: 'soft' },
        { d: 'M88 120 C108 116 120 132 112 150', role: 'soft' },
        {
          d: 'M100 152 C104 164 102 174 100 186 H116 C114 174 116 162 114 148',
        },
        { d: 'M80 154 C82 166 80 176 78 186 H90', role: 'soft' },
        {
          d: 'M66 146 l4 4 M76 150 l4 4 M130 126 l4 4 M140 126 l4 4',
          role: 'ambient',
        },
        shadow(86, 192, 62),
      ],
    },
  ],
  // The brachiosaurus he turns into at the Sumo Inferno, side on: the long
  // neck bent forward into a small blunt head with no eye, the two strands of
  // his moustache, the heavy body and the tail curling up, the far legs and
  // the belly hatched. His braid hangs from the back of the skull down the
  // neck, ties in his colour. He shows the form at 944 (ch. 945).
  'queen': [
    {
      episode: 944,
      chapter: 945,
      value: [
        {
          d: 'M14 30 C14 24 20 20 28 20 C38 18 48 18 54 24 C58 28 58 34 56 42 C54 66 64 90 84 104 C98 94 118 96 130 110 C136 118 140 126 142 134 C148 138 154 134 157 126 C159 120 157 114 152 113 C156 122 155 138 147 146 C142 150 138 152 134 152 C126 162 104 166 84 166 C62 166 46 160 42 148 C36 128 30 94 34 58 C35 50 34 44 30 42 C24 42 18 40 16 38 C14 36 14 34 14 30 Z',
        },
        ...moved(
          QUEEN_BRAID,
          'translate(60 28) rotate(-14) scale(0.42) translate(-62.6 -14)',
        ),
        {
          d: 'M16 37 C8 44 8 56 14 62 C18 66 16 72 12 76 M22 40 C18 48 20 56 26 62',
          role: 'soft',
        },
        {
          d: 'M54 162 C56 170 56 176 54 184 H68 C68 176 68 170 70 166 M116 162 C118 170 118 176 116 184 H130 C130 176 130 164 130 154',
        },
        {
          d: 'M46 158 C46 166 46 174 44 182 H52 M104 166 C104 172 104 178 102 182 H110',
          role: 'soft',
        },
        { d: 'M80 118 C72 130 70 144 72 160', role: 'soft' },
        {
          d: 'M46 168 l4 4 M104 170 l4 4 M84 166 l4 4 M94 166 l4 4 M151 121 l4 -2 M150 129 l4 -2',
          role: 'ambient',
        },
        shadow(88, 192, 62),
      ],
    },
  ],
  // The triceratops he turns into against Franky, side on: the frill with its
  // pointed rim, the beak closed, a short horn on the nose, the heavy body on
  // its pillar legs, the far legs and the flank hatched, no eye. His cap's
  // studded band wraps the base of the frill and its two golden horns are the
  // brow horns, as the manga draws them. He shows the form at 1012 (ch. 998).
  'sasaki': [
    {
      episode: 1012,
      chapter: 998,
      value: [
        {
          d: 'M30 100 C24 104 18 108 14 114 C8 122 4 130 6 140 C10 137 14 137 18 139 C26 146 40 150 50 150 C54 154 56 156 58 158 C80 162 112 162 128 154 C134 150 138 148 142 146 L160 142 C154 130 148 120 140 110 C136 104 132 100 128 98',
        },
        {
          d: 'M68 102 L57.7 103.7 L50 95.7 L54 85.1 L50.4 74.3 L58.5 66.6 L59.8 55.4 L70.3 52.1 L76.3 42.8 L87.1 44.6 L96.5 39.1 L105.2 45.7 L116.1 45 L121 55 L131.1 59.5 L131.3 70.8 L138.5 79.4 L133.8 89.7 L128 98',
        },
        {
          d: 'M70 104 C70 120 64 136 56 146 M62 92 C60 76 70 62 88 60',
          role: 'soft',
        },
        ...moved(
          wanoArt.sasaki.slice(2, 4),
          'translate(50 102) rotate(-8) scale(0.4) translate(-81 -131)',
        ),
        ...moved(
          wanoArt.sasaki.slice(7, 9),
          'translate(50 100) rotate(-32) scale(0.45) translate(-76 -130)',
        ),
        { d: 'M12 118 C12 110 14 104 18 98 C19 104 21 109 23 112' },
        {
          d: 'M62 158 C62 166 62 172 60 180 H74 C74 172 74 166 76 160 M118 158 C120 166 120 172 118 180 H132 C132 172 132 160 134 150',
        },
        {
          d: 'M50 152 C50 162 48 170 48 178 H56 M106 160 C106 166 106 172 104 178 H112',
          role: 'soft',
        },
        {
          d: 'M84 160 l4 4 M94 160 l4 4 M140 148 l4 -2 M146 146 l4 -2',
          role: 'ambient',
        },
        shadow(88, 188, 62),
      ],
    },
  ],
  // The spider she turns into, without the woman on it: the round body in
  // front, the great abdomen behind, the eight legs of rounded segments, the
  // far ones and the underside hatched, no eye. Her pipe lies in front of it,
  // still smoking. She shows the form at 1013 (ch. 998).
  'black-maria': [
    {
      episode: 1013,
      chapter: 998,
      value: [
        {
          d: 'M61 116 A14 6.5 93.7 1 1 51.3 113.8 M57.5 136.4 A12.1 5.5 97 1 1 51.2 135.9 M110.6 107.8 A14 6.5 20.4 0 1 109.4 115.5 M112.5 111 A14 6 78.7 1 1 108.6 130.6 M110.6 140.4 A12.1 5.5 87.9 0 1 112 136.4 M118.2 135.6 A12.1 5.5 87.9 1 1 110.3 148.5',
          role: 'ambient',
        },
        {
          d: 'M90 94.2 A44 34 0 0 1 82.7 91.7 M66.9 80.3 A44 34 0 1 1 123.6 92.4',
        },
        {
          d: 'M85 88 l5 -5 M99 88 l5 -5 M113 88 l5 -5 M127 88 l5 -5',
          role: 'ambient',
        },
        {
          d: 'M71.1 114.4 A22 18 0 0 1 49.7 112.9 M45.4 86.2 A22 18 0 0 1 84 96.9',
        },
        {
          d: 'M12.6 70.2 A20.1 9 -145.3 0 1 45.6 93.1 A20.1 9 -145.3 0 1 12.6 70.2 M19.4 85.5 A25.7 7.8 98.3 1 1 13.2 69.6 M10.5 118.8 A20.8 6.5 89.1 1 1 4.7 118.4 M26.9 92.7 A15.4 9 -143.1 0 1 51.6 111.2 A15.4 9 -143.1 0 1 26.9 92.7 M34.9 110 A19.4 7.8 94.8 1 1 27.4 92 M29.2 128.7 A15.8 6.5 85 1 1 22.5 128.7 M101.1 101.8 A16.4 9 -19.3 0 1 70.1 112.7 A16.4 9 -19.3 0 1 101.1 101.8 M100.5 100.6 A17.1 7.8 80 1 1 93.7 113.4 M107.7 132.1 A13.9 6.5 91.1 1 1 100.7 132.7 M127.1 96.3 A24.9 9 -9.3 0 1 78 104.3 A24.9 9 -9.3 0 1 127.1 96.3 M126.2 94.4 A20 7.8 55 1 1 122.8 102.7 M148.4 125.4 A17 6.5 85.7 1 1 142 127.7',
        },
        ...moved(
          MARIA_LAID_PIPE,
          'translate(5.4 78) rotate(11 80 120) scale(0.8)',
        ),
        shadow(78, 164, 72),
      ],
    },
  ],
  // The saber-toothed tiger he turns into, side on: the heavy head with the
  // two long fangs in his colour, the shoulders, the fat forepaws, the tail
  // curled up behind, the far legs drawn light, no eye. His cigarette lies
  // in front of it, still smoking. He shows the form at 1013 (ch. 998).
  'whos-who': [
    {
      episode: 1013,
      chapter: 998,
      value: [
        {
          d: 'M66 78 C62 66 50 60 38 62 C28 64 22 70 20 78 C14 82 10 88 10 93 C10 97 13 100 16 100 C20 102 24 104 26 106 C32 112 40 116 48 118 C52 120 54 122 54 126 C56 140 58 158 60 170 C54 172 54 180 62 180 H78 C84 180 88 178 84 172 C82 168 80 160 80 150 C90 152 104 152 116 150 C122 156 126 166 126 178 H140 C146 178 150 176 148 170 C144 160 142 142 144 126 C148 112 146 96 138 84 C130 66 118 48 98 46 C84 44 70 56 64 78 Z',
        },
        {
          d: 'M16 100 C14 112 16 124 20 134 C21 122 21 111 22 102 M26 106 C25 116 26 126 30 134 C31 124 31 116 32 110',
          role: 'accent',
        },
        { d: 'M32 64 C30 54 40 50 44 60 M50 61 C50 52 60 52 61 66' },
        {
          d: 'M136 80 C152 72 154 58 146 48 C138 38 140 24 152 22 C160 22 160 32 152 34 C146 36 148 42 154 50 C164 64 162 88 144 100',
        },
        { d: 'M84 58 l4 5 M98 54 l4 5 M112 58 l3 5', role: 'soft' },
        {
          d: 'M124 120 C130 130 132 140 130 150 M66 80 C70 94 72 108 68 126',
          role: 'soft',
        },
        {
          d: 'M74 150 C72 160 72 170 70 176 H64 M112 150 C112 160 112 170 110 176 H102',
          role: 'soft',
        },
        { d: 'M86 152 l4 4 M94 152 l4 4 M102 152 l4 4', role: 'ambient' },
        ...moved(WHOS_WHO_CIGARETTE, 'translate(-90 8)'),
        shadow(84, 188, 70),
      ],
    },
    // The dagger out: the long scabbard laid lower, empty, and the hilt and
    // guard drawn out of it on a short straight blade in his colour, the
    // guard plain now; the striped tail of his tiger curls up behind, the
    // form he keeps. He draws it on Jinbe at 1039 (ch. 1017 p. 13).
    // The wiki notes the dagger's guard is round on that page and in that
    // episode, and calls it a possible art error; the quatrefoil is kept for
    // continuity with his scabbard.
    {
      episode: 1039,
      chapter: 1017,
      value: [
        {
          d: 'M150 150 C150 120 138 92 116 74 C100 62 96 46 106 36 C112 30 120 34 116 42 C112 48 116 54 124 62 C146 82 160 116 158 150',
        },
        {
          d: 'M150 124 l7 -3 M146 106 l8 -4 M138 88 l8 -6 M124 72 l6 -7 M108 52 l6 -4',
          role: 'ambient',
        },
        ...placed(WHOS_WHO_SCABBARD, 'translate(-20 40) rotate(-8 100 112)'),
        ...placed(softened(WHOS_WHO_HILT), WHOS_WHO_DRAWN),
        {
          d: 'M56 106 H96 L104 112 L96 118 H56 Z M56 112 H100',
          role: 'accent',
          transform: WHOS_WHO_DRAWN,
        },
        shadow(80, 186, 70),
      ],
    },
  ],
  // The same kanabo, set aside, and the great tail of his wolf form rising
  // behind it, its edge in tongues like the cold flame of his mane, the side
  // that turns away hatched. He fights Kaido in the form at 1041 (ch. 1019).
  'yamato': [
    {
      episode: 1041,
      chapter: 1019,
      value: [
        {
          d: 'M93 92 C88 82 88 70 92 60 Q98 54 106 50 Q98 48 95 44 C94 36 96 28 100 20 Q102.9 23.4 90.7 24.1 Q78.1 20.5 58.7 25.8 Q67.9 31.6 63.7 41.6 Q44.7 39.4 30.5 53.4 Q39 53.5 38.8 64.9 Q24.2 73 18.4 93.1 Q27.5 89.2 33.1 100 Q21.6 113.9 25.2 134.9 Q28.1 129.4 36.4 138.2 Q37.8 152.6 54 169',
        },
        {
          d: 'M66 140 C52 124 48 104 52 84 M80 104 C72 90 70 74 74 58 M48 150 C36 136 32 120 34 104',
          role: 'soft',
        },
        { d: 'M82 66 l6 -3 M82 78 l7 -3 M84 90 l6 -3', role: 'ambient' },
        ...moved(wanoArt.yamato.slice(0, 6), 'translate(18 0)'),
        shadow(84, 192, 64),
      ],
    },
  ],
  'kurozumi-orochi': [
    // The same paper door with no shadow behind it, and his small spiked
    // crown fallen on its side in front of it. Kaido cuts off his head at
    // the banquet at 994 (ch. 985).
    {
      episode: 994,
      chapter: 985,
      value: [
        ...wanoArt['kurozumi-orochi'].slice(0, 4),
        ...wanoArt['kurozumi-orochi'].slice(9, 10),
        ...moved(OROCHI_CROWN, 'rotate(-12 80 170)'),
        { d: 'M64 182 l4 4 M76 184 l4 4 M88 182 l4 4', role: 'ambient' },
        shadow(80, 190, 44),
      ],
    },
    // The shadow back behind the door, three necks up and the fourth a cut
    // stub: he had eight heads and lost one. He is back, setting the castle
    // alight, at 1025 (ch. 1008).
    {
      episode: 1025,
      chapter: 1008,
      value: [
        ...wanoArt['kurozumi-orochi'].slice(0, 8),
        {
          d: OROCHI_STUB,
          role: 'accent',
          transform: 'translate(118 140) scale(1.3)',
        },
        ...wanoArt['kurozumi-orochi'].slice(9, 10),
      ],
    },
    // The same door, and behind it what the Scabbards leave of him: the
    // serpent's body slumped on the floor, three of its four necks cut short
    // to a blunt end and the fourth hanging limp over the side. They cut off
    // all but one of his heads at 1026 (ch. 1009); the one left is not shown.
    {
      episode: 1026,
      chapter: 1009,
      value: [
        ...wanoArt['kurozumi-orochi'].slice(0, 4),
        ...OROCHI_SLUMPED,
        {
          d: 'M108 114 C118 98 136 100 138 116 C139 128 136 140 132 150 M114 118 C120 108 130 110 131 120 C132 130 128 142 124 150 M124 150 Q128 146 132 150',
          role: 'accent',
        },
        ...wanoArt['kurozumi-orochi'].slice(9, 10),
      ],
    },
    // The fourth neck raised again over the slumped body: one head is left,
    // and he looks out of a castle window at 1051 (ch. 1026).
    {
      episode: 1051,
      chapter: 1026,
      value: [
        ...wanoArt['kurozumi-orochi'].slice(0, 4),
        ...OROCHI_SLUMPED,
        {
          d: OROCHI_NECK,
          role: 'accent',
          transform: 'translate(118 128) scale(0.92 0.9)',
        },
        ...wanoArt['kurozumi-orochi'].slice(9, 10),
      ],
    },
    // The last neck cut short like the others, fire along the floor and
    // smoke rising behind the door: Kazenbo sets him alight and Denjiro
    // cuts off his last head at 1075 (ch. 1048).
    {
      episode: 1075,
      chapter: 1048,
      value: [
        ...wanoArt['kurozumi-orochi'].slice(0, 4),
        ...OROCHI_SLUMPED,
        {
          d: OROCHI_STUB,
          role: 'accent',
          transform: 'translate(112 116) rotate(24) scale(1.2)',
        },
        {
          d: 'M18 150 C12 138 22 132 18 120 C26 128 30 134 28 142 C32 132 36 124 34 112 C44 124 48 138 42 150 M118 150 C112 136 122 128 118 114 C128 124 132 132 130 142 C134 134 138 128 136 118 C146 128 148 140 142 150 M66 150 C62 140 70 134 68 124 C76 132 80 140 76 150',
        },
        {
          d: 'M30 104 C24 96 34 90 28 80 C24 72 32 66 28 56 M128 100 C122 92 132 86 126 76 C122 68 130 62 126 52',
          role: 'ambient',
          dashed: true,
        },
        ...wanoArt['kurozumi-orochi'].slice(9, 10),
      ],
    },
  ],
  // Out of the cell, with his sword back: Soto Muso laid in front in its
  // scabbard, with no guard, and behind it the straw kasa he wears, the wide
  // cone, its far side hatched and the frayed rim in his colour. Raizo throws
  // him the key and the sword at 948 (ch. 948).
  'kawamatsu': [
    {
      episode: 948,
      chapter: 948,
      value: [
        {
          d: 'M10 126 C30 108 58 84 78 70 C80 68 84 68 86 70 C106 84 134 108 154 126',
        },
        {
          d: 'M30 112 C58 104 106 104 134 112 M52 92 C70 87 94 87 112 92',
          role: 'soft',
        },
        {
          d: 'M98 91 l6 -4 M110 101 l6 -4 M122 111 l6 -4 M134 121 l6 -4 M104 104 l6 -4 M118 114 l6 -4 M130 124 l6 -4',
          role: 'ambient',
        },
        {
          d: 'M10 126 L8 133 L16 132 L16 138 L26 136 L28 142 L38 139 L42 145 L52 142 L58 148 L66 144 L74 149 L82 145 L90 149 L98 144 L106 147 L112 141 L120 143 L126 137 L134 138 L138 132 L146 132 L148 127 L154 126',
          role: 'accent',
        },
        ...wanoArt.kawamatsu.slice(5, 6),
        ...moved(SOTO_MUSO, 'translate(14 184) rotate(-10) scale(0.88)'),
        shadow(82, 192, 64),
      ],
    },
  ],
  // The fox he was all along, Onimaru, standing on the same bridge: he
  // turns back into it at 954 (ch. 953). The naginata and the swords are
  // gone with the monk.
  'gyukimaru': [
    {
      episode: 954,
      chapter: 953,
      value: [
        ...wanoArt.gyukimaru.slice(0, 4),
        ...moved(ONIMARU, 'translate(16 -16) scale(0.78)'),
        ...wanoArt.gyukimaru.slice(8, 9),
      ],
    },
  ],
  // His horse half, side on, with no man on it: the round barrel under the
  // checked cloth, the band at the front where his waist sits, the four legs
  // and hooves, the far ones light, the long dark tail hatched. His kanabo
  // lies in front, the ring at its end in his colour. The barrel he drank
  // from is gone. His body is first shown whole at 1058 (ch. 1032).
  'fuga': [
    {
      episode: 1058,
      chapter: 1032,
      value: [
        {
          d: 'M140 80 C154 84 158 104 154 126 C152 142 148 154 142 164 C138 148 142 126 138 104',
          role: 'ambient',
        },
        {
          d: 'M144 98 l7 3 M145 112 l7 2 M145 126 l7 1 M143 140 l6 0 M142 152 l5 -1',
          role: 'ambient',
        },
        {
          d: 'M34 88 C18 96 18 124 36 132 M50 134 C68 144 98 144 114 134 M104 68 C112 68 118 66 124 66 C138 66 146 80 144 96 C143 108 138 118 132 124',
        },
        {
          d: 'M112 92 C126 100 128 120 120 134 M36 132 C42 128 48 128 52 134',
          role: 'soft',
        },
        {
          d: 'M60 140 L61 152 L60 164 M106 140 L109 152 L108 164',
          role: 'soft',
        },
        {
          d: 'M38 130 L41 148 L40 162 M52 134 L50 148 L50 162 M38 162 L36 170 H54 L52 162 Z M120 134 L125 148 L120 162 M134 128 L138 142 L132 150 L130 162 M118 162 L116 170 H134 L132 162 Z',
        },
        {
          d: 'M30 82 C38 66 60 58 80 62 M34 92 C44 76 62 70 82 72 M30 82 L34 92 M80 62 L82 72',
        },
        {
          d: 'M44 82 L48 124 Q76 130 104 122 L106 68 Q92 62 80 64',
          role: 'soft',
        },
        {
          d: 'M62 76 L64 126 M78 72 L80 128 M92 66 L92 127 M46 96 L105 90 M47 110 L105 106',
          role: 'soft',
        },
        {
          d: 'M36 179 L140 184 M36 187 L140 192 M140 184 V192',
          role: 'ambient',
        },
        {
          d: 'M48 186 l4 -6 M60 187 l4 -6 M72 187 l4 -6 M84 188 l4 -6 M96 188 l4 -6 M108 189 l4 -6 M120 190 l4 -6',
          role: 'ambient',
        },
        { d: circle(24, 183, 13), role: 'accent' },
        { d: circle(24, 183, 4.5), role: 'accent' },
        shadow(86, 174, 58),
      ],
    },
  ],
  'ashura-doji': [
    // His open kimono with the flowers on it, folded, and his long katana
    // drawn and laid across it: the bandit Shutenmaru, who cuts Jack in
    // Okobore Town. Episode 912 says the bandit is he; the manga shows the
    // bandit in chapter 921 and names him Ashura only in 924 (p. 8).
    {
      episode: 912,
      chapter: 924,
      value: [...ASHURA_KIMONO, ...ASHURA_KATANA, shadow(84, 186, 62)],
    },
    // The same kimono fallen across the rubble, and his long katana standing
    // point down in it beside the smoke: he carries the false Oden through a
    // window before its vest goes off, at 1025 (ch. 1008).
    {
      episode: 1025,
      chapter: 1008,
      value: [
        {
          d: 'M6 172 L18 158 L30 162 L42 152 L56 158 L70 150 L88 156 L104 150 L120 156 L136 150 L148 160 L156 174',
        },
        { d: 'M24 182 L62 162 L66 168 L28 188 Z' },
        { d: 'M110 170 L150 182 L148 188 L108 176 Z' },
        {
          d: 'M30 164 l4 6 M58 158 l4 6 M90 160 l4 6 M126 158 l4 6',
          role: 'ambient',
        },
        ...moved(
          ASHURA_KIMONO,
          'rotate(-6 70 140) translate(10 46) scale(0.72)',
        ),
        ...moved(
          ASHURA_KATANA,
          'translate(118 40) rotate(126) scale(0.8) translate(-44 -164)',
        ),
        {
          d: 'M136 140 C130 128 142 120 136 108 C132 100 140 94 136 86',
          role: 'ambient',
          dashed: true,
        },
        { d: 'M6 192 H154', role: 'ambient', dashed: true },
      ],
    },
  ],
  'komurasaki': [
    // One geta still standing, the other knocked onto its side, and the
    // hairpins scattered: Kyoshiro cuts her down in front of the shogun at
    // 928 (ch. 933).
    {
      episode: 928,
      chapter: 933,
      value: [
        ...placed(KOMURASAKI_GETA, 'translate(46 112)'),
        ...placed(KOMURASAKI_GETA, 'translate(108 132) rotate(-80)'),
        { d: 'M33 122 l-4 6 M33 136 l-4 6', role: 'ambient' },
        shadow(84, 166, 64),
        ...moved(KOMURASAKI_HAIRPINS, 'translate(0 -6) rotate(6 70 184)'),
      ],
    },
    // Her geta and hairpins set back behind the Kozuki crest: alive, she
    // tells Zoro she is Kozuki Hiyori at 935 (ch. 938 p. 12-13).
    { episode: 935, chapter: 938, value: KOMURASAKI_IS_HIYORI },
  ],
  // She is the oiran Komurasaki: the geta and hairpins of the oiran set back
  // behind the Kozuki crest, told at 935 (ch. 938 p. 12-13).
  'kozuki-hiyori': [
    { episode: 935, chapter: 938, value: KOMURASAKI_IS_HIYORI },
  ],
  // The same brush and pool, the flame torn down to one small wisp in the
  // record's colour: the bomb Big Mom sets off in the Armory blows most of
  // Kazenbo away at 1067 (ch. 1040 p. 9).
  'kazenbo': [
    {
      episode: 1067,
      chapter: 1040,
      value: [
        ...KAZENBO_POOL,
        {
          d: 'M96 160 C88 150 92 140 98 132 C98 140 104 142 106 136 C112 144 110 154 104 160',
          role: 'accent',
        },
        ...KANJURO_BRUSH,
        shadow(80, 188, 64),
      ],
    },
  ],
  // The cross he is shot on in Rasetsu Town, its far side hatched, and at
  // its foot his polka-dot bandana untied and lying flat: he dies laughing
  // at 940 (ch. 942, below his record's chapter, so pinned at 943 with his
  // status).
  'shimotsuki-yasuie': [
    {
      episode: 940,
      chapter: 943,
      value: [
        {
          d: 'M74 18 H86 V48 M74 18 V48 M74 60 V128 M86 60 V128 M74 138 V172 M86 138 V172',
        },
        { d: 'M30 48 H130 V60 H30 Z' },
        { d: 'M48 128 H112 V138 H48 Z' },
        {
          d: 'M86 64 l-6 6 M86 78 l-6 6 M86 92 l-6 6 M86 106 l-6 6 M86 146 l-6 6 M86 160 l-6 6',
          role: 'ambient',
        },
        { d: 'M58 172 Q80 164 102 172' },
        {
          d: 'M14 180 C34 172 56 188 80 180 C100 174 122 186 146 178 L150 186 C126 194 102 182 80 188 C56 196 34 182 16 188 Z',
        },
        {
          d: 'M146 178 l8 -6 M150 186 l8 4 M14 180 l-8 -4 M16 188 l-8 6',
          role: 'soft',
        },
        {
          d: `${circle(30, 182, 2.5)} ${circle(50, 184, 2.5)} ${circle(70, 184, 2.5)} ${circle(92, 181, 2.5)} ${circle(114, 182, 2.5)} ${circle(134, 182, 2.5)}`,
          role: 'accent',
        },
      ],
    },
  ],
  // The same two candles on their headband, out, a wisp of smoke rising
  // from each wick, and the front of the band takes the accent the flames
  // had: Kaido says he had her killed at 974 (ch. 972).
  'kurozumi-higurashi': [
    {
      episode: 974,
      chapter: 972,
      value: [
        { d: HIGURASHI_BAND_FRONT, role: 'accent' },
        ...HIGURASHI_BAND,
        ...HIGURASHI_CANDLES,
        {
          d: 'M60 70 C54 62 64 56 58 46 C54 38 62 34 58 24 M100 70 C94 62 104 56 98 46 C94 38 102 34 98 24',
          role: 'ambient',
          dashed: true,
        },
        shadow(80, 172, 56),
      ],
    },
  ],
  'tsurujo': [
    // Her crane pin fallen among charred beams, smoke rising, and her pot
    // tipped on its side: Okobore Town is burned to the ground with its
    // people at 960 (ch. 959).
    {
      episode: 960,
      chapter: 959,
      value: [
        { d: 'M60 120 L150 64 L154 72 L64 128 Z' },
        { d: 'M84 58 L156 132 L150 136 L78 62 Z' },
        {
          d: 'M74 118 l4 6 M90 108 l4 6 M106 98 l4 6 M122 88 l4 6 M138 78 l4 6 M96 70 l5 -2 M110 84 l5 -2 M124 98 l5 -2 M138 112 l5 -2',
          role: 'ambient',
        },
        {
          d: 'M112 70 C106 62 116 56 110 46 C106 38 114 32 110 22 M140 64 C134 56 144 50 138 40',
          role: 'ambient',
          dashed: true,
        },
        ...moved(
          wanoArt.tsurujo.slice(0, 7),
          'translate(4 46) rotate(-14 72 104) scale(0.82)',
        ),
        ...moved(
          [...wanoArt.tsurujo.slice(7, 10), ...wanoArt.tsurujo.slice(11, 12)],
          'translate(-12 20) rotate(80 128 140)',
        ),
        shadow(84, 190, 66),
      ],
    },
    // The crane pin as she wears it, her pot upright again, and a roll of
    // bandage beside them, its end unwound: she is alive at the ruins of the
    // town, a bandage across her burned brow, at 1083 (ch. 1056). Her status
    // turns alive at 1080 (ch. 1053); the drawing waits for the burn.
    {
      episode: 1083,
      chapter: 1056,
      value: [
        ...wanoArt.tsurujo.slice(0, 10),
        ...wanoArt.tsurujo.slice(11, 13),
        { d: `${ellipse(26, 168, 8, 12)} M26 156 H52 M26 180 H52` },
        { d: circle(26, 168, 3), role: 'soft' },
        {
          d: 'M52 156 A8 12 0 0 1 52 180 C66 184 80 180 96 188 L94 194 C78 188 64 190 50 186',
          role: 'soft',
        },
      ],
    },
  ],
  'kozuki-sukiyaki': [
    // The scroll rolled shut and tied with its cord: Orochi tells Wano that
    // the shogun has died at 965 (ch. 965).
    {
      episode: 965,
      chapter: 965,
      value: [...SUKIYAKI_SCROLL_SHUT, shadow(80, 188, 58)],
    },
    // The same shut scroll, lower, and the red tengu mask of the swordsmith
    // Hitetsu laid behind it: Hitetsu says he is Kozuki Sukiyaki at 1080
    // (ch. 1053).
    {
      episode: 1080,
      chapter: 1053,
      value: [
        ...moved(
          SUKIYAKI_SCROLL_SHUT,
          'translate(0 36) scale(0.9) translate(8 0)',
        ),
        ...moved(HITETSU_MASK, 'translate(12 -8) scale(0.84)'),
        shadow(80, 192, 62),
      ],
    },
  ],
  // Onigashima torn off the sea and hanging over it: Kaido sends the whole
  // island aloft (ch. 997 p. 16, ep. 1011), its underside ripped and
  // dripping, a band of flame-cloud round its waist, rocks falling into the
  // spray. Zoro's missed slash then cuts the horn on the left short
  // (ch. 1002 p. 13, ep. 1017), still aloft. Then the island set down on
  // land beside the Flower Capital (ch. 1049 p. 17, ep. 1076), sunk in
  // cloud, the cut horn on the left and the one on the right melted to a
  // stub by Kaido's flame (ch. 1048), the edge of the capital's plateau on
  // the left.
  'onigashima': [
    {
      episode: 1011,
      chapter: 997,
      value: [
        ...moved(
          [
            ...ONIGASHIMA_HULL,
            ...wanoArt.onigashima.slice(2, 3),
            ...ONIGASHIMA_TORN,
          ],
          ONIGASHIMA_ALOFT,
        ),
        {
          d: 'M38 144 l7 -3 l4 5 l-3 7 l-7 -2 Z M110 148 l8 -2 l2 8 l-8 2 Z M76 142 l5 -1 l1 5 l-5 1 Z',
          role: 'soft',
        },
        { d: 'M43 132 V140 M115 136 V144', role: 'ambient' },
        ONIGASHIMA_SPRAY,
        ...SEA,
      ],
    },
    {
      episode: 1017,
      chapter: 1002,
      value: [
        ...moved(
          [
            ...ONIGASHIMA_HULL,
            {
              d: `${ONIGASHIMA_CUT_HORN} ${ONIGASHIMA_RIGHT_HORN}`,
              role: 'accent',
            },
            ...ONIGASHIMA_TORN,
          ],
          ONIGASHIMA_ALOFT,
        ),
        ONIGASHIMA_SPRAY,
        ...SEA,
      ],
    },
    {
      episode: 1076,
      chapter: 1049,
      value: [
        ...moved(
          [
            ...wanoArt.onigashima.slice(1, 2),
            {
              d: `${ONIGASHIMA_CUT_HORN} M108 62 C114 58 118 52 117 46 C114 43 110 45 110 49 C106 50 100 50 96 50 M115 50 V55`,
              role: 'accent',
            },
            ...wanoArt.onigashima.slice(3, 4),
          ],
          'translate(26 4) scale(0.82)',
        ),
        { d: 'M-4 116 H24 C30 116 32 120 32 126 L34 150' },
        {
          d: 'M-4 122 H22 M4 128 V150 M14 128 V150 M24 128 V150',
          role: 'ambient',
        },
        {
          d: 'M30 150 C20 146 22 132 34 134 C32 120 46 114 54 122 C56 110 64 102 72 106 M118 100 C128 92 142 98 140 110 C152 108 160 122 152 130 C162 136 160 150 150 150',
        },
        {
          d: 'M50 150 C46 140 56 132 64 136 C68 126 80 124 86 132 C92 124 106 126 108 136 C118 132 128 140 122 150',
          role: 'soft',
        },
        { d: 'M44 128 q6 -4 10 2 M134 120 q6 -2 8 4', role: 'soft' },
        { d: 'M-4 150 H164', role: 'ambient' },
        {
          d: 'M10 160 l8 -6 M40 164 l8 -6 M72 162 l8 -6 M104 164 l8 -6 M136 160 l8 -6',
          role: 'ambient',
        },
      ],
    },
  ],
  // The former Prisoner Mine overgrown: Ryokugyu blows the camp apart and
  // grows a giant tree over its rock (ch. 1053 p. 10, "FORMER EXCAVATION
  // CAMP, UDON", ep. 1080). The rock of the first drawing set lower, a notch
  // broken out of its top on the left with chunks flying off it, the tree's
  // trunk and limbs over it holding up three clumps of leaves, two thick
  // roots draped down its sides past the barred gate, and the forest round
  // its foot.
  'udon': [
    {
      episode: 1080,
      chapter: 1053,
      value: [
        ...moved(
          [
            {
              d: 'M-4 150 L10 96 L34 72 L40 66 L38 58 L46 60 L50 52 L58 54 L92 50 L120 62 L146 84 L164 110',
              role: 'ambient',
            },
            ...wanoArt.udon.slice(1, 8),
          ],
          'translate(16 30) scale(0.8)',
        ),
        { d: 'M-4 150 H51 M109 150 H164', role: 'ambient' },
        {
          d: 'M80 70 C84 60 80 50 70 44 C62 40 54 38 46 38 M104 70 C100 60 104 50 114 44 C122 40 128 38 136 38',
        },
        {
          d: 'M64 42 C76 46 84 46 90 40 C96 46 106 46 118 42 M90 40 V22',
          role: 'soft',
        },
        {
          d: 'M34 40 C24 38 24 26 34 24 C34 14 48 12 54 18 C60 12 72 16 70 26 C78 28 76 40 66 40 C60 44 42 44 34 40 M74 22 C68 18 70 8 80 10 C84 2 98 2 100 10 C108 8 112 16 106 22 M108 38 C100 36 102 24 112 24 C112 14 126 12 130 18 C136 14 148 18 146 28 C154 30 152 40 144 40 C138 44 116 44 108 38',
        },
        {
          d: 'M42 32 q4 -4 8 0 M84 12 q4 -4 8 0 M128 28 q4 -4 8 0',
          role: 'soft',
        },
        {
          d: 'M80 70 C62 70 50 78 42 92 C34 106 30 128 30 150 M88 74 C74 78 62 88 54 100 C46 114 40 132 36 150',
        },
        {
          d: 'M104 70 C122 70 134 78 140 92 C146 106 146 128 146 150 M96 74 C110 78 120 88 126 100 C132 114 138 132 140 150',
        },
        {
          d: 'M70 76 C64 84 58 92 54 104 M112 84 C114 92 114 100 112 106',
          role: 'soft',
        },
        {
          d: 'M-4 122 C-2 110 10 106 16 114 C22 108 30 116 26 126 M146 116 C148 106 160 104 164 110',
          role: 'soft',
        },
        {
          d: 'M14 56 l6 -4 l4 4 l-2 6 l-6 0 Z M30 50 l4 -2 l3 3 l-3 4 l-4 -1 Z M6 78 l5 -2 l2 5 l-5 2 Z',
        },
        { d: 'M44 70 L34 60 M48 66 L44 54 M40 76 L24 72', role: 'ambient' },
      ],
    },
  ],
  // Destroyed: the top of the mountain blown into a hollow where the ruins
  // stood, the hollow in the record's colour, rubble on the rim and smoke
  // rising. Kaido's fire breath wipes out what was left of Oden Castle at
  // 913 (ch. 922 p. 10-15). Shinobu's sinkhole, at 916, is not drawn.
  'kuri': [
    {
      episode: 913,
      chapter: 922,
      value: [
        ...KURI_FLANKS,
        { d: 'M36 104 C48 132 112 132 124 104', role: 'accent' },
        {
          d: 'M48 110 C60 124 100 124 112 110 M56 110 l4 6 M104 110 l-4 6',
          role: 'soft',
        },
        {
          d: 'M30 102 l4 -4 l4 3 Z M124 100 l5 -5 l3 5 Z M132 106 l3 -3 l3 3 Z',
          role: 'soft',
        },
        {
          d: 'M70 116 C64 100 76 92 70 76 C66 64 74 56 70 44 M90 116 C96 98 86 88 92 72 C96 60 88 50 92 38',
          role: 'ambient',
          dashed: true,
        },
      ],
    },
  ],
  // The same sword, laid in front of Denjiro's pots: Kyoshiro is Denjiro,
  // told at 976 (ch. 973 p. 12-17).
  'kyoshiro': [{ episode: 976, chapter: 973, value: KYOSHIRO_IS_DENJIRO }],
  // Kyoshiro's sword laid in front of his pots, the sunglasses gone: Denjiro
  // is Kyoshiro, told at 976 (ch. 973 p. 12-17).
  'denjiro': [{ episode: 976, chapter: 973, value: KYOSHIRO_IS_DENJIRO }],
  // The giant Straw Hat Jolly Roger banner hung under the castle once
  // Momonosuke rules, the Jolly Roger now the accent and the eaves plain;
  // the banner hides the top of the stem. Shown at 1148 (ch. 1115 p. 2).
  'flower-capital': [
    {
      episode: 1148,
      chapter: 1115,
      value: [
        ...FLOWER_CAPITAL_STEM_FOOT,
        ...FLOWER_CAPITAL_CASTLE,
        { d: FLOWER_CAPITAL_ROOFS, role: 'soft' },
        ...FLOWER_CAPITAL_TOWN,
        { d: 'M58 72 V118 C66 114 72 120 80 116 C88 112 94 118 102 114 V72' },
        {
          d: 'M64 76 C62 90 64 104 62 116 M96 76 C98 90 96 102 98 112',
          role: 'soft',
        },
        ...moved(MERRY_JOLLY_ROGER, 'translate(8 22)'),
      ],
    },
  ],
}
