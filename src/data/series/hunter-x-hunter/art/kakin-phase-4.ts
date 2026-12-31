import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

import {
  BESIDE_THE_BEAST,
  FALLEN,
  TURNED_BACK,
  TURNED_BODY,
  TURNED_COLLAR,
  TURNED_EAR,
  TURNED_SKULL,
} from './kakin-phase-2'

/**
 * The shoulders and sleeves of a top with no one in it, turned a little to
 * its left so the near side is the wider: the sleeves down to their cuffs
 * and back up the inside of the arms. Each record draws its own collar,
 * fastening and body below.
 */
const TURNED_SLEEVES =
  'M60 50 Q44 54 34 64 C24 80 22 108 22 148 H38 L42 102 M100 48 Q112 52 120 60 C128 76 132 104 132 144 H120 L118 102'

/**
 * The same top down to its hem, the hem curving round the body, the seam
 * on the far side and the far sleeve and side hatched where they turn away.
 */
const TURNED_TOP: Stroke[] = [
  { d: TURNED_SLEEVES },
  { d: 'M42 102 L40 166 Q80 176 118 166 L118 102' },
  { d: 'M108 104 L110 168', role: 'soft' },
  {
    d: 'M123 112 l6 -4 M125 126 l6 -4 M125 140 l6 -4 M110 150 l6 -4',
    role: 'ambient',
  },
  shadow(80, 184, 56),
]

/** The far side of a turned head (`TURNED_SKULL`), hatched where it turns away. */
const TURNED_FAR_SIDE: Stroke = {
  d: 'M104 66 l5 -4 M106 80 l5 -4 M106 94 l5 -4',
  role: 'ambient',
}

/**
 * The front door of Room 3101 in 3/4, seen from the corridor: the frame,
 * its inner edge, and the door swung open into the room.
 */
const ROOM_3101_DOOR: Stroke[] = [
  { d: 'M40 30 H112 V160 H40 Z' },
  { d: 'M48 38 H104 V160', role: 'soft' },
  { d: 'M48 38 L78 46 V166 L48 160 Z' },
]

/** Sarasa's heart-shaped purse, its strap and its seam: she always has it. */
const SARASA_PURSE: Stroke[] = [
  {
    d: 'M80 150 C56 132 40 116 40 98 C40 84 52 76 62 78 C70 80 76 86 80 92 C84 86 90 80 98 78 C108 76 120 84 120 98 C120 116 104 132 80 150 Z',
    role: 'accent',
  },
  {
    d: 'M80 140 C62 126 50 114 50 99 C50 90 58 86 64 88 C70 90 76 96 80 102 C84 96 90 90 96 88 C102 86 110 90 110 99 C110 114 98 126 80 140',
    role: 'soft',
  },
  { d: 'M48 86 C46 50 114 50 112 86' },
  { d: `M80 102 V114 ${circle(80, 117, 3)}`, role: 'soft' },
  { d: 'M104 110 l6 -4 M100 122 l6 -4', role: 'ambient' },
]

/**
 * Terebellum's tracksuit top in 3/4: the stand collar, the zip down the
 * front in tint with its pull, the cuffs and the waistband.
 */
const TRACKSUIT: Stroke[] = [
  ...TURNED_TOP,
  { d: 'M60 50 L60 36 Q80 28 100 34 L100 48 Q80 56 60 50 Z' },
  { d: 'M84 40 L86 172 M86 66 H90 V74 H86', role: 'accent' },
  { d: 'M22 140 H38 M120 136 H132 M40 158 Q80 168 118 158', role: 'soft' },
]

/**
 * The black of a suit or a dress across the back of `TURNED_BODY`, hatched
 * over both shoulders.
 */
const BLACK_BACK: Stroke = {
  d: 'M24 168 l10 -8 M30 178 l12 -9 M36 150 l10 -8 M108 136 l8 -6 M110 160 l8 -6',
  role: 'ambient',
}

/**
 * Fukataki's head from behind and a little to her left: the hair pulled
 * back into a bun at the back of her head, the bun held in a hairnet and
 * the pin through it in tint, over the collar of her maid's black dress,
 * hatched.
 */
const FUKATAKI: Stroke[] = [
  { d: TURNED_SKULL },
  {
    d: 'M56 62 C64 70 68 76 70 82 M78 47 C78 58 78 66 79 73 M104 64 C100 70 98 74 97 79',
    role: 'soft',
  },
  { d: circle(84, 88, 15) },
  {
    d: 'M84 73 L98.8 85.4 M75.9 75.4 L97.9 93.8 M71.1 80.4 L93.7 99.4 M69 87.8 L86.8 102.7 M69.2 85.4 L84 73 M70.1 93.8 L92.1 75.4 M74.3 99.4 L96.9 80.4 M81.2 102.7 L99 87.8',
    role: 'soft',
  },
  { d: `M64 78 L108 100 ${circle(60.6, 76.3, 3.5)}`, role: 'accent' },
  { d: TURNED_EAR },
  { d: TURNED_COLLAR },
  BLACK_BACK,
]

/**
 * Lynch's head from behind and a little to her left: the fair hair
 * gathered into a tube that spirals down the back of her head, in tint,
 * its turns wrapping round it, the locks from her forehead falling to her
 * shoulders, and the high collar of her sleeveless top round her neck.
 */
const LYNCH: Stroke[] = [
  { d: TURNED_SKULL },
  {
    d: 'M72 60 C72 50 94 50 94 60 V104 C94 114 72 114 72 104 Z',
    role: 'accent',
  },
  {
    d: 'M72 66 C78 74 88 72 94 64 M72 78 C78 86 88 84 94 76 M72 90 C78 98 88 96 94 88 M72 102 C78 110 88 108 94 100',
    role: 'soft',
  },
  { d: 'M50 98 C48 110 50 120 44 130 M108 98 C110 110 108 118 112 128' },
  { d: 'M58 110 Q78 120 99 112', role: 'soft' },
  { d: TURNED_COLLAR },
  TURNED_FAR_SIDE,
]

/**
 * Quorolle's long black trench coat in 3/4, hatched, open on the black
 * round-neck top under it, the coat's collar in tint.
 */
const QUOROLLE_COAT: Stroke[] = [
  { d: TURNED_SLEEVES },
  { d: 'M42 102 L38 176 Q80 186 120 176 L118 102' },
  {
    d: 'M60 50 L44 60 L62 88 L70 72 L76 76 M100 48 L114 56 L100 86 L94 70 L88 74',
    role: 'accent',
  },
  { d: 'M76 76 L81 180 M88 74 L88 182' },
  { d: 'M66 50 Q80 64 96 48 M76 76 Q82 80 88 74', role: 'soft' },
  {
    d: 'M48 116 l10 -8 M46 132 l14 -11 M46 150 l16 -12 M46 164 l18 -14 M96 120 l14 -11 M96 140 l18 -14 M98 160 l16 -12 M124 110 l6 -4 M126 124 l6 -4 M126 138 l6 -4',
    role: 'ambient',
  },
  shadow(80, 190, 56),
]

/**
 * Borksen's light hair from behind and a little to her left, falling past
 * her ears and curling up at the ends, in tint, over a soldier's collar.
 */
const BORKSEN: Stroke[] = [
  {
    d: 'M80 17 C47 13 30 42 34 76 C36 94 29 105 20 95 Q24 117 44 107 Q50 118 62 111 Q79 117 97 111 Q111 118 118 107 Q139 115 141 94 Q130 106 126 82 C132 38 114 15 80 17 Z',
    role: 'accent',
  },
  {
    d: 'M43 107 C55 94 30 40 72 23 M62 111 Q54 64 66 40 M97 111 C108 83 92 50 99 40 M118 107 C103 91 132 43 93 24 M58 111 V122 M100 112 V124',
  },
  {
    d: 'M77 26 C69 53 80 73 73 106 M85 32 C93 60 82 93 88 106 M52 101 Q50 71 53 59 M109 54 Q112 78 109 92',
    role: 'soft',
  },
  { d: 'M120 59 l4 -3 M120 70 l4 -3 M119 82 l4 -3', role: 'ambient' },
  { d: TURNED_COLLAR },
  ...TURNED_BODY,
]

