import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import {
  circle,
  dot,
  dots,
  ellipse,
  SEA,
  shadow,
  star,
} from '~/lib/svg/primitives'

import { fruitArt } from './fruits'

/**
 * One of Sodom and Gomorrah, the Franky Family's King Bulls: a neck rising
 * out of the water, a horse's head with its snout forward, no eye. The two
 * are the same animal set side by side.
 */
const KING_BULL_NECK =
  'M0 60 C-4 40 0 20 14 12 C24 6 34 8 40 14 L52 20 Q56 26 50 28 L36 26 C30 28 26 34 26 44 L28 60'

/** The mane down the back of that neck. */
const KING_BULL_MANE = 'M14 12 C6 10 0 16 -2 24 L4 22 L-2 32 L4 30 L-2 40 L2 40'

/**
 * One of Jerry's boxing gloves upright: the big mitt with the thumb along
 * its side. The pair is the same glove twice.
 */
const JERRY_GLOVE =
  'M32 140 C24 128 22 118 26 110 C18 102 20 86 32 84 C36 70 56 64 72 68 C88 72 96 88 94 104 C93 120 90 132 84 140 Z'

/** The Dark-Dark Fruit's own drawing, made smaller and set in Thatch's palm. */
const PALM = 'translate(40 28.2) scale(0.55)'

/** The counter lip and continuous skirting before a door opens in it. */
const BLUENO_TRIM: Stroke = {
  d: 'M8 111 H125 L152 93 M11 155 H121',
  role: 'soft',
}

/** The Sunny's side-on hull and rig, shared with its coated stage and the Fish-Man Island arc. */
export const SUNNY_SHIP: Stroke[] = [
  {
    d: 'M34 112 C28 132 40 150 66 154 H124 C142 152 152 138 152 104 H136 V112 Z',
  },
  {
    d: 'M42 128 C80 132 118 130 150 124 M50 142 C84 146 118 144 146 136',
    role: 'soft',
  },
  {
    d: 'M60 152 l6 -8 M80 154 l6 -8 M100 154 l6 -8 M120 153 l6 -8 M138 148 l6 -7',
    role: 'ambient',
  },
  { d: 'M70 112 V20 M114 104 V12' },
  {
    d: 'M52 32 H88 C94 50 94 70 90 88 H50 C46 70 46 50 52 32 Z M52 32 L70 26 L88 32',
    role: 'soft',
  },
  { d: 'M114 18 L146 30 C150 50 150 74 146 94 L114 96' },
  { d: 'M108 22 h12 v8 h-12 z', role: 'soft' },
  { d: 'M128 104 v-10 h18 v10', role: 'soft' },
  { d: ellipse(32, 96, 12, 14), role: 'soft' },
  {
    d: 'M51 96 Q60.8 105 48 107.4 Q51.6 120.2 39.9 115.1 Q36.3 127.7 29.3 116.8 Q19.5 125.1 19.6 111.9 Q6.8 113.3 13.8 101.9 Q2 96 13.8 90.1 Q6.8 78.7 19.6 80.1 Q19.5 66.9 29.3 75.2 Q36.3 64.3 39.9 76.9 Q51.6 71.8 48 84.6 Q60.8 87 51 96',
    role: 'accent',
  },
]

const FRANKY: Stroke[] = [
  { d: 'M28 75L72 84L60 100L41 95ZM132 75L88 84L100 100L119 95ZM72 84H88' },
  { d: 'M40 82L50 93M51 85L59 94M101 93L110 84M111 93L121 82', role: 'soft' },
  { d: 'M73 94L65 115L86 119L95 112L86 94M65 115L77 109L95 112M77 109L80 96' },
  { d: `${circle(73, 112, 1)} ${circle(87, 114, 1)}` },
  { d: 'M33 87L29 111L40 106L52 136L80 145L108 136L120 106L131 111L127 87' },
]

const FRANKY_BUZZ: Stroke[] = [
  {
    d: 'M34 69L31 52L44 36L64 30L80 34L96 30L116 36L129 52L126 69Q80 49 34 69Z',
  },
  {
    d: 'M46 47l3 9M58 42l3 10M70 41l2 10M83 42l2 10M96 42l2 11M109 46l3 11',
    role: 'ambient',
  },
  ...FRANKY,
]

const FRANKY_CUFF: Stroke[] = [
  { d: 'M33 157L96 151L126 158V185L96 193L33 187ZM96 151V193' },
  { d: 'M103 157l17 14M102 167l18 14M102 177l10 9', role: 'ambient' },
]

const FRANKY_STAR_ARM: Stroke[] = [
  ...FRANKY_BUZZ,
  ...FRANKY_CUFF,
  { d: star(65, 172, 17, 7), role: 'accent' },
]

const GARP: Stroke[] = [
  {
    d: 'M29 87L21 48L35 53L28 30L48 38L52 20L71 31L83 15L99 31L121 24L118 41L139 38L128 86L116 59L95 66L81 56L64 66L44 58Z',
  },
  {
    d: 'M32 89Q14 71 22 101L34 109M128 89Q146 71 138 101L126 109',
    role: 'soft',
  },
  {
    d: 'M33 92L52 115L67 105H93L108 115L127 92L118 125L109 121L105 135L94 130L87 140L78 132L68 140L61 129L48 134L46 121L38 125Z',
  },
  { d: 'M111 66L94 100M98 77L110 83M93 85L105 91' },
  {
    d: 'M50 116l5 8M60 115l5 8M73 119l4 7M88 118l4 7M100 115l4 7',
    role: 'ambient',
  },
  {
    d: 'M39 180V157Q42 145 56 151Q65 141 77 150Q89 142 98 152Q116 145 116 161V178L102 190H54Z',
    role: 'accent',
  },
  { d: 'M56 151V165M77 150V166M98 152V166M116 169H79Q68 173 81 183H99' },
]

const KUZAN_CURLS: Stroke[] = [
  {
    d: 'M33 71C10 63 13 96 23 98C0 115 24 141 35 127Q42 145 57 128M127 71C150 63 147 96 137 98C160 115 136 141 125 127Q118 145 103 128',
  },
  { d: 'M26 114Q39 122 34 106M134 114Q121 122 126 106', role: 'soft' },
  { d: 'M43 85L49 117L70 145H90L111 117L117 85' },
]

const LUCCI_PORTRAIT: Stroke[] = [
  { d: 'M38 79L32 24Q69 6 107 21L104 77' },
  { d: 'M19 85Q21 68 111 74Q132 75 136 81Q147 95 73 93Q24 93 19 85Z' },
  { d: 'M37 60Q70 51 105 59M42 31Q68 23 98 28', role: 'soft' },
  { d: 'M43 93Q34 116 48 128L61 145L73 151L86 144L98 126L103 93' },
  {
    d: 'M35 92C14 109 41 125 20 145L40 139L39 151L54 140M110 94C130 109 103 128 121 144L102 137L103 148L91 141',
  },
  { d: 'M62 145L67 164L74 171L81 163L85 145L75 138L70 144Z' },
  { d: 'M70 151L74 161', role: 'soft' },
]

const LUCCI_SPOTS: Stroke[] = [
  {
    d: 'M116 132Q118 107 141 109Q157 119 145 142L135 157L117 152Z',
    role: 'accent',
  },
  {
    d: `${circle(126, 125, 4)} ${circle(141, 119, 3)} ${circle(134, 138, 4)}`,
    role: 'soft',
  },
]

const KAKU_PROFILE: Stroke[] = [
  {
    d: 'M29 79L34 96Q13 89 21 111Q26 123 42 122L55 148L91 155L109 131V112M107 97L108 77',
  },
  {
    d: 'M80 91L145 91L153 99V115L88 113ZM81 92L89 100L153 99M89 100V113',
    role: 'accent',
  },
  {
    d: 'M46 133L30 148L12 170L59 163L69 181L85 155M99 148L118 166L129 176L90 169',
  },
]

const KAKU_HEAD: Stroke[] = [
  { d: 'M21 83Q12 19 70 17Q118 15 118 65L92 56L37 69Z' },
  ...KAKU_PROFILE,
  { d: 'M48 65Q106 46 151 71L119 82Q86 68 48 73Z' },
  {
    d: 'M33 55Q35 31 63 23M45 54L55 38M53 56L63 41M64 54L71 43M113 70L132 72M33 105L39 114M96 106L100 111M104 106L109 111M113 106L118 111',
    role: 'soft',
  },
]

const KAKU_FORMAL: Stroke[] = [
  ...KAKU_PROFILE,
  {
    d: 'M29 64L38 15Q79 5 117 15L114 61M34 46L115 43M32 54L115 51M12 67Q76 56 142 63L135 76L21 82ZM29 82L32 96M108 76V91',
  },
]

