import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, ellipse, SEA, shadow, star } from '~/lib/svg/primitives'

import {
  BESIDE_THE_BEAST,
  TURNED_BODY,
  TURNED_COLLAR,
  TURNED_SKULL,
} from './kakin-phase-2'

/**
 * Benjamin's military puffer jacket from the front, the quilted channels
 * across it, the stand collar and the zip, the dark belt hatched and its
 * buckle in tint: the standard outfit of his private army.
 */
const BENJAMIN_JACKET: Stroke[] = [
  // Benjamin’s short spikes and broad, squared jaw above his uniform.
  {
    d: 'M47 60 L33 33 L43 36 L37 19 L54 26 L53 11 L68 20 L76 5 L85 19 L99 8 L100 23 L119 14 L114 32 L128 26 L113 59 L106 38 L95 42 L79 34 L65 42 L55 37 Z',
  },
  {
    d: 'M45 56 L49 72 L61 81 H98 L111 70 L115 56 M50 70 L50 88 M109 72 L110 88',
  },
  {
    d: 'M51 28 L57 32 M76 17 L81 26 M104 32 L111 26 M53 63 L61 72 M106 62 L99 71',
    role: 'soft',
  },
  ...moved(
    [
      {
        d: 'M42 58 Q58 48 68 46 L80 56 L92 46 Q102 48 118 58 L126 132 Q80 142 34 132 Z',
      },
      { d: 'M66 48 L67 36 Q80 31 93 36 L94 48' },
      { d: 'M80 56 V136', role: 'soft' },
      {
        d: 'M39 76 Q80 84 121 76 M37 94 Q80 102 123 94 M35 112 Q80 120 125 112',
        role: 'soft',
      },
      {
        d: 'M42 58 C30 72 26 98 26 126 L36 128 M118 58 C130 72 134 98 134 126 L124 128',
      },
      { d: 'M34 128 Q80 138 126 128 V140 Q80 150 34 140 Z' },
      {
        d: 'M40 131 l-4 8 M50 133 l-4 9 M60 134 l-4 10 M98 134 l-4 10 M108 133 l-4 9 M118 131 l-4 8',
        role: 'ambient',
      },
      { d: 'M72 132 H88 V146 H72 Z', role: 'accent' },
      { d: 'M110 64 l6 -3 M114 84 l6 -3 M116 104 l6 -3', role: 'ambient' },
    ],
    'translate(8 53) scale(0.9 0.83)',
  ),
]

/**
 * Camilla's hair from behind, the head turned a little to her left: the
 * elaborate updo piled on top, the tiara's points rising beyond it in tint
 * (the far ones smaller), the locks tied above the nape and falling down
 * her back, the side turned away hatched, her shoulders beneath.
 */
const CAMILLA_UPDO: Stroke[] = [
  {
    d: 'M55 60 C28 55 18 86 31 104 S41 129 25 129 Q39 143 50 126 C57 109 22 89 51 77 M102 59 C137 53 141 87 127 103 S116 129 134 126 Q120 143 108 126 C96 106 135 90 107 75',
  },
  {
    d: 'M51 97 C65 126 36 144 47 171 Q32 159 43 140 M108 96 C96 124 126 147 111 171 Q129 163 115 138',
  },
  {
    d: 'M43 69 Q20 84 41 106 Q50 116 43 124 M114 67 Q139 84 117 105 Q108 116 116 123 M67 40 Q49 42 65 54 M99 39 Q106 49 96 54',
    role: 'soft',
  },

  { d: 'M50 106 C44 76 54 54 76 50 C98 48 112 68 108 102' },
  { d: 'M56 62 C46 44 58 30 74 34 C84 26 100 30 104 44 C110 52 106 60 100 62' },
  {
    d: 'M64 50 C70 42 80 42 84 50 M84 40 C92 36 100 42 98 50 M60 58 C68 54 78 56 82 62',
    role: 'soft',
  },
  {
    d: 'M54 40 L54 18 L64 32 L72 10 L80 28 L88 14 L94 28 L100 20 L104 36',
    role: 'accent',
  },
  {
    d: 'M62 104 C60 126 66 142 60 162 M78 106 C78 130 82 146 76 168 M94 102 C96 124 90 142 96 160',
    role: 'soft',
  },
  { d: 'M66 66 C70 80 70 92 68 106 M90 66 C88 80 88 92 90 104', role: 'soft' },
  {
    d: 'M100 72 l7 -4 M102 86 l7 -4 M100 100 l6 -4 M96 126 l5 -3 M98 140 l5 -3',
    role: 'ambient',
  },
  { d: 'M28 174 C32 138 48 120 62 114 M130 172 C126 138 112 120 98 114' },
]

/**
 * Zhang Lei's hands joined inside the large sleeves of his robe, seen in
 * 3/4: the near sleeve full, the far one smaller and hatched, the monk-like
 * crossed collar above them and the two cuffs where the sleeves meet in
 * tint: how he stands at the eve festival.
 */
const ZHANG_LEI: Stroke[] = [
  { d: 'M12 138 C10 104 30 82 60 86 L82 120 C62 140 30 150 12 138 Z' },
  { d: 'M82 120 L100 90 C122 86 140 102 142 128 C128 138 104 136 82 120 Z' },
  {
    d: 'M24 114 C36 106 48 102 62 102 M20 128 C34 122 50 118 70 118',
    role: 'soft',
  },
  { d: 'M104 102 C116 102 126 108 134 118', role: 'soft' },
  { d: 'M116 110 l6 -4 M124 116 l6 -4 M110 122 l6 -4', role: 'ambient' },
  {
    d: `${ellipse(74, 118, 9, 13)} ${ellipse(91, 117, 7, 11)}`,
    role: 'accent',
  },
  { d: 'M28 90 C34 60 50 42 66 36 L86 70 L100 36 C112 42 122 58 126 88' },
  {
    d: 'M66 36 C74 30 92 30 100 36 M58 46 L86 84 M108 46 L92 72',
    role: 'soft',
  },
  { d: 'M18 146 L22 188 M136 134 L134 188 M60 140 L58 188', role: 'soft' },
  shadow(78, 192, 60),
]

/**
 * The Scarlet Eyes in a glass jar: two orbs in tint in the liquid, the lid
 * and its rim, the far side of the glass hatched.
 */
const SCARLET_EYES_JAR: Stroke[] = [
  { d: 'M50 70 V150 Q50 158 58 158 H102 Q110 158 110 150 V70' },
  { d: ellipse(80, 70, 30, 7) },
  { d: 'M48 70 V60 M112 70 V60' },
  { d: ellipse(80, 60, 32, 7) },
  { d: ellipse(80, 86, 30, 6), role: 'soft' },
  { d: `${circle(68, 122, 12)} ${circle(94, 114, 12)}`, role: 'accent' },
  { d: 'M57 94 V146', role: 'soft' },
  {
    d: 'M104 98 l4 -3 M104 112 l4 -3 M104 126 l4 -3 M104 140 l4 -3',
    role: 'ambient',
  },
]

/**
 * Tubeppa's eyeglasses folded and lying in 3/4, the rims in tint with their
 * thickness inside them, the bridge, the arms folded behind,
 * the far lens hatched where it turns away, and one of her earrings beside
 * them.
 */
const TUBEPPA_GLASSES: Stroke[] = [
  {
    d: `${ellipse(52, 108, 24, 18)} ${ellipse(104, 100, 18, 13)}`,
    role: 'accent',
  },
  {
    d: `${ellipse(52, 108, 20, 14)} ${ellipse(104, 100, 15, 10)}`,
    role: 'soft',
  },
  { d: 'M76 104 Q82 94 87 98' },
  { d: 'M28 104 L20 92 L76 80 M122 98 L128 88 L84 78' },
  { d: 'M38 100 Q44 96 50 96', role: 'soft' },
  { d: 'M96 104 l8 -8 M102 108 l10 -10 M110 108 l6 -6', role: 'ambient' },
  { d: `${circle(136, 122, 7)} M136 115 V106 Q140 104 140 100`, role: 'soft' },
  shadow(80, 136, 56),
]

/** One copy of the Book of Tyson, closed, in 3/4: the cover, spine and pages. */
const TYSON_BOOK: Stroke[] = [
  { d: 'M30 120 L96 110 L130 124 L64 136 Z' },
  { d: 'M30 120 V134 L64 150 V136 M64 150 L130 138 V124' },
  { d: 'M68 141 L127 130 M68 145 L127 134', role: 'soft' },
]

/**
 * The Book of Tyson: three copies stacked, the top one's spine in tint, the
 * books she hands out to her guards.
 */
const TYSON_BOOKS: Stroke[] = [
  ...TYSON_BOOK,
  ...moved(TYSON_BOOK, 'translate(2 -24)'),
  ...moved(TYSON_BOOK, 'translate(-2 -48)'),
  { d: 'M28 72 V86 L62 102 V88 Z', role: 'accent' },
  { d: 'M34 128 l-4 6 M34 104 l-4 6', role: 'ambient' },
  shadow(80, 160, 54),
]

/**
 * Luzurus's head from behind, turned a little to his left: the hair combed
 * back in rows that follow the skull, the near puff at his side in tint and
 * the far one half hidden and hatched, his neck and collar beneath.
 */
const LUZURUS_HAIR: Stroke[] = [
  { d: 'M54 106 C48 72 60 46 82 46 C102 46 112 68 108 104' },
  {
    d: 'M66 52 C58 70 60 90 64 108 M80 46 C74 68 76 90 80 110 M94 48 C94 70 96 88 96 106',
    role: 'soft',
  },
  {
    d: `${circle(44, 96, 15)} M106 82 C120 80 124 100 110 108`,
    role: 'accent',
  },
  { d: 'M36 90 Q44 84 52 90 M34 100 Q44 95 54 101', role: 'soft' },
  { d: 'M114 88 l5 -3 M116 96 l5 -3', role: 'ambient' },
  { d: 'M66 108 V124 M98 106 V122' },
  { d: 'M24 168 C28 138 46 126 66 124 M136 168 C132 138 116 124 98 122' },
  { d: 'M66 124 Q82 132 98 122', role: 'soft' },
]

/**
 * Salé-salé's right ear with its circular piercings in tint: the rim and
 * its fold, the bowl and the flap before it, the short blond hair above,
 * and the side of the head behind the ear hatched.
 */
const SALE_SALE_EAR: Stroke[] = [
  {
    d: 'M74 56 C100 44 124 62 120 92 C118 110 106 116 102 132 C98 148 84 152 76 142',
  },
  { d: 'M84 70 C100 64 110 76 106 92 C104 102 96 106 94 116', role: 'soft' },
  { d: 'M88 86 C96 82 100 92 94 98 C90 102 84 100 82 106', role: 'soft' },
  { d: 'M76 102 C70 104 70 114 76 118', role: 'soft' },
  {
    d: `${circle(112, 64, 6)} ${circle(122, 82, 6)} ${circle(84, 154, 7)}`,
    role: 'accent',
  },
  { d: 'M58 34 C66 30 76 30 84 34 M54 46 C62 40 72 40 80 44', role: 'soft' },
  {
    d: 'M126 70 l8 -5 M128 88 l8 -5 M126 106 l8 -5 M120 124 l8 -5',
    role: 'ambient',
  },
]

