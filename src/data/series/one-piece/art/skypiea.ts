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
  wave,
} from '~/lib/svg/primitives'

// The gull with wings spread over the peaked cap, seen head on.
const SENGOKU_CAP: Stroke[] = [
  {
    d: 'M69 33 C49 14 26 17 3 6 Q12 24 30 30 L20 30 Q31 41 48 41 L41 44 Q52 50 68 47 M91 33 C111 14 134 17 157 6 Q148 24 130 30 L140 30 Q129 41 112 41 L119 44 Q108 50 92 47',
  },
  { d: 'M70 28 C66 7 94 7 90 28 C100 36 94 55 80 55 C66 55 60 36 70 28 Z' },
  { d: 'M72 25 Q80 21 88 25 L80 35 Z M74 54 V61 M86 54 V61', role: 'soft' },
  { d: 'M37 99 L29 75 Q25 60 80 60 Q135 60 131 75 L123 99 Z' },
  { d: 'M35 90 Q80 84 125 90 M37 99 Q45 115 80 113 Q115 115 123 99' },
  {
    d: 'M54 72 Q68 67 80 80 Q92 67 106 72 M80 80 V85 M42 94 H118',
    role: 'accent',
  },
  {
    d: 'M115 69 l-6 10 M124 72 l-7 11 M55 104 Q80 111 105 104',
    role: 'ambient',
  },
]

const SENGOKU_GLASSES: Stroke[] = [
  { d: `${circle(56, 132, 15)} ${circle(104, 132, 15)}` },
  { d: 'M71 130 Q80 124 89 130 M41 128 L29 117 M119 128 L131 117' },
  { d: 'M48 132 l8 -9 M96 132 l8 -9', role: 'ambient' },
  {
    d: 'M62 152 Q80 159 98 152 Q96 162 89 165 Q93 172 85 177 L86 183 H74 L75 177 Q67 172 71 165 Q64 162 62 152 Z',
  },
  {
    d: 'M69 155 L89 165 L75 177 M71 165 L86 176 M79 160 L90 155 M75 183 L69 193 Q80 196 91 193 L85 183',
    role: 'soft',
  },
]

/**
 * The Buddha's open palm, raised with the fingers up, the heel of the hand
 * beside the braid and the shock of the push ringing round it: the giant golden
 * form he takes at Marineford from 480, and keeps after he retires.
 */
const SENGOKU_PALM: Stroke[] = [
  {
    d: 'M34 66 L32 44 C26 40 20 32 16 24 C14 19 19 16 23 20 C27 25 31 30 35 33 L36 10 C36 5 43 5 43 10 L44 30 L45 6 C45 1 52 1 52 6 L53 30 L54 9 C54 4 61 4 61 9 L62 32 L63 17 C63 12 69 12 69 17 L70 40 C70 52 68 60 66 66',
  },
  { d: 'M34 66 C44 70 56 70 66 66' },
  { d: 'M44 30 V38 M53 30 V38 M62 32 V40', role: 'soft' },
  { d: 'M8 60 C2 44 4 24 14 10 M80 62 C88 46 88 26 78 10', role: 'ambient' },
]

/** The barrels and hammer of Braham's flash gun, drawn twice. */
const BRAHAM_BARRELS: Stroke[] = [
  { d: 'M34 96 H112 L118 100 V124 L112 128 H66' },
  { d: 'M34 112 H118 M34 128 H66', role: 'soft' },
  { d: `${ellipse(34, 104, 3, 8)} ${ellipse(34, 120, 3, 8)}` },
  { d: 'M118 100 l6 -8 l6 4 l-6 8' },
]

/** Braham's second gun, up and behind the first, its grip hidden by it. */
function behindTheOther(strokes: Stroke[]): Stroke[] {
  const behind = 'translate(-20 -62)'

  return strokes.map((stroke) => ({ ...stroke, transform: behind }))
}

/** The Going Merry's tilt as the Knock Up Stream lifts her bow first. */
const MERRY_TILT = 'rotate(-12 80 81)'

/**
 * Pagaya's Waver without the water under it: the hull, its deck line and
 * hatched underside, the handlebars, the dial shell at the stern (the
 * accent) and the box amidships.
 */
const PAGAYA_WAVER: Stroke[] = [
  {
    d: 'M14 122 H120 C134 122 146 116 154 104 C148 130 132 146 108 150 H36 C24 150 14 140 14 122 Z',
  },
  { d: 'M14 122 L22 112 H124 C136 112 146 108 154 104', role: 'soft' },
  {
    d: 'M30 130 l-6 10 M46 134 l-6 12 M62 134 l-6 14 M78 134 l-6 14 M94 134 l-6 14 M110 134 l-6 14',
    role: 'ambient',
  },
  { d: 'M96 112 L104 74 M98 78 L112 70 M104 74 L90 70' },
  {
    d: 'M26 112 C20 100 22 88 32 82 C42 78 52 86 50 96 C48 104 40 106 36 100 C32 94 38 90 42 94',
    role: 'accent',
  },
  { d: 'M50 96 L58 112 M22 112 L26 104', role: 'accent' },
  { d: 'M60 112 V100 H84 V112', role: 'soft' },
]

/** The White Sea the Waver rides on: a wave either side, then two rows. */
const PAGAYA_SEA: Stroke[] = [
  {
    d: 'M-4 156 q12 -8 24 0 q12 8 24 0 M120 156 q12 -8 24 0 q12 8 24 0',
    role: 'ambient',
  },
  ...SEA.slice(1),
]

/** The St. Briss tipped bow-first, as she falls out of the sky at 143. */
const FALLING = 'rotate(-29 89 53)'

/** The hanged man of Roshio's Jolly Roger, as his headband repeats it. */
const HANGED_MAN =
  'M70 129 v3 M67.5 134.5 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0 M70 137 v6 M70 143 l-2.5 4 M70 143 l2.5 4'

/**
 * Upper Yard's forest edge: two giant trunks at either side, too tall to
 * end in the frame, their far sides hatched, standing on the island cloud
 * over the White Sea. Giant Jack stands between them, then lies across them
 * from 191.
 */
const UPPER_YARD_FOREST: Stroke[] = [
  {
    d: 'M2 148 C10 140 12 120 13 90 C14 50 14 20 13 -4 M40 148 C32 140 30 120 30 90 C29 50 29 20 30 -4',
  },
  {
    d: 'M120 148 C128 140 130 118 131 88 C132 50 132 20 131 -4 M158 148 C150 140 148 118 148 88 C147 50 147 20 148 -4',
  },
  {
    d: 'M32 60 l6 -4 M32 80 l6 -4 M32 100 l6 -4 M32 120 l6 -4 M150 60 l6 -4 M150 80 l6 -4 M150 100 l6 -4 M150 120 l6 -4',
    role: 'ambient',
  },
  {
    d: 'M-4 150 q8 -8 16 -2 q8 -8 18 0 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0 q8 -6 14 2',
    role: 'ambient',
  },
  ...SEA.slice(1),
]

/**
 * Gan Fall's lance, its point the accent, and his helmet in 3/4 with the
 * visor raised, the spike on the crown and the dark inside hatched: the
 * first drawing stands them on a plinth, the 158 stage on the God's mantle.
 */
const GAN_FALL_LANCE_AND_HELMET: Stroke[] = [
  { d: 'M30 18 L22 60 H38 Z' },
  { d: 'M22 60 L16 74 H44 L38 60', role: 'accent' },
  { d: 'M30 74 V184' },
  { d: 'M26 22 L33 54', role: 'soft' },
  { d: 'M70 140 C66 104 82 78 106 78 C130 78 146 104 142 140' },
  { d: 'M106 78 V64 M101 70 L106 62 L111 70' },
  { d: 'M106 78 C100 96 100 118 102 140', role: 'soft' },
  { d: 'M74 106 C88 94 124 94 138 106 L136 116 C122 106 90 106 76 116 Z' },
  {
    d: 'M88 104 v6 M96 102 v6 M104 101 v6 M112 101 v6 M120 102 v6',
    role: 'soft',
  },
  { d: 'M84 118 C84 130 88 138 94 142 M128 118 C128 130 124 138 118 142' },
  {
    d: 'M88 122 l4 -4 M88 132 l12 -12 M94 138 l18 -18 M104 140 l18 -18 M116 140 l10 -10',
    role: 'ambient',
  },
]

const WHITEBEARD: Stroke[] = [
  { d: 'M32 89Q29 28 80 28Q131 28 128 89Q80 66 32 89Z' },
  { d: 'M34 79Q80 59 126 79M40 65L66 59M120 65L94 59', role: 'soft' },
  { d: 'M38 90L41 109M122 90L119 109' },
  {
    d: 'M6 80Q19 130 80 111Q141 130 154 80C148 143 98 151 80 129C62 151 12 143 6 80Z',
    role: 'accent',
  },
  { d: 'M48 143L62 159H98L112 143' },
  { d: 'M98 40l20 23M108 45l10 11', role: 'ambient' },
]

const WHITEBEARD_RELIC: Stroke[] = [
  {
    d: 'M8 36Q21 64 80 48Q139 64 152 36Q136 82 80 64Q24 82 8 36Z',
    role: 'accent',
  },
  { d: 'M77 47Q60 28 96 7Q80 27 84 47M77 66V161H84V66M64 76H97' },
]

const DOFLAMINGO_CROP: Stroke[] = [
  {
    d: 'M42 71L35 53L40 54L33 38L46 42L43 27L55 32L58 17L70 24L79 10L88 23L100 15L102 29L116 23L113 38L126 34L121 49L127 47L118 70L112 55L102 60L98 48L89 54L80 45L70 55L64 47L56 60L48 55Z',
  },
  { d: 'M47 46L51 49M63 32L68 38M82 27L82 34M104 39L109 34', role: 'soft' },
  {
    d: 'M42 89Q31 82 35 100L46 108L53 125L74 139H87L108 124L115 106Q132 94 118 87',
  },
  { d: 'M48 99L55 113M111 97L105 111M79 89L73 104L81 106' },
  { d: 'M49 105L58 111M110 101L100 109', role: 'soft' },
  { d: `${circle(39, 108, 3)} ${circle(120, 105, 3)}` },
]

const FLAMINGO_SHADES: Stroke[] = [
  {
    d: 'M31 65Q58 75 78 79Q72 106 48 93Q39 87 31 65ZM129 62Q105 72 82 79Q88 105 112 90Q122 83 129 62ZM77 80L83 80',
    role: 'accent',
  },
  { d: 'M43 76Q53 96 65 90M117 73Q108 94 95 89' },
  { d: 'M57 86L62 81M102 84L108 77', role: 'soft' },
]

const CUT_THREADS: Stroke[] = [
  {
    d: 'M34 30L122 13M44 28V46L39 51M69 23V39L73 44M96 18V34L90 39M115 15V31L120 36',
  },
]

