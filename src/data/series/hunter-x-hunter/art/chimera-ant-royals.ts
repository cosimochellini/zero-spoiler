import {
  type Drawings,
  moved,
  type Redrawings,
  type Stroke,
} from '~/data/art/stroke'
import { shadow } from '~/lib/svg/primitives'

/**
 * The rock of the nest's ceiling and the cocoon Menthuthuyoupi waits in: its
 * stalk, its shell in tint and the far side hatched. The rock and the shell
 * stay in all three of his drawings.
 */
export const YOUPI_ROCK: Stroke = {
  d: 'M4 20 Q40 12 80 18 T156 16 M18 16 l4 -8 M44 14 l3 -7 M110 15 l4 -8 M136 14 l3 -7',
  role: 'ambient',
}
const YOUPI_STALK: Stroke = {
  d: 'M76 18 Q74 30 77 42 M84 18 Q86 30 83 42 M76 26 L84 30 L76 34 L84 38',
  role: 'soft',
}
export const YOUPI_SHELL: Stroke[] = [
  // The twisted silk at the neck of Youpi’s cocoon.
  { d: 'M75 41 Q60 42 54 56 M86 41 Q101 45 107 56' },

  {
    d: 'M80 42 C106 42 118 76 117 108 C116 140 100 162 80 162 C60 162 44 140 43 108 C42 76 54 42 80 42 Z',
    role: 'accent',
  },
  {
    d: 'M106 62 l6 -4 M110 80 l6 -4 M112 98 l6 -4 M112 116 l6 -4 M110 134 l6 -4 M104 150 l6 -4',
    role: 'ambient',
  },
]

/**
 * The split down the front of the cocoon once he has hatched, its torn rim
 * and the empty inside hatched. His death keeps it.
 */
export const YOUPI_SPLIT: Stroke[] = [
  {
    d: 'M74 50 L72 62 L67 70 L66 84 L60 96 L62 112 L58 124 L66 138 L70 152 L80 160 L88 150 L94 140 L98 128 L104 116 L100 102 L104 88 L96 76 L94 64 L88 56 Z',
  },
  {
    d: 'M70 74 l14 -12 M66 92 l26 -22 M64 110 l34 -28 M64 126 l36 -30 M70 138 l28 -24 M76 150 l16 -14',
    role: 'ambient',
  },
]

// Youpi’s close crop, thick neck and broad shoulders after hatching (ch. 206).
const YOUPI_HATCHED: Stroke[] = [
  { d: 'M50 72 V53 Q48 23 80 22 Q112 23 110 53 V72 L92 90 H68 Z' },
  {
    d: 'M50 52 L56 42 Q80 36 104 42 L110 52 M56 40 L61 30 M64 39 L70 25 M74 38 L79 23 M85 38 L89 24 M96 39 L99 30',
    role: 'soft',
  },
  {
    d: 'M52 73 L45 101 L22 114 Q10 121 8 155 L34 163 L42 149 M108 73 L115 101 L138 114 Q150 121 152 155 L126 163 L118 149',
  },
  {
    d: 'M35 126 Q54 120 80 129 Q106 120 125 126 M80 129 V148 Q59 161 39 148 L44 171 M80 148 Q101 161 121 148 L116 171',
    role: 'accent',
  },
  {
    d: 'M51 98 L69 117 M109 98 L91 117 M63 158 L80 163 L97 158 M80 163 V174',
    role: 'soft',
  },
  {
    d: 'M34 182 l10 -6 l4 7 Z M112 184 l12 -2 l-4 -7 Z M60 186 l6 -3 l1 4 Z',
    role: 'soft',
  },
]

/** The pair of wings he grows behind his shoulders, each with a vein. */
const YOUPI_WINGS: Stroke[] = [
  {
    d: 'M46 96 C30 63 8 53 5 66 Q2 88 40 104 M114 96 C130 63 152 53 155 66 Q158 88 120 104',
  },
  { d: 'M37 95 L13 70 M123 95 L147 70', role: 'soft' },
]

/**
 * Peggy's black coat in 3/4, open over his yellow turtleneck: the rolled
 * collar in tint, the coat's far half hatched, the sleeves closing round
 * like flippers over the four-fingered hands hidden in them, the fingers
 * only a soft hint. His death lays this same coat on the floor of the nest.
 */
