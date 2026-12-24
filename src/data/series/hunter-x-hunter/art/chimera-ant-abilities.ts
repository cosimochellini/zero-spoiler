import { type Drawings, moved, softened, type Stroke } from '~/data/art/stroke'
import { circle, dots, ellipse, polygon } from '~/lib/svg/primitives'

import { AURA_DRAGON, CLOSED_FIST, CONTROL_PHONE } from './yorknew-abilities'

const ARROW: Stroke[] = [
  { d: 'M-25 -26L42 0L-25 26L-8 0Z', role: 'accent' },
  {
    d: 'M-14 -15L18 0L-10 3M-8 0H-100L-118 -16H-91L-78 -4M-100 0L-118 16H-91L-78 4',
  },
]

const MASSAGING_HAND: Stroke[] = [
  {
    d: 'M-63 -19L-24 -35Q-8 -43 4 -36L40 -23L56 12Q60 28 47 22L29 -8L21 -9L32 21Q30 34 19 26L4 0L-14 -6L-52 15',
    role: 'accent',
  },
  { d: 'M-17 -6Q-5 -2 -1 18Q8 26 13 16M-40 -20L-18 -26M12 -26L26 -19' },
]

const BUNNY: Stroke[] = [
  {
    d: 'M-19 22Q-42 -9 -12 -15Q-38 -57 -23 -59Q-15 -59 -2 -23Q1 -67 13 -59L11 -18L31 -9L22 2L8 4L28 21H-5L-28 30L-30 21Z',
  },
  { d: 'M-19 20Q-2 0 4 19M-28 -5Q-51 -21 -37 2' },
]

const DRAGONFLY: Stroke[] = [
  { d: 'M-6 -23Q0 -37 6 -23L4 14L0 63L-4 14ZM-4 -9H4M-4 7H4', role: 'accent' },
  {
    d: 'M-6 -12C-68 -72 -101 -25 -5 -1C-88 1 -76 50 -4 9M6 -12C68 -72 101 -25 5 -1C88 1 76 50 4 9',
  },
  { d: circle(-6, -29, 6) },
  { d: circle(6, -29, 6) },
  {
    d: 'M-17 -10L-48 -26M18 -11L53 -27M16 10L44 17M-17 10L-42 17',
    role: 'ambient',
  },
]

export const HAND_IN_PROFILE: Stroke[] = [
  {
    d: 'M-14 68L-22 18L-21 -48Q-18 -62 -11 -56Q-9 -78 0 -64L9 -46L15 0L23 -14Q34 -19 30 -1L22 30L11 46L13 68Z',
    role: 'accent',
  },
  { d: 'M-11 -56L-5 -3M15 0L5 19M-16 42L13 42M-15 51L12 51' },
  { d: 'M-12 21L-4 12M-11 30L-5 24', role: 'ambient' },
]

const WINGS: Stroke[] = [
  {
    d: 'M0 0C-21 -41 -76 -76 -69 -37Q-65 -3 -28 6Q-75 41 -36 52Q-16 55 0 7C18 62 56 70 54 38Q54 23 29 5Q72 -8 70 -53Q58 -76 0 0Z',
    role: 'accent',
  },
  {
    d: 'M-56 -38Q-23 -24 -8 -2L-46 -17ZM12 -5L56 -42Q57 -20 12 -5ZM-16 11L-38 38L-30 20M14 9L40 41L33 23',
  },
  { d: 'M0 -12V24M0 -11L-10 -25M0 -11L8 -29' },
]

