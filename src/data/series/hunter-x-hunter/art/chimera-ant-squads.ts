import {
  type Drawings,
  moved,
  type Redrawings,
  type Stroke,
} from '~/data/art/stroke'
import { dots, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * Yunju's near foreleg standing, side on and facing left: the knee, the
 * fetlock bulging behind, the pastern sloping to the hoof, the hoof's wall
 * in tint, and the back of the leg hatched. His death lays this same leg
 * on its side.
 */
const YUNJU_LEG: Stroke[] = [
  { d: 'M54 76 C58 92 60 104 62 116 C62 124 60 130 58 136' },
  { d: 'M84 86 C82 98 80 108 82 116 C88 124 86 132 80 140' },
  { d: 'M58 136 L46 158 H84 L80 140', role: 'accent' },
  { d: 'M58 136 Q70 142 80 140 M50 151 Q66 154 82 152', role: 'soft' },
  { d: 'M60 100 Q70 104 81 100 M82 116 Q88 120 86 126', role: 'soft' },
  { d: 'M72 106 l6 -4 M72 122 l6 -4', role: 'ambient' },
]

/**
 * The rest of his horse half in 3/4 above and behind the leg: the curve of
 * the chest, the belly running back out of the frame, hatched beneath, and
 * the far foreleg.
 */
const YUNJU_BODY: Stroke[] = [
  { d: 'M156 26 C118 18 80 20 60 34 C46 44 44 62 54 76' },
  { d: 'M156 86 C138 92 110 92 84 86' },
  {
    d: 'M98 90 C98 108 100 124 104 138 L98 152 H120 L116 138 C114 124 112 108 112 91',
    role: 'soft',
  },
  { d: 'M110 86 l6 -5 M126 88 l6 -5 M142 86 l6 -5', role: 'ambient' },
  { d: 'M102 106 l6 -4 M104 122 l6 -4', role: 'ambient' },
]

/**
 * Rammot's forearm raised in a fist, three feathers along its outer edge in
 * tint with their shafts soft, the knuckles in soft lines and the underside
 * hatched. His death lays the same arm on the ground.
 */
const RAMMOT_ARM: Stroke[] = [
  { d: 'M50 170 L66 92 M86 174 L98 98' },
  {
    d: 'M66 92 C58 80 60 60 74 54 C84 50 100 52 106 62 C112 72 108 90 98 98 Z',
  },
  {
    d: 'M74 54 Q78 66 74 76 M88 52 Q92 64 88 76 M100 58 Q104 70 100 80',
    role: 'soft',
  },
  {
    d: 'M66 92 Q60 82 70 76 Q82 74 86 84 M64 102 Q82 108 97 104',
    role: 'soft',
  },
  {
    d: 'M63 106 C50 108 36 118 28 134 C44 130 56 122 61 116 M59 126 C46 128 32 138 24 154 C40 150 52 142 57 136 M55 146 C42 148 30 158 24 172 C38 168 48 162 53 156',
    role: 'accent',
  },
  { d: 'M61 111 L34 128 M57 131 L30 148 M53 151 L30 166', role: 'soft' },
  { d: 'M90 118 l6 -4 M88 134 l6 -4 M86 150 l6 -4', role: 'ambient' },
]

/**
 * Hagya's foot in its sandal, side on and facing left: the leg with its
 * tiger stripes soft and its far side hatched, the foot and its toes on the
 * sole, the sole's edge, and the strap over the instep in tint. His death
 * lays it on its side.
 */
const HAGYA_FOOT: Stroke[] = [
  { d: 'M60 18 C58 54 58 90 62 118 M100 18 C104 54 104 92 102 124' },
  {
    d: 'M62 118 C50 124 36 132 26 140 Q20 146 26 152 H108 Q114 146 110 134 Q108 128 102 124',
  },
  { d: 'M20 152 Q18 160 26 160 H110 Q118 160 114 152', role: 'soft' },
  {
    d: 'M40 136 C52 132 62 136 68 152 M52 129 C66 128 76 134 80 152',
    role: 'accent',
  },
  { d: 'M30 142 q-3 5 0 10 M37 138 q-3 6 0 13', role: 'soft' },
  {
    d: 'M60 36 Q72 41 84 35 M59 58 Q70 63 82 57 M60 80 Q70 85 84 79 M62 102 Q72 106 82 101',
    role: 'soft',
  },
  {
    d: 'M92 30 l7 -4 M94 50 l7 -4 M95 70 l7 -4 M95 90 l7 -4 M96 110 l6 -4',
    role: 'ambient',
  },
  { d: 'M96 138 l6 -4 M100 146 l6 -4', role: 'ambient' },
]

const LEOL: Stroke[] = [
  {
    d: 'M16 87 L6 92 L16 72 L5 76 L15 56 L7 57 L23 39 L14 37 L36 27 L30 19 L51 22 L48 12 L63 18 L70 6 L78 18 L93 10 L91 21 L112 17 L104 26 L123 31 L115 36 L136 53 L126 52 L136 72 L124 66 L132 91 L112 78 L114 103 L97 90 L93 120 L82 92 M54 93 L42 122 L35 92 L21 107 L24 81 Z',
  },
  {
    d: 'M40 60 L33 38 L51 46 Q69 37 88 46 L106 37 L98 59 L96 78 Q69 111 42 79 Z',
  },
  {
    d: 'M42 60 L54 65 L43 64 M43 70 L55 74 L45 75 M96 59 L85 65 L96 63 M95 69 L84 74 L94 74',
  },
  {
    d: 'M23 70 L35 52 M19 52 L38 32 M54 39 L42 27 M64 37 L56 24 M74 38 L79 24 M90 38 L96 29 M105 55 L117 73 M31 72 L28 90 M103 70 L108 90',
    role: 'soft',
  },
  {
    d: 'M42 119 L56 142 M91 118 L78 142 M57 158 Q45 132 68 132 Q89 134 77 156 L74 157 V164 H59 V158 Z',
  },
  {
    d: 'M63 164 V158 M68 164 V158 M73 164 V158 M59 144 l4 4 M71 148 l4 -4',
    role: 'soft',
  },
  { d: 'M17 88 Q5 105 5 158' },
]

/**
 * Rental Pod in 3/4 view: a small slab like a music player, its far edge
 * hatched, the receipt it prints, its end torn, in tint, and the display
 * listing the names he may borrow from; the dot beside each, for the uses
 * the device records, is the drawing's own reading. No button or wheel: no
 * source read for it describes one.
 */
const RENTAL_POD: Stroke[] = [
  ...moved(LEOL, 'translate(0 3) scale(0.75)'),
  ...moved(
    [
      ...moved(
        [
          {
            d: 'M8 0 H52 Q60 0 60 8 V88 Q60 96 52 96 H8 Q0 96 0 88 V8 Q0 0 8 0 Z',
          },
          {
            d: 'M4 1 L8 -4 Q9 -5 11 -5 H14 M46 -5 H59 Q67 -5 67 3 V83 Q67 87 64 90 L58 94 M58 2 L65 -3',
          },
          {
            d: 'M14 -3 C13 -16 18 -28 14 -43 L19.3 -38 L24.6 -44 L30 -39 L35.3 -45 L40.6 -40 L46 -45 C50 -30 45 -16 46 -3 Z',
            role: 'accent',
          },
          { d: 'M21 -30 H40 M21 -21 H35 M21 -12 H39', role: 'soft' },
          {
            d: 'M12 10 H48 Q51 10 51 13 V55 Q51 58 48 58 H12 Q9 58 9 55 V13 Q9 10 12 10 Z',
          },
          { d: 'M16 22 H34 M16 34 H38 M16 46 H31', role: 'soft' },
          {
            d: dots([
              [44, 22],
              [44, 34],
              [44, 46],
            ]),
          },
          {
            d: 'M61 24 l5 -5 M61 40 l5 -5 M61 56 l5 -5 M61 72 l5 -5',
            role: 'ambient',
          },
        ],
        'translate(40 66) rotate(-10) scale(1.15)',
      ),
    ],
    'translate(61 56) scale(0.68)',
  ),
  shadow(84, 184, 48),
]

/**
 * Zazan's scorpion tail arched over, its rings soft, the bulb and barbed
 * stinger in tint and the underside hatched. Her drawing, her death and
 * Queen Shot's drawing keep it.
 */
const ZAZAN_TAIL: Stroke[] = [
  { d: 'M26 146 C20 102 34 52 74 38 C100 30 122 38 128 56' },
  { d: 'M56 148 C50 110 58 72 80 62 C96 56 108 60 114 68' },
  {
    d: 'M25 124 Q40 118 53 126 M28 100 Q42 94 54 102 M38 78 Q50 74 60 84 M54 54 Q64 56 70 68 M78 38 Q82 50 84 62 M102 34 Q102 46 100 58',
    role: 'soft',
  },
  {
    d: 'M128 56 C142 64 142 88 128 96 C118 100 108 90 114 68 M121 98 C116 110 104 114 92 112 C102 108 108 102 112 94',
    role: 'accent',
  },
  { d: 'M122 66 Q130 72 130 84', role: 'soft' },
  {
    d: 'M58 138 l6 -3 M58 122 l6 -3 M60 106 l6 -3 M64 90 l6 -3 M72 76 l6 -4',
    role: 'ambient',
  },
  { d: 'M116 86 l5 -4 M120 92 l5 -4', role: 'ambient' },
]

/** The colony’s squad leaders and officers (#1021). */
export const CHIMERA_ANT_SQUADS_DRAWINGS = {
  // Zazan's scorpion tail arched over from the small of her back, its
  // segments ringed in soft lines, the underside hatched, and the bulb and
  // barbed stinger at its tip in tint: the Squadron Leader whose squad
  // Cheetu reports on, chapter 189, and who stings Pokkle, episode 80. No
  // heart is drawn on the bulb.
  zazan: [
    {
      d: 'M56 10 C17 6 36 42 12 50 Q4 56 11 67 Q4 51 24 61 C3 75 29 90 9 111 Q30 104 26 86 Q46 81 39 61 M56 10 Q81 3 90 30 Q94 43 112 39 Q129 36 129 51 Q124 40 112 49 Q99 57 88 44 C86 61 108 59 103 83 Q98 73 90 75 Q74 78 79 56',
    },
    {
      d: 'M39 61 Q31 45 47 28 Q57 36 70 27 Q85 40 79 56 Q59 92 39 61 Z M52 72 L49 83 L21 97 M67 71 L70 82',
    },
    { d: 'M55 39 Q59 27 63 39 L59 47 Z M46 36 l2 4 M70 36 l-2 4' },
    {
      d: 'M48 17 C30 20 46 51 20 53 M58 16 L57 27 M69 15 C86 21 79 46 100 48 M32 63 Q24 70 30 77 M87 56 Q84 67 95 69',
      role: 'soft',
    },
    ...moved(ZAZAN_TAIL, 'translate(32 58) scale(0.76)'),
    shadow(80, 170, 50),
  ],
  // Pike as a spider seen from behind, hanging from his web on the strand
  // he shoots, the strand in tint, the four legs a side bent at the joints
  // and the far side of the body hatched: the officer Zazan scolds by name
  // after he kills a man caught in his web, chapter 190. No face.
  pike: [
    { d: 'M80 14 V58', role: 'accent' },
    { d: 'M80 14 L44 2 M80 14 L116 2 M80 14 V2', role: 'ambient' },
    { d: 'M58 8 Q68 4 80 6 Q92 4 102 8', role: 'ambient' },
    { d: ellipse(80, 84, 22, 26) },
    { d: ellipse(80, 122, 14, 12) },
    {
      d: 'M68 116 L40 98 L26 116 M67 122 L36 120 L22 142 M69 128 L44 140 L36 164 M72 132 L58 154 L56 176',
    },
    {
      d: 'M68 116 L40 98 L26 116 M67 122 L36 120 L22 142 M69 128 L44 140 L36 164 M72 132 L58 154 L56 176',
      transform: 'matrix(-1 0 0 1 160 0)',
    },
    { d: 'M64 72 Q80 80 96 72 M62 90 Q80 98 98 90', role: 'soft' },
    { d: 'M74 60 Q80 64 86 60', role: 'soft' },
    { d: 'M90 66 l6 -4 M92 82 l7 -4 M90 98 l6 -4', role: 'ambient' },
    shadow(80, 186, 34),
  ],
  // Yunju's horse half in 3/4, the near foreleg with its hoof in tint under
  // the curve of the chest: the centaur Squadron Leader who hunts humans to
  // keep as pets, episode 79, and whose body Kite stands over, chapter 193.
  yunju: [
    ...YUNJU_BODY,
    ...YUNJU_LEG,
    { d: 'M4 158 H156', role: 'ambient', dashed: true },
    shadow(84, 168, 56),
  ],
  // Baro rolled into his armadillo ball for the charge he aims at Gon, the
  // bands of the shell in soft lines with their plates, the widest band in
  // tint, the tail he steers with curled out behind and his head plate
  // tucked in: chapter 195, where he is drawn by lot to fight Gon and dies
  // in the fight, so this drawing stays.
  baro: [
    { d: ellipse(84, 104, 44, 44) },
    {
      d: 'M58 68 Q84 86 110 68 M44 88 Q84 112 124 88 M44 124 Q84 146 124 124',
      role: 'soft',
    },
    { d: 'M42 104 Q84 130 126 104', role: 'accent' },
    {
      d: 'M70 78 l-2 6 M84 80 v8 M98 78 l2 6 M60 98 l-2 8 M84 104 v10 M108 98 l2 8 M64 124 l-1 6 M104 124 l1 6',
      role: 'soft',
    },
    { d: 'M40 110 C28 114 22 128 30 138 C34 142 40 140 40 134', role: 'soft' },
    { d: 'M96 136 C100 146 112 146 116 136', role: 'soft' },
    { d: 'M114 120 l6 -6 M118 108 l5 -5 M120 94 l4 -4', role: 'ambient' },
    { d: 'M142 82 h10 M146 98 h10 M144 114 h10', role: 'ambient' },
    { d: 'M4 150 H156', role: 'ambient', dashed: true },
    shadow(84, 158, 40),
  ],
  // Rammot's feathered forearm in a fist, the arm that fights Gon and
  // Killua over his kill, the officer named at the nest, chapter 192, and
  // told by his Squadron Leader not to eat a child, episode 79.
  rammot: [
    { d: 'M51 46 C47 1 112 1 109 46 L103 69 L80 89 L57 69 Z' },
    {
      d: 'M53 51 C36 48 13 41 4 28 Q28 26 52 43 M107 51 Q139 48 156 28 Q134 26 108 43',
    },
    {
      d: 'M52 44 Q63 18 80 46 Q96 18 108 44 M57 62 L38 55 M57 67 L38 65 M103 62 L122 55 M103 67 L122 65',
    },
    {
      d: 'M59 29 L65 20 M66 30 L72 18 M76 31 L78 17 M85 32 L90 18 M97 28 L99 23 M16 32 L43 44 M144 32 L117 44',
      role: 'soft',
    },
    {
      d: 'M61 74 L59 87 L21 103 L9 134 M99 74 L101 87 L139 103 L151 134 M32 99 L40 116 L53 112 M125 99 L119 116 L104 112',
    },
    ...moved(RAMMOT_ARM, 'translate(30 61) scale(0.67)'),
    shadow(80, 186, 45),
  ],
  // Baital's tail lifting out of a bank of smoke and turning toward the
  // viewer at its end, so its underside shows, hatched; the plume of hair
  // at its tip one tuft in tint, its strands soft; the smoke in open curls:
  // the Squadron Leader who loses touch with the other squads in Morel's
  // smoke, chapter 205.
  baital: [
    { d: 'M10 136 C38 122 60 92 86 72 C102 60 120 58 130 66' },
    { d: 'M20 148 C48 132 70 104 94 86 C104 79 112 78 118 82' },
    { d: 'M118 82 C120 74 126 68 130 66', role: 'soft' },
    {
      d: 'M118 82 L114 98 L122 93 L121 110 L129 101 L133 118 L137 104 L147 113 L145 98 L157 101 L149 89 L158 80 L146 79 L150 68 L138 72 L130 66',
      role: 'accent',
    },
    { d: 'M124 86 L128 102 M130 80 L140 98 M136 74 L150 86', role: 'soft' },
    {
      d: 'M34 138 l4 -9 M48 126 l5 -9 M62 112 l5 -9 M76 98 l5 -8 M92 86 l4 -7',
      role: 'ambient',
    },
    {
      d: 'M6 160 C2 146 14 136 26 142 C30 130 48 128 54 140 C60 130 78 132 80 144 C84 136 98 136 102 146 C108 138 124 140 126 152 C132 146 148 148 150 160',
      role: 'ambient',
    },
    {
      d: 'M30 112 C22 108 22 96 32 94 C40 92 44 102 38 106 M98 124 C90 120 92 108 102 108 C110 108 112 118 106 120 M142 138 C134 134 136 124 144 124 C152 124 152 134 146 134',
      role: 'ambient',
    },
    { d: 'M40 160 Q46 152 56 154 M92 160 Q100 152 110 156', role: 'ambient' },
    shadow(80, 176, 56),
  ],
  // His foot in its sandal, side on with the toes to the left, the striped
  // leg rising from it, the sandal's strap in tint, the sole's edge showing
  // its thickness and the far side hatched: the lion-like Squadron Leader,
  // one of the few Ants who wear clothes, who tells another that his squad
  // kills humans for fun, chapter 192.
  hagya: [
    ...LEOL,
    ...moved(HAGYA_FOOT, 'translate(88 87) scale(0.48)'),
    shadow(70, 173, 54),
  ],
} satisfies Drawings

/** Their later stages, each with its true chapter pin. */
export const chimeraAntSquadsRedrawn: Redrawings = {
  hagya: [
    // Rental Pod, the device he borrows other people's Nen through, in each
    // medium from its own showing: chapter 248, which episode 104 adapts,
    // before the anime opens his record at 106. So an episode reader has it
    // from the start, and a chapter reader keeps the foot until 248. None of
    // the abilities he borrows is drawn.
    { episode: 106, chapter: 248, source: 'episode', value: RENTAL_POD },
    { episode: 106, chapter: 248, source: 'chapter', value: RENTAL_POD },
    // The same foot in its sandal laid on its side on the stone floor:
    // Morel's smoke fills Leol's lungs and he sinks and drowns, episode 107
    // / chapter 254. The wave he rides is his borrowed Nen, so it is not
    // drawn.
    {
      episode: 107,
      chapter: 254,
      value: [
        ...moved(
          HAGYA_FOOT,
          'translate(80 132) rotate(90) scale(0.72) translate(-80 -96)',
        ),
        { d: 'M4 158 H156', role: 'ambient', dashed: true },
        shadow(80, 168, 62),
      ],
    },
  ],
  pike: [
    // The same spider made small, up at the ceiling, his strand in tint as
    // in his first drawing, and under him the net of silk he casts from
    // there, closing in a dome with its threads open: he goes up to the
    // ceiling and catches Shizuku with Love Shower, chapter 227. His record
    // is the manga's, so this stage is too.
    {
      episode: 97,
      chapter: 227,
      source: 'chapter',
      value: [
        ...moved(
          CHIMERA_ANT_SQUADS_DRAWINGS.pike.slice(0, -1),
          'translate(80 0) scale(0.5) translate(-80 0)',
        ),
        {
          d: 'M80 88 C56 100 34 130 26 170 M80 88 C104 100 126 130 134 170',
          role: 'soft',
        },
        {
          d: 'M80 88 C72 120 68 146 66 172 M80 88 V174 M80 88 C88 120 92 146 94 172',
          role: 'ambient',
        },
        {
          d: 'M52 112 Q80 122 108 112 M36 142 Q80 156 124 142',
          role: 'ambient',
        },
        { d: 'M4 176 H156', role: 'ambient', dashed: true },
        shadow(80, 186, 56),
      ],
    },
    // The spider fallen on his back, the abdomen shrivelled and the legs
    // folded up, his strand slack on the ground in tint: Shizuku's vacuum
    // drains his blood through twenty-nine wounds, chapter 228 / episode
    // 97.
    {
      episode: 97,
      chapter: 228,
      source: 'chapter',
      value: [
        {
          d: 'M36 130 C24 128 16 138 14 146 C12 152 6 152 2 148',
          role: 'accent',
        },
        { d: ellipse(66, 128, 30, 18) },
        { d: ellipse(110, 134, 14, 11) },
        { d: 'M42 121 Q66 113 90 121 M40 135 Q66 143 92 135', role: 'soft' },
        {
          d: 'M100 126.3 L80 104 L92 86 M105 123.7 L96 96 L110 82 M112 123.1 L116 96 L130 86 M119 125.6 L136 104 L148 98',
        },
        {
          d: 'M108 123.3 L106 102 L118 92 M116 124 L128 104 L140 96',
          role: 'soft',
        },
        {
          d: 'M52 143 l5 -4 M66 145 l5 -4 M80 143 l5 -4 M114 144 l4 -3',
          role: 'ambient',
        },
        { d: 'M4 150 H156', role: 'ambient', dashed: true },
        shadow(80, 160, 56),
      ],
    },
  ],
  zazan: [
    // The same tail with open lines round the stinger: Queen Shot, which
    // she stings into a captured man's neck to make him her servant,
    // chapter 224 and episode 96.
    {
      episode: 96,
      chapter: 224,
      value: [
        ...CHIMERA_ANT_SQUADS_DRAWINGS.zazan,
        {
          d: 'M146 106 l8 -5 M147 120 h9 M145 134 l8 5 M130 140 l3 8 M106 150 l-3 7',
          role: 'ambient',
        },
      ],
    },
    // The tail she tears off herself, lying alone on the ground, the
    // stinger in tint at its end and the torn root ragged: she rips it out
    // in her rage before she transforms, and Feitan's Rising Sun burns her
    // to death, episode 97 / chapter 229. She dies without it, so the tail
    // is not burnt; the sun is his Nen, so it is not drawn.
    {
      episode: 97,
      chapter: 229,
      value: [
        ...moved(
          [
            ...ZAZAN_TAIL,
            {
              d: 'M26 146 l4 6 l4 -5 l4 6 l4 -5 l4 6 l4 -5 l4 6 l3 -5',
              role: 'soft',
            },
          ],
          'translate(80 134) scale(1 0.5) rotate(100) scale(0.8) translate(-84 -96)',
        ),
        { d: 'M4 158 H156', role: 'ambient', dashed: true },
        shadow(84, 168, 62),
      ],
    },
  ],
  yunju: [
    // The same foreleg laid on its side on the ground, hoof to the right:
    // Kite kills him in the drug factory, episode 82. Chapter 193 shows the
    // body, so chapter readers meet this stage at his gate.
    {
      episode: 82,
      chapter: 193,
      value: [
        ...moved(
          YUNJU_LEG,
          'translate(80 135) rotate(-84) scale(1.1) translate(-70 -118)',
        ),
        { d: 'M4 162 H156', role: 'ambient', dashed: true },
        shadow(80, 172, 60),
      ],
    },
  ],
  rammot: [
    // The same arm laid flat on the ground, one feather fallen beside it:
    // Killua kills him in one move when he comes back for revenge, episode
    // 94 / chapter 219.
    {
      episode: 94,
      chapter: 219,
      value: [
        ...moved(
          RAMMOT_ARM,
          'translate(80 132) rotate(78) scale(0.66) translate(-70 -110)',
        ),
        {
          d: 'M116 154 C124 146 134 144 144 146 C136 152 126 156 116 154 Z M116 154 L144 146',
          role: 'soft',
        },
        { d: 'M4 158 H156', role: 'ambient', dashed: true },
        shadow(80, 168, 60),
      ],
    },
  ],
}
