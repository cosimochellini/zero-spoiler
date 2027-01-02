import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

const KASTRO_HAIR: Stroke[] = [
  {
    d: 'M22 48 Q18 -23 36 -39 Q54 -67 93 -58 Q143 -54 134 -5 L120 -17 L127 44 L109 26 L102 -12 L96 -35 L86 -36 L84 -20 L79 -34 L71 -34 L60 -7 L55 -15 L53 31 L44 18 L39 1 Z',
  },
  { d: 'M55 -7 Q76 44 102 -8 M67 12 V32 M92 12 V32' },
  {
    d: 'M34 14 Q27 -35 65 -46 M48 -9 Q48 -42 81 -52 M102 -43 L113 -7 M114 -35 L126 -9',
    role: 'soft',
  },
]

/** The outline of Kastro's cloak, in tint. */
const KASTRO_CLOAK_EDGE: Stroke = {
  d: 'M64 32 C46 36 30 44 24 58 L12 166 C30 172 48 172 60 166 L62 40 M96 32 C114 36 130 44 136 58 L148 166 C130 172 112 172 100 166 L98 40',
  role: 'accent',
}
/** The long folds of Kastro's cloak. */
const KASTRO_CLOAK_FOLDS: Stroke = {
  d: 'M36 72 C34 104 30 136 26 166 M124 72 C126 104 130 136 134 166',
  role: 'soft',
}
/**
 * Kastro's yellow cloak, hoodless and open down the front, falling from
 * both shoulders to below the knee: the outline in tint, its long folds,
 * and the inside of the far half hatched. His death lays this same cloak
 * on the floor of the ring.
 */
const KASTRO_CLOAK: Stroke[] = [
  KASTRO_CLOAK_EDGE,
  KASTRO_CLOAK_FOLDS,
  {
    d: 'M104 60 l-4 6 M106 88 l-5 7 M107 116 l-5 7 M108 144 l-5 7',
    role: 'ambient',
  },
]

/**
 * The neck of Kastro's white robe under the cloak: the collar, and the left
 * side crossing over the right. Both his drawings keep it.
 */
const KASTRO_COLLAR: Stroke[] = [
  { d: 'M64 32 Q80 40 96 32' },
  { d: 'M64 32 L92 98 M96 32 L80 66', role: 'soft' },
]

/**
 * Kastro as he stands in the ring: the collar, the robe's black edging
 * hatched down its front and its hem, under the cloak.
 */
const KASTRO: Stroke[] = [
  ...KASTRO_COLLAR,
  {
    d: 'M70 32 L95 90 M72 40 l2 -2 M78 54 l2 -2 M84 68 l2 -2 M90 82 l2 -2',
    role: 'ambient',
  },
  { d: 'M62 160 H98 M80 98 L84 160', role: 'soft' },
  ...KASTRO_CLOAK,
]

/**
 * Kastro's Double: the same cloak and collar again, whole in the muted ink
 * and with no hatching, since the Double is made from the image in his mind
 * and never takes the stains of the fight.
 */
const KASTRO_DOUBLE: Stroke = {
  d: [KASTRO_CLOAK_EDGE, KASTRO_CLOAK_FOLDS, ...KASTRO_COLLAR]
    .map((stroke) => stroke.d)
    .join(' '),
  role: 'ambient',
}

/**
 * One of Kastro's hands set as a tiger's upper jaw, side on and facing
 * right: the white sleeve, its cuff seen open with the black edging in
 * tint, the back of the hand and the fingers curled down like fangs, the
 * palm and thumb beneath, and the knuckles.
 */
const TIGER_JAW: Stroke[] = [
  {
    d: 'M2 50 Q14 47 27 50 M2 86 Q14 86 27 84 M36 52 C56 44 84 44 112 62 Q126 70 124 86 L118 102 L114 88 M36 82 C50 84 60 82 70 80 M56 82 Q60 98 76 98 L84 92',
  },
  { d: ellipse(30, 67, 6, 17), role: 'accent' },
  {
    d: 'M100 56 Q114 66 110 84 L104 98 L102 86 M88 52 Q102 62 98 80 L92 94 L90 82 M76 50 Q90 60 86 76 L80 88 L78 78',
    role: 'soft',
  },
]

