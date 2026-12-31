import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

import { DRAGON_HEAD } from './yorknew-abilities'

/**
 * Zeno's robe in 3/4 under its standing collar: the near sleeve and side,
 * the far side narrower, the long panel down the front in tint with its
 * edge turned and its hem turning away, the far side hatched.
 */
const ZENO_ROBE: Stroke[] = [
  // Zeno’s upswept hair, forked brows and long drooping moustache.
  {
    d: 'M48 61 Q23 46 32 24 L42 38 Q34 19 59 10 Q48 34 71 42 L76 32 L85 42 Q105 33 96 10 Q120 20 113 40 L126 24 Q131 47 108 62 L102 46 L89 53 H66 L53 46 Z',
  },
  {
    d: 'M49 53 L69 64 L45 60 M104 53 L86 64 L110 60 M77 70 Q54 64 54 111 Q61 81 77 76 Q95 82 100 111 Q101 65 77 70',
  },
  { d: 'M44 39 L50 49 M107 39 L101 49 M69 78 L77 84 L86 78', role: 'soft' },
  ...moved(
    [
      { d: 'M64 40 Q76 46 90 40 V33 Q76 39 64 33 Z' },
      { d: 'M90 33 L95 36 V42 L90 40', role: 'soft' },
      { d: 'M64 40 Q46 44 28 56 L20 96 L32 98 L38 72 L40 170 Q54 175 66 172' },
      { d: 'M90 40 Q102 44 114 52 L120 90 L112 92 L110 72 L108 160' },
      {
        d: 'M64 44 L92 44 C96 80 98 120 104 156 L66 162 C62 124 60 84 64 44 Z',
        role: 'accent',
      },
      { d: 'M92 44 L96 46 C100 82 102 120 108 154 L104 156' },
      { d: 'M66 162 C68 168 78 170 90 166 L108 160 L104 156' },
      { d: 'M73 58 C74 90 74 124 77 154', role: 'soft' },
      {
        d: 'M99 66 L104 62 M100 88 L106 84 M102 110 L107 106 M104 132 L108 129 M78 167 L82 164 M88 167 L92 164',
        role: 'ambient',
      },
    ],
    'translate(24 57) scale(0.7)',
  ),
]

/**
 * Silva's sleeveless shinobi top in 3/4, the crossed collar turning round
 * the neck and the far side hatched, and the far wristband lying below it.
 * The near wristband, in tint, is `SILVA_BAND`.
 */
const SILVA_TOP: Stroke[] = [
  // Silva’s centre part, blunt fringe and thick flowing side locks.
  {
    d: 'M47 89 Q28 122 9 115 Q27 97 23 67 Q23 10 78 15 Q129 5 133 63 Q134 95 153 109 L131 104 L139 127 Q111 116 108 81',
  },
  {
    d: 'M45 77 Q37 44 61 34 L56 58 L70 36 L67 59 L79 35 L87 59 L88 38 L101 57 L99 36 Q119 50 108 79 M51 57 L63 72 L79 78 L95 73 L104 57',
  },
  {
    d: 'M76 22 Q37 16 33 64 Q34 87 24 100 M83 22 Q118 16 124 64 Q123 87 133 95',
    role: 'soft',
  },
  ...moved(
    [
      {
        d: 'M62 30 L44 40 Q36 62 46 78 L48 142 Q76 150 104 144 L106 80 Q114 64 110 42 L96 30',
      },
      { d: 'M62 30 Q78 36 96 30', role: 'soft' },
      { d: 'M62 30 C66 56 80 86 104 116' },
      { d: 'M70 31 C74 54 86 80 105 106', role: 'soft' },
      { d: 'M96 30 C92 44 86 54 78 64', role: 'soft' },
      { d: 'M60 98 Q62 120 58 140 M72 110 Q74 126 72 146', role: 'soft' },
      {
        d: 'M96 56 L102 52 M97 76 L103 72 M98 128 L103 124 M99 138 L103 135',
        role: 'ambient',
      },
    ],
    'translate(10 57) scale(0.88 0.63)',
  ),
  {
    d: `${ellipse(108, 168, 13, 4.5)} M95 168 V174 A13 4.5 0 0 0 121 174 V168`,
  },
]
const SILVA_BAND = `${ellipse(54, 166, 16, 5.5)} M38 166 V174 A16 5.5 0 0 0 70 174 V166`