/**
 * Salé-salé's first drawing: the ear, the line of his jaw below it, his
 * neck and the collar of his light robe.
 */
const SALE_SALE: Stroke[] = [
  ...SALE_SALE_EAR,
  { d: 'M70 134 C64 152 52 164 34 170 M104 142 C108 156 110 166 112 176' },
  { d: 'M22 184 C46 172 82 172 124 186 M60 176 L74 192', role: 'soft' },
]

/**
 * Momoze's rocking chair in 3/4: the back's two posts and top rail, its
 * slats drawn plain (a frame check), the seat
 * with its front edge, the legs and the two rockers curving away, the far
 * side hatched.
 */
const MOMOZE_CHAIR: Stroke[] = [
  { d: 'M42 46 V122 M94 36 V112 M42 46 Q68 34 94 36' },
  { d: 'M56 46 V120 M68 42 V118 M80 40 V116', role: 'soft' },
  {
    d: 'M38 122 L94 112 L122 118 L66 130 Z M38 122 V128 L66 136 L122 124 V118',
  },
  { d: 'M42 128 L40 150 M66 136 V158 M118 124 L122 144' },
  { d: 'M14 144 Q44 160 84 154 M84 150 Q112 156 144 138', role: 'soft' },
  { d: 'M98 44 l5 -3 M98 62 l5 -3 M98 80 l5 -3 M98 98 l5 -3', role: 'ambient' },
  shadow(80, 166, 58),
]

/**
 * The same chair with her knitting on it: the piece on its two needles in
 * tint, and the ball of wool on the seat with its yarn trailing up to it.
 */
const MOMOZE_KNITTING: Stroke[] = [
  ...MOMOZE_CHAIR,
  {
    d: 'M58 88 L88 84 L90 108 L60 112 Z M64 96 L86 93 M65 104 L87 101',
    role: 'soft',
  },
  { d: 'M44 92 L100 80 M46 82 L102 92', role: 'accent' },
  {
    d: `${circle(102, 112, 8)} M96 108 Q102 104 108 110 M98 104 C96 96 90 100 86 98`,
    role: 'soft',
  },
]

/**
 * Marayam's hamster cage in 3/4, which he carries even to formal events:
 * the domed top and its handle in tint, the bars bending round it, the
 * round tray with its depth, and inside the three hamsters he watches,
 * seen from behind, the far side hatched.
 */
const MARAYAM_CAGE: Stroke[] = [
  { d: 'M30 146 V96 C30 52 130 52 130 96 V146' },
  {
    d: `${ellipse(80, 146, 52, 10)} M28 146 V154 C28 168 132 168 132 154 V146`,
  },
  { d: 'M70 56 C70 42 90 42 90 56', role: 'accent' },
  {
    d: 'M46 152 V76 M62 155 V64 M80 156 V60 M98 155 V64 M114 152 V76 M30 110 C30 120 130 120 130 110',
    role: 'soft',
  },
  {
    d: 'M44 148 C42 136 48 130 55 130 C62 130 68 136 66 148 M70 152 C68 138 74 132 81 132 C88 132 94 138 92 152 M96 148 C94 136 100 130 107 130 C114 130 120 136 118 148',
  },
  {
    d: 'M49 132 q0 -4 3 -2 M58 130 q2 -3 4 0 M75 134 q0 -4 3 -2 M84 132 q2 -3 4 0 M101 132 q0 -4 3 -2 M110 130 q2 -3 4 0',
    role: 'soft',
  },
  { d: 'M122 84 l5 -3 M124 100 l5 -3 M124 120 l5 -3', role: 'ambient' },
  shadow(80, 172, 56),
]

/**
 * A pistol in 3/4 from slightly above: the slide's side and top, the
 * muzzle's face, the grip with its far face, the trigger guard in tint and
 * the grip hatched: the gun Halkenburg holds on friendly soldiers to stop
 * his siblings dying.
 */
const HALKENBURG_GUN: Stroke[] = [
  { d: 'M28 96 H128 V112 H28 Z' },
  { d: 'M28 96 L36 88 H136 L128 96 M136 88 V104 L128 112' },
  { d: 'M28 104 H124 M34 96 V112', role: 'soft' },
  { d: 'M94 112 L88 160 H114 L120 112 M114 160 L122 154 L128 112' },
  { d: 'M72 112 Q70 130 84 130 H92', role: 'accent' },
  { d: 'M78 112 V122', role: 'soft' },
  { d: 'M96 124 l18 -8 M94 136 l20 -9 M92 148 l22 -10', role: 'ambient' },
  { d: `M44 88 V84 M126 88 V84 ${circle(132, 100, 1.5)}`, role: 'soft' },
]
const HALKENBURG_PISTOL: Stroke[] = [
  // Halkenburg’s shaggy fringe and suit above the pistol.
  {
    d: 'M44 71 L30 57 L38 51 L24 47 L37 35 L33 23 L49 23 Q58 7 78 15 Q95 6 107 21 L125 18 L119 34 L133 44 L121 47 L128 63 L113 58 L110 76 L98 53 L100 40 L88 55 L81 40 L66 57 L68 37 L52 54 L51 66 Z',
  },
  {
    d: 'M53 61 L58 80 L73 87 H90 L104 77 L106 61 M58 79 L40 88 L48 102 L65 89 L80 100 L96 89 L114 101 L121 89 L104 77',
  },
  {
    d: 'M48 40 Q53 25 72 22 M87 21 Q104 22 111 33 M71 96 L76 106 H84 L90 95',
    role: 'soft',
  },
  ...moved(HALKENBURG_GUN, 'translate(10 42) scale(0.86)'),
  shadow(84, 192, 46),
]

/** Woble's cradle, its canopy over the head end hatched. */
const WOBLE_CRADLE: Stroke[] = [
  { d: 'M28 96 V89 H133 V96 H126 M39 119 Q74 138 118 123 M33 97 H28' },
  {
    d: 'M42 96 Q46 35 93 27 M53 95 Q54 55 79 42 M70 53 Q92 42 116 51 M34 90 L28 96',
    role: 'soft',
  },

  { d: 'M34 96 H126 C126 128 112 140 80 140 C48 140 34 128 34 96 Z' },
  { d: 'M34 96 C29 42 61 21 93 27 Q64 50 68 96 M93 27 Q119 31 122 66' },
  {
    d: 'M45 51 l10 -8 M40 64 l18 -14 M40 76 l18 -14 M42 89 l15 -13',
    role: 'ambient',
  },
]

/** The blanket in Woble's cradle, in tint. */
const WOBLE_BLANKET: Stroke[] = [
  {
    d: 'M69 89 L71 78 Q69 64 86 65 Q100 58 110 77 L122 89 M73 80 Q83 73 92 84 L97 89',
  },
  {
    d: 'M73 77 L80 72 L84 78 L90 70 L94 77 L100 74 M90 82 Q98 77 110 80',
    role: 'soft',
  },

  {
    d: 'M70 104 C86 98 106 100 120 106 C112 116 90 118 70 112 Z',
    role: 'accent',
  },
  { d: 'M78 108 Q96 104 112 109', role: 'soft' },
]

/** The cradle's two rockers and the floor under them. */
const WOBLE_ROCKERS: Stroke[] = [
  { d: 'M52 140 L46 156 M108 140 L114 156' },
  { d: 'M26 154 Q80 168 134 154', role: 'soft' },
  shadow(80, 170, 54),
]

/**
 * A queen's portrait in its frame, as the overview of the princes with
 * their mothers shows Unma: the frame and its inner edge, the hanging cord
 * in tint. Her own outline sits inside it.
 */
const PORTRAIT: Stroke[] = [
  { d: 'M36 40 H124 V160 H36 Z' },
  { d: 'M44 48 H116 V152 H44 Z', role: 'soft' },
  { d: 'M60 40 L80 22 L100 40', role: 'accent' },
  {
    d: 'M120 52 l4 -3 M120 80 l4 -3 M120 108 l4 -3 M120 136 l4 -3',
    role: 'ambient',
  },
]

/**
 * Kacho's headphones in 3/4: the band in tint, the near cup's
 * shell and depth, the far cup showing its cushion, hatched.
 */
const KACHO_HEADPHONES: Stroke[] = [
  { d: 'M34 120 C28 56 132 56 126 120', role: 'accent' },
  { d: 'M42 120 C38 68 122 68 118 120' },
  { d: 'M58 76 Q80 68 102 76 M56 82 Q80 74 104 82', role: 'soft' },
  {
    d: `${ellipse(36, 132, 13, 20)} M36 112 C50 114 54 148 38 152 M30 120 V108 H42 V114`,
  },
  { d: `${ellipse(124, 130, 10, 17)} M118 118 V110 H128 V116` },
  { d: ellipse(124, 130, 5, 10), role: 'soft' },
  { d: 'M130 120 l5 -3 M132 132 l5 -3 M130 144 l5 -3', role: 'ambient' },
]

// Kacho’s shoulder-length curls around her earcups, chapter 372.
const KACHO: Stroke[] = [
  ...moved(KACHO_HEADPHONES, 'translate(0 -56)'),
  {
    d: 'M43 57 C47 32 65 29 79 38 Q108 24 118 58 L104 54 L109 72 Q87 59 83 45 L76 63 L67 49 Q62 70 51 77 L53 52 Z',
  },
  {
    d: 'M23 77 C6 103 29 103 16 127 Q7 142 30 157 L31 142 L44 165 L49 147 Q67 154 61 125 L55 105 M134 70 C152 101 127 110 144 128 Q154 142 130 158 L128 146 L115 166 L111 146 Q99 160 99 129 L106 106',
  },
  {
    d: 'M48 85 Q60 111 79 112 Q98 111 113 86 M68 110 L66 129 L80 143 L94 129 L91 109',
  },
  {
    d: 'M34 97 C19 119 42 122 34 134 M46 94 Q34 112 50 129 M126 94 Q113 103 127 132 M113 103 Q106 116 111 128 M66 130 L56 139 L73 164 H86 L103 141 L94 129',
    role: 'soft',
  },
]

/**
 * Fugetsu's glass harp in 3/4 on its table: three wine glasses, their rims
 * true ellipses and the water in each at its own height, the rim she plays
 * in tint with open lines where it rings, the table's top seen from above.
 */
