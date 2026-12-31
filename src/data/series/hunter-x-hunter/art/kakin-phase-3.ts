import {
  type Drawings,
  moved,
  type Redrawings,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, shadow } from '~/lib/svg/primitives'

import {
  FALLEN,
  TURNED_BACK,
  TURNED_BODY,
  TURNED_COLLAR,
  TURNED_EAR,
  TURNED_SKULL,
} from './kakin-phase-2'
import { FLOOR } from './kakin-phase-4'

/**
 * Luini's combed-back fair hair from behind and to his left, the crescent
 * scar on his left cheek in tint, and his neck and shoulders.
 */
const LUINI: Stroke[] = [
  { d: 'M50 100 C44 70 58 46 80 46 C102 46 112 66 108 104' },
  { d: 'M48 96 C46 110 54 120 64 124' },
  { d: 'M52 80 C50 60 62 48 80 48 C98 48 108 60 108 82', role: 'soft' },
  {
    d: 'M62 54 C58 64 58 72 60 82 M74 50 C72 62 72 72 74 84 M88 50 C90 62 90 72 88 84 M100 56 C102 64 104 72 104 82',
    role: 'soft',
  },
  { d: 'M50 98 C53 108 59 114 66 116 C60 112 55 106 52 98', role: 'accent' },
  { d: 'M64 124 L62 132 M100 108 L102 128' },
  { d: 'M16 180 C18 148 36 134 62 132 M138 180 C138 150 124 134 102 128' },
  { d: 'M118 148 l8 -6 M124 162 l8 -6 M128 176 l7 -5', role: 'ambient' },
]

/**
 * Theta from the front, her light neck-length hair held by a hairband in
 * tint, the adhesive bandage on her left cheek, and the earpiece in her
 * left ear, over her black suit and tie.
 */
const THETA: Stroke[] = [
  {
    d: 'M53 62 C44 32 56 13 79 16 Q119 7 107 62 L104 87 L97 99 L80 108 L62 99 L55 82 Z',
  },
  {
    d: 'M53 40 Q34 56 38 86 L29 110 L44 106 L43 117 L62 111 L54 89 M109 37 Q129 58 123 89 L131 113 L119 107 L120 118 L98 111 L104 96',
    role: 'soft',
  },
  { d: 'M41 63 C38 10 119 1 120 61', role: 'accent' },
  {
    d: 'M43 72 Q47 23 80 31 Q113 24 117 69 M54 63 L70 41 L66 58 L80 40 L90 60 L95 43 L106 66 M48 66 L44 97 M114 52 L118 90',
    role: 'soft',
  },
  {
    d: 'M88 84 L98 80 L100 86 L90 90 Z M92 84 h0.01 M96 84 h0.01',
    role: 'soft',
  },
  {
    d: 'M108.5 86 A2.5 2.5 0 1 0 113.5 86 A2.5 2.5 0 1 0 108.5 86',
    role: 'soft',
  },
  {
    d: 'M70 104 V122 M90 104 V122 M57 126 L42 148 L57 152 L62 174 M103 126 L119 148 L104 152 L98 174',
  },
  {
    d: 'M18 186 C20 150 40 130 70 122 L80 140 L90 122 C120 130 140 150 142 186',
  },
  {
    d: 'M70 122 L80 132 L90 122 M77 132 H83 L82 138 H78 Z M78 138 L76 170 L80 176 L84 170 L82 138',
    role: 'soft',
  },
  { d: 'M118 146 l8 -6 M124 160 l8 -6 M128 174 l7 -5', role: 'ambient' },
  shadow(80, 192, 58),
]

/** The stand-up collar of a Kakin army zipper jacket, round the same neck. */
const ARMY_COLLAR =
  'M56 114 C66 126 92 128 102 116 M56 122 C66 134 92 136 102 124'

/**
 * A grand piano in 3/4 with its keyboard end to the left: the curved side
 * of the black case toward the viewer, hatched, its far straight side, the
 * three legs and the pedals between them.
 */
const PIANO: Stroke[] = [
  {
    d: 'M32 104 H92 C108 104 116 98 124 90 C134 80 150 82 150 98 V110 C150 96 136 94 126 102 C118 110 108 116 92 116 H32 Z',
  },
  { d: 'M32 104 L44 92 L130 80', role: 'soft' },
  { d: 'M38 116 V156 M96 116 V152 M144 106 V148' },
  { d: 'M64 116 V144 M58 144 H70', role: 'soft' },
  {
    d: 'M44 114 l6 -8 M60 114 l6 -8 M76 114 l6 -8 M100 114 l6 -7 M116 108 l6 -7',
    role: 'ambient',
  },
  shadow(84, 166, 66),
]