/**
 * Kalluto's dark furisode in 3/4: the near sleeve swung forward with its
 * second face, the far sleeve narrower and hatched, and the broad obi in
 * tint wrapping round the waist.
 */
const KALLUTO_FURISODE: Stroke[] = [
  // Kalluto’s smooth bob, blunt fringe and wide, curved side panels.
  {
    d: 'M26 88 Q19 5 73 11 Q126 5 117 88 Q108 67 96 63 L96 48 H49 V64 Q34 69 26 88 Z',
  },
  { d: 'M49 59 L64 75 H81 L96 59 M58 48 L60 33 M73 48 V30 M85 48 L84 37' },
  {
    d: 'M36 67 Q32 33 53 24 M92 21 Q114 34 109 66 M39 49 L43 45 M100 47 L106 43',
    role: 'soft',
  },
  ...moved(
    [
      { d: 'M68 34 L42 44 L16 58 L12 134 Q14 142 24 142 L42 140 L46 84' },
      { d: 'M16 58 L8 66 L6 128 Q6 136 12 134' },
      {
        d: 'M88 34 L108 42 L122 50 L124 122 Q124 128 118 128 L106 126 L104 84',
      },
      { d: 'M46 112 L48 172 Q74 178 102 172 L104 112' },
      { d: 'M68 34 L84 70 M75 34 L88 62 M88 34 L80 50', role: 'soft' },
      { d: 'M46 84 Q75 92 104 84 V110 Q75 118 46 110 Z', role: 'accent' },
      {
        d: 'M104 84 Q110 97 104 110 M46 84 L42 44 M104 84 L108 42',
        role: 'soft',
      },
      { d: 'M84 116 L88 174 M26 70 Q30 100 26 128', role: 'soft' },
      {
        d: 'M110 60 L118 55 M110 76 L119 70 M110 92 L119 86 M110 108 L119 102',
        role: 'ambient',
      },
    ],
    'translate(5 52) scale(0.87 0.73)',
  ),
]

/**
 * The Troupe's twelve-legged spider as a symbol, its abdomen and head and
 * six legs a side, centred on the origin. The member's number is left off.
 * Kalluto's and Illumi's Troupe stages both draw it.
 */
export const TROUPE_SPIDER: Stroke[] = [
  { d: `${ellipse(0, 5, 5.5, 7.5)} ${circle(0, -6, 3.5)}` },
  {
    d: 'M-4 -5 L-8.3 -17.7 L-9.9 -16.5 M-4 -2.8 L-12.4 -13.2 L-16.6 -10.4 M-4 -0.6 L-14.7 -6.9 L-20.5 -1.5 M-4 1.6 L-14.7 -0.1 L-20.5 8.5 M-4 3.8 L-12.4 6.2 L-16.6 17.4 M-4 6 L-8.3 10.7 L-9.9 23.5 M4 -5 L8.3 -17.7 L9.9 -16.5 M4 -2.8 L12.4 -13.2 L16.6 -10.4 M4 -0.6 L14.7 -6.9 L20.5 -1.5 M4 1.6 L14.7 -0.1 L20.5 8.5 M4 3.8 L12.4 6.2 L16.6 17.4 M4 6 L8.3 10.7 L9.9 23.5',
  },
]

/**
 * Kalluto's paper fan held open, its leaf in tint, its ribs and the two
 * guards: his Dance of the Serpent's Bite stage and the ability's drawing
 * keep it.
 */