const PEGGY_COAT: Stroke[] = [
  { d: 'M64 30 V40 Q78 47 92 41 V31 Q78 37 64 30 Z', role: 'accent' },
  { d: 'M64 35 Q78 42 92 36', role: 'soft' },
  {
    d: 'M64 38 L36 50 L24 118 Q22 134 32 140 Q42 136 44 120 L48 82 V172 H106 V84 L110 118 Q112 130 120 134 Q128 130 126 116 L116 52 L92 40',
  },
  {
    d: 'M27 126 Q30 133 34 136 M32 122 Q36 129 40 131 M114 120 Q117 126 121 128',
    role: 'soft',
  },
  {
    d: 'M66 42 L74 98 L62 108 M90 42 L82 98 L94 108 M74 98 L78 172',
    role: 'soft',
  },
  { d: 'M82 98 L80 172 M70 120 h0.01 M70 142 h0.01', role: 'soft' },
  {
    d: 'M94 60 l7 -5 M94 76 l8 -6 M92 118 l9 -6 M92 134 l9 -6 M92 150 l9 -6 M92 164 l8 -5',
    role: 'ambient',
  },
  { d: 'M112 66 l5 -3 M114 82 l5 -3 M116 98 l5 -3', role: 'ambient' },
]

/**
 * The Queen's swollen abdomen in tint, its bands soft and its underside
 * hatched; her body rising from its front, one antenna and the stump of the
 * other, the right arm and the stump of the left forearm, and two legs. Her
 * first drawing and her death share it.
 */
const QUEEN_ABDOMEN: Stroke[] = [
  {
    d: 'M66 100 C70 72 108 60 134 74 C156 88 158 134 136 150 C114 164 80 160 68 138 C62 126 62 112 66 100 Z',
    role: 'accent',
  },
  {
    d: 'M84 70 Q72 112 86 156 M106 64 Q94 112 108 159 M128 72 Q118 112 130 154',
    role: 'soft',
  },
  {
    d: 'M96 156 l6 -6 M108 158 l8 -8 M120 156 l8 -8 M132 150 l8 -8 M143 138 l6 -6',
    role: 'ambient',
  },
]
const QUEEN_BODY: Stroke[] = [
  {
    d: 'M70 94 C64 88 60 76 58 64 C56 52 44 50 42 60 C40 72 48 88 58 100 C62 104 68 100 70 94 Z',
  },
  { d: 'M60 58 l5 -3 M62 70 l6 -4 M65 82 l5 -3', role: 'ambient' },
  {
    d: 'M44 54 L30 51 L18 37 L25 27 L48 24 L61 34 L56 50 Z M20 39 L11 48 L22 57 L20 47 L29 46 M36 48 L50 31 L57 37 L52 42',
  },
  {
    d: 'M45 24 L56 14 L58 4 M55 15 L69 15 L75 8 M65 15 L72 22 M30 26 L23 17 L22 9 M26 21 L16 20',
    role: 'soft',
  },
  {
    d: 'M58 72 L68 82 M65 85 l6 -5 M42 63 L58 68 M44 77 L62 82 M24 34 l5 -3 M32 38 l6 -5 M35 30 l4 -2 M56 58 Q79 48 93 69 L88 71',
    role: 'soft',
  },
]
const NEST_FLOOR: Stroke = { d: 'M6 158 H156', role: 'ambient' }

/**
 * Shaiapouf's frilly white shirt from the front, the cascade of ruffles
 * down its chest in tint, ruffled cuffs and the black trousers hatched. His
 * death lays it on the ground.
 */
export const POUF_SHIRT: Stroke[] = [
  { d: 'M66 28 L64 40 Q80 47 96 40 L94 28 M66 28 Q80 34 94 28' },
  {
    d: 'M64 38 C50 42 40 46 36 52 L22 114 M38 118 L46 80 L48 142 H112 L114 80 L122 118 M138 114 L124 52 C120 46 110 42 96 38',
  },
  { d: 'M22 114 q4 7 8 2 q3 7 8 2 M122 118 q4 6 8 0 q3 6 8 -4', role: 'soft' },
  {
    d: 'M72 44 q2.7 8 5.3 0 q2.7 8 5.3 0 q2.7 8 5.3 0 M68 58 q3 8 6 0 q3 8 6 0 q3 8 6 0 q3 8 6 0 M64 73 q3.2 8 6.4 0 q3.2 8 6.4 0 q3.2 8 6.4 0 q3.2 8 6.4 0 q3.2 8 6.4 0 M60 89 q3.3 8 6.7 0 q3.3 8 6.7 0 q3.3 8 6.7 0 q3.3 8 6.7 0 q3.3 8 6.7 0 q3.3 8 6.7 0',
    role: 'accent',
  },
  {
    d: 'M72 44 L68 58 L64 73 L60 89 M88 44 L92 58 L96 73 L100 89',
    role: 'soft',
  },
  { d: 'M80 98 V142 M80 112 h0.01 M80 128 h0.01', role: 'soft' },
  {
    d: 'M54 100 Q58 122 56 140 M106 100 Q102 122 104 140 M42 66 Q44 84 40 98 M118 66 Q116 84 120 98',
    role: 'soft',
  },
  {
    d: 'M48 142 V152 H112 V142 M48 152 L46 186 M112 152 L114 186 M80 156 V186',
  },
  {
    d: 'M100 160 l8 -5 M100 172 l8 -5 M100 184 l8 -5 M102 147 l6 -4',
    role: 'ambient',
  },
]

