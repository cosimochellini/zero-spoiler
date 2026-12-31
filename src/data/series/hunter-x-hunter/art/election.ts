import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

import { GOTOH_COIN, GOTOH_STACK } from './zoldyck'

/** The ground a fallen object lies on. */
const GROUND: Stroke = { d: 'M4 150 H156', role: 'ambient', dashed: true }

/** The second of a pair: the first, mirrored about x 80. */
const MIRRORED = 'matrix(-1 0 0 1 160 0)'

/**
 * Bushidora's police cap in 3/4: the flat top, the band, the peak and its
 * underside hatched, the flames on the crown in tint. His death lays this
 * same cap on its side.
 */
const BUSHIDORA_CAP: Stroke[] = [
  { d: ellipse(88, 76, 56, 15) },
  { d: 'M34 80 C42 90 50 96 54 102 M142 72 C136 86 130 96 126 102' },
  { d: 'M54 102 Q90 112 126 102 V116 Q90 126 54 116 Z' },
  { d: 'M54 116 C40 120 26 128 20 138 C40 142 66 134 82 122' },
  { d: 'M30 136 l6 -5 M42 134 l7 -6 M56 130 l7 -6', role: 'ambient' },
  {
    d: 'M70 102 C66 96 70 92 68 86 C74 90 76 94 76 100 C78 94 80 90 80 84 C86 90 88 96 86 102 C90 96 94 94 96 88 C100 94 100 100 98 104',
    role: 'accent',
  },
  { d: 'M60 109 Q90 118 120 109', role: 'soft' },
  { d: 'M120 84 l6 -4 M122 96 l5 -4', role: 'ambient' },
]

/**
 * Teradein's tie from its knot to its tip, the fold down the blade: the
 * yellow tie he wears with his teal suit. His death lays it on the floor.
 */
const TERADEIN_TIE: Stroke[] = [
  { d: 'M73 54 H87 L84 67 H76 Z', role: 'accent' },
  { d: 'M76 67 L67 148 L80 164 L93 148 L84 67', role: 'accent' },
  { d: 'M79 72 L73 146', role: 'soft' },
  { d: 'M88 96 l3 -2 M89 116 l3 -2 M90 136 l3 -2', role: 'ambient' },
]

/**
 * Tsubone's monocle in 3/4, the rim in tint, its edge, the glint and the
 * far side of the rim hatched.
 */
const MONOCLE: Stroke[] = [
  { d: ellipse(74, 84, 28, 32), role: 'accent' },
  { d: ellipse(74, 84, 22, 26), role: 'soft' },
  { d: 'M102 84 C102 104 92 118 78 118', role: 'soft' },
  { d: 'M60 66 Q66 60 76 60 M58 76 Q60 72 64 70', role: 'soft' },
  { d: 'M90 108 l5 -4 M96 98 l5 -4 M98 86 l4 -3', role: 'ambient' },
]

/**
 * One of Saccho's two katanas lying on the diagonal: the brown sheath with
 * its seam, the round guard, and the hilt wrapped in white bandages, in
 * tint. The second is the same sword moved beside it.
 */
const KATANA: Stroke[] = [
  { d: 'M52.6 139.2 L122.1 43.5 Q127.2 41.1 126.5 46.8 L57.1 142.4 Z' },
  { d: 'M56 139.2 L121.9 48.4', role: 'soft' },
  { d: 'M46.7 136.7 A9 3 36 1 0 61.2 147.3 A9 3 36 1 0 46.7 136.7' },
  {
    d: 'M34 164 L50.4 141.3 M39.3 167.8 L55.7 145.2 M34 164 Q34.9 168.3 39.3 167.8',
    role: 'accent',
  },
  {
    d: 'M35.8 161.6 L44 161.3 M39.3 156.7 L47.5 156.5 M42.8 151.9 L51 151.6 M46.3 147 L54.5 146.8',
    role: 'accent',
  },
  {
    d: 'M77.6 114.1 L83.2 113.2 M87 101.2 L92.6 100.3 M96.4 88.2 L102 87.3 M105.8 75.3 L111.4 74.4',
    role: 'ambient',
  },
]

/** One curled horn of Ginta's headpiece, out from the side of its band. */
const RAM_HORN: Stroke[] = [
  {
    d: 'M54 112 C40 98 16 104 14 126 C12 146 34 158 48 146 C58 138 52 122 40 126 C32 130 34 142 42 142',
    role: 'accent',
  },
  { d: 'M54 128 C46 118 30 120 28 132 C26 142 34 148 42 146', role: 'soft' },
  { d: 'M26 108 l4 7 M16 122 l7 2 M18 140 l6 -3', role: 'soft' },
]

/** One of Pyon's rabbit ears, standing up off her band. */
const BUNNY_EAR = 'M60 122 C50 88 48 50 58 28 C70 42 74 84 74 118'

/** One of Cutie's bow's loops, out to the left of its knot. */
const BOW_LOOP: Stroke[] = [
  { d: 'M74 96 C60 72 34 66 24 80 C16 94 24 118 42 120 C56 122 66 114 74 106' },
  { d: 'M72 101 C58 98 44 98 32 98', role: 'soft' },
  {
    d: `${circle(40, 86, 3.5)} ${circle(56, 108, 3.5)} ${circle(32, 108, 3)} ${circle(58, 86, 3)}`,
    role: 'soft',
  },
]

/** One of Alluka's two locks, hanging from her headband with four bands. */
const ALLUKA_LOCK: Stroke[] = [
  { d: 'M46 80 C44 104 46 132 50 160 L54 168 L58 160 C56 132 54 106 56 84' },
  {
    d: `${ellipse(50, 98, 6.5, 2.5)} ${ellipse(51, 114, 6.5, 2.5)} ${ellipse(52, 130, 6.5, 2.5)} ${ellipse(53, 146, 6.5, 2.5)}`,
    role: 'soft',
  },
]

// The same headband and tied locks frame Alluka and Nanika.
const ALLUKA_HAIR: Stroke[] = [
  // Straight fringe between the two bound locks, loose hair behind them.
  {
    d: 'M40 66 Q28 100 24 171 L35 163 L40 175 L44 129 M120 66 Q132 100 136 171 L125 163 L120 175 L116 129',
  },
  { d: 'M56 83 L58 101 H71 L74 90 L76 101 H92 L95 92 L96 101 H104 L104 83' },
  {
    d: 'M37 99 L31 154 M123 99 L129 154 M51 57 Q63 41 80 43 Q96 43 109 57',
    role: 'soft',
  },

  { d: 'M40 64 C40 34 120 34 120 64', role: 'soft' },
  { d: 'M40 64 V70 C40 86 120 86 120 70 V64 C120 56 40 56 40 64 Z' },
  {
    d: `${circle(58, 76, 5)} ${circle(80, 80, 5.5)} ${circle(102, 76, 5)}`,
    role: 'accent',
  },
  ...ALLUKA_LOCK,
  ...moved(ALLUKA_LOCK, MIRRORED),
  { d: 'M110 66 l4 -4 M114 74 l3 -3', role: 'ambient' },
]