const FUGETSU_HARP: Stroke[] = [
  // Fugetsu’s chin-length bob above the glass harp.
  {
    d: 'M33 87 Q26 16 65 16 Q114 0 124 46 L128 89 L103 81 L110 68 L104 42 L91 55 L86 35 L69 59 L72 37 L53 56 L56 76 L60 83 Z',
  },
  { d: 'M54 68 L70 83 H89 L107 67 M57 83 L30 99 M104 82 L131 100' },
  {
    d: 'M44 74 Q34 33 63 25 M84 22 Q118 22 117 74 M54 37 L49 45 M90 28 L99 34',
    role: 'soft',
  },
  ...moved(
    [
      {
        d: 'M6 156 L28 134 H154 L134 156 Z M6 156 V162 H134 V156 M134 162 L154 140 V134',
      },
      {
        d: 'M18 98 C18 124 42 124 42 98 M30 120 V146 M68 92 C68 120 94 120 94 92 M81 116 V142 M114 96 C114 122 138 122 138 96 M126 118 V140',
      },
      {
        d: `${ellipse(30, 98, 12, 3.5)} ${ellipse(126, 96, 12, 3.5)} ${ellipse(30, 147, 8, 2.5)} ${ellipse(81, 143, 8, 2.5)} ${ellipse(126, 141, 8, 2.5)}`,
      },
      { d: ellipse(81, 92, 13, 4), role: 'accent' },
      {
        d: 'M20 108 Q30 112 40 108 M70 100 Q81 104 92 100 M116 112 Q126 116 136 112',
        role: 'soft',
      },
      {
        d: 'M64 84 q-4 -6 0 -12 M98 84 q4 -6 0 -12 M58 88 q-6 -10 0 -20',
        role: 'ambient',
      },
      { d: 'M140 142 l6 -4 M132 150 l6 -4', role: 'ambient' },
    ],
    'translate(8 41) scale(0.9)',
  ),
  shadow(80, 195, 63),
]

/**
 * Tang Zhao Li's portrait frame, empty, oval and seen a little from the
 * side: the frame's outer edge and its thickness turned away and hatched,
 * the inner moulding in tint, the bare canvas, the cord on its nail.
 */
const TANG_FRAME: Stroke[] = [
  { d: ellipse(76, 104, 44, 58) },
  { d: 'M76 46 C106 46 126 72 126 104 C126 136 106 162 76 162' },
  {
    d: 'M121 80 l5 -3 M123 98 l4 -3 M123 116 l4 -3 M120 134 l5 -3',
    role: 'ambient',
  },
  { d: ellipse(76, 104, 34, 47), role: 'accent' },
  { d: ellipse(76, 104, 30, 42), role: 'soft' },
  { d: 'M68 52 Q76 44 84 52 M68 156 Q76 164 84 156', role: 'soft' },
  { d: `M56 52 L76 24 L96 52 ${circle(76, 22, 2)}`, role: 'soft' },
  { d: 'M132 78 C138 96 138 120 130 142', role: 'ambient', dashed: true },
]

// Beyond’s crossed scar, swept-back hair and long beard above his robe (chapter 340).
const BEYOND: Stroke[] = [
  {
    d: 'M48 78 Q34 60 41 35 Q51 10 80 20 Q108 9 119 35 Q125 60 112 78 L106 46 Q92 42 80 33 Q69 42 54 46 Z',
  },
  {
    d: 'M51 36 Q60 24 74 25 M86 25 Q102 23 111 37 M45 50 L49 42 M111 42 L116 51',
    role: 'soft',
  },
  { d: 'M57 43 L98 92 M103 42 L61 91', role: 'accent' },
  {
    d: 'M49 73 Q54 91 70 95 L80 90 L90 95 Q106 91 111 73 Q115 115 94 147 L93 130 L79 176 L72 144 L65 154 Q48 114 49 73 Z',
  },
  {
    d: 'M60 99 Q61 120 70 132 M72 106 L80 149 M99 100 Q96 113 88 122 M84 104 L83 120',
    role: 'soft',
  },
  {
    d: 'M43 69 L29 82 L40 109 L13 119 L5 169 M117 69 L131 82 L120 109 L147 119 L155 169 M30 116 L53 163 L64 184 M130 116 L107 163 L96 184',
  },
  {
    d: 'M16 130 L33 123 M12 143 L39 133 M144 130 L127 123 M148 143 L121 133 M41 84 L46 100 M119 84 L114 100',
    role: 'soft',
  },
  shadow(80, 192, 60),
]

/**
 * Izunavi from the collar down in 3/4, tall and broad: the shoulders and
 * arms, the hem, the legs beneath, the far side hatched.
 */
const IZUNAVI_HEAD: Stroke[] = [
  {
    d: 'M42 84 L49 62 L37 66 L45 45 L37 48 L47 27 L40 24 L64 17 L59 9 L80 14 L93 6 L94 13 L119 15 L114 20 L131 41 L122 39 L127 62 L119 58 L123 81 L110 73 L107 40 L95 31 L85 39 L86 30 L72 37 L73 30 L60 42 L56 75 Z',
  },
  {
    d: 'M56 59 L65 68 L68 64 L77 72 L84 69 L94 72 L103 62 L104 69 L110 59 L104 80 L94 85 L92 90 L85 87 L78 92 L73 86 L64 85 Z',
  },
  {
    d: 'M66 58 l2 4 M72 61 l2 5 M80 63 l1 4 M89 63 l-2 4 M95 60 l-2 5 M101 57 l-2 4',
    role: 'soft',
  },
  {
    d: 'M45 51 l12 -11 M49 55 l7 -6 M49 38 l20 -16 M68 29 l12 -10 M81 27 l14 -11 M94 24 l9 -7 M111 36 l6 -5 M113 46 l6 -5 M113 54 l6 -5 M70 77 l5 -4 M77 81 l8 -6 M87 83 l10 -9',
    role: 'ambient',
  },
]

const IZUNAVI_FIGURE: Stroke[] = [
  {
    d: 'M74 42 C52 46 36 54 30 70 C24 96 20 124 20 150 M104 40 C118 44 128 52 132 66 C136 92 138 120 138 146',
  },
  { d: 'M38 74 L36 150 H128 L126 70' },
  { d: 'M40 150 L38 192 M80 156 V192 M124 150 L126 192', role: 'soft' },
  shadow(80, 194, 58),
]

/**
 * Izunavi's light jacket, open over his undershirt, as he is seen before
 * boarding among the Hunters Kurapika recruits in chapter 350: the
 * jacket's collar and open front in tint, the undershirt's neck.
 */
const IZUNAVI_JACKET: Stroke[] = [
  ...IZUNAVI_HEAD,
  ...moved(
    [
      ...IZUNAVI_FIGURE,
      {
        d: 'M74 42 L64 66 L80 84 L76 150 M104 40 L112 62 L98 84 L104 150',
        role: 'accent',
      },
      { d: 'M78 44 Q90 54 100 44', role: 'soft' },
      { d: 'M126 84 l6 -4 M128 102 l6 -4 M128 120 l6 -4', role: 'ambient' },
    ],
    'translate(0 53) scale(0.93 0.72)',
  ),
]

/**
 * Izunavi as a Royal Bodyguard, from chapter 362: the same figure in the
 * black suit, its lapels, the shirt collar, and the tie in tint,
 * the suit hatched dark.
 */
const IZUNAVI_SUIT: Stroke[] = [
  ...IZUNAVI_HEAD,
  ...moved(
    [
      ...IZUNAVI_FIGURE,
      {
        d: 'M74 42 L60 100 L74 106 L88 150 L100 104 L112 98 L104 40',
        role: 'soft',
      },
      { d: 'M74 42 L80 62 L88 54 L96 62 L104 40', role: 'soft' },
      {
        d: 'M84 56 H94 L92 68 H86 Z M86 68 L82 128 L89 138 L96 128 L92 68',
        role: 'accent',
      },
      {
        d: 'M42 90 l10 -6 M40 110 l12 -7 M40 130 l12 -7 M114 92 l10 -6 M116 112 l10 -6 M116 132 l10 -6 M104 120 l6 -4 M70 124 l-6 -4',
        role: 'ambient',
      },
    ],
    'translate(0 53) scale(0.93 0.72)',
  ),
]

/**
 * Nasubi's head with its narrow crown, broad jowls and upturned moustache.
 */
const NASUBI_HEAD: Stroke[] = [
  {
    d: 'M81 86 C63 70 42 110 24 83 C23 107 52 114 82 92 C112 114 140 107 138 83 C120 110 101 70 81 86 Z',
  },
  {
    d: 'M41 101 Q56 106 76 89 M90 89 Q112 106 125 101 M49 63 Q58 49 69 47 M96 47 Q106 50 113 64',
    role: 'soft',
  },
  {
    d: 'M32 107 l5 7 -5 7 -5 -7 Z M132 107 l5 7 -5 7 -5 -7 Z M81 149 L94 163 L81 181 L68 163 Z M46 141 L61 184 M116 141 L101 184',
  },
  {
    d: 'M81 156 l6 7 -6 9 -6 -9 Z M22 164 L40 149 L49 184 M140 164 L122 149 L113 184',
    role: 'soft',
  },

  {
    d: 'M50 124 C36 104 40 76 54 60 C60 46 68 36 82 36 C96 36 104 46 110 60 C124 76 128 104 114 126',
  },
  { d: 'M73 37 C68 28 74 18 82 18 C90 18 95 28 90 37', role: 'accent' },
  { d: 'M72 36 Q81 41 91 36', role: 'soft' },
  { d: 'M56 116 Q82 128 108 116', role: 'soft' },
  { d: 'M110 70 l6 -4 M116 86 l6 -4 M118 102 l6 -4', role: 'ambient' },
  { d: 'M46 124 Q80 142 118 126 L120 140 Q80 158 44 138 Z' },
  { d: 'M8 186 C10 152 26 134 45 131 M152 186 C152 154 138 136 119 133' },
  { d: 'M132 156 l8 -6 M138 170 l8 -6 M140 184 l7 -5', role: 'ambient' },
  shadow(80, 192, 66),
]

// The Fourth Prince’s swept-back hair above his collection (chapter 343).
const TSERRIEDNICH: Stroke[] = [
  {
    d: 'M52 97 L28 103 Q43 83 39 55 Q37 10 80 15 Q120 7 121 51 Q117 82 135 99 L112 94 L118 109 Q99 99 104 53 Q92 32 80 42 Q64 31 55 54 Q62 88 44 111 Z',
  },
  {
    d: 'M46 81 Q41 28 75 24 M84 23 Q115 23 113 71 M53 41 Q66 27 81 33 Q98 27 106 41',
    role: 'soft',
  },
  { d: 'M57 62 L63 79 L78 88 L94 79 L103 62 M67 82 L78 96 L90 82' },
  ...moved(SCARLET_EYES_JAR, 'translate(24 65) scale(0.7)'),
  shadow(80, 186, 42),
]

