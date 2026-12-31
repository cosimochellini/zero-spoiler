import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import {
  circle,
  dots,
  ellipse,
  house,
  SEA,
  shadow,
  star,
  wave,
} from '~/lib/svg/primitives'

// Chopper's antlers at Drum (83). The helmets sit at different heights.
const CHOPPER_ANTLER =
  'M36 93 C27 90 23 84 23 77 Q24 71 30 63 C34 57 28 53 24 58 L20 63 Q18 57 22 47 C25 39 17 37 14 44 Q11 51 12 59 L8 55 C4 51 0 57 4 62 L13 73 Q14 80 17 86 L10 84 C3 82 2 89 8 92 L25 98 Q30 102 36 103'
const CHOPPER_ANTLERS: Stroke[] = [
  { d: CHOPPER_ANTLER },
  { d: CHOPPER_ANTLER, transform: 'translate(160 0) scale(-1 1)' },
]
const CHOPPER_EARS: Stroke[] = [
  {
    d: 'M36 110 Q26 103 11 106 Q16 123 32 121 M124 110 Q134 103 149 106 Q144 123 128 121',
  },
  { d: 'M23 113 L30 116 M137 113 L130 116', role: 'soft' },
]
const CHOPPER_BRIM =
  'M36 119 Q80 102 124 119 Q134 123 131 133 Q80 118 29 133 Q26 123 36 119 Z'
const CHOPPER_CROSS =
  'M64 74 L70 68 L80 78 L90 68 L96 74 L86 84 L96 94 L90 100 L80 90 L70 100 L64 94 L74 84 Z'

/**
 * Ace's hat, in his first drawing under the flame and again from 483, when
 * the flame is gone and the hat itself takes his colour.
 */
const ACE_HAT: Stroke[] = [
  {
    d: 'M44 97 C19 88 1 92 11 109 C31 146 129 146 149 109 C159 92 141 88 116 97 M11 109 C41 130 119 130 149 109',
  },
  {
    d: 'M44 101 Q44 67 57 50 Q61 44 72 51 Q80 56 88 51 Q99 44 103 50 Q116 67 116 101',
    role: 'soft',
  },
  {
    d: 'M59 55 Q69 67 64 75 M101 55 Q91 67 96 75 M49 91 Q80 105 111 91',
    role: 'soft',
  },
  {
    d: 'M44 101 Q80 115 116 101 M17 102 Q26 98 39 103 M121 103 Q134 98 143 102',
    role: 'soft',
  },
  {
    d: 'M31 127 l4 -7 M44 132 l4 -8 M60 135 l3 -10 M79 137 l2 -10 M98 135 l-1 -9 M116 132 l-3 -8 M130 127 l-4 -7',
    role: 'ambient',
  },
  { d: 'M105 59 l-4 5 M109 68 l-5 5 M111 77 l-4 5', role: 'ambient' },
  { d: `${circle(67, 83, 12)} ${circle(93, 83, 12)}`, role: 'soft' },
  {
    d: `${dots([
      [63, 80],
      [71, 80],
      [89, 80],
      [97, 80],
    ])} M60 85 Q67 95 74 85 M86 90 Q93 80 100 90`,
    role: 'soft',
  },
  {
    d: `${circle(47, 97, 4)} ${circle(56, 100, 4)} ${circle(65, 102, 4)} ${circle(75, 103, 4)} ${circle(85, 103, 4)} ${circle(95, 102, 4)} ${circle(104, 100, 4)} ${circle(113, 97, 4)}`,
    role: 'soft',
  },
]

/**
 * The cap of the two years, from 517: every hat Chopper wears over it or
 * swaps it for comes back to it.
 */
const CHOPPER_DOME: Stroke = {
  d: 'M36 119 C32 74 52 48 80 48 C108 48 128 74 124 119',
}
const CHOPPER_CAP_DETAILS: Stroke[] = [
  { d: circle(80, 90, 18) },
  {
    d: CHOPPER_CROSS,
    transform: 'translate(24 31.2) scale(0.7)',
    role: 'accent',
  },
  { d: CHOPPER_BRIM },
  { d: 'M40 130 Q37 142 44 154 M120 130 Q123 142 116 154' },
  { d: 'M39 154 l9 -3 l3 9 l-9 3z M121 154 l-9 -3 l-3 9 l9 3z', role: 'soft' },
  ...CHOPPER_ANTLERS,
  ...CHOPPER_EARS,
]
const CHOPPER_SHADOW = shadow(80, 176, 44)
const CHOPPER_CAP: Stroke[] = [
  CHOPPER_DOME,
  {
    d: (
      [
        [52, 103],
        [54, 88],
        [60, 75],
        [69, 66],
        [80, 63],
        [91, 66],
        [100, 75],
        [106, 88],
        [108, 103],
      ] satisfies [number, number][]
    )
      .map(([x, y]) => circle(x, y, 1.8))
      .join(' '),
    role: 'soft',
  },
  ...CHOPPER_CAP_DETAILS,
  {
    d: 'M104 56 l-5 6 M113 66 l-6 7 M119 78 l-6 7 M123 91 l-5 7 M124 104 l-4 6',
    role: 'ambient',
  },
  CHOPPER_SHADOW,
]

/** Ace's hat without its flame, the outline in his colour: from 483 on. */
const ACE_HAT_OUT: Stroke[] = ACE_HAT.map((stroke): Stroke => {
  // The outline of the hat takes the accent the flame had.
  return stroke.role === undefined ? { ...stroke, role: 'accent' } : stroke
})

/**
 * A bat's wing, root at 0 0, spread up and to the left: the giants turned
 * demon (1180), and Gunko while Im possesses her (`elbafRedrawn`).
 */
export const BAT_WING: Stroke[] = [
  {
    d: 'M0 0 Q-10 -30 -26 -66 l2 -8 M-26 -66 L-62 -60 Q-46 -46 -74 -30 Q-50 -18 -66 0 Q-40 -6 -40 14 Q-14 -2 0 0',
  },
  { d: 'M-26 -66 L-74 -30 M-26 -66 L-66 0 M-26 -66 L-40 14', role: 'soft' },
  { d: 'M-44 -42 l-6 5 M-48 -30 l-6 5 M-50 -18 l-6 5', role: 'ambient' },
]

/** Mr. 13's left clam shell: its ribs, the claws on its lip, its hinge. */
const CLAWED_SHELL: Stroke[] = [
  {
    d: 'M52 154 L20 108 Q22 96 30 90 Q34 80 44 78 Q52 70 62 72 Q72 68 84 74 L52 154',
  },
  {
    d: 'M52 154 L28 98 M52 154 L40 84 M52 154 L54 76 M52 154 L68 74',
    role: 'soft',
  },
  {
    d: 'M22 102 l-7 -4 l9 -2 M30 90 l-5 -6 l8 -1 M44 78 l-2 -8 l7 3 M62 72 l1 -8 l6 5 M80 72 l4 -7 l3 7',
  },
  { d: 'M44 146 L36 162 L52 160 L68 162 L60 146' },
]

/** A falcon's feather, drawn about its centre, quill down: Pell's, from 125. */
const FEATHER =
  'M0 -14 C7 -8 7 6 0 12 C-7 6 -7 -8 0 -14 M0 -10 V18 M0 -2 l-4 -4 M0 4 l4 -4'

/** Dalton's bison foreleg in 3/4: the plated bracer round the upper forearm, the shaggy black fur running down to the fetlock tuft, and the cloven hoof. */
const DALTON_FORELEG: Stroke[] = [
  {
    d: 'M100 34 Q124 41 148 34 M100 34 V37.5 Q124 44.5 148 37.5 V34 M100 37.5 V58 Q124 65 148 58 V37.5 M118 42.2 V62',
  },
  {
    d: 'M102 -2 L100 6 L103 8 L101 18 L104 20 L102 33 M146 -2 L148 6 L145 8 L147 18 L144 20 L146 33 M103 63 L101 76 L103 78 L101 88 L104 90 L103 100 L106 102 L106 112 L109 114 L110 124 L112 126 L113 140 L108 150 L113 148 L116 158 L120 150 L124 159 L128 150 L132 158 L136 149 L143 151 L139 140 L140 126 L142 124 L142 114 L145 112 L144 102 L147 100 L146 90 L149 88 L147 78 L149 76 L145 63',
  },
  { d: 'M112 80 q-2 12 0 24 M120 78 q-1 14 1 28', role: 'soft' },
  {
    d: 'M134 84 l8 -4 M135 98 l7 -3.5 M134 112 l6 -3 M134 14 l7 -3.5',
    role: 'ambient',
  },
  {
    d: 'M114 154 C110 162 104 170 100 176 Q113 182 127.5 178.5 L129 174 L130.5 178.5 Q141 180 148 174 C145 166 142 160 139 154 M129 174 C129 168 128 162 127 157',
  },
  {
    d: 'M101.5 172 Q114 177.5 127 174.5 M131 174.5 Q141 176 146.5 170.5',
    role: 'soft',
  },
]

/** The wrist wraps, the black-furred hand and the four claws of Chaka's jackal paw, closed in a fist. */
const CHAKA_PAW: Stroke[] = [
  { d: `${ellipse(120, 40, 18, 5)} M102 40 V66 A18 5 0 0 0 138 66 V40` },
  {
    d: 'M103 69 L99 78 L102 80 L97 92 L100 94 L95 106 L97 118 C92 128 92 142 96 150 Q101.5 158 107 150 Q112.5 158 118 150 Q123.5 158 129 150 Q134.5 158 140 150 C146 142 146 128 143 118 L145 106 L140 94 L143 92 L138 80 L141 78 L137 69 M99.5 154 C99 162 100.5 169 103.5 175 C104.5 168 104.5 161 103.5 155 M110.5 154 C110 162 111.5 169 114.5 175 C115.5 168 115.5 161 114.5 155 M121.5 154 C121 162 122.5 169 125.5 175 C126.5 168 126.5 161 125.5 155 M132.5 154 C132 162 133.5 169 136.5 175 C137.5 168 137.5 161 136.5 155',
  },
  {
    d: 'M102 50 L138 43 M102 59 L138 52 M102 66 L138 61 M96 124 Q120 132 144 124 M107 150 V131 M118 150 V132.5 M129 150 V131',
    role: 'soft',
  },
  {
    d: 'M130 82 l7 -3 M132 96 l7 -3 M134 110 l7 -3 M136 134 l6 -3 M136 144 l5 -2.5',
    role: 'ambient',
  },
]

/** One of Pell's falcon wings, spread and seen from below: the pointed flight feathers barred dark and light. */
const PELL_WING: Stroke[] = [
  {
    d: 'M30 106 C18 90 16 68 26 50 C36 32 60 18 96 8 L88 22 L98 26 L86 38 L96 44 L82 52 L90 60 L74 66 L80 74 L64 80 L66 88 L52 92 L50 100 L38 102 C35 105 33 106 30 106 Z',
  },
  { d: 'M38 100 C30 84 30 66 40 52 C50 40 66 28 88 20', role: 'soft' },
  {
    d: 'M84 32 l-3 5 M76 46 l-3 5 M68 58 l-3 5 M60 70 l-3 5 M50 82 l-3 5 M42 92 l-3 5 M76 28 l-3 5 M68 40 l-3 5 M60 52 l-3 5 M51 64 l-3 5 M43 76 l-3 5',
    role: 'ambient',
  },
]

/** One strip of sticking plaster, drawn about its centre: Igaram's, from 111. */
const PLASTER =
  'M-16 -3.5 H16 A3.5 3.5 0 0 1 16 3.5 H-16 A3.5 3.5 0 0 1 -16 -3.5 Z'

/** The Spiders Cafe counter in 3/4 with Paula's bandanna laid over its edge and her glass of tea. */
const DOUBLEFINGER_CAFE: Stroke[] = [
  {
    d: 'M4 122 H20 M96 122 H156 M20 104 H146 M4 122 L20 104 M156 122 L146 104',
  },
  { d: 'M4 122 V136 H29 M87 136 H156 V122' },
  {
    d: 'M100 128 l6 -6 M116 130 l6 -6 M132 130 l6 -6 M148 130 l6 -6',
    role: 'ambient',
  },
  { d: 'M104 116 V66 M128 116 V66 M104 116 Q116 121 128 116' },
  { d: ellipse(116, 66, 12, 3.5) },
  { d: 'M104.5 84 Q116 88 127.5 84', role: 'soft' },
  { d: 'M122 92 l4 -3 M122 102 l4 -3 M122 112 l4 -3', role: 'ambient' },
  { d: 'M130 118 q8 3 16 0', role: 'ambient', dashed: true },
  { d: 'M134 58 l6 -6 M138 66 l8 -2', role: 'soft' },
  {
    d: 'M20 122 L22 117 C30 110 44 106 60 108 C74 106 86 110 96 115 L96 122 M20 122 C30 140 46 160 60 174 C70 160 84 140 96 122',
  },
  { d: 'M20 122 Q58 127 96 122 M60 174 q-2 4 2 6', role: 'soft' },
  { d: 'M84 138 l6 -4 M78 148 l6 -4 M72 158 l5 -4', role: 'ambient' },
]

/** The diamonds on Paula's bandanna. */
const DOUBLEFINGER_DIAMONDS =
  'M31.5 112 l4.5 -4.5 l4.5 4.5 l-4.5 4.5 Z M53.5 111 l4.5 -4.5 l4.5 4.5 l-4.5 4.5 Z M75.5 113 l4.5 -4.5 l4.5 4.5 l-4.5 4.5 Z M35 133 l5 -5 l5 5 l-5 5 Z M55 134 l5 -5 l5 5 l-5 5 Z M75 133 l5 -5 l5 5 l-5 5 Z M45 149 l5 -5 l5 5 l-5 5 Z M65 149 l5 -5 l5 5 l-5 5 Z M56 163 l4 -4 l4 4 l-4 4 Z'

/** Miss Merry Christmas's fir-tree necktie, turned a little to show the back of each tier. */
const MERRY_CHRISTMAS_TIE: Stroke[] = [
  { d: 'M48 14 L62 22 L76 14', role: 'soft' },
  { d: 'M54 22 H70 L67 34 H57 Z' },
  {
    d: 'M57 34 L44 68 H52 L36 102 H46 L28 138 L62 150 L96 138 L78 102 H88 L72 68 H80 L67 34',
  },
  {
    d: 'M80 68 l3 4 H74 M88 102 l3 4 H80 M96 138 l3 4 L64 154 L62 150',
    role: 'soft',
  },
  { d: 'M62 36 C66 70 58 110 62 148', role: 'soft' },
  { d: 'M76 84 l5 -3 M84 118 l5 -3 M88 132 l5 -3', role: 'ambient' },
]

/** The red baubles on her tie. */
const MERRY_CHRISTMAS_BAUBLES = `${circle(58, 56, 3)} ${circle(66, 84, 3)} ${circle(48, 92, 3)} ${circle(74, 120, 3)} ${circle(52, 126, 3)} ${circle(80, 100, 3)}`

/** Her purple-lensed sunglasses, folded, at the foot of the tie, and the floor. */
const MERRY_CHRISTMAS_GLASSES: Stroke[] = [
  {
    d: 'M34 172 a12 8 -8 1 0 23.8 -3.3 a12 8 -8 1 0 -23.8 3.3 M66 167.6 a12 8 -8 1 0 23.8 -3.3 a12 8 -8 1 0 -23.8 3.3',
  },
  { d: 'M57.8 168.7 Q62 164 66 167.6 M34 172 L26 162 M89.8 164.3 L92 154' },
  {
    d: 'M40 174 l7 -7 M47 176 l7 -7 M72 170 l7 -7 M79 171 l7 -7',
    role: 'ambient',
  },
  { d: 'M4 182 H156', role: 'ambient' },
]