const KALLUTO_FAN: Stroke[] = [
  {
    d: 'M110.2 174.3 L84.5 169.7 A36 36 0 0 1 126.3 140.5 L121.7 166.2 Z',
    role: 'accent',
  },
  {
    d: 'M110.9 171.8 L87.4 160.8 M112.3 169.6 L92.4 152.9 M114.3 167.8 L99.4 146.5 M116.6 166.6 L107.7 142.2 M119.1 166 L116.9 140.1',
    role: 'soft',
  },
  { d: 'M120 176 L110.2 174.3 M120 176 L121.7 166.2' },
]

/** The spider set beside Kalluto's far sleeve, off the garment. */
const KALLUTO_SPIDER = moved(TROUPE_SPIDER, 'translate(142 26) scale(0.8)')

// Gotoh’s stack and upright coin. Only the coins remain in the woods.
export const GOTOH_STACK: Stroke[] = [
  { d: ellipse(76, 130, 37, 12) },
  { d: 'M39 130 V139 C39 155 113 155 113 139 V130' },
  { d: ellipse(76, 130, 28, 7), role: 'soft' },
  { d: 'M40 139 C54 151 99 151 112 138', role: 'soft' },
  {
    d: 'M47 141 V145 M57 145 V148 M69 147 V150 M82 148 V151 M95 145 V148 M105 141 V145',
    role: 'ambient',
  },
]
export const GOTOH_COIN: Stroke[] = [
  { d: ellipse(82, 74, 21, 30), role: 'accent' },
  { d: 'M89 45 C119 48 120 95 90 103', role: 'soft' },
  { d: ellipse(82, 74, 14, 23), role: 'soft' },
  { d: 'M107 61 L111 64 M108 71 L113 73 M106 83 L111 85', role: 'ambient' },
]