/** The shirt turned a little and set back between the wings. */
const POUF_TURNED =
  'translate(78 110) scale(0.66 0.66) skewY(-4) translate(-80 -110)'

/**
 * His butterfly wings opened behind the shirt: the near pair with a vein
 * each, the far pair smaller and hatched.
 */
const POUF_WINGS: Stroke[] = [
  // Shaiapouf’s parted fringe and the branching veins of the forewings.
  {
    d: 'M58 55 Q49 12 78 16 Q106 11 99 53 L92 41 L91 59 L80 30 L75 45 L71 32 L63 58 L62 44 Z',
  },
  {
    d: 'M64 34 Q66 22 76 21 M84 21 Q97 26 94 36 M40 56 Q25 55 15 45 M48 65 Q29 67 22 62 M105 65 Q129 59 144 41 M113 64 L131 68 M122 57 L125 47 M35 51 L34 39',
    role: 'soft',
  },

  {
    d: 'M56 69 C44 42 22 22 8 28 C0 34 6 58 22 74 C30 82 38 88 45 90 M57 128 C40 122 18 124 16 140 C16 154 36 152 57 138',
  },
  { d: 'M54 72 Q34 50 14 36 M54 132 Q32 134 22 146', role: 'soft' },
  {
    d: 'M98 66 C112 42 132 30 146 34 C156 38 150 58 136 70 C128 78 120 84 111 86 M100 124 C116 120 136 122 138 134 C140 146 124 144 100 134',
  },
  {
    d: 'M128 42 l6 -4 M136 50 l6 -4 M128 62 l6 -4 M124 128 l5 -4 M130 136 l5 -4',
    role: 'ambient',
  },
]

/**
 * Cheetu's cut-off shorts in mid-stride, one leg thrown forward and one
 * back, seen a little from above into the waist, the frayed hems in tint
 * and the inside of the waist and the legs hatched. All his drawings keep
 * them.
 */
export const CHEETU_SHORTS: Stroke[] = [
  { d: 'M48 58 Q80 50 112 58 V70 Q80 62 48 70 Z' },
  { d: 'M48 58 Q80 66 112 58', role: 'soft' },
  { d: 'M60 60 l6 -4 M70 61 l8 -6 M84 61 l8 -6 M98 60 l5 -3', role: 'ambient' },
  { d: 'M48 70 L22 120 M112 70 L136 128 M58 134 L80 96 L100 138' },
  {
    d: 'M22 120 l4 6 l4 -5 l4 6 l4 -5 l4 6 l4 -5 l4 6 l4 -5 l4 6 l4 -5 M100 138 l4 4 l4 -6 l4 5 l4 -6 l4 5 l4 -6 l4 4 l4 -5 l4 1',
    role: 'accent',
  },
  { d: 'M22 120 Q40 110 58 134 M100 138 Q118 122 136 128', role: 'soft' },
  { d: 'M80 66 V96 M62 76 Q66 88 56 94 M98 76 Q94 88 104 94', role: 'soft' },
  {
    d: 'M34 118 l8 -6 M42 122 l10 -8 M108 132 l8 -6 M116 130 l10 -8',
    role: 'ambient',
  },
  { d: 'M106 82 l6 -4 M110 96 l6 -4 M114 110 l6 -4', role: 'ambient' },
  { d: 'M62 63 V70 M98 63 V70', role: 'soft' },
]

/**
 * Colt's white flag on its stick: the stick, its cap, the cloth in tint
 * with its folds, the far side hatched, and the ties. Kurt's return as Colt
 * draws it beside his vest.
 */