const KUMA_PORTRAIT: Stroke[] = [
  { d: 'M33 69Q33 24 80 24Q127 24 127 69Q79 57 33 69Z' },
  { d: 'M40 43C15 36 35 5 53 30M120 43C145 36 125 5 107 30' },
  { d: 'M45 61Q82 47 116 61', role: 'soft' },
  { d: `${circle(61, 41, 6)} ${circle(91, 37, 5)} ${circle(110, 48, 4)}` },
  {
    d: 'M33 69Q13 68 20 85Q5 97 20 108Q7 128 31 130L53 120M127 69Q147 68 140 85Q155 97 140 108Q153 128 129 130L107 120',
  },
  { d: 'M42 69L47 109L62 128H98L113 109L118 69' },
  { d: 'M43 80L75 83L72 94L48 92ZM117 80L85 83L88 94L112 92ZM75 83H85' },
  { d: 'M24 94L31 100M136 94L129 100', role: 'soft' },
]

const KUMA_BOOK: Stroke[] = [
  {
    d: 'M19 140L55 131V172L19 179ZM19 140L10 135V173L19 179M10 135L45 127L55 131',
  },
  {
    d: 'M36 143V165M26 155L46 151M29 147L43 160M29 163L43 144',
    role: 'accent',
  },
]

const KUMA_STEEL: Stroke[] = [
  { d: 'M63 139H116L123 146V174L116 180H63Z' },
  { d: 'M70 145H74M70 173H74M113 145H116M113 173H116', role: 'soft' },
]

const KUMA_PAD: Stroke[] = [
  {
    d: `M80 167Q93 145 106 167Q108 174 94 171Q78 175 80 167Z ${circle(78, 155, 3)} ${circle(88, 148, 3)} ${circle(99, 148, 3)} ${circle(109, 155, 3)}`,
    role: 'accent',
  },
]

const TEACH_CURLS: Stroke[] = [
  {
    d: 'M33 77Q12 67 15 89C1 89 2 110 15 111Q1 119 11 133Q28 143 34 127L43 131M126 77C135 67 151 78 145 92C160 92 159 109 149 113Q160 135 141 140Q128 143 126 128L117 131',
  },
  {
    d: 'M22 83Q14 96 26 98M12 122Q19 114 23 122M133 89Q139 99 147 99M148 121Q138 112 136 125',
    role: 'soft',
  },
  {
    d: 'M33 78L37 103Q21 91 28 111L39 119Q51 138 79 141Q109 138 121 119L132 110Q138 92 123 103L127 76',
  },
  { d: 'M73 80Q74 91 61 103Q54 111 68 113L83 109Q93 111 89 101L85 97' },
  { d: 'M42 84L60 90M98 88L116 82M47 96L55 98M100 97L111 92', role: 'soft' },
]

const TEACH_HEADSCARF: Stroke[] = [
  ...TEACH_CURLS,
  { d: 'M30 82Q25 23 72 20Q123 12 130 79Q80 61 30 82Z' },
  {
    d: 'M30 69Q76 48 129 65L148 45Q153 63 137 69L155 76Q143 84 130 76',
    role: 'accent',
  },
  { d: 'M42 55Q59 37 83 39M97 42L118 54M53 68L78 62', role: 'soft' },
  { d: 'M50 51L63 43M67 52L80 44M84 51L94 45', role: 'ambient' },
]

const TEACH_BEARD: Stroke[] = [
  {
    d: 'M36 116L39 140L46 136L52 150L59 146L69 159L76 153L85 161L94 150L102 155L107 143L114 147L124 117',
  },
  {
    d: 'M49 134L54 140M65 142L69 149M82 146L85 151M100 141L97 147M112 132L111 137',
    role: 'soft',
  },
  {
    d: 'M34 137L10 160L33 156L22 169L65 178L47 149M127 137L150 160L127 155L140 169L95 179L112 153',
  },
  { d: 'M46 164L60 173M115 164L101 173' },
]

const TEACH_HAT: Stroke[] = [
  ...TEACH_CURLS,
  { d: 'M6 32L35 45Q77 -13 124 44L154 29L144 68L125 77Q82 59 32 78L14 68Z' },
  { d: 'M16 45L35 54Q76 1 124 54L145 42M16 51L22 62Q81 43 139 61L143 51' },
  { d: 'M54 68L73 63M104 65L115 68', role: 'soft' },
  { d: 'M27 109C14 118 29 136 37 117M132 108C151 119 129 138 123 118' },
]

const TEACH_SCRUFF: Stroke = {
  d: 'M39 120L46 145L51 141L58 155L67 149L79 166L87 154L98 160L102 147L111 152L121 119M60 139L63 145M76 146L79 153M93 144L95 149',
}
const TEACH_COAT: Stroke = { d: 'M112 149L144 170L120 165L129 177L98 171' }

const TEACH_VORTEX: Stroke[] = [
  {
    d: 'M40 166C35 142 7 147 9 166C10 183 34 182 32 166Q30 155 21 161L20 168M12 149L5 142M42 174L49 179',
    role: 'accent',
  },
]

const TEACH_FRACTURE: Stroke[] = [
  {
    d: 'M134 154L121 146L122 136M134 154L145 142L154 143M134 154L130 169L118 177M134 154L146 164L148 176',
    role: 'accent',
  },
]

const MARCO_PORTRAIT: Stroke[] = [
  {
    d: 'M52 68Q60 47 39 28L64 39L57 9Q76 18 80 37Q83 14 104 8L96 37L122 22Q105 41 106 66L94 53L86 62L77 50L68 62L61 53Z',
  },
  { d: 'M72 39L77 46M92 42L88 49', role: 'soft' },
  {
    d: 'M51 64Q34 71 42 100Q29 88 34 107L44 114L52 132L72 143H88L108 132L116 114Q131 110 126 95L118 100Q126 73 105 63',
  },
  { d: 'M62 129L65 132M74 133V136M85 132V135M98 128L96 131' },
]

const MARCO_LAPELS: Stroke[] = [
  {
    d: 'M54 132L21 146L35 155L23 166L69 179L56 150ZM106 132L139 146L125 155L137 166L91 179L104 150Z',
    role: 'accent',
  },
  { d: 'M54 138L78 178M106 138L82 178' },
]

const MARCO_FLAMES: Stroke[] = [
  {
    d: 'M105 127C97 98 105 64 149 34L143 55L154 51L145 75L154 71L141 99L151 95L130 133L128 114L114 140Z',
  },
  { d: 'M112 115Q109 88 136 62Q121 94 123 104L137 86L128 101', role: 'accent' },
  { d: 'M114 81L139 49M136 114L141 104', role: 'soft' },
]

const MARCO_IN_FLIGHT: Stroke[] = [
  ...moved(
    [...MARCO_PORTRAIT, ...MARCO_LAPELS],
    'translate(-8 19) scale(0.82)',
  ),
  ...softened(MARCO_FLAMES),
  shadow(80, 188, 47),
]