/** Original objects; the cited episode/chapter references await direct viewing. */
export const ZOLDYCK_DRAWINGS = {
  // Coco Loo's small tour-guide hat, tilted and seen a little from below:
  // the round crown with a fold, the band in tint at its rim and the open
  // underside showing, its inside hatched. She welcomes the bus tour in
  // episode 22 / chapter 39. No badge, no lettering.
  'coco-loo': [
    ...moved(
      [
        { d: 'M42 106 C40 76 56 58 80 58 C104 58 120 76 118 106' },
        {
          d: 'M41 96 C54 88 106 88 119 96 L118 106 C106 98 54 98 42 106 Z',
          role: 'accent',
        },
        { d: 'M42 106 C54 121 106 121 118 106' },
        {
          d: 'M56 108 l6 5 M70 107 l8 7 M86 107 l8 7 M102 108 l6 5',
          role: 'ambient',
        },
        { d: 'M54 82 Q60 68 74 62', role: 'soft' },
        { d: 'M80 59 C74 70 72 80 74 92', role: 'soft' },
        {
          d: 'M106 70 L111 66 M109 78 L115 74 M111 86 L117 82',
          role: 'ambient',
        },
      ],
      'rotate(-14 80 100)',
    ),
    shadow(80, 172, 40),
  ],
  // Zebro's key to the service door, seen from its corner: the guard keeps
  // it at the gate for intruders, in episode 22 / chapter 39.
  'zebro': [
    { d: ellipse(80, 50, 22, 15), role: 'accent' },
    { d: 'M58 50 V55 A22 15 0 0 0 102 55 V50' },
    { d: ellipse(80, 48, 10, 6) },
    { d: 'M63 44 Q68 39 76 37.5', role: 'soft' },
    { d: ellipse(80, 72, 7, 2.5), role: 'soft' },
    { d: 'M76 73 V154 H82 V73' },
    { d: 'M82 154 L86 151 V148 M86 123 V74' },
    { d: 'M82 126 H100 V133 H94 V139 H100 V148 H82' },
    { d: 'M82 126 L86 123 H104 L100 126 M104 123 V145 L100 148', role: 'soft' },
    {
      d: 'M82.5 92 L85.5 90 M82.5 106 L85.5 104 M101 132 L103.5 130 M101 141 L103.5 139',
      role: 'ambient',
    },
    shadow(84, 184, 28),
  ],
  // Mike's long, hand-like forepaw curling round the service door from the
  // dark: the hand that opens it and throws the intruders out in episode 22 /
  // chapter 40. Fingers and claws only; no head.
  'mike': [
    { d: 'M26 162 V32 H130 V162' },
    { d: 'M32 162 V38 H124 V162', role: 'soft' },
    { d: 'M96 164 L32 160 V40 L96 36 V48 M96 64 V71 M96 87 V96 M96 110 V164' },
    { d: 'M96 36 L102 38 V48 M102 64 V71 M102 87 V96 M102 110 V162 L96 164' },
    { d: 'M42 122 L86 120 V150 L42 152 Z', role: 'soft' },
    {
      d: 'M106 44 L120 40 M106 128 L114 124 M106 140 L122 132 M106 152 L122 144',
      role: 'ambient',
    },
    {
      d: 'M124 52 C116 49 106 47 99 49 C93 51 89 56 85 61 M88 66 C92 62 96 61 101 62 C107 63 115 64 124 66',
    },
    {
      d: 'M124 74 C116 71 106 70 99 72 C91 75 83 81 76 88 M80 92 C87 86 94 83 100 84 C108 85 116 87 124 89',
    },
    {
      d: 'M124 98 C116 96 107 96 101 98 C96 100 92 104 89 108 M92 112 C96 108 100 107 104 108 C110 109 118 110 124 112',
    },
    {
      d: 'M85 61 C78 65 76 73 79 80 C81 74 84 70 88 66 M76 88 C69 93 67 102 70 108 C72 102 75 96 80 92 M89 108 C84 112 83 119 85 124 C87 119 89 115 92 112',
      role: 'accent',
    },
    { d: 'M91 54 Q93 57 91 61 M86 79 Q89 82 87 86', role: 'soft' },
    {
      d: 'M118 46 L121 50 L119 52 L123 55 M117 116 L121 119 L119 122 L123 124',
      role: 'soft',
    },
    shadow(80, 167, 54),
  ],
  // Seaquant's white headband, off and still in its loop, seen from a little
  // above: the knot pulled tight in tint, the cloth gathered where it is
  // tied and the two long tails trailing to the ground. The groundskeeper
  // wears it at the servants' quarters in episode 23 / chapter 40.
  'seaquant': [
    { d: ellipse(70, 104, 48, 17) },
    { d: 'M22 104 V114 A48 17 0 0 0 118 114 V104' },
    { d: 'M28 110 A42 12 0 0 1 112 110', role: 'soft' },
    {
      d: 'M40 98 L44 93 M54 93 L57 88 M70 91 L72 86 M86 92 L88 87',
      role: 'ambient',
    },
    {
      d: 'M106 112 C108 102 124 100 130 108 C136 116 130 128 120 130 C110 131 104 122 106 112 Z',
      role: 'accent',
    },
    { d: 'M112 108 L117 116 M124 106 L121 115', role: 'soft' },
    {
      d: 'M124 128 C134 140 140 158 134 176 L144 174 C150 156 142 136 130 125',
    },
    { d: 'M114 131 C112 148 102 164 90 174 L98 180 C112 168 121 150 121 132' },
    { d: 'M128 150 l-2 10 M106 160 l-4 6', role: 'soft' },
    shadow(84, 186, 56),
  ],
  // Canary's staff, its foot on the line she draws across the path:
  // she stops anyone who crosses it in episode 23 / chapter 41, ahead of
  // her named scene in episode 24 / chapter 42.
  'canary': [
    // Canary’s thick tied bunches above the butler’s collar.
    {
      d: 'M62 21 Q36 1 11 38 L3 68 L17 57 L12 79 L23 87 L18 92 L25 95 L34 84 L28 79 Q36 52 64 42 Q94 53 103 80 L98 87 L107 92 L117 85 L111 80 L118 62 L125 68 L119 43 Q99 3 62 21 Z',
    },
    {
      d: 'M33 70 Q37 98 62 100 Q89 96 98 69 M44 92 L26 107 L18 152 M44 93 L51 121 L63 108 L74 121 L82 94 L94 102 M62 109 L55 122 L59 129 L51 153 M74 122 L68 129 L70 149',
    },
    {
      d: 'M10 55 Q18 18 48 19 M24 71 Q30 33 58 29 M72 27 Q96 29 109 64 M91 21 Q113 32 116 50 M42 98 L63 109 L81 97 M17 79 L28 82 M103 82 L114 79',
      role: 'soft',
    },
    ...moved(
      [
        { d: 'M45.6 155.7 L107.6 37.6 M54.4 160.4 L116.4 42.4' },
        { d: 'M45.6 155.7 A5 2.3 28 0 0 54.4 160.4', role: 'soft' },
        { d: 'M49.7 153.2 L108.6 42.8', role: 'soft' },
        { d: circle(116, 33, 8), role: 'accent' },
        { d: 'M107.6 37.6 A5 2 28 0 0 116.4 42.4', role: 'soft' },
        { d: 'M111 29 Q113 25.5 118 25.5', role: 'soft' },
        { d: 'M119 38 L122 35 M116 40 L121 35', role: 'ambient' },
        {
          d: 'M60.5 140.5 l4 -2 M66.9 128.5 l4 -2 M73.3 116.5 l4 -2 M79.7 104.5 l4 -2',
          role: 'ambient',
        },
      ],
      'translate(49 15) scale(0.84 0.9)',
    ),
    { d: 'M12 160 Q70 156 148 158', role: 'soft' },
    shadow(82, 178, 59),
  ],
  // Gotoh's unlettered coins, turned edge on and resting in a small stack:
  // named-scene gate episode25 / chapter43; no later Nen attack.
  'gotoh': [
    {
      d: 'M38 68 L35 35 C37 6 109 4 114 34 L109 66 L100 46 L95 30 Q76 36 52 30 L46 52 Z',
    },
    {
      d: 'M29 52 L69 59 Q57 81 39 66 Z M81 59 L121 52 L110 66 Q94 81 81 59 M68 60 Q75 55 82 60',
    },
    {
      d: 'M38 66 L47 89 L74 106 L102 86 L110 66 M60 97 L74 84 L88 96 M31 57 Q15 54 35 81 L43 80 M116 57 Q133 54 114 80 L104 80',
    },
    {
      d: 'M47 89 L39 107 L13 117 L7 157 M100 87 L111 102 L143 116 L152 156 M39 107 L65 126 L74 109 L85 124 L108 101',
    },
    {
      d: 'M50 59 L43 64 M92 63 L101 58 M46 31 L49 23 M103 38 L108 32 M72 97 L78 91',
      role: 'soft',
    },
    ...moved(GOTOH_STACK, 'translate(-4 54) scale(0.74)'),
    ...moved(GOTOH_COIN, 'translate(46 89) scale(0.72)'),
    shadow(78, 181, 48),
  ],
  // Milluki's whip, the wrapped handle seen from its end and the lash
  // tapering to its tip: he whips the chained Killua in episode 23 /
  // chapter 42.
  'milluki': [
    // Milluki’s centre part and shirt collar above the coiled lash.
    {
      d: 'M18 68 C12 26 43 7 70 18 C100 3 135 33 125 68 L117 57 L114 72 L101 50 L106 65 L86 43 L74 33 L68 43 L58 32 L44 56 L40 46 L28 68 L28 55 Z',
    },
    {
      d: 'M21 63 Q10 67 22 82 Q34 105 70 104 Q110 103 120 79 Q134 66 121 62 M30 92 L14 104 L6 148 M29 91 L43 130 L68 109 L81 121 M111 93 L116 102',
    },
    {
      d: 'M27 43 Q40 17 66 24 M78 23 Q107 20 117 45 M38 92 Q69 108 99 92 M51 133 L58 149 M69 112 L66 143',
      role: 'soft',
    },
    ...moved(
      [
        {
          d: 'M53.7 123.5 L29.7 165.5 M62.3 128.5 L38.3 170.5',
          role: 'accent',
        },
        { d: 'M29.7 165.5 A5 2.5 30 1 0 38.3 170.5 A5 2.5 30 1 0 29.7 165.5' },
        { d: 'M53.7 123.5 A5 2.5 30 0 0 62.3 128.5', role: 'soft' },
        {
          d: 'M36.7 153.3 L43.3 161.7 M42.7 142.8 L49.3 151.2 M48.7 132.3 L55.3 140.7',
          role: 'soft',
        },
        { d: 'M54 122 C48 80 92 38 126 54 C150 66 140 108 114 114' },
        { d: 'M62 126 C57 86 96 46 124 58 C144 67 136 104 114 114' },
        {
          d: 'M114 114 C96 120 86 136 98 150 C110 162 132 158 146 166',
          role: 'soft',
        },
        { d: 'M146 166 L151 164 M146 166 L150 170', role: 'soft' },
        { d: 'M60 100 L64 98 M66 82 L70 81 M78 66 L81 66', role: 'ambient' },
      ],
      'translate(46 63) scale(0.69)',
    ),
    shadow(84, 186, 50),
  ],
  // Zeno's robe in 3/4 from under its standing collar, the long panel
  // hanging down its front in tint, its edge turned to show a second face
  // and the hem turning away, the far side hatched: Killua's grandfather
  // in episode 24 / chapter 42. The words on the panel are left off.
  'zeno': [...ZENO_ROBE, shadow(78, 186, 44)],
  // Silva's sleeveless shinobi top in 3/4, the crossed collar turning
  // round the neck and the far side hatched, with the pair of wristbands he
  // wears below it, the near one in tint: Killua's father talks with his
  // son in episode 24 / chapter 42, named there in the anime and in chapter
  // 95 in the manga. No face.
  'silva': [
    ...SILVA_TOP,
    { d: SILVA_BAND, role: 'accent' },
    shadow(80, 190, 50),
  ],
  // Kalluto's dark furisode in 3/4, the near sleeve swinging forward to
  // show its depth, the broad obi in tint wrapping round it and the far
  // side hatched: he follows his mother to the gate in episode 24 / chapter
  // 42. No fan, no paper.
  'kalluto': [...KALLUTO_FURISODE, shadow(72, 186, 46)],
  // The sightseeing bus that takes the boys to the estate, in 3/4, its
  // windscreen in tint, on the road under Kukuroo Mountain and its clouds:
  // episode 22 / chapter 39. No lettering on the bus.
  'republic-of-padokea': [
    {
      d: 'M39.6 86.5 C49.7 78 58 67.7 65 57.5 M70.4 49.2 C74.7 42.4 78.5 35.8 82 30 L90 34 L100 30 C112 52 128 80 160 96',
    },
    { d: 'M104 44 l-6 8 M110 56 l-7 9 M118 68 l-8 10', role: 'ambient' },
    {
      d: 'M48 58 C41.7 58 42.6 49.9 50.7 50.8 C51.6 41.8 65.1 40.9 66.9 49.9 C73.2 46.3 77.7 51.7 75.9 53.5 C80.4 53.5 80.4 58 76.8 58 Z',
      role: 'soft',
    },
    {
      d: 'M112 46 C106.1 46 106.9 38.4 114.6 39.2 C115.4 30.7 128.2 29.9 129.9 38.4 C135.8 35 140.1 40.1 138.4 41.8 C142.6 41.8 142.6 46 139.2 46 Z',
      role: 'soft',
    },
    {
      d: 'M-4 98 C-7.7 92.4 4.3 84.4 8 90 C8 84.4 20 84.4 20 90 C20.6 89.2 21.3 88.7 22.2 88.5',
      role: 'ambient',
    },
    {
      d: 'M20 144 L20 94 Q20 86 28 86 L46 86 Q52 86 52 94 L52 150 L22 146 Q20 146 20 144 M48 86 L142 95 Q148 96 148 103 L148 138 L132.5 139.9 M119.6 141.5 L79.5 146.6 M64.6 148.4 L52 150',
    },
    { d: 'M52 122 L148 116 M52 128 L148 121', role: 'soft' },
    { d: 'M25 94 H46 V118 H25 Z', role: 'accent' },
    {
      d: 'M60 96 L76 97.5 V114 L60 115 Z M82 98 L98 99.5 V113 L82 114 Z M104 100 L119 101.5 V111.5 L104 112.5 Z M125 102 L140 103.5 V110 L125 111 Z',
    },
    { d: 'M25 128 H30 M41 128 H46 M27 137 H45', role: 'soft' },
    {
      d: 'M64 147 C64 142 67.6 138 72 138 C76.4 138 80 142 80 147 C80 152 76.4 156 72 156 C67.6 156 64 152 64 147 Z',
    },
    {
      d: 'M69.5 147 C69.5 145.3 70.6 144 72 144 C73.4 144 74.5 145.3 74.5 147 C74.5 148.7 73.4 150 72 150 C70.6 150 69.5 148.7 69.5 147 Z',
      role: 'soft',
    },
    {
      d: 'M119 140 C119 135.6 122.1 132 126 132 C129.9 132 133 135.6 133 140 C133 144.4 129.9 148 126 148 C122.1 148 119 144.4 119 140 Z',
    },
    {
      d: 'M123.8 140 C123.8 138.5 124.8 137.3 126 137.3 C127.2 137.3 128.2 138.5 128.2 140 C128.2 141.5 127.2 142.7 126 142.7 C124.8 142.7 123.8 141.5 123.8 140 Z',
      role: 'soft',
    },
    { d: 'M-2 156 H18 M88 156 H162', role: 'ambient' },
    shadow(80, 164, 62),
  ],
  // The Testing Gate in the wall round the estate, its outer doors in tint and
  // the smaller ones nested inside them, with the volcano and its clouds
  // behind: episode 22 / chapter 39.
  'kukuroo-mountain': [
    {
      d: 'M21.6 78.5 C30.2 69.9 37.4 59.6 43.9 49.5 M48.4 42.4 C53.1 34.8 57.6 27.7 62 22 L72 27 L84 23 L98 26 C100.3 29 102.7 32.3 105.2 35.8 M109.1 41.5 C117.7 53.9 127.4 67.9 139.2 78.5',
    },
    {
      d: 'M102 38 L96 47 M109 50 L102 60 M117 62 L113.4 66.5',
      role: 'ambient',
    },
    { d: 'M70 32 L64 50 M82 30 L82 46', role: 'soft' },
    {
      d: 'M18 50 C11 50 12 41 21 42 C22 32 37 31 39 41 C46 37 51 43 49 45 C54 45 54 50 50 50 Z',
      role: 'soft',
    },
    {
      d: 'M108 42 C101 42 102 33 111 34 C112 24 127 23 129 33 C136 29 141 35 139 37 C144 37 144 42 140 42 Z',
      role: 'soft',
    },
    { d: 'M-4 80 L42.5 76.3 M117.5 76.3 L164 80' },
    {
      d: 'M4 94 L20 94 M26 104 L42 104 M2 114 L16 114 M22 124 L38 124 M120 94 L136 94 M140 104 L156 104 M122 114 L138 114 M142 124 L158 124 M124 134 L126.4 134',
      role: 'ambient',
    },
    { d: 'M46 150 V70 H114 V150 M40 70 V62 H120 V70 Z' },
    { d: 'M54 70 V150 M106 70 V150', role: 'soft' },
    { d: 'M58 150 V78 H102 V150 M80 78 V150', role: 'accent' },
    {
      d: 'M63 150 V88 H97 V150 M68 150 V100 H92 V150 M72.5 150 V113 H87.5 V150',
      role: 'soft',
    },
    {
      d: 'M35 140 C38.9 142.1 33.9 151.3 30 149.2 C31.6 154.3 19.6 158.1 18 153 C16.4 158.1 4.4 154.3 6 149.2 C2.1 151.3 -2.9 142.1 1 140 C-2.9 137.9 2.1 128.7 6 130.8 C4.4 125.7 16.4 121.9 18 127 C19.6 121.9 31.6 125.7 30 130.8 C33.9 128.7 38.9 137.9 35 140',
    },
    {
      d: 'M157.7 145.1 C160.6 149.1 151.3 156 148.4 152 C148.4 157.5 135.4 157.5 135.4 152 C132.4 155.9 123.2 148.8 126.2 144.9 C121.9 144.9 122 134.9 126.3 134.9 C123.4 130.9 132.7 124 135.6 128 C135.6 122.5 148.6 122.5 148.6 128 C151.6 124.1 160.8 131.2 157.8 135.1 C162.1 135.1 162 145.1 157.7 145.1',
    },
    { d: 'M16 153 V160 M21 153 V160 M140 153 V160 M145 153 V160' },
    { d: 'M34 150 H126', role: 'ambient' },
    shadow(80, 166, 60),
  ],
} satisfies Drawings