export const CHIMERA_ANT_ABILITY_DRAWINGS = {
  'red-arrow': [
    ...moved(ARROW, 'translate(106 63) rotate(-46)'),
    {
      d: 'M39 106Q17 86 47 44L45 69Q76 57 77 19Q90 23 89 47M77 122Q137 121 150 66L122 86L131 58',
    },
    { d: 'M15 99L22 71M81 135L112 127M66 158L96 138', role: 'ambient' },
  ],
  'orange-arrow': [
    ...moved(ARROW, 'translate(113 94) rotate(-8) scale(.96)'),
    { d: 'M37 68L100 61M21 142L115 122' },
    {
      d: 'M9 49L79 46M21 57L63 54M4 78L68 71M49 129L145 109M8 156L89 139M6 97L56 90',
      role: 'ambient',
    },
  ],
  'thunderbolt': [
    {
      d: 'M55 12 L57 43 L32 65 Q26 70 25 83 L21 107 Q24 114 31 106 L40 84 L56 77',
    },
    {
      d: 'M45 85 L41 117 Q42 128 51 121 L64 88 L72 82 M65 88 L62 108 Q65 118 72 108 L84 85 L88 77 M87 83 L86 98 Q89 106 96 95 L105 70 Q112 84 121 79 Q126 76 117 67 L101 47 L109 14',
    },
    { d: 'M57 43 Q74 49 85 43 M42 68 L52 62 M69 29 L72 39 M95 31 L92 40' },
    {
      d: 'M55 12 L55 28 Q78 37 106 30 L110 14 M56 21 Q78 29 107 23',
      role: 'accent',
    },
    { d: 'M114 57 L148 43 L125 94 L143 85 L81 161 L101 117 L85 122 L110 85' },
    {
      d: 'M125 49 L145 20 L143 35 L155 31 M25 63 L7 80 L16 48 L5 53 M31 121 L11 145 L41 134 L28 163 L61 147 M126 123 L134 116 L131 135 L152 126',
      role: 'ambient',
    },
    { d: 'M39 180 L71 173 L54 164 L80 169 L110 149 L100 166 L144 159' },
    {
      d: 'M80 181 L72 193 M107 175 L131 184 M139 149 L150 144',
      role: 'ambient',
    },
  ],
  'crazy-slots': [
    {
      d: 'M12 148L59 89L80 79L94 99L73 119L45 130L33 165ZM32 150L42 121L67 110M73 87L83 101',
    },
    {
      d: 'M78 80L116 39L133 56L94 100ZM88 69L104 86M95 63L111 79M116 39L127 32L140 45L133 56',
      role: 'accent',
    },
    { d: 'M55 126L54 151L71 146L75 119M112 42L99 38L74 64L78 79' },
    {
      d: 'M122 22L118 8M138 28L150 12M143 55L155 58M12 116L39 84M99 118L134 79',
      role: 'ambient',
    },
  ],
  'scissors': [
    {
      d: 'M34 174L39 148L22 112Q19 96 33 100L46 110L40 95Q37 85 51 84L105 26Q124 16 117 35L81 87L140 54Q157 54 151 68L105 103L94 141L84 153L80 179',
      role: 'accent',
    },
    {
      d: 'M51 84L66 104Q70 119 57 118L46 110M24 111L38 128Q52 131 52 116M94 141L91 115Q78 94 61 96',
    },
    { d: 'M54 152L79 152' },
    {
      d: 'M16 93L103 10L78 55M105 69L155 43M121 105L149 82M104 146L114 124',
      role: 'ambient',
    },
  ],
  'silent-waltz': [
    {
      d: 'M41 39Q147 7 151 119Q119 51 46 69ZM53 53Q105 37 135 80',
      role: 'accent',
    },
    { d: 'M40 23L50 20L82 177L72 180ZM48 81L62 78M50 89L64 86' },
    {
      d: 'M12 154L17 117Q31 108 46 115L50 153M17 117Q31 127 46 115M109 159L111 132Q124 123 142 131L147 160M111 132Q130 141 142 131',
    },
    {
      d: 'M39 62C-59 138 133 127 155 94M6 85Q16 51 112 22M72 141Q127 130 153 111',
      role: 'ambient',
    },
  ],
  // The surgical tools appear later.
  'doctor-blythe': [
    {
      d: 'M30 94Q8 71 32 45Q45 21 81 25Q132 19 141 71L126 95M46 51Q77 68 111 47L124 87L110 124L80 141L51 122L35 86Z',
    },
    {
      d: 'M40 75Q54 62 68 79L54 92L42 87M89 78Q102 61 119 72L113 87L100 91Z',
      role: 'accent',
    },
    {
      d: 'M63 112L97 110M69 106V117M80 106V117M90 105V116M51 122L25 153L10 179M110 124L139 147L150 175',
    },
    {
      d: 'M28 119L9 145M61 143L40 171M103 142L120 173M133 103L153 126M22 39L9 63',
      role: 'ambient',
    },
  ],
  'piano-massage': [
    ...moved(MASSAGING_HAND, 'translate(80 126) rotate(-10)'),
    ...moved(
      softened(MASSAGING_HAND),
      'translate(87 57) rotate(9) scale(-.84 .84)',
    ),
    { d: 'M8 169Q69 140 151 151' },
    {
      d: 'M20 86L26 99M45 79L51 96M143 92L149 112M88 166L80 181M122 161L121 176',
      role: 'ambient',
    },
  ],
  'hide-and-seek': [
    {
      d: 'M54 126C-11 132 -14 175 82 176C182 174 167 119 108 125M51 138Q-7 158 77 163Q158 160 105 136',
      role: 'accent',
    },
    { d: 'M44 145L86 32Q98 10 126 26Q142 37 133 60L98 151Q68 162 44 145Z' },
    {
      d: 'M72 70L118 97M62 94L110 122M55 117L98 151M87 35L131 64M64 94L132 60',
    },
    { d: 'M27 120L53 50M116 146L147 70M100 185L136 179', role: 'ambient' },
  ],
  'deep-purple': [
    {
      d: 'M10 128L52 114L60 148Q60 176 27 174ZM12 135L55 122M58 144L149 119L152 128L57 156',
      role: 'accent',
    },
    ...moved(BUNNY, 'translate(52 77) rotate(-18) scale(.88)'),
    ...moved(BUNNY, 'translate(118 68) rotate(17) scale(.69)'),
    {
      d: 'M25 121C-7 105 17 75 29 89M52 105Q76 124 105 94M76 78Q91 62 86 39M74 171L121 155',
      role: 'ambient',
    },
  ],
  'hakoware': [
    {
      d: 'M42 84Q39 39 77 33Q116 26 119 78L107 105Q130 145 79 149Q37 147 51 105Z',
      role: 'accent',
    },
    {
      d: 'M46 64Q76 52 115 61M57 77L101 73L103 90L59 94ZM66 82L95 80M53 109L104 105',
    },
    {
      d: 'M45 92Q8 51 6 76Q7 96 29 103Q13 118 48 116M114 94Q149 47 155 77L136 99Q154 113 113 114',
    },
    { d: 'M8 163L55 144M109 137L152 123M30 183L149 148' },
    { d: 'M26 50L14 34M44 32L39 15M121 41L139 23', role: 'ambient' },
  ],
  // The contents of the cage are revealed in chapter 222.
  'hotel-rafflesia': [
    { d: 'M30 98Q27 56 74 53Q123 51 131 92L138 157Q91 185 23 165Z' },
    {
      d: 'M23 148Q78 164 136 141L138 158Q81 186 23 165ZM30 98Q87 112 131 92',
      role: 'accent',
    },
    {
      d: 'M77 54L81 154M77 54Q42 65 44 152M77 54Q112 65 115 149M76 53Q85 38 72 38Q60 40 71 53',
    },
    { d: 'M48 22L60 31L93 35Q108 32 122 13M65 19L81 25L103 15' },
    { d: 'M18 88L12 122M135 62L149 95M55 181L116 177', role: 'ambient' },
  ],
  'queen-shot': [
    { d: 'M11 35Q65 1 112 37Q153 59 136 108L111 94Q116 53 73 58L27 83L9 69Z' },
    {
      d: 'M39 24Q62 38 64 63M73 21Q96 33 89 58M112 37Q124 51 102 66M134 59L111 77',
    },
    {
      d: 'M110 85Q150 91 137 120Q130 141 104 138Q71 141 32 180L85 114Q85 94 110 85ZM85 114L104 138',
      role: 'accent',
    },
    {
      d: 'M101 110L112 100M114 127L127 117M26 153L68 112M60 179L89 154',
      role: 'ambient',
    },
  ],
  'battle-cantabile-prologue': [
    { d: 'M134 13L123 76L104 71L86 55ZM134 13L104 71', role: 'accent' },
    { d: 'M94 65L104 72L32 184L23 178ZM79 88L91 96M73 96L85 104' },
    {
      d: 'M28 60Q13 84 32 109M44 69Q33 84 45 100M121 103Q145 123 119 149M109 111Q124 124 108 138',
    },
    {
      d: 'M8 47Q-9 85 18 123M137 91Q170 130 131 163M65 29L48 52M88 156L70 181',
      role: 'ambient',
    },
  ],
  'battle-cantabile-jupiter': [
    { d: circle(81, 95, 66) },
    {
      d: 'M23 64Q69 67 111 37M16 86Q89 88 126 47M20 118Q79 127 143 72M43 148Q110 139 146 99',
    },
    {
      d: 'M17 98Q79 102 137 60M24 129Q51 132 77 123M120 103L146 87',
      role: 'accent',
    },
    { d: ellipse(98, 116, 21, 10) },
    { d: 'M86 116Q97 107 109 116' },
    { d: 'M9 48Q40 13 89 15M71 179Q136 175 153 130', role: 'ambient' },
  ],
  'ripper-cyclotron': [
    ...moved(CLOSED_FIST, 'translate(81 82) rotate(34)'),
    { d: 'M28 99L12 153Q21 178 59 184L83 135M20 136L41 161', role: 'accent' },
    {
      d: 'M16 88C-6 28 112 -14 146 66Q166 120 83 152M30 57C82 -10 176 64 119 113M19 114Q68 158 111 120M119 157Q151 138 154 104',
      role: 'ambient',
    },
  ],
  'dance-of-the-serpents-bite': [
    {
      d: 'M8 90Q32 17 117 36L83 147ZM24 103L79 144L90 126M77 139L87 160L95 155L83 135',
    },
    { d: 'M13 78Q47 27 111 49L104 67Q64 54 28 92Z', role: 'accent' },
    { d: 'M39 82L80 139M59 68L82 137M82 64L84 133' },
    {
      d: 'M132 28L150 36L140 48L128 40ZM119 86L134 72L142 87L126 96ZM108 117L124 117L121 132L108 129Z',
    },
    { d: 'M10 117Q31 180 120 174M127 159Q151 148 152 116', role: 'ambient' },
  ],
  'autopilot': [
    ...moved(CONTROL_PHONE, 'translate(56 127) rotate(-14) scale(.75)'),
    {
      d: 'M91 141L113 55Q94 39 108 23Q130 11 141 35L133 56L118 57L98 144Z',
      role: 'accent',
    },
    { d: 'M110 34L116 40L132 30M44 111L61 92L65 108L51 103' },
    {
      d: 'M13 68L28 29L39 61L72 13L67 48L89 32M115 144L148 93L137 144L151 139L124 175',
      role: 'ambient',
    },
  ],
  'love-shower': [
    {
      d: 'M13 21Q75 77 147 20L109 157Q78 184 45 155ZM33 35L68 163M69 48L82 164M105 42L94 164M132 31L102 157',
      role: 'accent',
    },
    { d: 'M22 63Q81 104 136 60M30 96Q79 131 124 95M39 128Q77 153 116 126' },
    { d: 'M45 155L88 177L110 161M61 164L44 180M100 165L117 179' },
    { d: 'M8 77L20 125M151 69L136 128', role: 'ambient' },
  ],
  'pain-packer': [
    {
      d: 'M25 94L28 51Q77 -11 129 47L137 94L149 158L109 178L80 146L48 178L11 156Z',
    },
    { d: 'M29 60L78 83L130 59M28 70L79 94L133 70M25 98L80 127L137 94' },
    {
      d: 'M74 32H86V54H98V64H86V78H74V64H61V54H74ZM43 79V108M33 95L53 103M115 79V108M105 103L125 95',
      role: 'accent',
    },
    {
      d: 'M12 90L6 46M143 65L150 37M26 143L43 129M34 153L52 139M108 150L121 137',
      role: 'ambient',
    },
  ],
  'rising-sun': [
    { d: circle(80, 90, 51), role: 'accent' },
    {
      d: 'M47 54Q93 24 113 76Q86 53 67 78M43 92Q46 127 82 131L65 116Q111 132 122 90',
    },
    {
      d: 'M13 85L27 63L21 28L53 41L76 9L90 31L129 17L122 46L153 57L140 89L152 119L134 113L129 149L104 140L78 167L64 143L21 159L31 127L8 118Z',
    },
    {
      d: 'M8 171L50 161M50 190L68 165M106 159L121 181M136 157L153 173',
      role: 'ambient',
    },
  ],
  'fleadom': [
    {
      d: 'M8 134L70 89L92 116L28 165ZM50 108L71 133M61 100L83 125M66 83L94 63L125 106L98 126Z',
    },
    { d: ellipse(110, 84, 20, 25) },
    {
      d: 'M113 61L125 29Q137 13 151 25L149 43L128 69ZM120 45L142 56M137 30L145 35',
      role: 'accent',
    },
    { d: 'M112 44L97 32L98 55M133 63L149 75L150 58' },
    { d: 'M17 103L74 65M55 162L125 119M92 159L143 111', role: 'ambient' },
  ],
  'satellite-dragonflies': [
    ...moved(DRAGONFLY, 'translate(77 119) rotate(33) scale(1.08)'),
    ...moved(
      softened(DRAGONFLY.slice(0, 2)),
      'translate(43 37) rotate(44) scale(.48)',
    ),
    ...moved(
      softened(DRAGONFLY.slice(0, 2)),
      'translate(129 35) rotate(20) scale(.33)',
    ),
    { d: 'M7 111L30 83M84 178L103 150M124 147L148 122', role: 'ambient' },
  ],
  'super-eye': [
    { d: 'M8 84Q78 13 152 83Q81 158 8 84Z' },
    { d: circle(81, 83, 34), role: 'accent' },
    { d: polygon(81, 83, 16, 6) },
    {
      d: 'M65 83H47M97 83H115M73 69L64 54M89 69L98 54M72 97L63 112M89 97L98 112',
    },
    ...moved(softened(DRAGONFLY.slice(0, 2)), 'translate(83 152) scale(.55)'),
    {
      d: 'M28 53L13 39M57 37L52 18M82 32V9M107 38L119 18M130 53L149 38',
      role: 'ambient',
    },
  ],
  'living-dead-dolls': [
    { d: 'M8 25L18 64L35 30L53 74L72 29L95 54L111 21L127 45L150 24' },
    {
      d: 'M110 36C151 88 120 152 63 136C5 120 21 65 58 79Q78 86 62 106Q65 87 49 97Q37 115 80 114Q112 109 88 48',
      role: 'accent',
    },
    { d: circle(104, 86, 6) },
    { d: circle(98, 102, 5) },
    { d: circle(85, 109, 4) },
    {
      d: 'M11 153Q36 145 81 157Q128 166 152 145M34 170Q78 186 132 167',
      role: 'ambient',
    },
  ],
  'perfect-plan': [
    { d: 'M21 25C127 6 166 114 85 135Q45 141 36 102', role: 'accent' },
    {
      d: 'M36 85Q48 50 85 73M93 83Q97 99 79 102M24 46Q64 34 95 60M106 70Q121 91 101 109',
    },
    { d: 'M9 155L152 132M12 172L146 153L155 139M107 138L139 110' },
    {
      d: 'M16 68L41 65M8 83L25 80M17 104L34 101M33 124L52 120M54 159L82 154',
      role: 'ambient',
    },
  ],
  'gods-accomplice': [
    {
      d: 'M47 120L31 89L14 83L30 73Q49 41 72 76Q89 101 131 105L104 114L139 133L86 125Q62 142 47 120Z',
      role: 'accent',
    },
    {
      d: 'M54 87Q79 88 94 111Q57 115 54 87ZM60 128L57 146M76 131L73 144M10 151L151 136M10 166L151 153',
    },
    { d: 'M141 19L91 51Q77 65 76 79Q80 90 94 76L109 63L145 59' },
    {
      d: 'M13 123L34 120M7 109L24 106M26 42L35 55M64 26L62 48M120 80L149 78',
      role: 'ambient',
    },
  ],
  // The I.O.U. Dispenser (chapter 248, episode 104): its display lists the
  // names on file and the uses left, and a receipt prints out of the top.
  'rental-pod': [
    {
      d: 'M28 81L110 59L135 157L52 179ZM110 59L121 64L144 153L135 157M38.4 87.6L104 70L120.9 137.6L55.3 155.2Z',
    },
    {
      d: 'M40 77L33 24L45 30L63 16L74 22L94 12L103 60ZM46 41L84 31M52 55L90 45',
      role: 'accent',
    },
    {
      d: 'M50.5 101.1L85 91.9M94.8 89.2L101.4 87.5M54.9 118.7L89.4 109.5M99.2 106.9L105.8 105.1M59.3 136.4L93.8 127.1M103.6 124.5L110.2 122.7',
    },
    { d: 'M14 50L21 74M115 24L119 47M26 121L38 169', role: 'ambient' },
  ],
  'scream': [
    { d: ellipse(80, 96, 31, 76), role: 'accent' },
    { d: 'M78 32Q40 108 80 162M90 49Q109 92 90 141' },
    {
      d: 'M27 176L8 120L15 51Q22 34 28 51L25 103L37 78Q47 71 45 90L35 129L49 163M133 176L152 120L145 51Q138 34 132 51L135 103L123 78Q113 71 115 90L125 129L111 163',
    },
    {
      d: 'M22 116L27 140M138 116L133 140M34 29L48 43M127 28L112 41',
      role: 'ambient',
    },
  ],
  'inamura': [
    { d: 'M23 148Q5 60 118 16Q138 96 23 148ZM24 146L116 19', role: 'accent' },
    {
      d: 'M39 99L69 122M76 45L107 67M64 165L135 49L145 33L146 67L138 60L75 166',
    },
    {
      d: 'M6 156Q35 169 66 145Q107 123 119 144Q125 113 154 94M15 175Q56 186 91 157Q121 151 133 165',
    },
    {
      d: 'M12 80L28 46M41 49L57 16M119 126L141 88M78 42L88 20',
      role: 'ambient',
    },
  ],
  'tornave': [
    {
      d: 'M11 57C17 10 151 18 153 65C154 106 21 114 28 66C36 33 131 42 130 68C130 93 47 90 55 66Q79 47 103 66L83 72',
      role: 'accent',
    },
    { d: 'M11 57Q15 125 93 117Q129 113 145 85M31 104Q56 146 117 124L136 99' },
    { d: 'M50 130Q76 163 106 141L119 126M65 146L88 173L105 143' },
    {
      d: 'M6 112Q21 144 49 151M33 170L66 180M109 170L146 144',
      role: 'ambient',
    },
  ],
  'big-wall': [
    {
      d: 'M5 164Q42 150 56 85C77 -3 149 16 153 85Q132 55 107 69Q86 85 120 114L98 110L120 134Q75 114 60 167',
      role: 'accent',
    },
    {
      d: 'M34 166C61 143 70 34 125 46M48 173Q86 141 87 108M112 77Q142 60 144 92Q123 77 129 104',
    },
    { d: 'M10 178Q45 183 94 160Q121 149 151 165' },
    {
      d: 'M7 140Q24 133 40 95M13 105L36 66M48 62L59 42M133 120L150 136',
      role: 'ambient',
    },
  ],
  'dragon-dive': [
    ...moved(AURA_DRAGON, 'translate(66 75) rotate(72) scale(.8)'),
    ...moved(
      softened(AURA_DRAGON.slice(0, 2)),
      'translate(128 106) rotate(88) scale(.37)',
    ),
    ...moved(
      softened(AURA_DRAGON.slice(0, 2)),
      'translate(27 122) rotate(60) scale(.3)',
    ),
    {
      d: 'M8 172L49 149L79 163L117 140L153 162M9 182L47 161L79 175L116 152L152 175',
    },
    {
      d: 'M9 26L25 88M9 72L14 95M91 11L110 77M127 12L132 60M143 41L153 101',
      role: 'ambient',
    },
  ],
  'terpsichora': [
    {
      d: 'M15 79L20 39L64 17L90 33L126 24L148 68L136 77L117 48L105 80L95 77L95 46L78 81L66 77L69 42L43 57L29 90Z',
      role: 'accent',
    },
    {
      d: 'M32 182L42 146L34 111L62 130Q86 119 106 131L131 109L123 151L133 179',
    },
    { d: 'M23 86L42 148M73 80L64 131M100 78L104 131M142 71L122 153' },
    {
      d: 'M66 158L57 176M84 153L77 184M102 154L100 170M7 117L17 153',
      role: 'ambient',
    },
  ],
  'hundred-type-guanyin-bodhisattva': [
    ...moved(HAND_IN_PROFILE, 'translate(58 108) rotate(12) scale(-.91 .95)'),
    ...moved(
      softened(HAND_IN_PROFILE),
      'translate(102 108) rotate(-12) scale(.91 .95)',
    ),
    {
      d: 'M17 128Q-4 74 40 38M117 37Q157 64 144 124M33 22L52 43M80 9V35M129 16L109 45M11 155L25 145',
      role: 'ambient',
    },
  ],
  'smoky-jail': [
    {
      d: 'M32 154Q-4 139 19 109Q-3 81 30 66Q20 36 56 40Q72 10 100 37Q138 26 132 64Q160 71 142 102Q164 135 128 151Q111 175 78 158Q43 177 32 154Z',
      role: 'accent',
    },
    { d: 'M36 135Q12 93 50 82Q40 51 77 58Q109 44 115 79Q142 98 118 131' },
    { d: 'M48 144Q76 126 116 142M59 120Q43 105 67 92M100 122Q113 99 90 85' },
    {
      d: 'M9 176L56 169M97 176L153 162M9 50L17 31M130 17L149 40',
      role: 'ambient',
    },
  ],
  'spiritual-message': [
    ...moved(WINGS, 'translate(79 85) rotate(-11) scale(.96)'),
    {
      d: dots([
        [20, 115],
        [29, 132],
        [15, 153],
        [56, 149],
        [68, 135],
        [109, 162],
        [133, 133],
        [128, 178],
        [86, 152],
        [81, 170],
        [43, 170],
        [145, 110],
      ]),
    },
    {
      d: 'M8 131L17 142M34 147L45 158M91 135L96 147M115 144L126 153M139 113L148 132',
      role: 'ambient',
    },
  ],
  'missileman': [
    {
      d: 'M16 108L98 67L145 96L142 149L55 187L16 159ZM16 108L55 133L145 96M55 133V187',
    },
    { d: circle(79, 152, 13) },
    { d: circle(116, 136, 13) },
    {
      d: 'M69 154L83 142L86 158ZM106 139L120 126L124 142ZM41 78L57 32L81 51ZM96 49L127 14L132 39Z',
      role: 'accent',
    },
    { d: 'M41 78L29 99M63 63L49 90M96 49L84 71M124 42L106 66' },
    { d: 'M11 74L40 37M100 15L86 38M145 42L130 66', role: 'ambient' },
  ],
  'whirlwind': [
    ...moved(CLOSED_FIST, 'translate(69 121) rotate(-19) scale(.91)'),
    {
      d: 'M6 78L35 59L77 56L112 65L142 43L137 65L148 85L112 75L60 86Z',
      role: 'accent',
    },
    { d: circle(36, 71, 5) },
    { d: 'M46 59L52 83M66 59L88 71L72 78' },
    {
      d: 'M15 116L5 93L23 99M26 51L12 22L60 45L54 12L101 41L132 16L125 41M124 94L152 108L127 119L148 142L113 135L130 172',
      role: 'ambient',
    },
  ],
  'speed-of-lightning': [
    {
      d: 'M15 114L111 30L92 78L154 55L47 164L75 107ZM49 97L89 63L78 93',
      role: 'accent',
    },
    { d: 'M9 71L55 62' },
    { d: 'M54 127L7 142M96 127L144 113' },
    {
      d: 'M6 46L77 34M21 57L65 48M9 87L31 84M4 158L36 148M29 180L140 149M83 154L150 133',
      role: 'ambient',
    },
  ],
  'beelzebub': [
    ...moved(WINGS, 'translate(56 127) rotate(17) scale(.65)'),
    ...moved(
      softened(WINGS.slice(0, 1)),
      'translate(108 59) rotate(-19) scale(.49)',
    ),
    ...moved(
      softened(WINGS.slice(0, 1)),
      'translate(34 42) rotate(-33) scale(.36)',
    ),
    ...moved(
      softened(WINGS.slice(0, 1)),
      'translate(124 144) rotate(15) scale(.37)',
    ),
    {
      d: 'M9 111L29 78M69 70L82 39M110 128L135 98M64 183L90 161',
      role: 'ambient',
    },
  ],
  'first-hand': [
    ...moved(HAND_IN_PROFILE, 'translate(86 86) rotate(-147) scale(1.09)'),
    { d: 'M8 164L44 160L21 123L56 147L74 136L80 159L132 143L104 166L147 173' },
    {
      d: 'M14 83L51 13M37 69L66 19M87 129L150 41M105 128L153 71M46 182L67 173',
      role: 'ambient',
    },
  ],
  'third-hand': [
    ...moved(HAND_IN_PROFILE, 'translate(40 104) rotate(16) scale(.93)'),
    ...moved(
      softened(HAND_IN_PROFILE),
      'translate(120 104) rotate(-16) scale(-.93 .93)',
    ),
    { d: 'M68 90L59 70L78 80L92 61L90 89M68 118L80 141L93 116' },
    {
      d: 'M5 45L34 64M7 65L22 75M155 45L125 64M156 69L140 76M81 22V50',
      role: 'ambient',
    },
  ],
  'ninety-ninth-hand': [
    ...moved(
      softened(HAND_IN_PROFILE),
      'translate(25 80) rotate(-28) scale(.49)',
    ),
    ...moved(
      softened(HAND_IN_PROFILE),
      'translate(135 80) rotate(28) scale(-.49 .49)',
    ),
    ...moved(HAND_IN_PROFILE, 'translate(80 60) scale(.73)'),
    ...moved(
      softened(HAND_IN_PROFILE),
      'translate(43 156) rotate(-43) scale(.57)',
    ),
    ...moved(
      softened(HAND_IN_PROFILE),
      'translate(117 156) rotate(43) scale(-.57 .57)',
    ),
    {
      d: 'M8 132L52 108M57 104L34 33M105 103L122 26M113 111L153 128M75 132L79 174',
      role: 'ambient',
    },
  ],
  'black-widow': [
    {
      d: 'M8 72Q24 58 76 52Q140 43 152 58Q128 75 82 79Q22 88 8 72Z',
      role: 'accent',
    },
    { d: 'M41 58Q35 20 69 14Q105 6 115 49M43 40Q78 48 109 31' },
    { d: circle(81, 88, 9) },
    {
      d: 'M52 82L58 109L38 125L60 136Q56 155 26 179Q80 166 130 183L101 136L122 119L101 109L113 76M53 119L102 142M61 133L108 118M76 151L58 171M92 152L107 171',
    },
    {
      d: 'M42 89Q41 110 18 120M117 86L141 114M110 146L146 167',
      role: 'ambient',
    },
  ],
  'zero-hand': [
    ...moved(HAND_IN_PROFILE, 'translate(37 115) rotate(-17) scale(.88)'),
    ...moved(
      softened(HAND_IN_PROFILE),
      'translate(123 115) rotate(17) scale(-.88 .88)',
    ),
    { d: 'M59 126L66 45L79 87L97 12L103 122M68 116L80 152L93 118' },
    { d: 'M19 21L43 62M146 24L115 65M44 15L59 51M80 9L76 54', role: 'ambient' },
  ],
  'wink-blue': [
    { d: circle(81, 95, 61), role: 'accent' },
    ...moved(
      softened(WINGS.slice(0, 1)),
      'translate(83 95) rotate(-17) scale(.56)',
    ),
    { d: 'M35 86Q43 51 79 48M54 146L43 167Q80 178 121 165L108 150' },
    {
      d: 'M113 133L128 114M92 142L119 119M20 49L7 34M43 29L36 13M121 26L138 11',
      role: 'ambient',
    },
  ],
} satisfies Drawings