/** The drawings of the records filed in the skypiea stretch of the route. */
export const skypieaArt = {
  // The St. Briss falls bow first as the Log Pose points skyward (143–144, chapter 218).
  'jaya-arc': [
    ...moved(
      [
        {
          d: 'M31 53 H145 L132 74 Q89 85 51 74 Z M42 62 H139 M31 53 Q16 44 24 33 Q30 27 35 33',
        },
        {
          d: 'M59 53 V42 M92 53 V37 M125 53 V42 M59 23 V17 M92 13 V6 M125 23 V17',
        },
        {
          d: 'M46 23 H71 Q66 33 71 42 H46 Q41 33 46 23 Z M79 13 H105 Q99 25 105 37 H79 Q73 25 79 13 Z M115 23 H136 Q131 33 136 42 H115 Q110 33 115 23 Z',
        },
      ],
      FALLING,
    ),
    { d: 'M13 25 v16 M28 11 v13 M144 69 v21 M131 83 v19', role: 'ambient' },
    { d: circle(86, 135, 32) },
    { d: 'M63 131 Q65 120 74 116', role: 'ambient' },
    { d: 'M86 157 V112 M74 130 L86 112 L98 130', role: 'accent' },
    {
      d: 'M62 156 Q33 158 33 169 Q33 178 86 178 T139 169 Q139 158 110 156 M33 169 V180 Q36 190 86 190 T139 180 V169',
    },
  ],

  // The winged Going Merry rides the Knock Up Stream into the clouds (152).
  'skypiea': [
    {
      d: 'M5 46 Q1 26 19 29 Q27 10 46 20 Q62 4 77 19 M99 19 Q119 3 130 23 Q153 16 155 39',
    },
    ...moved(
      [
        { d: 'M36 81 H126 Q118 104 96 107 H64 Q45 105 36 81 Z M44 92 H118' },
        { d: 'M72 81 V27 L95 34 L72 40 M72 44 Q105 41 110 71 Q87 64 72 73 Z' },
        {
          d: 'M126 81 Q138 68 128 60 Q118 54 116 64 Q115 72 123 69 M49 81 Q35 57 8 56 Q17 78 36 81 M20 69 L35 71',
        },
      ],
      MERRY_TILT,
    ),
    {
      d: 'M19 101 Q39 119 58 111 C52 133 59 150 35 165 M102 104 Q124 108 146 86 M102 104 C110 124 98 144 128 165 M74 125 L70 151 M89 114 L93 139',
      role: 'accent',
    },
    {
      d: 'M18 127 l10 8 M137 121 l10 -12 M120 125 l5 -11 M38 134 l-3 -10',
      role: 'ambient',
    },
    ...SEA.slice(1),
  ],

  // Mock Town seen from the harbour: a two-storey tavern with its balcony
  // between two smaller houses, their tiled roofs in the tint, and a palm at
  // the end of the quay. Pirates put in here to spend their loot, and brawls
  // are an everyday thing (146). The tavern's side wall is hatched.
  'jaya': [
    { d: 'M12 150 V120 H40 V150 M22 150 V136 h8 V150' },
    { d: 'M8 120 L26 104 L44 120', role: 'accent' },
    { d: 'M54 150 V98 H102 V150 M72 150 V134 h12 V150' },
    { d: 'M48 98 L62 80 H94 L108 98', role: 'accent' },
    { d: 'M102 150 L110 144 V94 L108 98 M108 98 L114 92 L100 76 L94 80' },
    {
      d: 'M104 108 l4 -3 M104 120 l4 -3 M104 132 l4 -3 M104 144 l4 -3',
      role: 'ambient',
    },
    {
      d: 'M50 120 H106 M50 126 H106 M56 126 V120 M64 126 V120 M72 126 V120 M80 126 V120 M88 126 V120 M96 126 V120',
      role: 'soft',
    },
    { d: 'M62 104 v10 M78 104 v10 M94 104 v10', role: 'soft' },
    { d: 'M118 150 V118 H144 V150 M126 150 v-12 h8 v12' },
    { d: 'M114 118 L131 102 L148 118', role: 'accent' },
    { d: 'M44 104 L50 98 M108 84 L118 92 L124 98', role: 'soft' },
    { d: 'M154 150 C152 128 154 108 148 88' },
    {
      d: 'M148 88 q-14 -4 -22 8 M148 88 q-2 -14 -14 -18 M148 88 q12 -8 20 0 M148 88 q12 4 14 18',
      role: 'soft',
    },
    { d: 'M-4 150 H164', role: 'ambient', dashed: true },
    ...SEA.slice(1),
  ],
  // The air tube running down from his ship into the great bubble that lifts
  // the St. Briss off the bottom: he blows it with his own breath while his
  // crew hauls the wreck up (ch. 220, ep 144). The bubble is the accent; his
  // hull and the wreck's are hatched, and a few small bubbles rise. Lungs,
  // not a fruit.
  'masira': [
    { d: wave(66), role: 'ambient' },
    { d: 'M4 40 H58 C56 52 50 60 40 64 H12 C8 58 5 50 4 40 Z' },
    { d: 'M4 40 L10 34 H62 L58 40', role: 'soft' },
    { d: 'M6 56 l6 -6 M18 60 l8 -8 M32 60 l8 -8', role: 'ambient' },
    { d: 'M30 40 C30 30 42 28 46 38 C52 62 66 76 82 96' },
    { d: circle(96, 138, 44), role: 'accent' },
    { d: 'M62 150 C66 162 76 166 88 166 H114 C122 164 128 156 130 146 Z' },
    { d: 'M96 146 V112 L104 104 M78 146 V124', role: 'soft' },
    {
      d: 'M74 152 l4 8 M88 154 l4 8 M102 154 l4 8 M116 152 l4 8',
      role: 'ambient',
    },
    {
      d: `${circle(140, 84, 3)} ${circle(146, 70, 2)} ${circle(132, 96, 2)}`,
      role: 'soft',
    },
    { d: 'M-4 190 q40 -8 84 0 t84 0', role: 'ambient', dashed: true },
  ],

  // His microphone on its stand: a ball with a lattice grille, and the sound
  // going out of it. He roars into it to search the sea and to break ships
  // with his Havoc Sonar (147). The ball's far side is hatched.
  'shoujou': [
    { d: circle(64, 58, 22) },
    {
      d: 'M60.2 36.3 L84.7 65.5 M43.3 50.5 L67.8 79.7 M84.7 50.5 L60.2 79.7 M67.8 36.3 L43.3 65.5',
      role: 'soft',
    },
    { d: 'M52 77 L55 86 H73 L76 77' },
    { d: 'M76 70 l3 3 M70 76 l3 2 M81 61 l3 2', role: 'ambient' },
    { d: 'M62 86 V170 M66 86 V170' },
    { d: 'M58 124 h12 v6 h-12z', role: 'soft' },
    { d: ellipse(64, 172, 24, 6) },
    {
      d: 'M94 48 q8 10 0 20 M106 40 q14 18 0 36 M118 32 q20 26 0 52',
      role: 'accent',
    },
    shadow(64, 186, 30),
  ],

  // His flintlock laid on the bar counter beside the glass of the expensive
  // drink he orders for Luffy, just before he smashes Luffy's head into that
  // counter (ch. 224, ep. 146). He shoots Roshio with it in ch. 222; in the
  // anime (146) he shoots out the window. The counter's front is hatched. The
  // springs are left out: he first bounces on them at 150 (ch. 231).
  'bellamy': [
    { d: 'M0 140 L24 112 H164 M0 140 H164' },
    { d: 'M0 140 V188 M0 150 H164', role: 'soft' },
    {
      d: 'M12 160 l-6 10 M36 160 l-6 10 M60 160 l-6 10 M84 160 l-6 10 M108 160 l-6 10 M132 160 l-6 10 M156 160 l-6 10',
      role: 'ambient',
    },
    { d: 'M50 112 L116 98 L118 106 L52 121', role: 'accent' },
    { d: ellipse(117, 102, 2.4, 4.2) },
    { d: 'M70 108 l2 8 M96 102 l2 8', role: 'soft' },
    {
      d: 'M50 112 C40 114 30 120 20 128 C12 134 16 142 24 140 C34 136 44 128 54 124 L52 121',
    },
    { d: 'M44 114 C40 104 44 94 54 92 L56 98 C50 100 50 106 52 112' },
    { d: 'M58 122 q2 9 12 7 q2 -3 0 -9', role: 'soft' },
    { d: 'M26 130 l6 -6 M34 128 l6 -6', role: 'ambient' },
    { d: 'M126 118 L122 76 H148 L144 118 Z' },
    { d: 'M123 88 H147', role: 'soft' },
    { d: 'M140 82 l4 -4 M140 96 l5 -4 M140 110 l4 -3', role: 'ambient' },
    { d: 'M118 120 q15 5 32 0', role: 'ambient', dashed: true },
  ],

  // The castle he lives in, which is a plywood board: onion domes painted on
  // a flat front, its thin edge showing, and the small house standing behind
  // it. The Straw Hats see through it on arrival (148).
  'montblanc-cricket': [
    { d: 'M12 150 V92 H30 V108 H46 V80 H78 V108 H94 V92 H112 V150' },
    {
      d: 'M12 92 C6 82 16 74 21 64 C26 74 36 82 30 92 M46 80 C36 66 54 54 62 42 C70 54 88 66 78 80 M94 92 C88 82 98 74 103 64 C108 74 118 82 112 92',
      role: 'accent',
    },
    {
      d: 'M16 88 Q20 78 25 70 M54 76 Q60 62 68 48 M98 88 Q102 78 107 70',
      role: 'soft',
    },
    { d: 'M54 150 V130 a8 8 0 0 1 16 0 V150', role: 'soft' },
    { d: 'M18 116 v10 M24 116 v10 M100 116 v10 M106 116 v10', role: 'soft' },
    { d: 'M112 150 l5 -4 V89 l-5 3' },
    { d: 'M113 104 l3 -2 M113 118 l3 -2 M113 132 l3 -2', role: 'ambient' },
    { d: house(124, 24, 122, 106) },
    { d: 'M124 122 l10 -6 M126 136 l10 -6', role: 'ambient' },
    { d: 'M2 150 H158', role: 'ambient', dashed: true },
    ...SEA.slice(1),
  ],

  // Bandana, thick curls and a short beard at Mock Town (151). The tricorne
  // waits for Impel Down.
  'marshall-d-teach': [...TEACH_HEADSCARF, ...TEACH_BEARD, shadow(80, 188, 47)],

  // Spotted cap, bear ears, curls and the Bible at the meeting (151).
  'bartholomew-kuma': [
    ...KUMA_PORTRAIT,
    ...KUMA_BOOK,
    { d: 'M61 132L79 159L104 131L142 151L147 173H63' },
    { d: 'M81 160L81 172', role: 'soft' },
    shadow(80, 188, 47),
  ],

  // His gull cap, round spectacles and braided goatee at the meeting (151).
  'sengoku': [...SENGOKU_CAP, ...SENGOKU_GLASSES],

  // Episode 151. A close headscarf above the broad crescent moustache.
  'edward-newgate': WHITEBEARD,

  // Close crop, pointed sunglasses and a mantle of long feathers at the
  // meeting (151).
  'donquixote-doflamingo': [
    ...DOFLAMINGO_CROP,
    ...FLAMINGO_SHADES,
    {
      d: 'M70 175Q43 177 18 161L33 159Q11 151 5 127L24 140Q6 117 9 95L24 112Q15 85 25 68L32 83M90 175Q128 172 149 151L133 153Q154 142 154 115L139 130Q151 110 147 87L135 107Q142 81 134 63L125 80',
    },
    {
      d: 'M34 111Q26 128 53 153L49 130Q66 147 70 175M125 108Q131 128 107 151L110 129Q94 143 90 175',
    },
    {
      d: 'M18 111Q22 132 42 147M30 147L53 163M144 104Q133 137 117 144M127 149L110 162',
      role: 'soft',
    },
    { d: 'M63 133L81 169L99 131M66 150L74 171M95 149L87 171' },
    shadow(80, 188, 47),
  ],

  // The high tuft, stubble and open jacket on Whitebeard’s ship (316).
  'marco': [...MARCO_PORTRAIT, ...MARCO_LAPELS, shadow(80, 188, 47)],

  // His helmet in 3/4 with the visor raised and a spike on the crown, the dark
  // inside hatched, beside the lance he jousts with when he rides in to save
  // the crew from a masked attacker (153).
  'gan-fall': [
    ...GAN_FALL_LANCE_AND_HELMET,
    { d: 'M64 140 H148 L152 154 H60 Z' },
    shadow(104, 168, 50),
  ],

  // His Burn Bazooka lying in front of his shield, the flared exhaust as the
  // accent: he charges the Going Merry with both on the White Sea (153). The
  // shield's edge is hatched.
  'wyper': [
    { d: 'M58 22 H114 V92 L86 146 L58 92 Z' },
    { d: 'M114 22 l8 6 V94 L92 150 L86 146 M114 92 l8 2' },
    {
      d: 'M117 40 l3 2 M117 58 l3 2 M117 76 l3 2 M110 106 l4 2 M102 122 l4 2',
      role: 'ambient',
    },
    { d: 'M86 26 V140 M64 30 H108', role: 'soft' },
    { d: 'M24 150 H130 V166 H24 Z' },
    { d: ellipse(130, 158, 3.5, 8) },
    { d: 'M24 150 L8 142 V174 L24 166', role: 'accent' },
    { d: ellipse(8, 158, 3, 16), role: 'accent' },
    { d: 'M40 153 h22 v10 h-22 z', role: 'soft' },
    { d: 'M70 150 V142 H84 V150 M100 166 L104 178 H112 L108 166' },
    shadow(70, 188, 60),
  ],
  // His Burn Blade, a wooden grip with a Breath Dial shell at its end and the
  // blade of flame it throws as the accent, lying across his spear: he takes
  // both to Enel at ch. 264 (ep 173), later in the arc he opens in. A dial
  // weapon is no power. The grip's wrap is hatched.
  'kamakiri': [
    { d: 'M24 188 V26' },
    { d: 'M24 26 C18 18 19 10 24 2 C29 10 30 18 24 26 Z' },
    { d: 'M20 32 h8 M20 36 h8', role: 'soft' },
    { d: 'M40 176 L70 140 M46 181 L76 145 M40 176 L46 181' },
    { d: 'M48 168 l5 4 M55 160 l5 4 M62 152 l5 4', role: 'ambient' },
    { d: 'M70 140 C64 128 76 114 92 118 C98 126 92 142 76 145 Z' },
    { d: 'M76 132 c2 -5 9 -5 10 0 c0 4 -5 5 -6 2', role: 'soft' },
    {
      d: 'M90 118 C104 102 118 80 146 34 C134 66 122 90 98 128',
      role: 'accent',
    },
    { d: 'M97 120 C110 100 122 80 136 58', role: 'soft' },
    shadow(84, 190, 56),
  ],

  // Two flash guns, double-barrelled derringers, one behind the other: he is
  // cleaning one at the Shandia meeting (ch. 249, ep. 163). The black grip is
  // hatched. No flash: he first fires them at 165.
  'braham': [
    ...behindTheOther(BRAHAM_BARRELS),
    { d: 'M92 66 C98 74 102 84 102 94' },
    ...BRAHAM_BARRELS,
    { d: 'M112 128 C122 142 126 158 120 174 L100 178 C104 160 100 144 92 128' },
    { d: 'M78 96 v32 M90 96 v32', role: 'accent' },
    {
      d: 'M104 136 l10 -4 M106 148 l12 -4 M106 160 l12 -4 M104 170 l12 -4',
      role: 'ambient',
    },
    { d: 'M70 128 q4 14 18 12 q4 -4 2 -12', role: 'soft' },
    shadow(80, 190, 54),
  ],

  // His bazooka in 3/4, the wide muzzle as the accent, the barrel hatched
  // underneath: he carries it on his shoulder when the Shandia set off for
  // Upper Yard (ch. 251, ep. 164).
  'genbo': [
    { d: 'M24 150 L120 54 L138 72 L42 168 Z' },
    {
      d: 'M114 48 L144 78 M112 46 C120 38 136 40 146 50 C156 60 158 76 150 84 C144 90 128 88 118 78',
      role: 'accent',
    },
    { d: ellipse(132, 64, 12, 18), role: 'accent' },
    { d: 'M60 114 L78 132 M66 108 L84 126', role: 'soft' },
    {
      d: 'M40 154 l6 6 M52 142 l6 6 M88 106 l6 6 M100 94 l6 6 M112 82 l6 6',
      role: 'ambient',
    },
    { d: 'M24 150 C18 156 18 164 24 170 C30 176 38 176 42 168' },
    { d: 'M72 126 L84 150 H96 L84 124' },
    shadow(80, 188, 54),
  ],

  // Her long rifle in 3/4, lying down: a wooden stock with a dropped butt and
  // a long dark barrel ringed with bands, the wide band at the muzzle as the
  // accent. She first fires it at Holy (ch. 252, ep. 165). The stock's lower
  // face and the barrel's underside are hatched. No scope, no feather.
  'laki': [
    {
      d: 'M14.5 141.6 L75.1 108.6 L80.8 118.1 L57.3 133.3 C46.4 142.3 40 158.9 29.9 167.3 C23 159.8 17.9 151.2 14.5 141.6 Z',
    },
    {
      d: 'M14.5 141.6 L8.4 139.4 L60.6 111.6 L68 112.3 M8.4 139.4 C10.7 150.9 18.8 162.3 23.6 166.5 L29.9 167.3',
    },
    { d: 'M75.4 109.1 L145.7 66.8 M80 116.8 L150.3 74.5' },
    {
      d: 'M145.7 66.8 A2.2 4.5 -31 1 0 150.3 74.5 A2.2 4.5 -31 1 0 145.7 66.8',
    },
    {
      d: 'M129.5 74.8 C133.7 77 135.7 80.4 135.7 85.1 L142.5 81 C142.6 76.3 140.5 72.8 136.3 70.7 Z',
      role: 'accent',
    },
    {
      d: 'M80 105.1 C84 106.8 86 110.3 85.7 114.5 M104 90.7 C108 92.4 110 95.8 109.7 100.1',
      role: 'soft',
    },
    { d: 'M60.6 111.6 L55.8 107.4 L59.5 104' },
    {
      d: 'M54.1 135.8 C60.8 142.9 72.8 135.7 69.1 125.7 M60.7 131.3 L65 134.5',
    },
    {
      d: 'M32.3 157.7 L36.6 161 M37.6 151 L42.2 154.7 M42.9 144.3 L47.2 147.6 M91.9 105.5 L95.5 107.5 M99.7 100.9 L103.2 102.9 M115.9 91.1 L119.5 93.1 M123.7 86.5 L127.2 88.4',
      role: 'ambient',
    },
    shadow(84, 182, 62),
  ],

  // Her satchel set down with the flap over its mouth and the buckle on its
  // tab, the strap trailing on the ground, and Vearth spilling out of one
  // side: she fills the bag with soil on Upper Yard (163).
  'aisa': [
    { d: 'M44 106 C30 140 44 172 82 172 C120 172 134 140 120 106' },
    {
      d: 'M40 106 Q82 84 124 106 C120 124 102 136 82 138 C62 136 44 124 40 106 Z',
    },
    { d: 'M46 108 Q82 92 118 108', role: 'soft' },
    { d: 'M82 138 V146', role: 'soft' },
    { d: 'M76 146 h12 v10 h-12z M82 146 v10', role: 'accent' },
    { d: 'M120 106 C140 104 150 122 146 140 C142 160 128 174 108 178' },
    { d: 'M140 150 l9 4 l-4 9 l-9 -4z', role: 'accent' },
    { d: 'M110 148 l7 -4 M106 160 l7 -4 M96 168 l7 -4', role: 'ambient' },
    { d: 'M42 112 q-12 4 -14 18 q-1 8 -6 14', role: 'soft' },
    {
      d: dots([
        [14, 152],
        [22, 160],
        [12, 166],
      ]),
      role: 'ambient',
    },
    { d: 'M4 184 q6 -16 20 -12 q8 -8 18 2 q6 4 6 10', role: 'soft' },
    shadow(84, 182, 40),
  ],

  // Her harp, the strings soft and the base hatched, and the Tone Dial she uses
  // to show the crew what dials do: she is playing the harp on Angel Beach when
  // they arrive (154).
  'conis': [
    { d: 'M38 160 C32 120 34 70 46 30 C50 22 58 22 60 30' },
    { d: 'M44 160 C38 120 40 72 52 34', role: 'soft' },
    {
      d: 'M60 30 C72 34 90 50 108 74 C120 90 124 104 122 112 L118 116',
      role: 'accent',
    },
    { d: 'M38 160 H60 L118 116 L122 124 L64 166 H42 Z' },
    {
      d: 'M50 38 V158 M60 44 V156 M70 50 V148 M80 58 V141 M90 66 V133 M100 76 V126 M110 88 V119',
      role: 'soft',
    },
    {
      d: 'M62 160 l6 -4 M78 150 l6 -4 M94 138 l6 -4 M108 128 l6 -4',
      role: 'ambient',
    },
    {
      d: 'M120 178 C114 164 124 150 140 150 C152 150 158 162 152 172 C148 180 132 182 120 178 Z',
    },
    {
      d: 'M140 150 C134 156 134 166 142 168 C148 168 148 160 142 160',
      role: 'soft',
    },
    { d: 'M140 150 l4 -8' },
    shadow(84, 188, 62),
  ],

  // His Waver in 3/4, the handlebars up front and the dial shell at its stern
  // as the accent: he rides it up the beach to meet the crew (154). The hull's
  // underside is hatched. The dial goes out when Enel's lightning takes him
  // at 178, and the Waver climbs back up a cloud road at 193, in
  // `skypieaRedrawn`.
  'pagaya': [...PAGAYA_WAVER, ...PAGAYA_SEA],

  // Upper Yard (167). The skullcap and long earlobes framed by four drums.
  'enel': [
    { d: 'M38 90Q31 34 80 34Q129 34 122 90Q80 78 38 90Z' },
    { d: 'M40 77Q80 65 120 77M68 39Q53 51 53 69', role: 'soft' },
    { d: 'M45 95L56 129L80 146L104 129L115 95' },
    {
      d: 'M38 89C14 79 38 140 31 164Q42 178 46 163L38 89ZM122 89C146 79 122 140 129 164Q118 178 114 163L122 89Z',
      role: 'accent',
    },
    { d: `${circle(38, 171, 10)} ${circle(122, 171, 10)}` },
    {
      d: `${circle(23, 51, 17)} ${circle(137, 51, 17)} ${circle(53, 21, 15)} ${circle(107, 21, 15)}`,
    },
    {
      d: `${circle(23, 51, 12)} ${circle(137, 51, 12)} ${circle(53, 21, 10)} ${circle(107, 21, 10)}`,
      role: 'soft',
    },
    { d: 'M33 37L41 31M68 21H92M119 31L127 37M23 68L25 84M137 68L135 84' },
  ],

  // A beach made of cloud, two palm trees on it and a house on the rise behind.
  // A hole in the sea cloud where it stood from 190, in `skypieaRedrawn`.
  'angel-island': [
    {
      d: 'M-4 138 q10 -12 22 -4 q10 -12 24 -2 q12 -12 26 -2 q12 -12 26 -2 q12 -12 26 -2 q10 -10 22 -2 q8 -6 14 0',
      role: 'accent',
    },
    {
      d: 'M52 96 q8 -12 20 -6 q10 -12 22 -2 q10 -10 20 0 q8 -4 12 4',
      role: 'soft',
    },
    { d: 'M72 90 V74 h26 V90 M68 74 q17 -20 34 0' },
    { d: 'M82 90 v-9 h6 v9', role: 'soft' },
    { d: 'M36 134 C32 110 36 84 46 62' },
    {
      d: 'M46 62 q-16 -6 -30 6 M46 62 q-4 -16 -20 -22 M46 62 q12 -14 30 -10 M46 62 q18 0 26 18',
    },
    { d: 'M128 132 C132 114 130 96 122 82' },
    {
      d: 'M122 82 q-14 -4 -24 8 M122 82 q2 -14 -10 -22 M122 82 q12 -10 26 -2 M122 82 q14 2 16 16',
    },
    ...SEA,
  ],

  // Three of his surprise balls, the same plain cloud spheres, the nearest
  // bursting open in a blast: Sanji kicks one out of the way and it
  // explodes in their faces (160). Their far sides are hatched.
  'satori': [
    { d: circle(120, 42, 16) },
    { d: 'M126 52 l5 -4 M118 55 l5 -4', role: 'ambient' },
    { d: circle(124, 104, 22) },
    { d: 'M132 118 l6 -5 M122 122 l6 -5 M140 109 l4 -4', role: 'ambient' },
    { d: 'M28 136 a34 34 0 0 0 68 0' },
    { d: 'M28 136 l8 -7 l7 6 l8 -8 l8 6 l7 -7 l8 7 l7 -6 l9 9' },
    {
      d: 'M62 120 V90 M48 124 L32 102 M76 124 L92 102 M40 130 L18 120 M84 130 L106 120',
      role: 'accent',
    },
    {
      d: 'M38 100 q4 -8 12 -6 M78 92 q8 -2 10 6 M22 108 q-2 -6 2 -10',
      role: 'soft',
    },
    { d: 'M72 162 l6 -5 M82 154 l6 -5 M88 144 l6 -5', role: 'ambient' },
    shadow(62, 184, 34),
  ],

  // His Heat Javelin: a wooden shaft, a conical guard, and a long tapering
  // head that a Heat Dial turns red hot, the air shimmering over it. He sets
  // the Going Merry alight with it (162). The head's far side is hatched.
  'shura': [
    { d: 'M26 176.5 L61 127.8 M30 179.5 L65 130.7' },
    { d: 'M26 176.5 L30 179.5' },
    { d: 'M37.3 165 L56 139', role: 'soft' },
    { d: 'M58.9 126.3 L61.7 103.7 M67.1 132.2 L87.7 122.3' },
    { d: 'M61.7 103.7 a16 5 35.7 1 0 26 18.7 a16 5 35.7 1 0 -26 -18.7' },
    { d: 'M65.5 105.2 L140 22 L85 119.2', role: 'accent' },
    {
      d: 'M94.3 102.5 L86.4 101.7 M103.3 86.8 L96.4 86.8 M112.2 71 L106.4 71.8 M121.1 55.3 L116.5 56.9',
      role: 'ambient',
    },
    { d: 'M80.6 109.9 L134.6 30.4', role: 'soft' },
    {
      d: 'M63.8 90.4 q-1.1 -7 5.8 -8.1 t5.8 -8.1 t5.8 -8.1 M80.2 72.7 q-1.1 -7 5.8 -8.1 t5.8 -8.1 t5.8 -8.1 M97.5 55.5 q-1.1 -7 5.8 -8.1 t5.8 -8.1 t5.8 -8.1',
      role: 'soft',
    },
    shadow(80, 188, 44),
  ],
  // His wide white cloth belt as he wears it, round an empty waist in 3/4,
  // the red disc at the front as the accent, the inside of the far side
  // hatched and the cloth creased: he wears it from his first panel with the
  // priests (ch. 241, ep 155) and when he fights the Shandia raid (166).
  'gedatsu': [
    {
      d: 'M18 100 C18 84 46 72 80 72 C114 72 142 84 142 100 C142 116 114 128 80 128 C46 128 18 116 18 100 Z',
    },
    {
      d: 'M18 100 C16 108 18 116 20 122 C24 136 50 146 80 146 C110 146 136 136 140 122 C142 116 144 108 142 100',
    },
    {
      d: 'M36 92 l-4 7 M50 85 l-3 8 M64 81 l-2 8 M80 80 v8 M96 81 l2 8 M110 85 l3 8 M124 92 l4 7',
      role: 'ambient',
    },
    {
      d: 'M34 120 C36 128 40 134 44 138 M126 120 C124 128 120 134 116 138 M108 126 C108 134 106 140 104 144 M52 128 C52 134 54 140 56 144',
      role: 'soft',
    },
    { d: circle(80, 137, 7), role: 'accent' },
    shadow(80, 168, 58),
  ],

  // His sword, the Eisen Whip, with its round pommel as the accent, and
  // its plain white scabbard beside it; the grip is hatched. He fights the
  // Shandia with it at 165. The shapes it takes come later.
  'ohm': [
    {
      d: 'M30 160 C22 154 22 144 30 140 C36 136 44 140 44 148 C44 154 38 156 34 152 C32 148 36 146 38 148',
      role: 'accent',
    },
    { d: 'M40 142 L62 120 M46 148 L68 126' },
    { d: 'M46 138 l6 6 M52 132 l6 6 M58 126 l6 6', role: 'ambient' },
    { d: ellipse(66, 124, 6, 13), transform: 'rotate(45 66 124)' },
    {
      d: 'M70 120 L142 48 C146 42 150 38 154 36 C154 42 150 48 146 52 L74 124 Z',
    },
    { d: 'M72 122 L146 50', role: 'soft' },
    { d: 'M60 176 L148 88 L154 94 L66 182 Z' },
    { d: 'M148 88 l4 -2 l4 4 l-2 4 M64 170 l6 6', role: 'soft' },
    shadow(88, 190, 56),
  ],

  // His logbook open on the desk, lines of writing in it and the quill still
  // on the page: he is writing in it during the storm when he first hears
  // the bell (187). The pages' fall into the gutter is hatched.
  'montblanc-noland': [
    { d: 'M76 152 C60 142 36 142 14 150 L24 98 C44 92 62 94 76 104' },
    { d: 'M76 152 C92 142 114 142 136 150 L128 98 C110 92 90 94 76 104' },
    { d: 'M76 104 V152' },
    { d: 'M14 150 l-2 6 C36 150 58 150 76 158 C94 150 116 150 138 156 l-2 -6' },
    {
      d: 'M30 108 q4 -2 8 0 t8 0 t8 0 t8 0 M28 118 q4 -2 8 0 t8 0 t8 0 t8 0 M26 128 q4 -2 8 0 t8 0 t8 0 t8 0 M24 138 q4 -2 8 0 t8 0 t8 0',
      role: 'soft',
    },
    {
      d: 'M86 108 q4 -2 8 0 t8 0 t8 0 t8 0 M88 118 q4 -2 8 0 t8 0',
      role: 'soft',
    },
    { d: 'M70 106 l4 6 M70 120 l4 6 M70 134 l4 6', role: 'ambient' },
    { d: 'M106 120 L138 40' },
    {
      d: 'M138 40 C148 56 142 80 124 92 M138 40 C128 50 118 70 116 96',
      role: 'accent',
    },
    { d: 'M134 58 l-8 6 M130 70 l-8 6', role: 'soft' },
    shadow(76, 170, 62),
  ],

  // The ball-shaped anchor on its chain that he throws at a fleeing ship, and
  // the spear he runs Noland through from behind with (187). The ball's
  // underside is hatched.
  'kalgara': [
    { d: circle(96, 136, 40) },
    {
      d: 'M72 166 C88 178 116 176 130 156 M84 172 l6 -8 M96 176 l4 -10 M108 174 l3 -10 M120 168 l2 -10 M128 158 l-2 -8',
      role: 'ambient',
    },
    { d: 'M70 112 C80 102 96 98 108 100', role: 'soft' },
    { d: 'M89 97 a7 7 0 0 1 14 0' },
    {
      d: `${ellipse(98, 82, 4, 8)} ${ellipse(106, 54, 4, 8)} ${ellipse(114, 26, 4, 8)} ${ellipse(122, -2, 4, 8)} M96 92 L94 98 M101 70 L103 64 M109 42 L111 36 M117 14 L119 8`,
      role: 'accent',
    },
    { d: 'M26 186 L48 26 M32 186 L54 26' },
    { d: 'M48 26 L52 2 L58 28 C56 34 50 34 48 26 Z' },
    { d: 'M46 40 h10 M45 46 h10', role: 'soft' },
    shadow(96, 186, 46),
  ],
  // His headband tied in a loop, his Jolly Roger, a hanged man, repeated
  // along it with the middle one as the accent, the knot's ends trailing,
  // and the winning hand of cards beside it: he wins it against Bellamy in a
  // Mock Town bar (ch. 222, ep 146). The inside of the band is hatched.
  'roshio': [
    { d: ellipse(70, 100, 58, 30) },
    { d: 'M12 100 V112 a58 30 0 0 0 116 0 V100' },
    {
      d: 'M30 88 l-3 6 M44 80 l-2 7 M58 76 l-1 7 M72 75 v7 M86 76 l1 7 M100 79 l2 7 M112 86 l3 6',
      role: 'ambient',
    },
    { d: HANGED_MAN, role: 'accent' },
    { d: HANGED_MAN, role: 'soft', transform: 'translate(-28 -5)' },
    { d: HANGED_MAN, role: 'soft', transform: 'translate(28 -5)' },
    { d: 'M124 116 l10 -4 l3 9 l-10 4 Z' },
    {
      d: 'M136 116 C144 126 146 138 142 152 M137 121 C150 126 156 138 156 150',
    },
    {
      d: 'M78 172 L86 150 L104 156 L96 178 Z M92 176 L108 156 L124 166 L108 186 Z',
    },
    { d: 'M110 172 l3 3 l-3 3 l-3 -3 z', role: 'soft' },
    shadow(76, 192, 56),
  ],
  // His big knife, a kukri whose blade bends forward, the flat hatched where it
  // turns away, and the money he drops at the Straw Hats' feet so they can buy
  // decent clothes (146). No spin: his Big Chop comes at 150.
  'sarquiss': [
    {
      d: 'M56 140 C72 112 92 90 116 74 C126 66 134 56 138 40 C146 58 144 84 132 100 C116 120 92 136 66 150 Z',
      role: 'accent',
    },
    { d: 'M62 144 C80 118 100 98 124 80 C132 72 136 62 138 48', role: 'soft' },
    {
      d: 'M120 92 l6 6 M108 104 l6 6 M96 114 l5 6 M84 124 l5 6',
      role: 'ambient',
    },
    { d: 'M48 134 L74 154' },
    { d: 'M56 146 L36 172 M64 152 L44 178 M36 172 q2 8 8 6' },
    { d: 'M48 156 l7 5 M42 164 l7 5', role: 'soft' },
    { d: 'M94 166 L128 158 L134 174 L100 182 Z' },
    { d: 'M100 168 L124 162 L128 172 L104 178 Z', role: 'soft' },
    { d: 'M112 156 L142 146 L148 162 L136 166' },
    shadow(84, 188, 56),
  ],
  // Shanks's letter torn in two, as Whitebeard rips it up without reading it,
  // over the sabre Rockstar wears at his hip (151). The tear is the accent.
  'rockstar': [
    { d: 'M18 70 L66 58 L70 72 L62 82 L70 94 L64 106 L26 116 Z' },
    { d: 'M18 70 l-2 4 L24 120 L26 116', role: 'soft' },
    { d: 'M86 54 L134 42 L142 88 L96 100 L102 86 L94 76 L100 64 Z' },
    { d: 'M134 42 l4 -2 L146 86 L142 88', role: 'soft' },
    {
      d: 'M66 58 L70 72 L62 82 L70 94 L64 106 M86 54 L100 64 L94 76 L102 86 L96 100',
      role: 'accent',
    },
    {
      d: 'M28 80 H56 M30 90 H54 M32 100 H52 M102 62 H126 M106 72 H130 M108 82 H128',
      role: 'soft',
    },
    { d: 'M44 150 C76 140 116 136 152 140 C120 146 82 152 46 160 Z' },
    { d: 'M50 154 C80 146 112 142 140 141', role: 'soft' },
    { d: 'M44 150 L40 140 M46 160 L48 170' },
    { d: 'M42 155 L20 158 M22 152 C12 152 10 162 18 164 L22 158' },
    { d: 'M40 140 C30 132 16 136 14 148 C14 156 18 160 22 158' },
    shadow(80, 182, 62),
  ],
  // Pierre as he flies in his horse form, side on with no eye drawn: a horse
  // with a bird's wings and a saddle girthed on, spotted all over. He eats
  // the Horse-Horse Fruit and shows it the day he is met (153). The belly is
  // hatched.
  'pierre': [
    {
      d: 'M42 106 C60 98 92 98 104 100 C112 90 118 76 124 64 C128 56 136 54 142 58 L154 76 C156 82 150 84 146 82 L134 76 C128 86 124 100 118 112 C110 128 70 132 52 128 C40 124 36 114 42 106 Z',
    },
    { d: 'M134 58 l2 -10 l4 10' },
    { d: 'M124 66 q-6 8 -4 18 M120 78 q-6 8 -4 16', role: 'soft' },
    {
      d: 'M112 122 C120 128 124 134 120 144 M100 126 C104 134 106 142 100 150',
    },
    { d: 'M58 128 C50 136 42 140 32 138 M48 125 C40 132 30 132 22 128' },
    { d: 'M42 108 C26 106 18 118 6 122 C16 110 24 100 40 102' },
    { d: 'M104 98 C106 76 114 58 128 44', role: 'soft' },
    {
      d: 'M92 100 C80 72 64 50 40 36 C50 36 58 38 64 42 C62 36 64 34 68 34 C74 38 78 42 82 48 C82 40 84 36 88 34 C96 48 104 70 104 98',
    },
    { d: 'M66 46 q8 8 14 20 M86 42 q6 14 8 30', role: 'soft' },
    { d: 'M62 102 q12 -8 24 0 M70 102 V128', role: 'soft' },
    {
      d: 'M60 128 l4 -6 M74 130 l4 -6 M88 128 l4 -6 M102 122 l4 -6',
      role: 'ambient',
    },
    {
      d: `${circle(54, 114, 3)} ${circle(78, 114, 3)} ${circle(96, 110, 3)} ${circle(112, 100, 3)} ${circle(66, 120, 3)}`,
      role: 'accent',
    },
    shadow(80, 178, 50),
  ],
  // Su side on, standing, with no eye drawn and her long tail curled up behind
  // her as the accent: the cloud fox who comes to look the crew over on Angel
  // Beach (154).
  'su': [
    {
      d: 'M58 110 C70 100 104 100 116 110 C124 118 122 136 112 144 H64 C52 140 50 120 58 110 Z',
    },
    {
      d: 'M60 108 C58 96 54 88 48 84 L52 66 L42 80 L36 70 L34 86 C28 88 20 92 10 98 C8 102 12 106 18 106 C30 106 42 112 50 122',
    },
    { d: 'M40 84 C44 90 46 96 46 104', role: 'soft' },
    { d: 'M64 144 V170 M74 144 V172 M102 144 V172 M112 144 V170' },
    {
      d: 'M118 120 C140 116 152 98 146 80 C142 66 128 64 124 74 C120 84 130 90 136 84',
      role: 'accent',
    },
    {
      d: 'M136 70 C132 74 132 80 136 84 M144 76 C140 78 138 82 138 86',
      role: 'soft',
    },
    { d: 'M66 116 q6 -6 12 0 q6 -6 12 0 q6 -6 12 0', role: 'soft' },
    shadow(80, 180, 46),
  ],
  // Giant Jack, the beanstalk at the island's heart, climbing out of the
  // frame between two of the forest's giant trunks, its stalk twisting, a few
  // leaves out to the sides and the cloud the God's Shrine sits on round it:
  // first seen at ch. 249 (ep 163), later in the arc the island opens in. It
  // lies toppled across the trunks from 191, in `skypieaRedrawn`.
  'upper-yard': [
    ...UPPER_YARD_FOREST,
    {
      d: 'M68 148 C64 124 76 104 72 80 C68 56 78 30 74 -4 M92 148 C88 124 100 104 96 80 C92 56 102 30 98 -4',
      role: 'accent',
    },
    {
      d: 'M68 132 q12 -2 22 -14 M72 100 q12 -2 24 -12 M70 70 q12 -2 24 -10 M76 38 q12 -2 24 -12 M76 12 q12 -2 22 -10',
      role: 'soft',
    },
    {
      d: 'M96 110 q14 -2 18 -12 q-12 -2 -18 8 M71 74 q-14 -2 -18 -12 q12 -2 18 8 M99 50 q12 0 16 -10 q-12 -2 -16 6',
      role: 'soft',
    },
    {
      d: 'M46 44 q4 -8 12 -6 q6 -6 14 0 M98 36 q8 -6 16 0 q8 -2 10 6',
      role: 'soft',
    },
  ],
  // His caped overcoat, the cape over the shoulders that marks him as the
  // captain, standing empty with a White Beret's beret on the collar, the
  // band as the accent and the coat's far side hatched: he comes up Angel
  // Beach in it at ch. 241 (ep 155) and reads the crew their fines (156).
  'mckinley': [
    {
      d: 'M58 76 C48 78 42 84 40 94 L32 170 H128 L120 94 C118 84 112 78 102 76',
    },
    {
      d: 'M60 74 C42 78 30 92 26 112 C42 118 60 116 80 114 C100 116 118 118 134 112 C130 92 118 78 100 74',
    },
    {
      d: 'M74 80 L70 170 M86 80 L90 170 M64 72 L72 84 L80 76 L88 84 L96 72',
      role: 'soft',
    },
    {
      d: 'M112 122 l6 -4 M114 136 l6 -4 M114 150 l6 -4 M114 164 l6 -4',
      role: 'ambient',
    },
    {
      d: 'M52 58 C50 46 64 38 82 38 C100 38 112 46 110 56 C108 64 96 66 80 66 C64 66 54 64 52 58 Z',
    },
    { d: 'M60 63 C60 70 68 74 80 74 C92 74 102 70 102 63' },
    { d: 'M60 63 C70 60 92 60 102 63', role: 'accent' },
    { d: 'M80 38 l1 -6 h4' },
    {
      d: 'M-4 182 q10 -12 26 -6 q10 -14 30 -6 q12 -12 30 -4 q14 -12 32 -2 q12 -10 26 0 q8 -4 24 4',
      role: 'soft',
    },
    shadow(80, 174, 52),
  ],
  // The Ten-Fold Axe: a black sash with ten axe dials sewn along it, stretched
  // wide the way he holds it out in front of him, its cloth hatched. He brings
  // it down on Genbo (ch. 261, ep. 171).
  'yama': [
    { d: 'M16 80 C52 98 104 98 136 84 L140 112 C104 128 50 128 14 108 Z' },
    { d: 'M136 84 C144 80 150 84 152 92 L156 116 C152 110 146 108 140 112' },
    {
      d: 'M16 80 C8 76 4 70 6 64 M14 108 C6 112 4 120 8 126 M152 92 C158 92 160 86 158 80 M156 116 C162 118 162 126 158 130',
      role: 'soft',
    },
    {
      d: 'M20 108 l6 -22 M36 114 l6 -24 M52 118 l6 -24 M68 120 l6 -24 M84 120 l6 -24 M100 118 l6 -24 M116 116 l6 -24 M130 112 l6 -22 M144 108 l6 -16',
      role: 'ambient',
    },
    {
      d: 'M26 98 l-5 -8 a6 6 0 0 1 10 0 z M37 102 l-5 -8 a6 6 0 0 1 10 0 z M48 105 l-5 -8 a6 6 0 0 1 10 0 z M59 107 l-5 -8 a6 6 0 0 1 10 0 z M70 108 l-5 -8 a6 6 0 0 1 10 0 z',
      role: 'accent',
    },
    {
      d: 'M81 108 l-5 -8 a6 6 0 0 1 10 0 z M92 107 l-5 -8 a6 6 0 0 1 10 0 z M103 106 l-5 -8 a6 6 0 0 1 10 0 z M114 104 l-5 -8 a6 6 0 0 1 10 0 z M125 101 l-5 -8 a6 6 0 0 1 10 0 z',
      role: 'accent',
    },
    shadow(80, 150, 64),
  ],
  // Fuza side on in flight with no eye drawn, fire breathing out of its beak as
  // the accent: Shura's bird sets the Going Merry alight (162) and spits flames
  // at the Shandia (165). The belly is hatched.
  'fuza': [
    {
      d: 'M38 106 C54 94 84 92 104 100 C114 104 120 112 120 120 C108 126 84 128 64 124 C50 120 40 116 38 106 Z',
    },
    {
      d: 'M62 100 C54 70 38 44 12 24 C38 28 58 40 70 56 C74 44 80 34 88 26 C92 50 92 76 86 98',
    },
    { d: 'M28 38 l8 14 M42 44 l6 12 M54 52 l4 12 M80 42 l2 14', role: 'soft' },
    {
      d: 'M104 100 C108 90 112 82 118 78 C124 74 132 74 138 78 C144 82 146 88 144 94 L136 92 C132 92 128 96 128 100 C126 106 122 112 120 120',
    },
    {
      d: 'M104 100 C110 96 116 92 120 84 M110 108 C116 102 122 100 128 100',
      role: 'soft',
    },
    { d: 'M144 94 C150 98 150 104 144 106 L136 92' },
    {
      d: 'M146 98 C158 102 154 116 162 126 C150 122 146 112 150 104 C140 112 146 124 138 132',
      role: 'accent',
    },
    { d: 'M38 106 L14 108 L2 122 L22 118 L8 134 L34 120' },
    {
      d: 'M70 124 l-4 18 l-6 4 M66 142 l4 4 M88 126 l-2 18 l-6 4 M84 144 l4 4',
      role: 'soft',
    },
    {
      d: 'M58 118 l6 -8 M72 122 l6 -8 M86 122 l6 -8 M100 120 l6 -8',
      role: 'ambient',
    },
    shadow(80, 182, 46),
  ],
  // Holy sitting side on, with no eye, nose or tongue drawn, his hanging ear
  // as the accent: the huge dog stays at Ohm's side as Ohm senses the
  // raid (164, ch 251). No collar, as the manga draws none. His back is
  // hatched.
  'holy': [
    {
      d: 'M63.9 111.3 C57 134.3 59.3 155 66.2 171.1 H84.6 M82.3 134.3 C84.6 150.4 84.6 161.9 91.5 171.1 H107.6 C126 168.8 137.5 148.1 132.9 122.8 C128.3 97.5 107.6 86 89.2 88.3 C80 90.6 73.1 95.2 70.8 99.8',
    },
    {
      d: 'M68.5 102.1 C50.1 102.1 36.3 90.6 36.3 72.2 C36.3 51.5 54.7 40 73.1 44.6 C89.2 49.2 96.1 65.3 91.5 79.1',
    },
    {
      d: 'M38.6 67.6 C27.1 67.6 13.3 72.2 13.3 83.7 C13.3 92.9 24.8 95.2 38.6 90.6',
    },
    {
      d: 'M75.4 44.6 C89.2 51.5 91.5 72.2 86.9 90.6 C82.3 99.8 73.1 97.5 73.1 86 C73.1 72.2 70.8 56.1 75.4 44.6 Z',
      role: 'accent',
    },
    { d: 'M105.3 122.8 C116.8 129.7 121.4 148.1 114.5 166.5', role: 'soft' },
    { d: 'M132.9 157.3 C144.4 159.6 149 168.8 142.1 178' },
    {
      d: 'M116.8 97.5 l9.2 9.2 M123.7 92.9 l9.2 13.8 M130.6 106.7 l4.6 6.9',
      role: 'ambient',
    },
    shadow(84, 184, 52),
  ],
  // The chief's staff, its carved tip seen edge-on, hung with white fur and
  // feathers, standing beside the Poneglyph he told the children their people
  // died defending (181). The stone's far side is hatched; its inscription is
  // soft rows, no letters.
  'shandia-chief': [
    { d: 'M52 186 V40 M58 186 V40' },
    { d: 'M48 40 C46 26 50 14 55 10 C60 14 64 26 62 40 Z' },
    {
      d: 'M44 42 C40 54 44 64 50 66 C52 74 60 74 62 66 C70 64 72 54 68 42 Z',
      role: 'soft',
    },
    {
      d: 'M46 50 q4 4 8 0 q4 4 8 0 q4 4 6 0 M48 58 q4 4 8 0 q4 4 8 0',
      role: 'soft',
    },
    {
      d: 'M48 66 C40 78 36 92 38 104 C44 94 46 84 50 74 M62 66 C70 78 74 90 72 102 C66 92 64 82 60 72 M55 70 C54 84 56 96 54 110 C50 98 50 84 52 70',
      role: 'accent',
    },
    { d: 'M42 92 l4 -6 M68 90 l-4 -6 M53 96 l2 -6', role: 'soft' },
    {
      d: 'M86 104 L104 92 H152 V170 L134 182 H86 Z M86 104 H134 V182 M134 104 L152 92',
    },
    {
      d: 'M138 112 l10 -8 M138 126 l10 -8 M138 140 l10 -8 M138 154 l10 -8 M138 168 l10 -8',
      role: 'ambient',
    },
    {
      d: 'M94 118 q6 -4 12 0 t12 0 t12 0 M94 132 q6 -4 12 0 t12 0 t12 0 M94 146 q6 -4 12 0 t12 0 t12 0 M94 160 q6 -4 12 0 t12 0',
      role: 'soft',
    },
    shadow(96, 190, 64),
  ],
  // His white cap with its upside-down U marks as the accent, and the rock he
  // scrapes his arm with in the rain, trying to get the tree fever's stains off
  // (187). The cap's far side is hatched.
  'seto': [
    { d: 'M32 122 C28 82 52 60 82 60 C112 60 134 82 130 122' },
    { d: 'M28 122 C28 112 132 112 134 122 V138 C134 146 28 146 28 138 Z' },
    {
      d: 'M44 136 v-10 a5 5 0 0 1 10 0 v10 M64 140 v-10 a5 5 0 0 1 10 0 v10 M86 140 v-10 a5 5 0 0 1 10 0 v10 M108 136 v-10 a5 5 0 0 1 10 0 v10',
      role: 'accent',
    },
    {
      d: 'M110 74 l-6 8 M120 86 l-8 10 M126 100 l-8 10 M130 112 l-6 6',
      role: 'ambient',
    },
    { d: 'M48 80 C62 70 82 68 98 72', role: 'soft' },
    { d: 'M106 182 L112 164 L130 156 L148 166 L144 182 Z' },
    { d: 'M112 164 L126 172 L144 182 M126 172 L130 156', role: 'soft' },
    {
      d: 'M20 30 l-4 12 M48 18 l-4 12 M84 26 l-4 12 M118 16 l-4 12 M146 32 l-4 12 M30 156 l-4 12',
      role: 'ambient',
      dashed: true,
    },
    shadow(80, 186, 56),
  ],
  // The sacrificial altar standing in the sea, a stone slab on a wider step,
  // the ropes she was tied down with lying loose across it as the accent:
  // Noland climbs up and frees her (187). The far faces are hatched.
  'mousse': [
    { d: 'M40 98 L58 88 H130 L112 98 Z' },
    { d: 'M40 98 V120 H112 V98 M112 120 L130 110 V88' },
    { d: 'M114 106 l12 -8 M114 116 l12 -8', role: 'ambient' },
    {
      d: 'M18 120 H140 L152 112 M18 120 V146 H140 V120 M140 146 L152 138 V112 M18 120 L34 112 H40 M130 112 H152',
    },
    { d: 'M142 128 l8 -6 M142 140 l8 -6', role: 'ambient' },
    { d: 'M18 132 H140', role: 'soft' },
    { d: 'M58 92 C64 98 60 106 54 112 C50 118 52 124 58 128', role: 'accent' },
    {
      d: 'M98 90 C106 94 112 102 110 112 C108 120 104 124 98 128',
      role: 'accent',
    },
    { d: 'M72 94 C80 88 88 96 94 90', role: 'accent' },
    { d: 'M2 152 q8 -6 18 -2 M136 152 q10 -6 24 -2', role: 'ambient' },
    ...SEA.slice(1),
  ],
  // Nola side on with no eye drawn, rising out of her own coils, the dark
  // stripes along her back as the accent and the fringe of hair down her sides
  // in soft: the giant snake of Upper Yard (189).
  'nola': [
    {
      d: 'M8 170 C20 186 60 188 92 176 C120 166 136 150 132 132 C128 112 104 108 92 118 C82 126 88 140 100 140',
    },
    {
      d: 'M20 160 C34 172 64 172 90 162 C112 154 122 142 120 132 C118 122 106 120 100 126',
    },
    { d: 'M8 170 C6 166 10 160 20 160' },
    {
      d: 'M100 140 C112 140 118 128 112 116 C104 98 82 88 72 70 C64 56 70 40 84 34 C96 30 108 36 112 44',
    },
    {
      d: 'M100 126 C100 118 94 110 84 104 C66 94 54 80 56 62 C58 44 70 30 86 26 C104 22 120 30 126 42',
    },
    {
      d: 'M126 42 C136 38 148 40 152 46 C154 52 148 56 140 56 L116 50 L112 44',
    },
    {
      d: 'M66 46 l10 6 M58 64 l12 2 M62 82 l12 -2 M80 98 l10 -6 M98 112 l10 -8 M112 136 l8 -8 M92 162 l4 -10 M60 172 l2 -10 M34 168 l-2 -10',
      role: 'accent',
    },
    {
      d: 'M50 64 l-8 0 M52 82 l-8 4 M64 98 l-6 6 M84 112 l-4 8 M134 132 l8 0 M132 146 l8 4',
      role: 'soft',
    },
    {
      d: 'M152 48 C158 44 162 46 166 40 M148 56 C154 60 158 66 164 66',
      role: 'soft',
    },
    shadow(76, 192, 66),
  ],
} satisfies Drawings