/** One of Yasuha's banknotes, its border and the round seal at its middle. */
const BANKNOTE: Stroke = {
  d: `M-12 -6 H12 V6 H-12 Z ${circle(0, 0, 2.5)}`,
  role: 'accent',
}

/** The tail fin of an airship, out to the left of its envelope. */
const AIRSHIP_FIN = 'M30 0 L14 -12 L18 0 L14 12 Z'

/** Tsubone's motorbike, the shape her Rider's High takes. */
const MOTORBIKE: Stroke[] = [
  { d: `${circle(36, 140, 20)} ${circle(126, 140, 20)}` },
  { d: `${circle(36, 140, 6)} ${circle(126, 140, 6)}`, role: 'soft' },
  { d: 'M36 140 L62 108 H104 L126 140 M62 108 L76 140 H100 L104 108' },
  { d: 'M54 100 C60 92 80 90 96 94 L104 108 H62 Z' },
  { d: 'M30 98 H58 L54 104 H34 Z', role: 'soft' },
  { d: 'M104 108 L114 82 M108 80 L122 76', role: 'soft' },
  { d: ellipse(115, 92, 6, 8), role: 'accent' },
  { d: 'M66 104 l6 -6 M76 104 l6 -6 M86 104 l6 -6', role: 'ambient' },
  { d: 'M4 162 H156', role: 'ambient', dashed: true },
]

/**
 * The Election's characters and places (#912), each drawn as the object
 * the reader knows them by in the arc (owner, 2026-11-05, #1097).
 */
