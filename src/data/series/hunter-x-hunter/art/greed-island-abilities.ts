import { type Drawings, moved, softened, type Stroke } from '~/data/art/stroke'
import { circle } from '~/lib/svg/primitives'

export const GON_FIST: Stroke[] = [
  {
    d: 'M10 112 Q13 100 20 102 Q24 96 30 100 Q35 95 40 100 Q46 98 47 106 L46 124 C45 134 38 138 29 138 C18 138 11 132 10 122 Z',
  },
  {
    d: 'M20 102 Q19 110 21 114 M30 100 Q29 108 31 113 M40 100 Q39 108 41 113 M11 120 C20 112 32 114 38 122',
    role: 'soft',
  },
  { d: 'M17 137 L16 150 M41 133 L42 146', role: 'soft' },
  {
    d: 'M6 96 l-4 -6 M18 90 l-2 -8 M32 88 V79 M46 90 l4 -7 M56 104 l8 -3 M4 132 l-3 5',
    role: 'ambient',
  },
]

/** The outline of the open palm below, without its creases. */
const PALM_D =
  'M-25 66L-28 41L-49 10Q-53 -3 -42 0L-25 16L-34 -43Q-31 -53 -23 -47L-12 -9L-14 -64Q-9 -75 -2 -67L2 -12L7 -59Q15 -68 19 -57L16 -9L27 -42Q35 -49 38 -39L32 10Q31 26 21 41L23 66'
const PALM_OUTLINE: Stroke[] = [{ d: PALM_D }, { d: 'M-22 49Q0 42 21 48' }]

export const OPEN_PALM: Stroke[] = [
  { d: PALM_D, role: 'accent' },
  { d: 'M-25 16Q-8 9 2 32M-14 3Q4 -6 21 2M-22 49Q0 42 21 48' },
  { d: 'M20 17L26 10M17 28L24 20', role: 'ambient' },
]

const DEVIL: Stroke[] = [
  { d: 'M-29 -6V-25C-25 -65 25 -65 29 -25V-6L17 13H-17Z', role: 'accent' },
  { d: 'M-17 13L-44 24L-59 58M17 13L44 24L59 58M-29 21L-18 51M29 21L18 51' },
  { d: 'M-26 -21Q0 -11 26 -21M-8 15L0 28L8 15' },
]

export const DROPLET: Stroke[] = [
  {
    d: 'M0 -21C-3 -8 -24 7 -10 18Q0 26 10 18C24 7 3 -8 0 -21Z',
    role: 'accent',
  },
  { d: 'M-7 6Q-10 12 -3 15' },
]