/**
 * Tiger Bite Fist: Kastro's two hands as a tiger's jaws, the lower one the
 * upper turned over, with the open lines of the bite closing between them.
 * The ability's drawing and his own share it.
 */
const TIGER_BITE_HANDS: Stroke[] = [
  ...TIGER_JAW,
  ...moved(softened(TIGER_JAW), 'translate(0 236) scale(1 -1)'),
  { d: 'M122 108 l14 -4 M124 118 h16 M122 128 l14 4', role: 'ambient' },
]

/**
 * Riehlvelt's wheelchair side on, facing right: the big wheel with its hand
 * rim in tint, spokes and hub, the frame, seat and small front wheel, and
 * the handles of his two whips standing in their holder at the back with
 * the lashes coiled. His drawing and Aura Burst's share it.
 */
const RIEHLVELT_CHAIR: Stroke[] = [
  { d: ellipse(62, 112, 34, 36) },
  { d: ellipse(62, 112, 27, 29), role: 'accent' },
  {
    d: `M62 83 V141 M35 112 H89 M43 92 L81 132 M81 92 L43 132 ${circle(62, 112, 4)}`,
    role: 'soft',
  },
  { d: 'M92 94 A34 36 0 0 1 102 136', role: 'soft' },
  { d: 'M40 94 H112 L124 86 H56 M40 94 L36 38 H24 M112 94 L124 132 H138' },
  { d: 'M38 66 H98 V94 M52 66 L50 40', role: 'soft' },
  { d: `${circle(128, 143, 7)} M128 136 L124 130`, role: 'soft' },
  {
    d: 'M26 96 V70 H34 V96 M27 70 L20 36 M33 70 L36 34 M21.5 44 l4 -1 M34 44 l4 1',
  },
  { d: `${ellipse(20, 34, 6, 3)} ${ellipse(36, 32, 6, 3)}`, role: 'soft' },
  { d: 'M41 50 l7 3 M42 60 l7 3 M44 80 l7 3', role: 'ambient' },
]

/**
 * Aura Burst: open lines of aura streaming back from the back of
 * Riehlvelt's chair, behind the whip holder.
 */
const AURA_JET: Stroke = {
  d: 'M18 74 L2 68 M18 84 L-2 84 M18 94 L2 100 M20 64 L8 56',
  role: 'ambient',
}

/**
 * One of Gido's dancing tops on its point, seen a little from above: the
 * rim of its top face and its body narrowing to the point, the band round
 * its widest part in tint, the stem and the light along its near side. His
 * drawing and the drawings of his three abilities share it.
 */
const GIDO_TOP: Stroke[] = [
  {
    d: 'M54 72 C54 60 106 60 106 72 C106 84 54 84 54 72 Z M54 72 C54 92 64 112 76 130 L80 140 L84 130 C96 112 106 92 106 72',
  },
  {
    d: 'M55 88 C70 96 90 96 105 88 M58 96 C72 104 88 104 102 96',
    role: 'accent',
  },
  {
    d: `${ellipse(80, 66, 6, 2)} M74 66 V56 H86 V66 M62 80 Q62 96 70 112`,
    role: 'soft',
  },
]

/**
 * Gido spinning as a top, Tornado Top: the conical hat in tint, his robe
 * flared into a bell below it and his metal peg leg as the point. No face.
 */
const GIDO_SPINNING: Stroke[] = [
  { d: `M44 60 L80 20 L116 60 ${ellipse(80, 60, 36, 9)}`, role: 'accent' },
  {
    d: `M58 68 C60 96 44 114 24 126 M102 68 C100 96 116 114 136 126 ${ellipse(80, 126, 56, 12)}`,
  },
  { d: 'M72 138 L77 168 L80 176 L83 168 L88 138' },
]

/** The open lines of Gido's turn round the bell of his robe and his peg. */
const SPIN_ARCS: Stroke = {
  d: 'M14 98 Q6 118 18 136 M146 98 Q154 118 142 136 M56 156 Q80 168 104 156',
  role: 'ambient',
}