/** Where the golden crocodile lies, shrunk onto the roof of Rain Dinners. */
const RAIN_DINNERS_ROOF = 'translate(10 21) scale(0.8)'

/** The end and the filter line of Hina's cigarette. */
const HINA_CIGARETTE: Stroke[] = [
  { d: 'M20 98 A6 3 -24 0 0 26 110', role: 'soft' },
  { d: 'M42 88 L48 100', role: 'soft' },
]

/** The burning end of her cigarette. */
const HINA_EMBER = 'M118 54 A6 3 -24 0 1 124 66 A6 3 -24 0 1 118 54'

/** The ash, the smoke and the blockade fleet on the sea behind. */
const HINA_SMOKE_AND_FLEET: Stroke[] = [
  { d: 'M106 62 l4 6 M96 66 l4 6', role: 'soft' },
  {
    d: 'M124 52 C118 40 130 34 124 22 C120 14 128 8 126 0',
    role: 'ambient',
    dashed: true,
  },
  { d: 'M90 132 C96 146 100 152 106 152 H144 L152 138 H96 M90 132 L96 138' },
  { d: 'M122 135 V96 M108 102 Q122 97 136 102 V124 Q122 119 108 124 Z' },
  {
    d: 'M136 146 l4 -5 M126 148 l4 -5 M116 148 l4 -5 M130 106 l4 -3 M130 116 l4 -3',
    role: 'ambient',
  },
  {
    d: 'M10 140 H44 L40 148 H14 Z M27 140 V114 M19 118 H35 V132 H19 Z M52 144 H82 L78 151 H56 Z M67 144 V122 M60 125 H74 V137 H60 Z',
    role: 'ambient',
  },
  ...SEA.slice(1),
]

const ROBIN_FLOWER: Stroke[] = [
  {
    d: 'M80 161C52 149 79 133 80 154C85 131 107 150 87 159C112 158 101 184 84 167C95 189 67 194 76 168C56 187 45 159 73 161Z',
    role: 'accent',
  },
]

const ROBIN_JAW: Stroke[] = [
  { d: 'M47 91L54 117Q59 129 80 140Q105 127 108 114L113 91' },
  { d: 'M61 132L59 145M99 132L101 145', role: 'soft' },
]

const BENTHAM: Stroke[] = [
  { d: 'M37 82Q29 22 80 20Q131 22 123 82L106 70H54Z' },
  {
    d: 'M50 64L55 43M64 61L67 37M79 61V33M94 61L92 37M109 63L105 42',
    role: 'soft',
  },
  { d: 'M43 81Q49 119 80 138Q111 119 117 81' },
  {
    d: 'M51 79L68 90L56 86L64 105L49 94M109 79L92 90L104 86L96 105L111 94',
    role: 'accent',
  },
  {
    d: 'M34 159C10 141 12 109 23 98Q31 88 40 104L29 106Q20 118 46 145M126 159C150 141 148 109 137 98Q129 88 120 104L131 106Q140 118 114 145',
  },
  {
    d: 'M37 150L49 133L63 150L80 140L96 150L111 133L123 150L103 159L111 173L84 165L71 178L54 162L38 169Z',
  },
]

const BENTHAM_SLIPPER: Stroke[] = [
  { d: 'M37 152Q52 127 93 145L117 156Q134 170 100 173H39Q22 172 37 152Z' },
  { d: 'M38 153Q62 166 119 162M52 144L79 161L95 146' },
]

const NEFERTARI_COBRA_HEAD: Stroke[] = [
  {
    d: 'M38 131Q2 126 21 99Q4 84 25 65Q12 37 40 34Q45 9 73 18Q95 3 114 28Q148 25 135 63Q158 79 134 99Q152 129 121 132',
  },
  { d: 'M33 87Q46 69 44 45Q68 57 84 37Q100 56 114 49L127 86' },
  { d: 'M40 77L48 109L63 123M120 77L113 110L97 123M77 72L70 94L83 97' },
  {
    d: 'M47 106Q68 118 79 110Q91 119 113 106L92 142H68ZM69 143V151H91V143M73 151L65 170L91 176L87 152',
    role: 'accent',
  },
  {
    d: 'M48 113L43 136L9 155L33 159L29 175L63 155M112 113L117 136L150 155L129 160L135 176L98 156',
  },
  {
    d: 'M36 42Q22 51 35 65M114 34Q134 41 125 55M57 64L69 62M87 61L101 64M51 85L62 80M96 80L107 85M59 117L70 134M71 122L77 136M89 122L85 136M74 160L79 167',
    role: 'soft',
  },
]

// Number three topknot, combed hair and narrow glasses.
const MR_3_HEAD: Stroke[] = [
  {
    d: 'M74 69Q103 49 77 44Q47 39 64 29Q88 34 85 21Q81 10 60 22Q65 1 87 10Q105 18 89 34Q116 52 84 70Z',
    role: 'accent',
  },
  {
    d: 'M42 117Q15 68 76 68Q145 61 117 118L108 87Q78 98 50 86ZM42 117L54 150L80 170L107 149L118 114',
  },
  {
    d: 'M42 106L74 110Q73 129 51 121ZM86 110L118 106L109 121Q86 129 86 110ZM74 112H86M56 112L63 117M102 112L96 117',
  },
  { d: 'M78 118L69 133L84 130' },
  {
    d: 'M43 90L60 76M52 80L64 74M63 84L75 75M81 85L91 74M98 82L106 77',
    role: 'ambient',
  },
]