/**
 * The paw-shaped bubble of air itself, its pad and four toes: Bonney's
 * drawing borrows it for her father in `summit-war.ts`.
 */
export const KUMA_PAW_BUBBLE: Stroke = {
  d: `${ellipse(128, 62, 16, 12)} ${circle(108, 42, 5)} ${circle(121, 34, 5)} ${circle(136, 34, 5)} ${circle(149, 42, 5)}`,
  role: 'accent',
}

/**
 * The God's mantle folded under Gan Fall's helmet, white and gold, its
 * front hem the red meander border as the accent and its far side hatched,
 * in place of the plinth: from 158 (ch. 244), when he is named the former
 * God.
 */
const GAN_FALL_MANTLE: Stroke[] = [
  { d: 'M50 150 L60 140 H158 L152 150 Z' },
  { d: 'M50 150 V170 H152 V150 M152 170 L158 160 V140' },
  { d: 'M153 162 l4 -4 M153 154 l4 -4', role: 'ambient' },
  { d: 'M50 158 H152', role: 'soft' },
  {
    d: 'M54 168 V161 H60 V165 H57 V163 M64 168 V161 H70 V165 H67 V163 M74 168 V161 H80 V165 H77 V163 M84 168 V161 H90 V165 H87 V163 M94 168 V161 H100 V165 H97 V163 M104 168 V161 H110 V165 H107 V163 M114 168 V161 H120 V165 H117 V163 M124 168 V161 H130 V165 H127 V163 M134 168 V161 H140 V165 H137 V163 M144 168 V161 H150 V165 H147 V163',
    role: 'accent',
  },
]

