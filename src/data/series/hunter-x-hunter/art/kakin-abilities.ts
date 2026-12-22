import { type Drawings, moved, softened, type Stroke } from '~/data/art/stroke'
import { circle, ellipse } from '~/lib/svg/primitives'

import { HAND_IN_PROFILE } from './chimera-ant-abilities'
import { DROPLET, OPEN_PALM } from './greed-island-abilities'
import {
  CLOSED_FIST,
  CONTROL_PHONE,
  LIPS,
  OPEN_BOOK,
  PENDANT_LINKS,
} from './yorknew-abilities'

export const MIZAISTOM_CARD: Stroke[] = [
  { d: 'M86 52 L136 44 L148 120 L98 128 Z' },
  { d: 'M98 128 L100 132 L150 124 L148 120', role: 'soft' },
  { d: 'M94 62 L132 56 L142 114 L104 120 Z', role: 'soft' },
]

/**
 * Saiyu's long staff lying at a slant, the near end seen as an ellipse and
 * its underside hatched.
 */
export const SAIYU_STAFF: Stroke[] = [
  {
    d: 'M31.6 172.7 L137.6 32.7 A4.5 2 37.1 0 0 130.4 27.3 L24.4 167.3 A4.5 2 37.1 0 0 31.6 172.7 Z',
  },
  { d: 'M24.4 167.3 A4.5 2 37.1 0 1 31.6 172.7', role: 'soft' },
  {
    d: 'M50 152 l6 4 M68 128 l6 4 M86 104 l6 4 M104 80 l6 4 M122 56 l6 4',
    role: 'ambient',
  },
]

/**
 * Hanzo's Kakin look in three-quarter view, from the collar down: the black
 * suit's shoulders and notched lapels, the shirt collar, and the tie in the
 * record's tint, the far side of the suit hatched. No bandana: the wiki
 * gives the bodyguard's look as the suit and tie alone.
 */
export const HANZO_SUIT: Stroke[] = [
  {
    d: 'M58 30 C38 36 20 46 14 62 L6 192 M86 30 C104 34 124 42 132 58 L140 192',
  },
  { d: 'M60 36 L42 100 L56 106 L72 168 L90 104 L102 98 L84 36' },
  { d: 'M58 30 L64 56 L72 46 L80 56 L86 30', role: 'soft' },
  {
    d: 'M66 50 L78 50 L76 62 L68 62 Z M68 62 L63 126 L72 138 L81 125 L76 62',
    role: 'accent',
  },
  { d: 'M42 100 L48 84 M102 98 L98 84', role: 'soft' },
  {
    d: 'M116 70 l10 -6 M118 90 l12 -7 M120 110 l12 -7 M122 130 l12 -7 M124 150 l12 -7 M96 118 l6 -6 M92 138 l6 -6',
    role: 'ambient',
  },
  { d: 'M22 70 L18 192', role: 'soft' },
]

const MARKED_HAND: Stroke[] = [
  {
    d: 'M-24 64L-29 31L-33 -31Q-30 -44 -21 -34L-17 -8L-19 -55Q-16 -66 -8 -57L-4 -14L-2 -67Q3 -77 10 -65L9 -13L17 -50Q26 -59 29 -46L24 6L40 -11Q56 -18 49 -1L28 35L21 64',
  },
  { d: 'M-23 50L22 48M-24 55L22 54' },
  { d: 'M-23 29L-16 37M-23 36L-19 41', role: 'ambient' },
]

const SUIT: Stroke[] = [
  {
    d: 'M-46 60L-43 -17L-18 -32L-5 -16L11 -35L43 -20L47 58M-20 -32L-31 6L-19 12L-7 54L13 14L27 9L14 -31',
  },
  { d: 'M-12 -11L2 -11L-3 1L0 29L-7 38L-14 28L-9 0ZM-9 0H-3', role: 'accent' },
  { d: 'M-22 -35Q-38 -83 -4 -84Q30 -81 14 -37' },
]