/** The drawings of the records filed in the alabasta stretch of the route. */
export const alabastaArt = {
  // The current climbs through the gate to the saddle above Twin Cape (62).
  'reverse-mountain': [
    {
      d: 'M5 148 L22 89 L34 78 L49 25 L73 51 L100 30 L120 91 M39 61 L50 49 L55 57 M90 54 L99 46 L108 60',
    },
    {
      d: 'M54 111 Q67 76 69 54 M92 111 Q79 76 77 54 M50 123 L35 151 M96 123 L111 151',
      role: 'accent',
    },
    { d: 'M68 98 l5 -7 5 7  M63 144 l10 -12 10 12' },
    { d: 'M36 111 H110 L104 122 H42 Z M26 148 L42 122 M120 148 L104 122' },
    {
      d: 'M123 149 L129 105 H145 L151 149 M124 105 H150 M129 104 V89 H145 V104 M123 89 L137 76 L151 89 Z M127 124 L147 116',
    },
    {
      d: 'M125 68 l-6 -9 M142 64 l4 -12 M151 73 l6 -4 M11 149 H23 M124 149 H155',
      role: 'ambient',
    },
    ...SEA.slice(1),
  ],

  // The two lighthouses at the foot of Reverse Mountain, seen from the
  // Grand Line: the cliff of the Red Line cut by the channel the sea comes
  // down, a cape on either side, the near lighthouse in 3/4 with its lamp
  // room in the accent and the far one small across the water (62).
  'twin-cape': [
    { d: 'M-4 40 H56 L66 74 M94 74 L104 40 H164' },
    {
      d: 'M8 44 v14 M20 44 v20 M32 44 v12 M44 44 v18 M116 44 v16 M128 44 v12 M140 44 v20 M152 44 v14',
      role: 'ambient',
    },
    { d: 'M66 74 L62 124 M94 74 L98 124', role: 'soft' },
    {
      d: 'M72 84 l3 10 M84 80 l2 12 M78 100 l2 10 M88 104 l1 10 M74 112 l1 8',
      role: 'ambient',
    },
    {
      d: 'M-4 150 V124 Q24 112 52 120 L62 124 L66 150 M164 150 V126 Q138 114 108 122 L98 124 L94 150',
    },
    { d: 'M20 118 L24 70 H38 L42 118' },
    { d: 'M22.6 102 H39.4 M23.8 86 H38.2 M29 118 v-10 h5 v10', role: 'soft' },
    { d: 'M20 70 H42 M24 70 V58 H38 V70 M22 58 L31 50 L40 58', role: 'accent' },
    {
      d: 'M38 110 l3 -2 M38.5 96 l3 -2 M37.8 82 l3 -2 M2 132 l6 -4 M150 134 l6 -4',
      role: 'ambient',
    },
    {
      d: 'M126 120 L128 96 H136 L138 120 M125 96 H139 M128 96 V89 H136 V96 M126.5 89 L132 84 L137.5 89',
    },
    ...SEA,
  ],

  // The scarred forehead at Reverse Mountain (62), before Luffy paints it.
  'laboon': [
    {
      d: 'M18 153C13 97 24 48 78 46Q138 42 150 102Q158 131 126 146L119 156M20 141Q68 120 149 128M37 139Q27 163 4 149L17 132',
    },
    {
      d: 'M49 108A13 13 0 1 0 75 108A13 13 0 1 0 49 108ZM56 109A6 6 0 1 0 68 109A6 6 0 1 0 56 109ZM86 45Q87 12 50 21Q73 1 89 26Q107 3 129 23Q100 14 95 46',
    },
    {
      d: 'M74 60L121 111M93 55L138 99M122 69L87 97M137 86L111 112M69 84L98 62',
      role: 'accent',
    },
    { d: 'M34 100L44 83M32 89L41 74M115 28L122 33M54 33L60 28', role: 'soft' },
    ...SEA,
  ],

  // Petals and a forked beard at Twin Cape.
  'crocus': [
    {
      d: 'M43 101Q3 105 6 76Q15 69 34 80Q3 60 15 33Q31 34 47 58Q23 15 51 9Q66 19 65 41M94 41Q92 20 109 9Q136 15 113 58Q129 34 145 33Q156 60 126 80Q145 69 154 76Q157 105 118 101',
      role: 'accent',
    },
    {
      d: 'M37 81Q42 35 80 37Q120 34 123 81M39 92L46 120L35 155L54 148L57 177L80 141L103 177L106 148L125 155L115 120L121 93',
    },
    {
      d: `${circle(57, 85, 17)} ${circle(103, 85, 17)} M74 84H86M41 81L30 78M119 81L129 78`,
    },
    {
      d: 'M47 82L66 86M94 86L113 82M80 87L70 107H90M59 117L102 116Q81 139 59 117Z',
    },
    {
      d: 'M60 57Q80 52 102 57M58 129L48 141M103 130L112 141M69 134L62 157M91 134L99 157',
      role: 'soft',
    },
    {
      d: 'M18 85L28 91M23 51L32 64M45 24L53 39M115 23L107 39M135 51L128 64M142 85L132 91',
      role: 'ambient',
    },
    shadow(80, 188, 48),
  ],

  // His crown in 3/4, its points rising off the band, and the bazooka he
  // turns on the whale from inside its stomach (62).
  'mr-9': [
    { d: 'M30 96 L34 62 L44 80 L56 56 L68 80 L78 62 L82 96', role: 'accent' },
    { d: 'M30 96 Q56 106 82 96 M30 96 Q56 88 82 96', role: 'accent' },
    { d: 'M32 88 Q56 96 80 88', role: 'soft' },
    {
      d: dots([
        [34, 62],
        [56, 56],
        [78, 62],
      ]),
    },
    {
      d: 'M18.4 159.7 L134.4 109.7 M25.6 176.3 L141.6 126.3 M18.4 159.7 L25.6 176.3',
    },
    {
      d: 'M134.4 109.7 A9.8 4 66.7 1 1 141.6 126.3 A9.8 4 66.7 1 1 134.4 109.7',
    },
    { d: 'M35.8 152.2 L43 168.8 M111.2 119.7 L118.4 136.3', role: 'soft' },
    { d: 'M72 156.3 l4 14 h9 l-2 -17.5' },
    { d: 'M82.2 132.2 l-3 -8 h10 l2 6' },
    {
      d: 'M50 166 l2 6 M70 157 l2 6 M96 146 l2 6 M118 137 l2 6',
      role: 'ambient',
    },
    shadow(82, 188, 52),
  ],

  // The cactus-shaped peaks above the port and its banquet table.
  'whisky-peak-arc': [
    {
      d: 'M43 112 V93 H30 Q9 93 9 73 V58 a9 9 0 0 1 18 0 V69 Q27 76 34 76 H43 V43 a16 16 0 0 1 32 0 V60 H82 Q88 60 88 53 V46 a8 8 0 0 1 16 0 V55 Q104 78 82 78 H75 V120 M110 100 V89 a11 11 0 0 1 22 0 V101 h5 q4 0 4 -5 v-8 a7 7 0 0 1 14 0 v10 q0 16 -17 16 h-6',
    },
    {
      d: 'M55 44 V66 M63 81 V98 M43 54 l-7 -4 M75 40 l6 -5 M55 27 l-2 -9 M117 78 l-2 -8 M132 86 l7 -6',
      role: 'ambient',
    },
    {
      d: 'M7 138 H149 M7 138 V118 L23 104 L39 118 V138 M48 138 V123 L57 115 L66 123 V138 M83 138 V110 L99 95 L115 110 V138 M124 138 V128 L136 119 L149 128 V138 M23 124 v14 M99 117 v9',
    },
    {
      d: 'M15 148 H145 M27 148 V167 M133 148 V167 M53 148 l-14 14 M107 148 l14 14',
      role: 'accent',
    },
    ...SEA.slice(2),
  ],

  // The curls and high collar of his Whisky Peak disguise (64).
  'igaram': [
    {
      d: 'M35 71Q7 57 31 32Q48 12 79 19Q123 9 140 43Q148 66 126 72M43 63L53 120L78 143L108 122L116 63M35 65Q69 61 80 31Q92 61 127 66',
    },
    {
      d: 'M50 75L70 82L55 84M91 82L110 75L104 84M72 98a8 7 0 1 0 16 0a8 7 0 1 0 -16 0M62 115Q78 111 97 115',
    },
    {
      d: 'M28 66C1 68 6 111 32 102C54 95 36 69 25 83Q19 92 30 93M28 104C5 104 9 137 30 137C55 136 51 109 32 114Q21 118 32 127M132 66C159 68 154 111 128 102C106 95 124 69 135 83Q141 92 130 93M132 104C155 104 151 137 130 137C105 136 109 109 128 114Q139 118 128 127',
      role: 'accent',
    },
    {
      d: 'M45 134L73 154L51 174L33 141ZM115 134L87 154L109 174L127 141ZM70 161H90V173H70Z',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // A wine barrel from the banquet with her tankard on the lid, the fizz of
  // the sparkling tea she drank all night, and the nun's veil she pulls off
  // once the pirates are asleep (64).
  'miss-monday': [
    { d: ellipse(72, 96, 30, 8) },
    { d: 'M42 96 C35 122 35 144 42 168 M102 96 C109 122 109 144 102 168' },
    { d: 'M42 168 Q72 180 102 168' },
    { d: 'M38 116 Q72 126 106 116 M38 150 Q72 160 106 150', role: 'soft' },
    {
      d: 'M60 104 C57 128 57 150 60 175 M86 104 C89 128 89 150 86 175',
      role: 'soft',
    },
    { d: 'M99 128 l6 -4 M99 140 l6 -4', role: 'ambient' },
    { d: 'M52 92 V64 H76 V92' },
    { d: ellipse(64, 64, 12, 3.5) },
    { d: 'M76 70 q11 0 11 9 q0 8 -11 8' },
    {
      d: dots([
        [60, 52],
        [67, 46],
        [62, 38],
      ]),
      role: 'soft',
    },
    {
      d: 'M90 90 C104 84 120 94 122 112 C124 132 116 150 124 166 L110 170 C104 150 110 124 96 102',
      role: 'accent',
    },
    { d: 'M112 100 C117 120 112 142 116 162', role: 'soft' },
    shadow(80, 188, 46),
  ],

  // The cap and goggles at Whisky Peak (65). The band goes around his wing at 92.
  'karoo': [
    {
      d: 'M26 76Q27 20 80 20Q134 20 134 76L141 136L121 143L117 107M26 76L17 138L35 143L42 107M33 87H50Q68 78 88 99L134 111Q161 112 152 125Q143 135 102 132L77 128L60 114L49 122L42 108',
    },
    {
      d: 'M51 97Q82 90 66 119M74 107L82 125M84 114Q115 126 152 121M47 122L40 169M91 133L95 168M41 63Q44 86 55 76L56 64M88 64L89 79Q100 87 101 68',
    },
    {
      d: 'M27 49Q32 29 65 39L67 60Q32 72 27 49ZM81 39Q117 30 122 48Q117 69 80 60ZM66 45H81M122 47L133 50',
      role: 'accent',
    },
    {
      d: 'M36 51L49 42M90 53L104 42M71 19Q61 5 80 6Q95 9 87 19M27 144L20 165M133 142L139 162',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // A cactus-shaped rock under the moon, its ribs running round the column
  // and the far side hatched, grave crosses standing on its top and its
  // arms, and the flat-roofed houses of the town at its foot (64).
  'whisky-peak': [
    { d: 'M62 150 V62 a20 20 0 0 1 40 0 V150' },
    { d: 'M76 44 Q73 96 75 150 M90 44 Q92 96 90 150', role: 'soft' },
    {
      d: 'M96 74 l6 -3 M96 92 l6 -3 M96 110 l6 -3 M96 128 l6 -3',
      role: 'ambient',
    },
    { d: 'M62 124 H40 a8 8 0 0 1 -8 -8 V88 a8 8 0 0 1 16 0 V108 H62' },
    { d: 'M102 108 H124 a8 8 0 0 0 8 -8 V74 a8 8 0 0 0 -16 0 V92 H102' },
    {
      d: 'M72 44 V28 M67 33 H77 M82 40 V22 M77 27 H87 M92 44 V28 M87 33 H97 M40 81 V66 M35 71 H45 M124 67 V52 M119 57 H129',
      role: 'accent',
    },
    {
      d: 'M6 150 V132 H30 V150 M30 150 V140 H46 V150 M112 150 V128 H136 V150 M136 150 V138 H150 V150',
    },
    {
      d: 'M12 138 h6 v6 h-6 z M120 134 h6 v6 h-6 z M36 144 h4 M142 144 h4 M30 136 h-3 M112 134 h-3',
      role: 'soft',
    },
    { d: circle(140, 26, 10), role: 'ambient' },
    { d: 'M4 150 H156', role: 'ambient' },
    ...SEA.slice(1),
  ],

  // A hand at the moment of the flick, out of a coat cuff seen open: the
  // thumb just let go and the finger snapped out, the curled fingers and the
  // underside hatched, and the pellet it sent flying, then going off: the
  // Nose Fancy Cannon he uses on Zoro at Whisky Peak (65).
  'mr-5': [
    { d: 'M4 170 L36 136 M22 188 L54 154' },
    { d: 'M36 136 C46 136 56 146 54 154' },
    { d: 'M36 136 C34 146 44 156 54 154', role: 'soft' },
    { d: 'M44 140 L62 122 M52 150 L74 132' },
    {
      d: 'M62 122 C64 108 78 100 92 102 L124 86 C130 83 134 90 128 94 L102 108 C108 112 108 122 102 128 C96 134 84 136 74 132',
    },
    { d: 'M92 102 C94 92 104 90 108 96 L104 106' },
    {
      d: 'M84 132 q4 -8 12 -8 M92 134 q4 -6 10 -6 M78 128 q4 -9 12 -10',
      role: 'soft',
    },
    { d: 'M66 126 l6 -5 M70 132 l6 -5 M98 120 l5 -4', role: 'ambient' },
    { d: circle(138, 72, 3.5) },
    { d: 'M128 80 l-6 4 M131 84 l-6 4', role: 'ambient', dashed: true },
    {
      d: 'M126 17 L129.1 29.5 L137.6 24.2 L133.8 33.5 L148.7 34 L134.9 39.6 L142.5 47.5 L131.8 44.9 L133.5 58.7 L126 47 L120.2 54 L120.2 44.9 L107.8 48.5 L117.1 39.6 L102.4 33.8 L118.2 33.5 L113.1 22.7 L122.9 29.5 Z',
      role: 'accent',
    },
    shadow(70, 190, 46),
  ],

  // The patterned hat and earrings at Whisky Peak (66).
  'miss-valentine': [
    {
      d: 'M30 74L19 121L45 112L39 132L65 117M125 68L143 111L120 106L129 127L97 117M41 76Q44 118 80 129Q116 119 120 71M68 125L65 144L32 155L21 174M93 124L96 144L129 154L141 174',
    },
    {
      d: 'M49 89Q60 76 70 86M92 85Q101 74 113 83M53 87L48 83M108 80L110 75M80 89L77 96L82 97M59 101Q80 107 103 97Q82 134 59 101ZM34 111a6 9 0 1 0 12 0a6 9 0 1 0 -12 0M115 108a6 9 0 1 0 12 0a6 9 0 1 0 -12 0',
    },
    {
      d: 'M8 74Q68 30 151 47Q111 71 8 74ZM30 61Q26 20 72 14Q110 9 127 44M44 39a8 7 0 1 0 16 0a8 7 0 1 0 -16 0M79 29a9 8 0 1 0 18 0a9 8 0 1 0 -18 0',
      role: 'accent',
    },
    {
      d: 'M47 70L70 63M73 144L81 155L90 143M40 154L53 174M122 154L108 174',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // At Whiskey Peak (67), the high ponytail and two loose curls above her
  // Peacock Slashers.
  'nefertari-vivi': [
    { d: 'M64 46Q48 17 76 10Q104 3 114 28Q137 55 145 26Q159 63 126 78L115 62' },
    { d: 'M76 34Q90 12 105 36T138 53', role: 'soft' },
    { d: 'M60 42Q77 29 95 43L97 51H61Z' },
    { d: 'M41 113Q22 90 38 63Q52 42 79 48Q103 43 118 63Q136 91 114 119' },
    {
      d: 'M61 72Q44 77 48 104Q54 132 28 128Q45 125 36 96M97 71Q115 80 110 107Q104 138 132 125Q115 128 121 97',
    },
    { d: 'M60 66Q79 80 99 64M51 108Q62 135 80 137Q97 133 108 109' },
    { d: 'M43 77Q47 64 66 57M90 56Q104 57 112 72', role: 'soft' },
    { d: 'M69 133L68 147L42 156M91 132L93 147L118 156' },
    { d: 'M60 152Q80 166 100 152' },
    { d: 'M9 102Q10 136 30 147M151 102Q150 136 130 147' },
    {
      d: 'M30 146Q12 166 43 178Q30 164 30 146ZM130 146Q148 166 117 178Q130 164 130 146Z',
      role: 'accent',
    },
    shadow(80, 188, 47),
  ],

  // The smoking volcano above a Sea King skull and the jungle (70).
  'little-garden-arc': [
    { d: 'M60 102 Q76 82 81 62 M111 62 Q116 86 130 106' },
    { d: ellipse(96, 62, 15, 5) },
    {
      d: 'M91 50 C63 32 90 12 103 24 C116 4 144 25 128 39 Q120 47 108 40 Q101 40 102 49',
      role: 'accent',
    },
    {
      d: 'M89 79 L78 99 M104 79 L113 106 M121 90 l8 -4 M127 101 l9 -5',
      role: 'ambient',
    },
    {
      d: 'M13 150 Q2 125 21 110 Q41 96 63 114 L94 136 Q100 143 94 150 Z M26 150 v-10 M43 150 v-10 M60 150 v-10 M75 133 l6 3',
    },
    { d: ellipse(40, 123, 10, 8) },
    {
      d: 'M112 149 Q109 121 142 113 Q137 130 124 136 M112 149 Q124 131 154 139 L142 150 M112 149 Q104 120 90 115 Q110 107 117 127',
    },
    { d: 'M5 151 H155', role: 'ambient' },
    ...SEA.slice(1),
  ],

  // Number three topknot and narrow glasses (ep. 70).
  'mr-3': [...MR_3_HEAD, shadow(80, 188, 47)],

  // Wide hat and braids on Little Garden (70).
  'miss-goldenweek': [
    {
      d: 'M41 76L38 102Q44 127 80 128Q117 126 122 102L119 76M41 91L27 107L35 116L22 126L31 136L21 146L34 151L25 167L47 159L40 148L49 137L40 126L49 116M119 91L133 107L125 116L138 126L129 136L139 146L126 151L135 167L113 159L120 148L111 137L120 126L111 116M51 169L60 136H100L110 169',
    },
    {
      d: 'M44 74L52 86L59 73L73 84L80 73L96 84L100 73L113 84L119 75M49 97a9 10 0 1 0 18 0a9 10 0 1 0 -18 0M93 97a9 10 0 1 0 18 0a9 10 0 1 0 -18 0M59 96V101M101 96V101M74 115H86',
    },
    {
      d: 'M8 68C6 46 154 46 152 68C150 79 11 79 8 68ZM34 55Q34 16 80 17Q126 16 126 55M36 42Q80 32 124 42',
      role: 'accent',
    },
    {
      d: 'M48 112a5 4 0 1 0 10 0a5 4 0 1 0 -10 0M102 112a5 4 0 1 0 10 0a5 4 0 1 0 -10 0M62 143Q80 156 98 143',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // Dorry. Domed helmet with a long nasal, cascading pointed beard and the sword across his shoulder.
  'dorry': [
    {
      d: 'M26 73Q25 12 81 13Q137 14 134 72ZM26 57H134M67 16L63 56M93 16L97 56',
    },
    {
      d: 'M69 58H91L88 107L80 115L72 107ZM39 65H44M116 65H121',
      role: 'accent',
    },
    {
      d: 'M34 74L45 113L68 97M126 74L115 113L91 97M38 94L22 148L41 135L54 167L60 152L79 180L96 153L102 165L120 136L136 149L122 95',
    },
    { d: 'M44 111L70 103M90 103L116 111M57 115L78 129L101 114' },
    {
      d: 'M37 50Q39 29 59 23M45 50L55 35M38 113L34 130M52 120L57 144M64 130L74 157M80 137L81 167M98 126L88 152M107 117L103 139',
      role: 'soft',
    },
    {
      d: 'M20 123L6 62L11 39L23 60L31 100M5 129L30 122M14 128L23 175L31 173L22 127',
    },
    shadow(80, 188, 49),
  ],

  // Brogy. Short horns over the riveted helm, spreading moustache, square beard and axe.
  'brogy': [
    {
      d: 'M36 65L21 60Q4 47 8 11L48 37M124 65L139 60Q156 47 152 11L112 37M11 22L39 49M149 22L121 49',
    },
    {
      d: 'M30 75Q31 14 80 14Q129 14 130 75ZM32 57H128M70 17L65 57M90 17L95 57M42 66H46M61 66H65M95 66H99M114 66H118',
    },
    {
      d: 'M80 105Q48 87 18 123L46 120L38 132Q66 130 80 113Q94 130 122 132L114 120L142 123Q112 87 80 105Z',
      role: 'accent',
    },
    {
      d: 'M38 76L45 104M122 76L115 104M74 83L65 98L94 98L86 83M32 126L40 159L58 165L65 160L72 168H107L123 139L121 130',
    },
    {
      d: 'M41 49L52 33M49 49L56 40M47 137L53 151M58 136L63 148M70 126L76 156M83 125L86 158M98 134L98 151M111 136L107 148',
      role: 'soft',
    },
    {
      d: 'M11 172L109 148L111 156L14 180ZM99 141Q123 149 140 128Q155 144 151 171Q130 158 109 167Z',
    },
    shadow(80, 188, 49),
  ],

  // A long-necked dinosaur looking out over the jungle, the back of its neck
  // and its flank hatched, a palm and ferns in front and one of the island's
  // volcanoes smoking behind its back (70).
  'little-garden': [
    {
      d: 'M112 150 C112 104 100 70 80 50 C72 42 58 40 50 44 C42 48 42 58 52 58 H62 C72 60 80 90 88 150',
      role: 'accent',
    },
    { d: 'M110 124 C122 106 150 106 164 124' },
    {
      d: 'M98 84 l7 -3 M104 100 l7 -3 M108 116 l7 -3 M140 116 l6 -4 M150 120 l6 -4',
      role: 'ambient',
    },
    { d: 'M86 76 Q90 74 92 70 M90 92 Q94 90 96 86', role: 'soft' },
    { d: 'M120 112 L134 76 M146 76 L158 104' },
    { d: ellipse(140, 76, 6, 2) },
    {
      d: 'M140 72 C134 62 144 56 138 46 C134 38 142 32 140 24',
      role: 'ambient',
      dashed: true,
    },
    { d: 'M26 150 C30 130 34 112 30 94' },
    {
      d: 'M30 94 q-16 -4 -24 8 M30 94 q-4 -14 8 -20 M30 94 q14 -8 26 2 M30 94 q10 4 12 16',
    },
    {
      d: 'M50 150 q4 -18 16 -22 M58 150 q-2 -16 -12 -22 M126 150 q2 -16 14 -20 M134 150 q-4 -14 -16 -18',
      role: 'soft',
    },
    { d: 'M4 150 H156', role: 'ambient' },
    ...SEA.slice(1),
  ],

  // Hiluluk's flag above the castle and the snow cap of Drum Rock (87).
  'drum-island-arc': [
    { d: 'M73 56 V12 Q91 5 107 12 T141 12 L137 47 Q121 53 105 46 T73 46' },
    {
      d: 'M99 35 C88 26 96 17 106 18 C117 19 120 31 112 36 V40 H99 Z M87 18 l5 4 M87 37 l5 -4 M121 24 l6 -3 M121 37 l5 4 M102 28 h0 M110 29 h0',
      role: 'accent',
    },
    {
      d: 'M38 104 V80 H59 V56 H87 V80 H108 V104 M55 56 h36 M38 80 L48 64 L59 80 M87 80 L98 64 L108 80 M73 68 v8 M64 104 V96 a9 9 0 0 1 18 0 V104',
    },
    {
      d: 'M26 155 L32 106 Q73 99 114 106 L120 155 M31 119 Q41 130 53 120 Q65 137 80 119 Q95 127 101 117 L115 122',
    },
    {
      d: 'M6 155 L9 126 H29 M118 130 H149 L154 155 M98 137 l-4 17 M108 134 l-3 10 M6 155 H154',
      role: 'ambient',
    },
    {
      d: 'M12 82 h16 M20 74 v16 M124 88 h20 M134 78 v20 M31 26 h12 M37 20 v12 M9 49 h0 M51 43 h0 M151 62 h0',
    },
    ...SEA.slice(1),
  ],

  // Fur hood and tin jaw (ep. 79).
  'wapol': [
    {
      d: 'M18 127Q-2 118 12 94Q-2 70 19 63Q9 41 36 36Q37 12 63 22Q78 1 98 21Q123 11 126 36Q150 37 142 63Q162 73 148 97Q162 114 142 126',
    },
    {
      d: 'M30 99Q20 42 78 40Q137 39 130 101M31 76L51 51L55 70L81 47L101 68L108 53L131 77',
    },
    { d: 'M69 94Q80 78 91 94Q79 102 69 94Z' },
    {
      d: 'M19 91Q78 121 141 91V143Q80 184 19 143ZM19 119Q80 152 141 119M36 99V127M55 104V132M80 107V135M105 104V132M124 99V127',
    },
    {
      d: 'M20 134Q80 168 140 134M39 129V153M80 136V162M121 129V153',
      role: 'accent',
    },
    shadow(80, 188, 47),
  ],

  // The bowl cut, stage makeup and twin swans on the coat at the first
  // encounter (78).
  'bon-clay': [...BENTHAM, shadow(80, 188, 47)],

  // Slicked hair and the fur collar on Drum (80), before the bison at 81.
  'dalton': [
    {
      d: 'M34 79L23 49L34 54L26 27L47 35Q79 11 123 25L117 34L138 29L124 80L116 119L94 143H66L44 119Z M35 68L51 44L80 57L110 44L125 68',
    },
    {
      d: 'M42 72L70 82L50 83M90 82L118 72L107 83M77 83L69 105H86M61 117Q80 112 99 117M68 126L80 139L93 126',
    },
    {
      d: 'M43 115L15 105L22 123L6 133L29 140L14 150L43 155L40 168L72 173L56 139M117 115L145 105L138 123L154 133L131 140L146 150L117 155L120 168L88 173L104 139',
      role: 'accent',
    },
    {
      d: 'M43 31L65 43M62 25L80 41M92 42L111 28M51 91L64 94M96 94L109 91',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // A length of the mast of the Marine ship he is tied to, the rope wound
  // round and round it and its end coiled on the deck, the iron hoops and
  // the far side hatched (79).
  'mr-11': [
    { d: 'M66 -4 V160 M92 -4 V160' },
    { d: 'M66 160 Q79 166 92 160' },
    { d: 'M66 30 Q79 36 92 30 M66 132 Q79 138 92 132', role: 'soft' },
    {
      d: 'M64 70 Q79 80 94 68 M64 82 Q79 92 94 80 M64 94 Q79 104 94 92 M64 106 Q79 116 94 104',
      role: 'accent',
    },
    {
      d: 'M94 104 C108 110 112 130 108 150 C106 162 112 168 118 168',
      role: 'accent',
    },
    { d: `${ellipse(124, 172, 18, 5)} ${ellipse(124, 171, 10, 2.5)}` },
    {
      d: 'M84 14 l6 -4 M84 46 l6 -4 M84 122 l6 -4 M84 146 l6 -4',
      role: 'ambient',
    },
    { d: 'M4 160 H156' },
    { d: 'M4 176 L30 160 M20 192 L50 160 M120 192 L104 178', role: 'ambient' },
  ],

  // The Drum Rockies in 3/4: three drum-shaped mountains, their top rims and
  // bands of snow, the far sides hatched, the castle small on Drum Rock, the
  // tallest, and snowed-in houses below (80).
  'drum-island': [
    {
      d: `${ellipse(80, 44, 24, 6)} ${ellipse(32, 80, 16, 5)} ${ellipse(130, 72, 18, 5)}`,
      role: 'accent',
    },
    {
      d: 'M56 44 V122 M104 44 V122 M16 80 V122 M48 80 V122 M112 72 V122 M148 72 V122',
    },
    {
      d: 'M56 60 q12 6 24 0 q12 -6 24 0 M16 92 q8 5 16 0 q8 -5 16 0 M112 86 q9 5 18 0 q9 -5 18 0',
      role: 'soft',
    },
    {
      d: 'M96 70 l6 -3 M96 90 l6 -3 M96 110 l6 -3 M42 98 l5 -2.5 M140 92 l5 -2.5 M140 110 l5 -2.5',
      role: 'ambient',
    },
    { d: 'M70 40 V30 H90 V40 M75 30 V20 H85 V30 M73 20 H87' },
    { d: 'M4 122 q38 -8 76 0 t76 0 t10 0', role: 'ambient' },
    {
      d: `${house(26, 22, 134, 122)} ${house(66, 28, 130, 118)} ${house(114, 22, 136, 124)}`,
    },
    {
      d: dots([
        [14, 30],
        [36, 54],
        [118, 30],
        [146, 44],
        [110, 18],
        [50, 16],
      ]),
      role: 'ambient',
    },
    { d: 'M4 150 H156', role: 'ambient' },
    ...SEA.slice(1),
  ],

  // Small sunglasses and laughter lines (ep. 82).
  'kureha': [
    {
      d: 'M81 28Q46 1 24 48Q10 78 18 115L7 172L34 151L29 175L63 133M81 28Q118 4 137 51Q151 88 139 120L153 172L127 150L133 175L102 134',
    },
    { d: 'M80 31L41 65L46 109L65 140L86 154L112 126L122 70L95 43' },
    {
      d: 'M38 53L73 60Q58 92 38 53ZM87 60L122 53Q105 92 87 60ZM73 60L87 60',
      role: 'accent',
    },
    {
      d: 'M75 85L61 111L86 105M48 93L57 96M103 91L114 88M50 99L56 102M104 97L111 94',
    },
    { d: 'M55 115L64 130M108 104L100 124M74 139L87 143' },
    {
      d: 'M33 71L27 125M39 119L35 137M131 77L133 111M124 115L130 137M53 60L58 65M99 62L104 57',
      role: 'ambient',
    },
    shadow(80, 188, 47),
  ],

  // His fuzzy top hat at Drum (83), with the medical cross on its side.
  'tony-tony-chopper': [
    { d: ellipse(80, 45, 47, 11) },
    { d: 'M33 45 C32 60 39 78 36 119 M127 45 C128 60 121 78 124 119' },
    { d: CHOPPER_CROSS, role: 'accent' },
    { d: CHOPPER_BRIM },
    { d: 'M29 133 C38 155 122 155 131 133' },
    { d: 'M43 130 Q80 151 117 130', role: 'soft' },
    ...CHOPPER_ANTLERS,
    ...CHOPPER_EARS,
    {
      d: 'M120 56 l-7 7 M119 69 l-8 8 M118 83 l-8 8 M118 97 l-7 7 M119 135 l-4 5 M108 137 l-4 6 M97 141 l-4 5',
      role: 'ambient',
    },
    { d: 'M46 66 l4 3 M45 74 l3 2 M49 97 l-3 4 M102 44 l4 2', role: 'soft' },
    shadow(80, 170, 45),
  ],

  // Top hat over cross-shaped hair (ep. 85).
  'hiluluk': [
    {
      d: 'M48 62L41 18Q81 6 119 18L112 62M41 18Q79 32 119 18M12 55Q80 67 147 55Q120 84 12 55Z',
    },
    { d: 'M47 48Q81 54 114 48L112 59Q79 65 48 59Z', role: 'accent' },
    {
      d: 'M49 70L7 65L15 79L5 86L19 92L8 104L49 98M111 70L153 65L145 79L155 86L141 92L152 104L111 98',
    },
    { d: 'M47 72L55 128L80 156L107 128L113 72M78 90L66 112L86 110' },
    {
      d: 'M79 115Q60 105 35 130L68 125L79 117L91 126L127 130Q104 111 79 115ZM69 142L77 173L82 160L87 173L93 141',
    },
    {
      d: 'M96 35L107 29M97 44L108 38M27 77L40 81M125 86L141 80',
      role: 'ambient',
    },
    shadow(80, 188, 47),
  ],

  // His longbow in 3/4, the limbs turned to show their thickness, an arrow
  // on the string with its head wrapped and burning: the one that sets
  // the afros alight (87).
  'chess': [
    { d: 'M50 18 C98 50 98 150 50 182' },
    { d: 'M44 22 C88 54 88 146 44 178', role: 'soft' },
    { d: 'M44 22 L50 18 M44 178 L50 182' },
    { d: 'M84 90 h10 M84 110 h10', role: 'soft' },
    { d: 'M47 20 L36 100 L47 180', role: 'ambient' },
    { d: 'M36 100 H130' },
    {
      d: 'M36 100 l-10 -8 M36 100 l-10 8 M46 100 l-10 -8 M46 100 l-10 8',
      role: 'soft',
    },
    { d: 'M130 92 C134 96 134 104 130 108 L150 100 Z' },
    {
      d: 'M128 90 C122 78 130 72 128 60 C138 70 144 78 138 90 M140 92 C138 84 144 80 144 72 C150 80 150 88 146 94',
      role: 'accent',
    },
    {
      d: 'M58 30 l2 -6 M68 40 l3 -5 M68 160 l3 5 M58 170 l2 6',
      role: 'ambient',
    },
    shadow(70, 192, 40),
  ],

  // An afro glove in 3/4 with its bare thumb and the spikes it puts out
  // (83), and one tuft thrown off it, crackling, to stick where it lands
  // (87).
  'kuromarimo': [
    {
      d: 'M76 60 A11 11 0 0 1 95 65.1 A11 11 0 0 1 108.9 79 A11 11 0 0 1 114 98 A11 11 0 0 1 108.9 117 A11 11 0 0 1 95 130.9 A11 11 0 0 1 76 136 A11 11 0 0 1 57 130.9 A11 11 0 0 1 43.1 117 A11 11 0 0 1 38 98 A11 11 0 0 1 43.1 79 A11 11 0 0 1 57 65.1 A11 11 0 0 1 76 60',
      role: 'accent',
    },
    { d: 'M42 108 C30 106 24 96 30 88 C34 84 40 86 42 90' },
    { d: 'M60 134 V156 M92 134 V156' },
    { d: 'M60 156 a16 5 0 0 0 32 0 a16 5 0 0 0 -32 0' },
    {
      d: 'M62 80 q3 -5 8 -5 M90 92 q3 -5 8 -5 M50 106 q3 -5 8 -5 M72 112 q3 -5 8 -5 M66 130 q3 -5 8 -5',
      role: 'soft',
    },
    {
      d: 'M100 74 L122 62 L106 80 M110 104 L134 108 L110 112 M70 62 L64 38 L78 60',
    },
    { d: 'M104 114 l6 4 M100 124 l5 5', role: 'ambient' },
    {
      d: 'M132 24 A4.5 4.5 0 0 1 141.4 28.5 A4.5 4.5 0 0 1 143.7 38.7 A4.5 4.5 0 0 1 137.2 46.8 A4.5 4.5 0 0 1 126.8 46.8 A4.5 4.5 0 0 1 120.3 38.7 A4.5 4.5 0 0 1 122.6 28.5 A4.5 4.5 0 0 1 132 24',
    },
    {
      d: 'M114 30 l-4 -4 l2 -4 l-4 -4 M148 44 l6 2 l2 -4 l6 2 M128 18 l2 -6 l4 2 l2 -6',
      role: 'ambient',
    },
    shadow(76, 176, 30),
  ],

  // His two clam shells, claws along their lips, struck together over a
  // spark: the flint that lights the bombs the pair drop on agents who fail.
  'mr-13': [
    ...CLAWED_SHELL,
    ...CLAWED_SHELL.map((stroke) => ({
      // The right shell is the left one turned over.
      ...stroke,
      transform: 'matrix(-1 0 0 1 160 0)',
    })),
    { d: 'M112 100 l7 -4 M117 112 l7 -4 M120 124 l7 -4', role: 'ambient' },
    {
      d: 'M80 64 V44 M80 64 l-12 -12 M80 64 l12 -12 M80 64 h-16 M80 64 h16',
      role: 'accent',
    },
    shadow(80, 182, 50),
  ],

  // Her yellow aviator cap in 3/4, tipped so its open underside shows and
  // that side hatched, the ear flaps hanging, red flowers dotted over the
  // crown and the goggles strapped across it; below, one of the parcel
  // bombs she drops, its fuse lit (91).
  'miss-friday': [
    { d: 'M46.2 86.3 C34 56 62 24 92 26 C114 28 126 44 113.8 61.7' },
    { d: 'M46.2 86.3 A36 15 -20 1 0 113.8 61.7 A36 15 -20 1 0 46.2 86.3' },
    {
      d: 'M58 90 l9 -4 M70 88 l12 -5 M84 83 l12 -5 M98 77 l8 -3',
      role: 'ambient',
    },
    { d: 'M48 90 C42 102 46 114 56 116 C60 108 60 100 58 92' },
    { d: 'M110 66 C118 76 118 88 112 94 C108 86 106 78 106 70' },
    { d: 'M74 28 C62 40 58 60 62 82', role: 'soft' },
    { d: 'M104 34 l5 -4 M112 44 l6 -3', role: 'ambient' },
    { d: 'M47 66 C58 54 92 40 118 46' },
    {
      d: 'M61 63 a9 7 -22 1 0 16.4 -6.8 a9 7 -22 1 0 -16.4 6.8 M85 53 a9 7 -22 1 0 16.4 -6.8 a9 7 -22 1 0 -16.4 6.8',
      role: 'accent',
    },
    {
      d: dots([
        [60, 42],
        [80, 32],
        [98, 30],
        [56, 74],
        [90, 62],
        [72, 72],
      ]),
      role: 'soft',
    },
    {
      d: 'M66 166 C58 152 66 140 76 138 L92 138 C102 140 110 152 102 166 C98 178 70 178 66 166 Z',
    },
    {
      d: 'M76 138 C70 134 72 126 78 130 C80 124 88 124 90 130 C96 126 98 134 92 138 M88 126 C94 122 90 118 96 116',
    },
    {
      d: 'M96 116 l1 -5 M96 116 l5 -1 M96 116 l3 4 M102 146 l5 -3 M104 158 l5 -3',
      role: 'soft',
    },
    shadow(84, 186, 26),
  ],

  // Alubarna's domed clock tower above the dunes (120, chapter 196).
  'alabasta': [
    {
      d: 'M58 132 V54 H102 V126 M52 54 H108 L103 45 H57 Z M61 45 C56 30 74 24 80 12 C86 24 104 30 99 45 M80 12 V5',
    },
    { d: `${circle(80, 76, 15)} M80 68 V76 L87 80`, role: 'accent' },
    { d: 'M58 99 H102 M71 126 V113 Q80 100 89 113 V124' },
    {
      d: 'M14 132 V106 H49 V133 M18 106 Q16 94 31 84 Q46 94 45 106 M31 84 V76 M31 117 v6 M111 123 V96 H147 V119 M115 96 Q113 84 129 74 Q145 84 143 96 M129 74 V66 M129 106 v6',
    },
    { d: 'M5 149 Q39 118 92 141 T155 147 M84 138 Q120 114 156 129' },
    {
      d: 'M19 157 Q36 145 55 146 M110 136 Q125 130 137 133 M7 64 H28 M16 52 H43 M121 39 H149',
      role: 'ambient',
    },
    ...SEA.slice(1),
  ],

  // Slicked hair, stitched scar, cigar and the hook on his left hand at
  // Nanohana (92).
  'crocodile': [
    {
      d: 'M35 89L19 67L25 68L11 37L24 42L18 23Q47 29 65 19Q110 4 131 42L123 77L116 86L112 55Q94 39 73 54Q46 42 37 63Z',
    },
    { d: 'M29 36Q43 40 77 28M76 43Q104 24 118 42M27 50L33 56', role: 'soft' },
    {
      d: 'M35 86Q19 70 27 96L43 107L54 132L80 146L99 133M116 82Q133 69 123 95',
    },
    { d: 'M39 89Q77 98 115 85' },
    { d: 'M49 85L47 97M63 87L62 99M78 88L79 99M93 86L96 97M106 82L110 94' },
    { d: 'M68 113L22 123L25 132L70 119Z' },
    { d: 'M32 121L35 130M17 116C1 108 23 98 10 87', role: 'soft' },
    {
      d: 'M117 147C76 112 116 84 150 102C117 102 110 122 134 136Z',
      role: 'accent',
    },
    { d: 'M110 150L138 134L145 145L117 161ZM119 160L127 174L153 159L145 145' },
    {
      d: 'M49 131Q24 129 28 144Q8 141 17 157Q4 166 19 175L49 168L72 179L94 156L106 159',
    },
    { d: 'M39 146L57 163L55 152', role: 'soft' },
    shadow(80, 188, 47),
  ],

  // A royal palace with a great dome between two towers, the desert below.
  'alubarna': [
    {
      d: 'M58 110 C58 88 72 80 80 64 C88 80 102 88 102 110 M80 64 V54',
      role: 'accent',
    },
    { d: 'M40 150 V110 H120 V150' },
    { d: 'M72 150 V134 a8 8 0 0 1 16 0 V150' },
    { d: 'M20 150 V86 H32 V150 M128 150 V86 H140 V150' },
    { d: 'M20 86 q6 -16 12 0 M128 86 q6 -16 12 0' },
    { d: 'M32 124 H40 M120 124 H128', role: 'soft' },
    {
      d: dots([
        [52, 126],
        [108, 126],
        [26, 100],
        [134, 100],
      ]),
      role: 'soft',
    },
    { d: 'M-4 150 H164', role: 'ambient' },
    { d: 'M-4 170 q40 -10 80 0 t80 0 t10 0', role: 'ambient' },
    { d: 'M-4 188 q30 -8 60 0 t60 0 t60 0', role: 'ambient', dashed: true },
  ],

  'nefertari-cobra': [...NEFERTARI_COBRA_HEAD, shadow(80, 188, 47)],

  // His glasses and the scar over his left eye in Alabasta (105).
  'kohza': [
    {
      d: 'M36 91L18 76L32 69L10 47L36 49L29 23L57 34L74 8L87 30L113 15L111 39L141 27L126 59L147 62L125 87M36 73L47 121L80 146L113 121L124 74',
    },
    {
      d: 'M36 71L54 50L53 67L74 42L88 65L95 49L115 67M77 87L71 106H81M63 118L96 116M99 62L110 110',
    },
    {
      d: 'M31 78L72 81L68 99L40 95ZM88 81L128 77L119 95L91 99ZM72 84H88M48 85L55 92M98 85L105 92',
      role: 'accent',
    },
    {
      d: 'M44 124L23 146Q74 178 130 147L116 126M29 150L24 166L92 178L139 160L128 151M52 147L98 155',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // His lined cheeks and star-patterned headcloth (91). The wing first appears at 106.
  'pell': [
    {
      d: 'M16 162L27 64Q29 19 80 15Q132 19 133 65L146 164L113 147L116 72L96 54L81 62L60 53L44 73L48 147Z M45 91L52 120L79 145L107 119L115 91',
    },
    {
      d: 'M48 74L72 83L55 85M90 83L112 75L102 85M79 83L73 104L84 103M66 119H94M34 59Q82 32 126 60',
    },
    {
      d: 'M57 88L58 101L44 118L64 105L66 91M103 88L102 101L116 118L96 105L94 91',
      role: 'accent',
    },
    {
      d: 'M80 21L83 30L93 33L83 36L80 45L77 36L67 33L77 30ZM40 131L33 139L37 148L29 144L21 151L24 140M124 140L132 129L139 141L131 152ZM55 143Q80 180 106 142M43 149Q80 201 117 149',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // The royal guard before the jackal form (100).
  'chaka': [
    {
      d: 'M40 127L19 142L28 82Q17 14 80 17Q137 15 133 80L146 144L114 124M42 76L44 108L64 135L92 138L116 110L120 67Q98 52 84 32Q80 66 35 85L48 61L34 67M58 130L17 153L12 174M101 129L144 153L148 174',
    },
    {
      d: 'M49 78L70 83L54 86ZM92 83L113 75L107 85ZM76 77L63 105L79 110L98 104L86 78M62 120L78 117L98 119M74 127H85',
    },
    {
      d: 'M43 139L79 173L119 139M55 133L80 155L106 134M117 93a7 10 0 1 0 14 0a7 10 0 1 0 -14 0',
      role: 'accent',
    },
    {
      d: 'M57 39L39 55M95 32Q107 38 117 55M52 94L57 93M100 93L106 91M37 151L46 168M122 151L113 168',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // His cowboy hat in 3/4, the crown pinched at the top, the string of beads
  // round it and the stitching along the brim, and a flame standing up out
  // of it: he stops Smoker's smoke with fire at Nanohana (94). The flame
  // goes out at his death, from 483, and the hat hangs over his grave from
  // 505, in `alabastaRedrawn`.
  'portgas-d-ace': [
    ...ACE_HAT,
    {
      d: 'M77 50 C64 48 57 34 65 21 Q65 30 71 31 Q66 17 81 3 C78 20 93 17 91 33 Q98 29 97 21 C108 41 92 50 85 50 M77 46 Q70 39 81 26 Q81 33 87 36 Q90 42 85 46',
      role: 'accent',
    },
    {
      d: 'M47 132 Q49 151 73 164 M113 132 Q111 151 87 164 M80 172 V184',
      role: 'soft',
    },
    { d: circle(80, 165, 7) },
  ],

  // The camel side on, one hump under the square saddle with its two knobbed
  // posts, the blanket's diamond stripe and a tassel hanging below (97).
  'matsuge': [
    {
      d: 'M28 118 C26 96 40 72 66 68 C88 64 100 84 108 96 C116 92 120 80 120 64 C120 52 126 44 136 44 C146 44 154 50 156 58 C152 62 144 62 138 62 C132 66 132 76 130 90 C128 108 120 120 108 126 C96 134 50 136 34 128 C30 126 28 122 28 118 Z',
    },
    { d: 'M128 46 l-2 -6 l6 2', role: 'soft' },
    { d: 'M140 52 L136 64 M132 66 Q136 80 132 96', role: 'soft' },
    { d: 'M48 70 L94 72 L98 108 L50 110 Z' },
    {
      d: 'M49 88 L96 90 M50 96 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6',
      role: 'accent',
    },
    { d: 'M58 70 V58 M88 71 V59' },
    { d: `${circle(58, 55, 3)} ${circle(88, 56, 3)}`, role: 'soft' },
    { d: 'M50 110 v12 M48 126 l2 -4 l2 4', role: 'soft' },
    { d: 'M40 130 L38 178 M54 133 L56 178 M96 132 L94 178 M108 126 L112 178' },
    { d: 'M28 112 q-8 8 -6 22', role: 'soft' },
    { d: 'M104 112 l6 -4 M110 100 l6 -4', role: 'ambient' },
    { d: 'M4 180 C40 172 120 176 156 180', role: 'ambient', dashed: true },
  ],

  // A block of stone wall sliced clean in two, the top half sliding off
  // along the cut and the steel edge that cut it still in the gap: what he
  // does to the wall of the Spiders Cafe when he is kicked into it (103).
  'mr-1': [
    { d: 'M30 170 V110 L110 140 V170 Z' },
    { d: 'M110 170 L130 158 V128 L110 140 M30 110 L50 98 L130 128' },
    { d: 'M20 96 V52 H100 V126 Z' },
    { d: 'M20 52 L40 40 H120 L100 52 M100 126 L120 114 V40' },
    { d: 'M30 150 H110 M70 150 V170 M20 74 H100 M60 52 V74', role: 'soft' },
    {
      d: 'M114 150 l12 -8 M114 162 l12 -8 M104 66 l12 -8 M104 90 l12 -8 M104 110 l12 -8',
      role: 'ambient',
    },
    { d: 'M-2 92 L154 144 L148 150 L4 100 Z', role: 'accent' },
    {
      d: dots([
        [138, 168],
        [146, 162],
        [12, 112],
        [6, 122],
      ]),
      role: 'ambient',
    },
    shadow(80, 186, 56),
  ],

  // Paula at the café, before the spikes (103).
  'miss-doublefinger': [
    {
      d: 'M46 72C15 95 6 52 26 49C13 26 43 17 54 26C62 3 93 9 98 22C114 7 141 24 133 42C161 50 145 86 124 79L116 59Q91 62 80 39Q68 62 46 72ZM44 73Q47 118 82 128Q116 112 121 73M65 119L61 141L29 155L16 174M97 118L101 141L135 155L146 174',
    },
    {
      d: 'M45 72H72V89H47ZM89 72H115L113 89H89ZM72 75H89M49 76L70 79Q56 92 49 76ZM91 79L112 76Q105 92 91 79ZM78 82L74 95L81 97M64 106L77 102L82 104L87 102L98 105Q81 123 64 106ZM67 106H95',
    },
    {
      d: 'M42 84C17 73 13 111 32 113C9 129 38 151 48 130C64 137 66 116 52 111M121 84C149 78 149 110 131 114C155 129 120 150 113 129Q94 128 108 112M61 140L80 166L102 140',
      role: 'accent',
    },
    {
      d: 'M26 49Q77 12 133 42M32 63Q81 29 136 57M48 38L62 47L70 30L86 42L99 30L113 48L124 38',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // His four-ton baseball bat in 3/4, lying across the floor and throwing
  // its shadow along it: the taped grip and the knob at one end, the round
  // face of the barrel with its rim at the other (103). Beside it one of
  // the baseballs his dog-gun coughs up for him to hit, first at the east
  // gate (ch 183-186, ep 113-115), in the arc, so the first drawing may
  // show it.
  'mr-4': [
    { d: 'M32.3 162.6 L51.5 141.8 C58 130 62 116 68.9 109.7 L121.7 52.5' },
    { d: 'M39.7 169.4 L58.9 148.6 C70 140 80 134 89.5 128.7 L142.3 71.5' },
    {
      d: 'M121.7 52.5 A14 5 42.7 1 1 142.3 71.5 A14 5 42.7 1 1 121.7 52.5',
      role: 'accent',
    },
    { d: 'M28.1 162.8 A8 3 42.7 1 0 39.9 173.6 A8 3 42.7 1 0 28.1 162.8' },
    { d: 'M38 156 l8 8 M42 152 l8 8 M46 148 l8 8', role: 'soft' },
    { d: 'M96 100 Q100 104 104 108 M110 84 Q114 88 118 92', role: 'soft' },
    {
      d: 'M96 126 l4 6 M108 113 l4 6 M120 100 l4 6 M132 87 l4 6',
      role: 'ambient',
    },
    {
      d: 'M126.6 57 A8 2.6 42.7 1 1 137.4 67 A8 2.6 42.7 1 1 126.6 57',
      role: 'soft',
    },
    { d: 'M60 140 q4 4 8 4', role: 'soft' },
    {
      d: 'M48 178 L64 160 C76 152 88 146 98 142 L152 84',
      role: 'ambient',
      dashed: true,
    },
    { d: circle(116, 150, 11) },
    { d: 'M107 143 q5 7 0 14 M125 143 q-5 7 0 14', role: 'soft' },
    { d: 'M106 166 q10 4 20 0', role: 'ambient', dashed: true },
  ],

  // Sunglasses and tree tie at the café (103).
  'miss-merry-christmas': [
    {
      d: 'M31 70Q12 65 23 43L14 30L43 32Q53 10 80 23Q112 9 120 33L147 29L137 46Q150 68 129 71C156 103 126 135 80 134C27 136 6 100 31 70ZM49 130L20 139L9 173M111 130L140 139L151 173',
    },
    {
      d: 'M24 64Q41 52 74 66Q70 98 41 90Q27 87 24 64ZM86 66Q119 52 136 64Q129 94 102 90Q90 88 86 66ZM74 68H86M70 77Q56 102 79 102Q104 100 89 77M55 118Q79 100 107 118',
    },
    {
      d: 'M66 135H94L87 144L97 152L91 154L105 165L98 166L109 176H51L62 166L56 165L69 154L63 152L73 144ZM35 67L45 82M47 67L54 77M99 69L112 82M111 67L120 76',
      role: 'accent',
    },
    {
      d: 'M44 45L61 54M116 44L99 53M42 134L53 154L66 139M118 134L107 154L94 139',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // His shovel stood in the sand beside the pit he is digging, the walls of
  // the pit hatched where they fall into shadow and the spoil heaped up
  // beyond it: three years of looking for water in Yuba (103).
  'toto': [
    { d: 'M24 30 H48 M36 30 L50 120' },
    {
      d: 'M38 118 Q50 114 62 118 L66 146 Q58 158 48 158 Q40 150 38 118 Z',
      role: 'accent',
    },
    { d: 'M50 120 L54 150', role: 'soft' },
    { d: ellipse(106, 156, 36, 9) },
    { d: 'M76 158 Q106 172 136 158', role: 'soft' },
    {
      d: 'M84 154 l6 -4 M96 152 l6 -4 M108 152 l6 -4 M120 152 l6 -4',
      role: 'ambient',
    },
    { d: 'M126 148 C134 128 148 126 160 136', role: 'soft' },
    { d: 'M4 150 H70 M142 150 H156', role: 'ambient' },
    {
      d: dots([
        [136, 140],
        [146, 134],
        [150, 144],
        [18, 160],
        [30, 168],
      ]),
      role: 'ambient',
    },
    shadow(54, 176, 24),
  ],

  // Rain Dinners on its lake: the stepped pyramid casino in 3/4, its far
  // face hatched, the door at its foot and the golden crocodile lying on
  // its roof (105).
  'rainbase': [
    { d: 'M20 150 L56 100 H88 L104 150 Z' },
    { d: 'M104 150 L140 140 L104 96 L88 100' },
    {
      d: 'M31.5 134 H98.9 L128.4 125.8 M44.5 116 H93.1 L115.3 109.8',
      role: 'soft',
    },
    {
      d: 'M110 136 l6 -6 M120 132 l6 -6 M112 120 l5 -5 M104 112 l4 -4',
      role: 'ambient',
    },
    { d: 'M64 150 V138 a8 8 0 0 1 16 0 V150' },
    {
      d: 'M24 90 L50 84 L56 80 q5 -6 10 0 q5 -6 10 0 q5 -6 10 0 q5 -6 10 0 q5 -6 10 0 C120 82 134 88 150 98 C134 96 122 94 110 92 C94 97 70 97 52 92 L24 90',
      role: 'accent',
      transform: RAIN_DINNERS_ROOF,
    },
    {
      d: 'M64 95 l-6 5 M100 95 l6 5',
      role: 'accent',
      transform: RAIN_DINNERS_ROOF,
    },
    {
      d: 'M30 90 l2 -2 l2 2 l2 -2 l2 2 l2 -2 l2 2',
      role: 'soft',
      transform: RAIN_DINNERS_ROOF,
    },
    { d: 'M4 150 H156', role: 'ambient' },
    ...SEA,
  ],

  // The crab seen from behind as he runs across the desert, his shell with
  // its rim turned under, its far side hatched, the green matting lying on
  // top and the reins running from it over the crest to his mouth, his legs
  // out on either side and the great right claw, much bigger than the left:
  // the ride the crew takes towards Alubarna (111).
  'hasami': [
    { d: 'M30 116 C30 76 130 76 130 116 C130 126 30 126 30 116 Z' },
    { d: 'M30 116 C32 132 128 132 130 116', role: 'soft' },
    { d: 'M110 110 l6 -4 M116 120 l6 -4 M100 126 l5 -4', role: 'ambient' },
    {
      d: 'M40 100 q8 -6 14 0 q8 -8 16 0 q8 -6 16 0 q8 -6 14 2 q6 2 10 8 C104 104 98 100 90 100 C70 100 52 104 40 100 Z',
      role: 'soft',
    },
    { d: 'M74 80 C72 90 66 96 58 96 M86 80 C88 90 94 96 102 96', role: 'soft' },
    {
      d: 'M128 108 L144 92 C160 78 158 54 140 48 C148 62 146 76 134 84 M144 92 C150 82 150 70 142 64',
      role: 'accent',
    },
    {
      d: 'M34 108 L22 96 C14 88 16 78 24 76 C22 84 24 88 28 90 M22 96 C18 90 20 84 24 82',
    },
    {
      d: 'M34 122 L18 128 L10 160 M44 126 L32 134 L28 162 M116 126 L128 134 L132 162 M126 122 L142 128 L150 160',
    },
    { d: 'M54 128 L48 140 L46 164 M106 128 L112 140 L114 164', role: 'soft' },
    { d: 'M4 166 C40 160 120 160 156 166', role: 'ambient', dashed: true },
    {
      d: 'M20 176 q10 -6 20 0 M110 178 q10 -6 20 0',
      role: 'ambient',
      dashed: true,
    },
  ],

  // The gun that is a dachshund, side on: the long barrel for a body, the
  // contoured muzzle for a snout, the handles on its back, four short legs
  // and a curled tail, and the baseball it has just sneezed out (113). No
  // eye.
  'lassoo': [
    {
      d: 'M30 90 H96 C110 84 126 88 130 98 V108 C126 116 110 118 96 114 H30 Z',
    },
    { d: ellipse(130, 103, 4, 6) },
    { d: 'M96 90 Q100 102 96 114 M44 90 V114', role: 'soft' },
    { d: 'M104 88 C102 98 104 106 110 110', role: 'soft' },
    { d: 'M54 90 V80 H70 V90 M60 80 V74', role: 'soft' },
    { d: 'M38 114 V138 h8 M54 114 V138 h8 M80 114 V138 h8 M96 114 V138 h8' },
    { d: 'M30 96 C18 90 16 76 26 74 C32 74 32 82 26 82' },
    { d: 'M40 110 l6 -6 M60 112 l4 -4 M84 112 l4 -4', role: 'ambient' },
    { d: circle(146, 132, 9), role: 'accent' },
    { d: 'M140 126 Q144 132 140 138 M152 126 Q148 132 152 138', role: 'soft' },
    { d: 'M136 114 l4 6 M146 112 l0 8', role: 'ambient', dashed: true },
    shadow(70, 146, 46),
  ],

  // One guard's great axe in 3/4, its haft cut like a flute, and an iron
  // bracelet burst open in front of it: the water they drink lets them
  // break their own bracelets just by bracing their arms (120).
  'tsumegeri-guards': [
    { d: 'M28 176 L102 52 M36 180 L110 56' },
    { d: 'M28 176 L36 180 M102 52 L110 56' },
    {
      d: dots([
        [50, 144],
        [58, 131],
        [66, 118],
        [74, 105],
      ]),
      role: 'soft',
    },
    { d: 'M41 154 l8 4 M85 80 l8 4', role: 'soft' },
    { d: 'M100 48 L96 24 C130 28 148 60 128 92 L112 64' },
    { d: 'M104 34 C126 40 138 62 126 82', role: 'soft' },
    { d: 'M134 50 l6 -2 M138 64 l6 0 M136 78 l6 2', role: 'ambient' },
    { d: 'M96 166 A22 8 0 0 1 128 154 l4 -4 l-2 6', role: 'accent' },
    { d: 'M142 162 A22 8 0 0 1 112 176 l-4 4 l1 -6', role: 'accent' },
    { d: 'M98 170 A22 8 0 0 0 126 158', role: 'soft' },
    shadow(96, 188, 56),
  ],

  // His gun in 3/4, cut square like a seven: the long barrel with its square
  // muzzle, the grip running down from its back to a big square base, the
  // far faces hatched, and the doors of the clock face open behind it, where
  // he and his partner come out (124).
  'mr-7': [
    { d: 'M20 60 H112 V78 H20 Z' },
    { d: 'M20 60 L28 54 H120 L112 60 M112 78 L120 72 V54' },
    { d: 'M24 64 h10 v10 h-10 z', role: 'accent' },
    { d: 'M112 78 L72 146 M96 78 L56 146 M120 72 L82 140' },
    { d: 'M48 146 H84 V176 H48 Z M84 176 L92 170 V140 L84 146' },
    { d: 'M98 54 l4 -10 h8 l-2 10' },
    { d: 'M86 92 q-8 0 -10 10 l8 4', role: 'soft' },
    {
      d: 'M114 66 l4 -4 M98 104 l6 -4 M88 122 l6 -4 M86 156 l4 -3',
      role: 'ambient',
    },
    {
      d: 'M4 14 L24 22 V100 L4 92 Z M156 14 L136 22 V100 L156 92 Z',
      role: 'ambient',
    },
    shadow(72, 190, 40),
  ],

  // Her round flintlock, spotted like a frog, its muzzle a frog's head, a
  // puff of smoke in front of it: the gun she shoots a royal guard down with.
  'miss-fathers-day': [
    {
      d: 'M30 92 C30 80 42 76 56 78 H96 C100 78 102 82 102 86 V98 C102 102 100 104 96 104 H60',
    },
    {
      d: 'M60 104 C52 118 50 138 58 152 C50 160 30 158 26 148 C22 132 30 112 40 102',
    },
    { d: 'M64 104 q2 14 16 10 q4 -2 4 -10' },
    { d: 'M72 104 v6', role: 'soft' },
    { d: 'M44 78 L36 64 L46 62 L50 72' },
    {
      d: 'M102 80 C104 66 112 62 118 68 C122 60 134 60 136 70 C144 74 148 86 144 98 C138 108 112 108 102 100',
      role: 'accent',
    },
    {
      d: dots([
        [64, 88],
        [76, 92],
        [88, 86],
        [38, 124],
        [44, 140],
      ]),
      role: 'soft',
    },
    { d: 'M60 98 H96', role: 'soft' },
    {
      d: `${circle(154, 84, 5)} ${circle(160, 96, 4)} ${circle(152, 104, 3)}`,
      role: 'ambient',
    },
    { d: 'M30 146 l6 4 M34 136 l6 4', role: 'ambient' },
  ],

  // Centre part and cigarette in Alabasta (128), before the cuffs at 130.
  'hina': [
    {
      d: 'M13 169L26 66Q32 13 80 16Q132 14 135 68L137 107M139 135L144 171M40 69L49 116L78 141L111 119L120 70M31 78Q65 65 80 25Q96 63 130 74',
    },
    {
      d: 'M45 78Q57 73 69 81M91 81Q105 72 115 76M47 86L69 89Q60 98 47 86M91 89L113 84Q102 98 91 89M79 92L74 105L81 106M64 116Q78 111 96 114Q83 125 64 116Z',
    },
    {
      d: 'M93 115L149 127L148 133L93 119ZM146 127Q137 111 147 101T147 73M54 131L39 151L65 164L79 177L95 164L121 151L104 131',
      role: 'accent',
    },
    {
      d: 'M61 132L59 145L80 159L100 145L99 132M31 103L23 158M42 121L35 144M123 137L130 161',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // A cooking pot in 3/4 steaming on the palace stove, a ladle standing in
  // it, and the bowl of fruit she sends up to keep the captain going until
  // dinner is ready (128).
  'terracotta': [
    { d: ellipse(64, 104, 34, 8) },
    { d: 'M30 104 V150 Q30 168 64 168 Q98 168 98 150 V104' },
    { d: 'M30 116 h-8 v12 h8 M98 116 h8 v12 h-8', role: 'soft' },
    { d: 'M84 104 L114 40 l7 2' },
    { d: 'M86 128 l6 -4 M86 142 l6 -4 M84 156 l6 -4', role: 'ambient' },
    {
      d: 'M50 94 C42 82 56 76 50 62 M70 94 C62 82 76 76 70 62',
      role: 'ambient',
    },
    { d: 'M100 166 Q122 188 144 166' },
    { d: ellipse(122, 166, 22, 5), role: 'soft' },
    {
      d: `${circle(112, 156, 7)} ${circle(128, 154, 8)} M114 150 q-2 -6 2 -8`,
      role: 'accent',
    },
    { d: 'M136 160 q8 -14 -2 -24', role: 'accent' },
    shadow(84, 188, 60),
  ],

  // Robin’s Alabasta look (episode 130). Turned-up cowboy hat and straight
  // fringe above a flower.
  'nico-robin': [
    { d: 'M34 60L47 20Q51 11 77 22Q109 8 114 23L126 60M32 50Q79 40 123 50' },
    {
      d: 'M9 40Q26 65 42 58Q80 49 118 58Q141 63 152 39C152 92 115 66 80 70C40 68 9 89 9 40Z',
    },
    { d: 'M52 27Q83 40 106 25', role: 'soft' },
    {
      d: 'M38 74L28 154L49 149L47 90H70L75 78L76 90H113L111 150L133 155L122 74',
    },
    ...ROBIN_JAW,
    ...ROBIN_FLOWER,
    {
      d: 'M116 95L124 103M116 107L126 117M115 120L127 132M115 133L127 145',
      role: 'ambient',
    },
  ],
} satisfies Drawings

const CHAKA_SWORD: Stroke[] = [
  { d: 'M66 124 V176 Q66 190 80 192 Q94 190 94 176 V124' },
  { d: 'M62 116 H98 V126 H62 Z' },
  { d: 'M66 146 H94 M66 166 H94', role: 'soft' },
  { d: 'M70 116 V66 M90 116 V66' },
  { d: 'M80 68 V116', role: 'soft' },
  {
    d: 'M84 78 l5 -3 M84 90 l5 -3 M84 102 l5 -3 M84 112 l5 -3',
    role: 'ambient',
  },
  { d: 'M44 66 L112 66 L118 60 L50 60 Z', role: 'accent' },
  { d: 'M74 60 V28 M86 60 V28', role: 'accent' },
  { d: 'M74 52 l12 -6 M74 42 l12 -6 M74 32 l12 -4', role: 'soft' },
  { d: ellipse(80, 24, 9, 4), role: 'accent' },
  { d: 'M94 150 l6 -4 M94 170 l6 -4', role: 'ambient' },
]

const DALTON_SPADE: Stroke[] = [
  { d: circle(124, 24, 7) },
  { d: 'M117.8 27.1 L90.5 69 M123.7 30.9 L96.4 72.8' },
  { d: 'M85.9 66 L101 75.8 L102.2 88.6 L73.7 70 Z' },
  { d: 'M73.7 70 L29.5 141.5 A15 15 0 0 0 54.7 157.9 L102.2 88.6' },
  { d: 'M58.2 95.7 L85 113.2 M41.1 122.8 L67.1 139.7', role: 'accent' },
  { d: 'M85 113.2 C118.4 127.8 96.2 173 67.1 139.7', role: 'accent' },
  { d: 'M84.7 84.3 L37.7 156.4', role: 'soft' },
  {
    d: 'M87.9 96 l5 3.3 M74.8 116.1 l5 3.3 M66 129.5 l5 3.3 M54 147.9 l5 3.3',
    role: 'ambient',
  },
  { d: 'M108 46 l6 4 M102 56 l6 4', role: 'soft' },
]

const IGARAM_SAX: Stroke[] = [
  { d: 'M56 42 C58 90 60 128 64 148 C68 170 104 172 110 150 L120 80' },
  { d: 'M70 44 C70 90 72 124 76 144 C80 158 94 158 98 146 L104 84' },
  { d: 'M104 84 C102 79 100 76 98 72.5 M120 80 C124 71 128 64 133.7 59.6' },
  {
    d: 'M98 72.5 a19 7 -20 1 0 35.7 -12.9 a19 7 -20 1 0 -35.7 12.9',
    role: 'accent',
  },
  { d: 'M106 70 l7 -5 M113 69 l8 -5.5 M121 66.5 l6 -4', role: 'ambient' },
  { d: 'M56 42 C55 30 47 24 38 24 M70 44 C68 26 56 16 40 17' },
  { d: 'M38 24 L27 22 L29 16 L40 17' },
  {
    d: `${circle(66, 70, 3.5)} ${circle(67, 88, 3.5)} ${circle(68, 106, 3.5)} ${circle(70, 124, 3.5)}`,
    role: 'soft',
  },
  { d: 'M63 140 H76 M100 136 L111 139', role: 'soft' },
  {
    d: 'M100 152 l6 -5 M104 142 l6 -5 M107 130 l6 -5 M109 118 l6 -5',
    role: 'ambient',
  },
  shadow(84, 184, 36),
]

const PELL_ROBE_AND_SWORD: Stroke[] = [
  { d: 'M14 150 L104 136 L148 156 L58 172 Z' },
  {
    d: 'M14 150 Q12 156 18 160 Q38 168 58 180 Q100 168 148 164 Q152 160 148 156',
  },
  { d: 'M24 154 L100 142 L136 158', role: 'soft' },
  {
    d: 'M44 146 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z M86 154 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z M110 141 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z',
    role: 'accent',
  },
  { d: 'M24 158 l-4 6 M64 174 l2 -6 M120 166 l2 -6', role: 'ambient' },
  { d: 'M16 132 L112 60 M22 140 L118 68 M16 132 L22 140' },
  { d: 'M104 52 L126 80' },
  { d: 'M115 66 L132 53 M119 71 L136 58' },
  { d: circle(138.4, 52.2, 4) },
  { d: 'M40 122 l5 6 M64 104 l5 6 M88 86 l5 6', role: 'soft' },
  shadow(80, 190, 56),
]

/** Pell's headscarf, hanging empty, as he leaves it behind at 130. */
const PELL_SCARF: Stroke[] = [
  {
    d: 'M70 24 C58 30 50 60 46 96 C42 126 36 150 30 166 C40 160 46 170 56 164 C64 172 72 162 80 170 C88 162 98 172 106 164 C114 170 122 160 132 166 C124 140 118 110 114 80 C110 50 100 28 88 22 C82 20 76 20 70 24 Z',
  },
  { d: 'M70 24 C74 32 84 32 88 22', role: 'soft' },
  {
    d: 'M64 40 C60 80 58 120 56 162 M80 30 C80 80 80 120 80 168 M96 40 C100 80 104 120 106 162',
    role: 'soft',
  },
  ...moved(PELL_ROBE_AND_SWORD.slice(3, 4), 'translate(0 -50)'),
  {
    d: 'M112 70 l6 -4 M116 92 l6 -4 M120 114 l6 -4 M124 136 l6 -4',
    role: 'ambient',
  },
]

/** The records of this stretch drawn again, from the episode the story changes them. */
export const alabastaRedrawn: Redrawings = {
  // The cap of the two years, worn over the old hat: a round crown ringed
  // with dots, the cross on a disc at the front, the old brim showing under
  // it, flaps buckled at the sides and the antlers out through them. The far
  // side is hatched. He walks Sabaody eating a Grand Bun at 517 (ch. 598).
  'tony-tony-chopper': [
    { episode: 517, chapter: 598, value: CHOPPER_CAP },
    // A football helmet in place of the cap, turned a little to his left: the
    // wide stripe down the middle with a thin one each side, a star on the
    // near side, the antlers out through holes in the shell and the face guard
    // at the front. No cross is on it, so the stripe takes his colour. He
    // lands on Zou in it at 739 (ch. 795).
    {
      episode: 739,
      chapter: 795,
      value: [
        {
          d: 'M44 136 Q34 134 33 120 C28 74 54 40 82 40 C110 40 134 74 129 120 Q128 134 118 136',
        },
        {
          d: 'M44 136 C44 122 50 112 60 110 Q84 104 104 110 C114 112 118 122 118 136',
        },
        {
          d: 'M77.6 106.6 C73.6 82 74 58 79 40.1 Q86 39.6 93 40.7 C98.4 58 98.6 82 94.6 106.8',
          role: 'accent',
        },
        {
          d: 'M70 107.8 C66 82 66.6 58 72.4 41.2 M102 108.6 C106.4 82 105.6 58 99.8 41.8',
        },
        { d: star(52, 84, 10.4, 4.6) },
        {
          d: `${ellipse(37.6, 103, 3.6, 5.4)} ${ellipse(124.2, 103, 3.4, 5.4)}`,
          role: 'soft',
        },
        ...CHOPPER_ANTLERS,
        {
          d: 'M46 128 C52 148 66 154 82 154 C98 154 110 148 116 128 M48.4 138 Q82 150 113.8 138',
        },
        { d: 'M81 111 V146 M81 150 V154', role: 'soft' },
        {
          d: 'M110 52 l-5 6 M118 64 l-6 7 M124 78 l-6 7 M127 92 l-5 6',
          role: 'ambient',
        },
        shadow(80, 172, 46),
      ],
    },
    // The cap of the two years with a small crown sat on top: a band set with
    // jewels, ribs arched up to an orb. He wears it through his stay on Zou,
    // from 755 (ch. 806), and the cap is bare again when the crew leave, at
    // 776 (ch. 822).
    {
      episode: 755,
      chapter: 806,
      value: [
        ...CHOPPER_CAP,
        { d: 'M65.6 50.4 L64.6 42 Q80 35 95.4 42 L94.4 50.4' },
        {
          d: 'M64.6 42 C59 31 70 24.6 80 24.6 C90 24.6 101 31 95.4 42 M72 39.6 Q70.6 30 80 24.6 M88 39.6 Q89.4 30 80 24.6',
        },
        { d: circle(80, 21.2, 3.4) },
        {
          d: dots([
            [69.6, 45.6],
            [76.6, 44.2],
            [83.4, 44.2],
            [90.4, 45.6],
          ]),
          role: 'soft',
        },
      ],
    },
    { episode: 776, chapter: 822, value: CHOPPER_CAP },
    // The same cap with a pink scarf wound thick round the middle of the
    // crown, knotted at his left with two short ends hanging; the cross on its
    // disc sits over the scarf at the front, the ring of dots below it. He
    // comes ashore on Whole Cake Island in it at 786 (ch. 827). The scarf is
    // gone when he bathes at Bege's at 827 (ch. 858), and the cap is his look
    // again from there.
    {
      episode: 786,
      chapter: 827,
      value: [
        CHOPPER_DOME,
        {
          d: 'M40.9 80 Q80 52 119.1 80 M35.6 108 Q49.2 98.2 62.8 94.4 M97.2 94.4 Q99.4 95 101.6 95.8 M121.4 105.9 Q122.9 106.9 124.4 108',
        },
        {
          d: 'M37.1 94 Q50.8 84.5 64.6 81.1 M95.4 81.1 Q99.5 82.2 103.6 83.7 M116.8 90.2 Q119.9 92 122.9 94',
          role: 'soft',
        },
        {
          d: dots([
            [44, 112],
            [52, 107.6],
            [60.4, 104.6],
          ]),
          role: 'soft',
        },
        ...CHOPPER_CAP_DETAILS,
        {
          d: 'M104 80 Q110 76.4 116 80 L116.6 91 Q110 94 104.6 91 Z M106.4 92.6 Q103.6 99 100.4 104.4 L104.8 107.2 Q108 101 109.4 93.6 M111.6 93.4 Q114.6 99.6 118.6 103.6 L114.8 106.8 Q111.4 101.6 109.8 93.8',
        },
        { d: 'M108 79 Q112 84 110 92', role: 'soft' },
        { d: 'M103 55 l-5 6 M112 61 l-6 7 M117.6 70 l-5 6', role: 'ambient' },
        CHOPPER_SHADOW,
      ],
    },
    { episode: 827, chapter: 858, value: CHOPPER_CAP },
    // A ninja's hood of dark cloth wound over the cap for Wano, the cross
    // large on its front, the antlers tucked into the puffed lobes at its
    // sides and the cap's brim still under it. Kin'emon's Garb-Garb dresses
    // him at 911 (ch. 921): "I'm a ninja!"
    {
      episode: 911,
      chapter: 921,
      value: [
        {
          d: 'M36 126 C16 126 10 96 28 84 C30 56 54 38 80 38 C106 38 130 56 132 84 C150 96 144 126 124 126',
        },
        { d: 'M30 86 Q42 104 38 124 M130 86 Q118 104 122 124', role: 'soft' },
        { d: CHOPPER_CROSS, role: 'accent' },
        { d: CHOPPER_BRIM },
        {
          d: 'M38 132 C36 142 40 150 48 154 M122 132 C124 142 120 150 112 154',
        },
        {
          d: 'M49 48 Q59 55 58 68 M80 38 Q74 49 80 58 M28 84 Q31 72 43 69 M132 84 Q129 72 117 69',
          role: 'soft',
        },
        {
          d: 'M108 50 l-5 6 M118 60 l-6 7 M124 72 l-6 7 M127 86 l-5 6',
          role: 'ambient',
        },
        { d: 'M138 98 l-5 5 M140 110 l-5 5 M134 120 l-4 4', role: 'ambient' },
        { d: 'M114 138 l-4 5 M118 146 l-4 4', role: 'ambient' },
        shadow(80, 172, 44),
      ],
    },
    // The samurai kabuto for Onigashima, worn in place of the cap: the ribbed
    // bowl ringed with studs, the neck guard of lames, the turned-back flaps,
    // the antlers out round it, and the forked crest at the front, the cross
    // nowhere on it. From 959 (ch. 959) until the festival after the raid,
    // where the cap is back, at 1080 (ch. 1053).
    {
      episode: 959,
      chapter: 959,
      value: [
        {
          d: 'M46 112 Q45 77 59 62 M66 56 Q71 53 78 52 M82 52 Q89 53 94 56 M101 62 Q115 77 114 112',
        },
        { d: 'M62 61 Q56 82 59 110 M98 61 Q104 82 101 110', role: 'soft' },
        {
          d: dots([
            [52, 104],
            [62, 107],
            [70, 108.5],
            [90, 108.5],
            [98, 107],
            [108, 104],
          ]),
          role: 'soft',
        },
        { d: 'M42 114 Q80 128 118 114' },
        { d: 'M40 120 Q80 138 120 120 L126 134 Q80 154 34 134 Z' },
        { d: 'M32 142 Q80 166 128 142', role: 'soft' },
        {
          d: 'M46 112 C34 104 24 108 24 120 C24 130 34 134 42 128 M114 112 C126 104 136 108 136 120 C136 130 126 134 118 128',
        },
        {
          d: 'M77 110 V69 C58 63 50 43 58 31 Q64 23 69 33 C56 30 63 59 77 60 L80 40 L83 60 C97 59 104 30 91 33 Q96 23 102 31 C110 43 102 63 83 69 V110 Z',
          role: 'accent',
        },
        ...moved(CHOPPER_ANTLERS, 'translate(20 -8) scale(0.75 1)'),
        { d: 'M104 62 l-4 6 M110 74 l-4 6 M113 88 l-4 6', role: 'ambient' },
        { d: 'M118 128 l-4 6 M122 136 l-4 6', role: 'ambient' },
        CHOPPER_SHADOW,
      ],
    },
    { episode: 1080, chapter: 1053, value: CHOPPER_CAP },
    // A space helmet for Egghead, a great round shell over the cap, turned a
    // little to his right: the strap of its goggles across the upper front,
    // the opening with its rim and the cap's brim standing out inside it, the
    // antlers out high at the sides, a collar ring at the neck. From 1092
    // (ch. 1063) until he leaves the island in the cap, at 1155 (ch. 1124).
    {
      episode: 1092,
      chapter: 1063,
      value: [
        {
          d: 'M44 146 C30 130 26 96 32 74 C40 48 62 36 84 36 C110 36 132 56 134 90 C136 116 128 136 116 146',
        },
        { d: 'M34 62 Q72 46 128 58 L130 68 Q72 56 32 72 Z' },
        { d: 'M86 36.4 C80 40 76 46 74 52', role: 'soft' },
        { d: ellipse(66, 108, 33, 36) },
        { d: ellipse(62, 109, 25, 30), role: 'soft' },
        {
          d: 'M88 88 l5 -2 M90.5 100 l5 -1 M90.5 113 l5 0 M88 126 l5 1',
          role: 'ambient',
        },
        { d: 'M42 91 Q62 84 82 91 M39 98 Q62 91 85 98', role: 'accent' },
        ...moved(CHOPPER_ANTLERS.slice(0, 1), 'translate(1 -18) scale(0.84 1)'),
        ...moved(
          CHOPPER_ANTLERS.slice(1, 2),
          'translate(160 -16) scale(0.74 1) translate(-160 0)',
        ),
        {
          d: 'M114 48 l-5 6 M124 60 l-6 7 M130 76 l-6 7 M133 94 l-5 6 M131 112 l-5 6',
          role: 'ambient',
        },
        { d: 'M44 146 C42 160 118 160 116 146 M44 146 Q80 156 116 146' },
        shadow(80, 174, 44),
      ],
    },
    { episode: 1155, chapter: 1124, value: CHOPPER_CAP },
    // A red Viking helmet of Elbaf worn over the cap: the round dome with a
    // gold strap and its bosses over the top, the wide brim, the cap's brim
    // showing under it, and gold caps on the antler tips. From 1158
    // (ch. 1128).
    {
      episode: 1158,
      chapter: 1128,
      value: [
        { d: 'M40 104 C36 60 56 42 80 42 C104 42 124 60 120 104' },
        {
          d: 'M72 43 C68 60 68 82 70 100 L90 100 C92 82 92 60 88 43',
          role: 'accent',
        },
        { d: `${circle(80, 62, 3.5)} ${circle(80, 82, 3.5)}`, role: 'soft' },
        {
          d: dots([
            [50, 72],
            [54, 90],
            [110, 72],
            [106, 90],
          ]),
          role: 'soft',
        },
        { d: 'M22 112 Q80 86 138 112 L142 120 Q80 96 18 120 Z' },
        { d: 'M34 116 Q80 103 126 116 L129 136 Q80 121 31 136 Z' },
        ...moved(CHOPPER_ANTLERS, 'translate(6 -10) scale(0.925 1)'),
        ...moved(CHOPPER_EARS, 'translate(0 14)'),
        {
          d: 'M17 42 L24 44 M11 53 L16 48 M26 52 L32 56 M143 42 L136 44 M149 53 L144 48 M134 52 L128 56',
          role: 'soft',
        },
        {
          d: 'M102 52 l-4 6 M110 62 l-5 6 M114 74 l-5 6 M117 88 l-4 6',
          role: 'ambient',
        },
        { d: 'M120 112 l-3 4 M130 114 l-3 4', role: 'ambient' },
        CHOPPER_SHADOW,
      ],
    },
  ],

  // The same hat, the flame gone: the hat itself takes his colour, and a thin
  // wisp of smoke rises where the flame stood. He dies at Marineford at 483
  // (ch. 574).
  'portgas-d-ace': [
    {
      episode: 483,
      chapter: 574,
      value: [
        ...ACE_HAT_OUT,
        { d: 'M80 52 C54 38 106 31 77 13', role: 'ambient', dashed: true },
      ],
    },
    // His grave in the New World: a plain block of stone with his knife
    // stuck upright in its top, and the hat, the flame long gone, hung tilted
    // on the hilt, the string of beads hanging from the brim. He is buried
    // there at 505 (ch. 590).
    {
      episode: 505,
      chapter: 590,
      value: [
        {
          d: 'M0 142 C12 141 22 140 34 140 M116 134 C130 133 146 132 160 132',
          role: 'ambient',
        },
        {
          d: 'M34 150 V122 H104 V150 M34 122 L46 112 H116 L104 122 M116 112 V140 L104 150',
        },
        { d: 'M108 126 l6 -5 M108 137 l6 -5 M108 147 l4 -3', role: 'ambient' },
        {
          d: 'M72 117 V108 M56 108 Q72 102 88 108 L86 112 Q72 108 58 112 Z M67 88 L75 84 M66 95 L75 91 M67 102 L76 98',
          role: 'soft',
        },
        {
          d: 'M67 106 C64 97 63 87 65.5 77.6 M77 106 C73.5 97 73 87 74.5 76.6',
        },
        ...moved(
          ACE_HAT_OUT,
          'translate(78 54) rotate(-18) scale(0.56) translate(-80 -100)',
        ),
        {
          d: dots([
            [108, 66],
            [109, 72],
            [109, 78],
            [108, 84],
            [106, 89],
            [103, 93],
          ]),
          role: 'soft',
        },
        shadow(74, 156, 50),
      ],
    },
  ],

  'bon-clay': [
    // The hand that copies a face aboard the Merry.
    {
      episode: 92,
      chapter: 156,
      value: [
        ...moved(softened(BENTHAM), 'translate(-6 15) scale(0.78)'),
        {
          d: 'M119 150L104 126Q97 107 112 118L118 125L113 94Q118 85 123 100L127 110L125 82Q132 76 134 90L136 108L139 88Q146 83 145 101L144 114Q157 94 154 116L146 147Z',
          role: 'accent',
        },
        { d: 'M117 150L148 146L150 161L121 165Z' },
        shadow(80, 188, 47),
      ],
    },
    // The slipper at the Gate of Justice.
    {
      episode: 451,
      chapter: 548,
      value: [
        {
          d: 'M19 143V76A61 61 0 0 1 141 76V143M30 138V77A50 50 0 0 1 130 77V143M76 28V133M85 28V133',
        },
        {
          d: 'M33 68H43M117 68H127M33 100H43M117 100H127M44 43L53 52M116 43L107 52',
          role: 'soft',
        },
        ...BENTHAM_SLIPPER,
        {
          d: 'M53 142C23 120 58 89 71 109Q91 132 58 127Q42 126 50 113M65 139L87 119Q106 95 120 121',
          role: 'accent',
        },
        { d: wave(181), role: 'ambient' },
        shadow(80, 188, 47),
      ],
    },
  ],

  // The saxophone, smaller, before the sea off Whisky Peak: on the horizon
  // the fire and smoke of his ship going up, a swirl taller than the town.
  // Nothing of the ship or of him is seen. The crew watch it at 67 (ch. 113,
  // below his record's chapter, so pinned at 114 with his record).
  // He walks into Nanohana at 111 (ch. 180) with a sticking plaster on his
  // cheek: the same saxophone, whole, carries two strips of it crossed.
  'igaram': [
    {
      episode: 67,
      chapter: 114,
      value: [
        ...moved(IGARAM_SAX.slice(0, 10), 'translate(-4 46) scale(0.66)'),
        shadow(50, 172, 26),
        { d: 'M2 120 H32 M72 120 H158', role: 'ambient' },
        {
          d: 'M98 120 C88 102 96 84 104 74 C112 62 104 44 114 30 C124 16 142 16 150 30 C158 44 150 62 136 60 C124 58 124 46 134 44 C141 43 143 51 137 53',
          role: 'ambient',
        },
        {
          d: 'M110 120 C122 104 106 92 116 80 C124 70 142 74 144 86 C146 98 132 100 130 92',
          role: 'ambient',
        },
        {
          d: 'M134 120 C142 110 138 102 146 96 C152 92 158 98 156 104 M86 120 C82 112 86 104 92 100',
          role: 'ambient',
          dashed: true,
        },
        { d: 'M78 134 q10 -4 20 0 t20 0 t20 0 t20 0', role: 'ambient' },
        {
          d: 'M70 150 q10 -4 20 0 t20 0 t20 0 t20 0 t10 0',
          role: 'ambient',
          dashed: true,
        },
      ],
    },
    {
      episode: 111,
      chapter: 180,
      value: [
        ...IGARAM_SAX,
        { d: PLASTER, transform: 'translate(70 134) rotate(35) scale(0.8)' },
        { d: PLASTER, transform: 'translate(70 134) rotate(-35) scale(0.8)' },
      ],
    },
  ],

  // Dorry falls, returns to the duel and breaks his blade. Armed again at Elbaf, then winged with a trident.
  'dorry': [
    {
      episode: 73,
      chapter: 120,
      value: [
        ...moved(
          alabastaArt.dorry.slice(0, -1),
          'translate(-4 164) rotate(-78) scale(0.76)',
        ),
        { d: 'M8 167Q77 145 152 167Q80 191 8 167ZM60 164Q79 152 99 164Z' },
        shadow(80, 188, 56),
      ],
    },
    {
      episode: 77,
      chapter: 127,
      value: [
        ...alabastaArt.dorry,
        {
          d: 'M7 166L54 74L62 78L15 170ZM46 86Q30 84 18 69Q7 89 9 109Q25 94 42 98Z',
        },
      ],
    },
    {
      episode: 78,
      chapter: 129,
      value: [
        ...alabastaArt.dorry.slice(0, -2),
        {
          d: 'M20 123L13 95L21 99L24 90L31 110M5 129L30 122M14 128L23 175L31 173L22 127',
        },
        { d: 'M123 143L144 164L134 176L115 151L116 139L122 146Z' },
        shadow(80, 188, 49),
      ],
    },
    { episode: 1112, chapter: 1079, value: alabastaArt.dorry },
    {
      episode: 1180,
      chapter: 1150,
      value: [
        ...moved(BAT_WING, 'translate(122 143) scale(-0.45 0.66)'),
        ...alabastaArt.dorry,
        { d: 'M11 88Q2 76 3 49L8 59M26 87Q42 79 40 44L33 57' },
      ],
    },
  ],

  // The same mast and rope, and a wisp of gunsmoke drifting off the coils:
  // a Billions agent shoots him where he is tied, off the page, at 95
  // (ch. 159).
  'mr-11': [
    {
      episode: 95,
      chapter: 159,
      value: [
        ...alabastaArt['mr-11'],
        {
          d: 'M98 92 C110 88 108 78 118 72 C128 66 124 56 134 50 C142 46 140 38 148 34',
          role: 'ambient',
          dashed: true,
        },
      ],
    },
  ],

  // The top hat alone in the snow after the blast.
  'hiluluk': [
    {
      episode: 86,
      chapter: 145,
      value: [
        { d: 'M36 131L26 40Q74 19 127 37L119 128M26 40Q78 64 127 37' },
        { d: 'M34 104Q78 118 121 102L119 127Q78 143 36 130Z', role: 'accent' },
        { d: 'M35 119Q-9 125 13 144Q77 173 148 142Q163 125 120 118' },
        {
          d: 'M92 66L115 55M94 79L113 68M96 92L111 82M8 172Q38 162 57 173M105 168Q123 161 150 172',
          role: 'ambient',
        },
        shadow(80, 188, 47),
      ],
    },
  ],

  'nefertari-cobra': [
    {
      episode: 1081,
      chapter: 1054,
      value: [
        ...moved(NEFERTARI_COBRA_HEAD, 'translate(0 7) scale(0.79)'),
        {
          d: 'M90 148L147 126L155 165L101 182ZM101 151L116 145L119 157L105 161ZM124 143L142 137M126 150L144 144M109 169L145 156',
        },
        shadow(80, 188, 47),
      ],
    },
  ],

  // The same sword on the same robe, and over them one of the falcon's wings
  // he flies on, spread, its flight feathers barred dark and light. He shows
  // the Zoan when he swoops on Vivi's captors at 106 (ch. 169).
  // At 125 (ch. 208) his feathers drift down onto them as he flies the bomb
  // up out of the city.
  // At 130 (ch. 217) he leaves a desert clinic on foot and forgets his
  // headscarf: the white cloth alone, hanging, the stars of the robe on it,
  // and beside it the wing he still has.
  'pell': [
    {
      episode: 106,
      chapter: 169,
      value: [...PELL_ROBE_AND_SWORD, ...PELL_WING],
    },
    {
      episode: 125,
      chapter: 208,
      value: [
        ...PELL_ROBE_AND_SWORD,
        ...PELL_WING,
        { d: FEATHER, transform: 'translate(60 124) rotate(70)' },
        { d: FEATHER, transform: 'translate(128 24) rotate(20)' },
      ],
    },
    {
      episode: 130,
      chapter: 217,
      value: [
        ...moved(PELL_SCARF, 'translate(44.4 38.4) scale(0.8)'),
        ...moved(PELL_WING, 'translate(2 20) scale(0.8)'),
        shadow(108, 188, 40),
      ],
    },
  ],

  // Wax at Little Garden, then dehydration and the broken wax shell.
  'mr-3': [
    {
      episode: 73,
      chapter: 120,
      value: [
        ...moved(softened(MR_3_HEAD), 'translate(19 0) scale(0.76)'),
        {
          d: 'M22 146Q79 130 138 146L130 158Q120 152 119 167Q110 183 103 154L69 155Q64 172 58 157L45 154Q41 188 33 162Z',
          role: 'accent',
        },
        shadow(80, 188, 47),
      ],
    },
    {
      episode: 104,
      chapter: 166,
      value: [
        ...moved(softened(MR_3_HEAD), 'translate(39 6) scale(0.51 0.75)'),
        {
          d: 'M55 99L62 103L59 108M105 99L98 103L101 108M65 118L69 122M95 118L91 122',
        },
        {
          d: 'M17 145L53 139L45 151L54 157L36 162L22 158ZM64 143L92 140L85 153L94 160L67 168L72 154ZM106 139L146 145L135 162L105 157L114 151Z',
          role: 'accent',
        },
        shadow(80, 188, 47),
      ],
    },
    {
      episode: 109,
      chapter: 176,
      value: [
        ...moved(softened(MR_3_HEAD), 'translate(16 0) scale(0.8)'),
        {
          d: 'M7 119L29 137L23 149L48 145L47 159L73 158L65 177Q11 175 7 119ZM153 119L131 137L137 149L112 145L113 159L87 158L95 177Q149 175 153 119Z',
          role: 'accent',
        },
        shadow(80, 188, 47),
      ],
    },
  ],

  // Karoo in profile, a white band now tied round his near wing and knotted on
  // top: the crew's arm bands, tied on at 92 (ch. 157). The X they hide is
  // not drawn. The bands are off at the farewell, when the crew bare the
  // mark, at 129 (ch. 216).
  'karoo': [
    {
      episode: 92,
      chapter: 157,
      value: [
        {
          d: 'M36 120 C36 98 58 90 82 94 C98 96 106 104 108 112 C112 134 94 148 70 148 C48 148 36 138 36 120 Z',
        },
        { d: 'M38 112 L16 98 L24 112 L12 114 L36 124' },
        {
          d: 'M94 97 C100 86 100 74 99 64 C96 58 96 54 99 50 M124 46 L148 50 C153 54 151 59 144 61 L122 61 C116 78 118 98 108 114',
        },
        { d: 'M99 50 C99 30 125 28 124 46' },
        { d: 'M99 50 Q112 45 124 46 M100 53 L97 66', role: 'soft' },
        { d: 'M128 49 Q131 55 127 60', role: 'soft' },
        { d: 'M52 96 C54 84 80 82 86 94 L94 88', role: 'accent' },
        { d: 'M50 104 h20 v16 q-10 5 -20 0z', role: 'soft' },
        {
          d: 'M103 80 L114 104 M110 104 h16 q3 8 0 16 h-16 q-3 -8 0 -16z M122 104 L128 90',
        },
        {
          d: 'M70 112 C78 107 90 103 98 106 C103 110 102 120 96 123 C86 127 74 128 64 124',
        },
        { d: 'M78 108.8 Q81.5 118 79.5 127.6 M87 106.4 Q90.5 116 88.5 126.4' },
        { d: 'M82 107.6 L76 101 M83.6 107.2 L86 99', role: 'soft' },
        { d: 'M98 130 l6 -4 M92 140 l6 -4', role: 'ambient' },
        {
          d: 'M64 148 L60 174 M84 148 L88 174 M52 176 l8 -2 l8 2 M80 176 l8 -2 l8 2',
        },
        shadow(74, 186, 42),
      ],
    },
    { episode: 129, chapter: 216, value: alabastaArt.karoo },
  ],

  // Her new beret in 3/4, puffed out into an apple: two round lobes with a
  // dimple between them, a stalk and a leaf standing out of it, the rim
  // band under the overhang, the far side hatched. She wears it in place of
  // the brimmed hat when she is seen again at 1149 (ch. 1115).
  'miss-goldenweek': [
    {
      episode: 1149,
      chapter: 1115,
      value: [
        {
          d: 'M40 118 C24 112 16 94 22 80 C28 66 42 60 56 62 C66 63 74 66 82 72 C90 64 100 60 112 60 C130 62 144 78 140 96 C138 108 132 116 122 118',
        },
        { d: 'M40 118 C56 126 104 126 122 118' },
        { d: 'M48 122.5 V129 C58 138 104 138 114 129 V122.5' },
        { d: 'M68 70 C74 78 90 78 96 66', role: 'soft' },
        { d: 'M82 74 C82 64 84 56 88 50', role: 'accent' },
        {
          d: 'M84 58 C76 44 62 40 52 44 C58 58 72 62 84 58 Z M84 58 Q68 50 54 45',
          role: 'accent',
        },
        {
          d: 'M118 72 l6 -6 M126 84 l8 -6 M130 98 l8 -6 M126 110 l8 -6',
          role: 'ambient',
        },
        {
          d: 'M58 127 l4 -3 M70 128 l4 -3 M82 128 l4 -3 M94 128 l4 -3 M106 126 l3 -2',
          role: 'ambient',
        },
        { d: 'M32 88 Q36 76 48 72', role: 'soft' },
        shadow(80, 156, 48),
      ],
    },
  ],

  // His sword, smaller, and beside it the jackal's paw he fights Crocodile
  // with: the white wraps at the wrist, the black-furred hand closed in a
  // fist, four long curved claws below the knuckles. He shows the Zoan at
  // 120 (ch. 196).
  'chaka': [
    {
      episode: 120,
      chapter: 196,
      value: [
        ...moved(
          CHAKA_SWORD,
          'translate(44 106) scale(0.82) translate(-80 -106)',
        ),
        ...CHAKA_PAW,
        shadow(46, 184, 26),
      ],
    },
  ],

  // His spade in its sheath, smaller, and beside it the foreleg of the bison
  // he becomes: the plated bracer he keeps on the forearm, the shaggy black
  // fur hatched where it turns away, and the cloven hoof under the tuft.
  // He shows the Zoan at 81 (ch. 135).
  'dalton': [
    {
      episode: 81,
      chapter: 135,
      value: [
        ...moved(DALTON_SPADE, 'translate(-12 22) scale(0.78)'),
        ...DALTON_FORELEG,
        shadow(86, 186, 68),
      ],
    },
  ],

  // The axe breaks at Little Garden. Restored at Elbaf, then a bat wing unfolds behind the helm.
  'brogy': [
    {
      episode: 78,
      chapter: 129,
      value: [
        ...alabastaArt.brogy.slice(0, -2),
        {
          d: 'M11 172L81 155L76 162L87 163L14 180ZM98 152L106 145Q127 149 140 128Q155 144 151 171Q130 158 109 167Z',
        },
        shadow(80, 188, 49),
      ],
    },
    { episode: 1112, chapter: 1079, value: alabastaArt.brogy },
    {
      episode: 1180,
      chapter: 1150,
      value: [
        ...moved(BAT_WING, 'translate(36 149) scale(0.46 0.92)'),
        ...alabastaArt.brogy,
      ],
    },
  ],

  // The same counter, glass and bandanna, the diamonds gone soft, and
  // spikes bursting out through the cloth on every side: she shows the
  // Spike-Spike Fruit against Nami at 117 (ch 190 p14-16).
  'miss-doublefinger': [
    {
      episode: 117,
      chapter: 190,
      value: [
        ...DOUBLEFINGER_CAFE,
        { d: DOUBLEFINGER_DIAMONDS, role: 'soft' },
        {
          d: 'M28 134 L6 130 L32 142 M44 154 L26 172 L50 160 M66 160 L82 182 L72 154 M88 134 L112 138 L86 144 M52 110 L50 86 L58 109',
          role: 'accent',
        },
      ],
    },
  ],

  // The same tie and sunglasses, the baubles gone soft, and beside them a
  // mole's forearm come up out of its burrow, the four long claws hooked
  // over: she digs under the gate as a mole-woman from 113 (ch 184). A Zoan
  // form, so it stays.
  'miss-merry-christmas': [
    {
      episode: 113,
      chapter: 184,
      value: [
        ...MERRY_CHRISTMAS_TIE,
        { d: MERRY_CHRISTMAS_BAUBLES, role: 'soft' },
        ...MERRY_CHRISTMAS_GLASSES,
        { d: 'M102 166 C110 156 146 156 154 166 C146 172 110 172 102 166 Z' },
        { d: 'M108 166 C116 162 140 162 148 166', role: 'ambient' },
        {
          d: 'M118 165 C118 150 116 138 114 128 M140 165 C140 150 144 138 146 128',
        },
        {
          d: 'M114 128 C110 120 112 112 118 110 C126 106 138 106 144 110 C150 114 150 122 146 128',
        },
        { d: 'M136 150 l5 -3 M136 140 l6 -3 M138 130 l6 -3', role: 'ambient' },
        {
          d: 'M116 113 C110 101 112 92 119 85 C119 95 120 104 123 110 M125 108 C122 96 126 87 134 82 C131 93 131 101 131 107 M133 107 C134 96 139 89 147 86 C143 95 140 102 139 108 M141 110 C144 101 150 97 157 97 C152 103 149 108 146 114',
          role: 'accent',
        },
      ],
    },
  ],

  // The same cigarette over the same fleet, an iron cuff closed round its
  // middle, the cigarette cut where the cuff covers it and the ember gone
  // soft: she binds a pirate with the Cage-Cage Fruit at 130 (ch 217 p2-3).
  'hina': [
    {
      episode: 130,
      chapter: 217,
      value: [
        {
          d: 'M20 98 L57 81.4 M82 70.2 L118 54 M26 110 L61 94.3 M85.5 83.3 L124 66',
        },
        ...HINA_CIGARETTE,
        { d: HINA_EMBER, role: 'soft' },
        ...HINA_SMOKE_AND_FLEET,
        {
          d: 'M56 72 C49 76 53 94 62 98 M80 61 C73 65 77 83 86 87 M56 72 C64 68 72 64 80 61 M62 98 C70 94 78 90 86 87',
          role: 'accent',
        },
        { d: 'M76 70 l3 5 M80 80 l3 5 M64 76 l2 4', role: 'ambient' },
      ],
    },
  ],

  'nico-robin': [
    // Swept-back hair, sunglasses and two cupped hands.
    {
      episode: 524,
      chapter: 605,
      value: [
        {
          d: 'M80 48Q24 38 31 96L20 148L43 139L47 91Q60 64 80 61Q102 65 113 91L117 139L140 148L129 96Q136 37 80 48Z',
        },
        {
          d: 'M59 33Q80 19 101 33M43 40Q48 74 75 49L72 34Q54 30 43 40ZM117 40Q112 74 85 49L88 34Q106 30 117 40ZM74 40H86',
        },
        ...ROBIN_JAW,
        ...ROBIN_FLOWER,
        {
          d: 'M62 184Q19 182 12 145Q20 137 31 162L48 168L36 155Q38 146 55 158M98 184Q141 182 148 145Q140 137 129 162L112 168L124 155Q122 146 105 158',
        },
        { d: 'M33 87Q42 63 57 60M127 87Q118 63 103 60', role: 'soft' },
      ],
    },
  ],
}