/**
 * Bellamy's leg as a spring, coiled upright on the bar behind his
 * flintlock, its two end rings soft: he first bounces on his springs at 150
 * (ch. 231).
 */
const BELLAMY_SPRING: Stroke[] = [
  {
    d: 'M72 106 L96 100 L72 92 L96 86 L72 78 L96 72 L72 64 L96 58 L72 50 L96 44 L72 36',
    role: 'accent',
  },
  {
    d: `${ellipse(84, 108, 13, 3.5)} ${ellipse(84, 34, 13, 3.5)}`,
    role: 'soft',
  },
]

/** The records of this stretch drawn again, from the episode the story changes them. */
export const skypieaRedrawn: Redrawings = {
  // Left for dead, the Ace way: the same Waver with the dial gone out, the
  // hull taking his colour and a thin wisp of smoke rising off the stern.
  // Enel's lightning lands on him after he pushes Conis clear at 178
  // (ch. 272). The Waver is not in that scene: it stands for him, as Ace's
  // hat does. Then the Waver lit again, climbing a cloud road up from below:
  // he turns up alive at 193 (ch. 300), having fallen to the White Sea, as
  // the people who went down come back up on Milky Dial roads.
  'pagaya': [
    {
      episode: 178,
      chapter: 272,
      value: [
        ...PAGAYA_WAVER.map((stroke, index): Stroke => {
          // The hull takes the accent the dial shell had.
          if (index === 0) {
            return { ...stroke, role: 'accent' }
          }

          return stroke.role === 'accent' ? { d: stroke.d } : stroke
        }),
        ...PAGAYA_SEA,
        {
          d: 'M36 80 C32 72 40 66 36 58 C33 52 39 48 37 42',
          role: 'ambient',
          dashed: true,
        },
      ],
    },
    {
      episode: 193,
      chapter: 300,
      value: [
        ...moved(PAGAYA_WAVER, 'translate(0 -7) rotate(-12 80 130)'),
        { d: 'M-4 169.7 L164 134' },
        { d: `M-4 181.7${' q8 8 16 -3.4'.repeat(11)}`, role: 'soft' },
        {
          d: 'M30 172 l4 -6 M62 165 l4 -6 M94 158 l4 -6 M126 151 l4 -6',
          role: 'ambient',
        },
      ],
    },
  ],
  'marshall-d-teach': [
    // Darkness at Banaro Island.
    {
      episode: 325,
      chapter: 440,
      value: [
        ...softened(TEACH_HEADSCARF),
        ...TEACH_VORTEX,
        TEACH_SCRUFF,
        TEACH_COAT,
        shadow(80, 188, 47),
      ],
    },
    // The tricorne at Impel Down.
    {
      episode: 421,
      chapter: 524,
      value: [
        ...TEACH_HAT,
        ...TEACH_VORTEX,
        TEACH_SCRUFF,
        TEACH_COAT,
        shadow(80, 188, 47),
      ],
    },
    // The air cracks at Marineford.
    {
      episode: 486,
      chapter: 577,
      value: [
        ...TEACH_HAT,
        ...softened(TEACH_VORTEX),
        ...TEACH_FRACTURE,
        TEACH_SCRUFF,
        shadow(80, 188, 47),
      ],
    },
    // Three skulls, plumes and the longer beard on Hachinosu.
    {
      episode: 917,
      chapter: 925,
      value: [
        ...TEACH_HAT,
        ...softened(TEACH_VORTEX),
        ...softened(TEACH_FRACTURE),
        {
          d: 'M39 119L47 147L40 165Q53 168 65 150L62 169L80 183L96 168L94 152Q107 170 117 169L112 147L120 119M45 144L55 148L60 137M74 141L75 158H86L88 141M99 136L103 150L113 146',
        },
        {
          d: 'M57 47A7 7 0 1 1 67 47V51H57ZM74 42A8 8 0 1 1 86 42V47H74ZM93 47A7 7 0 1 1 103 47V51H93Z',
          role: 'accent',
        },
        { d: 'M120 38Q104 15 118 4L130 36Q135 10 155 12L134 38' },
        shadow(80, 188, 47),
      ],
    },
  ],

  'edward-newgate': [
    // The air fractures at Marineford.
    {
      episode: 461,
      chapter: 552,
      value: [
        ...WHITEBEARD,
        {
          d: 'M8 19L25 36L12 54L30 48L42 34L32 10M25 36L9 38M42 34L56 16M12 54L19 73',
        },
      ],
    },
    // The bisento on the broken plaza.
    {
      episode: 485,
      chapter: 576,
      value: [
        ...WHITEBEARD_RELIC,
        {
          d: 'M33 154L72 149M89 149L127 154L147 173H12L33 154M12 173V181H147V173',
        },
        {
          d: 'M70 159L54 164L61 169L43 173M94 160L115 166L108 171',
          role: 'soft',
        },
      ],
    },
    // His coat hangs from the bisento over the grave.
    {
      episode: 505,
      chapter: 590,
      value: [
        ...WHITEBEARD_RELIC,
        {
          d: 'M76 83L45 92Q42 124 12 141Q28 134 54 144L74 136M85 83L118 92L144 134L115 127L86 142',
        },
        {
          d: 'M61 96L43 127M96 98L115 120M32 179Q80 140 128 179Z',
          role: 'soft',
        },
        { d: 'M91 166l9 10M104 170l5 6', role: 'ambient' },
      ],
    },
  ],

  'donquixote-doflamingo': [
    // Broken lenses below the severed strings at Dressrosa.
    {
      episode: 733,
      chapter: 790,
      value: [
        ...CUT_THREADS,
        ...moved(FLAMINGO_SHADES, 'translate(-24 21) scale(1.3)'),
        { d: 'M49 120L53 130L48 136L59 144M112 118L105 129L112 134L99 142' },
        { d: 'M23 156L29 149L32 158ZM131 161L140 149L143 158Z', role: 'soft' },
        shadow(80, 188, 47),
      ],
    },
    // A new pair in the prison cell aboard the ship.
    {
      episode: 746,
      chapter: 801,
      value: [
        ...CUT_THREADS,
        ...moved([...DOFLAMINGO_CROP, ...FLAMINGO_SHADES], 'translate(0 36)'),
        { d: 'M23 59V168M137 59V168M12 56V171M148 56V171' },
        shadow(80, 188, 47),
      ],
    },
  ],

  // The palm appears at Marineford (480), then the cap comes off at retirement (511).
  'sengoku': [
    {
      episode: 480,
      chapter: 571,
      value: [
        ...moved(
          [...SENGOKU_CAP, ...SENGOKU_GLASSES],
          'translate(0 6) scale(0.82)',
        ),
        ...moved(SENGOKU_PALM, 'translate(93 132) scale(0.76)'),
      ],
    },
    {
      episode: 511,
      chapter: 594,
      value: [
        ...moved(SENGOKU_GLASSES, 'translate(0 -101)'),
        ...moved(SENGOKU_CAP, 'translate(0 109) scale(0.72)'),
        ...moved(SENGOKU_PALM, 'translate(93 67) scale(0.76)'),
      ],
    },
  ],

  'bartholomew-kuma': [
    // The paw bubble at Thriller Bark.
    {
      episode: 368,
      chapter: 473,
      value: [
        ...KUMA_PORTRAIT,
        ...softened(KUMA_BOOK),
        ...moved(KUMA_PAD, 'translate(-35 -88) scale(1.6)'),
        shadow(80, 188, 47),
      ],
    },
    // Steel beneath the paw at Marineford.
    {
      episode: 469,
      chapter: 560,
      value: [
        ...KUMA_PORTRAIT,
        ...softened(KUMA_BOOK),
        ...KUMA_STEEL,
        ...KUMA_PAD,
        shadow(80, 188, 47),
      ],
    },
    // A Revolutionary pennant by the plate.
    {
      episode: 510,
      chapter: 593,
      value: [
        ...KUMA_PORTRAIT,
        ...softened(KUMA_BOOK),
        ...KUMA_STEEL,
        ...softened(KUMA_PAD),
        { d: 'M132 177V121L155 132L132 143', role: 'accent' },
        shadow(80, 188, 47),
      ],
    },
    // Without the book at Mary Geoise.
    {
      episode: 888,
      chapter: 908,
      value: [
        ...KUMA_PORTRAIT,
        ...moved([...KUMA_STEEL, ...KUMA_PAD], 'translate(-13 0)'),
        shadow(80, 188, 47),
      ],
    },
  ],

  'marco': [
    // The phoenix wing at Marineford.
    { episode: 463, chapter: 554, value: MARCO_IN_FLIGHT },
    // Glasses and a doctor’s coat on Sphinx.
    {
      episode: 890,
      chapter: 909,
      value: [
        ...moved(MARCO_PORTRAIT, 'translate(-8 19) scale(0.82)'),
        { d: 'M30 90H52V105H35ZM63 90H85L80 105H63ZM52 94H63' },
        { d: 'M34 128L11 146L15 174H100L99 148L80 128L60 161ZM59 161V174' },
        ...MARCO_FLAMES,
        shadow(80, 188, 47),
      ],
    },
    // Back in the open jacket.
    { episode: 988, chapter: 981, value: MARCO_IN_FLIGHT },
  ],

  // A hole in the White Sea where the island was, its near lip a row of
  // cloud puffs, the void hatched, the beach left only at its two ends and
  // Enel's lightning still falling. His Raigo wipes out the island and the
  // sea cloud it sat on at 190 (ch. 294), and it is never rebuilt.
  'angel-island': [
    {
      episode: 190,
      chapter: 294,
      value: [
        { d: 'M-4 138 q10 -12 22 -4 M142 124 q8 -6 14 0 q6 -4 12 0' },
        {
          d: 'M18 134 Q25.8 121.3 33.5 119.8 Q41.3 116.1 49 113.8 Q56.8 111.5 64.5 110.1 Q72.3 108.6 80 108 Q87.8 107.4 95.5 107.6 Q103.3 107.7 111 108.8 Q118.8 109.9 126.5 112.3 Q134.3 112.6 142 124',
        },
        {
          d: 'M18 134 Q24.9 129 31.8 144 Q38.7 135.5 45.6 147 Q52.4 137.7 59.3 148.3 Q66.2 138.4 73.1 148.4 Q80 137.9 86.9 147.3 Q93.8 136.2 100.7 145 Q107.6 133.2 114.4 141.5 Q121.3 128.8 128.2 136.2 Q135.1 120.1 142 124',
          role: 'accent',
        },
        {
          d: 'M51 117.2 L42 136.4 M64 114.2 L55 138.1 M77 112.3 L68 138.5 M90 111.5 L81 137.9 M103 112 L94 136.3 M116 113.7 L107 133.5 M129 117.1 L120 129.6',
          role: 'ambient',
        },
        {
          d: 'M-4 88 q20 -6 40 0 t40 0 t40 0 t40 0',
          role: 'ambient',
          dashed: true,
        },
        {
          d: 'M2 116 q4 -8 12 -6 q4 -8 12 -2 M128 100 q6 -8 14 -4 q6 -6 12 2',
          role: 'soft',
        },
        {
          d: 'M60 12 L54 34 L62 38 L55 66 M102 18 L106 38 L98 42 L104 70',
          role: 'ambient',
        },
        ...SEA,
      ],
    },
  ],

  // The same counter and flintlock, the flintlock soft, with his leg as a
  // coiled spring standing on the bar behind it as the accent: he first
  // bounces on his springs to beat the Saruyama Alliance at 150 (ch. 231).
  // At 146 the beaten Roshio only hints at them.
  'bellamy': [
    {
      episode: 150,
      chapter: 231,
      value: [...softened(skypieaArt.bellamy), ...BELLAMY_SPRING],
    },
  ],

  // The helmet and lance, the lance's point soft, set on the God's mantle
  // folded in place of the plinth, its meander hem the accent: Conis names
  // the Knight of the Sky the former God at 158 (ch. 244). The wiki does not
  // date the first panel of the mantle itself.
  'gan-fall': [
    {
      episode: 158,
      chapter: 244,
      value: [
        ...softened(GAN_FALL_LANCE_AND_HELMET),
        ...GAN_FALL_MANTLE,
        shadow(104, 184, 54),
      ],
    },
  ],

  // The same forest edge, Giant Jack cut through and toppled across the
  // frame as the accent, a jagged stump left standing at its foot and the
  // shrine's cloud gone: the beanstalk is brought down to the west at 191
  // (ch. 296).
  'upper-yard': [
    {
      episode: 191,
      chapter: 296,
      value: [
        ...UPPER_YARD_FOREST,
        {
          d: 'M68 148 C66 138 70 130 70 124 L74 128 L78 120 L82 128 L86 122 L90 130 C90 136 90 142 92 148',
        },
        {
          d: 'M-4 70 C30 80 60 96 96 104 C120 110 140 112 164 118 M-4 92 C30 100 60 116 94 124 C120 130 140 132 164 138',
          role: 'accent',
        },
        {
          d: 'M10 74 q2 10 -2 20 M40 84 q2 10 -2 20 M70 94 q2 10 -2 20 M100 106 q2 10 -2 20 M130 112 q2 10 -2 20',
          role: 'soft',
        },
        {
          d: 'M52 90 q-4 -14 6 -20 q6 10 -6 20 M116 130 q6 14 -4 22 q-8 -10 4 -22',
          role: 'soft',
        },
      ],
    },
  ],
}
