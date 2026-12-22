import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse } from '~/lib/svg/primitives'

const DRAGON_SKULL: Stroke = {
  d: 'M-20 -10 C-12 -20 4 -20 14 -12 L30 -8 M20 18 C6 16 -6 14 -14 10',
}

/** Its open jaws. */
const DRAGON_JAWS: Stroke = { d: 'M30 -8 L28 -1 L4 2 L24 14 L20 18' }

/** Its two horns, swept back, and a line down the cheek. */
const DRAGON_HORNS: Stroke = {
  d: 'M-8 -15 L-32 -28 L-2 -18 M0 -17 L-14 -40 L6 -16',
}
const DRAGON_CHEEK: Stroke = { d: 'M-16 2 C-8 4 -2 4 4 2', role: 'soft' }

/**
 * Zeno's aura dragon of Dragon Head thrown as a straight shot: the head in
 * 3/4 at the upper right, horns in tint and jaws open, no eye, the body
 * trailing behind it in a straight line to the lower left. Zeno's own stage
 * lays it over his robe.
 */
export const DRAGON_HEAD: Stroke[] = [
  ...moved(
    [
      DRAGON_SKULL,
      { ...DRAGON_JAWS, role: 'soft' },
      { ...DRAGON_HORNS, role: 'accent' },
      DRAGON_CHEEK,
    ],
    'translate(110 62) rotate(-38) scale(1.5)',
  ),
  {
    d: 'M77 69 C64 72 58 86 46 96 C34 106 30 120 22 132 L12 156 M103 87 C90 92 82 106 68 114 C54 122 48 134 38 142 L12 156',
  },
  { d: 'M70 82 L82 98 M52 100 L60 116 M32 124 L42 136', role: 'soft' },
  { d: 'M66 64 L36 92 M122 98 L92 126 M92 134 L68 154', role: 'ambient' },
]

/** The ring a chain of Kurapika's hangs from, seen a little from above. */
const CHAIN_RING: Stroke[] = [
  { d: ellipse(80, 40, 11, 4.5), role: 'soft' },
  { d: 'M69 40 V44 C72 50 88 50 91 44 V40' },
]

/** Five links hanging from the ring, each face on and edge on in turn. */
const CHAIN_LINKS: Stroke[] = [
  {
    d: 'M79.7 45.8 A6.5 3.4 80.9 1 0 81.7 58.8 A6.5 3.4 80.9 1 0 79.7 45.8 M82.5 63.1 A6.6 3.4 79.6 1 0 84.9 75.9 A6.6 3.4 79.6 1 0 82.5 63.1 M85.7 80.3 A6.5 3.4 80.4 1 0 87.9 93.2 A6.5 3.4 80.4 1 0 85.7 80.3 M88.5 97.4 A6.5 3.4 81.7 1 0 90.4 110.4 A6.5 3.4 81.7 1 0 88.5 97.4 M91 114.7 A6.5 3.4 81.6 1 0 92.9 127.6 A6.5 3.4 81.6 1 0 91 114.7',
  },
  {
    d: 'M81 54.5 L83.3 67.4 M84.1 71.6 L86.4 84.6 M87.2 88.9 L89.2 101.8 M89.8 106.1 L91.6 119 M92.2 123.3 L94.4 136.1',
    role: 'soft',
  },
]

/**
 * The Dowsing Chain hanging from its ring, the ball-shaped weight at its end
 * in tint and its far side hatched. Kurapika's stage from episode 40 /
 * chapter 68 draws it too.
 */
export const DOWSING_CHAIN: Stroke[] = [
  ...CHAIN_RING,
  ...CHAIN_LINKS,
  { d: circle(95, 150, 12), role: 'accent' },
  { d: 'M91 140 h8', role: 'soft' },
  { d: 'M88 143 C85 146 84 150 85 153', role: 'soft' },
  { d: 'M100 156 l5 -4 M98 160 l6 -5 M102 150 l4 -3', role: 'ambient' },
]

/**
 * Bandit's Secret, the book of Chrollo's Skill Hunter, standing half open,
 * its spine to the reader in tint, the page block's top and the far cover
 * hatched. His own stages draw it beside his coat.
 */