export const waterSevenArt = {
  // Saul at Ohara. Turned-up brim, unruly hair and the shaggy beard.
  'jaguar-d-saul': [
    { d: 'M37 54L47 20L67 25L89 14L114 22L125 56M36 44L119 43' },
    { d: 'M9 37Q77 76 151 35Q139 84 83 72Q23 85 9 37Z', role: 'accent' },
    {
      d: 'M31 70L14 95L27 90L11 120L31 114L23 141L48 130M129 68L145 91L134 89L151 120L133 112L141 141L115 129M44 76L48 100L67 111L80 105L96 112L113 99L118 74M73 81L65 95L86 97',
    },
    {
      d: 'M36 96L55 120L80 112L104 120L124 98L122 146L112 136L109 163L96 153L79 180L63 155L51 167L47 139L36 146Z',
    },
    {
      d: 'M20 50L33 65M31 55L40 65M54 31L62 36M50 126L58 144M64 127L72 151M78 123L81 162M92 130L89 149M106 127L103 142M28 105L37 89M124 85L133 103',
      role: 'soft',
    },
    shadow(80, 188, 49),
  ],

  // Stretch the trees above the thin strip of grass and the low cliff (207).
  'long-ring-long-land-arc': [
    { d: 'M7 139 Q80 123 153 139 L142 153 Q78 160 18 153 Z' },
    {
      d: 'M79 131 V111 C57 105 60 51 79 12 C98 51 101 105 79 111 M79 111 V62 M79 92 L69 80 M79 75 L88 63',
      role: 'accent',
    },
    {
      d: 'M37 134 V116 C20 109 25 69 37 45 C49 69 54 109 37 116 V87 M119 134 V114 C103 105 108 76 119 56 C130 76 135 105 119 114 V90',
    },
    {
      d: 'M7 126 Q14 113 24 124 M52 124 Q57 112 64 122 M132 124 Q140 110 153 127 M95 121 l4 -9 M99 123 l7 -5 M31 152 l8 -11 M46 153 l7 -10 M112 154 l9 -12 M127 153 l7 -9',
      role: 'ambient',
    },
    ...SEA.slice(1),
  ],

  // A horse with a neck and legs stretched far too long, side on and
  // facing left, the neck and head in the accent with the mane down its
  // back, on the flat grass between two stretched trees: the first animal
  // the crew meets ashore (207).
  'long-ring-long-land': [
    { d: 'M-4 150 H164', role: 'ambient' },
    {
      d: 'M62 88 C58 70 52 50 46 34 L32 48 Q27 48 27 43 L42 24 Q48 18 54 22 C60 42 68 62 76 80',
      role: 'accent',
    },
    { d: 'M50 22 l1 -7 l4 7', role: 'soft' },
    {
      d: 'M62 88 C64 80 104 78 112 86 C116 96 108 102 96 102 H78 C68 102 60 98 62 88 Z',
    },
    { d: 'M72 100 L70 150 M78 102 L79 150 M100 101 L102 150 M106 98 L110 150' },
    { d: 'M112 86 q12 4 10 26 M114 90 q6 6 4 18', role: 'soft' },
    {
      d: 'M56 26 q6 2 4 8 M60 40 q6 2 4 8 M64 54 q6 2 4 8 M68 68 q6 2 4 8',
      role: 'soft',
    },
    { d: 'M100 100 l6 -6 M90 102 l6 -6', role: 'ambient' },
    { d: 'M134 150 V126 C128 114 129 70 138 40 C147 70 148 114 142 126 V150' },
    { d: 'M18 150 V134 C15 128 15 112 20 100 C25 112 25 128 22 134 V150' },
    { d: 'M30 148 q4 -6 8 0 M120 148 q3 -5 6 0', role: 'soft' },
    ...SEA.slice(1),
  ],

  // The split hair and pointed nose at Long Ring Long Land.
  'foxy': [
    { d: 'M32 88L22 48L8 9Q56 25 79 58Q101 23 149 8L132 51L122 86' },
    {
      d: 'M32 88Q15 92 20 109L33 119Q41 155 79 161Q122 154 125 117Q151 90 122 86',
    },
    { d: 'M33 74L72 94L38 85Z M89 92L116 69L120 81Z' },
    {
      d: 'M43 91Q49 106 64 96 M98 94Q109 102 115 88 M52 96h2 M105 94h2',
      role: 'soft',
    },
    {
      d: 'M76 99L151 100Q157 102 150 107L81 117Q73 116 76 99Z',
      role: 'accent',
    },
    { d: 'M37 115Q52 127 79 119Q101 127 122 116Q81 181 37 115Z' },
    {
      d: 'M51 130Q80 139 110 129M78 120V134M60 125V132M98 125V132',
      role: 'soft',
    },
    { d: 'M25 29L36 51M37 39L45 54M134 30L123 51', role: 'ambient' },
    { d: 'M51 152L28 166L64 174L79 161L95 175L134 166L110 149' },
    shadow(80, 188, 51),
  ],

  // Porche's Cutie Baton from the Davy Back Fight: the striped shaft
  // recedes from the nearer ball, with a seam and shading on each ball.
  'porche': [
    { d: 'M49 136 L121 64 M59 146 L130 70', role: 'accent' },
    {
      d: 'M67 118 l9 10 M74 111 l9 9 M89 96 l9 8 M96 89 l9 8 M110 75 l9 7',
      role: 'soft',
    },
    { d: circle(37, 155, 24) },
    { d: 'M16 144 C27 160 46 167 60 158 M23 143 q5 -9 14 -10', role: 'soft' },
    { d: 'M28 172 l6 -7 M36 176 l8 -9 M46 174 l6 -7', role: 'ambient' },
    { d: circle(131, 55, 16) },
    { d: 'M116 50 q14 15 30 12 M122 48 q4 -6 10 -7', role: 'soft' },
    { d: 'M127 68 l4 -5 M136 68 l4 -4', role: 'ambient' },
    shadow(45, 184, 33),
    shadow(121, 83, 18),
  ],

  // His leopard-spotted scarf, untied from his neck and left knotted in a
  // loop, its two ends falling forward and the far side of the loop hatched.
  // It is what he wears from his first scene (208); the iron gauntlets are
  // hidden weapons, brought out in the Groggy Ring.
  'hamburg': [
    {
      d: 'M20 112 C20 92 50 84 80 84 C110 84 140 92 140 112 C140 130 112 138 80 138 C48 138 20 130 20 112 Z',
    },
    {
      d: 'M42 112 C42 102 60 98 80 98 C100 98 118 102 118 112 C118 118 108 122 98 124 M62 124 C52 122 42 118 42 112',
    },
    { d: 'M64 124 C70 118 90 118 96 124 L94 140 C88 144 72 144 66 140 Z' },
    {
      d: 'M68 142 C58 156 46 166 30 172 L40 182 C56 176 68 162 74 146 M92 142 C102 156 114 166 130 170 L122 182 C106 176 94 162 86 146',
    },
    { d: 'M30 102 q8 4 10 14 M130 102 q-8 4 -10 14 M72 130 h16', role: 'soft' },
    {
      d: 'M29 114 a4 4 0 1 0 6 0 M51 90 a4 4 0 1 0 6 0 M81 88 a4 4 0 1 0 6 0 M107 90 a4 4 0 1 0 6 0 M125 114 a4 4 0 1 0 6 0 M47 128 a4 4 0 1 0 6 0 M109 128 a4 4 0 1 0 6 0 M49 166 a4 4 0 1 0 6 0 M107 166 a4 4 0 1 0 6 0',
      role: 'accent',
    },
    { d: 'M122 128 l8 -5 M130 120 l6 -4', role: 'ambient' },
    shadow(80, 190, 58),
  ],

  // Long Ring Long Land (227). Sleep mask, chin-length curls and a loose
  // tie.
  'kuzan': [
    ...KUZAN_CURLS,
    {
      d: 'M29 70Q9 40 39 40Q35 15 62 25Q80 3 98 25Q125 15 121 40Q151 40 131 70',
    },
    {
      d: 'M80 53C11 29 27 106 64 80L80 69L96 80C133 106 149 29 80 53Z',
      role: 'accent',
    },
    { d: 'M44 60Q43 79 60 70M100 70Q117 79 116 60', role: 'soft' },
    {
      d: 'M40 143L59 168L70 155L90 155L104 168L120 143M70 155L77 168L66 187L83 192L88 168L90 155',
    },
  ],

  // A saddled yagara in the canal below the bridge (229, chapter 323).
  'water-seven-arc': [
    {
      d: 'M6 138 V51 L30 26 L53 51 V103 L36 114 M6 51 H53 M107 93 V57 L130 32 L154 57 V105 M107 57 H154',
    },
    {
      d: 'M19 67 h10 v15 H19 Z M40 67 v15 M18 98 h10 v12 H18 Z M121 72 h10 v14 H121 Z M142 72 v14',
    },
    {
      d: 'M53 73 Q80 52 107 73 M53 91 Q80 65 107 91 M80 49 V21 M70 53 Q70 34 61 34 M90 53 Q90 34 99 34',
    },
    {
      d: 'M67 95 H84 M51 105 H68 M10 153 Q32 144 68 151 M107 153 H137',
      role: 'ambient',
    },
    {
      d: 'M69 152 C67 128 80 106 103 107 L100 96 L114 107 L142 118 Q150 130 137 132 L117 129 Q106 133 107 153 M80 124 Q93 137 111 134',
    },
    {
      d: 'M22 149 Q25 123 46 123 Q60 123 64 136 L72 136 M41 123 V115 H47 M31 148 Q45 141 66 148',
      role: 'accent',
    },
    ...SEA.slice(1),
  ],

  // Tyrannosaurus in the jacket pocket (ep. 230).
  'iceburg': [
    {
      d: 'M36 89L21 48L37 51L24 29L47 34Q90 2 129 31L143 55L130 54L121 91L112 57L85 48L95 61L72 52L54 59L45 77',
    },
    {
      d: 'M43 69L44 107L64 137L90 143L115 121L119 76M41 84Q22 73 32 102L45 112M120 82Q141 68 128 102L118 110',
    },
    { d: 'M81 78L73 100H85' },
    {
      d: 'M51 119L10 132L31 145L21 151L57 177L39 132L78 172L100 139M128 123L151 131L142 141M99 155Q125 163 151 151L146 175H103Z',
    },
    {
      d: 'M106 155L94 149L110 137Q104 117 120 130Q146 124 139 155M111 143h1M129 154Q156 142 154 168',
      role: 'accent',
    },
    {
      d: 'M49 43L68 30M65 41L82 26M82 38L97 27M35 153L46 164',
      role: 'ambient',
    },
    shadow(80, 188, 47),
  ],

  // Goggles over slicked hair and a cigar at Dock One.
  'paulie': [
    {
      d: 'M26 76L15 34L34 44L24 15L56 30L53 8L77 28L93 10L97 30L131 15L121 42L146 30L130 77',
    },
    {
      d: `${circle(54, 56, 19)} ${circle(104, 56, 19)} M73 55H85 M35 54L24 51M123 54L137 50`,
      role: 'accent',
    },
    {
      d: `${circle(54, 56, 13)} ${circle(104, 56, 13)} M47 56L54 49M97 56L104 49`,
      role: 'soft',
    },
    {
      d: 'M34 66L41 118L63 142L93 147L113 131M120 111L125 65M34 79Q10 73 25 99L39 108',
    },
    {
      d: 'M43 81L71 91L55 92M88 91L117 80L108 90M79 88L72 107L85 108M61 122L98 117',
    },
    { d: 'M91 118L146 106L149 116L94 127ZM134 109L137 118' },
    {
      d: 'M149 99C129 83 158 78 148 61M62 130L64 134M71 133L72 137M82 134V138M94 133L93 137',
      role: 'soft',
    },
    {
      d: 'M50 132L18 121L27 159L71 176L48 150M113 136L139 132L132 162L89 176L111 151',
    },
    shadow(80, 188, 51),
  ],

  // The stationmaster’s cap and broad smile at Shift Station (229).
  'kokoro': [
    {
      d: 'M30 71Q2 85 21 104Q6 141 47 142Q81 165 114 142Q154 141 139 103Q157 86 130 70M36 69Q18 90 38 116M123 71Q141 91 122 116',
    },
    {
      d: 'M41 84Q53 73 66 85M94 85Q109 73 119 84M42 91Q52 97 64 92M96 92Q109 98 118 91M72 91Q57 109 84 105Q99 103 87 91M32 103Q81 131 129 103Q82 176 32 103ZM49 118Q79 130 111 118',
    },
    {
      d: 'M30 60L17 32Q81 4 144 32L130 59Q76 86 30 60ZM30 50Q79 34 130 50M32 59Q80 45 129 59M73 35L80 25L87 35L80 40Z',
      role: 'accent',
    },
    {
      d: 'M44 143L13 161L58 172L80 156L100 173L147 161L114 143M63 122L68 132M97 122L92 132',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // Upright pigtails at the station (229).
  'chimney': [
    {
      d: 'M40 74Q23 50 8 52L16 41L7 28L24 32L32 10L37 29L52 25L47 43L57 51Q80 41 103 51L113 43L108 25L123 29L128 10L136 32L153 28L144 41L152 52Q137 50 120 74M38 71C12 133 143 148 123 72Q82 22 38 71ZM38 80Q17 72 26 94L39 98M123 80Q144 73 135 94L122 98',
    },
    {
      d: 'M45 73L59 82L68 70L82 77L91 67L104 78L115 72M48 90Q57 80 67 90M94 90Q104 80 113 90M55 97Q80 105 106 97Q81 137 55 97ZM62 106Q81 111 99 106',
    },
    {
      d: 'M35 55L51 44M110 44L125 55M57 124L35 138L43 173H118L125 138L104 124Q85 146 57 124ZM52 143H109V173M64 142V129M98 142V130',
      role: 'accent',
    },
    {
      d: 'M23 39L32 47M135 40L129 47M36 138L17 161M123 138L145 161M62 154H100M62 164H100',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  'kaku': [...KAKU_HEAD, shadow(80, 188, 47)],

  // The top hat, waved hair and goatee at Water Seven (230). Hattori
  // perches on the brim.
  'rob-lucci': [
    ...LUCCI_PORTRAIT,
    {
      d: 'M110 63Q122 61 123 44Q122 28 136 28Q144 28 146 37L155 41L144 45Q147 72 128 73L111 69ZM123 73V81M133 73V81',
      role: 'accent',
    },
    { d: 'M120 63L135 54M134 46L139 56', role: 'soft' },
    shadow(80, 188, 47),
  ],

  // Her hair is still pinned up at Dock One (230, ch. 325).
  'kalifa': [
    {
      d: 'M55 32C41 2 113 0 106 33M30 109Q13 24 80 26Q146 23 130 109L115 89L112 119L80 144L48 119L43 88ZM33 86Q63 69 84 37Q100 62 126 78',
    },
    {
      d: 'M48 77L70 81M94 79L112 75M79 89L74 105H82M68 116Q80 112 92 116Q83 125 68 116M53 88L64 91M96 91L107 86',
    },
    {
      d: 'M40 85L72 88L69 101L45 98ZM88 88L119 82L114 97L92 100ZM72 90H88M39 85L30 78M118 83L128 75',
      role: 'accent',
    },
    {
      d: 'M60 131L59 145L29 163L66 159L81 175L96 159L132 163L101 144L99 130M64 141L80 156L96 141M36 110H39M121 110H124',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // Horn-shaped hair and the spotted shirt behind the bar (240, ch. 339).
  'blueno': [
    {
      d: 'M32 63L37 117L53 142L80 151L107 142L123 117L128 63M35 83L21 77Q19 103 36 105M125 83L139 77Q141 103 124 105',
    },
    {
      d: 'M44 76L70 85L52 86M90 85L116 76L108 86M77 81L68 103H91M54 116Q65 107 80 114Q96 108 106 116Q80 136 54 116ZM63 117H97',
    },
    {
      d: 'M29 70Q5 48 19 9Q32 43 57 33Q80 24 103 33Q128 43 141 9Q155 48 131 70L112 57L80 67L48 57Z',
      role: 'accent',
    },
    {
      d: 'M43 101L56 131L80 138L104 131L117 101M47 140L12 160L56 175L69 151M113 140L148 160L104 175L91 151M35 160H40M121 160H126',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // Their katanas, lying one above the other in 3/4: one drawn, its curved
  // blade with the edge line and its wrapped grip; the other in its boxy
  // sheath, top and end faces showing, the near side hatched. The square
  // guards are the accent. They are first shown at the main gate of Enies
  // Lobby (265, ch. 377); the blades are not cut flat at the tip.
  'kiwi-and-mozu': [
    {
      d: 'M58 100 C84 98 112 94 140 84 L134 92 C110 101 84 106 58 108',
      transform: 'rotate(-24 80 110) translate(4 0)',
    },
    {
      d: 'M60 104 C86 102 112 98 136 88',
      role: 'soft',
      transform: 'rotate(-24 80 110) translate(4 0)',
    },
    {
      d: 'M24 100 H50 V108 H24 Q20 104 24 100',
      transform: 'rotate(-24 80 110) translate(4 0)',
    },
    {
      d: 'M30 100 l6 8 M36 100 l6 8 M42 100 l6 8 M30 108 l6 -8 M36 108 l6 -8 M42 108 l6 -8',
      role: 'soft',
      transform: 'rotate(-24 80 110) translate(4 0)',
    },
    {
      d: 'M58 98 H136 V112 H58 Z M58 98 l6 -5 H142 l-6 5 M142 93 V107 l-6 5',
      transform: 'rotate(-24 80 110) translate(0 28)',
    },
    {
      d: 'M70 112 l4 -4 M88 112 l4 -4 M106 112 l4 -4 M124 112 l4 -4',
      role: 'ambient',
      transform: 'rotate(-24 80 110) translate(0 28)',
    },
    {
      d: 'M22 100 H50 V110 H22 Q18 105 22 100 M28 100 l6 10 M36 100 l6 10 M44 100 l6 10',
      transform: 'rotate(-24 80 110) translate(0 28)',
    },
    {
      d: 'M50 94 l8 -4 v18 l-8 4 Z',
      role: 'accent',
      transform: 'rotate(-24 80 110) translate(4 0)',
    },
    {
      d: 'M50 94 l8 -4 v20 l-8 4 Z',
      role: 'accent',
      transform: 'rotate(-24 80 110) translate(0 28)',
    },
    shadow(80, 170, 60),
  ],

  // His bazooka lying in 3/4, muzzle towards the viewer: the thick tube with
  // its rounded back, two bands and the sight, the underside hatched, the
  // grip and trigger guard below; the wider muzzle collar and its face, the
  // accent, with the bore inside. He swings it like a club at the main gate
  // of Enies Lobby (265) and fires it at the giant (266, ch. 378).
  'zambai': [
    {
      d: 'M30 104 H112 M30 136 H112 M30 104 Q16 120 30 136',
      transform: 'rotate(-22 80 120)',
    },
    {
      d: 'M36 136 l5 -6 M50 136 l5 -6 M64 136 l5 -6 M92 136 l5 -6 M106 136 l5 -6',
      role: 'ambient',
      transform: 'rotate(-22 80 120)',
    },
    {
      d: 'M46 104 a6 16 0 0 1 0 32 M84 104 a6 16 0 0 1 0 32',
      role: 'soft',
      transform: 'rotate(-22 80 120)',
    },
    {
      d: `M112 100 H136 M112 140 H136 M112 100 a8 20 0 0 1 0 40 ${ellipse(136, 120, 8, 20)}`,
      role: 'accent',
      transform: 'rotate(-22 80 120)',
    },
    { d: ellipse(137, 120, 4, 11), transform: 'rotate(-22 80 120)' },
    {
      d: 'M58 138 l-3 18 h10 l3 -18 M72 138 q2 10 12 0',
      transform: 'rotate(-22 80 120)',
    },
    { d: 'M96 104 v-7 h9 v7', transform: 'rotate(-22 80 120)' },
    shadow(80, 164, 58),
  ],

  // Water Seven. Pompadour, angular shades and riveted nose above the chain
  // of Strong Right.
  'franky': [
    { d: 'M33 74L19 44C4 11 123 10 137 34L127 72Q113 57 84 61L46 66Z' },
    {
      d: 'M23 45C27 20 73 25 61 46C52 59 34 44 47 39M74 32Q102 27 123 39M73 44Q101 38 116 48',
      role: 'soft',
    },
    ...FRANKY,
    {
      d: 'M19 163L30 153H54V184H29L19 175ZM23 164H40M21 174H38M107 154H144V187H107Z',
    },
    {
      d: `${ellipse(64, 169, 10, 5)} ${ellipse(96, 169, 10, 5)} M70 169H90`,
      role: 'soft',
    },
    { d: star(126, 171, 15, 7), role: 'accent' },
  ],

  // The cowfish horns and lower tusks in the Water Seven flashback.
  'tom': [
    {
      d: 'M32 60Q36 20 78 19Q118 15 128 58M29 81Q20 118 48 137L59 150L67 143L81 160L92 143L102 151L116 135Q139 112 131 80',
    },
    {
      d: 'M48 65Q23 57 8 34Q7 73 37 81ZM112 65Q136 55 151 33Q152 72 123 81Z',
      role: 'accent',
    },
    { d: 'M28 57Q68 40 127 53M50 72Q61 66 70 76M88 75Q98 62 108 70' },
    {
      d: 'M48 83L57 89M56 80L64 85M96 84L105 78M103 89L112 82M71 86Q80 96 89 86',
      role: 'soft',
    },
    {
      d: 'M37 97L50 104L54 91L64 107Q80 110 95 106L104 92L109 103L122 96Q83 169 37 97Z',
    },
    {
      d: 'M53 119Q80 128 107 118M65 108V121M81 110V122M96 107V120',
      role: 'soft',
    },
    {
      d: 'M27 88Q5 84 14 106Q3 122 24 126Q13 140 34 144L9 163L55 176L41 136M132 91Q154 88 146 108Q159 124 136 131L151 163L104 175L119 135',
    },
    { d: 'M57 32L67 27M76 31L86 26M96 33L105 29', role: 'ambient' },
    shadow(80, 188, 54),
  ],

  // Spandam. Leather mask with riveted straps, a metal nose guard and long parted hair.
  'spandam': [
    {
      d: 'M20 140L26 62Q22 21 64 17L80 22Q134 3 135 65L144 142L119 125L127 150L104 134M26 118L37 148L54 134',
    },
    {
      d: 'M40 52L80 34L120 52L128 94L111 129L81 149L49 127L33 91ZM39 64L69 72L67 91L37 85M122 64L92 72L94 91L124 85',
    },
    {
      d: 'M72 40L88 40L92 79L103 106L80 114L57 106L68 78ZM75 86L70 101L90 101L85 86',
      role: 'accent',
    },
    {
      d: 'M44 109L80 123L116 108M49 121L80 135L111 120M57 115L61 128M103 114L99 128M47 132L15 153L57 179L79 151L102 179L146 154L112 134',
    },
    {
      d: 'M35 51Q43 25 71 26M96 26L116 37M30 90L29 116M131 85L134 119M78 50H82M78 63H82M48 96H52M108 96H112M78 128H82M31 153L52 166M125 152L108 166',
      role: 'soft',
    },
    shadow(80, 188, 49),
  ],

  // The Tower of Justice over the island in the falling sea (264, chapter 375).
  'enies-lobby-arc': [
    { d: 'M5 105 Q17 90 37 91 M123 91 Q143 90 155 105', role: 'ambient' },
    { d: 'M6 106 Q17 122 44 122 M116 122 Q143 122 154 106' },
    {
      d: 'M8 110 v28 M20 118 v35 M32 121 v48 M44 122 v29 M116 122 v29 M128 121 v48 M140 118 v35 M152 110 v28',
      role: 'accent',
    },
    {
      d: 'M36 100 Q80 111 124 100 L104 132 L98 124 L80 163 L64 127 L57 134 Z M57 114 L65 126 M87 120 L80 143',
    },
    {
      d: 'M64 104 V47 H96 V104 M58 47 V35 H102 V47 Z M70 35 V23 H90 V35 M80 23 V9 M73 60 H87 M73 75 H87 M73 90 H87',
    },
    { d: 'M42 101 V82 H55 V103 M105 103 V82 H118 V101' },
    ...SEA.slice(2),
  ],

  // The queue and long moustache at the meeting (264), before the wolf at 266.
  'jabra': [
    {
      d: 'M33 87Q18 20 76 24Q124 18 123 82L108 126L79 151L47 124ZM36 64L61 43L77 55L95 42L119 62M66 141L80 171L94 141',
    },
    {
      d: 'M41 74L67 84L48 85M89 83L115 73L103 85M74 83L66 104L82 102M51 137Q52 106 76 111Q103 104 105 137M66 120H90',
    },
    {
      d: 'M97 57L108 97M121 147Q159 130 138 107Q119 87 136 72Q152 59 136 44Q122 28 99 30M140 107L126 125M145 118L134 132M132 78L141 88M126 37L119 47',
      role: 'accent',
    },
    {
      d: 'M52 132L31 145L6 171L52 158L65 170M110 140L115 162L98 170M73 151H87',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // Kabuki makeup framed by the mane (264).
  'kumadori': [
    {
      d: 'M53 167C19 180 5 151 21 131Q0 117 17 96Q1 75 28 56Q9 25 58 26L70 8L80 20L101 8L105 25Q149 17 134 57Q158 66 143 96Q164 124 137 137Q150 171 105 170M43 69Q51 38 79 46Q109 36 120 68L109 118L83 147L59 127ZM48 141L80 172L118 140',
    },
    {
      d: 'M48 75L72 84L56 84ZM91 83L115 74L104 84ZM78 79L69 103L86 107M65 118L79 112L96 118L81 124ZM68 118H93',
    },
    {
      d: 'M50 58L72 73L65 58L78 77M111 54L92 72L97 57L85 77M49 89L65 94L55 103L67 110M113 88L95 94L106 102L93 111M74 128L82 140L89 127',
      role: 'accent',
    },
    {
      d: 'M46 40Q22 75 37 102Q42 124 30 134M117 37Q140 67 124 107Q120 129 133 136M34 151L52 147M110 149L126 158',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // Round cheeks and a closed zipper (264).
  'fukurou': [
    {
      d: 'M11 103C10 64 43 48 53 30L50 15L65 23L76 9L86 22L105 13L106 33C119 55 151 59 150 102C148 166 14 169 11 103ZM49 146L29 155L21 176M111 146L131 155L139 176',
    },
    {
      d: 'M44 70a10 12 0 1 0 20 0a10 12 0 1 0 -20 0M96 70a10 12 0 1 0 20 0a10 12 0 1 0 -20 0M54 68V73M106 68V73M75 81L81 85L87 81M52 147L68 172L80 157L92 172L108 147',
    },
    {
      d: 'M22 94Q80 114 138 94L137 106Q80 129 23 106ZM36 99V110M46 101V113M56 103V115M66 105V116M76 105V117M86 105V117M96 104V116M106 103V114M116 101V112M126 99V109M23 95L13 116L24 121L31 105',
      role: 'accent',
    },
    {
      d: 'M52 46Q80 35 108 46M34 79L27 83M127 79L134 83M62 131Q80 137 98 131',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],

  // Oimo's club leaning on the wall by the island gate, taller than the
  // gate: a great wooden club with iron studs, the grip bound, its far side
  // hatched. The gate in its battlemented wall, the doors shut (265).
  'oimo-and-kashi': [
    { d: 'M4 90 H96 V170 H4' },
    { d: 'M26 170 V124 Q50 104 74 124 V170 M50 112 V170' },
    {
      d: 'M4 98 H96 M4 90 v-8 h12 v8 M30 90 v-8 h12 v8 M56 90 v-8 h12 v8 M82 90 v-8 h14 v8',
      role: 'soft',
    },
    { d: 'M66 130 l6 -4 M66 146 l6 -4 M66 162 l6 -4', role: 'ambient' },
    {
      d: 'M104 172 L94 58 C92 30 116 18 134 30 C148 40 150 60 140 76 L118 174 Q110 178 104 172 Z',
      role: 'accent',
    },
    { d: 'M104 152 Q112 156 120 152 M106 160 Q114 164 120 160', role: 'soft' },
    {
      d: dots([
        [110, 68],
        [124, 44],
        [132, 62],
        [118, 92],
        [126, 112],
        [112, 126],
      ]),
    },
    {
      d: 'M140 50 l-8 6 M142 66 l-10 6 M134 88 l-8 6 M128 112 l-6 4',
      role: 'ambient',
    },
    { d: 'M-4 170 H164', role: 'ambient' },
    shadow(112, 184, 24),
  ],

  // A new timber frame and scaffolding on the quay as a warship approaches (313).
  'post-enies-lobby': [
    {
      d: 'M7 68 H35 M81 68 H100 M150 68 H155 M13 44 h19 M25 32 h30',
      role: 'ambient',
    },
    {
      d: 'M101 57 H152 L143 72 H112 Z M127 57 V16 M110 28 H144 M115 41 H139 M107 57 L114 45 M146 57 L140 46',
    },
    {
      d: 'M14 154 L19 93 L57 52 L96 88 L91 154 M7 105 L19 93 M96 88 L103 95 M19 93 L96 88 M17 121 L93 116',
      role: 'accent',
    },
    {
      d: 'M57 69 V117 M32 153 V132 H51 V153 M71 153 V119 M109 154 V91 M145 154 V91 M103 103 H152 M103 139 H152',
    },
    { d: 'M109 103 L145 139 M145 103 L109 139', role: 'ambient' },
    { d: 'M5 154 H155 M17 168 L77 162 M32 178 L91 171' },
    ...SEA.slice(2),
  ],

  // Water Seven, episode 313. Cropped hair, scar and square beard over the
  // Fist of Love.
  'monkey-d-garp': GARP,

  // The brigantine side on, bow to the left: the round hull rising to the
  // high stern, a square sail bellied on the foremast and a fore-and-aft sail
  // on the main, the crow's nest at its top. The lion on the stem is a plain
  // disc inside its mane, the accent, the face left empty (321). No mark on a
  // sail and no number on the hull.
  'thousand-sunny': [...SUNNY_SHIP, ...SEA.slice(1)],

  // His two bamboo stilts in the grass, their nodes and foot blocks, the far
  // side of each hatched: one runs on out of sight, the other has snapped
  // short at a splintered break, the accent, and its top lies in the grass.
  // Luffy breaks the bamboo, and the old man comes down after ten years (207,
  // ch. 304).
  'tonjit': [
    { d: 'M58 176 V-8 M66 176 V-8' },
    { d: 'M94 176 V74 M102 176 V80' },
    { d: 'M94 74 l2 -10 l2 8 l2 -12 l2 10 l2 -4 V80', role: 'accent' },
    {
      d: 'M58 150 q4 3 8 0 M58 112 q4 3 8 0 M58 74 q4 3 8 0 M58 36 q4 3 8 0 M58 2 q4 3 8 0 M94 150 q4 3 8 0 M94 112 q4 3 8 0',
      role: 'soft',
    },
    { d: 'M58 140 h-12 v6 h12 M102 140 h12 v6 h-12' },
    {
      d: 'M64 60 l-4 4 M64 96 l-4 4 M64 128 l-4 4 M100 96 l-4 4 M100 128 l-4 4',
      role: 'ambient',
    },
    { d: 'M108 172 L156 150 M110 178 L158 156 M108 172 l2 6 M156 150 l2 6' },
    { d: 'M130 162 q1 4 2 5', role: 'soft' },
    {
      d: 'M14 178 l4 -10 l2 8 M30 180 l3 -8 l3 8 M78 180 l2 -10 l3 9 M140 182 l3 -8 l2 7',
      role: 'ambient',
    },
    { d: 'M-4 180 H164', role: 'ambient' },
    shadow(80, 188, 40),
  ],
  // His satchel in 3/4, the side away hatched and the strap lying loose, with
  // the Den Den Mushi in it, a coiled shell and a head on stalks (no eyes),
  // and the hand mic he calls the race into, the accent, lying in front on
  // its coiled cord (209).
  'itomimizu': [
    {
      d: 'M40 116 Q40 108 48 108 H100 Q108 108 108 116 V150 Q108 162 96 162 H52 Q40 162 40 150 Z',
    },
    { d: 'M108 116 L118 110 V146 Q118 156 108 160' },
    { d: 'M110 124 l6 -4 M110 136 l6 -4 M110 148 l6 -4', role: 'ambient' },
    { d: 'M40 122 H108 M66 122 v10 h16 v-10', role: 'soft' },
    {
      d: 'M40 116 C22 124 12 146 22 170 M44 116 C28 126 20 146 28 170',
      role: 'soft',
    },
    {
      d: 'M48 108 C44 86 58 70 74 72 C88 74 94 88 88 98 C82 108 68 106 66 96 C64 88 74 84 78 90',
    },
    {
      d: 'M90 108 C92 98 96 90 102 86 C108 84 110 90 108 96 L104 108 M100 87 L96 70 M105 86 L112 72',
    },
    { d: 'M106 160 c2 6 8 5 8 0 c0 6 7 7 8 2 c0 6 7 7 8 2', role: 'soft' },
    { d: 'M130 164 L142 150 M134 168 L146 154 M130 164 l4 4', role: 'accent' },
    { d: circle(150, 146, 9), role: 'accent' },
    { d: 'M144 142 l10 8 M146 138 l10 8 M142 147 l8 7', role: 'soft' },
    shadow(90, 178, 66),
  ],
  // His green striped shirt with the two round pauldrons on its shoulders,
  // the bands across them in the accent and their far sides hatched, and the
  // long sleeves hanging almost to the ground: long arms on short legs. Only
  // the plain pauldrons he is introduced in (210); the spiked ones and his
  // swords come out of hiding in the game.
  'pickles': [
    { d: 'M64 46 Q80 56 96 46' },
    { d: 'M64 46 L52 52 M96 46 L108 52' },
    { d: 'M14 82 C12 44 68 36 68 66 C68 82 46 90 14 82 Z' },
    { d: 'M146 82 C148 44 92 36 92 66 C92 82 114 90 146 82 Z' },
    {
      d: 'M20 64 C30 50 56 48 64 58 M140 64 C130 50 104 48 96 58',
      role: 'accent',
    },
    {
      d: 'M20 86 C16 118 14 150 18 174 H36 C38 150 40 120 44 90 M140 86 C144 118 146 150 142 174 H124 C122 150 120 120 116 90',
    },
    { d: 'M46 88 C48 110 48 130 50 150 H110 C112 130 112 110 114 88' },
    { d: 'M64 70 V150 M80 58 V150 M96 70 V150', role: 'soft' },
    { d: 'M132 56 l8 -5 M134 70 l8 -5', role: 'ambient' },
    shadow(80, 186, 64),
  ],
  // One of Big Pan's gigantic pans in the Groggy Ring (212, ch. 312).
  // His mudfish fin rises behind the rim.
  'big-pan': [
    { d: 'M53 96 Q48 66 24 35 C49 42 71 59 89 92 Z', role: 'accent' },
    { d: 'M36 46 Q60 68 69 94 M52 54 Q77 73 78 92', role: 'soft' },
    { d: 'M96 113 L132 72 Q141 64 149 70 Q155 75 150 83 L114 127' },
    { d: 'M126 87 l12 -14 q6 -4 9 1 M125 92 l-15 18', role: 'soft' },
    { d: ellipse(65, 120, 49, 28) },
    { d: 'M16 120 Q17 139 38 150 Q68 165 93 148 Q111 137 114 120' },
    {
      d: 'M23 121 C29 100 93 96 107 117 M26 127 C44 143 85 149 103 129',
      role: 'soft',
    },
    { d: 'M84 152 l8 -8 M93 148 l9 -11 M103 140 l7 -11', role: 'ambient' },
    shadow(68, 173, 56),
  ],

  // The frog side on, squatting on the sea-train's rail in a sumo stance,
  // webbed feet planted, back hatched, and the topknot on his head as the
  // accent (229). No face.
  'yokozuna': [
    { d: 'M4 150 H156 M4 144 H156' },
    {
      d: 'M16 150 v6 M44 150 v6 M72 150 v6 M100 150 v6 M128 150 v6',
      role: 'soft',
    },
    {
      d: 'M54 144 C38 134 34 110 44 90 C54 70 76 62 96 64 C104 56 120 54 130 60 C140 66 142 80 136 90 C134 96 128 100 120 102 C122 116 120 128 116 138',
    },
    { d: 'M44 128 C42 108 58 98 76 104 C90 108 94 124 88 138' },
    {
      d: 'M116 138 L106 144 M116 138 L118 144 M116 138 L128 144 M88 138 L76 144 M88 138 L90 144 M88 138 L100 144 M54 144 L42 144',
      role: 'soft',
    },
    {
      d: 'M104 58 C102 48 108 42 116 44 C122 46 122 52 116 54 C112 56 108 56 104 58 Z M116 44 C120 38 128 38 130 44',
      role: 'accent',
    },
    { d: 'M52 82 l-6 -4 M46 96 l-6 -4 M44 110 l-6 -4', role: 'ambient' },
    { d: 'M100 112 q6 6 4 14', role: 'soft' },
    ...SEA.slice(1),
  ],

  // A great fountain at the top of a stepped city, its water running down the terraces into the sea.
  // Wrecked by Aqua Laguna from 254, in `waterSevenRedrawn`.
  'water-seven': [
    { d: 'M80 64 V28', role: 'accent' },
    {
      d: 'M80 28 C68 20 56 30 52 56 M80 28 C92 20 104 30 108 56',
      role: 'accent',
    },
    { d: 'M80 36 C74 34 68 42 66 56 M80 36 C86 34 92 42 94 56', role: 'soft' },
    { d: 'M46 58 H114 L106 70 H54z' },
    { d: 'M14 152 V124 H32 V104 H50 V80 H110 V104 H128 V124 H146 V152' },
    { d: 'M66 72 V150 M94 72 V150', role: 'ambient', dashed: true },
    { d: 'M40 124 V150 M120 124 V150', role: 'ambient', dashed: true },
    {
      d: dots([
        [58, 92],
        [80, 92],
        [102, 92],
        [40, 114],
        [120, 114],
        [24, 136],
        [136, 136],
        [80, 116],
      ]),
      role: 'soft',
    },
    ...SEA,
  ],

  // A steam locomotive on the sea, a paddlewheel at its side and smoke from its funnel.
  'puffing-tom': [
    { d: 'M44 108 H118 V140 H44 C32 140 28 126 30 120 C32 112 38 108 44 108z' },
    { d: 'M118 88 H146 V140 H118z M124 96 h16 v14 h-16z' },
    { d: 'M58 108 V88 h14 V108 M54 88 h22', role: 'soft' },
    {
      d: 'M66 78 q-8 -8 0 -16 q10 -8 20 -2 q10 -8 18 4',
      role: 'ambient',
      dashed: true,
    },
    { d: 'M30 132 L16 150 H40', role: 'soft' },
    { d: circle(90, 140, 20), role: 'accent' },
    {
      d: 'M90 120 V160 M70 140 H110 M76 126 L104 154 M104 126 L76 154',
      role: 'accent',
    },
    { d: 'M-4 156 H164', role: 'ambient', dashed: true },
    ...SEA.slice(1),
  ],
  // The shipwright’s pigeon, still without the hat (232).
  'hattori': [
    {
      d: 'M52 67C29 55 37 18 67 19Q99 19 97 55L111 64L95 70Q89 76 101 92C132 135 103 162 65 160Q27 154 30 115Q32 95 52 67ZM50 157L42 173M80 160L82 173M30 176L42 173L50 177M70 177L82 173L91 176',
    },
    {
      d: 'M97 55L85 58L95 70M88 61L107 64M62 46a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M72 44V49M43 95Q25 123 61 128Q72 125 59 118Q77 119 61 108Q65 99 50 96M103 101L139 137L117 136L130 147L103 145',
    },
    {
      d: 'M48 75Q74 91 94 77L96 86Q73 101 43 83ZM73 92L90 91L85 104H78ZM78 104L72 137L84 149L94 137L85 104Z',
      role: 'accent',
    },
    {
      d: 'M52 41Q54 30 68 28M40 132L55 141M99 117L104 128M77 128L89 121',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // His dark glasses folded on a plank in Dock One: the narrow lenses in
  // 3/4, the accent, hatched because they are dark, the far one smaller, the
  // temples folded flat behind them, the plank's front edge hatched (233).
  // No hair above them: with a tuft they would make a face.
  'peepley-lulu': [
    { d: 'M-4 86 L164 66 M-4 140 L164 120 M-4 152 L164 132' },
    {
      d: 'M8 150 l6 -10 M30 148 l6 -10 M52 145 l6 -10 M74 142 l6 -10 M96 140 l6 -10 M118 137 l6 -10 M140 135 l6 -10',
      role: 'ambient',
    },
    {
      d: 'M14 114 C14 104 26 100 44 100 C60 100 68 104 68 112 C68 124 56 130 40 130 C24 130 14 124 14 114 Z M90 108 C90 100 100 96 114 96 C128 96 134 100 134 106 C134 116 124 122 112 122 C98 122 90 116 90 108 Z',
      role: 'accent',
    },
    { d: 'M68 108 C74 102 84 102 90 106' },
    {
      d: 'M24 120 l16 -16 M34 126 l22 -22 M48 128 l16 -16 M98 114 l14 -14 M108 120 l18 -18 M120 120 l10 -10',
      role: 'ambient',
    },
    { d: 'M14 112 L26 92 L132 84 L134 100 M68 106 L72 96' },
  ],
  // His dark-blue hat set down crown up: a brim in 3/4 turned up at the
  // back, a pinched crown, the band the accent, the felt hatched because it
  // is dark. He keeps it on through every visit to Iceburg (233-234).
  'corgi': [
    {
      d: 'M12 132 C10 114 60 106 98 110 C134 114 154 124 148 138 C142 152 96 160 58 154 C26 150 14 144 12 132 Z',
    },
    { d: 'M24 134 C34 146 74 152 108 148', role: 'soft' },
    { d: 'M40 126 C38 100 44 76 58 70 Q76 78 86 68 C104 70 116 96 116 126' },
    { d: 'M58 70 Q66 84 64 98', role: 'soft' },
    { d: 'M40 116 Q78 128 116 116 M40 126 Q78 138 116 126', role: 'accent' },
    {
      d: 'M98 80 l8 -5 M102 92 l10 -6 M104 104 l10 -6 M48 90 l6 -4 M44 104 l8 -5',
      role: 'ambient',
    },
    { d: 'M120 140 l10 -4 M128 146 l12 -4', role: 'ambient' },
    shadow(80, 176, 66),
  ],
  // A whole log in 3/4, its cut end towards us with the rings as the accent,
  // the bark down its length and the underside hatched, the arc of the swing
  // behind it and chips coming off: the log he knocks Franky out of the
  // fight with, in Dock One (238, ch. 337).
  'tilestone': [
    { d: ellipse(46, 120, 20, 26) },
    {
      d: `${ellipse(46, 120, 12, 16)} ${ellipse(46, 120, 5, 7)}`,
      role: 'accent',
    },
    {
      d: 'M46 94 L140 66 C156 64 162 82 160 96 C158 110 150 120 142 120 L46 146',
    },
    {
      d: 'M62 104 C92 94 122 86 150 78 M66 126 C96 118 126 110 154 102',
      role: 'soft',
    },
    {
      d: 'M76 138 l6 -8 M94 133 l6 -8 M112 128 l6 -8 M130 123 l6 -8 M146 118 l6 -8',
      role: 'ambient',
    },
    {
      d: 'M18 72 C40 40 90 24 136 34 M10 96 C20 70 40 56 62 50',
      role: 'ambient',
      dashed: true,
    },
    { d: 'M24 158 l-6 6 M36 162 l2 8', role: 'soft' },
    shadow(100, 176, 60),
  ],
  // His red boxing gloves on the floor of the train car, under a ceiling so
  // low it is just above them: the near glove upright, the accent, the thumb
  // along its side and the cuff laced, its pair beside it a little further
  // back with the side away hatched (253).
  'jerry': [
    { d: 'M-4 46 H164 M-4 56 H164' },
    { d: 'M20 46 V56 M60 46 V56 M100 46 V56 M140 46 V56', role: 'soft' },
    { d: 'M-4 172 H164', role: 'ambient' },
    { d: JERRY_GLOVE, role: 'accent' },
    {
      d: 'M32 84 C40 90 42 102 32 112 M60 74 C74 78 84 90 84 106',
      role: 'soft',
    },
    { d: 'M32 140 H84 V166 H34 Z' },
    { d: 'M34 150 L84 144 M34 160 L84 154', role: 'soft' },
    { d: JERRY_GLOVE, transform: 'translate(78 8) scale(0.88)' },
    { d: 'M106 132 H150 V160 H108 Z' },
    { d: 'M144 84 l8 -5 M146 98 l8 -5 M144 112 l8 -5', role: 'ambient' },
    shadow(84, 184, 70),
  ],
  // His ramen bowl in 3/4, the rim and its thickness, a band round the body
  // and the side away hatched, noodles in the broth and one long noodle,
  // the accent, pulled up out of it, the steam rising (258).
  'wanze': [
    { d: ellipse(80, 98, 52, 12) },
    { d: ellipse(80, 99, 45, 8), role: 'soft' },
    { d: 'M28 98 C30 132 52 152 80 152 C108 152 130 132 132 98' },
    { d: 'M62 150 V158 Q80 162 98 158 V150' },
    { d: 'M36 118 Q80 132 124 118', role: 'soft' },
    { d: 'M112 128 l8 -8 M104 138 l10 -10 M96 146 l8 -8', role: 'ambient' },
    { d: 'M44 100 q8 -4 16 0 t16 0 M84 100 q8 -4 16 0 t14 0', role: 'soft' },
    { d: 'M74 98 C64 76 90 70 82 52 C76 38 92 28 98 12', role: 'accent' },
    {
      d: 'M44 82 c-6 -8 6 -14 0 -22 M118 82 c-6 -8 6 -14 0 -22',
      role: 'ambient',
      dashed: true,
    },
    shadow(80, 174, 50),
  ],
  // His wide-brimmed black hat, crown hatched, with the red plume in its band,
  // set on the roof of the third car of the sea train, where he waits for
  // whoever comes over the roofs (259).
  'nero': [
    { d: 'M12 124 Q80 110 148 124 M18 124 V158 H142 V124' },
    {
      d: 'M28 132 h18 v14 h-18z M58 132 h18 v14 h-18z M88 132 h18 v14 h-18z M118 132 h14 v14 h-14z',
      role: 'soft',
    },
    { d: 'M18 152 H2 M142 152 H158', role: 'soft' },
    { d: `${circle(40, 164, 7)} ${circle(120, 164, 7)}` },
    { d: 'M-4 174 H164', role: 'ambient' },
    {
      d: 'M22 104 C26 94 46 104 80 104 C114 104 134 94 138 104 C134 116 26 116 22 104 Z',
    },
    { d: 'M48 104 C44 76 52 56 66 56 Q80 66 94 56 C108 56 116 76 112 104' },
    { d: 'M50 92 Q80 100 110 92', role: 'soft' },
    { d: 'M100 66 l8 -5 M104 78 l8 -5 M104 90 l8 -4', role: 'ambient' },
    {
      d: 'M108 94 C114 74 118 54 134 44 C140 40 150 44 146 54 C154 56 154 66 146 70 C150 80 140 86 132 82 C124 90 116 94 108 96',
      role: 'accent',
    },
    { d: 'M116 88 C122 74 130 62 140 54', role: 'soft' },
  ],
  // His long straight sword lying in 3/4, the ridge down the blade and the
  // far face hatched, the crossguard and the bound grip, its shadow on the
  // ground; above it, a cut turned at a right angle, the accent: he cuts
  // only in straight lines and right angles (261, ch. 371).
  't-bone': [
    { d: 'M48 136 L150 46 L56 146' },
    { d: 'M52 141 L150 46', role: 'soft' },
    {
      d: 'M64 136 l2 4 M80 122 l2 4 M96 108 l2 4 M112 94 l2 4 M128 80 l2 4',
      role: 'ambient',
    },
    { d: 'M34 128 L42 132 L58 150 L62 158 L54 154 L38 136 Z' },
    { d: 'M48 148 L28 168 M54 152 L34 172 M28 168 Q26 176 34 172' },
    { d: 'M44 156 l4 4 M38 162 l4 4', role: 'soft' },
    { d: 'M40 182 L156 80', role: 'ambient', dashed: true },
    { d: 'M14 30 H74 V88', role: 'accent' },
  ],
  // The two King Bulls side by side in the waves, necks up and manes blowing,
  // one yoke across both and a single tow line running back to the boat
  // they haul behind the sea train (264). No faces, and no sunglasses.
  'sodom-and-gomorrah': [
    { d: KING_BULL_NECK, transform: 'translate(30 96)' },
    { d: KING_BULL_NECK, transform: 'translate(90 90)' },
    { d: KING_BULL_MANE, role: 'accent', transform: 'translate(30 96)' },
    { d: KING_BULL_MANE, role: 'accent', transform: 'translate(90 90)' },
    { d: 'M42 128 L112 122', role: 'soft' },
    { d: 'M58 128 L66 156 M118 122 L122 150', role: 'soft' },
    { d: 'M66 156 Q40 168 -4 166 M122 150 Q90 166 66 156' },
    { d: 'M40 110 l6 -4 M100 104 l6 -4', role: 'ambient' },
    ...SEA,
  ],

  // The Gates of Justice behind Enies Lobby (264, ch. 376): the two
  // leaves turn away in perspective, above the island rim and waterfall.
  'enies-lobby': [
    {
      d: 'M28 123 V57 C28 29 48 13 75 15 C101 17 124 36 124 60 V133 M75 15 V132',
      role: 'accent',
    },
    {
      d: 'M28 57 L40 53 V121 M28 57 C33 28 55 8 88 9 C115 11 135 32 136 55 V129 L124 133 M124 60 L136 55',
    },
    {
      d: 'M40 63 L72 69 M40 94 L72 100 M83 72 L118 79 M83 103 L118 110',
      role: 'soft',
    },
    {
      d: 'M91 33 l-9 9 M106 40 l-24 23 M116 50 l-30 23 M116 64 l-29 24 M116 82 l-29 26 M134 75 l-6 7 M134 90 l-6 7 M134 105 l-6 7',
      role: 'ambient',
    },
    {
      d: 'M0 134 L24 127 L49 130 L68 122 L82 128 L96 126 L118 135 L160 137 M0 148 L24 141 L49 144 M112 147 L160 151',
    },
    {
      d: 'M49 130 Q78 139 118 135 M49 130 C49 151 53 168 60 185 M68 137 Q69 169 77 189 M88 138 Q84 166 89 183 M105 138 Q102 166 97 187 M118 135 Q112 169 105 185',
      role: 'soft',
    },
    {
      d: 'M56 157 l4 17 M75 151 l3 18 M99 153 l-2 16 M28 136 l8 2 M132 142 l12 1',
      role: 'ambient',
    },
    {
      d: 'M-3 163 Q13 154 28 162 T50 162 M114 161 Q129 154 144 161 T165 161',
      role: 'ambient',
      dashed: true,
    },
    ...SEA.slice(2),
  ],

  // Three hats on a bench in 3/4, the bench front hatched: the sombrero's
  // tall crown in its wide brim, And's bicorne in the middle with its plume,
  // the accent, and the square cap tipped on its side (267). Crowns up, so
  // none of them reads as a head.
  'baskerville': [
    {
      d: 'M4 132 L120 148 L158 122 L42 110 Z M4 132 V142 L120 158 L158 132 V122 M120 148 V158',
    },
    {
      d: 'M14 138 l6 -6 M34 141 l6 -6 M54 144 l6 -6 M74 146 l6 -6 M94 149 l6 -6 M126 152 l6 -6 M140 142 l6 -6',
      role: 'ambient',
    },
    { d: 'M12 143 V172 M112 157 V184 M150 137 V160', role: 'soft' },
    {
      d: `${ellipse(32, 124, 30, 8)} M20 122 C18 100 24 88 32 88 C40 88 46 100 44 122`,
    },
    { d: 'M23 112 Q32 116 41 112', role: 'soft' },
    {
      d: 'M48 118 C60 112 66 96 82 96 C98 96 104 112 116 118 L112 126 C98 118 66 118 52 126 Z',
      role: 'accent',
    },
    {
      d: 'M60 114 C72 108 92 108 104 114 M84 104 C80 88 84 74 94 68 C92 82 90 92 88 104',
      role: 'soft',
    },
    {
      d: 'M118 120 L120 96 L142 92 L146 116 Z M120 96 L128 88 L150 84 L142 92 M150 84 L152 108 L146 116',
    },
    { d: 'M144 100 l6 -4 M145 110 l6 -4', role: 'ambient' },
    shadow(80, 188, 70),
  ],
  // The leaves of his hair and beard at the library on Ohara.
  'clover': [
    {
      d: 'M42 92C-2 86 0 42 21 51C9 9 44 14 55 41M104 41C119 11 153 14 139 51C164 41 163 88 119 92M58 103Q28 130 45 159Q60 181 81 158Q103 180 119 153Q131 132 103 102',
      role: 'accent',
    },
    { d: 'M41 85Q38 25 80 25Q120 28 118 87L106 104M40 82L58 103' },
    { d: 'M46 64L70 72L55 76M90 72L114 63L104 76M80 68L68 95Q83 101 92 93' },
    {
      d: 'M60 46Q80 41 99 46M58 54H102M50 83L58 86M103 84L112 80',
      role: 'soft',
    },
    { d: 'M79 104Q56 94 49 116Q67 115 80 109Q91 116 112 115Q104 95 79 104Z' },
    { d: 'M66 122L95 121M80 135V148', role: 'soft' },
    {
      d: 'M18 61L33 73M26 50L34 60M128 72L145 59M127 58L136 47M54 132L65 148M106 131L96 147',
      role: 'ambient',
    },
    shadow(80, 188, 48),
  ],
  // A snail phone ringing on its foot, the receiver left on its shell and
  // the cord hanging: the call from headquarters he tells his agents to
  // ignore, on the way to Ohara (275). An ordinary one, not the golden snail;
  // stalks but no eyes.
  'spandine': [
    { d: 'M24 158 C24 144 38 138 56 138 H118 C130 138 138 146 136 158 Z' },
    { d: 'M118 138 C124 126 124 112 118 102 C124 96 132 98 134 106' },
    { d: 'M124 100 l2 -14 M130 100 l8 -12', role: 'soft' },
    { d: circle(76, 110, 30) },
    {
      d: 'M76 110 m-6 0 a6 6 0 1 1 12 0 a12 12 0 1 1 -24 0 a18 18 0 1 1 36 0',
      role: 'soft',
    },
    {
      d: 'M52 76 C52 68 62 66 66 72 H86 C90 66 100 68 100 76 C100 82 92 84 86 80 H66 C62 84 52 82 52 76 Z',
    },
    {
      d: 'M52 78 c-8 6 -2 12 -8 18 c-6 6 0 12 -6 18 c-4 6 0 12 -2 20',
      role: 'soft',
    },
    {
      d: 'M44 64 l-10 -8 M48 52 l-6 -12 M108 64 l10 -8 M104 52 l6 -12',
      role: 'accent',
    },
    { d: 'M96 132 l8 -6 M104 128 l6 -5', role: 'ambient' },
    shadow(80, 172, 60),
  ],
  // Waves of pale hair above the fur collar on her return to Ohara.
  'nico-olvia': [
    {
      d: 'M23 148Q4 135 20 107T23 68Q22 12 78 11Q141 12 137 79Q151 121 132 141',
    },
    { d: 'M35 105Q29 76 49 58L62 37L62 56L85 31Q102 51 115 55Q133 64 123 104' },
    { d: 'M41 76L49 110Q61 130 83 136Q102 130 114 108L120 74' },
    {
      d: 'M46 70Q55 62 71 71M92 70Q103 61 116 67M48 80Q62 75 71 84Q57 94 48 80M92 82Q101 74 115 78Q105 92 92 82',
    },
    {
      d: 'M59 80V87M103 78V85M82 77L75 101L84 103M70 115Q82 111 96 114M78 120H86',
      role: 'soft',
    },
    {
      d: 'M64 132L49 119L50 135L29 124L34 143L10 141L26 163L65 175L49 153L79 169L112 151L98 175L135 162L150 138L128 145L131 123L111 135L111 117L98 132',
      role: 'accent',
    },
    {
      d: 'M33 53Q41 25 61 23M114 38Q135 56 128 85M31 89Q18 104 31 116M127 99Q133 109 121 120',
      role: 'soft',
    },
    shadow(80, 188, 51),
  ],
  // The elephant himself, side on and facing left, trunk hanging with a curl
  // at the tip, as he keeps Spandam company at dinner from 254 (ch. 365):
  // the leather harness strapped in a grid over his back, its lower edge
  // above the belly, which is hatched where it turns away; the legs taper to
  // round feet, a fold at each ankle, the far legs behind the near ones. The
  // short tusk at the mouth is the accent, the one part of him the cutlass
  // keeps at its guard when he turns into it at 285 (ch. 400). No eye.
  'funkfreed': [
    {
      d: 'M58 88 C70 68 122 64 142 86 C152 98 150 120 140 130 C143 146 138 156 138 166 Q138 172 133 172 H129 Q124 172 124 166 C124 156 120 148 122 140 C110 151 92 151 80 140 C81 150 77 158 77 166 Q77 172 72 172 H69 Q64 172 64 166 C64 154 60 140 64 128',
    },
    {
      d: 'M58 88 C54 74 44 68 34 70 C24 72 18 82 20 98 C22 118 16 140 18 154 Q18 162 10 160',
    },
    {
      d: 'M18 154 Q22 160 28 156 C26 138 30 120 36 112 C42 120 52 124 64 128',
      role: 'soft',
    },
    { d: 'M48 78 C64 78 72 98 66 114 C62 122 52 122 48 116', role: 'soft' },
    {
      d: 'M39 115 C38 125 37 131 32 136 C41 134 45 127 47 120',
      role: 'accent',
    },
    {
      d: 'M74 75.9 L73 119.9 M98 71.2 L98 122.7 M122 74.2 L121 120.3 M74 99.8 C94 96 124.6 95.4 144 99',
      role: 'ambient',
    },
    { d: 'M66 118 C88 125 118 125 146 112', role: 'soft' },
    { d: 'M20 128 h5 M19 138 h5', role: 'soft' },
    { d: 'M65 162 q5 2 11 0 M125 162 q5 2 12 0', role: 'soft' },
    { d: 'M94 143 l6 -4 M104 143 l6 -4', role: 'ambient' },
    {
      d: 'M95 147 L96 166 Q97 171 91 171 H82 M109 147 L108 166 Q107 171 113 171 H122',
      role: 'ambient',
    },
    {
      d: 'M148 98 C154 108 154 120 150 130 M150 130 l-3 6 M150 130 l2 6',
      role: 'soft',
    },
    shadow(82, 182, 68),
  ],
  // The Devil Fruit he found, as it is shown in his hand at 325 (ch. 440),
  // before anyone has a name for it: the swirled bunch from its own drawing,
  // smaller, resting in an open palm, the fingers curling round the side.
  'thatch': [
    ...fruitArt['dark-dark-fruit']
      .slice(0, -1)
      .map((part) => ({ ...part, transform: PALM })),
    {
      d: 'M14 150 C24 128 44 118 60 118 L112 112 C122 112 124 122 116 124 L96 128 L124 124 C134 124 134 136 124 136 L100 140 C88 152 56 156 18 160',
    },
    { d: 'M60 118 C56 108 62 100 70 104', role: 'soft' },
    { d: 'M104 140 l6 -4 M90 146 l6 -4', role: 'ambient' },
    shadow(76, 176, 56),
  ],
} satisfies Drawings

const HATTORI_SIDE: Stroke[] = [
  { d: 'M-4 156 C40 140 100 136 164 148' },
  { d: 'M-4 170 C40 154 100 150 164 162', role: 'soft' },
  { d: 'M110 150 l6 -8 M126 152 l6 -8 M142 154 l6 -8', role: 'ambient' },
  {
    d: 'M64 52 C64 40 80 36 88 46 C92 52 92 60 90 66 C104 70 120 84 126 104 L148 126 L124 122 C112 136 92 142 76 138 C58 132 50 116 54 98 C56 86 62 78 70 72 C64 66 62 60 64 52 Z',
  },
  { d: 'M64 54 L50 58 L64 62', role: 'soft' },
  {
    d: 'M92 82 C104 70 112 54 108 36 C120 44 124 64 116 84 C112 94 104 100 96 102',
  },
  {
    d: 'M110 46 C114 56 114 68 108 80 M116 60 C116 72 112 82 104 92',
    role: 'soft',
  },
  {
    d: 'M66 72 L76 70 L74 76 L68 76 Z M70 76 L64 104 L72 112 L78 102 L74 76',
    role: 'accent',
  },
  { d: 'M98 132 l6 -6 M110 126 l6 -6 M64 120 l6 -6', role: 'ambient' },
  {
    d: 'M78 138 V146 l-6 4 M78 146 l6 3 M94 138 V144 l-6 4 M94 144 l6 3',
    role: 'soft',
  },
  shadow(84, 178, 40),
]

const KOKORO_BOTTLE: Stroke[] = [
  {
    d: 'M66 32 V66 C65 78 48 80 43 96 Q40 103 40 116 V159 Q40 173 80 177 Q120 173 120 159 V116 Q120 103 117 96 C112 80 95 78 94 66 V32',
  },
  { d: ellipse(80, 32, 14, 5) },
  { d: 'M66 43 Q80 52 94 43 M40 158 Q80 177 120 158', role: 'soft' },
  { d: 'M42 111 Q80 126 118 111 V145 Q80 161 42 145 Z', role: 'accent' },
  { d: 'M52 101 Q55 90 66 86 M51 151 v7 M72 54 v15', role: 'soft' },
  {
    d: 'M99 84 l6 7 M105 86 l8 13 M107 97 l9 12 M106 153 l10 -6 M106 162 l10 -6 M94 170 l8 -6',
    role: 'ambient',
  },
]

const JABRA_SASH: Stroke[] = [
  { d: 'M68 38 L40 50 Q30 56 28 70 L20 118 H36 L42 80 L44 142 H66 L68 42' },
  {
    d: 'M92 38 L120 50 Q130 56 132 70 L140 118 H124 L118 80 L116 142 H94 L92 42',
  },
  { d: 'M68 38 V28 Q80 24 92 28 V38' },
  { d: 'M73 44 L71 142 M87 44 L89 142', role: 'soft' },
  {
    d: dots([
      [66, 60],
      [66, 78],
      [66, 96],
      [94, 60],
      [94, 78],
      [94, 96],
    ]),
    role: 'soft',
  },
  { d: 'M77 36 H83 L85 104 L80 110 L75 104 Z' },
  {
    d: 'M100 66 l12 -8 M100 82 l14 -9 M100 98 l14 -9 M126 102 l8 -5 M124 88 l6 -4',
    role: 'ambient',
  },
  { d: 'M64 118 Q80 123 96 118 V130 Q80 135 64 130 Z', role: 'accent' },
  {
    d: 'M86 126 l8 -4 v10 z M88 130 Q86 150 80 168 M92 132 Q98 150 104 164',
    role: 'accent',
  },
  shadow(80, 184, 40),
]

const KALIFA_BINDER: Stroke[] = [
  { d: 'M17 74 L79 51 L146 78 L143 150 L80 158 L21 174 Z M79 51 L80 158' },
  {
    d: 'M17 74 L12 72 L16 174 L21 174 M80 158 L142 156 L143 150',
    role: 'soft',
  },
  {
    d: 'M24 79 L70 62 L71 147 L28 158 Z M29 85 L65 72 M30 92 L60 81 M34 139 L65 131',
    role: 'soft',
  },
  {
    d: 'M88 62 L140 82 L137 142 L88 148 Z M94 73 L134 88 M93 82 L130 96 M93 129 L130 124',
    role: 'soft',
  },
  {
    d: 'M72 75 q-8 -5 -9 1 q1 6 9 4 M74 116 q-8 -5 -9 1 q1 6 9 4 M80 93 l6 -5 M80 103 l6 -5 M80 113 l6 -5',
    role: 'ambient',
  },
  {
    d: 'M40 62 Q51 57 64 57 L73 60 Q72 67 63 71 L49 73 Q39 71 40 62 Z M84 62 Q94 60 105 63 L119 69 Q116 77 105 78 L94 77 Q83 74 84 62 Z M73 61 q5 -4 11 2',
    role: 'accent',
  },
  { d: 'M42 61 L54 54 L70 56 M119 69 L124 64 L106 57', role: 'soft' },
  shadow(81, 185, 66),
]

const BLUENO_COUNTER: Stroke[] = [
  { d: 'M8 104 H125 L152 86 H35 Z' },
  { d: 'M8 104 V162 H125 V104 M125 162 L152 143 V86' },
  BLUENO_TRIM,
  { d: 'M132 151 V108 M141 145 V102 M147 138 V100', role: 'ambient' },
  {
    d: 'M98 49 C95 37 49 37 46 49 C44 59 96 61 98 49 M46 49 L53 94 Q73 103 91 93 L98 49',
    role: 'accent',
  },
  { d: 'M54 60 L59 86 M61 92 Q73 96 85 92', role: 'soft' },
  {
    d: 'M56 51 Q66 34 80 37 Q101 38 105 54 L116 87 L108 92 L105 87 L100 90 L94 65 L89 49 Q79 43 73 52 M103 62 l7 22',
    role: 'soft',
  },
  { d: 'M49 97 q23 10 46 0', role: 'ambient', dashed: true },
  shadow(80, 176, 72),
]

/**
 * Kaku's CP0 mask off the face, drawn level about the plate's centre: the
 * square plate and its thickness, the slot on the forehead, three bars on
 * each cheek, the studs along the bottom edge and the beard hanging from it.
 * No eye holes and no hole for the nose, or it would be a face.
 */
const KAKU_MASK: Stroke[] = [
  { d: 'M-17 -16 H17 V16 H-17 Z' },
  { d: 'M-17 -16 l4 -3 H21 V13 l-4 3' },
  { d: ellipse(0, -9, 2.5, 4.5), role: 'accent' },
  {
    d: 'M-14 2 h8 M-14 6.5 h8 M-14 11 h8 M6 2 h8 M6 6.5 h8 M6 11 h8',
    role: 'soft',
  },
  {
    d: 'M-14 16 v3 M-8.4 16 v3 M-2.8 16 v3 M2.8 16 v3 M8.4 16 v3 M14 16 v3',
    role: 'soft',
  },
  {
    d: 'M-16 19 C-22 28 -12 36 -18 46 C-24 56 -10 60 -12 70 C-6 66 -4 72 0 74 C2 68 8 68 8 62 C12 56 18 50 13 42 C8 34 20 28 16 19',
  },
  {
    d: 'M-8 21 C-12 29 -4 35 -9 45 C-13 53 -5 57 -6 64 M1 21 C-2 30 6 38 1 48 C-3 56 4 62 2 68 M9 21 C12 28 6 34 9 42',
    role: 'soft',
  },
]

// Leave room for the next stage's identifying mark to take the tint.
function plainInk(drawing: Stroke[], omit?: Stroke): Stroke[] {
  const strokes: Stroke[] = []
  for (const stroke of drawing) {
    if (stroke !== omit) {
      strokes.push(
        stroke.role === 'accent' ? { ...stroke, role: 'soft' } : stroke,
      )
    }
  }
  return strokes
}

/** The cap darkened when Kaku unmasks in Iceburg's room (243, ch. 345). */
const KAKU_CP9: Stroke[] = [
  ...KAKU_HEAD,
  {
    d: 'M37 61L64 31M47 61L75 28M57 58L84 30M68 55L92 33M79 53L100 37M90 52L107 42',
  },
]

/** Hattori's top hat, drawn about its brim's centre, perched on his head. */
const ON_HEAD = 'translate(76.4 36.8) rotate(8) scale(1.25)'

/**
 * Where a drawing is placed about its own centre: moved to (x, y), turned
 * and made smaller.
 */
function placed(
  [x, y]: [number, number],
  [cx, cy]: [number, number],
  [turn, size]: [number, number],
): string {
  return `translate(${String(x)} ${String(y)}) rotate(${String(turn)}) scale(${String(size)}) translate(${String(-cx)} ${String(-cy)})`
}

/**
 * The brink of Enies Lobby over the ravine at the main gate: the ground
 * running out to the edge, the cliff face dropping away on the left with its
 * side hatched, the smoke of the warships' cannon rolling over the top, and
 * streaks above whatever goes over.
 */
const OVER_THE_EDGE: Stroke[] = [
  { d: 'M-4 62 H40 L48 70 L44 96 L52 124 L46 156 L54 204' },
  {
    d: 'M16 82 l10 -8 M20 108 l12 -10 M24 136 l12 -10 M26 164 l12 -10',
    role: 'ambient',
  },
  {
    d: 'M-4 50 C-8 36 6 26 18 32 C22 14 46 10 54 26 C66 16 86 26 80 42 C90 46 88 60 76 60',
    role: 'ambient',
    dashed: true,
  },
  { d: 'M96 24 v22 M112 16 v22 M128 24 v22', role: 'ambient', dashed: true },
]

/**
 * A first drawing blasted over that edge, turned as it falls. The warships
 * fire on the escapers at the main gate, and at 307 (ch. 425) the Marines
 * report that no one on the main island survived.
 */
function overTheEdge(
  strokes: Stroke[],
  centre: [number, number],
  turn: number,
): Stroke[] {
  return [
    ...OVER_THE_EDGE,
    ...moved(strokes, placed([106, 120], centre, [turn, 0.72])),
  ]
}

/** The ravine's edge seen from below, and the net of rope hanging from it. */
const NET_EDGE: Stroke[] = [
  { d: 'M-4 34 C40 30 120 30 164 34' },
  { d: 'M8 38 l6 8 M146 38 l6 8', role: 'ambient' },
]

/** The mesh of Paulie's net, the cords across and down its bag. */
const NET_MESH =
  'M28 72 Q80 86 132 72 M30 110 Q80 126 130 110 M46 146 Q80 160 114 146 M56 32 Q46 100 62 162 M104 32 Q114 100 98 162'

/** The bag of the net, hung from two points on the edge. */
const NET_BAG = 'M34 32 C22 86 34 150 80 168 C126 150 138 86 126 32'

/**
 * A first drawing caught in Paulie's net under the edge. At 310 (ch. 428)
 * the whole group turns out to be hanging in the ropes he knotted into nets
 * as they went over.
 */
function inTheNet(
  strokes: Stroke[],
  centre: [number, number],
  [size, turn]: [number, number],
): Stroke[] {
  return [
    ...NET_EDGE,
    { d: NET_BAG },
    { d: NET_MESH, role: 'soft' },
    ...moved(strokes, placed([80, 104], centre, [turn, size])),
  ]
}

/** Two tongues of the fire that takes the Tree of Knowledge, one each side. */
const OHARA_FIRE: Stroke[] = [
  {
    d: 'M14 158 C6 136 20 126 16 104 C28 116 34 108 32 92 C44 110 48 130 40 158',
  },
  {
    d: 'M124 158 C120 138 134 128 130 110 C142 122 148 114 148 98 C158 118 160 138 152 158',
  },
]

const FOXY_SHIP: Stroke[] = [
  { d: 'M-4 104 H78 C88 116 92 134 88 152 C62 160 22 160 -4 156' },
  { d: 'M-4 96 H78 M-4 104 V96 M16 96 v8 M36 96 v8 M56 96 v8', role: 'soft' },
  { d: 'M-4 122 H84 M-4 138 C36 142 64 142 86 138', role: 'soft' },
  {
    d: 'M78 104 C74 86 80 70 90 62 L86 28 L102 50 L114 26 L120 58 C128 60 134 64 138 70 L154 82 Q158 86 154 89 L136 92 C126 96 118 106 112 118 C106 124 96 128 90 130 C86 120 82 112 78 104 Z',
    role: 'accent',
  },
  { d: 'M92 40 l4 10 M110 40 l-2 10 M104 62 Q124 64 140 74', role: 'soft' },
  { d: dot(154, 85) },
  { d: 'M24 96 V10 M24 42 Q53 51 50 77 Q36 70 24 75', role: 'soft' },
  { d: 'M24 12 Q49 7 77 16 V39 Q50 31 24 36' },
  {
    d: 'M44 24 l-2 -8 l7 5 q4 -1 8 1 l7 -5 l-2 9 q0 4 -6 4 l-2 4 h-5 l-1 -4 q-5 -1 -4 -6 M49 25 h1 M57 25 h1 M52 28 h2 M37 29 l6 4 M63 32 l6 -3',
    role: 'soft',
  },
  { d: 'M70 124 l10 -6 M72 136 l12 -7 M60 146 l14 -8', role: 'ambient' },
  { d: 'M70 156 Q84 150 96 154 Q104 156 112 152', role: 'soft' },
  ...SEA.slice(1),
]

const TOM_TRACK: Stroke[] = [
  { d: 'M-4 152 L164 126 M-4 136 L164 112' },
  {
    d: 'M8 136 l6 14 M32 132 l6 14 M56 128 l6 15 M80 125 l6 14 M104 121 l6 14 M128 117 l6 14 M152 114 l6 13',
    role: 'soft',
  },
  { d: 'M-4 156 L164 130', role: 'ambient' },
  { d: 'M30 110 L120 96 M32 130 L122 116' },
  {
    d: 'M48 128 l8 -14 M68 125 l8 -14 M88 122 l8 -14 M108 119 l6 -11',
    role: 'ambient',
  },
  ...SEA.slice(1),
]

const CLOVER_GLOBE: Stroke[] = [
  {
    d: 'M104 158 C52 156 24 112 34 66 C40 38 60 20 86 14 M98 150 C58 146 36 110 44 70 C48 46 64 30 84 24',
  },
  { d: 'M86 14 L84 24', role: 'soft' },
  { d: circle(84, 86, 28) },
  { d: 'M84 58 C72 70 72 102 84 114 M58 80 Q84 90 110 80', role: 'soft' },
  { d: 'M96 62 l6 6 M104 72 l6 6 M108 86 l4 4 M104 100 l4 4', role: 'ambient' },
  {
    d: ellipse(84, 86, 46, 14),
    role: 'accent',
    transform: 'rotate(-24 84 86)',
  },
  { d: ellipse(84, 86, 44, 12), role: 'accent', transform: 'rotate(40 84 86)' },
  { d: `${circle(126, 60, 5)} ${circle(50, 126, 4)}`, role: 'soft' },
  { d: `M80 150 V138 M90 150 V138 ${ellipse(86, 160, 30, 8)}` },
]

const PAULIE_COIL: Stroke[] = [
  { d: ellipse(70, 116, 52, 18) },
  { d: 'M18 116 V124 C18 140 122 140 122 124 V116' },
  { d: `${ellipse(70, 115, 40, 13)} ${ellipse(70, 114, 28, 9)}`, role: 'soft' },
  { d: ellipse(70, 113, 16, 5) },
  {
    d: 'M26 106 l6 4 M40 100 l5 4 M56 98 l5 4 M74 97 l5 4 M92 98 l5 4 M106 102 l5 4 M24 128 l6 4 M42 133 l6 3 M62 136 l6 2 M84 135 l6 3 M104 131 l6 3',
    role: 'soft',
  },
  { d: 'M112 108 l8 -4 M116 120 l6 -3', role: 'ambient' },
  {
    d: 'M122 122 C136 128 142 140 134 148 C126 156 112 152 114 144 C116 136 130 138 132 146 C134 156 146 162 158 158',
    role: 'accent',
  },
]

const OLVIA_RIFLE: Stroke[] = [
  {
    d: 'M4 150 L10 124 L52 114 L62 108 L150 70 L152 74 L66 114 L60 122 L34 130 Z',
    role: 'accent',
  },
  { d: 'M54 118 C52 128 60 130 62 122 M66 104 l4 -4 h6 l-2 6', role: 'soft' },
  { d: 'M18 134 l6 -10 M26 132 l6 -10', role: 'ambient' },
]

/** The records of this stretch drawn again, from the episode the story changes them. */
export const waterSevenRedrawn: Redrawings = {
  'jabra': [
    {
      // The wolf silhouette at the meeting (266, ch. 379). The chapter
      // pin is the chapter that opens Jabra's record.
      episode: 266,
      chapter: 385,
      value: [
        ...JABRA_SASH,
        {
          d: 'M123 117 L122 129 L118 133 L124 136 L121 140 L127 143 Q126 149 129 152 Q132 156 136 152 Q140 155 143 150 Q147 152 150 147 Q154 145 151 139 L145 130 L140 118 M130 152 l-2 7 q6 -1 7 -7 M139 152 l1 6 q5 -2 5 -8 M147 150 l3 5 q4 -3 1 -8',
        },
        {
          d: 'M125 125 l7 8 M130 139 l-2 6 M138 138 l-1 8 M145 139 l1 6',
          role: 'ambient',
        },
      ],
    },
  ],
  'monkey-d-garp': [
    // Armament Haki at Hachinosu.
    {
      episode: 1114,
      chapter: 1080,
      value: [
        ...GARP,
        {
          d: 'M41 163l18 25M49 156l23 32M62 155l11 15M81 154l9 12M101 155l9 11M48 180l5 6M97 173l6 7',
          role: 'ambient',
        },
      ],
    },
  ],

  'thousand-sunny': [
    {
      // Franky inflates the coating before the descent (522, ch. 602).
      episode: 522,
      chapter: 602,
      value: [
        ...moved(SUNNY_SHIP, 'translate(20 27) scale(0.75)'),
        { d: ellipse(80, 98, 75, 88) },
        {
          d: 'M22 61 Q30 40 48 28 M17 76 l-2 10 M125 159 q12 -13 19 -29',
          role: 'soft',
        },
      ],
    },
    {
      // The outer membrane strips the coating at Fish-Man Island (527, ch. 608).
      episode: 527,
      chapter: 608,
      value: waterSevenArt['thousand-sunny'],
    },
  ],
  'foxy': [
    {
      // The Slow-Slow Beam first slows the Donut Race boat (210, ch. 308).
      // The dotted ray holds the bow wave in staggered outlines.
      episode: 210,
      chapter: 308,
      value: [
        ...plainInk(FOXY_SHIP),
        {
          d: dots([
            [137, 96],
            [142, 105],
            [146, 115],
            [148, 126],
            [149, 138],
          ]),
          role: 'accent',
        },
        {
          d: 'M102 150 Q114 146 125 151 Q137 157 151 145 M108 157 Q119 153 131 158 Q143 163 157 152 M115 164 Q126 160 136 164 Q147 170 159 159',
          role: 'soft',
        },
      ],
    },
  ],
  'kokoro': [
    {
      // The forked tail as Kokoro dives to save the others (306, ch. 423).
      episode: 306,
      chapter: 423,
      value: [
        ...moved(KOKORO_BOTTLE, 'translate(-16 54) scale(0.72)'),
        {
          d: 'M80 159 C88 146 109 150 118 136 Q128 122 117 107 C106 96 103 81 108 64 Q117 72 124 90 Q133 72 152 65 C151 82 139 94 132 105 C147 130 135 151 111 161',
        },
        {
          d: 'M114 79 q4 10 10 17 M144 76 q-8 11 -16 20 M123 117 q9 16 -8 28',
          role: 'soft',
        },
        { d: 'M118 148 l8 -6 M113 153 l9 -5', role: 'ambient' },
        {
          d: 'M69 167 Q79 160 91 165 T114 165 T137 165 T160 165 M74 179 Q86 172 97 177 T120 177 T143 177 T166 177',
          role: 'ambient',
        },
        shadow(42, 188, 32),
      ],
    },
  ],
  'kalifa': [
    {
      // The thorn whip she used in the raid, now identified as hers when
      // the agents unmask (243, ch. 345).
      episode: 243,
      chapter: 345,
      value: [
        ...plainInk(KALIFA_BINDER),
        {
          d: 'M25 153 L48 156 M47 155 C53 158 51 172 64 170 C81 166 76 144 95 140 C111 136 138 148 144 133 C149 121 137 112 124 117 C112 121 112 130 121 130 M64 170 l3 6 M77 151 l-5 -3 M92 141 l-1 -6 M109 141 l2 5 M130 143 l2 5 M145 127 l6 -2 M133 115 l2 -6',
          role: 'accent',
        },
      ],
    },
    {
      // Her bubbles are first seen in chapter 407 and she names the soap in
      // chapter 408, both in episode 293. Episode 287 (ch. 403) shows only
      // Sanji left smooth, not what did it (#2306).
      episode: 293,
      chapter: 408,
      value: [
        ...plainInk(KALIFA_BINDER),
        {
          d: `${circle(38, 37, 12)} ${circle(78, 22, 16)} ${circle(114, 31, 9)} ${circle(139, 14, 6)}`,
          role: 'accent',
        },
        {
          d: 'M31 36 q0 -5 6 -6 M69 22 q0 -8 7 -9 M110 30 q0 -3 4 -4 M55 66 l7 -3 M98 74 l8 -3',
          role: 'soft',
        },
      ],
    },
  ],
  'blueno': [
    {
      // The door in a solid surface marks the power he explains during
      // the mansion raid, attributed to him on unmasking (243, ch. 345).
      episode: 243,
      chapter: 345,
      value: [
        ...plainInk(BLUENO_COUNTER, BLUENO_TRIM),
        { d: 'M8 111 H125 L152 93 M11 155 H41 M96 155 H121', role: 'soft' },
        {
          d: 'M42 157 V130 Q66 109 94 130 V157 Z M42 130 L17 117 V151 L42 157',
          role: 'accent',
        },
        {
          d: 'M94 131 L89 135 V152 H44 M21 122 V147 L36 151 M24 136 h5',
          role: 'soft',
        },
      ],
    },
  ],
  'franky': [
    // Box forearm.
    { episode: 517, chapter: 598, value: FRANKY_STAR_ARM },
    // The raid stripe.
    {
      episode: 978,
      chapter: 975,
      value: [
        ...FRANKY_BUZZ,
        ...FRANKY_CUFF,
        { d: 'M33 167L96 161L126 168M33 178L96 183L126 176', role: 'accent' },
        {
          d: 'M38 161l5 4M50 160l5 4M62 159l5 4M74 158l5 4M86 157l5 4M40 181l5 5M54 182l5 5M68 183l5 5M82 184l5 5',
          role: 'ambient',
        },
      ],
    },
    // Star restored.
    { episode: 1086, chapter: 1058, value: FRANKY_STAR_ARM },
    // Gerd’s studded barrel forearm.
    {
      episode: 1165,
      chapter: 1135,
      value: [
        ...FRANKY_BUZZ,
        { d: 'M38 157Q80 143 122 157L125 184Q80 201 35 184Z' },
        {
          d: 'M38 157Q80 170 122 157M37 166Q80 179 123 166M36 176Q80 189 124 176',
          role: 'accent',
        },
        {
          d: `${circle(52, 165, 2)} ${circle(79, 168, 2)} ${circle(106, 165, 2)} ${circle(52, 185, 2)} ${circle(79, 188, 2)} ${circle(106, 185, 2)}`,
        },
      ],
    },
  ],

  'rob-lucci': [
    // The bull mask after the raid.
    {
      episode: 243,
      chapter: 345,
      value: [
        ...moved(LUCCI_PORTRAIT, 'scale(0.8) translate(0 20)'),
        {
          d: 'M99 117Q92 107 94 95L112 110L132 110L152 92Q153 114 142 119L135 151Q121 163 109 151Z',
          role: 'accent',
        },
        { d: 'M111 126L117 139M134 126L128 139', role: 'soft' },
        shadow(80, 188, 47),
      ],
    },
    // The leopard transformation.
    {
      episode: 245,
      chapter: 348,
      value: [
        ...moved(LUCCI_PORTRAIT, 'scale(0.88) translate(0 12)'),
        ...LUCCI_SPOTS,
        shadow(80, 188, 47),
      ],
    },
    // The CP0 mask above the spotted paw.
    {
      episode: 746,
      chapter: 801,
      value: [
        ...moved(LUCCI_PORTRAIT, 'scale(0.83) translate(0 21)'),
        ...softened(LUCCI_SPOTS),
        {
          d: 'M105 75Q130 63 154 75L148 95L137 97L129 91L118 97L108 94ZM111 79L121 85M146 79L137 85',
          role: 'accent',
        },
        shadow(80, 188, 47),
      ],
    },
    // The dark cloud of the awakened leopard.
    {
      episode: 1100,
      chapter: 1069,
      value: [
        ...moved(LUCCI_PORTRAIT, 'scale(0.83) translate(0 21)'),
        ...softened(LUCCI_SPOTS),
        {
          d: 'M105 75Q130 63 154 75L148 95L137 97L129 91L118 97L108 94ZM111 79L121 85M146 79L137 85',
        },
        {
          d: 'M96 38Q104 19 121 28C143 42 152 14 140 9Q163 11 151 35Q138 53 118 42Q106 36 99 55Q94 64 84 54Q94 54 96 38Z',
          role: 'accent',
        },
        shadow(80, 188, 47),
      ],
    },
  ],

  'kuzan': [
    // Bandanna, sunglasses and the dark flag of his new crew.
    {
      episode: 736,
      chapter: 793,
      value: [
        ...KUZAN_CURLS,
        { d: 'M29 72Q23 19 80 19Q137 19 131 72Q80 56 29 72Z' },
        { d: 'M42 56Q79 43 118 56M45 45Q60 39 87 39', role: 'soft' },
        { d: `${circle(59, 89, 16)} ${circle(101, 89, 16)} M75 89H85` },
        {
          d: 'M51 83l13 13M58 81l10 10M93 83l13 13M100 81l10 10',
          role: 'ambient',
        },
        {
          d: 'M31 192V146Q52 143 78 157Q98 166 130 149L118 168L128 177Q107 191 76 181Q50 168 31 175M65 136L80 149L96 136',
          role: 'accent',
        },
      ],
    },
  ],

  'kaku': [
    { episode: 243, chapter: 345, value: [...KAKU_CP9, shadow(80, 188, 47)] },
    {
      episode: 286,
      chapter: 401,
      value: [
        ...moved(KAKU_CP9, 'translate(0 7) scale(0.79)'),
        {
          d: 'M103 182L109 129L125 113L123 93L131 106L142 105L149 91L148 115L155 132L148 140L133 135L130 182ZM110 142L120 136L124 147L116 155L109 152ZM125 160L131 163L128 175L118 171Z',
        },
        shadow(80, 188, 47),
      ],
    },
    {
      episode: 886,
      chapter: 907,
      value: [
        ...moved(KAKU_FORMAL, 'translate(0 7) scale(0.79)'),
        {
          d: 'M103 182L109 129L125 113L123 93L131 106L142 105L149 91L148 115L155 132L148 140L133 135L130 182ZM110 142L120 136L124 147L116 155L109 152ZM125 160L131 163L128 175L118 171Z',
        },
        shadow(80, 188, 47),
      ],
    },
    {
      episode: 1098,
      chapter: 1067,
      value: [
        ...moved(KAKU_FORMAL, 'translate(0 7) scale(0.79)'),
        {
          d: 'M103 182L109 129L125 113L123 93L131 106L142 105L149 91L148 115L155 132L148 140L133 135L130 182ZM110 142L120 136L124 147L116 155L109 152ZM125 160L131 163L128 175L118 171Z',
        },
        ...moved(softened(KAKU_MASK), 'translate(58 165) scale(0.85)'),
        shadow(80, 188, 47),
      ],
    },
    {
      episode: 1104,
      chapter: 1072,
      value: [
        ...moved(KAKU_FORMAL, 'translate(0 7) scale(0.79)'),
        {
          d: 'M103 182L109 129L125 113L123 93L131 106L142 105L149 91L148 115L155 132L148 140L133 135L130 182ZM110 142L120 136L124 147L116 155L109 152ZM125 160L131 163L128 175L118 171Z',
        },
        {
          d: 'M107 172Q81 169 91 146L99 154Q88 124 105 113L102 129Q116 111 106 92Q129 104 117 126M133 174Q158 171 149 145L141 158L141 143',
        },
        shadow(80, 188, 47),
      ],
    },
  ],
  // The same Hattori with a small top hat of his own, its band dark and
  // hatched, perched on his head; the tie stays. He wears it at the Reverie
  // (886, ch. 907). No eye.
  'hattori': [
    {
      episode: 886,
      chapter: 907,
      value: [
        ...HATTORI_SIDE,
        {
          d: 'M-7 -2.6 A12 3.2 0 0 0 -12 0 A12 3.2 0 0 0 12 0 A12 3.2 0 0 0 7 -2.6',
          transform: ON_HEAD,
        },
        {
          d: `M-7 0 V-15 M7 0 V-15 ${ellipse(0, -15, 7, 2)} M-7 -5 A7 2 0 0 0 7 -5`,
          transform: ON_HEAD,
        },
        {
          d: 'M-5 0.5 l1.5 -4.5 M-1.5 1.2 l1.5 -4.5 M2 1.2 l1.5 -4.5 M5 0.4 l1 -3.5',
          role: 'ambient',
          transform: ON_HEAD,
        },
      ],
    },
  ],
  // Funkfreed as the sword, lying on its side: a curved cutlass with a wavy
  // temper line, a round guard with his two tusks pointing along the blade,
  // an ivory bow from the guard to the pommel, a dotted grip and a cord
  // ending in a tuft like a tail. Spandam carries him so from 288 (ch. 404);
  // he is the elephant again when Franky swings him at Spandam in 306
  // (ch. 423).
  'funkfreed': [
    {
      episode: 288,
      chapter: 404,
      value: [
        { d: 'M56 114 C92 122 124 132 154 156 C118 144 88 134 53 124' },
        { d: 'M57 117.4 C92 125.6 122 135.6 148 152', role: 'soft' },
        {
          d: 'M60 122 Q65.6 120.1 69.7 124.5 Q75.5 122.8 79.4 127.2 Q85.1 125.6 88.8 130.1 Q94.6 128.5 98.4 133.1 Q104.1 131.7 107.9 136.4 Q113.8 135.1 117.3 139.9 Q123.1 138.7 126.6 143.5 Q132.5 142.5 135.7 147.3',
          role: 'soft',
        },
        {
          d: 'M54.8 106.9 A13 5 111.4 0 0 45.2 131.1 A13 5 111.4 0 0 54.8 106.9',
        },
        { d: 'M57.6 109.1 A10 3.6 111.4 0 0 50.2 127.7', role: 'soft' },
        { d: 'M19.3 102.7 L46.3 113.3 M16.7 109.3 L43.7 119.9' },
        {
          d: dots([
            [23.6, 108.4],
            [29.6, 110.8],
            [35.6, 113.2],
            [41.6, 115.6],
          ]),
          role: 'soft',
        },
        { d: circle(15, 106, 4.5) },
        {
          d: 'M52 109 C49 80 22 77 14 101.5 M47.5 111 C45.5 87 25 85 18.5 102.5',
        },
        {
          d: 'M50 128 C56 141 68 149 84 149 C70 144 61 136 56 126 M55 110 C64 103 78 103 90 110 C77 108 67 110 58 114',
          role: 'accent',
        },
        { d: 'M12 110 C4 124 8 140 24 146 M24 142 l-2 8 M28 143 l-2 8' },
        {
          d: 'M28 147 C34 140 44 140 52 144 M28 147 C36 146 46 148 54 152 M28 147 C34 152 42 156 50 158',
        },
        { d: 'M38 143.5 q6 0 10 3 M38 150 q6 2 10 5', role: 'soft' },
        shadow(86, 172, 66),
      ],
    },
    { episode: 306, chapter: 423, value: waterSevenArt.funkfreed },
  ],
  // The rope coil blasted over the edge with the rest of the group at the
  // main gate (307, ch. 425). Back at 310 (ch. 428): the coil set down on the
  // edge, its rope run out over it, the accent, and knotted into the net that
  // caught them all.
  'paulie': [
    {
      episode: 307,
      chapter: 425,
      value: overTheEdge(PAULIE_COIL, [90, 125], 30),
    },
    {
      episode: 310,
      chapter: 428,
      value: [
        ...moved(
          PAULIE_COIL.slice(0, 6),
          placed([46, 22], [70, 120], [0, 0.42]),
        ),
        ...NET_EDGE,
        { d: `M68 22 C90 20 100 26 104 34 ${NET_BAG}`, role: 'accent' },
        { d: `${NET_MESH} M80 32 V168`, role: 'soft' },
      ],
    },
  ],
  // Their katanas over the edge at the main gate (307, ch. 425), then in
  // Paulie's net (310, ch. 428).
  'kiwi-and-mozu': [
    {
      episode: 307,
      chapter: 425,
      value: overTheEdge(
        waterSevenArt['kiwi-and-mozu'].slice(0, 9),
        [80, 115],
        40,
      ),
    },
    {
      episode: 310,
      chapter: 428,
      value: inTheNet(
        waterSevenArt['kiwi-and-mozu'].slice(0, 9),
        [80, 115],
        [0.6, 0],
      ),
    },
  ],
  // His bazooka over the edge at the main gate (307, ch. 425), then in
  // Paulie's net (310, ch. 428).
  'zambai': [
    {
      episode: 307,
      chapter: 425,
      value: overTheEdge(waterSevenArt.zambai.slice(0, 7), [84, 120], 50),
    },
    {
      episode: 310,
      chapter: 428,
      value: inTheNet(waterSevenArt.zambai.slice(0, 7), [84, 120], [0.62, 0]),
    },
  ],
  // His dark glasses, off the plank, over the edge at the main gate (307,
  // ch. 425), then in Paulie's net (310, ch. 428).
  'peepley-lulu': [
    {
      episode: 307,
      chapter: 425,
      value: overTheEdge(
        waterSevenArt['peepley-lulu'].slice(2, 6),
        [74, 108],
        30,
      ),
    },
    {
      episode: 310,
      chapter: 428,
      value: inTheNet(
        waterSevenArt['peepley-lulu'].slice(2, 6),
        [74, 108],
        [0.75, 0],
      ),
    },
  ],
  // His log over the edge at the main gate (307, ch. 425), then in Paulie's
  // net (310, ch. 428).
  'tilestone': [
    {
      episode: 307,
      chapter: 425,
      value: overTheEdge(waterSevenArt.tilestone.slice(0, 5), [100, 106], 60),
    },
    {
      episode: 310,
      chapter: 428,
      value: inTheNet(
        waterSevenArt.tilestone.slice(0, 5),
        [100, 106],
        [0.62, 0],
      ),
    },
  ],
  // The two King Bulls, out of the water and yoked together, going over the
  // edge at the main gate (307, ch. 425), then in Paulie's net (310,
  // ch. 428).
  'sodom-and-gomorrah': [
    {
      episode: 307,
      chapter: 425,
      value: overTheEdge(
        waterSevenArt['sodom-and-gomorrah'].slice(0, 8),
        [80, 120],
        30,
      ),
    },
    {
      episode: 310,
      chapter: 428,
      value: inTheNet(
        waterSevenArt['sodom-and-gomorrah'].slice(0, 8),
        [80, 120],
        [0.62, 0],
      ),
    },
  ],
  // Oimo's club without the gate, going over the edge: the giants take the
  // full brunt of the cannon at the main gate (307, ch. 425). In Paulie's net
  // it hangs upside down, as Oimo hangs from the cliff by his ankles (310,
  // ch. 428).
  'oimo-and-kashi': [
    {
      episode: 307,
      chapter: 425,
      value: overTheEdge(
        waterSevenArt['oimo-and-kashi'].slice(4, 8),
        [120, 100],
        40,
      ),
    },
    {
      episode: 310,
      chapter: 428,
      value: inTheNet(
        waterSevenArt['oimo-and-kashi'].slice(4, 8),
        [120, 100],
        [0.6, 180],
      ),
    },
  ],
  // The frog off the rail, going over the edge: the Straw Hats think he was
  // with the group at the main gate (307, ch. 425). He croaks from Paulie's
  // net (310, ch. 428). No face.
  'yokozuna': [
    {
      episode: 307,
      chapter: 425,
      value: overTheEdge(waterSevenArt.yokozuna.slice(2, 8), [88, 100], 40),
    },
    {
      episode: 310,
      chapter: 428,
      value: inTheNet(waterSevenArt.yokozuna.slice(2, 8), [88, 100], [0.62, 0]),
    },
  ],
  // The same blueprint on the same rails, rolled shut now and tied round the
  // middle, the tie the accent, and the sea train's smoke going away down
  // the track: the train took him to Enies Lobby, and at 267 (ch. 379)
  // Spandam says that killing such fools is right and good.
  'tom': [
    {
      episode: 267,
      chapter: 379,
      value: [
        ...TOM_TRACK.slice(0, 4),
        { d: `${ellipse(31, 120, 6, 10)} ${ellipse(121, 106, 6, 10)}` },
        {
          d: 'M72 103.5 C68 110 68 118 74 123.5 M80 102.3 C76 108 76 117 82 122.3 M78 122.8 l-4 12 M78 122.8 l6 11',
          role: 'accent',
        },
        ...TOM_TRACK.slice(4),
        {
          d: 'M164 60 C150 52 140 62 130 56 C120 50 110 58 100 54 C92 50 84 56 76 54',
          role: 'ambient',
          dashed: true,
        },
      ],
    },
  ],
  // The same sword without its right angle, lying across a folded newspaper:
  // the columns ruled in, the photograph an empty frame, no lettering. The
  // blade takes the accent. The paper reports his death at 1116 (ch. 1082).
  't-bone': [
    {
      episode: 1116,
      chapter: 1082,
      value: [
        { d: 'M14 128 L104 96 L152 150 L62 184 Z' },
        { d: 'M58 112 L106 166', role: 'soft' },
        { d: 'M24 130 L50 121 L68 141 L42 151 Z', role: 'soft' },
        {
          d: 'M66 109 L94 99 M70 114 L98 104 M74 119 L102 109 M50 160 L66 154 M56 166 L72 160 M110 136 L132 128 M116 143 L138 135',
          role: 'ambient',
        },
        ...waterSevenArt['t-bone']
          .slice(0, 1)
          .map((stroke): Stroke => ({ ...stroke, role: 'accent' })),
        ...waterSevenArt['t-bone'].slice(1, 6),
      ],
    },
  ],
  // The same globe, the books gone from its foot into the lake, the fire that
  // takes the Tree of Knowledge rising on both sides and smoke above. The
  // tree falls with him and the scholars inside at 278 (ch. 397).
  'clover': [
    {
      episode: 278,
      chapter: 397,
      value: [
        ...CLOVER_GLOBE,
        ...OHARA_FIRE,
        {
          d: 'M130 44 C122 34 134 26 126 14 C120 6 128 0 124 -6',
          role: 'ambient',
          dashed: true,
        },
        shadow(96, 182, 60),
      ],
    },
  ],
  // The same rifle without the books, which the scholars threw into the
  // lake, lying on the floor in the fire that takes the Tree of Knowledge,
  // smoke rising:
  // she stays in the tree with the scholars, and at 278 (ch. 398) no one is
  // left on the island.
  'nico-olvia': [
    {
      episode: 278,
      chapter: 398,
      value: [
        ...moved(OHARA_FIRE, 'translate(0 12)'),
        ...moved(OLVIA_RIFLE, placed([80, 150], [78, 110], [14, 0.82])),
        { d: 'M-4 172 C40 168 120 168 164 172', role: 'ambient' },
        {
          d: 'M112 112 C108 104 114 98 110 90 M130 120 C124 110 134 102 128 90 C124 80 132 74 128 64',
          role: 'ambient',
          dashed: true,
        },
      ],
    },
  ],
  // Ice closes over Saul at Ohara. The books he saved appear only when Robin learns of them.
  'jaguar-d-saul': [
    {
      episode: 278,
      chapter: 397,
      value: [
        ...waterSevenArt['jaguar-d-saul'],
        {
          d: 'M11 149L6 66L30 15L86 6L139 18L154 81L149 162L82 184ZM6 66L49 85L32 121M149 162L114 135L140 92M30 15L56 52L50 84',
        },
      ],
    },
    {
      episode: 1097,
      chapter: 1066,
      value: [
        ...moved(
          waterSevenArt['jaguar-d-saul'].slice(0, -1),
          'translate(15 0) scale(0.8)',
        ),
        {
          d: 'M20 138H123Q116 145 123 152H20ZM39 153H142V170H39Q47 161 39 153ZM24 171H130V181H24Z',
        },
        { d: 'M28 144H105M52 161H133M52 165H108', role: 'soft' },
        shadow(80, 188, 52),
      ],
    },
  ],
  // The same fountain, basin and upper terraces, the lowest ring broken off
  // in jagged stumps: rubble heaped at the waterline, a beam leaning on the
  // wall, a scaffold up on the right and a plank adrift. Aqua Laguna wrecks
  // the back alleys in 254 (ch. 363), and two days later the city says it
  // cannot fix this on its own (313, ch. 431).
  'water-seven': [
    {
      episode: 254,
      chapter: 363,
      value: [
        ...waterSevenArt['water-seven'].slice(0, 4),
        { d: 'M32 128 V104 H50 V80 H110 V104 H128 V128' },
        {
          d: 'M14 152 V134 L18 130 L21 136 L25 127 L29 132 L32 128 M128 128 L132 135 L135 130 L139 139 L142 134 M146 141 V152',
        },
        ...waterSevenArt['water-seven'].slice(5, 6),
        {
          d: dots([
            [58, 92],
            [80, 92],
            [102, 92],
            [40, 114],
            [120, 114],
            [80, 116],
          ]),
          role: 'soft',
        },
        {
          d: 'M-2 152 L4 146 L8 149 L13 142 L18 147 L24 143 L30 152 M100 152 L105 147 L109 150 L114 144 L119 149 L124 146 L128 152',
        },
        {
          d: 'M70 152 V136 L80 128 L84 131 L86 128 L88 134 L87 140 L90 144 L89 152',
        },
        { d: 'M74 140 h5 v5 h-5 z', role: 'soft' },
        { d: 'M58 152 L34 124 M62 152 L37 122' },
        { d: 'M134 152 V106 M144 152 V110 M131 114 H148 M131 134 H148' },
        { d: 'M134 114 L144 134 M144 114 L134 134', role: 'ambient' },
        { d: 'M98 163.5 L121 160 L121.6 163.6 L98.6 167 Z' },
        ...SEA,
      ],
    },
  ],
  // The Gates of Justice standing open behind the island, the two leaves
  // swung apart under their arch, the accent, the far leaf hatched; in front
  // the island's roofs on fire and the smoke blowing off them. The Buster
  // Call razes Enies Lobby from 304 (ch. 421), through the gates opened for
  // the attack.
  'enies-lobby': [
    {
      episode: 304,
      chapter: 421,
      value: [
        {
          d: 'M30 134 V44 C30 22 40 8 54 6 V128 M130 126 V44 C130 22 120 8 106 6 V130',
          role: 'accent',
        },
        { d: 'M54 6 L60 10 V128 M106 6 L100 10 V130' },
        {
          d: 'M112 22 l-6 8 M124 30 l-18 24 M130 46 l-24 32 M130 70 l-24 32 M130 94 l-24 30',
          role: 'ambient',
        },
        { d: 'M34 60 H50 M34 100 H50', role: 'soft' },
        {
          d: 'M-4 126 H26 V134 H36 V118 H50 V128 H62 V120 H98 V130 H112 V116 H126 V126 H134 V120 H164 M-4 150 H164',
        },
        {
          d: 'M26 134 V150 M36 134 V150 M50 128 V150 M62 128 V150 M98 130 V150 M112 130 V150 M126 126 V150 M134 126 V150',
          role: 'soft',
        },
        {
          d: 'M12 134 h4 v6 h-4 z M41 126 h4 v6 h-4 z M78 128 h4 v6 h-4 z M117 124 h4 v6 h-4 z M146 128 h4 v6 h-4 z',
          role: 'soft',
        },
        {
          d: 'M2 126 q-5 -10 1 -20 q2 7 5 7 q-3 -14 5 -24 q3 10 6 11 q1 -6 4 -10 q5 14 -2 36 M64 120 q-6 -10 0 -20 q3 8 7 8 q-4 -14 5 -28 q3 12 7 14 q1 -10 7 -18 q7 14 1 24 q6 0 7 -8 q5 12 -4 28 M138 120 q-5 -10 1 -20 q2 7 5 7 q-3 -14 5 -24 q3 10 6 11 q1 -6 4 -10 q5 14 -2 36',
        },
        {
          d: 'M84 68 q-8 -10 2 -18 q10 -8 4 -18 q-4 -6 4 -12',
          role: 'ambient',
        },
        { d: 'M14 82 q-6 -10 4 -16 q8 -6 4 -16', role: 'ambient' },
        { d: 'M150 76 q-6 -10 4 -16 q8 -6 4 -16', role: 'ambient' },
        ...SEA,
      ],
    },
  ],
}