/** The keyboard in 3/4 at the piano's left end, under its fallboard. */
const PIANO_KEYBED = 'M8 114 L32 106 V116 L8 124 Z'

/**
 * A Stinger Ball: the insect-sized orb in tint with its four wings and the
 * needle under it. Yushohi's drawing and the ability's drawing keep it.
 */
const STINGER_BALL: Stroke[] = [
  { d: 'M122 58 A6 6 0 1 0 134 58 A6 6 0 1 0 122 58', role: 'accent' },
  {
    d: 'M124 53 C116 42 108 46 118 54 M132 53 C140 42 148 46 138 54 M124 63 C116 72 110 68 119 62 M132 63 C140 72 146 68 137 62 M128 64 L128 76',
    role: 'soft',
  },
]

export const KAKIN_PHASE_3_DRAWINGS = {
  // A telephone on its base, the receiver in tint resting on the cradle and
  // its coiled cord down the side: Vergei is first heard over the phone,
  // calling Kurapika from Marayam's hidden room, chapters 373 and 374. The
  // wiki does not describe the phone, so its shape is a frame check.
  'vergei': [
    { d: 'M34 150 L48 112 H112 L126 150 Z' },
    { d: 'M34 150 V158 H126 V150', role: 'soft' },
    { d: 'M58 112 V102 M102 112 V102' },
    {
      d: 'M36 100 C36 86 50 82 58 90 H102 C110 82 124 86 124 100 L114 106 C110 98 102 98 98 102 H62 C58 98 50 98 46 106 Z',
      role: 'accent',
    },
    {
      d: dots([
        [66, 126],
        [80, 126],
        [94, 126],
        [66, 138],
        [80, 138],
        [94, 138],
      ]),
      role: 'soft',
    },
    {
      d: 'M40 106 q-10 4 -4 8 q8 2 -2 6 q-10 4 -4 8 q8 2 -2 6 q-10 4 -4 8',
      role: 'soft',
    },
    { d: 'M112 122 l6 -4 M116 134 l6 -4 M120 146 l5 -3', role: 'ambient' },
    shadow(80, 168, 54),
  ],

  // Ken'i Wang's striped single-breasted suit in 3/4 over a white shirt, the
  // stripes following the turn, and the dark tie with polka dots, the dots
  // in tint: his outfit when he first appears, chapter 378. From 379, where
  // he is named, he wears a dark suit and a matching tie. His rectangular
  // glasses are not drawn: there is no head to wear them, and rectangular
  // glasses are already Hyuga's object. No face.
  'ken-i-wang': [
    { d: 'M24 70 L62 50 L90 106 L104 50 L128 60 L134 170 H22 Z' },
    {
      d: 'M62 50 L52 68 L64 76 L56 90 L90 132 M104 50 L110 64 L102 72 L108 84 L90 132',
      role: 'soft',
    },
    { d: 'M62 50 L70 40 L84 56 L96 40 L104 50' },
    { d: 'M80 58 H90 L89 66 H81 Z M81 66 L78 106 L86 114 L92 106 L89 66' },
    {
      d: `${circle(85, 76, 2)} ${circle(82, 88, 2)} ${circle(88, 96, 2)} ${circle(84, 106, 2)}`,
      role: 'accent',
    },
    {
      d: 'M38 74 C36 106 36 140 36 166 M54 96 C52 124 52 148 52 168 M108 92 C110 118 112 144 114 168 M120 64 C122 98 124 136 126 168',
      role: 'soft',
    },
    { d: 'M90 146 h0.01 M90 160 h0.01', role: 'soft' },
    { d: 'M126 88 l6 -4 M128 110 l6 -4 M130 132 l5 -3', role: 'ambient' },
    shadow(78, 182, 56),
  ],

  // Cashew's hair from behind and a little to her left: fair on top, in
  // tint, dark on the sides and at the back, hatched, and the long fringe
  // falling down her left side toward the viewer, as she poses as the only
  // witness, chapter 379.
  'cashew': [
    { d: TURNED_SKULL },
    { d: 'M56 70 C60 50 100 48 106 68 C94 78 66 78 56 70 Z', role: 'accent' },
    { d: 'M56 70 C44 82 40 102 44 120 L52 110 C50 96 52 84 58 76' },
    {
      d: 'M60 88 l8 -6 M58 100 l12 -9 M68 104 l14 -10 M84 104 l14 -10 M94 92 l10 -7 M102 82 l6 -4',
      role: 'ambient',
    },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // A grand piano in 3/4, the lid propped open over it, and the keyboard in
  // tint at its end: Keeney plays the piano solo at the banquet just before
  // he takes the twins to the lifeboat, chapter 383. Its shape is a frame
  // check.
  'keeney': [
    ...PIANO,
    { d: 'M44 92 L60 36 C90 30 120 34 136 46 L130 80' },
    { d: 'M112 100 L118 42', role: 'soft' },
    { d: PIANO_KEYBED, role: 'accent' },
    { d: 'M14 112 V122 M20 110 V120 M26 108 V118', role: 'soft' },
    { d: 'M8 114 V106 L32 98 V106', role: 'soft' },
  ],

  // #1143: the deferred names of chapters 371–383, each filed at its naming
  // scene.

  // Babimyna's fair curly hair from behind and a little to his left, the
  // curls in tint and the sides faded short, the earpiece in his left ear
  // with its coiled cord, over the stand-up collar of his Kakin army zipper
  // jacket: one of Benjamin's soldiers, sent to Woble's quarters, named in
  // chapter 371. The collar's shape is a convention.
  'babimyna': [
    { d: TURNED_SKULL },
    {
      d: 'M50 80 Q44.5 73.2 51.8 68.7 Q48.8 60.5 57 58.8 Q56.9 50.1 65 51.4 Q67.7 43.4 74.8 47.5 Q80 41 85.2 47.5 Q92.3 43.4 95 51.4 Q103.1 50.1 103 58.8 Q111.2 60.5 108.2 68.7 Q115.5 73.2 110 80',
      role: 'accent',
    },
    {
      d: 'M66 62 a4 4 0 1 1 3 6 M82 56 a4 4 0 1 1 3 6 M96 64 a4 4 0 1 1 3 6 M72 76 a4 4 0 1 1 3 6 M90 76 a4 4 0 1 1 3 6',
      role: 'soft',
    },
    {
      d: 'M52 90 h0.01 M53 97 h0.01 M56 93 h0.01 M106 90 h0.01 M105 97 h0.01 M102 93 h0.01',
      role: 'ambient',
    },
    { d: TURNED_EAR },
    {
      d: 'M42.5 86 A2.5 2.5 0 1 0 47.5 86 A2.5 2.5 0 1 0 42.5 86 M45 88.5 q-4 4 0 8 q4 4 0 8 q-4 4 0 8',
      role: 'soft',
    },
    { d: ARMY_COLLAR },
    ...TURNED_BODY,
  ],

  // Tuffdy's bed in 3/4, his short fair hair in tint on the pillow and the
  // blanket twisted into a rope beside him: Hanzo breaks his neck with it in
  // his bed, chapter 372, the chapter that names him. He is dead when his
  // record opens, so there is no death stage. The bed's shape is a frame
  // check.
  'tuffdy': [
    { d: 'M14 120 L100 100 L150 116 L64 140 Z' },
    { d: 'M14 120 V136 L64 158 V140 M64 158 L150 134 V116' },
    {
      d: 'M22 122 C18 112 34 104 46 108 C58 112 56 122 46 124 C38 126 26 128 22 122 Z',
      role: 'soft',
    },
    { d: 'M38 112 C36 100 46 92 56 96 C64 100 64 110 58 116', role: 'soft' },
    {
      d: 'M40 108 C40 98 48 92 56 96 C62 98 64 106 60 112 C54 106 46 104 40 108 Z',
      role: 'accent',
    },
    {
      d: 'M56 118 C70 112 76 124 88 116 C100 108 104 122 116 114 C126 108 132 118 140 114',
      role: 'soft',
    },
    {
      d: 'M58 124 C70 118 78 130 90 122 C102 114 106 128 118 120',
      role: 'soft',
    },
    { d: 'M20 136 l6 4 M34 142 l6 4 M48 148 l6 4', role: 'ambient' },
    { d: 'M20 138 V170 M60 156 V184 M144 136 V164' },
    shadow(80, 186, 66),
  ],

  // Nagmum from the front, his plump round head under short spiky fair
  // hair, the spikes in tint, over his black suit and tie: one of Momoze's
  // guards, named in chapter 372. No face.
  'nagmum': [
    {
      d: 'M46 76 C44 54 60 40 80 40 C100 40 116 54 114 76 C116 96 104 112 80 112 C56 112 44 96 46 76 Z',
    },
    {
      d: 'M48 66 L46 56 L54 56 L54 46 L62 48 L66 38 L72 44 L78 34 L84 42 L92 36 L94 46 L102 44 L102 54 L110 54 L112 64',
      role: 'accent',
    },
    {
      d: 'M50 90 C52 100 60 106 68 108 M110 90 C108 100 100 106 92 108',
      role: 'soft',
    },
    { d: 'M70 110 V122 M90 110 V122' },
    {
      d: 'M18 186 C20 150 40 130 70 122 L80 140 L90 122 C120 130 140 150 142 186',
    },
    {
      d: 'M70 122 L80 130 L90 122 M76 130 H84 L82 138 H78 Z M78 138 L74 176 L80 184 L86 176 L82 138',
      role: 'soft',
    },
    { d: 'M70 122 L58 160 L80 176 M90 122 L102 160 L80 176', role: 'soft' },
    { d: 'M118 146 l8 -6 M124 160 l8 -6 M128 174 l7 -5', role: 'ambient' },
    shadow(80, 192, 58),
  ],

  // Giuliano's straight middle-length hair from behind, combed, its outline
  // in tint, over the collar of his black suit: one of the Hunters guarding
  // Tyson, named in chapter 372. The eye-wogs on his shoulder are not drawn:
  // the wiki does not describe them.
  'giuliano': [
    { d: TURNED_SKULL },
    {
      d: 'M48 110 C40 76 54 46 80 46 C106 46 120 76 112 110 L104 112 L96 110 L88 112 L80 110 L72 112 L64 110 L56 112 Z',
      role: 'accent',
    },
    {
      d: 'M66 52 C60 70 60 92 62 110 M80 48 V110 M94 52 C100 70 100 92 98 110',
      role: 'soft',
    },
    { d: 'M106 70 l5 -4 M108 84 l5 -4 M108 98 l5 -4', role: 'ambient' },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Orau's Kakin army zipper jacket from the collar down in 3/4, the zip in
  // tint, the pockets, and the coiled cord of the earpiece he wears in his
  // left ear: one of Benjamin's soldiers, posted with Tyson, named in
  // chapter 372. The wiki describes nothing else of his; no head is drawn.
  'orau': [
    {
      d: 'M58 46 C40 52 28 62 24 80 C20 104 20 130 20 156 M102 46 C120 52 132 62 136 80 C140 104 140 130 140 156',
    },
    { d: 'M58 46 L58 30 C66 36 94 36 102 30 L102 46 C94 52 66 52 58 46 Z' },
    { d: 'M80 50 V168', role: 'accent' },
    {
      d: 'M77 60 h6 M77 72 h6 M77 84 h6 M77 96 h6 M77 108 h6 M77 120 h6 M77 132 h6 M77 144 h6 M77 156 h6',
      role: 'soft',
    },
    { d: 'M36 80 L36 168 H124 L124 80' },
    { d: 'M44 120 H66 M94 120 H116 M44 120 V136 M116 120 V136', role: 'soft' },
    {
      d: 'M62 40 q-6 4 -2 8 q4 4 -2 8 q-6 4 -2 8 q4 4 -2 8 L54 30',
      role: 'soft',
    },
    {
      d: 'M126 96 l6 -4 M128 116 l6 -4 M128 136 l6 -4 M128 156 l6 -4',
      role: 'ambient',
    },
    shadow(80, 182, 58),
  ],

  // Theta from the front, her light neck-length hair held by a hairband in
  // tint, the adhesive bandage on her left cheek where Tserriednich's beast
  // scratched her (368), and the earpiece in her left ear, over her black
  // suit and tie: his bodyguard and Nen teacher, named in the chapter 374
  // diagram. No face.
  'theta': THETA,

  // Wolfe's fair hair slicked back, in tint, his head and shoulders from
  // behind fallen by the door of Benjamin's room, where Camilla shoots him
  // in chapter 373. He is named at the trial, chapter 376, already dead, so
  // there is no death stage. The door is a frame check.
  'wolfe': [
    ...moved(
      [
        { d: TURNED_SKULL },
        {
          d: 'M50 90 C46 62 60 46 80 46 C100 46 112 62 108 92',
          role: 'accent',
        },
        {
          d: 'M62 52 C58 66 58 80 60 96 M74 48 C72 64 72 80 74 98 M88 48 C90 64 90 80 88 98 M100 54 C104 66 104 80 102 94',
          role: 'soft',
        },
        { d: TURNED_EAR },
        { d: TURNED_COLLAR, role: 'soft' },
        ...TURNED_BACK,
      ],
      FALLEN,
    ),
    { d: 'M118 34 V176 M150 26 V172 M118 34 L150 26', role: 'soft' },
    { d: 'M126 108 h8', role: 'soft' },
    { d: 'M4 180 H156', role: 'ambient', dashed: true },
    shadow(80, 186, 50),
  ],

  // Sun-bin's thin fair hair from behind and a little to his left, and the
  // rose tattoo on the left side of his neck in tint, over the collar of his
  // zipper jacket: a Cha-R member, named in chapter 377.
  'sun-bin': [
    { d: TURNED_SKULL },
    { d: 'M54 82 C54 62 66 50 80 50 C96 50 106 62 106 84', role: 'soft' },
    { d: 'M70 52 C66 66 66 78 68 92 M90 52 C94 66 94 78 92 92', role: 'soft' },
    { d: TURNED_EAR },
    { d: 'M58 104 V124 M98 108 L100 126' },
    {
      d: 'M63 113 A3 3 0 1 0 69 113 A3 3 0 1 0 63 113 M66 110 C72 106 74 116 68 118 C62 120 60 112 64 108 C70 104 76 110 74 116 M64 120 l-4 6 M62 123 q-5 -1 -5 3',
      role: 'accent',
    },
    { d: 'M56 124 C66 136 92 138 102 126', role: 'soft' },
    { d: 'M16 180 C18 146 36 130 58 124 M138 180 C138 150 124 134 100 126' },
    { d: 'M118 148 l8 -6 M124 162 l8 -6 M128 176 l7 -5', role: 'ambient' },
    { d: 'M104 70 l5 -4 M106 84 l5 -4', role: 'ambient' },
    shadow(78, 188, 58),
  ],

  // Brocco Li from the front, his curly afro taper in tint, the two long
  // scars across his face at the cheekbones, and the leopard-skin pelt over
  // his shoulders, its spots hatched: the Cha-R boss, named in chapter 378.
  // No face; his eyebrows are not drawn.
  'brocco-li': [
    {
      d: 'M48.8 73 Q40.7 70.8 44.7 64 Q38 59.4 44.3 54.4 Q39.7 48 47.5 45.1 Q45.4 37.5 54 37.2 Q54.8 29.2 63.3 31.4 Q66.7 23.9 74.2 28.4 Q80 22 85.8 28.4 Q93.3 23.9 96.7 31.4 Q105.2 29.2 106 37.2 Q114.6 37.5 112.5 45.1 Q120.3 48 115.7 54.4 Q122 59.4 115.3 64 Q119.3 70.8 111.2 73',
      role: 'accent',
    },
    { d: 'M50 76 C50 94 60 108 80 110 C100 108 110 94 110 76', role: 'soft' },
    { d: 'M50 72 l4 4 M110 72 l-4 4', role: 'ambient' },
    { d: 'M56 86 H104 M56 92 H104', role: 'soft' },
    { d: 'M70 108 V120 M90 108 V120' },
    {
      d: 'M16 186 C18 150 36 130 66 120 Q80 126 94 120 C124 130 142 150 144 186',
    },
    {
      d: 'M30 140 C50 150 64 166 66 186 M130 140 C110 150 96 166 94 186',
      role: 'soft',
    },
    {
      d: 'M39.5 150 A2.5 2.5 0 1 0 44.5 150 A2.5 2.5 0 1 0 39.5 150 M51.5 170 A2.5 2.5 0 1 0 56.5 170 A2.5 2.5 0 1 0 51.5 170 M115.5 150 A2.5 2.5 0 1 0 120.5 150 A2.5 2.5 0 1 0 115.5 150 M103.5 170 A2.5 2.5 0 1 0 108.5 170 A2.5 2.5 0 1 0 103.5 170 M33.5 170 A2.5 2.5 0 1 0 38.5 170 A2.5 2.5 0 1 0 33.5 170 M121.5 172 A2.5 2.5 0 1 0 126.5 172 A2.5 2.5 0 1 0 121.5 172',
      role: 'ambient',
    },
    shadow(80, 192, 60),
  ],

  // Luini's combed-back fair hair from behind and to his left, and the
  // crescent scar on his left cheek in tint, the mark the witness describes,
  // under the edge of the warehouse ceiling he spies from: a Heil-Ly member,
  // named in chapter 378.
  'luini': [
    ...LUINI,
    { d: 'M20 28 H60 M100 28 H140 M60 28 V36 M100 28 V36', role: 'ambient' },
    shadow(78, 188, 58),
  ],

  // A steak on its plate in 3/4 and Ittoku's cigarette, in tint, stubbed
  // out in it, smoke still rising: he puts it out there as he leaves
  // Franklin's table, chapter 379. The cut of the steak is a frame check.
  'ittoku': [
    { d: 'M18 134 A62 22 0 1 0 142 134 A62 22 0 1 0 18 134' },
    { d: 'M32 132 A48 15 0 1 0 128 132 A48 15 0 1 0 32 132', role: 'soft' },
    {
      d: 'M48 128 C44 112 70 102 92 106 C110 110 118 120 110 130 C100 138 60 140 48 128 Z M48 128 L50 136 C62 146 100 146 110 138 L110 130',
    },
    { d: 'M58 124 C60 116 72 112 84 114', role: 'soft' },
    { d: 'M84 120 L112 86 M90 124 L118 90 M112 86 L118 90', role: 'accent' },
    { d: 'M84 122 A3 3 0 1 0 90 122 A3 3 0 1 0 84 122', role: 'soft' },
    {
      d: 'M118 84 C114 74 124 70 120 60 C116 52 126 48 122 40',
      role: 'ambient',
    },
    {
      d: 'M38 146 l6 -3 M56 152 l6 -3 M104 152 l6 -3 M120 146 l6 -3',
      role: 'ambient',
    },
    shadow(80, 168, 64),
  ],

  // Tsudonke's fair hair from behind, a band down the top of his head in
  // tint, the sides shaved, the stubble dotted: a Cha-R supervisor, named in
  // chapter 380. His freckles are on his face, which is not drawn.
  'tsudonke': [
    { d: TURNED_SKULL },
    {
      d: 'M66 48 C60 66 60 88 66 104 M94 48 C100 66 100 88 94 104',
      role: 'accent',
    },
    {
      d: 'M72 50 C70 66 70 86 73 102 M80 46 V104 M88 50 C90 66 90 86 87 102',
      role: 'soft',
    },
    {
      d: 'M52 80 h0.01 M51 90 h0.01 M56 86 h0.01 M53 98 h0.01 M106 82 h0.01 M107 92 h0.01 M102 88 h0.01 M105 100 h0.01 M66 80 h0.01 M94 80 h0.01 M80 78 h0.01',
      role: 'ambient',
    },
    { d: TURNED_EAR },
    ...TURNED_BODY,
  ],

  // Corporal Mizuri's army helmet in 3/4 from behind, in tint, and his
  // dark kinky hair under its rim, over the collar of his Kakin army zipper
  // jacket: he checks Illumi's ticket, chapter 380. The collar's shape is a
  // convention.
  'mizuri': [
    { d: 'M48 84 C46 56 62 38 82 38 C104 38 118 56 116 86', role: 'accent' },
    { d: 'M40 86 C60 96 100 98 122 86 L120 80 C100 90 62 90 44 82 Z' },
    { d: 'M80 38 V88', role: 'soft' },
    { d: 'M50 92 C48 100 50 106 54 110 M110 94 C110 100 108 106 104 110' },
    {
      d: 'M54.4 93.7 Q52.7 96.4 57.5 97 Q57.8 100.4 63.3 99.7 Q65.5 103.3 71.1 101.4 Q75 104.8 80 102 Q85 104.8 88.9 101.4 Q94.5 103.3 96.7 99.7 Q102.2 100.4 102.5 97 Q107.3 96.4 105.6 93.7',
      role: 'soft',
    },
    { d: 'M106 60 l6 -4 M108 72 l6 -4', role: 'ambient' },
    { d: 'M56 116 C66 128 92 130 104 118 M56 124 C66 136 92 138 104 126' },
    { d: 'M56 110 V124 M104 110 V126' },
    { d: 'M16 180 C18 146 36 130 56 124 M140 180 C140 150 126 134 104 126' },
    { d: 'M118 148 l8 -6 M124 162 l8 -6 M128 176 l7 -5', role: 'ambient' },
    shadow(78, 188, 58),
  ],

  // Yushohi's buzz cut from behind, the earpiece in his left ear, and a
  // Stinger Ball beside him in tint, the insect-sized orb with four wings
  // and a needle that starts his ability, over the collar of his Kakin army
  // zipper jacket: one of Benjamin's soldiers, named in chapter 381.
  'yushohi': [
    { d: TURNED_SKULL },
    { d: 'M52 94 C50 70 62 52 80 51 C98 51 108 68 107 94', role: 'soft' },
    {
      d: 'M64 62 h0.01 M74 56 h0.01 M86 56 h0.01 M96 62 h0.01 M60 76 h0.01 M72 70 h0.01 M86 70 h0.01 M100 76 h0.01 M66 86 h0.01 M80 82 h0.01 M94 86 h0.01',
      role: 'ambient',
    },
    { d: TURNED_EAR },
    {
      d: 'M42.5 86 A2.5 2.5 0 1 0 47.5 86 A2.5 2.5 0 1 0 42.5 86 M45 88.5 q-4 4 0 8 q4 4 0 8 q-4 4 0 8',
      role: 'soft',
    },
    ...STINGER_BALL,
    { d: ARMY_COLLAR },
    ...TURNED_BODY,
  ],

  // Gantai from the front, his hair in three afro puffs, the cloth over his
  // left eye in tint, the two large rings round his shoulders and the arrow
  // down the middle of his outfit: one of the voyage's hosts, named at the
  // banquet, chapter 383. No face.
  'gantai': [
    {
      d: 'M56 66 C56 54 66 48 80 48 C94 48 104 54 104 66 C106 86 98 102 80 104 C62 102 54 86 56 66 Z',
    },
    {
      d: 'M49.6 59.8 Q43 61.6 41.3 55 Q35.1 52.2 38 46 Q35.1 39.8 41.3 37 Q43 30.4 49.6 32.2 Q55.1 28.3 59 33.9 Q65.8 34.4 65.2 41.2 Q70 46 65.2 50.8 M65 30 Q61.6 25.3 67 23 Q66.6 17.3 72.5 17.9 Q75.1 12.6 80 16 Q84.9 12.6 87.5 17.9 Q93.4 17.3 93 23 Q98.4 25.3 95 30 M94.8 50.8 Q90 46 94.8 41.2 Q94.2 34.4 101 33.9 Q104.9 28.3 110.4 32.2 Q117 30.4 118.7 37 Q124.9 39.8 122 46 Q124.9 52.2 118.7 55 Q117 61.6 110.4 59.8',
      role: 'soft',
    },
    {
      d: 'M84 72 C86 66 100 66 102 72 C102 80 86 82 84 72 Z M56 66 L84 70 M102 72 L104 66',
      role: 'accent',
    },
    { d: 'M72 102 V116 M88 102 V116' },
    { d: 'M22 186 C22 150 42 124 72 116 H88 C118 124 138 150 138 186' },
    {
      d: 'M22 136 A14 22 0 1 0 50 136 A14 22 0 1 0 22 136 M110 136 A14 22 0 1 0 138 136 A14 22 0 1 0 110 136',
      role: 'soft',
    },
    { d: 'M80 124 V170 M72 160 L80 172 L88 160', role: 'soft' },
    shadow(80, 192, 58),
  ],

  // Tamazo from the front, short, her hair braided in five sections, each a
  // set of balls, in tint, over her sleeveless dress with its orbs: one of
  // the voyage's hosts, named at the banquet, chapter 383. No face.
  'tamazo': [
    {
      d: 'M58 82 C58 66 68 58 80 58 C92 58 102 66 102 82 C104 100 96 112 80 114 C64 112 56 100 58 82 Z',
    },
    {
      d: 'M40 70 A6 6 0 1 0 52 70 A6 6 0 1 0 40 70 M33 80 A5 5 0 1 0 43 80 A5 5 0 1 0 33 80 M48 56 A6 6 0 1 0 60 56 A6 6 0 1 0 48 56 M45 44 A5 5 0 1 0 55 44 A5 5 0 1 0 45 44 M74 48 A6 6 0 1 0 86 48 A6 6 0 1 0 74 48 M75 36 A5 5 0 1 0 85 36 A5 5 0 1 0 75 36 M100 56 A6 6 0 1 0 112 56 A6 6 0 1 0 100 56 M105 44 A5 5 0 1 0 115 44 A5 5 0 1 0 105 44 M108 70 A6 6 0 1 0 120 70 A6 6 0 1 0 108 70 M117 80 A5 5 0 1 0 127 80 A5 5 0 1 0 117 80',
      role: 'accent',
    },
    { d: 'M72 112 V122 M88 112 V122' },
    {
      d: 'M50 186 L58 136 C60 126 68 122 72 122 H88 C92 122 100 126 102 136 L110 186 Z',
    },
    { d: 'M58 136 L48 160 M102 136 L112 160', role: 'soft' },
    {
      d: 'M67 140 A3 3 0 1 0 73 140 A3 3 0 1 0 67 140 M86 150 A4 4 0 1 0 94 150 A4 4 0 1 0 86 150 M69 166 A5 5 0 1 0 79 166 A5 5 0 1 0 69 166 M93 174 A3 3 0 1 0 99 174 A3 3 0 1 0 93 174 M59 178 A3 3 0 1 0 65 178 A3 3 0 1 0 59 178',
      role: 'soft',
    },
    { d: 'M100 150 l6 -4 M102 164 l6 -4 M104 178 l6 -4', role: 'ambient' },
    shadow(80, 192, 40),
  ],

  // Ridge's dark hair from behind in its ridge-like cut, in tint and
  // hatched, over the collar of the patterned shirt he wears for the rap
  // battle with Basho, chapter 383. The pattern is a frame check.
  'ridge': [
    { d: TURNED_SKULL },
    { d: 'M66 92 C60 64 62 34 78 30 C94 30 98 62 94 92', role: 'accent' },
    {
      d: 'M70 46 l8 -6 M68 58 l14 -10 M68 70 l16 -12 M68 82 l18 -14 M76 88 l14 -10',
      role: 'ambient',
    },
    { d: TURNED_EAR },
    { d: 'M56 118 L66 132 L80 126 L94 132 L104 120', role: 'soft' },
    {
      d: 'M64 140 l4 4 l4 -4 l-4 -4 Z M90 140 l4 4 l4 -4 l-4 -4 Z M40 150 l4 4 l4 -4 l-4 -4 Z M116 152 l4 4 l4 -4 l-4 -4 Z',
      role: 'soft',
    },
    ...TURNED_BODY,
  ],
} satisfies Drawings

/** The Kakin records of phase 3 whose drawing changes after they open. */
export const kakinPhase3Redrawn: Redrawings = {
  theta: [
    // The same head and suit (`THETA`), the scratch under the bandage now
    // spreading across her cheek like an infection: the beast's brand for
    // her lie, after she tries to shoot Tserriednich, chapter 385. Only
    // Nen users see it, so it is drawn as open lines.
    {
      episode: 148,
      chapter: 385,
      source: 'chapter',
      value: [
        ...THETA,
        {
          d: 'M100 82 C103 78 104 74 104 70 M100 87 C103 90 104 94 103 98 M90 90 C89 95 90 99 88 103 M88 85 C84 84 82 86 79 85',
          role: 'soft',
        },
      ],
    },
  ],
  luini: [
    // The same head and shoulders (`LUINI`), fallen to the floor: Nobunaga
    // runs him through and cuts him down in the Cha-R office, chapter 393.
    {
      episode: 148,
      chapter: 393,
      source: 'chapter',
      value: [...moved(LUINI, FALLEN), ...FLOOR],
    },
  ],
  keeney: [
    // The same piano shut, the lid down and the fallboard closed over the
    // keys in tint: after the twins get away he shoots himself, chapter 383.
    {
      episode: 148,
      chapter: 383,
      source: 'chapter',
      value: [
        ...PIANO,
        { d: 'M44 92 L130 80' },
        { d: `${PIANO_KEYBED} M8 114 L32 106`, role: 'accent' },
      ],
    },
  ],
}