export const BANDITS_SECRET: Stroke[] = [
  { d: 'M76 56 L30 40 V150 L76 170' },
  { d: 'M84 56 L128 42 V152 L84 170' },
  {
    d: 'M76 56 C76 50 84 50 84 56 V170 C84 176 76 176 76 170 Z',
    role: 'accent',
  },
  { d: 'M36 46 Q80 30 122 46 M76 56 L36 46 M84 56 L122 46', role: 'soft' },
  {
    d: 'M48 46 L78 52 M60 42 L80 50 M100 42 L82 50 M112 44 L84 52',
    role: 'ambient',
  },
  { d: 'M38 60 V140 M44 62 V142', role: 'soft' },
  {
    d: 'M94 66 l26 -8 M94 86 l26 -8 M94 106 l26 -8 M94 126 l26 -8 M94 146 l26 -8',
    role: 'ambient',
  },
]

const ROBE: Stroke[] = [
  {
    d: 'M-36 62L-29 5L-43 26L-54 16L-34 -21L-20 -29Q-27 -56 0 -70Q27 -57 20 -29L34 -21L54 16L43 26L29 5L36 62L7 55L0 63L-16 54Z',
  },
  { d: 'M-20 -29L0 -16L20 -29M-12 -37Q0 -61 12 -37L0 -30Z' },
  { d: 'M0 -16L-10 41M9 10L18 51' },
  { d: 'M-23 23L-28 45M-17 33L-20 47', role: 'ambient' },
]

export const LIPS: Stroke[] = [
  { d: 'M-54 0Q-16 -32 0 -17Q15 -32 54 0Q2 54 -54 0Z', role: 'accent' },
  { d: 'M-48 1Q-23 5 -10 -2Q0 3 10 -2Q27 5 48 1M-15 14L-5 17' },
]

export const PENDANT_LINKS: Stroke[] = [
  {
    d: 'M0 3C-13 3 -13 30 0 30C13 30 13 3 0 3ZM0 42C-13 42 -13 69 0 69C13 69 13 42 0 42Z',
  },
  { d: 'M0 22V50M0 61V86' },
  { d: 'M-5 11V17M-5 51V56', role: 'ambient' },
]

export const CLOSED_FIST: Stroke[] = [
  {
    d: 'M-43 44L-49 14L-42 -19Q-37 -30 -24 -25Q-12 -36 2 -29Q14 -37 26 -26Q42 -28 44 -12L46 11L31 42',
  },
  {
    d: 'M-24 -25L-26 -4Q-24 8 -8 3L-6 -23M2 -29L-1 -5Q0 5 16 2L22 -22M26 -26L22 -6Q24 8 42 -2',
  },
  { d: 'M-41 19Q-26 4 3 9Q13 16 1 24L-16 26L-5 36' },
  { d: 'M29 25L39 13M28 34L36 25', role: 'ambient' },
]

export const OPEN_BOOK: Stroke[] = [
  {
    d: 'M-66 -41Q-30 -54 0 -26Q31 -54 66 -41V39Q24 31 0 55Q-25 31 -66 39ZM0 -26V55',
  },
  { d: 'M-66 -32L-72 -29V49Q-39 41 0 62Q39 41 72 49V-29L66 -32' },
  {
    d: 'M-53 -23L-17 -12M-53 -10L-27 -3M-53 5L-15 16M-53 18L-21 25M18 -11L53 -22M27 -1L53 -8M17 16L53 6M22 26L53 19',
    role: 'ambient',
  },
]

const FISH: Stroke[] = [
  {
    d: 'M-63 1Q-41 -33 -7 -19L4 0L-9 24Q-43 28 -63 1ZM-57 7L-24 6L-51 16M-44 6L-40 11L-35 6',
  },
  { d: 'M3 0Q29 -10 46 0L66 -21L62 3L71 22L45 5L4 4', role: 'accent' },
  { d: 'M11 -16L16 18M23 -19L28 16M36 -13L39 12' },
]

export const AURA_DRAGON: Stroke[] = [
  {
    d: 'M-58 -6L-22 -14L-42 -36L-6 -21L9 -28L24 -14L59 -10L66 4L43 14L16 9L44 29L9 25L-17 11L-41 21L-32 6Z',
  },
  {
    d: 'M-17 -19L-53 -49L-28 -44L-37 -62L5 -25M6 -30L0 -55L22 -20',
    role: 'accent',
  },
  { d: 'M22 0L28 10L34 1L41 10L48 3M5 -12L19 -5L-5 1' },
  { d: 'M-24 -3L-11 -7M-19 4L-9 0', role: 'ambient' },
]