/** The Zoldycks' later stages: each power, and Kalluto's place in the Troupe. */
export const zoldyckRedrawn: Redrawings = {
  zeno: [
    // The same robe with the aura dragon of Dragon Head rising over its far
    // shoulder in open lines, the accent still on the panel: Zeno sends the
    // dragon at Chrollo, episode 52 / chapter 99. Dragon Lance in the same
    // fight and the later Dragon Dive are the same dragon and keep this.
    {
      episode: 52,
      chapter: 99,
      value: [
        ...ZENO_ROBE,
        ...moved(
          DRAGON_HEAD.map((stroke) => {
            return { ...stroke, role: 'ambient' as const }
          }),
          'translate(104 66) scale(0.36)',
        ),
        shadow(78, 186, 44),
      ],
    },
  ],
  silva: [
    // The same top and wristbands with a large orb of aura round each
    // band, open lines with no accent: Silva throws the two orbs at Chrollo,
    // episode 52 / chapter 99.
    {
      episode: 52,
      chapter: 99,
      value: [
        ...SILVA_TOP,
        { d: SILVA_BAND, role: 'accent' },
        {
          d: `${circle(54, 170, 22)} ${circle(108, 171, 19)}`,
          role: 'ambient',
        },
        shadow(80, 194, 50),
      ],
    },
  ],
  kalluto: [
    // The same furisode with the Troupe's spider beside it as a symbol, not
    // on the garment, since his tattoo is never shown, and with no number:
    // Nobunaga introduces him as Hisoka's replacement in the Troupe,
    // episode 72 / chapter 170.
    {
      episode: 72,
      chapter: 170,
      value: [...KALLUTO_FURISODE, ...KALLUTO_SPIDER, shadow(72, 186, 46)],
    },
    // The same furisode and spider, with his paper fan held open in tint
    // and a stream of confetti swirling up from it: he cuts the Ant's steel
    // rope with the fan and dismembers it with Dance of the Serpent's Bite,
    // episode 96 / chapter 226. The obi turns soft.
    {
      episode: 96,
      chapter: 226,
      value: [
        ...softened(KALLUTO_FURISODE),
        ...KALLUTO_SPIDER,
        ...KALLUTO_FAN,
        {
          d: 'M130 138 C150 126 154 104 138 92 C126 84 132 66 150 60',
          role: 'soft',
        },
        {
          d: 'M134 128 l4 2 M146 116 l3 3 M148 100 l4 -1 M136 94 l3 3 M132 76 l4 -1 M142 64 l3 3 M152 70 l4 1 M126 108 l3 2',
          role: 'ambient',
        },
        shadow(72, 186, 46),
      ],
    },
  ],
}