/**
 * Sodom's unkempt hair from behind and a little to his left, its uneven
 * tufts in tint, the far side hatched.
 */
const SODOM_HAIR: Stroke[] = [
  {
    d: 'M52 104 Q44 102 42 94 Q46 92 48 90 Q36 84 38 76 Q44 76 48 74 Q38 62 44 56 Q50 60 54 60 Q50 46 58 42 Q62 48 66 50 Q68 36 78 34 Q78 42 82 46 Q90 36 100 40 Q96 46 96 52 Q108 48 114 56 Q106 60 106 64 Q118 70 116 80 Q110 80 108 82 Q116 92 110 98 Q108 98 106 102',
    role: 'accent',
  },
  {
    d: 'M60 66 l6 10 M76 58 l2 12 M94 60 l-4 10 M62 84 l4 8 M84 76 l-1 10 M98 80 l-4 8',
    role: 'soft',
  },
  TURNED_FAR_SIDE,
]

/**
 * The large book Yokotani carries, lying in 3/4, the bands on its spine in
 * tint, the page edges, and the shadow under it.
 */
const YOKOTANI_BOOK: Stroke[] = [
  { d: 'M22 96 L100 80 L140 104 L62 122 Z' },
  { d: 'M22 96 V124 L62 152 V122' },
  { d: 'M62 152 L140 134 V104' },
  { d: 'M30 106 L56 124 M30 114 L56 132', role: 'accent' },
  { d: 'M66 130 L136 114 M66 136 L136 120 M66 142 L136 126', role: 'soft' },
  { d: 'M44 98 L96 88 L118 102 L66 114 Z', role: 'soft' },
  { d: 'M34 128 l6 -4 M40 136 l6 -4 M48 142 l6 -4', role: 'ambient' },
  shadow(80, 170, 60),
]

/**
 * One of the puppets LSDF conjures, a plain figure with no face, both hands
 * out to seize the intruder.
 */
const LSDF_PUPPET: Stroke[] = [
  { d: circle(36, 34, 10) },
  { d: 'M26 48 Q36 44 46 48 L48 88 Q36 92 24 88 Z' },
  { d: 'M46 54 L60 48 M46 64 L62 62 M28 90 L22 120 M44 90 L50 120' },
  { d: 'M60 48 l3 -6 M60 48 l6 -3 M62 62 l5 -4 M62 62 l6 0', role: 'soft' },
]

/**
 * A head seen from the front over a black suit: the neck, the shoulders,
 * the shirt collar and tie, the lapels, and the far shoulder hatched.
 */
const FRONT_SUIT: Stroke[] = [
  { d: 'M70 108 V122 M90 108 V122' },
  {
    d: 'M18 186 C20 150 40 130 70 122 L80 140 L90 122 C120 130 140 150 142 186',
  },
  {
    d: 'M70 122 L80 132 L90 122 M77 132 H83 L82 138 H78 Z M78 138 L76 172 L80 178 L84 172 L82 138',
    role: 'soft',
  },
  { d: 'M70 122 L60 156 L80 172 M90 122 L100 156 L80 172', role: 'soft' },
  { d: 'M118 146 l8 -6 M124 160 l8 -6 M128 174 l7 -5', role: 'ambient' },
  shadow(80, 192, 58),
]

/** The floor a fallen guard or servant lies on, and the shadow on it. */
export const FLOOR: Stroke[] = [
  { d: 'M4 180 H156', role: 'ambient', dashed: true },
  shadow(80, 186, 50),
]

/** The can and the displaced blade, chapter 399. */
const SWEET_HOME: Stroke[] = [
  { d: `M56 30 V86 Q56 92 70 92 Q84 92 84 86 V30 ${ellipse(70, 30, 14, 4)}` },
  { d: 'M66 24 H74 M70 54 L76 40 L80 58 Z', role: 'soft' },
  { d: 'M96 70 L130 58 L134 66 L102 80 Z M100 66 L104 82' },
  { d: 'M110 70 l4 -8 M120 66 l4 -8', role: 'ambient' },
]