/**
 * One of Gido's spinning tops on its point, its far side hatched and its
 * turn drawn as open lines; his wooden cane lies behind it and a second top
 * has fallen on its side: the tops he spins along his cane in Gon's first
 * 200th-floor match, episode 29 / chapter 49. His Tornado Top stage keeps it.
 */
const GIDO: Stroke[] = [
  ...GIDO_TOP,
  { d: 'M96 106 l6 -6 M90 118 l6 -6 M100 92 l5 -5', role: 'ambient' },
  { d: 'M40 70 Q34 88 42 104 M120 70 Q126 88 118 104', role: 'ambient' },
  {
    d: 'M14 156 L146 128 M16 162 L148 134 M14 156 Q10 160 16 162 M146 128 C152 124 156 132 148 134',
  },
  {
    d: 'M112 150 C112 142 126 138 130 144 L142 160 L124 160 C118 160 112 156 112 150 Z M130 144 C134 150 128 158 124 160',
    role: 'soft',
  },
  shadow(80, 172, 50),
]

/**
 * The Heavens Arena records (#896), each at its named scene, graded and
 * redrawn in #897.
 */
export const HEAVENS_ARENA_DRAWINGS = {
  // Zushi's karate gi from the front, the black turtleneck hatched in the
  // V of its crossed lapels, the cuffs seen open, and the red belt with its
  // knot in tint: the Shingen-ryu pupil who bows and gives his name on the
  // 50th floor, episode 27 / chapter 45.
  'zushi': [
    // Zushi’s cropped hair and dark turtleneck above the crossed gi.
    {
      d: 'M38 60 L33 45 L37 44 L32 31 L41 33 L42 24 L55 24 L53 17 L66 18 L72 11 L80 15 L90 10 L97 16 L108 15 L109 22 L119 26 L118 32 L128 36 L122 43 L125 51 L118 63 L111 43 Q81 34 49 43 L45 63 Z',
    },
    {
      d: 'M42 57 Q24 49 31 68 Q35 76 48 74 Q80 100 113 74 Q135 73 130 58 L121 56 M60 82 L60 91 M100 82 L100 91',
    },
    {
      d: 'M51 31 l6 -5 M65 30 l6 -6 M78 30 l5 -6 M92 31 l7 -6 M106 34 l5 -5 M42 62 l2 6 M119 62 l-2 6',
      role: 'soft',
    },
    ...moved(
      [
        {
          d: 'M62 40 L30 54 L14 102 M34 110 L46 80 L46 158 H114 L114 80 L126 110 M146 102 L130 54 L98 40',
        },
        { d: 'M14 102 A10.8 4 20 1 0 34 110 A10.8 4 20 1 0 14 102' },
        { d: 'M146 102 A10.8 4 -20 1 1 126 110 A10.8 4 -20 1 1 146 102' },
        { d: `${ellipse(80, 38, 14, 4)} M66 38 V44 M94 38 V44`, role: 'soft' },
        { d: 'M62 40 L94 116 M98 40 L82 78 M70 40 L98 106', role: 'soft' },
        {
          d: 'M71 48 L76 44 M73 56 L82 48 M77 64 L86 56 M81 72 L89 64 M70 44 l3 -3 M88 46 l4 -3',
          role: 'ambient',
        },
        {
          d: 'M46 116 H72 M88 116 H114 V126 H88 M72 126 H46 V116 M74 114 L86 114 L88 128 L72 128 Z M76 128 L68 150 M84 128 L94 150',
          role: 'accent',
        },
        { d: 'M100 126 L102 158 M36 76 l4 10 M124 76 l-4 10', role: 'soft' },
        {
          d: 'M104 134 l7 -5 M104 146 l7 -5 M104 92 l7 -5 M104 104 l7 -5',
          role: 'ambient',
        },
      ],
      'translate(14 55) scale(0.82 0.77)',
    ),
    shadow(80, 188, 46),
  ],
  // Wing's light shirt in a 3/4 view, cropped at the hips: the far sleeve
  // turning away and hatched, the near cuff seen open, the belt buckle a
  // small block, and on the near side the shirttail hanging out over the
  // belt in tint while the far side is tucked in. Zushi points the shirttail
  // out as his teacher arrives and gives his name, episode 27 / chapter 45.
  // The loose fringe falls over his wire frames.
  'wing': [
    // Wing’s untidy hair and wide wire frames.
    {
      d: 'M43 66 L34 45 L21 48 L35 33 L19 35 L43 20 Q55 8 79 16 L88 8 L88 14 Q114 10 126 29 L145 40 L126 40 L136 53 L116 47 L113 65 L103 41 L91 39 L92 56 L83 38 L69 38 L62 52 L62 37 L52 40 Z',
    },
    {
      d: 'M36 59 Q53 53 73 59 Q77 77 55 74 Q40 73 36 59 Z M86 59 Q102 54 123 59 Q119 76 101 74 Q86 74 86 59 Z M73 61 Q80 57 86 61',
    },
    {
      d: 'M48 73 L68 87 H90 L110 73 M42 32 Q60 19 75 22 M92 21 Q108 22 117 32',
      role: 'soft',
    },
    ...moved(
      [
        { d: 'M60 34 L68 50 L84 42 L92 50 L102 32 Q82 40 60 34' },
        {
          d: 'M60 34 L30 46 L18 112 M34 118 L42 74 L44 122 M102 32 L122 42 L132 106 M120 110 L116 74 L114 120',
        },
        { d: 'M18 112 A9 4 20 1 0 34 118 A9 4 20 1 0 18 112', role: 'soft' },
        {
          d: 'M84 42 Q86 84 86 124 M85 58 h0.01 M85.6 74 h0.01 M86 90 h0.01 M86 106 h0.01',
          role: 'soft',
        },
        {
          d: 'M120 110 L132 106 L133 112 L121 116 Z M122 50 l6 4 M124 62 l7 4 M126 74 l7 4 M128 86 l6 4 M129 98 l5 3',
          role: 'ambient',
        },
        {
          d: 'M86 126 L114 122 M86 136 L114 132 M90 122 h10 v15 h-10 Z M100 122 l3 -2 v15 l-3 2',
        },
        {
          d: 'M44 120 C40 134 36 148 38 160 C54 154 72 158 88 164 V126',
          role: 'accent',
        },
        {
          d: 'M56 128 l-4 26 M70 128 l-1 28 M48 60 l4 10 M98 60 l3 14',
          role: 'soft',
        },
        { d: 'M42 160 L43 170 M88 164 V170 M114 132 L115 170', role: 'soft' },
      ],
      'translate(14 65) scale(0.8 0.68)',
    ),
    shadow(80, 192, 50),
  ],
  // One of Gido's spinning tops on its point, seen a little from above, the
  // band round its widest part in tint and the turn drawn as open lines; his
  // wooden cane lies behind it and a second top has fallen on its side: the
  // tops he spins along his cane in Gon's first 200th-floor match, episode
  // 29 / chapter 49.
  'gido': GIDO,
  // Sadaso's tunic from the front, his right sleeve round an arm, its cuff
  // seen open, and his empty left sleeve hanging flat beside it in tint;
  // out of that sleeve grows the enormous arm of aura he makes to replace
  // the one he lost, its open hand reaching across, in open lines: he seizes
  // Zushi with it before his match with Killua, episode 33 / chapter 57.
  'sadaso': [
    ...moved(
      [
        { d: `${ellipse(80, 30, 14, 4)} M66 30 V36 M94 30 V36` },
        { d: 'M66 34 L40 44 L26 118 M42 122 L48 74 L48 172 H114 V62' },
        {
          d: 'M26 118 A8 3.5 12 1 0 42 122 A8 3.5 12 1 0 26 118',
          role: 'soft',
        },
        {
          d: 'M94 34 L116 42 C122 70 124 104 120 140 L131 143 C134 108 132 74 124 46',
          role: 'accent',
        },
        {
          d: 'M122 64 C126 92 126 118 124 141 M118 136 L124 141',
          role: 'soft',
        },
        { d: 'M80 36 V172 M56 90 Q60 120 58 166 M38 66 l6 8', role: 'soft' },
        {
          d: 'M94 70 l8 -5 M94 94 l8 -5 M94 118 l8 -5 M94 142 l8 -5 M94 164 l8 -5',
          role: 'ambient',
        },
      ],
      'translate(50 114) scale(0.72) translate(-80 -100)',
    ),
    {
      d: 'M80 144 C94 170 136 150 138 98 M88 140 C100 146 124 136 124 98 M124 98 C116 88 112 80 110 72 L92 58 Q86 52 94 48 L108 56 L104 18 Q108 10 114 16 L118 44 L122 10 Q128 4 132 10 L130 44 L140 16 Q146 12 148 20 L140 48 L150 34 Q156 30 156 38 L144 66 C140 78 138 88 138 98',
      role: 'ambient',
    },
    shadow(52, 182, 36),
  ],
  // Riehlvelt's wheelchair side on, facing right, the hand rim of its big
  // wheel in tint and his two whips in their holder at the back, with the
  // jet of Aura Burst streaming from the back of the chair: the chair he
  // fights from and the dash he dodges Killua with, episode 34 / chapter 59.
  // No switch is shown thrown.
  'riehlvelt': [
    ...moved([...RIEHLVELT_CHAIR, AURA_JET], 'translate(14 0)'),
    { d: 'M4 150 H156', role: 'ambient' },
    shadow(94, 158, 56),
  ],
  // Kastro in his yellow cloak, its edge in tint, and his Double half a
  // step behind him, whole in the muted ink; before them, his two hands
  // set as a tiger's jaws for Tiger Bite Fist. He shows both against
  // Hisoka in his opening episode, episode 31 / chapter 53, a chapter after
  // he is named, chapter 52.
  'kastro': [
    ...moved(
      [
        KASTRO_DOUBLE,
        ...KASTRO_HAIR.map((stroke): Stroke => ({
          ...stroke,
          role: 'ambient',
        })),
      ],
      'translate(46 90) scale(0.53) translate(-80 -100)',
    ),
    ...moved(
      [...KASTRO, ...KASTRO_HAIR],
      'translate(110 95) scale(0.56) translate(-80 -100)',
    ),
    ...moved(
      softened(TIGER_BITE_HANDS),
      'translate(58 156) scale(0.44) translate(-70 -118)',
    ),
    shadow(92, 186, 56),
  ],
  // The tower from the city at its foot: round storeys stepping in to a mast
  // far above the blocks and the clouds, the highest of its ledges in tint:
  // episode 27 / chapter 44. The arc keeps its own view of the tower.
  'heavens-arena': [
    {
      d: 'M38 131.5 L38 118 L50 118 L50 137.5 M108 135.5 L108 114 L120 114 L120 154 M60 115.3 L60 137.5 M60 152.2 C60.9 156.8 92.1 157.2 98.8 153.5 M100 136.2 L100 115.3',
    },
    {
      d: 'M38 118 L43 115 L55 115 L55 137.5 M50 118 L55 115 M44 140 L49 137 H63 V151 L58 154 M58 140 L63 137 M75 24 C75 23.4 77.2 23 80 23 C82.8 23 85 23.4 85 24 C85 24.6 82.8 25 80 25 C77.2 25 75 24.6 75 24 Z',
      role: 'soft',
    },
    {
      d: 'M108 114 L113 111 L125 111 L125 128 M124.5 151.3 L120 154 M120 114 L125 111 M12 134 v12 M17 134 v12 M27 142 H33 M27 148 H33 M129 136 v12 M134 136 v12',
      role: 'soft',
    },
    {
      d: 'M56 110 L56 113 C56 119.4 104 119.4 104 113 L104 110 M56 110 C56 108.3 60.2 106.9 66.5 106 M93.5 106 C99.8 106.9 104 108.3 104 110 C104 112.7 93.3 114.8 80 114.8 C66.7 114.8 56 112.7 56 110',
    },
    {
      d: 'M66 82.8 L66 110 C66 113.7 94 113.7 94 110 L94 82.8 M80 23 V0 M8 154 V126 H22 V154 M138 154 V136 H151 V154',
    },
    {
      d: 'M66 76 C66 75.1 68.2 74.3 71.5 73.8 M88.5 73.8 C91.8 74.3 94 75.1 94 76 M124 128 L129 125 L143 125 L143 133.6 M138 128 L143 125',
      role: 'soft',
    },
    {
      d: 'M62 78 L62 81 C62 85.8 98 85.8 98 81 L98 78 M62 78 C62 76.6 65.9 75.4 71.5 74.8 M88.5 74.8 C94.1 75.4 98 76.6 98 78 C98 80 89.9 81.6 80 81.6 C70.1 81.6 62 80 62 78',
    },
    {
      d: 'M71 45.3 L71 78 C71 80.4 89 80.4 89 78 L89 45.3 M124 154 V128 H138 V154 M96 154 V138 H111 V154 M75 24 L75 40 C75 41.3 85 41.3 85 40 L85 24 M22 154 V134 H38 V154 M44 154 V140 H58 V154',
    },
    {
      d: 'M65 40 L65 43 C65 47.5 95 47.5 95 43 L95 40 M65 40 C65 38.5 69.4 37.2 75.5 36.8 M84.5 36.8 C90.6 37.2 95 38.5 95 40 C95 41.9 88.3 43.4 80 43.4 C71.7 43.4 65 41.9 65 40',
      role: 'accent',
    },
    {
      d: 'M71 122 V150 M80 122 V152 M89 122 V150 M75 88 V108 M80 88 V109 M85 88 V108 M80 52 V74 M8 126 L13 123 L27 123 L27 131.6 M22 126 L27 123 M22 134 L27 131 H43 V151 L38 154 M38 134 L43 131',
      role: 'soft',
    },
    {
      d: 'M98 122 L92 127 M98 133 L92 138 M96.5 145.3 L92 149 M93 90 l-5 4 M93 100 l-5 4 M88 54 l-4 3 M88 64 l-4 3',
      role: 'ambient',
    },
    {
      d: 'M14 92 C6 92 7.1 81.7 17.5 82.8 C18.6 71.3 35.8 70.2 38.2 81.7 C46.2 77.1 52 84 49.7 86.3 C55.4 86.3 55.4 92 50.8 92 Z',
      role: 'ambient',
    },
    {
      d: 'M106 64 C98 64 99.1 53.7 109.5 54.8 C110.6 43.3 127.9 42.2 130.2 53.7 C138.2 49.1 144 56 141.7 58.3 C147.4 58.3 147.4 64 142.8 64 Z',
      role: 'ambient',
    },
    {
      d: 'M138 136 L143 133 H156 V151 L151 154 M151 136 L156 133 M96 138 L101 135 H116 V151 L111 154 M111 138 L116 135',
      role: 'soft',
    },
    { d: 'M-2 154 H162', role: 'ambient' },
    shadow(80, 163, 66),
  ],
} satisfies Drawings