export const GREED_ISLAND_ABILITY_DRAWINGS = {
  'little-flower': [
    ...moved(softened(OPEN_PALM), 'translate(55 132) rotate(32) scale(.78)'),
    {
      d: 'M61 79L29 62L69 66L48 25L86 54L100 12L110 52L150 31L127 70L155 85L121 91L127 127L99 105',
      role: 'accent',
    },
    { d: 'M79 69L95 58L101 77L119 77' },
    {
      d: 'M18 45L33 59M58 17L70 39M129 24L118 44M137 126L149 140',
      role: 'ambient',
    },
  ],
  'countdown-bomb': [
    { d: circle(74, 105, 58) },
    {
      d: 'M35 61Q72 20 123 55Q167 94 128 144L110 154M55 44L51 28L93 20L98 39M66 31L82 28',
    },
    {
      d: 'M22 98L104 78L115 114L33 134ZM30 103L99 86L106 109L38 126Z',
      role: 'accent',
    },
    { d: circle(57, 72, 6) },
    {
      d: 'M80 147L103 134M97 146L109 135M130 72L127 57M142 78L137 60M15 49L28 61M130 160L145 174',
      role: 'ambient',
    },
  ],
  'fourteen-devils': [
    ...moved(softened(DEVIL), 'translate(39 52) scale(.56)'),
    ...moved(softened(DEVIL), 'translate(121 52) scale(.56)'),
    ...moved(DEVIL, 'translate(80 109)'),
    { d: circle(80, 158, 28) },
    { d: 'M57 141Q90 150 85 186M80 155L107 152M80 155L59 175' },
  ],
  'rock': [
    {
      d: 'M29 77 L9 42 L36 59 L30 13 L62 42 L78 6 L86 38 L130 11 L119 45 L153 33 L135 72 M12 24 L20 33 M140 15 L131 28',
      role: 'ambient',
    },
    {
      d: 'M41 151 L35 123 Q14 94 27 79 L40 60 Q46 53 58 57 Q69 43 84 52 Q100 44 111 60 Q127 59 132 75 L136 95 Q137 106 120 121 L112 140',
    },
    {
      d: 'M58 57 Q49 72 51 86 Q52 99 67 96 M84 52 Q77 68 79 82 Q80 94 93 92 Q102 91 104 84 M111 60 Q102 69 104 85 Q107 97 120 92 L129 84',
    },
    {
      d: 'M27 79 Q26 97 42 101 L51 96 M40 123 Q52 129 59 126 M120 109 L112 116',
    },
    {
      d: 'M50 114 Q45 105 53 100 L86 93 Q101 91 109 106 L114 121 M67 116 Q86 109 91 118 L99 128 M80 98 L83 106',
      role: 'accent',
    },
    {
      d: 'M38 78 L42 70 M62 74 L66 65 M88 71 L92 62 M52 146 L47 133 M60 144 L55 135',
      role: 'ambient',
    },
    {
      d: 'M7 162 L36 152 L62 161 L80 143 L93 153 L119 138 L152 147 M62 161 L55 172 L68 188 M93 153 L89 168 L103 178 M119 138 L124 152 L142 163 M36 152 L24 173',
    },
    {
      d: 'M9 112 L22 120 L19 139 L6 128Z M137 121 L151 107 L154 123 L141 130Z',
    },
  ],
  'paper': [
    ...moved(OPEN_PALM, 'translate(86 97) rotate(10) scale(1.19)'),
    {
      d: 'M17 57L33 70M16 91L28 96M133 27L126 47M153 103L135 113M27 145L47 135M107 153L116 177',
      role: 'ambient',
    },
  ],
  'magical-esthetician': [
    ...moved(DROPLET, 'translate(78 47) scale(1.38)'),
    ...moved(softened(DROPLET), 'translate(122 66) scale(.64)'),
    {
      d: 'M14 128L38 124Q57 93 86 92Q98 99 84 108L64 120L97 118L144 94Q159 95 148 109L109 143L65 156L31 176',
    },
    { d: 'M102 126L149 103M45 134L67 144M22 132L37 165' },
    {
      d: 'M22 95L38 103M43 69L55 87M61 28L45 51M110 19L105 41',
      role: 'ambient',
    },
  ],
  // The two open palms of the strike, side by side, the current running
  // between them and off the fingers, chapter 178. The palms' creases are
  // in tint.
  'lightning-palm': [
    ...moved(PALM_OUTLINE, 'translate(121 116) rotate(10) scale(.8)'),
    ...moved(PALM_OUTLINE, 'translate(39 116) rotate(-10) scale(-.8 .8)'),
    {
      d: 'M99.1 125.1Q113.4 122 118.1 141.5M109.6 116.4Q125 111.8 137.3 120.5M60.9 125.1Q46.6 122 41.9 141.5M50.4 116.4Q35 111.8 22.7 120.5',
      role: 'accent',
    },
    { d: 'M88 20L74 50L85 48L72 76L83 74L77 94' },
    {
      d: 'M22 34L11 48L22 50L9 66M138 34L149 48L138 50L151 66M58 22L50 38L59 40L52 54M108 18L112 34L104 37L108 50M80 128L73 145L85 144L77 163',
      role: 'ambient',
    },
  ],
  'scissor-hands': [
    { d: circle(36, 149, 22), role: 'accent' },
    { d: circle(94, 159, 22) },
    { d: circle(74, 102, 6) },
    {
      d: 'M48 131L64 99L48 25Q71 46 79 82L140 20Q130 59 84 105L101 137M60 146L74 116L82 140',
    },
    {
      d: 'M12 56Q54 87 81 63M8 67Q43 95 64 79M101 88Q135 82 149 60M92 101Q130 100 149 80M118 110L146 102',
      role: 'ambient',
    },
  ],
} satisfies Drawings