export const KAKIN_PHASE_4_DRAWINGS = {
  // Tajao's head from behind and a little to his left: the curtain
  // haircut parted in the middle, its dyed lengths in tint, and below them
  // the shorter hair of his nape in its natural dark colour, hatched: the
  // Cha-R vice boss, chapter 384.
  'tajao': [
    {
      d: 'M50 98 C42 64 58 44 80 44 C104 44 114 64 108 100 C96 94 88 94 80 97 C70 94 60 94 50 98 Z',
      role: 'accent',
    },
    {
      d: 'M82 44 C78 52 78 58 80 64 M66 50 C58 64 56 80 58 94 M80 64 C76 74 74 86 74 95 M96 52 C102 66 104 82 102 96',
      role: 'soft',
    },
    { d: 'M56 97 L58 108 Q80 116 99 110 L102 97' },
    {
      d: 'M62 106 l6 -8 M72 110 l6 -9 M82 110 l6 -9 M92 108 l6 -8',
      role: 'ambient',
    },
    ...TURNED_BODY,
  ],

  // Famule's short permed hair from behind and a little to his left, its
  // curly outline in tint, the far side of the curls hatched, over the
  // collar of his black suit: one of Queen Duazul's guards, first seen in
  // chapter 386 (named in 389).
  'famule': [
    {
      d: 'M50 100 Q45.3 92.4 48.6 84.2 Q45.4 77.1 50.2 70.9 Q48.6 64.1 54.5 60.2 Q54.8 53.8 61.1 52.4 Q63.5 46.5 69.7 47.6 Q74.2 42.9 80 46 Q85.6 42.9 90 47.6 Q96 46.6 97.9 52.4 Q104 54 103.8 60.2 Q109.4 64.3 107.4 70.9 Q112.1 77.1 108.8 84.2 Q112.4 92.3 108 100',
      role: 'accent',
    },
    {
      d: 'M58 66 q4 -4 8 0 M74 58 q4 -4 8 0 M62 82 q4 -4 8 0 M78 74 q4 -4 8 0 M66 96 q4 -4 8 0 M80 90 q4 -4 8 0',
      role: 'soft',
    },
    { d: 'M96 66 l7 -5 M98 80 l7 -5 M96 94 l8 -6', role: 'ambient' },
    { d: 'M50 100 Q78 108 108 100', role: 'soft' },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Fukataki's hair pulled back into a bun at the back of her head, the bun
  // held in a hairnet and the pin through it in tint, over the black dress
  // of her maid's uniform: Camilla's majordomo, chapter 389.
  'fukataki': [...FUKATAKI, ...TURNED_BODY],

  // Taler's head from behind and a little to their left: the straight fair
  // hair down to the neck, combed behind the ear, the line where it tucks
  // behind the ear in tint, over the collar of the uniform of Camilla's
  // private guards: sent to curse Marayam, chapter 389. The curse is never
  // cast on the page, so it is not drawn; the collar's shape is a convention.
  'taler': [
    { d: TURNED_SKULL },
    { d: 'M50 104 Q79 113 108 104' },
    {
      d: 'M66 50 C62 68 62 88 64 108 M80 47 C79 70 79 90 80 111 M95 51 C99 70 99 88 97 108',
      role: 'soft',
    },
    { d: TURNED_EAR },
    { d: 'M50 60 C62 66 62 92 52 104', role: 'accent' },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR },
    ...TURNED_BODY,
  ],

  // The infusion set Zakuro always carries, two bags of blood in tint
  // hanging from its hook, the lines joining into the drip chamber and
  // down to the needle; his own blood moves with Nen, a few drops on the
  // ground: a Xi-Yu member, chapter 390. How he carries the set is a frame
  // check.
  'zakuro-custard': [
    { d: 'M54 24 H106 M80 24 V14 M60 24 V32 M100 24 V32' },
    {
      d: 'M46 34 H74 V86 Q74 94 66 94 H54 Q46 94 46 86 Z M86 34 H114 V86 Q114 94 106 94 H94 Q86 94 86 86 Z',
      role: 'accent',
    },
    { d: 'M50 58 H70 M90 58 H110', role: 'soft' },
    { d: 'M60 94 V104 L80 112 L100 104 V94' },
    { d: 'M74 112 H86 V132 H74 Z' },
    { d: 'M80 132 C80 150 56 150 54 162 C52 172 66 176 74 170 L88 164' },
    { d: 'M76 120 H84 M116 168 h0.01 M126 160 h0.01 M132 172 h0.01' },
    {
      d: 'M48 40 l4 -4 M48 52 l4 -4 M88 40 l4 -4 M88 52 l4 -4',
      role: 'ambient',
    },
    shadow(80, 184, 54),
  ],

  // Lynch's spiralled tube of fair hair in 3/4, in tint, the locks falling
  // to her shoulders and the high collar of her sleeveless top, and beside
  // her head two open lines for Body and Soul, the voice her punches make
  // answer, which only she and her target hear: a Xi-Yu member, chapter
  // 390. The ability has no object, so the lines are a convention.
  'lynch-fullbokko': [
    ...LYNCH,
    {
      d: 'M32 62 C24 72 24 90 32 100 M20 54 C10 68 10 94 20 108',
      role: 'ambient',
    },
    ...TURNED_BODY,
  ],

  // Tevelares's head from behind and a little to his left: the hair
  // slicked back, its long ends falling past his ears in tint, over the
  // collar of his jacket: a Heil-Ly member, chapter 391. The Nen ability he
  // gains at level 51 in chapter 405 is never shown, so it is not drawn.
  'tevelares': [
    { d: 'M50 98 C44 68 58 46 80 46 C102 46 112 66 108 98' },
    {
      d: 'M54 66 C62 78 64 94 62 110 M68 52 C74 70 76 92 74 114 M86 48 C90 68 90 92 87 116 M102 58 C104 74 103 92 101 110',
      role: 'soft',
    },
    {
      d: 'M50 98 C50 112 46 122 40 130 M50 98 C56 110 58 122 56 132 M108 98 C108 112 112 122 118 128 M108 98 C102 110 100 122 102 132',
      role: 'accent',
    },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR },
    ...TURNED_BODY,
  ],

  // Quorolle's high-collared jacket in 3/4, the collar in tint with its
  // inner face showing, the front open down his chest with the inside of
  // its edges showing: a Heil-Ly member, chapter 391. The Nen ability he
  // gains at level 51 in chapter 405 is never shown, so it is not drawn.
  'quorolle': [
    ...TURNED_TOP,
    { d: 'M60 50 L56 28 Q80 20 102 26 L100 48', role: 'accent' },
    { d: 'M62 46 L60 32 Q80 26 98 30 L97 44', role: 'soft' },
    { d: 'M60 50 L84 118 M100 48 L88 118' },
    { d: 'M66 52 L84 102 M95 52 L88 100', role: 'soft' },
  ],

  // Padaille's right hand turned into a hammer, out of the plain sleeve of
  // his shirt, its open cuff seen end on, the head a block in 3/4,
  // its front face in tint and the far face hatched: his ability, shown as
  // he attacks Hinrigh in chapter 391. He dies in that chapter, the one his
  // record opens in, so his death has no stage (owner, #1324).
  'padaille': [
    { d: 'M4 118 L54 102 M12 150 L62 132' },
    { d: 'M54 102 A7 16 -18 0 1 62 132 A7 16 -18 0 1 54 102', role: 'soft' },
    { d: 'M46 105 A7 15 -18 0 0 54 135', role: 'soft' },
    { d: 'M60 112 L102 98 M64 124 L106 110' },
    { d: 'M98 74 L122 68 L134 120 L110 126 Z', role: 'accent' },
    { d: 'M98 74 L108 66 L132 60 L122 68 M132 60 L144 112 L134 120' },
    { d: 'M126 76 l6 -5 M129 90 l6 -5 M132 104 l6 -5', role: 'ambient' },
    { d: 'M16 144 l8 -6 M28 140 l8 -6 M40 136 l8 -6', role: 'ambient' },
    shadow(80, 172, 60),
  ],

  // Misha Hao's cropped leather jacket in 3/4, the zips down its sleeves in
  // tint, her belt below, and round it open lines for La Vie en rose, the
  // post-mortem Nen that keeps her working: the dead Xi-Yu undertaker,
  // riding on Padaille's back, chapter 392. She is already dead when her
  // record opens, so there is no death stage. Her thigh-high boots are left
  // out: they would need her legs, and the drawing is the jacket.
  'misha-hao': [
    { d: TURNED_SLEEVES },
    { d: 'M42 102 L42 112 Q80 120 118 110 L118 102' },
    {
      d: 'M60 50 L54 70 L66 74 L80 58 M100 48 L106 68 L94 72 L84 58',
      role: 'soft',
    },
    { d: 'M80 58 L84 114' },
    { d: 'M29 84 L27 144 M126 82 L128 140', role: 'accent' },
    {
      d: 'M42 114 Q80 122 118 112 V120 Q80 130 42 122 Z M74 119 V128 M88 117 V126',
    },
    { d: 'M108 70 l8 -6 M110 86 l8 -6 M106 100 l8 -6', role: 'ambient' },
    {
      d: 'M14 40 C8 60 8 80 12 96 M146 40 C152 60 152 80 148 96 M60 22 Q80 14 100 22',
      role: 'ambient',
    },
    shadow(80, 160, 50),
  ],

  // Maizan's head from behind and a little to his left under the black
  // round helmet of a Kakin corporal, hatched, its rim in tint, over the
  // collar of his army jacket: the corporal who sells the Mafia the hidden
  // room, chapter 393. He walks into Room 3101 and vanishes in that same
  // chapter, the one his record opens in, and his fate is not told, so it
  // has no stage.
  'maizan': [
    { d: 'M44 94 C42 60 60 40 80 40 C102 40 116 60 114 92' },
    { d: 'M40 94 Q78 106 118 92 L118 99 Q78 113 40 101 Z', role: 'accent' },
    {
      d: 'M56 62 l10 -8 M56 80 l18 -14 M70 86 l22 -17 M90 86 l18 -14 M102 70 l8 -6',
      role: 'ambient',
    },
    { d: 'M54 106 V112 M100 106 V112' },
    { d: 'M56 112 C66 124 92 126 102 114' },
    { d: TURNED_COLLAR },
    ...TURNED_BODY,
  ],

  // Daemon's head from behind and a little to his left: the long hair
  // slicked back, its swept-back line from the brow in tint, over the
  // collar of his long-sleeved black shirt, hatched: a Heil-Ly member,
  // chapter 393. The Nen ability he gains at level 51 in chapter 405 is
  // never shown, so it is not drawn.
  'daemon': [
    {
      d: 'M50 100 C44 66 58 46 80 46 C102 46 112 66 108 100 C108 112 106 120 104 128 Q80 134 56 128 C52 120 50 112 50 100',
    },
    { d: 'M48 70 C60 54 84 52 96 66 C104 78 104 100 100 126', role: 'accent' },
    {
      d: 'M58 64 C68 76 70 100 68 130 M76 56 C84 72 86 100 84 132',
      role: 'soft',
    },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR, role: 'soft' },
    {
      d: 'M24 150 l8 -6 M28 164 l10 -7 M34 176 l10 -7 M42 140 l8 -6',
      role: 'ambient',
    },
    ...TURNED_BODY,
  ],

  // Gelato's head from behind and a little to her left: her hair dark and
  // short on her right, hatched, and on her left a light lock in tint over
  // the rest, dark and longer: a Heil-Ly member, chapter 393.
  'gelato': [
    { d: 'M82 46 C102 46 112 66 108 100 H82' },
    { d: 'M88 62 l12 -8 M88 76 l16 -11 M88 90 l16 -11', role: 'ambient' },
    { d: 'M82 46 C60 46 44 68 50 104 C50 116 48 124 44 134 H64 L62 104' },
    {
      d: 'M82 46 C66 50 56 62 56 82 L74 88 C74 70 76 58 82 46 Z',
      role: 'accent',
    },
    { d: 'M82 46 V100', role: 'soft' },
    { d: 'M52 110 l6 -5 M50 122 l8 -6 M54 132 l8 -6', role: 'ambient' },
    ...TURNED_BODY,
  ],

  // A burger in 3/4, the top bun, the filling and the bottom bun, with a
  // bite out of it in tint: Perigord is eating in a burger joint on Tier 3
  // when he spots the Xi-Yu, and goes on eating after he kicks Lynch,
  // chapter 390 (named in 393). What is in the burger is not drawn.
  'perigord': [
    { d: 'M38 98 C36 62 104 58 116 76' },
    {
      d: 'M116 76 Q108 80 112 86 Q106 92 114 98 Q110 104 120 108',
      role: 'accent',
    },
    { d: 'M38 98 Q60 106 96 104' },
    { d: 'M36 104 Q60 114 96 110 L118 108 M36 104 V112 Q70 124 120 116 V108' },
    { d: 'M38 118 Q80 132 120 120 L118 130 Q80 146 42 130 Z' },
    { d: 'M58 76 Q64 70 72 70', role: 'soft' },
    { d: 'M100 122 l8 -5 M96 134 l8 -5', role: 'ambient' },
    shadow(80, 160, 58),
  ],

  // Bille's head from behind and a little to his left: the bushy hair on
  // top, its outline in tint, the shaved sides below it hatched where they
  // turn away, the ear showing, over the collar of his jacket: a Heil-Ly
  // member, chapter 393. The ability he gains at level 21 in chapter 394 is
  // never shown, so it is not drawn.
  'bille': [
    { d: 'M50 104 C46 88 48 78 53 70 M108 104 C110 90 110 80 107 70' },
    {
      d: 'M54 72 Q44 62 50 52 Q46 40 58 36 Q60 24 72 24 Q80 16 90 22 Q102 20 106 32 Q116 38 112 50 Q118 60 108 68 Q102 78 92 74 Q82 80 72 76 Q60 82 54 72 Z',
      role: 'accent',
    },
    {
      d: 'M58 52 q3 -5 8 -4 M70 36 q4 -4 9 -2 M94 30 q5 0 7 5 M104 52 q-1 6 -6 8',
      role: 'soft',
    },
    {
      d: 'M100 80 l6 -5 M102 92 l6 -5 M102 104 l5 -4 M52 92 l4 -3 M53 102 l4 -3',
      role: 'ambient',
    },
    { d: TURNED_EAR },
    { d: TURNED_COLLAR },
    ...TURNED_BODY,
  ],

  // The front door of Room 3101 in 3/4, ajar on the dark beyond it,
  // hatched, the handle in tint: the trap Voconte connects to the
  // Heil-Ly's hideout, chapters 393 and 394. No number on the door.
  'voconte': [
    ...ROOM_3101_DOOR,
    { d: circle(72, 104, 3), role: 'accent' },
    {
      d: 'M84 50 l14 -10 M84 70 l18 -13 M84 90 l18 -13 M84 110 l18 -13 M84 130 l18 -13 M84 150 l18 -13',
      role: 'ambient',
    },
    { d: 'M8 160 H152', role: 'ambient', dashed: true },
    shadow(80, 172, 50),
  ],

  // The cup of water for Water Divination in 3/4, taller than it is wide,
  // the water line round it and the leaf floating on it in tint, the far
  // wall hatched: Matvere hands Bille the cup, chapter 394.
  'matvere': [
    { d: ellipse(80, 50, 28, 7) },
    { d: 'M52 50 L58 150 Q80 160 102 150 L108 50' },
    { d: ellipse(80, 70, 26, 6), role: 'soft' },
    {
      d: 'M66 70 C70 62 86 62 94 68 C88 76 72 78 66 70 Z M66 70 L94 68',
      role: 'accent',
    },
    {
      d: 'M98 84 l5 -3 M99 100 l5 -3 M99 116 l5 -3 M100 132 l4 -3',
      role: 'ambient',
    },
    shadow(80, 168, 38),
  ],

  // The same open door of Room 3101 (`ROOM_3101_DOOR`), and Hinrigh's knife
  // lying on the floor just inside it, its grip in tint: Tassi walks in to
  // fetch it and vanishes, chapter 394. He is killed in that chapter, the
  // one his record opens in, so his death has no stage (owner, #1324).
  'tassi': [
    ...ROOM_3101_DOOR,
    { d: circle(72, 104, 3), role: 'soft' },
    {
      d: 'M84 50 l14 -10 M84 70 l18 -13 M84 90 l18 -13 M84 110 l18 -13',
      role: 'ambient',
    },
    { d: 'M80 156 L98 148 L100 152 L82 158 Z' },
    { d: 'M98 146 L110 141 L112 146 L100 152 Z', role: 'accent' },
    { d: 'M8 160 H152', role: 'ambient', dashed: true },
    shadow(80, 172, 50),
  ],

  // Terebellum's tracksuit top in 3/4, its zip in tint: a Heil-Ly member,
  // chapter 394. His ability is first shown in chapter 399, so it is not
  // drawn. The collar and the zip are conventions: the wiki says only a
  // full-body tracksuit.
  'terebellum': TRACKSUIT,

  // Chiffon Toto's head from behind and a little to her left: the fair
  // hair falling just below her face, and the blunt edge of her bangs
  // showing at the side in tint: a Heil-Ly seamstress, chapter 394.
  'chiffon-toto': [
    { d: 'M50 108 C42 70 58 46 80 46 C102 46 114 68 108 108 Q79 116 50 108' },
    { d: 'M50 58 C42 60 38 68 38 80 H52', role: 'accent' },
    {
      d: 'M64 52 C58 70 58 90 60 110 M80 47 V113 M96 52 C102 70 102 90 99 110',
      role: 'soft',
    },
    TURNED_FAR_SIDE,
    ...TURNED_BODY,
  ],

  // Montblanc Toto's head from behind and a little to her left: the fair
  // hair divided and tied into two pigtails that hang down to her neck, the
  // dark fabric ties hatched, their edges in tint: a Heil-Ly member,
  // chapter 394.
  'montblanc-toto': [
    { d: TURNED_SKULL },
    { d: 'M82 47 V100', role: 'soft' },
    {
      d: 'M60 56 C62 68 60 78 56 86 M100 56 C100 68 102 78 104 86',
      role: 'soft',
    },
    {
      d: 'M50 92 C42 100 40 110 44 122 L50 126 L56 120 C54 112 56 102 60 96 M106 90 C114 98 116 108 112 120 L106 124 L102 118 C104 110 104 100 102 94',
    },
    {
      d: 'M48 82 L60 86 L58 96 L46 92 Z M102 84 L110 80 L112 90 L104 94 Z',
      role: 'accent',
    },
    { d: 'M50 90 l6 -6 M104 92 l6 -6', role: 'ambient' },
    TURNED_FAR_SIDE,
    ...TURNED_BODY,
  ],

  // Sodom's unkempt hair from behind and a little to his left, its uneven
  // tufts in tint and the far side hatched, over the collar of his jacket:
  // the Heil-Ly back-alley doctor who volunteers to capture a guard, chapter
  // 394. The ability he gains at level 31 is only described, never shown,
  // so it is not drawn.
  'sodom': [...SODOM_HAIR, { d: TURNED_COLLAR }, ...TURNED_BODY],

  // Borksen's light hair from behind and a little to her left, falling past
  // her ears and curling up at the ends, in tint, over the collar of a Kakin
  // soldier's jacket: a private first class in the royal quarters security
  // detail, chapter 394. The collar is a convention: the wiki says only the
  // standard attire of a Kakin soldier.
  'borksen': BORKSEN,

  // Otocin's light hair from behind and a little to his left, the parting
  // on his left in tint and the hair combed over from it, over the collar
  // of a Kakin soldier's jacket: one of the soldiers searching for the
  // Heil-Ly, chapter 394. The collar is a convention.
  'otocin': [
    { d: TURNED_SKULL },
    { d: 'M60 50 C54 60 52 70 52 80', role: 'accent' },
    {
      d: 'M62 54 C80 56 96 66 102 82 M55 70 C70 76 84 90 88 108',
      role: 'soft',
    },
    { d: 'M50 104 Q79 113 108 104' },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR },
    ...TURNED_BODY,
  ],

  // Gipper's buzz cut from behind and a little to his left, the stubble
  // dotted, and the receding hairline at his temple in tint, over the
  // collar of a Kakin soldier's jacket: the corporal leading the search for
  // the Heil-Ly, chapter 394. The collar is a convention.
  'gipper': [
    { d: TURNED_SKULL },
    { d: 'M47 72 C54 68 58 62 58 56 C58 51 61 48 66 47', role: 'accent' },
    {
      d: dots([
        [70, 56],
        [84, 54],
        [96, 60],
        [64, 68],
        [78, 66],
        [92, 70],
        [62, 82],
        [74, 80],
        [88, 84],
        [100, 82],
        [68, 96],
        [82, 96],
        [96, 96],
      ]),
      role: 'soft',
    },
    { d: TURNED_EAR },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR },
    ...TURNED_BODY,
  ],

  // Momolly's dark hair from behind and a little to her left, hatched,
  // falling past her face, and the edge of her bangs showing at the side in
  // tint, over the collar of a Kakin soldier's jacket: one of the soldiers
  // searching for the Heil-Ly, chapter 394. The collar is a convention.
  'momolly': [
    { d: 'M48 114 C40 76 56 46 80 46 C104 46 116 76 110 114 Q79 122 48 114' },
    { d: 'M52 56 C44 58 40 66 40 76 L54 78', role: 'accent' },
    {
      d: 'M58 74 l14 -10 M56 92 l24 -18 M58 108 l34 -26 M74 112 l30 -23 M92 112 l14 -11',
      role: 'ambient',
    },
    { d: TURNED_COLLAR },
    ...TURNED_BODY,
  ],

  // Father Lisores's priest's hat seen from a little below, so the round
  // crown stands over the broad brim and the underside of the brim shows
  // round the opening, the band in tint and the far side of the crown
  // hatched: he welcomes Chrollo to the church in Meteor City, chapter 395.
  // The hat's shape and its band are a frame check: the wiki says only a
  // hat reminiscent of a Catholic priest's attire.
  'lisores': [
    { d: ellipse(80, 116, 62, 14) },
    { d: ellipse(80, 120, 34, 7), role: 'soft' },
    { d: 'M48 104 C44 64 60 50 80 50 C100 50 116 64 112 104' },
    { d: 'M48 94 Q80 82 112 94 L112 104 Q80 92 48 104 Z', role: 'accent' },
    { d: 'M98 60 l6 -4 M104 72 l6 -4 M106 84 l6 -4', role: 'ambient' },
    { d: 'M30 122 l8 -4 M122 122 l8 -4', role: 'ambient' },
    shadow(80, 156, 54),
  ],

  // Sarasa's heart-shaped purse in tint, its strap and its clasp: she is
  // always seen with it, chapter 395.
  'sarasa': [...SARASA_PURSE, shadow(80, 166, 40)],

  // The book Sheila keeps reading, The Swashbuckling Adventures of Dino
  // Hunter, open in 3/4, its cover in tint, and her dark headband with its
  // hearts before it: chapter 395. No title.
  'sheila': [
    { d: 'M22 98 L80 112 L138 94 L132 140 L80 156 L28 142 Z', role: 'accent' },
    { d: 'M30 92 L80 104 L130 88 M80 104 V150' },
    {
      d: 'M36 100 L74 110 M36 110 L74 120 M36 120 L74 130 M86 110 L124 98 M86 120 L124 108 M86 130 L124 118',
      role: 'soft',
    },
    { d: 'M26 166 C50 152 110 152 134 166 L130 172 C108 160 52 160 30 172 Z' },
    {
      d: 'M58 160 C56 156 62 154 63 158 C64 154 70 156 68 160 L63 165 Z M92 160 C90 156 96 154 97 158 C98 154 104 156 102 160 L97 165 Z',
      role: 'soft',
    },
    { d: 'M104 126 l6 -4 M112 128 l6 -4', role: 'ambient' },
  ],

  // Renko's broad-brimmed hat with the two horn-like ears standing out of
  // it, in tint, the black crown hatched: the embalmer who restores
  // Sarasa's body, chapter 397.
  'renko': [
    { d: ellipse(80, 122, 66, 16) },
    { d: 'M48 118 C46 80 114 80 112 118' },
    { d: 'M54 92 L42 54 L66 84 M106 92 L118 54 L94 84', role: 'accent' },
    {
      d: 'M60 104 l10 -8 M66 114 l16 -12 M80 116 l16 -12 M94 112 l10 -8',
      role: 'ambient',
    },
    { d: ellipse(80, 122, 52, 10), role: 'soft' },
    shadow(80, 158, 58),
  ],

  // The large book Yokotani carries, lying in 3/4, the bands on its spine
  // in tint: the Heil-Ly lawyer, chapter 394 (the book is seen in 399). No
  // title. His ability is a stage of its own, from chapter 399.
  'yokotani': YOKOTANI_BOOK,

  // A hand making a finger gun, the thumb raised and the index pointing,
  // the other fingers curled under, out of the black sleeve of his suit,
  // hatched, seen end on at the cuff, the shirt cuff in tint and the
  // underside of the hand hatched: Madwig plays a hitman with amnesia who
  // remembers only how to handle a gun, and holds up a finger gun, chapter
  // 400. Which hand is a frame check.
  'madwig': [
    { d: 'M6 114 L50 100 M14 148 L60 132' },
    { d: 'M50 100 A8 16.5 -18 0 1 60 132', role: 'soft' },
    { d: 'M18 142 l6 -26 M28 139 l6 -26 M38 136 l6 -26', role: 'ambient' },
    { d: 'M50 100 L60 97 L70 128 L60 132', role: 'accent' },
    {
      d: 'M60 97 L84 92 L84 66 Q84 58 90 58 Q96 58 96 66 L97 90 L136 87 Q144 87 144 94 Q144 100 136 100 L100 103 C106 106 108 112 102 116 C106 120 104 126 98 127 L72 128',
    },
    {
      d: 'M66 102 Q84 98 100 103 M84 80 Q90 84 96 80 M118 88 V100',
      role: 'soft',
    },
    { d: 'M74 106 l6 -4 M80 114 l8 -6 M88 120 l8 -6', role: 'ambient' },
    shadow(80, 168, 58),
  ],

  // Himoncé's light hair from behind and a little to his left, falling past
  // his ears, in tint, the edge of his fringe showing at the side, over the
  // collar of his black suit, hatched: one of Tyson's guards, chapter 400.
  // The tie is on the front, out of sight.
  'himonce': [
    { d: 'M52 108 C42 70 58 46 80 46 C102 46 116 70 108 108', role: 'accent' },
    { d: 'M54 56 L46 60 L49 64 L42 68 L48 72', role: 'soft' },
    {
      d: 'M66 52 C60 70 58 88 60 108 M82 47 C80 70 80 90 82 112 M98 54 C102 70 102 90 100 110',
      role: 'soft',
    },
    { d: 'M52 108 Q80 118 108 108' },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR },
    BLACK_BACK,
    ...TURNED_BODY,
  ],

  // Anzel's hair from behind and a little to his left, light on one side,
  // in tint, and dark on the other, hatched, its long lock falling past the
  // far side where it covers the right side of his face, over the collar of
  // his black suit, hatched: one of Tyson's guards, chapter 400. Which side
  // is light is a frame check.
  'anzel': [
    { d: 'M80 46 C60 46 46 68 52 106 L80 110 Z', role: 'accent' },
    {
      d: 'M80 46 C102 46 114 70 108 104 C114 112 116 122 112 132 L104 120 L102 106 L80 110',
    },
    {
      d: 'M86 58 l14 -9 M84 74 l20 -13 M84 90 l22 -14 M86 104 l18 -12 M106 116 l6 -4',
      role: 'ambient',
    },
    { d: 'M64 52 C58 70 58 90 62 106', role: 'soft' },
    { d: TURNED_COLLAR },
    BLACK_BACK,
    ...TURNED_BODY,
  ],

  // Hyuga's rectangular-framed glasses in 3/4, the frames in tint with the
  // top edge of each showing, the near arm reaching back to its bend and
  // the far one behind, a glint on each lens: one of Tyson's guards, who
  // plays a legendary tutor, chapter 400.
  'hyuga': [
    {
      d: 'M22 92 L68 96 L66 122 L24 118 Z M84 96 L120 94 L118 116 L84 120 Z',
      role: 'accent',
    },
    { d: 'M22 88 L68 92 L68 96 M84 92 L120 90 L120 94' },
    { d: 'M68 102 Q76 94 84 102' },
    { d: 'M22 90 L104 62 L110 68 M120 92 L144 80 L148 86' },
    { d: 'M32 112 l12 -10 M38 116 l6 -5 M92 112 l10 -9', role: 'soft' },
    shadow(80, 148, 56),
  ],

  // The small button Kaiser hands Steiner, to press if the First Prince's
  // men or the army come: the domed button in tint on its rim, in a round
  // housing seen in 3/4, the far side hatched, chapter 400. The housing's
  // shape is a frame check: the wiki says only a small button.
  'kaiser': [
    { d: ellipse(80, 104, 32, 10) },
    { d: 'M48 104 V124 C48 138 112 138 112 124 V104' },
    { d: ellipse(80, 100, 20, 6), role: 'soft' },
    { d: 'M62 100 C62 80 98 80 98 100', role: 'accent' },
    { d: 'M70 88 Q76 84 82 85', role: 'soft' },
    { d: 'M100 116 l6 -4 M102 126 l6 -4', role: 'ambient' },
    shadow(80, 150, 40),
  ],

  // The church in Meteor City in 3/4, its gabled front with the arched doors
  // in tint and the side wall turning away, and before it the small graves
  // outside that Chrollo mentions to the priest, chapter 395. The wiki only
  // calls it a large church: the gable, the round window and the graves'
  // stones are drawn by convention and are a frame check. No faith's symbol is
  // drawn.
  'all-faiths-church': [
    {
      d: 'M44 34 L112 24 L150 72 L150 144 M66 150 L150 144 M69.4 77.9 L150 72',
    },
    {
      d: 'M80 124 V102 C80 94 90 92 90 100 V122 Z M102 122 V100 C102 92 112 90 112 98 V120 Z M124 120 V98 C124 90 134 88 134 96 V118 Z',
      role: 'soft',
    },
    {
      d: 'M58 42 l10 12 M72 40 l14 18 M88 38 l16 20 M104 36 l16 20 M94 88 V148 M116 86 V146 M138 84 V144',
      role: 'ambient',
    },
    { d: 'M10 150 V78 M70 78 V150 M4 84 L40 26 L76 84' },
    {
      d: 'M31 72 C31 67 35 63 40 63 C45 63 49 67 49 72 C49 77 45 81 40 81 C35 81 31 77 31 72 Z',
    },
    {
      d: 'M40 63 V81 M31 72 H49 M34 65.5 L46 78.5 M46 65.5 L34 78.5',
      role: 'soft',
    },
    { d: 'M26 150 V120 C26 98 54 98 54 120 V150 M40 104 V150', role: 'accent' },
    { d: 'M20 156 H60 M20 150 V156 M60 150 V156', role: 'soft' },
    { d: 'M88 184 V169 C88 158 103 158 103 169 V184' },
    { d: 'M118 178 V163 C118 152 132 152 132 163 V178' },
    { d: 'M140 190 V175 C140 164 155 164 155 175 V190' },
    {
      d: 'M82 184 H108 M112 178 H138 M134 190 H160 M20 178 l3 -6 l3 6 M44 186 l3 -6 l3 6',
      role: 'ambient',
    },
    { d: 'M-2 150 H18 M64 150 H162', role: 'ambient' },
    shadow(40, 160, 30),
  ],

  // Two of Uga Forest's huge trees, their roots spreading over the ground and
  // the wood dark behind them, and between them the pile of videotapes from
  // the dump near the forest, one tape in tint: Sarasa sets off for it,
  // chapter 396. Where the dump lies is a convention.
  'uga-forest': [
    {
      d: 'M66 126 V8 M74 126 V6 M90 122 V10 M97 122 V8 M52 118 V14 M112 124 V12',
      role: 'ambient',
    },
    { d: 'M52.7 126 L119.8 126', role: 'ambient' },
    {
      d: 'M2 168 C14 156 18 130 16 96 C16 60 12 28 8 -2 M50 -2 C44 30 44 62 48 96 C50 126 58 146 78 156 C62 158 54 162 46 170 C38 160 26 158 18 172',
    },
    {
      d: 'M20 10 C24 40 24 62 22 88 M32 4 C30 34 34 58 32 80 M38 60 C36 84 40 108 38 130 M24 104 C26 122 24 138 18 154 M30 100 C32 122 32 138 34 152 M44 120 C46 134 52 146 60 154',
      role: 'soft',
    },
    {
      d: 'M112 150 C120 136 122 112 120 84 C120 52 116 26 112 -2 M156 -2 C152 26 150 56 152 88 C154 118 158 138 168 152 M112 150 C120 148 124 152 126 160 C134 150 142 150 150 156',
    },
    {
      d: 'M126 8 C130 40 128 62 128 86 M138 0 C134 30 138 54 136 80 M130 100 C132 118 128 134 124 146 M142 94 C140 116 144 132 146 146',
      role: 'soft',
    },
    {
      d: 'M151 20 l-7 6 M149 40 l-7 6 M149 60 l-7 6 M150 80 l-7 6 M151 100 l-7 6 M154 120 l-8 6',
      role: 'ambient',
    },
    {
      d: 'M50 186 C57.8 166.4 73.3 154.5 90.9 154 M105.6 156.4 C117.8 160.8 128.1 171.2 134 186',
    },
    {
      d: 'M74 158 L104 150 L110 168 L80 177 Z M80 162 L101 156 L104 164 L83 170 Z',
      role: 'accent',
    },
    { d: 'M98 176 L122 172 L128 184 M98 176 L100 186' },
    { d: 'M60 178 L74 172 L80 184 M112 164 L120 166', role: 'soft' },
    {
      d: 'M4 184 l3 -7 l3 7 M18 188 l3 -7 l3 7 M146 178 l3 -7 l3 7 M36 186 H150',
      role: 'ambient',
    },
  ],
  // #1144: the deferred names of chapters 384–400, each filed at its naming
  // scene.

  // Salkov's short fair hair from behind and a little to his left, cut
  // square above the nape, its edge in tint, over the collar of his black
  // suit: Tserriednich's bodyguard, who checks Theta's story with luminol,
  // named in chapter 386.
  'salkov': [
    { d: TURNED_SKULL },
    {
      d: 'M51 88 C48 62 60 48 80 48 C100 48 110 62 108 90 L100 92 L92 90 L84 92 L76 90 L68 92 L60 90 Z',
      role: 'accent',
    },
    {
      d: 'M62 56 l2 7 M72 52 l1 7 M84 51 l0 7 M95 54 l-1 7 M58 70 l2 6 M70 64 l1 7 M82 63 l0 7 M94 66 l-1 7',
      role: 'soft',
    },
    { d: 'M56 98 L56 104 M104 100 L102 108', role: 'soft' },
    { d: TURNED_EAR },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR },
    BLACK_BACK,
    ...TURNED_BODY,
  ],

  // Bharate's head from behind and a little to his left: the short fair
  // hair on the crown in tint, and the three parallel lines of hair he
  // wears on the side of his head, over the collar of his black suit: one
  // of Luzurus' guards, named in Kanjidol's report, chapter 389.
  'bharate': [
    { d: TURNED_SKULL },
    {
      d: 'M60 60 C64 50 72 46 80 46 C90 46 98 50 102 58 C96 64 86 66 80 66 C72 66 64 64 60 60 Z',
      role: 'accent',
    },
    { d: 'M66 54 l3 6 M76 50 l1 7 M88 50 l-1 7 M96 54 l-3 6', role: 'soft' },
    {
      d: 'M50 72 C60 74 70 76 80 76 M48 82 C58 84 70 86 82 86 M48 92 C58 94 70 96 82 96',
      role: 'soft',
    },
    { d: TURNED_EAR },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Rice from the front, his medium-length dark hair combed and parted on
  // the right, hatched, and his soul patch and goatee in tint, over his
  // black suit and tie: one of Queen Duazul's soldiers, who answers the
  // door to Shikaku, named in chapter 389. No face.
  'rice': [
    {
      d: 'M54 66 C54 46 66 38 80 38 C94 38 106 46 106 66 C108 86 102 104 80 108 C58 104 52 86 54 66 Z',
    },
    {
      d: 'M54 70 C50 48 64 34 82 34 C98 34 110 46 106 70 C100 60 94 52 90 44 C84 54 70 62 54 70 Z',
    },
    {
      d: 'M64 54 l6 -6 M58 62 l6 -6 M96 52 l5 4 M100 60 l4 4',
      role: 'ambient',
    },
    { d: 'M90 44 C92 40 92 36 90 34', role: 'soft' },
    {
      d: 'M77 92 H83 V97 H77 Z M72 98 C72 106 76 110 80 110 C84 110 88 106 88 98',
      role: 'accent',
    },
    ...FRONT_SUIT,
  ],

  // Javietti's fair hair from behind and a little to his left, combed
  // neatly across, its outline in tint, over the collar of his black suit:
  // one of Queen Duazul's soldiers, named in Kanjidol's report, chapter
  // 389.
  'javietti': [
    { d: TURNED_SKULL },
    { d: 'M50 100 C44 68 58 44 82 44 C104 44 114 66 108 100', role: 'accent' },
    {
      d: 'M58 64 C66 56 78 54 90 56 M54 76 C64 68 80 66 96 70 M52 88 C62 82 80 80 100 84 M54 98 C64 94 82 92 104 96',
      role: 'soft',
    },
    { d: TURNED_EAR },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR },
    BLACK_BACK,
    ...TURNED_BODY,
  ],

  // Odessa from the front, his short trimmed fair hair in tint above a
  // refined jaw, over his black suit and tie: one of Queen Duazul's
  // soldiers, whom Basho names to Kanjidol, chapter 389. No face.
  'odessa': [
    {
      d: 'M56 62 C56 44 66 36 80 36 C94 36 104 44 104 62 C104 84 96 104 80 110 C64 104 56 84 56 62 Z',
    },
    {
      d: 'M56 64 C54 44 66 34 80 34 C94 34 106 44 104 64 C102 56 98 50 94 46 L88 50 L82 44 L76 50 L70 44 L64 50 C60 54 58 58 56 64 Z',
      role: 'accent',
    },
    { d: 'M64 96 C70 104 76 108 80 110 C84 108 90 104 96 96', role: 'soft' },
    { d: 'M54 76 C50 76 50 86 55 88 M106 76 C110 76 110 86 105 88' },
    ...FRONT_SUIT,
  ],

  // Gadeau from the front, his round head, his long ears and his
  // mutton-chop beard in tint, over his black suit and tie: one of Queen
  // Duazul's soldiers, whom Basho names to Kanjidol, chapter 389. No face.
  'gadeau': [
    { d: circle(80, 74, 30) },
    {
      d: 'M50 70 C40 60 34 76 38 96 C40 106 46 110 52 104 M110 70 C120 60 126 76 122 96 C120 106 114 110 108 104',
    },
    {
      d: 'M52 76 C52 92 58 104 70 102 L72 92 C62 92 58 86 58 76 Z M108 76 C108 92 102 104 90 102 L88 92 C98 92 102 86 102 76 Z',
      role: 'accent',
    },
    { d: 'M64 50 C72 46 88 46 96 50', role: 'soft' },
    ...FRONT_SUIT,
  ],

  // Macne's medium-length fair hair from behind, standing out straight from
  // his head, its points in tint, over the collar of his black suit: one of
  // Luzurus' guards, whom Basho names to Kanjidol, chapter 389.
  'macne': [
    { d: TURNED_SKULL },
    {
      d: 'M50 92 L34 88 L48 80 L32 70 L50 68 L40 54 L58 58 L54 40 L68 50 L70 30 L80 46 L88 30 L92 48 L104 36 L104 54 L120 48 L110 64 L126 66 L110 76 L122 86 L108 92',
      role: 'accent',
    },
    {
      d: 'M60 72 L48 70 M68 62 L60 52 M80 58 L80 46 M92 62 L98 50 M100 72 L112 66',
      role: 'soft',
    },
    TURNED_FAR_SIDE,
    { d: TURNED_COLLAR },
    BLACK_BACK,
    ...TURNED_BODY,
  ],

  // Scairt from the front, his oblong head and his ears standing out from
  // it in tint, over his black suit and tie: the Hunter guarding Luzurus,
  // whom Basho names to Kanjidol, chapter 389. No face.
  'scairt': [
    {
      d: 'M62 52 C62 30 70 22 80 22 C90 22 98 30 98 52 C100 80 96 100 80 108 C64 100 60 80 62 52 Z',
    },
    {
      d: 'M62 60 C50 50 40 58 46 72 C50 80 58 82 63 78 M98 60 C110 50 120 58 114 72 C110 80 102 82 97 78',
      role: 'accent',
    },
    {
      d: 'M52 62 C50 66 52 72 56 74 M108 62 C110 66 108 72 104 74',
      role: 'soft',
    },
    { d: 'M64 40 C70 30 90 30 96 40', role: 'soft' },
    { d: 'M68 86 C70 92 74 94 76 94 M92 86 C90 92 86 94 84 94', role: 'soft' },
    ...FRONT_SUIT,
  ],

  // Umanma's long wavy dark hair from behind, hatched, down to her
  // shoulders, where its tips curl up in tint: the guard who stands by to
  // exorcise Camilla, named in chapter 389.
  'umanma': [
    { d: TURNED_SKULL },
    {
      d: 'M48 98 C42 66 56 44 80 44 C104 44 116 66 110 98 C114 110 116 120 112 128 M48 98 C44 110 42 120 46 128',
    },
    {
      d: 'M46 128 C40 134 42 142 50 140 C54 138 52 132 48 134 M112 128 C118 134 116 142 108 140 C104 138 106 132 110 134 M62 126 C58 134 62 140 68 136 M96 126 C100 134 96 140 90 136',
      role: 'accent',
    },
    {
      d: 'M60 56 C54 74 58 92 54 110 C52 118 58 122 62 126 M80 46 C76 66 82 84 78 104 C76 114 80 120 80 126 M98 54 C104 72 100 92 104 110 C106 118 100 122 96 126',
      role: 'soft',
    },
    {
      d: 'M66 64 l6 -5 M64 80 l8 -6 M84 70 l8 -6 M86 88 l8 -6 M66 98 l8 -6 M88 104 l8 -6',
      role: 'ambient',
    },
    { d: 'M54 126 Q80 136 104 126', role: 'soft' },
    ...TURNED_BODY,
  ],

  // Nukuocon's fair hair from behind and a little to the left, slicked
  // straight back, its outline in tint, over the collar of the uniform of
  // Camilla's private guards: sent to look for exorcists, named in chapter
  // 389. The collar's shape is a convention.
  'nukuocon': [
    { d: TURNED_SKULL },
    {
      d: 'M50 100 C44 70 58 46 80 46 C102 46 112 66 108 100 Q80 92 50 100 Z',
      role: 'accent',
    },
    {
      d: 'M64 50 C60 66 60 82 62 96 M76 47 C74 64 74 80 76 94 M90 48 C92 64 92 80 90 94 M102 56 C104 70 104 84 102 96',
      role: 'soft',
    },
    { d: TURNED_EAR },
    TURNED_FAR_SIDE,
    { d: 'M56 112 Q78 120 102 114' },
    { d: TURNED_COLLAR },
    ...TURNED_BODY,
  ],

  // Cavic from the front, the short fair hair and the longer locks of the
  // cowlick on the high forehead in tint, over the uniform of Camilla's
  // private guards: sent with Nukuocon to look for exorcists, named in
  // chapter 389. No face; the uniform's shape is a convention.
  'cavic': [
    {
      d: 'M54 60 C54 42 66 32 80 32 C94 32 106 42 106 60 C108 84 100 104 80 108 C60 104 52 84 54 60 Z',
    },
    {
      d: 'M54 56 C54 38 66 28 80 28 C94 28 106 38 106 56 C98 50 90 46 80 46 C70 46 62 50 54 56 Z',
      role: 'soft',
    },
    {
      d: 'M78 46 C72 54 68 62 62 66 M81 46 C80 56 78 64 74 72 M84 46 C90 54 94 60 98 64',
      role: 'accent',
    },
    {
      d: 'M60 88 C64 96 70 102 76 104 M100 88 C96 96 90 102 84 104',
      role: 'soft',
    },
    { d: 'M70 106 V122 M90 106 V122' },
    {
      d: 'M18 186 C20 150 40 130 70 122 C76 130 84 130 90 122 C120 130 140 150 142 186',
    },
    {
      d: 'M70 122 C66 134 64 150 66 186 M90 122 C94 134 96 150 94 186',
      role: 'soft',
    },
    { d: 'M118 146 l8 -6 M124 160 l8 -6 M128 174 l7 -5', role: 'ambient' },
    shadow(80, 192, 58),
  ],

  // Connelly from the front, his rectangular head under sleek dark hair,
  // hatched, over his light shirt and the patterned tie in tint: the Xi-Yu
  // lieutenant who brings Hinrigh's money, named in chapter 393. No face.
  'connelly': [
    {
      d: 'M58 44 H102 Q106 44 106 50 V96 Q106 108 94 110 H66 Q54 108 54 96 V50 Q54 44 58 44 Z',
    },
    {
      d: 'M54 66 C52 46 62 36 80 36 C98 36 108 46 106 66 C102 56 96 50 88 48 C78 46 62 52 54 66 Z',
    },
    {
      d: 'M60 56 l8 -8 M70 50 l8 -8 M84 46 l8 -7 M96 50 l6 -6',
      role: 'ambient',
    },
    { d: 'M70 110 V122 M90 110 V122' },
    {
      d: 'M18 186 C20 150 40 130 70 122 L80 134 L90 122 C120 130 140 150 142 186',
    },
    { d: 'M70 122 L66 130 L80 134 L94 130 L90 122', role: 'soft' },
    {
      d: 'M77 134 H83 L82 140 H78 Z M78 140 L75 176 L80 182 L85 176 L82 140',
      role: 'accent',
    },
    { d: 'M78 148 l4 -3 M77 158 l6 -4 M77 168 l6 -4', role: 'soft' },
    { d: 'M118 146 l8 -6 M124 160 l8 -6 M128 174 l7 -5', role: 'ambient' },
    shadow(80, 192, 58),
  ],
} satisfies Drawings