const JAR: Stroke[] = [
  {
    d: 'M-31 -53Q0 -63 31 -53L31 -36L38 -26V48Q0 66 -38 48V-26L-31 -36ZM-31 -48Q0 -40 31 -48M-31 -36Q0 -28 31 -36',
  },
  { d: circle(0, 7, 23), role: 'accent' },
  { d: circle(0, 7, 10) },
  { d: 'M-29 11V39M-22 36L-22 45', role: 'ambient' },
]

const HAMMER: Stroke[] = [
  {
    d: 'M-62 -40L30 -67L46 -53L56 -14L-33 14L-50 0ZM-62 -40L-40 -28L46 -53M-40 -28L-33 14',
    role: 'accent',
  },
  {
    d: 'M-12 8L0 43L20 37L10 1M-15 44L32 29L45 61L-3 77ZM-5 72L4 105M43 59L57 91',
  },
  { d: 'M21 -22L33 -37M30 -17L43 -34', role: 'ambient' },
]

const GUARD: Stroke[] = [
  { d: circle(0, -46, 17) },
  { d: 'M-22 -20L22 -24L26 24L-20 27ZM-19 -9L22 -13', role: 'accent' },
  {
    d: 'M-13 28L-16 60L-32 65M13 26L22 54L31 58M19 -18L50 -38L54 -53M24 -5L52 -10L63 -23',
  },
  { d: 'M-12 12L-3 2M0 13L11 1', role: 'ambient' },
]