export const ELECTION_DRAWINGS = {
  // Beans's black tuxedo, short and round, the satin lapels and the far
  // side hatched, the bow tie in tint: the secretary in the suit he always
  // wears draws the lot for the rules, episode 137 / chapter 319.
  'beans': [
    // The pear-shaped head and formal bow tie.
    {
      d: 'M24 74 C26 45 49 12 79 11 C112 9 132 39 137 74 C141 96 119 110 80 110 C45 110 21 99 24 74 Z',
    },
    { d: 'M35 64 Q42 35 65 25 M39 92 Q49 102 73 103', role: 'soft' },
    {
      d: 'M47 105 L30 122 L41 121 L38 135 L77 166 M113 105 L130 122 L119 121 L122 135 L83 166',
    },
    {
      d: 'M52 125 l5 -4 M55 132 l7 -6 M60 137 l7 -5 M93 147 l14 -11',
      role: 'ambient',
    },
    ...moved(
      [
        {
          d: 'M62 66 C44 70 34 90 34 116 C34 140 46 160 64 164 H96 C114 160 126 140 126 116 C126 90 116 70 98 66',
        },
        { d: 'M62 66 C66 90 72 108 80 122 C88 108 94 90 98 66' },
        { d: 'M62 66 Q80 60 98 66 M68 66 L80 72 L92 66', role: 'soft' },
        {
          d: `M80 77 L66 69 V85 Z M80 77 L94 69 V85 Z ${ellipse(80, 77, 3.5, 4)}`,
          role: 'accent',
        },
        {
          d: `M80 122 V164 ${circle(80, 134, 2.5)} M80 92 h0.01 M80 104 h0.01`,
          role: 'soft',
        },
        {
          d: 'M104 92 l8 -6 M108 108 l9 -6 M110 124 l9 -6 M110 140 l8 -6 M104 156 l8 -6',
          role: 'ambient',
        },
        { d: 'M70 80 l3 -4 M70 92 l4 -5 M88 92 l4 -5', role: 'ambient' },
      ],
      'translate(14 48) scale(0.82 0.78)',
    ),
    shadow(80, 182, 46),
  ],

  // Botobai's long coat from behind, the flame-like collar in tint and the
  // dragon's head on its back drawn as a mark, horns and whiskers only:
  // the senior Zodiac offered the chair at the meeting, episode 137 /
  // chapter 319.
  'botobai-gigante': [
    { d: 'M56 62 L30 74 L22 172 H138 L130 74 L104 62' },
    { d: 'M30 74 L16 142 H28 L36 98 M130 74 L144 142 H132 L124 98' },
    {
      d: 'M56 62 C50 50 54 40 50 28 C60 36 62 44 64 50 C64 38 70 30 70 20 C76 30 78 40 78 48 C82 38 88 32 90 22 C94 34 92 42 92 50 C96 42 102 38 110 32 C106 44 106 54 104 62 Q80 70 56 62 Z',
      role: 'accent',
    },
    { d: circle(80, 106, 18), role: 'soft' },
    {
      d: 'M71 104 C71 96 89 96 89 104 C89 112 86 118 80 120 C74 118 71 112 71 104 Z M72 99 L64 88 M88 99 L96 88 M73 112 C66 116 62 116 58 112 M87 112 C94 116 98 116 102 112',
      role: 'soft',
    },
    { d: 'M80 132 V172', role: 'soft' },
    {
      d: 'M118 92 l7 -5 M120 110 l7 -5 M121 128 l7 -5 M122 146 l7 -5 M123 164 l7 -5',
      role: 'ambient',
    },
    shadow(80, 184, 60),
  ],

  // Cheadle's headdress, a close cap with its two drooping dog's ears in
  // tint and the far side hatched, her round glasses just below
  // it: the Dog of the Zodiacs at the meeting, episode 137 / chapter 319.
  'cheadle-yorkshire': [
    // Cheadle’s layered hair and collar frame the cap and spectacles.
    {
      d: 'M28 106 L16 147 L34 141 L24 158 L53 151 L63 140 M132 106 L145 148 L126 140 L136 157 L109 151 L97 140',
    },
    {
      d: 'M49 91 L55 114 L62 92 L72 109 L84 91 L94 108 L99 91 L111 115 L114 88 M52 138 L71 153 H90 L109 137',
    },
    { d: 'M57 150 L48 157 L59 174 L80 158 L101 174 L113 157 L104 148' },
    {
      d: 'M38 116 L32 132 M121 116 L128 132 M71 168 L80 177 L89 168',
      role: 'soft',
    },
    ...moved(
      [
        { d: 'M40 104 C40 64 58 44 82 44 C106 44 122 64 122 104' },
        { d: 'M40 104 Q81 116 122 104 M42 96 Q81 108 120 96', role: 'soft' },
        {
          d: 'M50 62 C34 66 24 90 28 118 C30 128 40 128 44 118 C48 104 50 90 56 76 M112 62 C128 66 138 90 134 118 C132 128 122 128 118 118 C114 104 112 90 106 76',
          role: 'accent',
        },
        {
          d: 'M36 112 C36 96 42 82 50 72 M126 112 C126 96 120 82 112 72',
          role: 'soft',
        },
        { d: 'M100 60 l6 -4 M106 74 l6 -4 M110 88 l6 -4', role: 'ambient' },
        { d: `${circle(64, 146, 12)} ${circle(98, 146, 12)}` },
        {
          d: 'M76 145 Q81 141 86 145 M52 144 L42 138 M110 144 L120 138',
          role: 'soft',
        },
      ],
      'translate(-4 -26) scale(1.05)',
    ),
    shadow(80, 190, 56),
  ],

  // One of Cluck's pigeons in flight with a folded ballot in its beak, the
  // ballot in tint: she sends one to every Hunter, episode 137. No eye.
  'cluck': [
    {
      d: 'M40 104 C52 90 76 86 96 90 C108 92 114 86 120 80 C126 76 132 80 132 86 C130 94 122 100 112 104 C96 112 70 116 52 112 L30 120 L36 106 Z',
    },
    { d: 'M132 84 L140 87 L132 90' },
    { d: 'M66 94 C58 68 64 46 78 30 C84 50 90 70 92 92' },
    { d: 'M80 90 C84 70 98 52 114 44 C110 64 104 80 96 92', role: 'soft' },
    { d: 'M70 78 L80 72 M68 64 L78 58 M76 50 L82 46', role: 'soft' },
    { d: 'M36 106 L22 102 M34 112 L18 114', role: 'soft' },
    { d: 'M126 94 L142 98 L136 128 L120 124 Z', role: 'accent' },
    { d: 'M124 109 L139 113', role: 'soft' },
    { d: 'M84 112 L90 122 M92 112 L98 122', role: 'soft' },
    { d: 'M60 108 l6 -6 M70 110 l6 -6 M80 110 l6 -6', role: 'ambient' },
  ],

  // Gel's arm turned into a snake, rising from the black sleeve of her
  // dress (hatched), four hearts on its head and the ribbon round its neck
  // in tint: she threatens the vice chairman with it at the meeting,
  // episode 137 / chapter 319. No eyes and no tongue.
  'gel': [
    { d: 'M24 184 L50 136 L80 148 L62 192' },
    { d: 'M38 174 l10 -18 M48 180 l10 -20 M58 184 l8 -18', role: 'ambient' },
    {
      d: 'M54 138 C62 116 92 116 98 96 C104 78 80 68 84 52 C82 36 94 26 106 30 C118 34 118 48 106 54 C102 70 122 80 116 102 C110 124 84 126 76 146',
    },
    { d: 'M64 132 l6 3 M76 122 l6 4 M90 114 l5 5 M100 100 l6 3', role: 'soft' },
    {
      d: `M97 44 C90.6 40 93 36 97 38.8 C101 36 103.4 40 97 44 Z M88 43.5 C84 41 85.5 38.5 88 40.2 C90.5 38.5 92 41 88 43.5 Z M106 43.5 C102 41 103.5 38.5 106 40.2 C108.5 38.5 110 41 106 43.5 Z M97 34.5 C93 32 94.5 29.5 97 31.2 C99.5 29.5 101 32 97 34.5 Z`,
      role: 'soft',
    },
    {
      d: 'M84 60 Q94 66 105 58 M105 58 l11 -8 l2 13 z M105 58 l12 5 l-7 8 z M105 58 l5 14 M105 58 l-2 15',
      role: 'accent',
    },
    { d: 'M108 86 l6 -2 M110 98 l6 -1', role: 'ambient' },
  ],

  // Ginta's headpiece standing on its band, a curled horn coming out of
  // each side in tint: the Sheep of the Zodiacs wears it at the meeting,
  // episode 137 / chapter 320.
  'ginta': [
    { d: 'M50 150 C50 96 110 96 110 150 M60 150 C60 108 100 108 100 150' },
    ...RAM_HORN,
    ...moved(RAM_HORN, MIRRORED),
    { d: 'M94 112 l4 -4 M98 124 l4 -3 M99 136 l4 -3', role: 'ambient' },
    shadow(80, 156, 56),
  ],

  // Kanzai's baseball jersey from behind, its short sleeves piped, and his
  // ponytail hanging down its back with the tiger's stripes in tint: the
  // Tiger of the Zodiacs at the polling place, episode 137 / chapter 320.
  // The name on the back is left off.
  'kanzai': [
    {
      d: 'M58 50 L30 64 L18 96 L36 104 L44 86 V168 H116 V86 L124 104 L142 96 L130 64 L102 50',
    },
    { d: 'M58 50 Q80 58 102 50 M22 90 L38 98 M138 90 L122 98', role: 'soft' },
    { d: 'M74 52 C68 74 76 98 70 126 C80 118 88 98 88 72 C88 62 86 54 86 50' },
    {
      d: 'M72 66 L86 62 M71 82 L87 80 M72 98 L86 100 M73 112 L82 115',
      role: 'accent',
    },
    {
      d: 'M100 80 l8 -6 M102 100 l9 -6 M103 120 l9 -6 M103 140 l9 -6 M104 160 l8 -6',
      role: 'ambient',
    },
    shadow(80, 184, 46),
  ],

  // Mizaistom's hat in 3/4, its small horns in tint and the cow's spots on
  // the crown and brim: the Ox of the Zodiacs, named at the count in
  // chapter 326 and at the meeting in episode 137.
  'mizaistom-nana': [
    // Spotted coat beneath the wide hat brim.
    { d: 'M52 97 L56 117 L71 132 L89 132 L104 117 L108 97' },
    {
      d: 'M62 120 L62 135 L70 149 L75 144 L81 152 L89 144 L93 148 L100 132 L98 122',
    },
    {
      d: 'M69 121 Q80 114 91 121 M71 130 L74 139 M90 128 L87 139',
      role: 'soft',
    },
    {
      d: 'M54 111 L28 118 L10 166 M106 111 L132 118 L150 166 M31 118 L43 144 L36 148 L58 171 M130 118 L117 144 L124 148 L102 171',
    },
    {
      d: 'M44 120 Q49 113 55 120 C62 124 55 135 48 132 Z M109 143 Q118 145 114 155 Q106 161 101 153 Z M129 128 L138 137 L132 147 L126 140 Z',
    },
    { d: 'M45 124 l6 -4 M48 128 l7 -5 M105 153 l7 -6', role: 'ambient' },
    ...moved(
      [
        { d: ellipse(80, 130, 56, 15) },
        { d: 'M24 130 V134 C40 150 120 150 136 134 V130', role: 'soft' },
        { d: 'M42 128 C38 90 52 66 80 64 C108 66 122 90 118 128' },
        { d: 'M43 118 C56 128 104 128 117 118', role: 'soft' },
        {
          d: 'M56 76 C44 70 38 58 42 46 C50 56 56 62 64 68 M104 76 C116 70 122 58 118 46 C110 56 104 62 96 68',
          role: 'accent',
        },
        {
          d: 'M64 90 c6 -6 16 -2 14 6 c-2 6 -14 6 -14 -6 Z M88 100 c4 -4 12 -2 10 4 c-2 4 -10 4 -10 -4 Z M40 134 c4 -4 12 -2 10 3 c-2 4 -10 3 -10 -3 Z M110 138 c4 -3 10 -1 8 3 c-2 3 -8 2 -8 -3 Z',
          role: 'soft',
        },
        { d: 'M104 82 l6 -4 M108 96 l6 -4 M110 110 l6 -4', role: 'ambient' },
      ],
      'translate(0 -32) scale(1 0.9)',
    ),
    shadow(80, 176, 54),
  ],

  // Pariston's suit from the front, the notched lapels and the striped
  // shirt, the tie in tint: the vice chairman, who never dresses as the Rat,
  // late to the meeting, episode 137 / chapter 321.
  'pariston-hill': [
    // Pariston’s side part and swept, flicked ends over his suit.
    {
      d: 'M45 64 Q38 54 44 38 L35 43 Q45 14 78 19 Q93 9 110 29 L120 26 L113 37 Q123 50 109 66 L103 48 Q87 44 80 30 Q70 51 51 51 Z',
    },
    {
      d: 'M51 40 Q68 34 76 24 M88 25 Q95 39 109 40 M58 50 L64 68 L78 75 L96 68 L101 49',
      role: 'soft',
    },
    ...moved(
      [
        { d: 'M64 40 L42 50 L32 168 H128 L118 50 L96 40' },
        { d: 'M64 40 L58 76 L66 80 L72 112 M96 40 L102 76 L94 80 L88 112' },
        { d: 'M64 40 L72 54 L80 46 L88 54 L96 40', role: 'soft' },
        {
          d: 'M77 48 H83 L85 54 L83 102 L80 108 L77 102 L75 54 Z M75 54 H85',
          role: 'accent',
        },
        { d: 'M70 60 L73 106 M90 60 L87 106', role: 'soft' },
        {
          d: `M80 112 V168 ${circle(84, 126, 2)} ${circle(84, 144, 2)}`,
          role: 'soft',
        },
        {
          d: 'M104 80 l9 -7 M106 102 l10 -7 M108 124 l10 -7 M108 146 l10 -7',
          role: 'ambient',
        },
      ],
      'translate(18 44) scale(0.78)',
    ),
    shadow(80, 186, 50),
  ],

  // Pyon's band with its two rabbit's ears in tint, one standing and one
  // bent over: the Rabbit of the Zodiacs at the polling place, episode 137 /
  // chapter 320.
  'pyon': [
    { d: 'M40 150 C40 108 120 108 120 150 M48 150 C48 118 112 118 112 150' },
    { d: BUNNY_EAR, role: 'accent' },
    {
      d: 'M86 120 C90 90 98 64 114 52 C128 44 136 56 126 64 C114 74 104 94 100 120',
      role: 'accent',
    },
    {
      d: 'M62 112 C58 86 58 60 62 44 M94 108 C98 88 106 70 118 60',
      role: 'soft',
    },
    { d: 'M104 128 l5 -4 M108 140 l5 -4', role: 'ambient' },
    shadow(80, 156, 48),
  ],

  // Saccho's two katanas side by side, the hilts wrapped in white bandages
  // in tint, the sheaths' undersides hatched: the Horse of the Zodiacs at
  // the meeting, named at the count in chapter 326 and in episode 137.
  'saccho-kobayakawa': [
    ...KATANA,
    ...moved(KATANA, 'translate(24 8)'),
    shadow(84, 184, 56),
  ],

  // Saiyu's headband standing in 3/4, a reference to the Monkey King's,
  // in tint, and his fake tail curled before it: the Monkey of the Zodiacs
  // at the meeting, episode 137 / chapter 321.
  'saiyu': [
    { d: ellipse(80, 84, 46, 16), role: 'accent' },
    { d: 'M34 84 V92 C34 110 126 110 126 92 V84', role: 'accent' },
    { d: ellipse(80, 85, 38, 11), role: 'soft' },
    { d: 'M108 102 l6 -5 M116 96 l5 -5', role: 'ambient' },
    {
      d: 'M20 160 C40 150 64 152 80 146 C100 138 110 124 102 116 C94 110 84 118 90 126',
    },
    { d: 'M20 166 C42 158 66 160 84 152', role: 'soft' },
    shadow(80, 172, 60),
  ],

  // Bushidora's police cap, the flames on its crown in tint: the candidate
  // introduced in the round of sixteen, episode 141 / chapter 326.
  'bushidora-ambitious': [...BUSHIDORA_CAP, shadow(82, 146, 50)],

  // Cutie's big polka-dot bow, its two loops and tails, the knot in tint:
  // she wears it with the matching dress in the round of sixteen, episode
  // 141 / chapter 326.
  'cutie-beauty': [
    ...BOW_LOOP,
    ...moved(BOW_LOOP, MIRRORED),
    {
      d: 'M72 92 C72 86 88 86 88 92 V110 C88 116 72 116 72 110 Z',
      role: 'accent',
    },
    {
      d: 'M76 114 C70 130 62 146 56 160 L68 156 L72 166 C78 148 80 130 82 116 M84 116 C90 130 96 146 102 158 L92 156 L90 166 C86 148 84 132 82 118',
    },
    shadow(80, 182, 46),
  ],

  // Ickshonpe's panda mask with its round ears, the dot on its brow in
  // tint, the strap and the far side hatched: he is never seen without it,
  // episode 141 / chapter 326. The eyes, the teeth and the letters in the
  // dot are left off.
  'ickshonpe-katocha': [
    {
      d: 'M40 98 C40 64 58 46 80 46 C102 46 120 64 120 98 C120 128 102 148 80 148 C58 148 40 128 40 98 Z',
    },
    {
      d: 'M50 64 C36 58 34 40 48 34 C58 30 66 38 66 48 M110 64 C124 58 126 40 112 34 C102 30 94 38 94 48',
    },
    { d: circle(80, 66, 7), role: 'accent' },
    { d: 'M120 98 C121 128 104 150 82 152', role: 'soft' },
    {
      d: 'M40 98 C28 100 22 106 20 114 M120 98 C132 100 138 106 140 114',
      role: 'soft',
    },
    {
      d: 'M104 70 l6 -4 M108 86 l7 -4 M110 102 l7 -4 M108 118 l7 -4 M102 134 l6 -4',
      role: 'ambient',
    },
    shadow(80, 176, 44),
  ],

  // A covered dish on its plate, the knob of the cover in tint and its far
  // side hatched: the emblem of Linne's title, a double-star Gourmet
  // Hunter, as the round of sixteen introduces her, episode 141 / chapter
  // 326. The story gives her no object of her own.
  'linne-horsdoeuvre': [
    { d: 'M34 140 C34 96 56 76 80 76 C104 76 126 96 126 140' },
    { d: ellipse(80, 142, 56, 10) },
    { d: 'M24 142 V146 C30 156 130 156 136 146 V142', role: 'soft' },
    { d: `M74 76 C74 66 86 66 86 76 ${ellipse(80, 66, 4, 2)}`, role: 'accent' },
    { d: 'M48 124 C50 108 58 98 68 92', role: 'soft' },
    {
      d: 'M104 96 l6 -4 M110 108 l7 -4 M114 122 l7 -4 M116 134 l6 -3',
      role: 'ambient',
    },
    shadow(80, 166, 58),
  ],

  // Loupe's glasses folded on his black turtleneck, the frames in tint and
  // the folded sweater hatched: the candidate introduced in the round of
  // sixteen, episode 141 / chapter 326.
  'loupe-highland': [
    { d: 'M26 128 L54 112 H134 L106 128 Z' },
    { d: 'M26 128 V152 H106 V128 M106 152 L134 136 V112' },
    {
      d: 'M54 120 C56 114 96 112 100 118 M60 126 C62 120 92 120 94 124',
      role: 'soft',
    },
    {
      d: 'M34 136 l6 12 M46 134 l7 14 M58 134 l7 14 M70 134 l7 14 M82 134 l7 14 M94 134 l6 12 M112 140 l6 -4 M114 126 l8 -5',
      role: 'ambient',
    },
    {
      d: 'M46 90 H70 V100 Q70 108 62 108 H54 Q46 108 46 100 Z M82 88 H106 V98 Q106 106 98 106 H90 Q82 106 82 98 Z',
      role: 'accent',
    },
    {
      d: 'M70 94 Q76 89 82 93 M46 94 L40 104 L52 110 M106 92 L112 102 L100 108',
      role: 'soft',
    },
    shadow(80, 158, 60),
  ],

  // Sanbica's surgical mask in 3/4, its pleats and ear loops, the mask in
  // tint: she is always seen in a gown, gloves and a mask, episode 141 /
  // chapter 326.
  'sanbica-norton': [
    {
      d: 'M40 84 C60 76 100 76 120 84 L116 124 C100 134 60 134 44 124 Z',
      role: 'accent',
    },
    {
      d: 'M42 96 C60 90 100 90 118 96 M43 108 C60 102 100 102 117 108 M44 118 C60 114 100 114 116 118',
      role: 'soft',
    },
    {
      d: 'M40 86 C24 84 20 104 26 116 C30 122 38 122 44 120 M120 86 C136 84 140 104 134 116 C130 122 122 122 116 120',
    },
    { d: 'M60 80 Q80 74 100 80', role: 'soft' },
    { d: 'M104 120 l6 -6 M110 112 l5 -5', role: 'ambient' },
    shadow(80, 166, 48),
  ],

  // Teradein's yellow tie under his shirt collar, the tie in tint: the
  // candidate introduced in the round of sixteen, episode 141 / chapter 326.
  'teradein-neutral': [
    { d: 'M54 40 C60 52 100 52 106 40' },
    { d: 'M60 44 L70 64 L80 52 L90 64 L100 44' },
    ...TERADEIN_TIE,
    { d: 'M60 44 Q80 36 100 44', role: 'soft' },
    shadow(80, 184, 30),
  ],

  // Alluka's headband, the charms along it in tint with their faces left
  // off, and the two locks that frame her face, each tied with four bands:
  // Killua's sister in her room, episode 138 / chapter 321. No face.
  'alluka-zoldyck': [...ALLUKA_HAIR, shadow(80, 186, 40)],

  // Nanika's small hand, in tint, laid on a larger one: it heals only what
  // it touches, as with the injured bird in episode 139 and Tsubone's
  // fingers in chapter 330. No face.
  'nanika': [
    ...moved(softened(ALLUKA_HAIR), 'translate(26 -16) scale(0.68)'),
    ...moved(
      [
        {
          d: 'M6 118 H58 C74 118 86 112 102 112 C112 112 114 122 104 124 L88 128 C98 130 100 140 90 142 H58 C40 142 24 144 6 144',
        },
        {
          d: 'M60 120 C63 127 63 135 60 141 M90 114 C92 118 92 122 90 125',
          role: 'soft',
        },
        {
          d: 'M154 82 H120 C104 82 92 90 84 102 C80 110 86 116 94 112 L104 104 C100 112 102 120 110 118 L118 110 C118 118 124 122 130 116 C136 110 140 102 154 102',
          role: 'accent',
        },
        { d: 'M126 86 C122 92 120 98 120 104', role: 'soft' },
        { d: 'M10 138 l6 -6 M78 136 l6 -5', role: 'ambient' },
      ],
      'translate(0 42)',
    ),
    shadow(80, 194, 64),
  ],

  // The stairs of Alluka's playroom in 3/4, the handrail in tint: Mitsuba
  // carries the child up them, the first of the requests she grants,
  // episode 138 / chapter 322.
  'mitsuba': [
    {
      d: 'M20 162 V148 H40 V134 H60 V120 H80 V106 H100 V92 H120 V78 H140 V162',
    },
    {
      d: 'M20 148 L32 140 H52 M40 134 L52 126 H72 M60 120 L72 112 H92 M80 106 L92 98 H112 M100 92 L112 84 H132 M120 78 L132 70 H150 V150 L140 162',
      role: 'soft',
    },
    { d: 'M24 112 L144 40', role: 'accent' },
    {
      d: 'M30 108 V146 M50 96 V132 M70 84 V118 M90 72 V104 M110 60 V90 M130 48 V76',
      role: 'soft',
    },
    { d: 'M24 112 V148', role: 'accent' },
    {
      d: 'M24 158 h10 M44 144 h10 M64 130 h10 M84 116 h10 M104 102 h10 M124 88 h10',
      role: 'ambient',
    },
    { d: 'M4 162 H156', role: 'ambient', dashed: true },
  ],

  // A butler's black jacket seen from behind, her long black hair falling
  // straight down its back, the hair in tint and hatched: Kasuga in the
  // Zoldyck butlers' uniform, episode 138 / chapter 322. No face.
  'kasuga': [
    { d: 'M62 44 L40 54 L32 168 H128 L120 54 L98 44' },
    {
      d: 'M62 44 Q80 52 98 44 M80 140 V168 M40 54 L28 140 M120 54 L132 140',
      role: 'soft',
    },
    {
      d: 'M58 46 C56 24 66 14 80 14 C94 14 104 24 102 46 C106 76 104 108 98 136 L88 130 L80 140 L72 130 L62 136 C56 108 54 76 58 46 Z',
      role: 'accent',
    },
    {
      d: 'M70 22 C66 60 66 100 70 128 M90 22 C94 60 94 100 90 128',
      role: 'soft',
    },
    {
      d: 'M66 60 l6 -5 M66 80 l6 -5 M66 100 l6 -5 M66 120 l6 -5 M88 60 l6 -5 M88 80 l6 -5 M88 100 l6 -5 M88 120 l6 -5',
      role: 'ambient',
    },
    {
      d: 'M106 80 l8 -6 M108 104 l8 -6 M108 128 l8 -6 M106 152 l8 -6',
      role: 'ambient',
    },
    shadow(80, 184, 50),
  ],

  // Muna's camera in 3/4, the lens in tint, the strap and the far side
  // hatched: he takes photographs on his tour of the estate, episode 139 /
  // chapter 323.
  'muna': [
    { d: 'M30 86 H118 V140 H30 Z' },
    { d: 'M30 86 L40 78 H128 L118 86 M118 140 L128 132 V78' },
    { d: 'M48 86 V76 H70 V82 M98 79 V74 H110 V78', role: 'soft' },
    { d: circle(72, 114, 20), role: 'accent' },
    { d: `${circle(72, 114, 13)} M64 106 Q68 102 74 102`, role: 'soft' },
    {
      d: 'M30 96 C14 100 12 130 20 150 M128 88 C142 94 146 124 138 146',
      role: 'soft',
    },
    { d: 'M121 96 l4 -3 M121 110 l4 -3 M121 124 l4 -3', role: 'ambient' },
    shadow(78, 162, 54),
  ],

  // Tsubone's monocle: she wears it on her right eye when Silva gives her
  // to Killua's escort, episode 140 / chapter 324. No chain, which the
  // sources do not give.
  'tsubone': [
    {
      d: 'M38 71 C26 29 50 12 78 13 Q123 10 119 72 L109 64 L104 46 Q82 60 59 44 L47 67 Z',
    },
    {
      d: 'M48 53 Q51 22 81 19 M58 33 Q86 18 105 36 M61 39 Q88 30 110 46',
      role: 'soft',
    },
    {
      d: 'M41 69 Q27 65 41 85 C41 104 61 119 81 118 Q109 118 117 87 Q132 63 116 71',
    },
    {
      d: 'M38 53 Q17 51 20 73 L9 96 L18 92 L12 121 L33 99 L31 106 L40 88 M121 54 Q140 52 140 74 L151 96 L143 92 L149 121 L129 100 L130 107 L120 91',
    },
    {
      d: 'M84 67 Q96 60 105 66 M50 98 L57 88 M98 93 L105 101 M65 105 Q79 114 94 105',
      role: 'soft',
    },
    {
      d: 'M49 105 L21 120 Q9 134 5 173 M110 105 L139 120 Q150 134 155 173 M49 108 L67 143 L80 120 L94 143 L110 108 M42 114 L34 137 L49 139 L44 151 L68 175 M118 114 L126 137 L111 139 L116 151 L92 175',
    },
    { d: 'M73 135 L80 144 L87 135 M80 144 V176' },
    {
      d: 'M24 128 L40 118 M20 138 L33 129 M18 147 L35 136 M17 156 L38 142',
      role: 'ambient',
    },
    ...moved(MONOCLE, 'translate(19 34) scale(0.52)'),
    shadow(80, 184, 64),
  ],

  // A butler's black jacket from the front, the far half hatched, the tie
  // in tint: Amane wears the Zoldyck butlers' suit and tie when Silva
  // gives her to Killua's escort, episode 140 / chapter 324.
  'amane': [
    { d: 'M64 40 L42 52 L34 168 H126 L118 52 L96 40 M64 40 L80 94 L96 40' },
    { d: 'M64 40 Q80 48 96 40 M80 94 V168', role: 'soft' },
    {
      d: 'M77 48 H83 L84 54 L82 84 L80 88 L78 84 L76 54 Z M76 54 H84',
      role: 'accent',
    },
    { d: `${circle(86, 110, 2)} ${circle(86, 130, 2)}`, role: 'soft' },
    {
      d: 'M98 72 l9 -7 M100 94 l10 -7 M102 116 l10 -7 M102 138 l10 -7 M100 160 l9 -7',
      role: 'ambient',
    },
    { d: 'M42 52 L30 140 M118 52 L130 140', role: 'soft' },
    shadow(80, 186, 50),
  ],

  // The Zoldyck car Hishita drives, side on, its windows in tint and the
  // black body hatched: he waits with it where Killua lands, episode 143 /
  // chapter 329.
  'hishita': [
    { d: 'M14 136 L20 118 L50 112 L66 92 H108 L126 112 L146 118 L148 136 Z' },
    { d: 'M70 96 H86 V112 H58 Z M90 96 H106 L120 112 H90 Z', role: 'accent' },
    { d: `${circle(42, 138, 13)} ${circle(120, 138, 13)}` },
    { d: `${circle(42, 138, 5)} ${circle(120, 138, 5)}`, role: 'soft' },
    { d: 'M86 114 V134 M20 124 H30 M136 122 H146', role: 'soft' },
    {
      d: 'M60 132 l8 -12 M72 132 l8 -12 M96 132 l8 -12 M136 132 l6 -9',
      role: 'ambient',
    },
    shadow(80, 158, 66),
  ],

  // An airship and the banknotes raining from it, the notes in tint: Yasuha
  // wishes to become rich and money falls from the sky, episode 138 /
  // chapter 322.
  'yasuha': [
    { d: ellipse(84, 46, 54, 17) },
    { d: AIRSHIP_FIN, transform: 'translate(0 46)' },
    { d: 'M70 63 H98 L94 72 H74 Z', role: 'soft' },
    {
      d: 'M52 58 l6 -4 M68 62 l6 -4 M100 60 l6 -4 M116 56 l6 -4',
      role: 'ambient',
    },
    { ...BANKNOTE, transform: 'translate(46 96) rotate(-18)' },
    { ...BANKNOTE, transform: 'translate(98 92) rotate(24)' },
    { ...BANKNOTE, transform: 'translate(72 124) rotate(8)' },
    { ...BANKNOTE, transform: 'translate(122 132) rotate(-30)' },
    { ...BANKNOTE, transform: 'translate(36 150) rotate(36)' },
    { ...BANKNOTE, transform: 'translate(92 166) rotate(-10)' },
  ],

  // The airfield from outside its fence: an airship leaving, its envelope in
  // tint, another behind it, a tall block, the terminal and a hangar:
  // Amane and Canary book the airships here, and Killua leaves in one with his
  // sister, episode 142.
  'parasta-airport': [
    {
      d: 'M-2 92 H36 M68 92 H96 M150 92 H162 M-4 178 H164 M-2 132 H98 M136 132 H162',
      role: 'ambient',
    },
    {
      d: 'M89.9 20.4 L113 7.3 L109.7 28.7 L113 51.8 L90.4 38.9 M42.5 47.9 L47 58.4 L68.4 58.4 L73.3 45.4',
    },
    {
      d: 'M14 32 C20.6 8.9 73.4 5.6 106.4 28.7 C76.7 55.1 23.9 55.1 14 32 Z',
      role: 'accent',
    },
    { d: 'M14 32 Q60.2 23.8 106.4 28.7', role: 'soft' },
    { d: 'M138.5 72.8 L149 66.8 L147.5 76.5 L149 87 L138.5 81' },
    {
      d: 'M116.8 84.9 L119 90 L128.8 90 L131 84 M-4 104 H92 V128 M-4 98 H96 V104',
    },
    { d: 'M104 78 C107 67.5 131 66 146 76.5 C132.5 88.5 108.5 88.5 104 78 Z' },
    { d: 'M104 78 Q125 74.2 146 76.5 M41 84 H57 M41 90 H57', role: 'soft' },
    { d: 'M36 98 V78 H62 V98 M36 78 L42 74 H68 V98 M62 78 L68 74' },
    {
      d: 'M4 112 H16 M22 112 H34 M40 112 H52 M58 112 H70 M76 112 H86 M4 120 H16 M22 120 H34 M40 120 H52 M58 120 H70',
      role: 'soft',
    },
    {
      d: 'M98 132 V116.8 C98 94 136 94 136 116.8 V132 Z M117 99.7 L139 92 C152.3 93.9 158 101.5 158 109.1 V124.3 L136 132',
    },
    { d: 'M104.8 132 V116 H129.2 V132 M117 116 V132', role: 'soft' },
    { d: 'M20 146 H70 L58 158 H4 Z M92 144 H146 L154 156 H90 Z', role: 'soft' },
    {
      d: 'M-4 170 H164 M8 162 V182 M36 162 V182 M64 162 V182 M92 162 V182 M120 162 V182 M148 162 V182',
    },
  ],

  // The city's high-rises round the headquarters of the Hunter Association,
  // its emblem on the front in tint, the leaning strokes and the diamond
  // alone at this size: the election is held here,
  // episode 142 / chapter 328.
  'swardani-city': [
    {
      d: 'M36 109.4 L36 58 L56 58 L56 106.3 M34 150 L34 110 L58 110 L58 128.5 M105.5 66 L124 66 L124 112.3 M10 119.5 L10 84 L30 84 L30 150',
    },
    {
      d: 'M36 58 L42 54.4 L62 54.4 L62 106.3 M56 58 L62 54.4 M142 124 L147 121 H163 V147 L158 150 M158 124 L163 121',
      role: 'soft',
    },
    {
      d: 'M42 66 L42 106.3 M48 66 L48 106.3 M147 132 v10 M153 132 v10 M100 116 L107 111.8 H131 V145.8 L124 150 M124 116 L131 111.8',
      role: 'soft',
    },
    {
      d: 'M105.5 65.1 L110 62.4 L130 62.4 L130 87.4 M128.5 147.3 L124 150 M124 66 L130 62.4 M39 118 h14 M39 128 h14 M39 138 h14 M105 124 h14 M105 134 h14 M105 144 h14',
      role: 'soft',
    },
    {
      d: 'M108 74 L120 74 M108 84 L120 84 M108 94 L120 94 M108 104 L120 104 M69 80 L69 128.5 M76 80 L76 128.5 M84 80 L84 128.5 M91 80 L91 128.5',
      role: 'soft',
    },
    {
      d: 'M62 106.3 L62 40 L98 40 L98 128.5 M66 40 L66 22 L94 22 L94 40 M80 22 L80 2',
    },
    {
      d: 'M98 40 L106 35 L106 113 M94 22 L101 18 L101 37 M66 22 L73 18 L101 18 M10 84 L16 80.4 L36 80.4 L36 109.4 M34.5 147.3 L30 150 M30 84 L36 80.4',
      role: 'soft',
    },
    {
      d: 'M73 47 H87 M76 47 L67 74 M84 47 L93 74 M80 52 L84.5 62 L80 73 L75.5 62 Z',
      role: 'accent',
    },
    {
      d: 'M100 52 L104 48 M100 65 L104 61 M100 78 L104 74 M100 91 L104 87 M100 104 L104 100 M101 116 L104 113',
      role: 'ambient',
    },
    {
      d: 'M14 92 L26 92 M14 102 L26 102 M14 112 L26 112 M18.5 122 L26 122 M18.5 132 L26 132',
      role: 'soft',
    },
    {
      d: 'M128 150 L128 147 M128 112.3 L128 88 L146 88 L146 122.2 M56 150 V130 H102 V150 M52 130 H106 M74 150 V138 H86 V150',
    },
    {
      d: 'M128 88 L134 84.4 L152 84.4 L152 121.5 M146 88 L152 84.4 M34 110 L41 105.8 L65 105.8 L65 128.5 M58 110 L65 105.8',
      role: 'soft',
    },
    {
      d: 'M134 96 V140 M140 96 V140 M3 130 v12 M9 130 v12 M-2 122 L3 119 H19 V147 L14 150 M14 122 L19 119',
      role: 'soft',
    },
    {
      d: 'M100 128.5 L100 116 L124 116 L124 150 M-2 150 V122 H14 V150 M142 150 V124 H158 V150',
    },
    { d: 'M-2 150 H162', role: 'ambient' },
    shadow(80, 159, 68),
  ],

  // The tree over the town at its foot: a trunk that flares wide among the
  // roofs and rises past the clouds, its crowns in tiers, in tint: episode 147
  // / chapter 337.
  'world-tree': [
    {
      d: 'M75.2 25.8 C74.9 29.4 74.6 33 74.2 36.6 M72.8 48.8 C72.3 53.4 71.7 57.8 71 62.2 M68.8 75.7 C66.7 87.7 64.4 98.6 62 108 C58 125.2 51.4 138 42.2 147.6 M34.5 154.5 C33.2 155.5 31.9 156.4 30.5 157.3 M124.5 153.7 C111.7 143.6 102.9 129.1 98 108 C95.3 97.1 92.5 84.1 90.2 69.8 M88.1 56.3 C87.5 51.8 86.9 47.2 86.4 42.5 M85.2 30.8 C85.1 29.1 84.9 27.5 84.8 25.8',
    },
    {
      d: 'M82 44 Q84.7 43.5 87.2 42.8 M77 52 Q70 50.7 63.3 48.6 M86 70 Q88.4 70 90.6 69.8 M95.7 69.1 Q96.7 68.8 97.6 68.6 M72 78 Q67.9 77.2 63.9 76 M61.8 75.4 Q60.6 75.1 59.3 74.7',
    },
    {
      d: 'M76 70 C74 98 68 128 54 152 M80 60 C80 92 80 120 76 156 M84 78 C86 106 92 132 106 152',
      role: 'soft',
    },
    {
      d: 'M92 92 l-6 5 M95 104 l-7 5 M98 116 l-8 6 M102 128 l-8 6 M108 140 l-8 6',
      role: 'ambient',
    },
    {
      d: 'M58 20 C55.2 18.3 60.1 10.3 62.8 12 C61.5 9.1 69.8 5.1 71.2 8 C70.5 5 79.3 3 80 6 C80.7 3 89.5 5 88.8 8 C90.2 5.1 98.5 9.1 97.2 12 C99.9 10.3 104.8 18.3 102 20 C103.4 23.8 92.4 27.8 91 24 C90.7 27.8 79.7 26.8 80 23 C80.3 26.8 69.3 27.8 69 24 C67.6 27.8 56.6 23.8 58 20 M82 38 C79.2 36 85 28 87.7 30 C86.3 26.6 96.2 22.6 97.6 26 C96.9 22.4 107.3 20.4 108 24 C108.7 20.4 119.1 22.4 118.4 26 C119.8 22.6 129.7 26.6 128.3 30 C131 28 136.8 36 134 38 C135.4 42.5 122.4 46.5 121 42 C120.7 46.5 107.7 45.5 108 41 C108.3 45.5 95.3 46.5 95 42 C93.6 46.5 80.6 42.5 82 38 M22 44 C19.2 41.9 25.4 33.9 28.2 36 C26.8 32.3 37.4 28.3 38.8 32 C38.1 28.1 49.3 26.1 50 30 C50.7 26.1 61.9 28.1 61.2 32 C62.6 28.3 73.2 32.3 71.8 36 C74.6 33.9 80.8 41.9 78 44 C79.4 48.8 65.4 52.8 64 48 C63.7 52.8 49.7 51.8 50 47 C50.3 51.8 36.3 52.8 36 48 C34.6 52.8 20.6 48.8 22 44 M82 64 C79.2 61.7 85.8 53.7 88.6 56 C87.2 52.1 98.6 48.1 100 52 C99.3 47.9 111.3 45.9 112 50 C112.7 45.9 124.7 47.9 124 52 C125.4 48.1 136.8 52.1 135.4 56 C138.2 53.7 144.8 61.7 142 64 C143.4 69.2 128.4 73.2 127 68 C126.7 73.2 111.7 72.2 112 67 C112.3 72.2 97.3 73.2 97 68 C95.6 73.2 80.6 69.2 82 64 M12 70 C9.2 67.6 16.3 59.6 19 62 C17.7 57.8 29.8 53.8 31.2 58 C30.5 53.6 43.3 51.6 44 56 C44.7 51.6 57.5 53.6 56.8 58 C58.2 53.8 70.3 57.8 69 62 C71.7 59.6 78.8 67.6 76 70 C77.4 75.5 61.4 79.5 60 74 C59.7 79.5 43.7 78.5 44 73 C44.3 78.5 28.3 79.5 28 74 C26.6 79.5 10.6 75.5 12 70',
      role: 'accent',
    },
    {
      d: 'M8 112 C0 112 1.1 101.7 11.5 102.8 C12.6 91.3 29.9 90.2 32.2 101.7 C40.2 97.1 45.9 104 43.7 106.3 C49.4 106.3 49.4 112 44.8 112 Z',
      role: 'ambient',
    },
    {
      d: 'M108 100 C100 100 101.1 89.7 111.5 90.8 C112.6 79.3 129.9 78.2 132.2 89.7 C140.2 85.1 146 92 143.7 94.3 C149.4 94.3 149.4 100 144.8 100 Z',
      role: 'ambient',
    },
    { d: 'M2 160 V150 L8.5 143 L15 150 V160' },
    { d: 'M18 160 V146 L24.5 139 L31 146 V160' },
    { d: 'M34 160 V152 L40.5 145 L47 152 V160' },
    { d: 'M108 160 V152 L114.5 145 L121 152 V160' },
    { d: 'M124 160 V146 L130.5 139 L137 146 V160' },
    { d: 'M142 160 V150 L148.5 143 L155 150 V160' },
    { d: 'M-2 160 H162', role: 'ambient' },
    shadow(80, 168, 66),
  ],
} satisfies Drawings