export const COLT_FLAG: Stroke[] = [
  { d: 'M56 152 L66 24 M61 152 L71 25' },
  { d: 'M66 24 Q68.5 19 71 25', role: 'soft' },
  {
    d: 'M70 30 C88 22 106 42 132 30 C130 48 134 66 140 82 C116 92 96 72 67 84',
    role: 'accent',
  },
  { d: 'M88 30 Q94 52 88 80 M112 38 Q118 60 114 84', role: 'soft' },
  {
    d: 'M92 52 l5 -3 M92 64 l5 -3 M116 58 l5 -3 M116 70 l5 -3',
    role: 'ambient',
  },
  { d: 'M69 34 l5 2 M66.8 76 l5 2', role: 'soft' },
]

/** The King, the Royal Guards and the Squadron Leaders closest to the Queen (#1021). */
// Flared brow, patterned carapace and the long antennae on either side.
export const MERUEM_SHELL: Stroke[] = [
  {
    d: 'M24 49 Q25 15 46 12 Q80 4 114 12 Q135 15 136 49 L152 58 Q135 73 111 71 L80 90 L49 71 Q25 73 8 58 Z',
  },
  { d: 'M24 49 Q80 31 136 49 M8 58 Q80 40 152 58 M49 71 Q80 64 111 71' },
  {
    d: 'M46 12 Q56 22 58 42 M114 12 Q104 22 102 42 M63 10 Q68 27 80 36 Q92 27 97 10',
    role: 'soft',
  },
  {
    d: 'M37 24 l6 -2 1 7 -6 3 Z M45 36 l4 -1 1 5 -4 1 Z M123 24 l-6 -2 -1 7 6 3 Z M115 36 l-4 -1 -1 5 4 1 Z',
    role: 'soft',
  },
  {
    d: 'M25 67 Q16 93 38 114 Q27 89 39 71 M135 67 Q144 93 122 114 Q133 89 121 71',
  },
  { d: 'M57 71 l7 5 M67 70 l9 8 M79 70 l7 5 M91 69 l4 3', role: 'ambient' },
]

export const MERUEM_TAIL = moved(
  [
    {
      d: 'M-8.7 157 L8.8 157.6 L26 157.5 L42.6 156.6 L58.3 154.5 L72.9 151.2 L86.2 146.2 L97.8 139.3 L107.3 130.1 L114 118.6 L117.4 105.2 L118.2 92.6 L117.6 80.8 L115.7 69.9 L112.4 60 L108 51.2 L102.5 43.7 L96 37.7 L88.6 33.2 L80.6 30.6 L72.1 30',
    },
    {
      d: 'M-7.3 135 L9.6 136.3 L25.9 136.9 L41.3 136.7 L55.4 135.5 L68.1 133.3 L79 129.9 L87.9 125.4 L94.7 119.6 L99.6 112.3 L102.6 102.8 L104 92.1 L104.1 81.9 L103 72.6 L101 64.2 L98 56.8 L94.2 50.5 L89.6 45.5 L84.4 41.6 L78.5 39.1 L71.9 38',
    },
    {
      d: 'M17.5 157.6 Q25 147.3 17.9 136.7 M46.6 156.2 Q52.7 145.7 44.9 136.5 M72.9 151.2 Q76.8 140.6 68.1 133.3 M95.1 141.2 Q95.6 130.7 85.9 126.6 M111 124.7 Q107.2 115.7 97.4 116.2 M117.8 101.9 Q111 95.9 103 100.1 M117.6 80.8 Q110.4 76.6 104.1 81.9 M113.3 62.3 Q106.1 60.2 101.6 66.2 M105.4 47.3 Q98.6 47.2 96.2 53.5 M94.2 36.4 Q88.5 38.3 88.4 44.4',
      role: 'soft',
    },
    {
      d: 'M25.9 136.9 L26 146.2 M37.5 136.8 L38 145.9 M73.8 131.8 L76.5 139.5 M81.4 128.9 L84.9 136 M99.6 112.3 L106.1 115.2 M102 105.5 L108.7 106.9 M103.7 77.2 L109.6 76.3 M102.6 70.4 L108.2 69 M94.2 50.5 L97.9 47.5 M90.8 46.6 L93.9 43.2',
      role: 'ambient',
    },
    { d: 'M72.1 30 C62 24 50 28 49 36 C48 45 62 46 71.9 38' },
    { d: 'M60 27 Q57 36 61 44.5', role: 'soft' },
    { d: 'M50 40 Q38 50 43 68 Q46 54 56 44', role: 'accent' },
  ],
  'translate(39 86) scale(0.61)',
)