/** The Kakin records of phase 4 whose drawing changes in chapters 371–420 (#1156, #1158). */
export const kakinPhase4Redrawn: Redrawings = {
  'lynch-fullbokko': [
    // The same head and shoulders (`LYNCH`), fallen to the floor, without
    // Body and Soul's lines: Bonolenov, whom her punch unmasked as a fake
    // Hisoka, recalls killing her, chapter 405.
    {
      episode: 148,
      chapter: 405,
      source: 'chapter',
      value: [...moved([...LYNCH, ...TURNED_BACK], FALLEN), ...FLOOR],
    },
  ],
  'quorolle': [
    // A costume: his long black trench coat in 3/4 (`QUOROLLE_COAT`),
    // hatched, open on the black round-neck top under it, the coat's collar
    // in tint. He wears it on the twelfth day, level 51 with Tevelares and
    // Daemon, chapter 405. No later scene in the wiki's Plot shows him
    // (chapters 408 and 410 list him only in an image, a frame check), so
    // the coat has no exit yet.
    { episode: 148, chapter: 405, source: 'chapter', value: QUOROLLE_COAT },
  ],
  'borksen': [
    // The cards of Morena's game over the same hair made small, the one she
    // keeps face up, its border in tint: she cheats, the game forces her
    // last answer, and she joins the Heil-Ly before going back to her own
    // side, chapter 410. Nothing is written on the cards.
    {
      episode: 148,
      chapter: 410,
      source: 'chapter',
      value: [
        ...moved(softened(BORKSEN), 'translate(39 98) scale(0.51)'),
        { d: 'M14 64 L48 56 L56 96 L22 104 Z' },
        { d: 'M20 68 L44 62 L50 92 L26 98 Z', role: 'accent' },
        {
          d: 'M62 52 L96 44 L104 84 L70 92 Z M110 40 L144 32 L152 72 L118 80 Z',
        },
        {
          d: 'M70 58 l18 -14 M72 72 l26 -20 M76 86 l26 -20 M118 46 l18 -14 M120 60 l26 -20 M124 74 l26 -20',
          role: 'ambient',
        },
      ],
    },
  ],
  'fukataki': [
    // The same head and shoulders from behind, fallen to the floor:
    // Benjamin shoots Camilla's two servants when she fires at him,
    // chapter 416.
    {
      episode: 148,
      chapter: 416,
      source: 'chapter',
      value: [...moved([...FUKATAKI, ...TURNED_BACK], FALLEN), ...FLOOR],
    },
  ],
  'sarasa': [
    // Her purse in her open casket, seen from above, among the flowers the
    // others put in: she is abducted and killed, and at the church Chrollo
    // adds her heart-shaped pouch, chapter 397. No body is drawn.
    {
      episode: 148,
      chapter: 397,
      source: 'chapter',
      value: [
        { d: 'M56 14 H104 L124 52 L110 186 H50 L36 52 Z' },
        { d: 'M60 22 H100 L116 54 L104 178 H56 L44 54 Z', role: 'soft' },
        ...moved(
          SARASA_PURSE,
          'translate(80 104) scale(0.5) translate(-80 -110)',
        ),
        {
          d: `${circle(60, 50, 6)} ${circle(100, 50, 6)} ${circle(64, 150, 6)} ${circle(96, 150, 6)} ${circle(80, 166, 5)}`,
        },
        {
          d: `${circle(60, 50, 2)} ${circle(100, 50, 2)} ${circle(64, 150, 2)} ${circle(96, 150, 2)} ${circle(80, 166, 2)}`,
          role: 'soft',
        },
        { d: 'M112 80 l6 -4 M110 110 l6 -4 M108 140 l6 -4', role: 'ambient' },
      ],
    },
  ],
  'sodom': [
    // A costume: the same hair over the broad collar of the plain white coat
    // he wears on the twelfth day, when he sets off with Dogman, chapter
    // 405. The collar's shape is a convention. After 405 he is only
    // pictured (chapters 408 and 410, a frame check), so the coat has no
    // exit yet.
    {
      episode: 148,
      chapter: 405,
      source: 'chapter',
      value: [
        ...SODOM_HAIR,
        { d: 'M56 106 Q80 118 102 108 L108 124 Q80 140 48 122 Z' },
        { d: 'M48 122 L38 132 M108 124 L120 132', role: 'soft' },
        ...TURNED_BODY,
      ],
    },
  ],
  'yokotani': [
    // The same book made small at the foot, and above it two of the puppets
    // LSDF conjures, plain figures with no face, leaning in to seize the
    // intruder, with open lines round them for the aura that swells as they
    // appear: Yokotani introduces himself, and his puppets restrain
    // Nobunaga and expel him, chapter 399. The puppets' shape is a frame
    // check, and the numbers on their heads are not drawn.
    {
      episode: 148,
      chapter: 399,
      source: 'chapter',
      value: [
        ...moved(YOKOTANI_BOOK, BESIDE_THE_BEAST),
        ...moved(LSDF_PUPPET, 'rotate(5 36 120)'),
        ...moved(LSDF_PUPPET, 'matrix(-1 0 0 1 160 0) rotate(5 36 120)'),
        {
          d: 'M16 20 C8 40 8 70 16 90 M144 20 C152 40 152 70 144 90 M60 14 Q80 6 100 14',
          role: 'ambient',
        },
      ],
    },
  ],
  'terebellum': [
    // A drink can with the tip of a thrown knife inside it, and the knife's
    // crushed handle with no blade, over the same tracksuit made small: he
    // moves the damage his right hand takes into what his left hand holds,
    // chapter 399.
    {
      episode: 148,
      chapter: 399,
      source: 'chapter',
      value: [...moved(TRACKSUIT, BESIDE_THE_BEAST), ...SWEET_HOME],
    },
  ],
}