/**
 * The Heavens Arena drawings that change with the story: Gido's Tornado Top
 * and Kastro's death.
 */
export const heavensArenaRedrawn: Redrawings = {
  gido: [
    // The same top and cane, and behind them Gido himself spinning on his
    // peg leg, the drawing of Tornado Top made small: he throws Gon out of
    // the ring with it, episode 30 / chapter 50. No face.
    {
      episode: 30,
      chapter: 50,
      value: [
        ...GIDO,
        ...moved(
          softened([...GIDO_SPINNING, SPIN_ARCS]),
          'translate(128 34) scale(0.3) translate(-80 -100)',
        ),
      ],
    },
  ],
  kastro: [
    // The same cloak and collar laid open on the floor of the ring,
    // empty: Hisoka's cards kill him at the end of their match, episode 32 /
    // chapter 54. No cards and no body are drawn.
    {
      episode: 32,
      chapter: 54,
      value: [
        ...moved(
          KASTRO_CLOAK,
          'translate(80 142) rotate(-6) scale(0.95 0.4) translate(-80 -100)',
        ),
        ...moved(
          KASTRO_COLLAR,
          'translate(80 142) rotate(-6) scale(0.95 0.4) translate(-80 -100)',
        ),
        { d: 'M4 140 L20 112 M140 112 L156 140', role: 'ambient' },
        { d: 'M4 112 H156', role: 'ambient', dashed: true },
        shadow(80, 182, 64),
      ],
    },
  ],
}