/** The Election records' later stages, each with its true chapter pin. */
export const electionRedrawn: Redrawings = {
  'gotoh': [
    // The same stack of coins, the coin that stood beside it laid flat in
    // front and two more scattered: Hisoka kills him in the woods,
    // episode 142 / chapter 327. No cards and no wound.
    {
      episode: 142,
      chapter: 327,
      value: [
        ...GOTOH_STACK,
        ...moved(
          GOTOH_COIN,
          'translate(96 166) scale(1 0.32) translate(-82 -74)',
        ),
        {
          d: `${ellipse(34, 166, 10, 3.5)} ${ellipse(134, 160, 9, 3)}`,
          role: 'soft',
        },
        shadow(78, 181, 48),
      ],
    },
  ],
  'bushidora-ambitious': [
    // The same cap fallen on its side on the ground: he goes after Illumi
    // himself and is killed, reported in episode 143 / chapter 329.
    {
      episode: 143,
      chapter: 329,
      value: [
        ...moved(
          BUSHIDORA_CAP,
          'translate(84 120) rotate(64) scale(0.74) translate(-84 -100)',
        ),
        GROUND,
      ],
    },
  ],
  'teradein-neutral': [
    // The same tie lying loose on the floor, its knot undone: Hisoka kills
    // him in his office, episode 143 / chapter 330.
    {
      episode: 143,
      chapter: 330,
      value: [
        ...moved(
          TERADEIN_TIE,
          'translate(80 138) rotate(-76) translate(-80 -110)',
        ),
        GROUND,
      ],
    },
  ],
  'tsubone': [
    // Rider's High: she turns into a motorbike that Amane and Canary ride on
    // their own aura, episode 142 / chapter 328, the headlamp in tint. The
    // glider of episode 143 is a later shape of the same ability.
    { episode: 142, chapter: 328, value: MOTORBIKE },
  ],
}