export const KAKIN_ABILITY_DRAWINGS = {
  'cross-game': [
    { d: 'M18 45L99 19L128 114L47 142Z', role: 'accent' },
    { d: 'M30 51L93 31L116 108L53 129ZM48 143L54 146L132 117L102 22' },
    {
      d: 'M59 180L62 145L88 122Q101 119 95 132L81 149L101 142L130 117Q146 116 139 133L108 161L93 183',
    },
    {
      d: 'M10 19L22 30M44 9L49 23M123 39L141 21M130 57L153 51M19 150L36 139',
      role: 'ambient',
    },
  ],
  'priest-staff': [
    {
      d: 'M10 153L125 20Q136 10 146 35L33 174Q16 176 10 153ZM10 153Q30 146 33 174M125 20Q142 17 146 35',
    },
    {
      d: 'M27 133Q44 130 51 152L61 141Q57 122 38 120ZM102 47Q122 43 124 62L134 49Q127 32 112 34Z',
      role: 'accent',
    },
    { d: 'M58 107L98 59M64 115L85 89' },
    {
      d: 'M14 121Q37 43 109 14M55 175Q128 145 146 69M98 161L129 129',
      role: 'ambient',
    },
  ],
  'the-sun-and-moon': [
    ...moved(MARKED_HAND, 'translate(43 94) rotate(-8) scale(-.84 1.03)'),
    ...moved(MARKED_HAND, 'translate(117 94) rotate(8) scale(.84 1.03)'),
    {
      d: 'M50 90A19 19 0 1 0 59 120Q32 116 50 90ZM43 104H58M113 85L118 96L133 91L127 103L140 111L126 114L129 128L115 121L104 131L105 117L91 112L102 103L97 91L109 96ZM108 108H120M114 102V114',
      role: 'accent',
    },
    { d: 'M72 30L80 57L89 24M72 164L81 142L91 171', role: 'ambient' },
  ],
  'double-face': [
    {
      d: 'M16 49L111 21L142 145L48 178ZM16 49L27 35L116 12L147 137L142 145M32 46L61 172M22 40L113 17',
    },
    { d: 'M71 33L89 27L113 121L100 112L92 128Z', role: 'accent' },
    { d: 'M43 69L58 65M62 145L125 126M64 153L129 134' },
    { d: 'M116 36L139 23M126 54L152 47M10 96L19 132', role: 'ambient' },
  ],
  'order-stamp': [
    { d: 'M62 83Q70 63 58 47C45 17 95 1 106 29Q113 47 94 58L93 83' },
    { d: 'M48 91Q78 69 113 84L127 105L36 121Z' },
    {
      d: 'M19 120L129 99L138 132L26 154ZM26 154L51 169L147 145L138 132M128 105L132 130L32 147',
      role: 'accent',
    },
    {
      d: 'M74 32L86 24M103 89L112 99M7 79L26 98M131 79L144 59M76 182L141 164',
      role: 'ambient',
    },
  ],
  'convert-hands': [
    ...moved(MARKED_HAND, 'translate(42 97) scale(.78 1.12)'),
    ...moved(MARKED_HAND, 'translate(118 97) scale(-.78 1.12)'),
    {
      d: 'M23 114A19 19 0 1 0 61 114A19 19 0 1 0 23 114M99 114A19 19 0 1 0 137 114A19 19 0 1 0 99 114',
      role: 'accent',
    },
    {
      d: 'M42 126V103M32 113L42 103L52 113M118 103V126M108 116L118 126L128 116',
    },
    {
      d: 'M103 111L113 101M106 116L113 109M124 109L131 102M124 115L134 105',
      role: 'ambient',
    },
  ],
  'steal-chain': [
    ...moved(PENDANT_LINKS, 'translate(142 15) rotate(49) scale(.64)'),
    {
      d: 'M81 42L119 72M95 53L80 71M105 62L91 79M64 60L103 90M70 66L30 118L57 139L97 86M40 126L31 138L38 144L48 132M34 142L8 181',
    },
    { d: 'M54 88L80 109L57 139L30 118Z', role: 'accent' },
    { d: 'M70 78L79 85M63 84L69 89M52 99L61 106M43 108L50 114' },
    { d: 'M10 124L42 77M68 149L109 102', role: 'ambient' },
  ],
  'stealth-dolphin': [
    {
      d: 'M11 96Q13 87 30 81Q49 47 84 54Q91 32 112 28L105 61Q143 79 131 137L150 160L123 151L102 170L109 143Q121 104 82 100L53 132L58 98Q9 112 11 96Z',
      role: 'accent',
    },
    { d: 'M25 102Q50 81 72 87M93 89Q131 99 124 135M60 64L75 61' },
    { d: 'M56 126L45 141L51 146L63 131M48 144L33 165' },
    { d: 'M9 69Q33 40 77 40M20 48L42 33M140 80L151 115', role: 'ambient' },
  ],
  'secret-window': [
    { d: 'M100 160L89 39L137 19L149 153M103 48L127 38L137 136' },
    { d: circle(114, 95, 5) },
    {
      d: 'M23 61L46 77L74 57L71 88Q88 139 48 148Q9 142 23 92ZM23 92Q46 125 71 88',
      role: 'accent',
    },
    {
      d: 'M22 106L42 135M70 107L55 135M8 167Q46 129 101 176M36 144L33 156M54 144L57 157',
    },
    { d: 'M78 74Q92 82 81 98M83 64Q102 78 88 104', role: 'ambient' },
  ],
  'little-eye': [
    { d: circle(81, 96, 63), role: 'accent' },
    { d: ellipse(80, 107, 17, 29) },
    { d: circle(80, 70, 10) },
    {
      d: 'M74 62L57 46M87 62L102 46M65 91L42 75L39 59M63 104L39 104L27 91M65 120L45 131L48 145M95 91L118 75L122 59M97 104L121 104L136 91M95 120L114 131L111 145M80 79V135',
    },
    { d: 'M11 61Q27 25 64 18M144 137Q129 168 86 177', role: 'ambient' },
  ],
  'the-touch': [
    ...moved(OPEN_PALM, 'translate(84 64) rotate(-120) scale(.8)'),
    {
      d: 'M9 143L91 111L149 135L66 176ZM9 143L10 157L66 189L149 148V135M66 176V189',
    },
    {
      d: 'M68 125L122 146M85 123L95 118L130 132L118 139ZM19 147L68 157L86 143',
    },
    { d: 'M19 67L25 99M137 74L132 107M47 106L54 85', role: 'ambient' },
  ],
  'hanzo-skill-4': [
    ...moved(SUIT, 'translate(49 117) scale(.86)'),
    ...moved(softened(SUIT), 'translate(120 86) scale(.65)'),
    {
      d: 'M89 25V75M89 124V180M77 52L106 45M80 67L99 61M82 139L138 126M90 154L114 147',
      role: 'ambient',
    },
  ],
  'benjamin-baton': [
    ...moved(MARKED_HAND, 'translate(75 98) scale(-1.38 1.23)'),
    {
      d: 'M43 94L47 104L58 104L49 111L52 122L43 115L34 122L37 111L28 104L39 104ZM72 85L76 96L88 96L78 103L82 114L72 107L62 114L66 103L56 96L68 96ZM101 94L106 104L116 104L108 111L110 122L101 115L91 122L95 111L86 104L97 104Z',
      role: 'accent',
    },
    { d: 'M20 86L27 95M45 77V87M56 84L60 90M13 105L22 107', role: 'ambient' },
  ],
  'cats-name': [
    {
      d: 'M12 56L9 22L37 44L64 25L59 57Q93 41 112 66Q127 84 110 107L128 130L99 133L87 111L55 105L44 139L18 137L32 85L15 77Z',
    },
    {
      d: 'M109 73C157 62 105 13 147 16Q132 25 146 51Q162 90 116 92M136 30L145 32',
    },
    ...moved(DROPLET, 'translate(70 151) scale(1.13)'),
    {
      d: 'M81 65L101 75M91 81L104 87M25 147L10 161M113 147L134 161',
      role: 'ambient',
    },
  ],
  'air-blow': [
    ...moved(OPEN_PALM, 'translate(77 96) rotate(-14) scale(-1.15 1.12)'),
    { d: 'M59 107Q76 86 92 105Q105 126 80 136Q59 138 61 119Q66 104 80 115' },
    {
      d: 'M37 110Q33 143 65 153M111 138Q126 112 104 89M8 106L25 112M109 58L146 36M131 90L155 84',
      role: 'ambient',
    },
  ],
  'magical-worm': [
    {
      d: 'M27 162L19 96C11 9 136 -15 135 77L143 150ZM43 146L37 91C33 31 116 18 118 79L124 137Z',
      role: 'accent',
    },
    { d: 'M44 145Q66 119 124 137M74 127L69 96Q61 52 114 60' },
    { d: circle(51, 105, 7) },
    { d: 'M82 128L91 107L121 101M91 107L89 74L114 67' },
    { d: 'M8 175L152 160M6 82L12 48M145 58L153 123', role: 'ambient' },
  ],
  'contagion': [
    ...moved(LIPS, 'translate(79 49) rotate(8)'),
    { d: circle(78, 123, 20) },
    { d: circle(29, 102, 13) },
    { d: circle(131, 102, 13) },
    {
      d: 'M39 180Q44 146 78 145Q113 146 117 180M6 149Q10 116 29 116Q49 116 51 141M109 141Q114 116 131 116Q150 116 154 149',
    },
    {
      d: 'M20 62L11 83M54 81L42 94M79 83V96M104 79L117 95M136 65L145 83',
      role: 'ambient',
    },
  ],
  'predator': [
    ...moved(HAND_IN_PROFILE, 'translate(35 108) rotate(-5) scale(.88)'),
    ...moved(
      softened(HAND_IN_PROFILE),
      'translate(125 108) rotate(5) scale(-.88 .88)',
    ),
    { d: 'M79 138Q34 89 84 39Q68 77 94 88Q111 106 79 138Z' },
    {
      d: 'M78 116L82 95M37 35L26 14M65 48L60 19M112 40L129 14',
      role: 'ambient',
    },
  ],
  'stand-by-me': [
    { d: circle(81, 96, 30), role: 'accent' },
    {
      d: 'M53 88C-32 31 26 1 65 71M51 101C-11 110 5 165 61 120M108 83C168 3 176 65 111 94M108 108C180 115 148 169 99 120',
    },
    { d: 'M73 126L81 184L90 126M64 90Q68 79 80 78M87 111L97 100' },
    {
      d: 'M6 83L26 94M41 16L59 35M110 33L133 12M128 95L153 86',
      role: 'ambient',
    },
  ],
  'culdcept': [
    { d: 'M44 53L114 44L126 143L56 154Z', role: 'accent' },
    {
      d: 'M6 65L24 60L26 36L89 25Q101 28 91 37L41 44L44 93Q39 106 30 94L22 80L9 86M154 129L141 137L138 158L77 171Q61 166 75 159L128 150L125 107Q132 90 139 104L145 116L153 111',
    },
    { d: 'M54 61L105 55L116 134L65 142Z' },
    {
      d: 'M61 112L104 64M64 132L109 85M83 139L112 108M61 89L108 123M57 69L112 106',
      role: 'ambient',
    },
  ],
  'grimmel-the-dissonance': [
    {
      d: 'M60 13Q144 51 100 92Q135 142 58 184L88 130L79 90L91 53Z',
      role: 'accent',
    },
    { d: 'M60 13L16 100L58 184M9 100L148 89L119 72L127 91L119 111L148 89' },
    { d: 'M86 78L102 76M82 89L100 87M86 101L103 99' },
    {
      d: 'M7 65L36 20M10 134L33 172M124 120L147 114M124 58L149 69',
      role: 'ambient',
    },
  ],
  'without-you': [
    {
      d: 'M17 89C-1 0 145 -20 144 77L131 81C120 2 25 21 29 91Z',
      role: 'accent',
    },
    { d: 'M17 83L36 79L45 115L25 120ZM124 72L145 77L136 112L115 107Z' },
    { d: 'M12 169L126 159L148 173L27 185ZM45 155V172M80 139V169M114 152V166' },
    {
      d: 'M30 128Q45 141 60 126Q59 152 45 155Q29 153 30 128ZM63 98Q78 110 97 96Q96 140 80 139Q62 139 63 98ZM101 124Q114 136 128 122Q127 150 114 152Q99 149 101 124',
    },
    { d: 'M23 50L9 42M132 45L151 32', role: 'ambient' },
  ],
  'laplace-devil': [
    ...moved(JAR, 'translate(49 123) rotate(-9)'),
    ...moved(softened(JAR), 'translate(117 66) rotate(9) scale(.78)'),
    {
      d: 'M15 48L71 27M31 53L63 40M90 154L151 121M105 162L133 147',
      role: 'ambient',
    },
  ],
  'erigeron': [
    {
      d: 'M24 82L43 172Q83 190 120 172L137 82M25 81Q77 100 137 82Q84 58 25 81ZM41 159Q81 175 122 159',
    },
    {
      d: 'M83 146Q67 96 87 57Q47 64 39 22Q82 22 87 57Q93 14 130 15Q128 52 87 57ZM69 145Q89 135 99 149Q86 162 69 145Z',
      role: 'accent',
    },
    {
      d: 'M16 116Q6 84 33 87Q42 105 55 96Q86 81 104 95Q151 73 145 126M57 41L80 55M94 51L114 32',
    },
    { d: 'M19 131L22 145M137 139L132 151M49 117L55 145', role: 'ambient' },
  ],
  'bloody-mary': [
    {
      d: 'M32 26L94 18L112 99L97 117L90 128L76 130L69 118L44 112L26 42ZM48 36L84 30',
    },
    {
      d: 'M37 62Q58 75 93 47L102 96L86 110L53 104ZM51 82L81 77',
      role: 'accent',
    },
    { d: 'M119 26L144 36L152 92L123 102L115 70M83 131C121 145 37 146 47 172' },
    ...moved(softened(DROPLET), 'translate(113 152) scale(.82)'),
    ...moved(softened(DROPLET), 'translate(68 171) scale(.45)'),
  ],
  'body-and-soul': [
    ...moved(CLOSED_FIST, 'translate(61 122) rotate(39) scale(.92)'),
    {
      d: 'M66 90Q15 53 62 29C126 -2 179 56 135 91Q123 102 121 124L98 97L83 98',
      role: 'accent',
    },
    { d: 'M65 57Q82 38 102 54Q121 72 135 54M82 70Q96 65 108 77' },
    {
      d: 'M11 82L32 90M29 56L42 71M106 139L144 130M97 152L134 161',
      role: 'ambient',
    },
  ],
  'biohazard': [
    {
      d: 'M13 152L39 96L28 80L38 63L95 69L99 103L70 106L55 165ZM33 89L73 93M40 112L26 145L48 150M68 112Q93 131 95 103',
    },
    {
      d: 'M88 69C54 10 146 1 147 60C147 100 91 103 122 134L144 139L126 162L105 156C61 100 136 80 123 53Q105 36 109 71Z',
      role: 'accent',
    },
    { d: 'M100 121L115 125M108 96L124 104M127 76L138 81M121 149L129 145' },
    { d: 'M57 28L44 16M150 109L134 122', role: 'ambient' },
  ],
  'fistful-of-weapons': [
    ...moved(HAMMER, 'translate(77 85) rotate(-12)'),
    { d: 'M15 109L9 130L33 115M33 115L41 122' },
    { d: 'M8 36L33 20M5 48L24 35M74 9L114 7M132 62L148 106', role: 'ambient' },
  ],
  'la-vie-en-rose': [
    ...moved(softened(SUIT), 'translate(73 66) scale(.74)'),
    ...moved(HAMMER, 'translate(105 124) rotate(17) scale(.61)'),
    { d: 'M12 173L24 99L48 77M28 178L40 120L66 104M108 61L126 74L138 89' },
    { d: 'M9 84L18 66M143 124L154 106', role: 'ambient' },
  ],
  'sweet-home': [
    { d: ellipse(55, 64, 39, 14) },
    {
      d: 'M16 64L25 160Q60 179 105 148L94 64M24 148Q57 166 103 137M40 64L61 59L66 65L47 70Z',
    },
    {
      d: 'M53 119L120 58L137 74L75 124ZM117 49L145 80L139 89L109 56ZM125 55L139 35L153 47L139 69',
      role: 'accent',
    },
    { d: 'M40 113L53 119L48 137M75 124L80 136M78 86L73 100' },
    { d: 'M98 38L94 17M109 32L116 12M139 108L150 99', role: 'ambient' },
  ],
  'lsdf': [
    ...moved(GUARD, 'translate(40 104) rotate(-13) scale(.9)'),
    ...moved(softened(GUARD), 'translate(123 104) rotate(13) scale(-.87 .87)'),
    { d: 'M11 34L24 51M139 49L151 32M66 154L81 137L93 158', role: 'ambient' },
  ],
  'moonlight-act': [
    { d: 'M15 49L109 20L145 149L48 181ZM24 48L52 169L130 146M102 32L111 77' },
    { d: 'M36 65L86 51M42 79L76 69M46 93L102 75M51 108L88 97' },
    {
      d: 'M65 145L83 112L134 60L148 76L97 126ZM83 112L97 126M65 145L87 123M103 92L117 106',
      role: 'accent',
    },
    { d: 'M9 97L22 148M84 178L133 161', role: 'ambient' },
  ],
  'metamorphosen': [
    {
      d: 'M31 145Q9 114 21 63Q35 10 88 21Q139 26 138 85L117 134L95 168L62 170Z',
    },
    {
      d: 'M20 73L114 33M27 52L86 20M18 94L128 48M20 112L134 65M26 133L136 84M42 153L124 113M54 165L109 142',
    },
    {
      d: 'M72 67L129 88L98 174L41 153ZM93 92L103 124L77 147L67 116Z',
      role: 'accent',
    },
    { d: 'M11 29L20 39M139 21L128 36M130 148L151 128', role: 'ambient' },
  ],
  'love-dial-6700': [
    ...moved(OPEN_BOOK, 'translate(80 137) scale(.94 .8)'),
    ...moved(CONTROL_PHONE, 'translate(83 64) rotate(12) scale(.72)'),
    { d: 'M70 46C52 26 81 21 85 40C97 22 117 48 79 61Z', role: 'accent' },
    {
      d: 'M14 73L39 80M23 45L42 62M124 35L144 18M127 55L153 48',
      role: 'ambient',
    },
  ],
  'combo-master': [
    {
      d: 'M14 41L132 30L141 127L23 139ZM23 139L8 164L129 158L150 138L141 127M8 164V171L130 167L150 145V138M52 149L94 146',
    },
    {
      d: 'M64 121L71 95Q32 102 45 74Q36 58 62 61Q70 35 89 56Q116 43 111 73Q132 90 88 94L96 118ZM79 104L77 70M78 86L60 75M78 83L98 65',
      role: 'accent',
    },
    { d: 'M21 51L26 106M129 86L131 119' },
    { d: 'M7 30L29 21M55 22L111 16M55 181L132 176', role: 'ambient' },
  ],
} satisfies Drawings