export const CHIMERA_ANT_ROYALS_DRAWINGS = {
  // The Queen in profile on the floor of her nest, her abdomen swollen with
  // the King: the giant ant whose leg the surveyors identify, episode 77 /
  // chapter 187. Her left forearm and an antenna are gone; the abdomen
  // swells later in the arc.
  'chimera-ant-queen': [
    ...QUEEN_ABDOMEN,
    ...QUEEN_BODY,
    { d: 'M50 68 L34 92 L28 120 M28 120 l-5 4 M28 120 l1 6' },
    { d: 'M58 100 L44 126 L50 157 M66 102 L68 130 L62 157' },
    NEST_FLOOR,
    shadow(94, 170, 62),
  ],
  // Cheetu's cut-off shorts in mid-stride, with open speed lines streaming
  // behind the back leg: the only thing the cheetah-like Squadron Leader
  // wears, and his speed, both his from his first scene, named in episode
  // 79 / chapter 192. No Nen.
  'cheetu': [
    {
      d: 'M41 43 L34 14 L58 21 Q83 11 100 22 L126 11 L119 42 Q120 74 140 92 L122 87 L126 96 L108 87 L101 94 L94 83 M40 36 Q34 60 19 96 L37 87 L32 98 L54 87 L60 94 L66 86',
    },
    {
      d: 'M41 33 L40 23 L51 26 M111 29 L119 20 L117 36 M39 57 L52 37 L55 56 L69 34 L74 55 L80 38 L103 53 L99 36 L121 57 M51 58 L63 82 L81 91 L98 82 L111 58',
    },
    {
      d: 'M63 61 L69 72 M57 62 L62 74 M95 72 L100 61 M103 72 L107 61 M49 25 L59 32 M72 23 L80 32 M108 57 L117 78',
      role: 'soft',
    },
    ...moved(CHEETU_SHORTS, 'translate(0 53) scale(1 0.83)'),
    { d: 'M10 118 H36 M2 133 H28 M8 151 H18', role: 'ambient' },
    shadow(80, 187, 54),
  ],
  // Peggy's coat in 3/4 over the turtleneck, standing empty, his hands half
  // hidden in the sleeves like a penguin's flippers: the analyst named in
  // chapter 189 while he examines the dead soldiers. No book, which only
  // the anime is known to give him.
  'peggy': [...PEGGY_COAT, shadow(80, 184, 44)],
  // Shaiapouf's frilly white shirt and black trousers in 3/4, the cascade
  // of ruffles in tint, with his butterfly wings opened behind it, the far
  // wings hatched: the Royal Guard who steps out of the shadows beside
  // Neferpitou, episode 86 / chapter 202, and flies up the nest on those
  // wings in chapter 213. No antennae or face, and no violin.
  'shaiapouf': [
    ...moved(POUF_SHIRT, POUF_TURNED),
    ...POUF_WINGS,
    shadow(80, 172, 40),
  ],
  // The cocoon Menthuthuyoupi has not yet left, hanging from the ceiling of
  // the nest by its stalk, its silk soft and its far side hatched: Shaiapouf
  // says he will soon awaken, episode 86 / chapter 202. Nothing of him is
  // drawn.
  'menthuthuyoupi': [
    YOUPI_ROCK,
    YOUPI_STALK,
    ...YOUPI_SHELL,
    { d: 'M47 76 Q60 90 80 92 M43 116 Q52 132 66 140', role: 'soft' },
    {
      d: 'M68 46 Q54 96 66 156 M92 46 Q104 90 98 128 M80 42 Q74 100 80 162 M45 89 Q80 125 116 86 M43 107 Q74 144 115 119 M50 136 Q79 161 110 139 M53 65 Q82 91 108 68',
      role: 'soft',
    },
    { d: 'M73 46 Q80 51 87 46 M71 52 Q80 58 89 52', role: 'soft' },
    shadow(80, 184, 34),
  ],
  // A white flag on a stick planted in the ground, the cloth in tint with
  // its folds: the flag Colt carries to Morel and Knov to beg them to save
  // the Queen, the scene where Morel asks his name, chapter 214 / episode
  // 91–92. His wings fold behind his segmented chest.
  'colt': [
    {
      d: 'M35 64 L29 45 Q24 24 52 26 Q75 30 84 15 Q90 3 98 11 Q103 20 94 21 Q87 22 91 15 M96 21 Q88 43 75 56 L72 66 L66 44 L58 51 L54 43 L46 51 L39 42 Z',
    },
    {
      d: 'M35 63 L45 76 H65 L76 61 M47 76 L44 83 L29 77 L20 93 L37 103 L54 99 L70 103 L86 90 L77 78 L67 83 L64 75',
    },
    {
      d: 'M27 81 Q4 44 14 35 Q21 52 36 62 M77 71 L95 53 Q98 74 84 91 M32 101 L38 142 L54 151 L75 142 L79 100 M55 101 V148 M35 115 L56 109 L77 115 M36 133 L55 124 L75 133',
    },
    {
      d: 'M18 53 L26 72 M81 77 L89 67 M33 40 Q46 27 73 29 M42 123 L51 119 M63 118 L72 123',
      role: 'soft',
    },
    ...moved(COLT_FLAG, 'translate(55 22) scale(0.69 0.88)'),
    { d: 'M11 157 H154', role: 'ambient' },
    shadow(80, 172, 54),
  ],
  // The King's helmet-like shell above the curved tail (92 / ch. 215).
  'meruem': [...MERUEM_SHELL, ...MERUEM_TAIL, shadow(80, 191, 62)],
} satisfies Drawings