/** The prince’s jar twice, once in the position Theta sees, chapter 385. */
const LAPLACE_DEVIL: Stroke[] = [
  ...moved(
    SCARLET_EYES_JAR.map((stroke) => ({ ...stroke, role: 'ambient' as const })),
    'translate(92 67) scale(0.56)',
  ),
  ...moved(TSERRIEDNICH, 'translate(-12 10)'),
]

export const KAKIN_PHASE_1_DRAWINGS = {
  // The land the king's video maps in chapter 340: the Dark Continent, its
  // coast in tint, with its mountains, round Lake Mobius, and in the middle of
  // the lake the small landmasses of the known world. It is a map tilted to
  // the reader, so it has no shadow.
  'dark-continent': [
    {
      d: 'M8 98 V110 C10 118 8 124 16 132 C24 142 32 154 50 154 C64 154 78 164 94 158 C108 150 124 154 136 142 C144 132 157 124 154.5 108 V98',
      role: 'soft',
    },
    {
      d: 'M20 126 L20 134 M32 136.2 L32 146 M46 142 L46 152 M62 145 L62 155 M78 149 L78 158 M94 146 L94 156 M110 141 L110 151 M124 137 L124 147 M138 129 L138 138 M149 117 L149 126',
      role: 'ambient',
    },
    {
      d: 'M8 98 C4 82 18 76 24 66 C34 54 50 58 60 50 C74 42 88 50 100 48 C112.7 46.4 120.4 53.7 130 59.7 M130.6 60.1 C132.9 61.5 135.3 62.9 138 64 C152 72 150 84 154 96 C158 112 144 120 136 130 C124 142 108 138 94 146 C78 152 64 142 50 142 C32 142 24 130 16 120 C8 112 10 106 8 98',
      role: 'accent',
    },
    { d: 'M27.7 81.1 L34 70 L42 84' },
    { d: 'M16 96 L26.4 77.8 L36.8 96' },
    { d: 'M108 68 L116 54 L124 68' },
    { d: 'M119 78 L130.2 58.4 L141.4 78' },
    { d: 'M60 68 L68 54 L76 68' },
    {
      d: 'M38 106 C36 92 52 80 72 78 C92 74 116 82 122 96 C126 110 112 124 90 126 C66 130 40 122 38 106 Z',
    },
    {
      d: 'M50 100 q4 -3 8 0 t8 0 M98 90 q4 -3 8 0 M52 114 q4 -3 8 0 t8 0 M96 116 q4 -3 8 0 M106 104 q4 -3 8 0',
      role: 'ambient',
    },
    {
      d: 'M68 98 C68 92 76 92 78 95 C82 90 90 94 88 99 C92 104 84 106 80 103 C76 108 68 104 68 98 Z',
    },
    {
      d: 'M91.5 105 C91.5 104 92.6 103.2 94 103.2 C95.4 103.2 96.5 104 96.5 105 C96.5 106 95.4 106.8 94 106.8 C92.6 106.8 91.5 106 91.5 105 Z M69.8 110 C69.8 109.1 70.8 108.4 72 108.4 C73.2 108.4 74.2 109.1 74.2 110 C74.2 110.9 73.2 111.6 72 111.6 C70.8 111.6 69.8 110.9 69.8 110 Z',
      role: 'soft',
    },
  ],

  // Beyond with his crossed scar in tint, in the robe of an
  // ancient commander, as the king's video shows him in chapter 340.
  'beyond-netero': BEYOND,

  // Golem's machine in 3/4: the boxy body with its front, side and top, the
  // small black window in front hatched, the seat at its shoulder, the
  // right arm, and in tint the heavy gun that stands for its left arm,
  // which Golem conjures, its barrel running forward. It is introduced to
  // Ging in chapter 347. Nobody inside is drawn.
  'golem': [
    { d: 'M40 62 H96 V134 H40 Z' },
    { d: 'M40 62 L58 50 H114 L96 62 M114 50 V122 L96 134' },
    { d: 'M56 72 H78 V86 H56 Z' },
    { d: 'M58 84 l8 -10 M64 86 l10 -12 M72 86 l6 -8', role: 'ambient' },
    { d: 'M44 58 V42 H58 V52', role: 'soft' },
    {
      d: 'M40 74 C28 78 22 94 24 112 M40 88 C36 92 34 100 36 112 M22 112 H38 V124 H22 Z',
    },
    { d: 'M104 70 L144 82 M104 98 L140 110', role: 'accent' },
    { d: `${ellipse(142, 96, 5, 14)} M112 102 V116 H124 V106`, role: 'soft' },
    { d: 'M40 106 H96 M68 106 V134', role: 'soft' },
    { d: 'M50 134 V164 H66 V134 M74 134 V164 H90 V134' },
    { d: 'M46 164 H70 M70 164 H94', role: 'soft' },
    { d: 'M100 72 l9 -5 M100 108 l9 -5 M100 124 l9 -5', role: 'ambient' },
    shadow(80, 172, 52),
  ],

  // Benjamin's military puffer jacket, belt and buckle: the outfit of his
  // private army, which he is most often seen in from chapter 358.
  'benjamin-hui-guo-rou': [...BENJAMIN_JACKET, shadow(80, 188, 54)],

  // Camilla's elaborate updo and her tiara, as the roster of princes shows
  // her in chapter 349.
  'camilla-hui-guo-rou': [...CAMILLA_UPDO, shadow(80, 184, 50)],

  // Zhang Lei's hands joined in the large sleeves of his robe, as he stands
  // with his siblings at the eve festival, chapter 358.
  'zhang-lei-hui-guo-rou': ZHANG_LEI,

  // The Scarlet Eyes in a jar: Mizaistom shows Kurapika that the Fourth
  // Prince owns a collection of them, chapter 343. Two orbs, no iris.
  'tserriednich-hui-guo-rou': TSERRIEDNICH,

  // Tubeppa's eyeglasses and one of her earrings, which she wears from the
  // roster, chapter 349.
  'tubeppa-hui-guo-rou': TUBEPPA_GLASSES,

  // The Book of Tyson, the book of love she hands to her guards on the
  // voyage. No title on the cover.
  'tyson-hui-guo-rou': TYSON_BOOKS,

  // Luzurus's combed-back rows and the two puffs at his sides, as he stands
  // with his siblings from chapter 349.
  'luzurus-hui-guo-rou': [...LUZURUS_HAIR, shadow(80, 176, 52)],

  // Salé-salé's right ear and its circular piercings above his jaw and the
  // collar of his robe, from the roster of chapter 349.
  'sale-sale-hui-guo-rou': SALE_SALE,

  // A pistol in 3/4, the trigger guard in tint and the grip hatched: the
  // gun Halkenburg draws at the VVIP gate in chapter 382, holding friendly
  // soldiers at gunpoint. His bow is not drawn: it is his ability.
  'halkenburg-hui-guo-rou': HALKENBURG_PISTOL,

  // Kacho's headphones: she reads a book with music in her ears while her
  // mother is questioned, chapter 372. No cable.
  'kacho-hui-guo-rou': [...KACHO, shadow(80, 186, 60)],

  // Fugetsu's glass harp: kept apart from her sister, she practises it for
  // the twins' performance at the banquet, chapter 381.
  'fugetsu-hui-guo-rou': FUGETSU_HARP,

  // Momoze knitting in her rocking chair, where she sits while her mother
  // talks to the guards, chapter 361.
  'momoze-hui-guo-rou': MOMOZE_KNITTING,

  // Marayam's hamster cage with its three hamsters, as he watches them in
  // the roster of chapter 349: he carries it even to formal events.
  'marayam-hui-guo-rou': MARAYAM_CAGE,

  // Woble's cradle, the canopy over its head end hatched and its blanket in
  // tint, on two rockers: Kurapika senses aura rising from it in chapter
  // 358. Just a tuft of hair shows above the wrap.
  'woble-hui-guo-rou': [...WOBLE_CRADLE, ...WOBLE_BLANKET, ...WOBLE_ROCKERS],

  // Izunavi's light jacket over his undershirt, as he is seen before the
  // voyage in chapter 350. His keikogi belongs to Yorknew, outside the arc
  // his record opens in.
  'izunavi': IZUNAVI_JACKET,

  // The First Queen's portrait, a woman with short hair, as the overview of
  // the princes with their mothers shows her.
  'unma-hui-guo-rou': [
    ...PORTRAIT,
    { d: 'M64 96 C60 74 68 62 80 62 C92 62 100 74 96 96' },
    { d: 'M64 96 Q80 104 96 96 V110 M64 96 V110', role: 'soft' },
    { d: 'M52 152 C54 126 66 116 80 116 C94 116 106 126 108 152' },
  ],

  // Duazul's fair wavy hair from behind, falling over the collar of her
  // formal clothes, the comb holding it in tint.
  'duazul-hui-guo-rou': [
    { d: 'M54 100 C50 66 62 46 80 46 C98 46 110 66 106 100' },
    {
      d: 'M54 100 C48 112 58 120 52 132 C46 144 56 150 52 160 M106 100 C112 112 102 120 108 132 C114 144 104 150 108 160',
    },
    {
      d: 'M66 60 C60 76 70 88 64 104 C60 116 68 126 64 140 M80 54 C76 70 84 86 80 104 C76 118 84 130 80 146 M94 60 C100 76 90 88 96 104 C100 116 92 126 96 140',
      role: 'soft',
    },
    { d: 'M68 56 Q80 50 92 56', role: 'accent' },
    { d: 'M26 176 C30 152 42 140 52 136 M134 176 C130 152 118 140 108 136' },
    { d: 'M52 160 Q80 168 108 160', role: 'soft' },
    shadow(80, 184, 52),
  ],

  // The Third Queen's portrait frame, empty: she never appears in person,
  // and her portrait in the overview of the princes with their mothers
  // (chapter 374) would show a face. The frame's shape and cord are a
  // frame check.
  'tang-zhao-li-hui-guo-rou': TANG_FRAME,

  // The eight queens as silhouettes, the roster that introduces the king's
  // legal wives in chapter 349, Katrono's in tint: the second shortest. It
  // is how she is first seen.
  'katrono-hui-guo-rou': [
    {
      d: 'M14 150 V124 Q14 116 20 116 Q26 116 26 124 V150 M50 150 V122 Q50 114 56 114 Q62 114 62 122 V150 M68 150 V120 Q68 112 74 112 Q80 112 80 120 V150 M86 150 V123 Q86 115 92 115 Q98 115 98 123 V150 M104 150 V121 Q104 113 110 113 Q116 113 116 121 V150 M122 150 V122 Q122 114 128 114 Q134 114 134 122 V150 M140 150 V120 Q140 112 146 112 Q152 112 152 120 V150',
    },
    {
      d: `${circle(20, 108, 6)} ${circle(56, 106, 6)} ${circle(74, 104, 6)} ${circle(92, 107, 6)} ${circle(110, 105, 6)} ${circle(128, 106, 6)} ${circle(146, 104, 6)}`,
      role: 'soft',
    },
    { d: 'M32 150 V128 Q32 120 38 120 Q44 120 44 128 V150', role: 'accent' },
    { d: circle(38, 112, 6), role: 'accent' },
    { d: 'M8 150 H156', role: 'ambient' },
    shadow(80, 158, 70),
  ],

  // Swinko-swinko's thin vest in 3/4, a sharp shoulder pointing toward the
  // viewer, over a turtleneck, the sash around her waist in tint, the
  // trousers she wears where the other queens wear dresses, from chapter
  // 366. The side turned away is hatched.
  'swinko-swinko-hui-guo-rou': [
    { d: 'M68 44 Q82 38 96 44 V58 Q82 64 68 58 Z' },
    { d: 'M70 50 Q82 55 94 50', role: 'soft' },
    { d: 'M68 58 L20 62 L40 76 L46 126 H114 L116 76 L128 66 L96 58' },
    { d: 'M68 58 L80 120 L96 58', role: 'soft' },
    {
      d: 'M20 62 L40 76 L34 70 Z M40 76 C34 98 32 118 34 140 M116 76 C122 96 122 116 120 136',
    },
    { d: 'M46 126 Q80 134 114 126 L116 140 Q80 148 44 140 Z', role: 'accent' },
    { d: 'M54 140 L42 184 M108 140 L116 182 M80 146 V184' },
    {
      d: 'M100 80 l7 -4 M104 96 l7 -4 M104 112 l7 -4 M110 154 l6 -4 M112 170 l6 -4',
      role: 'ambient',
    },
    shadow(80, 188, 48),
  ],

  // Seiko's short fair hair curling sideways, from behind and a little to
  // her left so the near curl turns toward the viewer, the curls in tint,
  // over the shoulders of her light long-sleeved dress: the Sixth Queen as
  // she first appears, chapter 372.
  'seiko-hui-guo-rou': [
    { d: 'M48 98 C42 64 58 44 80 44 C102 44 114 64 110 100' },
    {
      d: 'M48 98 C36 100 30 90 36 82 C42 76 50 82 46 90 M110 100 C118 100 122 94 118 90 C115 87 111 90 113 94',
      role: 'accent',
    },
    {
      d: 'M62 56 C58 70 60 84 58 96 M80 46 C78 64 80 82 78 98 M98 58 C100 72 100 86 100 98',
      role: 'soft',
    },
    { d: 'M104 70 l5 -4 M106 84 l5 -4', role: 'ambient' },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Zigg's spiky white hair from behind and a little to his left, sticking
  // out in every direction like Killua's, its outline in tint and the spikes
  // behind it soft, the nape in its shade: the young Zoldyck of Netero's
  // expedition, as Ging tells of it in chapter 344.
  'zigg-zoldyck': [
    {
      d: 'M50 102 L32 96 L46 86 L24 76 L46 68 L32 50 L54 56 L52 32 L68 48 L76 24 L86 46 L100 30 L102 52 L118 44 L112 64 L126 68 L112 80 L120 92 L106 102',
      role: 'accent',
    },
    {
      d: 'M54 70 L64 82 M68 56 L74 76 M86 54 L86 76 M102 64 L96 80 M58 88 L68 94',
      role: 'soft',
    },
    {
      d: 'M60 110 l8 -6 M64 118 l10 -8 M84 116 l10 -8 M92 108 l6 -5',
      role: 'ambient',
    },
    { d: TURNED_COLLAR, role: 'soft' },
    ...TURNED_BODY,
  ],

  // Curly's glasses in 3/4, the near lens full and the far one turned away,
  // the arms running back from the hinges and the swirls on their lenses in
  // tint: the glasses that hide his eyes when he challenges Ging in chapter
  // 346.
  'curly': [
    { d: `${ellipse(58, 110, 26, 24)} ${ellipse(116, 104, 17, 22)}` },
    {
      d: 'M58 110 m0 -2 a2 2 0 1 1 -2 2 a5 5 0 1 1 6 4 a9 9 0 1 1 -12 -8 a14 14 0 1 1 18 14 M116 104 m0 -2 a1.4 2 0 1 1 -1.4 2 a3.5 5 0 1 1 4.2 4 a6.3 9 0 1 1 -8.4 -8 a9.8 14 0 1 1 12.6 14',
      role: 'accent',
    },
    { d: ellipse(58, 110, 22, 20), role: 'soft' },
    { d: 'M84 106 Q91 98 99 102' },
    { d: 'M32 104 L36 92 L102 62 L108 74 M133 100 L138 92 L152 70 L154 80' },
    { d: 'M100 116 l8 -6 M104 124 l8 -6', role: 'ambient' },
    shadow(84, 152, 60),
  ],

  // Mark's tuxedo cuff and his wristwatch, the watch face in tint, the
  // satin edge of the cuff hatched: he takes the prince's call in chapter
  // 345.
  'mark': [
    { d: 'M14 118 L70 92 L84 124 L28 150 Z' },
    { d: 'M60 96 L74 128', role: 'soft' },
    { d: 'M70 92 L82 88 L96 118 L84 124' },
    {
      d: 'M84 124 C94 132 112 132 126 126 L144 112 L126 88 C112 82 96 84 82 88',
      role: 'soft',
    },
    { d: ellipse(100, 106, 15, 14), role: 'accent' },
    { d: 'M100 106 V98 M100 106 L106 109', role: 'soft' },
    { d: 'M94 92 L96 82 H106 L108 92 M94 120 L96 130 H106 L108 120' },
    { d: 'M20 140 l8 -4 M30 144 l8 -4 M40 140 l8 -4', role: 'ambient' },
    shadow(76, 166, 52),
  ],

  // The King's head, his top knot in tint, over the collar of
  // his robe: the King who announces the voyage in a video, chapter 340.
  'nasubi-hui-guo-rou': NASUBI_HEAD,

  // Marione's twin tails from behind, in tint, falling either side of the
  // parting, over the collar of her school-like uniform: one of Beyond's
  // team, chapter 343. The marionette lines are on her face, so they are
  // not drawn.
  'marione': [
    { d: TURNED_SKULL },
    {
      d: 'M80 47 V100 M78 56 C68 60 58 66 50 74 M82 56 C92 60 102 66 108 74',
      role: 'soft',
    },
    {
      d: 'M48 72 C32 82 26 108 28 132 C29 146 26 156 22 164 C34 160 40 148 40 132 C40 112 44 96 50 84 M110 74 C124 84 132 106 130 130 C129 144 132 154 136 160 C124 156 118 146 118 130 C118 112 114 96 108 84',
      role: 'accent',
    },
    { d: 'M44 70 L52 82 M106 84 L114 72', role: 'soft' },
    { d: 'M104 92 l5 -4 M106 104 l5 -4', role: 'ambient' },
    { d: 'M60 102 V126 M98 104 V128' },
    { d: 'M62 126 Q80 134 98 128', role: 'soft' },
    { d: 'M42 184 C44 154 50 136 60 126 M116 184 C116 158 110 140 98 128' },
    { d: 'M106 150 l6 -4 M108 164 l6 -4 M110 178 l6 -4', role: 'ambient' },
    shadow(79, 190, 48),
  ],

  // Usamen's head from behind, the squared jaw showing either side, and
  // round it his sushi chef's headband in tint: one of Beyond's team,
  // chapter 343. The apron at his hip carries a kanji, so it is left out.
  'usamen': [
    {
      d: 'M50 92 C46 62 58 44 80 44 C102 44 112 62 110 92 L108 106 L98 114 M50 92 L52 106 L62 114',
    },
    { d: 'M46 62 Q80 78 112 60 L113 70 Q80 90 46 72 Z', role: 'accent' },
    { d: 'M49 80 C40 76 38 92 48 96', role: 'soft' },
    { d: 'M106 78 l5 -4 M108 92 l5 -4', role: 'ambient' },
    { d: 'M62 114 V124 M98 114 L100 126' },
    { d: 'M16 180 C18 146 36 130 62 124 M138 180 C138 150 124 134 100 126' },
    { d: 'M118 148 l8 -6 M124 162 l8 -6 M128 176 l7 -5', role: 'ambient' },
    shadow(78, 188, 58),
  ],

  // Pairo's Kurta tabard in 3/4 over his shirt, the long sleeves either
  // side, the far side hatched, and its pale hem in tint: Kurapika's
  // childhood friend, as he remembers him in chapter 344. He is already
  // dead when his record opens, so there is no death stage.
  'pairo': [
    { d: 'M64 46 Q80 58 96 46' },
    {
      d: 'M64 46 L42 56 C32 62 28 92 28 124 H38 L42 84 M96 46 L118 56 C128 62 132 92 132 120 H122 L118 82',
    },
    {
      d: 'M42 84 L44 128 M118 82 L116 128 M44 128 Q50 130 54 130 M106 130 Q112 130 116 128',
      role: 'soft',
    },
    { d: 'M54 140 V50 M106 50 V140' },
    { d: 'M54 140 H106 V160 H54 Z', role: 'accent' },
    { d: 'M54 150 H106', role: 'soft' },
    { d: 'M46 130 L48 186 M114 130 L112 186 M80 160 V186', role: 'soft' },
    {
      d: 'M98 64 l6 -4 M98 84 l6 -4 M98 104 l6 -4 M98 124 l6 -4 M110 66 l5 -3 M112 82 l5 -3',
      role: 'ambient',
    },
    shadow(80, 192, 50),
  ],

  // Muherr from behind, his pointy ears in tint standing out through his
  // long hair, which falls down the back of his dark zipper jacket: the
  // mercenary who leads the team's soldiers, chapter 346.
  'muherr': [
    { d: TURNED_SKULL },
    {
      d: 'M49 78 C40 72 30 64 22 56 C26 72 36 88 48 96 M109 78 C116 72 124 66 132 58 C128 74 120 86 110 94',
      role: 'accent',
    },
    {
      d: 'M50 100 C48 124 52 148 60 166 Q80 172 98 166 C106 148 110 124 108 100',
    },
    {
      d: 'M68 52 C62 90 66 130 72 162 M90 50 C96 90 94 130 88 164',
      role: 'soft',
    },
    { d: 'M104 120 l5 -4 M104 136 l5 -4 M100 152 l5 -4', role: 'ambient' },
    { d: 'M16 180 C18 146 32 128 50 120 M138 180 C138 150 126 132 108 124' },
    {
      d: 'M120 148 l8 -6 M126 162 l8 -6 M128 176 l7 -5 M24 160 l8 -6 M28 174 l8 -6',
      role: 'ambient',
    },
    shadow(78, 188, 58),
  ],

  // Pekotero's hat filled with bubbles in 3/4, its turned-up band and its
  // far side hatched, and the lollipop he is often seen licking lying
  // against it, in tint: one of Beyond's team, chapter 346.
  'pekotero': [
    { d: 'M24 116 C24 74 50 54 76 54 C102 54 126 74 126 116' },
    { d: ellipse(75, 116, 51, 12) },
    { d: 'M24 116 V124 C24 140 126 140 126 124 V116' },
    {
      d: `${circle(52, 90, 7)} ${circle(76, 76, 9)} ${circle(100, 92, 6)} ${circle(70, 100, 5)} ${circle(92, 72, 3)}`,
      role: 'soft',
    },
    { d: 'M114 80 l6 -4 M118 96 l6 -4 M120 112 l5 -3', role: 'ambient' },
    { d: circle(128, 138, 15), role: 'accent' },
    { d: 'M120 130 Q127 125 135 129', role: 'soft' },
    { d: 'M117 148 L86 176 M121 151 L90 179' },
    shadow(76, 160, 58),
  ],

  // Mascher's egg-shaped head from behind, his fair bowl cut in tint, the
  // double chin showing either side of his thick neck, over the crew neck
  // of his military jacket: one of Beyond's team, chapter 347.
  'mascher': [
    {
      d: 'M47 86 C44 50 60 38 80 38 C100 38 116 50 113 86 Q80 98 47 86 Z',
      role: 'accent',
    },
    {
      d: 'M76 48 q4 -5 9 -1 M54 80 l2 6 M64 84 l1 6 M74 86 v6 M86 86 v6 M96 84 l-1 6 M106 80 l-2 6',
      role: 'soft',
    },
    { d: 'M49 88 C50 100 54 108 58 112 M111 88 C110 100 106 108 102 112' },
    { d: 'M52 106 Q44 118 56 122 M108 106 Q116 118 104 122', role: 'soft' },
    { d: 'M60 114 Q80 122 100 114', role: 'soft' },
    { d: 'M8 186 C10 150 28 128 56 122 M152 186 C150 152 132 128 104 122' },
    { d: 'M56 122 Q80 134 104 122 M58 128 Q80 140 102 128', role: 'soft' },
    {
      d: 'M106 60 l5 -4 M108 74 l5 -4 M130 150 l8 -6 M136 164 l8 -6 M140 178 l7 -5',
      role: 'ambient',
    },
    shadow(80, 192, 66),
  ],

  // Nugui from behind, small and narrow-shouldered, his hair combed
  // neatly, his near ear with its long earlobe in tint, the collar of his
  // white shirt above his black suit, the suit hatched: the King's butler,
  // chapter 349.
  'nugui': [
    { d: 'M54 112 C48 80 60 60 80 60 C100 60 110 78 106 112' },
    {
      d: 'M60 70 C74 64 92 66 104 78 M56 84 C72 76 92 78 106 92 M70 62 C82 60 94 64 100 70',
      role: 'soft',
    },
    {
      d: 'M53 82 C42 76 36 90 41 100 C43 108 41 122 44 132 C47 138 53 136 54 126 L54 116',
      role: 'accent',
    },
    {
      d: 'M48 88 C44 90 45 96 48 98 M107 90 C112 90 112 100 108 104 C109 110 108 116 106 116',
      role: 'soft',
    },
    { d: 'M102 92 l5 -4 M104 104 l5 -4', role: 'ambient' },
    { d: 'M60 112 L62 128 M100 112 L98 128' },
    { d: 'M62 128 Q80 136 98 128 L98 122 Q80 130 62 122', role: 'soft' },
    {
      d: 'M30 186 C32 160 44 140 62 132 M130 186 C130 162 120 142 98 132 M62 132 Q80 142 98 132',
    },
    {
      d: 'M46 176 l10 -8 M62 178 l14 -11 M82 178 l14 -11 M102 176 l10 -8 M114 158 l7 -5',
      role: 'ambient',
    },
    shadow(80, 190, 50),
  ],
} satisfies Drawings

/**
 * Zhang Lei's Guardian Spirit Beast: the dharmachakra, its rim, hub and
 * eight spokes, the dark flame round it, the crosses about it and the one in
 * a circle at its top.
 */
const DHARMACHAKRA: Stroke[] = [
  { d: `${circle(80, 56, 32)} ${circle(80, 56, 25)}` },
  { d: circle(80, 56, 7) },
  {
    d: 'M80 49 V31 M80 63 V81 M73 56 H55 M87 56 H105 M75 51 L62.3 38.3 M85 61 L97.7 73.7 M85 51 L97.7 38.3 M75 61 L62.3 73.7',
    role: 'soft',
  },
  {
    d: 'M52 38 C46 34 46 28 50 24 M48 60 C42 60 38 56 38 50 M58 84 C52 88 46 88 42 84 M102 84 C108 88 114 88 118 84 M112 60 C118 60 122 56 122 50 M108 38 C114 34 114 28 110 24',
    role: 'ambient',
  },
  { d: `${circle(80, 16, 6)} M80 12 V20 M76 16 H84` },
  {
    d: 'M44 48 h6 M47 45 v6 M110 48 h6 M113 45 v6 M44 68 h6 M47 65 v6 M110 68 h6 M113 65 v6 M58 92 h6 M61 89 v6 M96 92 h6 M99 89 v6 M58 20 h6 M61 17 v6 M96 20 h6 M99 17 v6',
    role: 'soft',
  },
]

/** A manga-only stage of a Kakin record. */
/**
 * Benjamin's right palm held up, three stars in tint below its fingers and
 * open lines round the two that hold an inherited ability: Benjamin Baton.
 * His stage and the ability's drawing keep it.
 */
const BENJAMIN_PALM: Stroke[] = [
  {
    d: 'M56 112 L52 50 Q52 44 57 44 Q62 44 62 50 V72 M62 72 V34 Q62 28 67 28 Q72 28 72 34 V70 M72 70 V26 Q72 20 77 20 Q82 20 82 26 V70 M82 70 V32 Q82 26 87 26 Q92 26 92 32 V80 C100 72 110 70 114 76 Q116 82 110 86 C102 94 100 102 98 112',
  },
  {
    d: `${star(61, 86, 4.5, 2)} ${star(77, 84, 4.5, 2)} ${star(93, 88, 4.5, 2)}`,
    role: 'accent',
  },
  {
    d: 'M77 76 v-3 M71 80 l-3 -2 M83 80 l3 -2 M93 80 v-3 M87 84 l-3 -2 M99 84 l3 -2',
    role: 'ambient',
  },
  { d: 'M60 96 Q76 104 96 92 M62 60 h10 M72 52 h10 M82 56 h10', role: 'soft' },
]

/** The drop of life falling from the tip of the cat's tail. */
const CAT_DROP = 'M136 60 C133 64 133 68 136 68 C139 68 139 64 136 60 Z'

/**
 * The huge cat of Cat's Name, its tail tip turned white and a drop falling
 * from it. Camilla's stage and the ability's drawing keep it. No face.
 */
const CAMILLA_CAT: Stroke[] = [
  {
    d: 'M42 108 C34 78 42 52 58 44 L56 18 L72 34 Q80 32 88 34 L104 18 L102 44 C118 52 126 78 118 108',
  },
  { d: 'M60 30 L64 38 M100 30 L96 38', role: 'soft' },
  { d: 'M118 100 C142 94 150 66 136 50' },
  { d: 'M136 50 C130 44 132 36 138 38 C144 40 144 48 136 50', role: 'soft' },
  { d: CAT_DROP },
  { d: 'M50 70 l-6 4 M48 84 l-6 4 M112 70 l6 4 M114 84 l6 4', role: 'ambient' },
]

/**
 * The small rounded door of the playground tunnel set in a wall, its
 * handle on the left: the door of Fugetsu's Guardian Spirit Beast, Magical
 * Worm. Her stage and the ability's drawing keep it.
 */
const FUGETSU_DOOR: Stroke[] = [
  { d: 'M48 108 V52 C48 26 112 26 112 52 V108' },
  { d: 'M56 108 V56 C56 36 104 36 104 56 V108', role: 'soft' },
  { d: circle(64, 80, 3) },
  { d: 'M6 108 H154', role: 'ambient' },
  { d: 'M104 62 l6 -4 M104 78 l6 -4 M104 94 l6 -4', role: 'ambient' },
]

/**
 * The bow Halkenburg's aura forms, drawn, with the arrow of his guards'
 * aura on its string and open lines round it: Grimmel the Dissonance. His
 * stage and the ability's drawing keep it.
 */
const HALKENBURG_BOW: Stroke[] = [
  { d: 'M60 12 C34 34 34 88 60 110' },
  { d: 'M60 12 L106 61 L60 110', role: 'soft' },
  { d: 'M110 61 H14 M14 61 l10 -6 M14 61 l10 6' },
  { d: 'M110 61 l8 -6 M110 61 l8 6 M102 61 l8 -6 M102 61 l8 6', role: 'soft' },
  {
    d: 'M40 30 l-6 -4 M36 92 l-6 4 M126 48 l6 -4 M126 74 l6 4',
    role: 'ambient',
  },
]

const KAKIN = { episode: 148, source: 'chapter' } as const

/** The Kakin records of phase 1 whose drawing changes in chapters 340–412 (#1154, #1156, #1333). */
export const kakinPhase1Redrawn: Redrawings = {
  'beyond-netero': [
    // The same portrait with open lines rising round it: Longhi tells
    // Kurapika that Beyond marked the children he fathered through sham
    // marriages with a Nen curse that made them curse sacrifices, chapter
    // 401. The curse has no object of its own, so it takes no tint.
    {
      ...KAKIN,
      chapter: 401,
      value: [
        ...BEYOND,
        {
          d: 'M10 112 q-4 -8 0 -16 q4 -8 0 -16 q-4 -8 0 -16 M150 108 q4 -8 0 -16 q-4 -8 0 -16 q4 -8 0 -16',
          role: 'ambient',
        },
        {
          d: 'M44 32 q-3 -6 0 -12 q3 -6 0 -12 M120 30 q3 -6 0 -12 q-3 -6 0 -12 M24 50 q-3 -5 0 -10 M138 48 q3 -5 0 -10',
          role: 'ambient',
        },
      ],
    },
  ],
  'izunavi': [
    // The black suit and tie he wears as Tyson's Royal Bodyguard, from
    // chapter 362: the same figure, the suit hatched dark, the shirt collar
    // and the tie in tint.
    { ...KAKIN, chapter: 362, value: IZUNAVI_SUIT },
  ],
  'woble-hui-guo-rou': [
    // The same cradle, empty, its blanket in tint thrown over the side:
    // Oito admits that the baby in Room 1014 is her sister's son and that
    // she does not know where her daughter is, chapter 412.
    {
      ...KAKIN,
      chapter: 412,
      value: [
        ...WOBLE_CRADLE,
        ...WOBLE_ROCKERS,
        {
          d: 'M100 96 C104 104 106 114 104 124 L118 126 C122 116 122 104 118 96',
          role: 'accent',
        },
        { d: 'M104 106 l12 2', role: 'soft' },
      ],
    },
  ],
  'momoze-hui-guo-rou': [
    // Her Guardian Spirit Beast sits behind her as she knits, chapter 361:
    // a plump, hairy, hamster-like creature with stubby arms, round feet
    // with three clawed toes, large ears, a mouse-like tail and a heart on
    // its belly. Its face is not drawn.
    {
      ...KAKIN,
      chapter: 361,
      value: [
        ...moved(MOMOZE_KNITTING, BESIDE_THE_BEAST),
        {
          d: 'M50 96 C38 70 46 34 80 30 C114 34 122 70 110 96 C104 112 56 112 50 96 Z',
        },
        { d: 'M58 38 C50 22 62 16 66 32 M102 38 C110 22 98 16 94 32' },
        {
          d: 'M74 70 C72 62 80 60 80 66 C80 60 88 62 86 70 L80 78 Z',
          role: 'soft',
        },
        {
          d: 'M48 70 C40 70 38 78 44 80 M112 70 C120 70 122 78 116 80',
          role: 'soft',
        },
        {
          d: 'M58 104 l-4 6 M64 106 l0 7 M70 106 l4 6 M90 106 l-4 6 M96 106 l0 7 M102 104 l4 6',
        },
        { d: 'M112 90 C130 92 140 80 136 66', role: 'soft' },
        {
          d: 'M46 50 l-5 3 M44 64 l-5 3 M114 50 l5 3 M116 64 l5 3',
          role: 'ambient',
        },
      ],
    },
    // The same chair, the knitting dropped on the floor before it and the
    // needles apart: she is suffocated in her room, chapter 368.
    {
      ...KAKIN,
      chapter: 368,
      value: [
        ...MOMOZE_CHAIR,
        { d: 'M98 160 L138 150 M106 170 L144 164', role: 'accent' },
        {
          d: `${circle(26, 166, 8)} M34 168 C44 174 56 174 64 170`,
          role: 'soft',
        },
        { d: 'M64 170 L92 166 L96 176 L68 180 Z', role: 'soft' },
      ],
    },
  ],
  'kacho-hui-guo-rou': [
    // Her headphones, which stand for her, lying in the lifeboat as it
    // drifts out to sea, and her portrait above it in the muted ink, a
    // likeness: she dies in the escape, and her Guardian Spirit Beast takes
    // her form to stay by Fugetsu, chapter 383, the chapter both are shown.
    {
      ...KAKIN,
      chapter: 383,
      value: [
        ...moved(
          KACHO_HEADPHONES,
          'translate(80 144) scale(0.4) translate(-80 -142)',
        ),
        ...moved(
          KACHO.map((stroke) => ({ ...stroke, role: 'ambient' as const })),
          'translate(80 66) scale(0.64) translate(-80 -90)',
        ),
        { d: 'M22 138 H138 L124 156 H36 Z' },
        { d: 'M28 144 H132', role: 'soft' },
        ...SEA,
      ],
    },
  ],
  'fugetsu-hui-guo-rou': [
    // The small rounded door of the playground tunnel the twins played in
    // as children, set in the wall above the same glass harp made small:
    // her Guardian Spirit Beast's door first appears to her, chapter 374.
    // The handle side is drawn by convention, a frame check: the wiki's
    // note on it is about the outgoing door.
    {
      ...KAKIN,
      chapter: 374,
      value: [
        ...moved(FUGETSU_HARP, 'translate(46 110) scale(0.43)'),
        ...FUGETSU_DOOR,
      ],
    },
  ],
}

/** One of the teardrop tentacles of Camilla's Guardian Spirit Beast. */
const TENTACLE = 'M80 40 C72 30 72 18 77 12 Q80 16 83 12 C88 18 88 30 80 40'

/**
 * The Guardian Spirit Beasts the story shows in chapters 361, 362 and 366,
 * each above its prince's own object, made small. Only the wiki's prose
 * describes them here, and no face is drawn on any of them.
 */
export const kakinPhase1Beasts: Redrawings = {
  'nasubi-hui-guo-rou': [
    // The King's head made small, and above it the form of his Guardian
    // Spirit Beast with rows of paired breasts across its body, the one
    // feature the wiki describes, chapter 349. Its outline is drawn plain.
    {
      ...KAKIN,
      chapter: 349,
      value: [
        ...moved(NASUBI_HEAD, BESIDE_THE_BEAST),
        { d: 'M36 92 C24 60 38 14 80 10 C122 14 136 60 124 92' },
        {
          d: 'M68 32 c0 9 12 9 12 0 c0 9 12 9 12 0 M56 52 c0 10 13 10 13 0 c0 10 13 10 13 0 M91 52 c0 10 13 10 13 0 M48 74 c0 10 13 10 13 0 c0 10 13 10 13 0 M86 74 c0 10 13 10 13 0 c0 10 13 10 13 0',
          role: 'soft',
        },
        {
          d: 'M116 36 l6 -4 M122 52 l6 -4 M124 68 l6 -4 M124 84 l5 -3',
          role: 'ambient',
        },
      ],
    },
  ],
  'benjamin-hui-guo-rou': [
    // A humanoid beetle resting on his shoulders: a domed head with flat
    // triangular spikes for ears, beetle wings closed down its back, two
    // clawed arms and huge clawed legs, chapter 362.
    {
      ...KAKIN,
      chapter: 362,
      value: [
        ...moved(BENJAMIN_JACKET, 'translate(46 115) scale(0.43)'),
        { d: 'M70 30 C70 14 90 14 90 30' },
        { d: 'M71 26 L56 18 L68 36 M89 26 L104 18 L92 36', role: 'soft' },
        { d: 'M62 36 C48 52 52 84 80 96 C108 84 112 52 98 36 Z' },
        {
          d: 'M80 36 V96 M66 44 C62 60 64 76 74 88 M94 44 C98 60 96 76 86 88',
          role: 'soft',
        },
        {
          d: 'M60 50 C44 56 38 68 40 82 l-6 4 M40 82 v7 M40 82 l5 5 M100 50 C116 56 122 68 120 82 l6 4 M120 82 v7 M120 82 l-5 5',
        },
        {
          d: 'M66 92 C54 100 52 108 56 112 l-6 2 M56 112 l2 5 M94 92 C106 100 108 108 104 112 l6 2 M104 112 l-2 5',
        },
        { d: 'M100 54 l5 -3 M102 66 l5 -3 M100 78 l5 -3', role: 'ambient' },
      ],
    },
    // His right palm over the same jacket made small, three stars in tint
    // below its fingers, open lines round the two that hold an inherited
    // ability: Benjamin Baton, by which he inherits the abilities of his
    // sworn soldiers when they die, first shown in chapter 373 with Vincent's
    // and Musse's abilities and a third star without aura. Which fingers the
    // stars sit under is a frame check.
    {
      ...KAKIN,
      chapter: 373,
      value: [
        ...moved(softened(BENJAMIN_JACKET), 'translate(46 113) scale(0.43)'),
        ...BENJAMIN_PALM,
      ],
    },
  ],
  'camilla-hui-guo-rou': [
    // A large sea anemone: teardrop tentacles, a scaled trunk and roots that
    // spread like a flowing skirt, chapter 362.
    {
      ...KAKIN,
      chapter: 362,
      value: [
        ...moved(CAMILLA_UPDO, BESIDE_THE_BEAST),
        { d: TENTACLE, transform: 'translate(-24 8) rotate(-24 80 40)' },
        { d: TENTACLE, transform: 'translate(-10 0) rotate(-10 80 40)' },
        { d: TENTACLE, transform: 'translate(0 -4)' },
        { d: TENTACLE, transform: 'translate(12 0) rotate(10 80 40)' },
        { d: TENTACLE, transform: 'translate(24 8) rotate(24 80 40)' },
        {
          d: `${ellipse(80, 44, 22, 5)} M58 44 C56 62 60 76 66 86 M102 44 C104 62 100 76 94 86`,
        },
        {
          d: 'M64 56 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 M66 68 q4 4 7 0 q4 4 7 0 q4 4 7 0 q4 4 7 0',
          role: 'soft',
        },
        {
          d: 'M66 86 C54 94 44 100 34 108 Q80 118 126 108 C116 100 106 94 94 86',
        },
        {
          d: 'M56 98 L50 110 M70 92 L66 114 M90 92 L94 114 M104 98 L110 110',
          role: 'soft',
        },
      ],
    },
    // A huge cat above the same updo made small, the tip of its tail turned
    // white (the wiki's ability box) and a drop falling from it: the cat
    // drips the life it took from her killer into her mouth, and Cat's Name
    // brings her back after Musse shoots her, chapter 373. It appears
    // behind her killer; its pose here is a frame check. No face.
    {
      ...KAKIN,
      chapter: 373,
      value: [...moved(CAMILLA_UPDO, BESIDE_THE_BEAST), ...CAMILLA_CAT],
    },
  ],
  'zhang-lei-hui-guo-rou': [
    // A great dharmachakra, the wheel of eight spokes, a dark flame running
    // round its rim, eight crosses about it and one in a circle at its top,
    // chapter 362.
    {
      ...KAKIN,
      chapter: 362,
      value: [...moved(ZHANG_LEI, BESIDE_THE_BEAST), ...DHARMACHAKRA],
    },
    // The same wheel, and a coin falling from it, its floral design in tint:
    // a coin drops out of the beast's mouth onto the floor behind him while
    // he eats, chapter 374. The number on the coin is lettering, so it is not
    // drawn; the flower is drawn by convention, a frame check. No glow.
    {
      ...KAKIN,
      chapter: 374,
      value: [
        ...moved(ZHANG_LEI, BESIDE_THE_BEAST),
        ...DHARMACHAKRA,
        { d: `${circle(128, 112, 12)} ${circle(128, 112, 9)}` },
        {
          d: `${circle(128, 107, 2.5)} ${circle(132.8, 110.5, 2.5)} ${circle(131, 116, 2.5)} ${circle(125, 116, 2.5)} ${circle(123.2, 110.5, 2.5)}`,
          role: 'accent',
        },
        { d: 'M112 90 l4 6 M120 88 l3 6 M140 92 l-3 6', role: 'ambient' },
      ],
    },
  ],
  'tserriednich-hui-guo-rou': [
    // A horse-like beast side on: a long neck, long fair hair down it, high
    // heels for hooves and a tail of many whips. It confronts Theta with
    // him, chapter 362. Its faces are not drawn.
    {
      ...KAKIN,
      chapter: 362,
      value: [
        ...moved(TSERRIEDNICH, 'translate(49 110) scale(0.44)'),
        {
          d: 'M58 60 C72 52 104 52 116 62 C122 72 116 84 104 86 H66 C56 84 52 70 58 60 Z',
        },
        { d: 'M58 62 C50 46 44 32 40 20 M68 56 C60 40 54 28 50 16' },
        { d: 'M40 20 C34 16 36 8 44 8 L52 14 C52 18 50 18 50 16' },
        {
          d: 'M46 8 C62 14 70 32 76 54 M52 10 C70 20 80 38 86 56',
          role: 'soft',
        },
        {
          d: 'M66 86 L62 106 H70 M62 106 V112 M78 86 L76 106 H84 M76 106 V112 M100 86 L102 106 H110 M102 106 V112 M110 84 L114 104 H122 M114 104 V110',
        },
        {
          d: 'M118 64 C132 62 140 70 146 84 M118 66 C130 70 136 82 136 98 M118 68 C126 78 126 92 122 106',
          role: 'soft',
        },
        { d: 'M98 64 l5 -3 M104 74 l5 -3 M96 78 l5 -3', role: 'ambient' },
      ],
    },
    // The same jar, and his aura rising round it in open lines: after two
    // hours of meditation in Theta's first lesson he moves his aura at will,
    // the first Nen the story shows him use, chapter 366 (#2162). No glow.
    {
      ...KAKIN,
      chapter: 366,
      value: [
        ...TSERRIEDNICH,
        {
          d: 'M36 154 C28 126 42 104 32 76 M124 154 C132 126 118 104 128 76 M21 73 Q32 42 22 22 M139 73 Q128 42 138 22',
          role: 'ambient',
        },
      ],
    },
    // The same jar, and behind it its likeness in the muted ink where it
    // will be ten seconds later: with his eyes shut in Zetsu he sees ten
    // seconds ahead, and Theta sees him dead where he no longer is, chapter
    // 385 (explained in 387). No glow.
    { ...KAKIN, chapter: 385, value: LAPLACE_DEVIL },
  ],
  'tubeppa-hui-guo-rou': [
    // A horned amphibian on spiked axle wheels for legs, a row of pole-like
    // horns standing on its back, chapter 362.
    {
      ...KAKIN,
      chapter: 362,
      value: [
        ...moved(TUBEPPA_GLASSES, BESIDE_THE_BEAST),
        {
          d: 'M36 70 C36 50 60 42 84 44 C108 42 128 54 128 72 C128 86 110 92 82 92 C56 92 36 86 36 70 Z',
        },
        { d: 'M40 60 L24 46 L44 54' },
        {
          d: 'M60 48 V24 M74 44 V18 M88 44 V20 M102 46 V26 M114 52 V34',
          role: 'soft',
        },
        { d: `${circle(56, 100, 10)} ${circle(108, 100, 10)}` },
        {
          d: 'M56 86 v-4 M56 114 v4 M42 100 h-4 M70 100 h4 M108 86 v-4 M108 114 v4 M94 100 h-4 M122 100 h4',
        },
        { d: `${circle(56, 100, 2)} ${circle(108, 100, 2)}`, role: 'soft' },
        { d: 'M110 60 l6 -4 M114 72 l6 -4 M112 84 l5 -3', role: 'ambient' },
      ],
    },
  ],
  'tyson-hui-guo-rou': [
    // A heart-shaped creature hovering above her on four small wings,
    // chapter 362. Its one eye is not drawn.
    {
      ...KAKIN,
      chapter: 362,
      value: [
        ...moved(TYSON_BOOKS, BESIDE_THE_BEAST),
        {
          d: 'M80 96 C60 80 46 66 46 48 C46 34 58 28 68 32 C74 34 78 40 80 44 C82 40 86 34 92 32 C102 28 114 34 114 48 C114 66 100 80 80 96 Z',
        },
        { d: 'M48 42 C34 30 22 36 28 48 Z M50 62 C36 62 28 72 38 78 Z' },
        {
          d: 'M112 42 C126 30 138 36 132 48 Z M110 62 C124 62 132 72 122 78 Z',
        },
        { d: 'M56 46 C58 40 64 38 68 40', role: 'soft' },
        { d: 'M100 56 l6 -4 M98 68 l6 -4 M92 78 l5 -3', role: 'ambient' },
      ],
    },
  ],
  'luzurus-hui-guo-rou': [
    // A great centipede curling over him: antennae, small wing-like
    // extensions behind its head and many legs, chapter 362. Its face is not
    // drawn, nor the pincer at its tail, first shown in chapter 375.
    {
      ...KAKIN,
      chapter: 362,
      value: [
        ...moved([...LUZURUS_HAIR, shadow(80, 176, 50)], BESIDE_THE_BEAST),
        {
          d: `${ellipse(38, 42, 9, 7)} ${ellipse(52, 52, 8, 6)} ${ellipse(66, 60, 8, 6)} ${ellipse(80, 64, 8, 6)} ${ellipse(94, 64, 8, 6)} ${ellipse(108, 60, 8, 6)} ${ellipse(120, 52, 7, 6)}`,
        },
        {
          d: 'M52 58 l-3 8 M66 66 l-2 8 M80 70 v8 M94 70 v8 M108 66 l2 8 M120 58 l3 8 M52 46 l-3 -8 M66 54 l-2 -8 M80 58 v-8 M94 58 v-8 M108 54 l2 -8',
          role: 'soft',
        },
        { d: 'M32 38 C24 28 20 20 22 10 M36 36 C32 24 34 14 40 8' },
        { d: 'M46 44 C42 32 52 26 58 36', role: 'soft' },
      ],
    },
  ],
  'sale-sale-hui-guo-rou': [
    // A spherical mass with no clear anatomy hovering over him, covered in
    // mouths of many sizes drawn as plain slits, chapter 362.
    {
      ...KAKIN,
      chapter: 362,
      value: [
        ...moved(SALE_SALE, BESIDE_THE_BEAST),
        {
          d: 'M80 18 C96 16 112 26 116 42 C122 58 114 78 100 86 C88 94 68 94 56 86 C42 76 38 56 44 40 C50 26 64 18 80 18 Z',
        },
        {
          d: 'M52 42 q5 -3 10 0 M86 26 q4 3 8 0 M100 44 q3 5 0 10 M62 66 q-3 5 0 10 M78 46 q5 3 10 0 M96 74 q5 -3 10 0 M48 60 q3 -4 7 -2 M84 86 q-4 -3 -8 0 M70 28 q-3 4 -1 8 M108 58 q-4 2 -6 6',
          role: 'soft',
        },
        { d: 'M104 34 l5 -3 M110 48 l5 -3 M108 64 l5 -3', role: 'ambient' },
      ],
    },
    // Rihan's Predator eats the beast whole, chapter 381: his first drawing
    // again.
    { ...KAKIN, chapter: 381, value: SALE_SALE },
    // The same ear lying on its side on a pillow: he is found in bed, not
    // breathing, killed by Benjamin's soldier, chapter 382.
    {
      ...KAKIN,
      chapter: 382,
      value: [
        {
          d: 'M14 150 C10 130 20 124 40 124 H120 C140 124 150 130 146 150 C150 168 140 174 120 174 H40 C20 174 10 168 14 150 Z',
        },
        { d: 'M30 134 Q80 142 130 134', role: 'soft' },
        ...moved(
          SALE_SALE_EAR,
          'translate(84 142) rotate(-90) scale(0.62) translate(-88 -96)',
        ),
        { d: 'M4 180 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'halkenburg-hui-guo-rou': [
    // A shaggy gargoyle with two horns over its head and three clawed
    // fingers and toes, chapter 361. Its one eye and scowl are not drawn.
    {
      ...KAKIN,
      chapter: 361,
      value: [
        ...moved(HALKENBURG_PISTOL, 'translate(46 110) scale(0.43)'),
        {
          d: 'M52 104 C40 84 44 48 62 38 C72 32 88 32 98 38 C116 48 120 84 108 104',
        },
        { d: 'M64 38 C56 26 58 14 64 8 M96 38 C104 26 102 14 96 8' },
        {
          d: 'M50 54 l-6 4 l6 2 l-6 4 l6 2 l-6 4 l6 2 M110 54 l6 4 l-6 2 l6 4 l-6 2 l6 4 l-6 2',
          role: 'ambient',
        },
        {
          d: 'M54 68 C42 74 38 84 40 94 l-6 4 M40 94 v7 M40 94 l5 5 M106 68 C118 74 122 84 120 94 l6 4 M120 94 v7 M120 94 l-5 5',
        },
        {
          d: 'M64 104 l-6 6 M64 104 v8 M64 104 l6 6 M96 104 l-6 6 M96 104 v8 M96 104 l6 6',
        },
        { d: 'M64 52 Q80 46 96 52', role: 'soft' },
      ],
    },
    // A bow drawn with an arrow on its string, over the same pistol made
    // small: the bow his aura forms and the arrow made of his guards' aura,
    // which nothing can stop once drawn, first shot in chapter 382.
    {
      ...KAKIN,
      chapter: 382,
      value: [
        ...moved(HALKENBURG_PISTOL, 'translate(46 110) scale(0.43)'),
        ...HALKENBURG_BOW,
      ],
    },
    // The same pistol dropped and lying upside down on the floor, and no
    // bow: his body dies in the Tier 3 hospital and the ship is told,
    // chapter 404. His mind lives on in Balsamilco's body, which is that
    // record's state, not drawn here.
    {
      ...KAKIN,
      chapter: 404,
      value: [
        ...moved(HALKENBURG_GUN, 'translate(0 4) rotate(180 80 120)'),
        { d: 'M8 162 H152', role: 'ambient', dashed: true },
        shadow(80, 170, 56),
      ],
    },
  ],
  'marayam-hui-guo-rou': [
    // A long Chinese dragon coiling over the cage: three horns at its head,
    // fins beneath its body and a pointed fin for a tail, chapter 366.
    {
      ...KAKIN,
      chapter: 366,
      value: [
        ...moved(MARAYAM_CAGE, BESIDE_THE_BEAST),
        { d: 'M30 44 C50 22 70 64 90 44 C110 24 128 46 140 62' },
        { d: 'M32 56 C52 36 72 76 92 56 C110 38 124 56 132 68' },
        { d: 'M30 44 C18 44 14 52 20 58 L32 56' },
        { d: 'M24 46 L16 32 M28 44 L26 28 M32 44 L38 30' },
        { d: 'M140 62 L154 56 L146 74 L132 68', role: 'soft' },
        { d: 'M60 62 l-4 10 l8 -6 M104 54 l-2 10 l8 -6', role: 'soft' },
        {
          d: 'M44 42 l4 4 M56 44 l4 4 M72 56 l2 5 M86 54 l3 4 M100 40 l3 4 M114 44 l2 5',
          role: 'ambient',
        },
      ],
    },
  ],
}