export const CONTROL_PHONE: Stroke[] = [
  {
    d: 'M-37 -61Q-37 -69 -26 -69H26Q37 -69 37 -61V60Q37 70 27 70H-26Q-37 70 -37 60Z',
  },
  {
    d: 'M-26 -50H26V3H-26ZM-10 -59H10M-22 37H-14M-4 37H4M14 37H22M-22 51H-14M-4 51H4M14 51H22',
  },
  { d: circle(0, 19, 8) },
]

const VASE: Stroke[] = [
  {
    d: 'M-18 -61Q0 -53 18 -61L11 -36C9 -19 44 -18 37 19L22 57Q0 65 -22 57L-37 19C-44 -18 -9 -19 -11 -36Z',
  },
  { d: 'M-18 -61Q0 -70 18 -61M-13 -36Q0 -30 13 -36M-24 51Q0 58 24 51' },
  { d: 'M-36 1Q0 22 36 1M-33 23Q0 44 33 23M-12 15L0 28L12 15', role: 'accent' },
  { d: 'M19 -12L27 -2M24 33L18 45', role: 'ambient' },
]

export const YORKNEW_ABILITY_DRAWINGS = {
  'eleven-black-children': [
    ...moved(ROBE.slice(0, 2), 'translate(33 59) rotate(-17) scale(.5)'),
    ...moved(ROBE.slice(0, 2), 'translate(127 56) rotate(12) scale(.5)'),
    ...moved(ROBE, 'translate(82 126) scale(.93)'),
    {
      d: 'M42 145L18 120L25 113L50 132ZM115 137L139 109L148 118L122 146Z',
      role: 'accent',
    },
    { d: 'M7 162L29 147M14 181L48 150M133 143L154 170', role: 'ambient' },
  ],
  'instant-lover': [
    ...moved(LIPS, 'translate(84 62) rotate(-19) scale(1.2)'),
    {
      d: 'M16 158L52 104L81 125L44 180ZM49 109L56 94L91 117L80 132M65 99L81 75L112 73L88 115',
    },
    { d: 'M25 154L51 117M55 160L68 139' },
    {
      d: 'M19 48L7 32M32 43L28 21M104 136Q140 113 140 74M121 140L147 114',
      role: 'ambient',
    },
  ],
  'great-hiker': [
    { d: 'M22 93L13 48L44 39L52 83M20 61L46 52M21 92L68 78L98 94L49 113Z' },
    { d: 'M24 96L20 154M49 113L47 174M96 95L103 136M69 108L70 143' },
    {
      d: 'M45 95Q25 76 63 48L58 65Q84 47 76 17Q113 37 95 63L118 44Q121 81 83 92Q93 78 80 70L66 91',
      role: 'accent',
    },
    { d: 'M72 172L90 147L138 79L151 87L101 156ZM90 147L101 156M130 91L143 99' },
    { d: 'M12 173L35 167M102 178L145 159M128 46L139 29', role: 'ambient' },
  ],
  'dowsing-chain': [
    ...moved(PENDANT_LINKS, 'translate(48 22) rotate(-28) scale(1.16)'),
    { d: circle(114, 137, 32), role: 'accent' },
    { d: 'M90 137Q90 121 106 115M99 103L108 99' },
    {
      d: 'M122 154L135 141M114 159L136 150M14 104Q24 153 75 168M24 97Q36 133 69 147M47 176L84 184',
      role: 'ambient',
    },
  ],
  'lovely-ghostwriter': [
    {
      d: 'M12 92L70 73L148 132L72 179ZM14 100L72 187L148 141M32 106L57 98M64 147L84 135L80 147L114 128',
    },
    {
      d: 'M67 124L72 90L123 20Q143 11 144 32L94 106ZM72 90L94 106M81 79L102 94M68 123L83 101',
      role: 'accent',
    },
    { d: 'M95 77L125 36L132 42L111 72' },
    {
      d: 'M58 123C4 71 30 21 68 27Q94 29 82 51Q64 68 62 45M47 90Q22 57 49 41M110 109L143 98',
      role: 'ambient',
    },
  ],
  'double-machine-gun': [
    {
      d: 'M43 177L39 142L16 110Q13 98 24 103L42 117L26 63Q27 52 38 59L57 101L51 41Q57 30 65 40L74 96L82 39Q89 29 96 42L92 101L114 58Q125 52 126 65L111 125L103 147L105 174',
    },
    { d: 'M48 124Q66 120 77 146M57 110Q76 101 98 113' },
    {
      d: 'M10 44L24 48L16 28L37 46M41 24L52 29L49 10L64 25M83 25L97 9L95 27L108 21M118 43L143 26L134 49L151 47',
      role: 'accent',
    },
    {
      d: 'M11 70L19 85M138 65L121 110M144 86L127 127M59 165L68 157',
      role: 'ambient',
    },
  ],
  'blinky': [
    {
      d: 'M38 81 C15 53 53 25 95 35 C123 42 131 66 124 88 L112 125 Q107 142 86 144 L78 142',
    },
    { d: 'M44 56 Q69 31 102 49 M115 94 L104 122 Q100 133 90 133' },
    {
      d: 'M115 45 C155 12 168 67 135 95 L118 108 M123 58 C149 39 149 65 134 76 L126 84',
    },
    { d: 'M36 80 Q50 72 64 77 C106 91 89 152 52 158 C19 164 -7 99 36 80Z' },
    {
      d: 'M22 107 L31 119 L34 100 L45 110 L51 91 L59 102 L69 87 M39 150 L38 138 L51 144 L52 127 L67 133 L64 116 L81 115',
      role: 'accent',
    },
    {
      d: 'M59 66 a14 14 0 1 1 28 0 a14 14 0 1 1 -28 0 M65 67 a4 4 0 1 1 8 0 a4 4 0 1 1 -8 0',
    },
    { d: 'M34 77 C22 60 44 48 51 66 L52 74 M36 70 L36 71' },
    {
      d: 'M7 155 L32 125 M22 171 L42 151 M7 136 L16 126 M96 89 l7 -5 M96 97 l8 -5 M96 105 l7 -5',
      role: 'ambient',
    },
    { d: 'M12 173 l10 -2 -5 10 -8 -2Z M29 165 l3 -2' },
  ],
  'big-bang-impact': [
    ...moved(CLOSED_FIST, 'translate(88 72) rotate(-156) scale(1.16)'),
    {
      d: 'M10 119L51 121L26 98L71 120L101 105L96 124L154 113L115 136L130 153L86 144L54 161L60 140Z',
      role: 'accent',
    },
    {
      d: 'M10 144L40 150L27 170L54 168L69 186M136 132L150 148L142 174L112 161',
    },
    { d: 'M10 28L43 87M22 18L41 58M147 57L131 96', role: 'ambient' },
  ],
  'chain-jail': [
    {
      d: 'M46 36L29 60L32 154L68 175L116 151L125 65L100 36M48 31L74 59L99 31M75 60L74 81',
    },
    ...moved(PENDANT_LINKS, 'translate(12 80) rotate(-78) scale(1.6)'),
    ...moved(PENDANT_LINKS, 'translate(149 99) rotate(67) scale(1.54)'),
    {
      d: 'M20 128Q0 142 12 165Q38 190 51 149L30 163L21 151L31 141Z',
      role: 'accent',
    },
    { d: 'M8 62L17 71M140 123L153 142M140 57L154 41', role: 'ambient' },
  ],
  'fun-fun-cloth': [
    {
      d: 'M9 51Q48 62 69 16Q98 48 148 34Q129 69 145 99Q81 85 48 114Q37 80 9 51Z',
      role: 'accent',
    },
    { d: 'M24 59Q60 69 70 36M71 38Q96 57 132 48M61 79L88 62L112 78' },
    {
      d: 'M88 144L103 126L102 111L116 121L136 110L128 132Q163 168 120 176Q75 183 88 144ZM104 130L128 134M116 139L103 151',
    },
    { d: 'M24 120Q43 160 75 159M18 135L48 170M59 118L79 143', role: 'ambient' },
  ],
  'emperor-time': [
    {
      d: 'M9 97Q65 26 150 84Q85 159 9 97ZM17 76Q66 35 128 62M39 126Q82 145 119 117',
    },
    { d: 'M48 69A35 35 0 1 0 109 67M57 65A27 27 0 1 0 100 65', role: 'accent' },
    { d: circle(79, 87, 11) },
    { d: circle(68, 76, 6) },
    {
      d: 'M17 53L8 36M45 37L41 18M78 32V9M118 38L132 14M138 51L154 41M28 140L13 159M60 151L54 179M110 141L126 168M134 125L152 139',
      role: 'ambient',
    },
  ],
  'holy-chain': [
    ...moved(PENDANT_LINKS, 'translate(128 12) rotate(28)'),
    {
      d: 'M77 76L97 86L85 108L111 122L99 143L74 129L52 170L32 159L54 118L30 105L41 85L66 98Z',
      role: 'accent',
    },
    { d: 'M97 86L100 94L92 105M111 122L114 130L101 150L77 137L55 176L34 166' },
    {
      d: 'M14 70L33 79M25 35L58 72M61 23L69 57M111 161L132 178M123 149L146 154',
      role: 'ambient',
    },
  ],
  'judgment-chain': [
    {
      d: 'M78 174C61 146 5 125 15 83Q28 43 73 79Q98 52 121 74C160 107 97 155 78 174Z',
    },
    ...moved(PENDANT_LINKS, 'translate(136 16) rotate(38)'),
    {
      d: 'M82 84L105 100L78 111L46 144L60 104ZM60 104L78 111M82 84L73 106',
      role: 'accent',
    },
    { d: 'M90 73Q83 51 68 45L47 52L57 66M66 45L70 25L85 32L81 52' },
    { d: 'M111 122L121 107M100 141L121 119M19 134L40 156', role: 'ambient' },
  ],
  'skill-hunter': [
    ...moved(OPEN_BOOK, 'translate(80 126) scale(.95)'),
    ...moved(FISH, 'translate(72 53) rotate(-18) scale(.89)'),
    { d: 'M13 36Q49 12 92 19M112 70L145 57', role: 'ambient' },
  ],
  'indoor-fish': [
    ...moved(FISH, 'translate(80 122) rotate(22) scale(1.04)'),
    ...moved(softened(FISH), 'translate(90 56) rotate(-15) scale(-.75 .75)'),
    { d: 'M6 130Q39 180 104 172M12 63L37 52M115 84L154 76', role: 'ambient' },
  ],
  'dragon-head': [
    ...moved(AURA_DRAGON, 'translate(78 82) rotate(-12)'),
    {
      d: 'M48 109Q4 129 25 176Q29 137 79 120L94 105M44 125L57 131M34 135L41 140',
    },
    { d: 'M65 141L51 164L104 131L88 154L137 123', role: 'ambient' },
  ],
  'dragon-lance': [
    ...moved(AURA_DRAGON, 'translate(101 53) rotate(-12) scale(.74)'),
    {
      d: 'M64 54C-22 60 0 170 142 163C47 142 31 96 87 76M53 62L64 80M35 79L48 94M30 106L49 109M44 132L57 124M69 146L75 138',
    },
    {
      d: 'M58 39Q9 45 4 83M8 130Q29 173 121 182M81 94L134 79',
      role: 'ambient',
    },
  ],
  'black-voice': [
    ...moved(CONTROL_PHONE, 'translate(78 108) rotate(16)'),
    {
      d: 'M114 52L135 22L141 27L121 60M57 78Q70 58 79 76Q97 66 98 85L72 97Z',
      role: 'accent',
    },
    {
      d: 'M105 16Q79 10 69 37M96 25L82 36M127 86Q149 95 143 119M131 73Q166 89 152 134',
      role: 'ambient',
    },
  ],
  'gallery-fake': [
    ...moved(VASE, 'translate(43 119) rotate(-8) scale(.94)'),
    ...moved(softened(VASE), 'translate(116 79) rotate(8) scale(.9)'),
    {
      d: 'M13 39L35 52M46 15L50 40M100 157L96 182M123 151L144 171',
      role: 'ambient',
    },
  ],
  'memory-bomb': [
    {
      d: 'M10 106L47 80L64 83L102 54L120 79L76 112L60 134L50 129L21 150ZM49 83L75 112M62 88L91 66M18 107L35 131',
    },
    { d: 'M52 130Q94 153 100 95M80 113L77 124' },
    {
      d: 'M110 39L130 23Q155 10 151 37L129 61ZM119 33L137 53M107 38L129 65',
      role: 'accent',
    },
    {
      d: 'M71 25L97 38M95 9L105 27M128 76L151 89M100 143L142 109M81 174L113 146',
      role: 'ambient',
    },
  ],
} satisfies Drawings
export const yorknewAbilitiesRedrawn: Redrawings = {
  // The empty robes and swords only appear after the ambush.
  'eleven-black-children': [
    {
      episode: 40,
      chapter: 68,
      value: [
        ...moved(ROBE, 'translate(103 88) rotate(12) scale(.89 .33)'),
        ...moved(ROBE, 'translate(51 136) rotate(-18) scale(.85 .38)'),
        { d: 'M31 172L88 128L147 112L98 143Z' },
        { d: 'M77 117L107 154M18 167L48 184', role: 'accent' },
        { d: 'M18 167L6 179L26 188L38 180' },
        { d: 'M13 109L45 102M42 55L70 68M96 167L150 153', role: 'ambient' },
      ],
    },
  ],
}