/** Their later stages, each with its true chapter pin. */
export const chimeraAntRoyalsRedrawn: Redrawings = {
  // The same Queen fallen: her body lies on the floor, her abdomen sags,
  // torn open at the front where the King came out, and her arm and legs
  // lie limp. She dies after naming him, episode 92 / chapter 215.
  'chimera-ant-queen': [
    {
      episode: 92,
      chapter: 215,
      value: [
        ...moved(
          QUEEN_ABDOMEN,
          'translate(110 158) scale(1 0.74) translate(-110 -158)',
        ),
        ...moved(
          QUEEN_BODY,
          'translate(29 126) rotate(-65) scale(0.72) translate(-44 -41)',
        ),
        {
          d: 'M64 140 l6 -12 l4 10 l6 -14 l5 13 l6 -11 l4 10 l5 -8',
          role: 'soft',
        },
        {
          d: 'M45 131 L37 147 L10 153 M64 136 L54 154 L32 157 M60 144 L75 156 L88 157',
        },
        NEST_FLOOR,
        shadow(88, 170, 70),
      ],
    },
  ],
  'menthuthuyoupi': [
    // His broad shoulders and close-cropped hair, with bits of shell
    // on the floor: he hatches, episode 88 / chapter 206.
    {
      episode: 88,
      chapter: 206,
      value: [...YOUPI_HATCHED, shadow(80, 184, 34)],
    },
    // The same, with a pair of wings sprouting beside it in open lines:
    // Metamorphosis, he wills wings out of his back to follow the King up
    // the nest and crashes into the wall, episode 91 / chapter 213. The
    // extra arms of chapter 266 are the same power, so they keep this.
    {
      episode: 91,
      chapter: 213,
      value: [...YOUPI_HATCHED, ...YOUPI_WINGS, shadow(80, 184, 34)],
    },
    // The same, with open blast lines round it and rubble on the floor: his
    // rage bursts out in his first explosion, against Knuckle, episode 117
    // / chapter 278.
    {
      episode: 117,
      chapter: 278,
      value: [
        ...YOUPI_HATCHED,
        ...YOUPI_WINGS,
        {
          d: 'M24 46 l-14 -10 M136 46 l14 -10 M16 110 L4 102 M144 110 L156 102 M32 169 l-14 8 M128 169 l14 8',
          role: 'ambient',
        },
        {
          d: 'M10 186 l8 -8 l6 7 Z M146 186 l-8 -8 l-6 7 Z M84 194 l6 -6 l6 6 Z',
          role: 'soft',
        },
        shadow(80, 184, 34),
      ],
    },
  ],
  'peggy': [
    // The same coat laid on the floor of the nest, empty: the newborn King
    // kills him with his tail, chapter 213. The manga's alone, as Peggy is.
    {
      episode: 91,
      chapter: 213,
      source: 'chapter',
      value: [
        ...moved(
          PEGGY_COAT,
          'translate(80 136) rotate(-8) scale(0.95 0.42) translate(-80 -100)',
        ),
        { d: 'M4 172 H156', role: 'ambient' },
        shadow(80, 180, 64),
      ],
    },
  ],
}
