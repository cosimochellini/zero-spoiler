import type { Redrawings, Stroke } from '~/data/art/stroke'
import { NOT_SHOWN } from '~/data/series/harry-potter/records/saga'
import { circle, dots, ellipse, shadow, star } from '~/lib/svg/primitives'

/** The bony face and the high collar, under either of her hats. */
const GRAN_FACE: Stroke[] = [
  { d: 'M58 80 L59 104 L66 124 L76 135 H84 L94 124 L101 104 L102 80' },
  {
    d: 'M52 80 Q46 98 53 118 L62 128 M56 81 Q52 98 60 112 M108 80 Q114 98 107 118 L98 128 M104 81 Q108 98 100 112 M51 122 L48 130 L54 130 Z M109 122 L106 130 L112 130 Z',
  },
  { d: 'M64 91 L75 95 M96 91 L85 95 M80 92 L76 111 L84 113' },
  { d: 'M65 106 L70 119 M95 106 L90 119', role: 'soft' },
  {
    d: 'M68 128 V144 M92 128 V144 M66 142 Q80 150 94 142 V152 Q80 160 66 152 Z',
  },
  { d: 'M66 148 L40 156 L28 184 M94 148 L120 156 L132 184 M80 156 V184' },
  { d: 'M42 182 l7 -14 M52 183 l7 -14 M104 182 l7 -14', role: 'ambient' },
  shadow(80, 191, 54),
]

/** The hat with the stuffed vulture on it, in tint: chapter 42. */
const GRAN_VULTURE: Stroke[] = [
  {
    d: 'M34 78 Q36 70 56 68 L59 59 H103 L106 68 Q124 70 126 78 Q80 88 34 78 Z',
  },
  {
    d: 'M108 52 L132 62 L124 44 Q124 12 96 6 Q82 4 73 15 L56 17 Q52 7 42 8 Q33 10 32 17 Q20 18 16 26 Q14 32 17 39 Q22 31 34 29 Q44 33 50 27 L63 36 Q68 50 80 54 H104',
    role: 'accent',
  },
  {
    d: 'M73 15 Q64 16 67 22 Q59 25 64 30 Q58 34 63 38 M32 17 Q36 22 34 29 M92 14 Q116 20 118 48 M86 26 Q104 30 110 52 M84 40 Q92 44 96 53 M82 54 L80 59 M92 54 V59',
  },
  { d: 'M58 64 Q80 69 104 64', role: 'soft' },
  ...GRAN_FACE,
]

/** A hog's head from the front, in tint. */
const HOG: Stroke[] = [
  {
    d: 'M58 62 Q46 60 42 44 Q58 42 68 52 Q80 47 92 52 Q102 42 118 44 Q114 60 102 62 Q112 78 104 94 Q96 106 80 108 Q64 106 56 94 Q48 78 58 62 Z',
    role: 'accent',
  },
  { d: `${ellipse(80, 88, 14, 10)} M75 86 V91 M85 86 V91` },
  { d: 'M65 92 Q60 86 62 78 M95 92 Q100 86 98 78' },
  {
    d: 'M64 68 L72 72 M96 68 L88 72 M74 66 Q80 62 86 66 M51 50 L60 58 M109 50 L100 58',
    role: 'soft',
  },
]

/** The battered sign of the pub, the head on a stained cloth: chapter 110. */
const HOG_SIGN: Stroke[] = [
  { d: 'M12 12 H148 V21 H12 Z M46 21 V34 M114 21 V32' },
  {
    d: 'M28 36 L70 33 L76 39 L82 33 L133 31 L131 78 L126 84 L132 90 L134 134 L96 136 L91 129 L86 137 L27 134 L29 98 L34 92 L28 86 Z',
  },
  ...HOG,
  {
    d: 'M58 98 L40 104 L36 122 L50 118 L58 126 L70 119 L80 127 L92 119 L102 125 L110 118 L124 122 L120 104 L102 98',
  },
  { d: 'M70 110 V115 M90 110 V114 M80 130 v6 M58 129 v5', role: 'soft' },
  { d: 'M8 164 H152 V173 H8 Z' },
  {
    d: 'M110 164 V150 H122 V164 M106 164 H126 M116 150 V146 Q110 141 116 133 Q122 141 116 146',
  },
  { d: 'M30 164 L34 146 H50 L54 164 M34 152 H51', role: 'soft' },
  {
    d: 'M32 56 l6 -10 M120 108 l8 -12 M20 184 H64 M84 184 H138',
    role: 'ambient',
  },
]

/** Marietta's curly hair. */
const MARIETTA_HAIR: Stroke[] = [
  {
    d: 'M78 20 Q66 12 58 22 Q44 20 44 34 Q32 38 38 52 Q26 60 36 72 Q24 82 34 94 Q26 106 38 114 Q34 126 48 128 Q56 134 60 124',
  },
  {
    d: 'M78 20 Q92 10 100 22 Q114 20 114 36 Q126 42 120 54 Q132 64 122 76 Q132 88 122 98 Q128 110 116 116 Q114 126 100 124',
  },
  {
    d: 'M78 20 Q74 34 62 38 Q66 50 54 56 Q60 66 52 74 Q58 84 54 92 M78 20 Q82 36 94 38 Q92 50 104 56 Q98 66 106 74 Q100 84 104 92',
  },
  {
    d: 'M50 34 Q56 30 58 36 M44 62 Q50 60 48 68 M42 88 Q50 86 46 96 M48 112 Q56 110 52 118 M104 32 Q110 34 106 42 M112 64 Q106 64 110 72 M114 90 Q106 90 110 100',
    role: 'soft',
  },
]

/** The neck of her robes pulled up, and the marks, in tint: chapter 121. */
const MARIETTA_MARKED: Stroke[] = [
  ...MARIETTA_HAIR,
  { d: 'M62 62 L74 66 M96 62 L84 66 M80 66 L76 86 L82 88' },
  {
    d: [
      circle(61, 76, 3),
      circle(68, 83, 3.5),
      circle(60, 88, 2.5),
      circle(92, 78, 3.5),
      circle(99, 84, 3),
      circle(90, 89, 2.5),
      dots([
        [67, 75],
        [99, 75],
        [72, 91],
      ]),
    ].join(' '),
    role: 'accent',
  },
  {
    d: 'M52 104 Q60 94 72 100 Q80 96 88 100 Q100 94 108 104 L114 140 M52 104 L46 140',
  },
  {
    d: 'M52 104 Q46 98 42 106 L40 124 Q46 132 54 126 L60 108 M108 104 Q114 98 118 106 L120 124 Q114 132 106 126 L100 108',
  },
  { d: 'M46 112 L56 114 M45 119 L54 121 M114 112 L104 114 M115 119 L106 121' },
  {
    d: 'M40 124 Q20 140 14 184 M120 124 Q140 140 146 184 M54 128 L44 184 M106 128 L116 184',
  },
  { d: 'M70 106 L66 130 M80 104 V184 M90 106 L94 130', role: 'soft' },
  { d: 'M58 180 l8 -16 M90 180 l8 -16 M24 180 l6 -14', role: 'ambient' },
  shadow(80, 191, 58),
]

/**
 * What a person or a place of the fifth story's Hogwarts shows first, from the
 * books' descriptions as the Harry Potter Wiki gives them. No frame of a film
 * was viewed. A chapter is the site's: book 5 starts at 95.
 */
export const PHOENIX_HOGWARTS_DRAWINGS = {
  // The straggly hair down to her waist, the wand kept behind her ear and the
  // necklace of Butterbeer corks, in tint: chapter 104.
  'luna-lovegood': [
    {
      d: 'M78 20 Q44 18 41 58 Q41 92 30 120 L35 121 L20 158 L29 155 L25 182 L38 168 L43 184 L52 166',
    },
    {
      d: 'M78 20 Q114 16 118 58 Q119 92 130 118 L125 120 L140 156 L131 154 L136 182 L122 168 L117 184 L108 166',
    },
    { d: 'M78 20 Q58 36 56 66 Q57 100 48 128 L54 140 L52 166' },
    { d: 'M78 20 Q100 34 104 66 Q104 102 112 128 L106 140 L108 166' },
    { d: 'M57 84 L60 98 L71 114 L80 119 L89 114 L100 98 L103 84' },
    { d: 'M62 63 Q67 57 73 61 M87 61 Q93 57 98 63', role: 'soft' },
    { d: 'M81 74 L77 92 L84 94' },
    { d: 'M103 74 L142 38 L145 41 L105 80 M110 67 L114 71' },
    { d: 'M71 114 V128 M89 114 V128 M66 184 V170 M94 184 V170' },
    { d: 'M60 130 Q80 184 100 130' },
    {
      d: 'M59 139 L66 136 L69 145 L62 148 Z M68 154 L74 149 L80 157 L74 162 Z M86 157 L92 149 L98 154 L92 162 Z M94 136 L101 139 L98 148 L91 145 Z',
      role: 'accent',
    },
    {
      d: 'M48 50 Q50 84 40 112 M36 132 L32 148 M111 50 Q111 84 119 112 M124 132 L128 148',
      role: 'soft',
    },
    shadow(80, 191, 56),
  ],
  // The new prefect in the door of a train compartment, his badge in tint:
  // chapter 104. His hair and face are ours.
  'anthony-goldstein': [
    { d: 'M24 142 V14 H136 V142 M33 138 V23 H127 V138' },
    { d: 'M33 100 H52 M108 100 H127 M40 30 V93 M120 30 V93', role: 'soft' },
    {
      d: 'M54 70 L50 52 Q50 32 68 30 L96 29 Q112 34 110 54 L106 70 L102 54 Q86 52 68 42 Q66 52 58 56 Z',
    },
    { d: 'M54 70 L57 98 L70 115 H90 L103 98 L106 70' },
    {
      d: 'M55 74 Q46 70 48 82 Q50 91 57 90 M105 74 Q114 70 112 82 Q110 91 103 90',
    },
    { d: 'M62 71 L74 69 M86 69 L98 71 M80 72 L76 90 L84 92' },
    { d: 'M71 115 V126 L80 138 L89 126 V115' },
    { d: 'M71 124 L60 130 L68 148 L80 138 L92 148 L100 130 L89 124' },
    { d: 'M60 130 L30 142 L18 182 M100 130 L130 142 L142 182 M80 138 V182' },
    {
      d: `M98 150 Q108 150 112 146 Q116 150 126 150 V162 Q124 172 112 177 Q100 172 98 162 Z ${star(112, 161, 7, 3)}`,
      role: 'accent',
    },
    { d: 'M66 36 Q84 42 104 44 M62 98 L67 104', role: 'soft' },
    {
      d: 'M38 180 l8 -16 M48 181 l8 -16 M38 54 l8 -12 M112 92 l8 -12',
      role: 'ambient',
    },
    shadow(80, 190, 60),
  ],
  // At the upstairs window, one hand now empty and the meringue that his wife
  // offers him, in tint, in the other: chapter 7. His looks are ours.
  'great-uncle-algie': [
    {
      d: 'M26 110 V10 H134 V72 M35 110 V19 H125 V68 M35 34 H125 M134 102 V110',
    },
    { d: 'M16 110 H52 M72 110 H144 V122 H74 M52 122 H16 Z' },
    { d: 'M60 58 L62 76 Q66 90 80 92 Q94 90 98 76 L100 58' },
    {
      d: 'M60 60 Q58 38 80 37 Q102 38 100 60 M60 56 Q48 56 51 68 L46 76 L54 78 L53 86 L63 80 M100 56 Q112 56 109 68 L114 76 L106 78 L107 86 L97 80',
    },
    { d: 'M65 60 Q70 54 76 60 M84 60 Q90 54 95 60 M80 62 L75 76 Q80 80 85 76' },
    { d: 'M68 47 Q80 43 92 47 M70 72 L67 82 M90 72 L93 80', role: 'soft' },
    { d: 'M70 92 Q54 94 51 108 L49 142 M84 110 Q74 112 72 122 L70 142' },
    { d: 'M47 142 H72 V151 H47 Z' },
    {
      d: 'M50 151 L44 163 L46 168 M50 160 L52 178 M57 160 L59 181 M64 160 L66 177 M69 151 L75 162 L74 168',
    },
    {
      d: 'M92 91 Q108 94 112 104 M104 110 L106 102 L122 102 L124 108 M90 97 Q120 104 150 97 L146 94 H94 Z',
    },
    {
      d: 'M98 94 Q94 84 104 80 Q108 72 116 74 L121 66 L125 74 Q134 72 137 80 Q147 84 143 94 Z M109 93 Q106 84 112 77 M121 93 V76 M133 93 Q136 84 130 77',
      role: 'accent',
    },
    {
      d: 'M20 136 H38 M90 140 H116 M104 140 V154 M96 154 H140 M14 154 H32 M98 172 H122',
      role: 'soft',
    },
    { d: 'M54 190 v6 M64 188 v8 M44 24 l6 6', role: 'ambient' },
  ],
  // The stern old woman on the platform, a band on her hat in tint: chapter 6.
  // Her hat, hair and clothes are ours.
  'nevilles-grandmother': [
    {
      d: 'M34 78 Q36 69 54 67 L68 30 L92 10 L90 30 L106 67 Q124 69 126 78 Q80 88 34 78 Z',
    },
    { d: 'M57 58 Q80 66 103 58 L106 67 Q80 76 54 67 Z', role: 'accent' },
    { d: 'M68 30 Q80 34 90 30 M72 40 L68 52', role: 'soft' },
    ...GRAN_FACE,
  ],
  // The Sorting Hat, far too large, held up only by his ears, in tint:
  // chapter 105. The boy is small and looks terrified.
  'euan-abercrombie': [
    {
      d: 'M44 92 Q50 64 46 46 L58 52 Q62 20 98 12 Q116 8 132 24 L112 25 Q104 30 108 44 Q108 68 118 90',
    },
    { d: 'M22 98 Q20 86 44 84 M118 84 Q140 86 138 98 Q80 118 22 98 Z' },
    { d: 'M46 78 Q80 92 116 78', role: 'soft' },
    { d: 'M72 48 L90 44 L94 60 L76 64 Z M70 54 h6 M82 42 l2 6 M92 52 h6' },
    {
      d: 'M58 107 Q40 102 32 112 Q32 128 48 134 Q58 136 61 126 M102 107 Q120 102 128 112 Q128 128 112 134 Q102 136 99 126',
      role: 'accent',
    },
    {
      d: 'M54 112 Q42 112 42 118 Q46 126 54 125 M106 112 Q118 112 118 118 Q114 126 106 125',
      role: 'soft',
    },
    { d: 'M59 110 L62 128 L74 141 H86 L98 128 L101 110' },
    { d: 'M80 113 L77 123 L83 124' },
    { d: 'M74 141 V150 L80 156 L86 150 V141' },
    { d: 'M74 148 L56 154 L48 186 M86 148 L104 154 L112 186 M80 156 V162' },
    {
      d: 'M58 184 L66 166 Q72 160 80 164 Q88 160 94 166 L102 184 M72 166 V174 M80 164 V174 M88 166 V174',
    },
    { d: 'M52 70 l10 -14 M60 76 l8 -12 M100 76 l8 -12', role: 'ambient' },
    shadow(80, 192, 42),
  ],
  // The last of the new students, on the stool before the school with the hat
  // on her head, her hair in tint: chapter 105. Her hair is ours.
  'rose-zeller': [
    { d: 'M54 48 Q62 40 60 26 L68 29 Q74 8 98 6 L92 16 Q96 32 106 48' },
    { d: 'M36 54 Q38 46 54 46 M106 46 Q122 46 124 54 Q80 70 36 54 Z' },
    { d: 'M70 30 L82 27 L85 38 L73 41 Z', role: 'soft' },
    { d: 'M60 61 Q60 74 68 80 H92 Q100 74 100 61 M80 64 V80' },
    {
      d: 'M59 68 L48 66 Q34 72 30 94 L38 90 L42 98 Q50 86 52 74 L60 74 M101 68 L112 66 Q126 72 130 94 L122 90 L118 98 Q110 86 108 74 L100 74',
      role: 'accent',
    },
    {
      d: 'M72 80 V86 Q54 88 50 102 L44 138 Q80 150 116 138 L110 102 Q106 88 88 86 V80',
    },
    { d: 'M62 104 L60 140 M98 104 L100 140 M80 92 V142', role: 'soft' },
    { d: 'M38 139 Q36 150 80 152 Q124 150 122 139' },
    { d: 'M44 148 L34 186 H41 L52 150 M116 148 L126 186 H119 L108 150' },
    { d: 'M70 152 V168 L64 173 H77 V152 M83 152 V173 H96 L90 168 V152' },
    { d: 'M40 168 H64 M96 168 H120', role: 'soft' },
    { d: 'M52 132 l5 -14 M104 134 l4 -14 M88 136 l5 -14', role: 'ambient' },
    shadow(80, 190, 56),
  ],
  // She faints again, her head back and the back of her hand on her forehead;
  // the sleeve is in tint: chapter 106. Her looks are ours.
  'patricia-stimpson': [
    {
      d: 'M34 72 Q34 62 42 54 L53 49 L58 51 L68 37 L75 47 L82 49 L84 56 L94 58 Q98 64 92 70 L74 82',
    },
    { d: 'M92 70 Q96 92 110 108 M70 104 Q76 116 74 130' },
    { d: 'M34 72 Q24 92 46 104 Q60 110 70 104 L64 88' },
    { d: 'M62 78 Q56 70 50 76 Q50 86 60 88' },
    {
      d: 'M30 82 Q22 120 12 150 L22 144 L24 162 L36 146 L42 158 Q48 132 52 108 M38 100 Q36 124 28 144',
    },
    { d: 'M54 60 Q60 62 64 58', role: 'soft' },
    {
      d: 'M44 52 Q34 46 36 36 L48 24 L62 20 L66 30 L58 36 L56 44 Q52 54 44 52 Z M46 44 L52 34',
    },
    {
      d: 'M62 18 L112 8 Q144 6 148 26 Q150 64 134 104 L108 96 Q118 66 114 40 L68 36 Z',
      role: 'accent',
    },
    { d: 'M114 40 Q126 36 132 24 M128 92 L134 66', role: 'soft' },
    { d: 'M110 108 L136 104 Q148 130 150 182 M74 130 Q56 140 50 182' },
    { d: 'M110 108 Q98 128 74 130 M98 124 L104 182', role: 'soft' },
    { d: 'M70 180 l8 -16 M82 180 l8 -16 M126 178 l7 -16', role: 'ambient' },
    shadow(98, 190, 54),
  ],
  // Boils all over him, in tint, and the pyjamas that Fred had powdered:
  // chapter 106. His hair is ours.
  'kenneth-towler': [
    {
      d: 'M50 74 L42 58 L50 56 L44 38 L58 40 L62 22 L76 32 L90 18 L96 32 L114 30 L108 44 L120 54 L110 74',
    },
    { d: 'M50 74 L58 54 L70 62 L78 48 L92 60 L102 52 L110 74' },
    { d: 'M52 74 L54 100 Q60 122 80 124 Q100 122 106 100 L108 74' },
    {
      d: 'M52 78 Q40 74 42 88 Q46 98 54 96 M108 78 Q120 74 118 88 Q114 98 106 96',
    },
    { d: 'M62 76 L74 72 M98 76 L86 72 M80 78 L76 94 H84' },
    {
      d: [
        circle(64, 92, 5.5),
        circle(96, 88, 4.5),
        circle(92, 106, 6),
        circle(72, 109, 4),
        circle(69, 67, 3),
        circle(76, 133, 4),
        circle(44, 104, 3.5),
      ].join(' '),
      role: 'accent',
    },
    { d: 'M66 121 V138 L80 158 L94 138 V121' },
    { d: 'M66 134 L46 136 L54 160 L80 158 L106 160 L114 136 L94 134' },
    { d: 'M46 138 L22 148 L14 184 M114 138 L138 148 L146 184 M80 158 V184' },
    {
      d: 'M34 144 V184 M50 160 V184 M66 160 V184 M94 160 V184 M110 160 V184 M126 144 V184',
      role: 'soft',
    },
    {
      d: dots([
        [85, 166],
        [85, 178],
      ]),
    },
    shadow(80, 191, 58),
  ],
  // Her wand at work, its sparks in tint, for the Charms Club, and the broom
  // of the trial under her arm: chapter 107. Her looks are ours.
  'vicky-frobisher': [
    {
      d: 'M62 52 Q66 30 88 30 Q106 32 108 50 Q94 50 84 42 Q80 58 72 64 L74 76',
    },
    { d: 'M108 50 L110 62 L120 77 L110 81 L109 95 L98 104 L82 98 L74 84' },
    { d: 'M74 76 Q64 72 66 84 Q70 92 77 88 M98 62 L106 60' },
    {
      d: 'M64 46 Q54 42 52 32 L62 26 L70 36 M54 34 Q30 20 18 48 Q24 46 28 50 Q16 66 22 92 Q28 82 34 84 Q48 74 62 50',
    },
    { d: 'M48 42 Q34 46 30 66', role: 'soft' },
    { d: 'M78 94 L74 116 M96 104 L96 116 L86 128 L74 116' },
    { d: 'M74 114 Q46 118 40 146 M52 168 L48 186 M96 114 L112 122 L120 138' },
    {
      d: 'M112 122 L124 116 L122 104 L134 102 L138 120 Q134 138 120 138 L116 186',
    },
    {
      d: 'M122 104 Q118 92 126 90 L134 92 Q138 98 134 102 M126 90 L140 52 M130 91 L143 53',
    },
    {
      d: 'M141 42 V20 M148 44 L155 28 M133 44 L124 28 M150 54 L158 50 M128 54 L117 50',
      role: 'accent',
    },
    {
      d: 'M52 148 L146 166 V172 L50 154 M52 148 Q26 130 6 132 L12 140 L2 146 L10 150 L4 160 Q28 164 50 154 Z',
    },
    { d: 'M18 142 L42 148 M16 152 L40 152', role: 'soft' },
    { d: 'M64 184 l7 -14 M76 184 l7 -12 M98 184 l6 -12', role: 'ambient' },
    shadow(82, 192, 50),
  ],
  // Always complaining: his cheek on his fist and his brows drawn up, the
  // Keeper's glove in tint: chapter 107. His looks are ours.
  'geoffrey-hooper': [
    {
      d: 'M54 66 Q36 50 50 34 Q58 16 82 20 Q112 20 114 48 Q116 60 108 70 Q108 56 98 50 Q84 56 70 48 Q60 54 62 70 L54 66 Z',
    },
    { d: 'M54 66 L54 92 L64 114 L80 122 L96 116 M108 70 L109 84' },
    { d: 'M54 76 Q42 72 44 86 Q48 96 55 94' },
    { d: 'M62 78 L75 70 M87 70 L101 77 M80 76 L74 95 L83 97' },
    {
      d: 'M64 88 L68 92 M62 98 L68 110 M88 96 L86 110 M68 60 Q80 64 92 60',
      role: 'soft',
    },
    {
      d: 'M96 116 L92 100 Q92 88 102 86 L118 84 Q128 86 126 100 L122 118 L128 138 H96 L100 120 Z M102 86 L104 98 M110 85 L112 97 M118 84 L120 96 M97 128 H126',
      role: 'accent',
    },
    { d: 'M98 138 L104 172 M127 138 L140 172' },
    {
      d: 'M68 118 V130 L80 142 L92 132 M68 128 L56 132 L66 152 L80 142 L92 150',
    },
    { d: 'M56 132 Q28 138 22 172 M80 142 V172 M92 134 L98 138' },
    { d: 'M8 172 H152 V181 H8 Z' },
    { d: 'M60 34 Q72 26 84 28 M44 152 L40 172', role: 'soft' },
    { d: 'M30 168 l8 -14 M60 170 l7 -13 M112 168 l8 -16', role: 'ambient' },
    shadow(80, 189, 62),
  ],
  // The red steam engine at the platform, its boiler in tint: chapter 6. The
  // shape of the engine is ours.
  'hogwarts-express': [
    { d: `${circle(54, 104, 31)} ${circle(54, 104, 23)}` },
    { d: 'M54 99 a5 5 0 1 0 0.1 0 M50 107 L44 117 M77 96 H83 M77 112 H83' },
    {
      d: 'M54 73 L124 67 V122 L84 128 M62 74 V82 M90 70 Q97 96 91 127',
      role: 'accent',
    },
    { d: 'M44 72 L40 48 H66 L63 72 M37 40 H69 V48 H37 Z' },
    { d: 'M84 70 V62 Q92 52 101 60 V69' },
    {
      d: 'M124 122 V46 L152 42 V126 L124 130 M118 48 L122 40 L156 36 M132 58 L146 56 V80 L132 82 Z',
    },
    { d: 'M16 138 H92 V150 H16 Z M24 132 H84 L80 138' },
    { d: `${circle(28, 144, 6)} ${circle(80, 144, 6)}` },
    {
      d: `${ellipse(108, 158, 11, 18)} ${ellipse(138, 155, 11, 18)} M108 158 L138 155 M92 138 L156 132`,
    },
    {
      d: 'M24 150 L16 172 H92 L84 150 M36 150 L32 172 M54 150 V172 M72 150 L76 172',
    },
    {
      d: 'M44 34 Q32 32 36 22 Q40 10 54 14 Q62 2 78 8 Q94 2 100 14 Q118 10 122 22 Q120 32 108 30 Q96 38 84 30 Q72 38 64 32',
    },
    { d: 'M54 24 Q60 18 68 22 M88 20 Q94 16 100 22', role: 'soft' },
    { d: 'M4 180 H156 M4 188 H156', role: 'ambient' },
    { d: 'M62 120 l10 -14 M100 116 l8 -14 M110 114 l8 -14', role: 'ambient' },
  ],
  // One of the oldest of the Wizengamot until she left it, in its robes, their
  // front in tint: chapter 109. Her hair is ours.
  'griselda-marchbanks': [
    {
      d: 'M58 78 Q44 76 46 62 Q46 46 64 46 Q66 38 80 38 Q94 38 96 46 Q114 46 114 62 Q116 76 102 78',
    },
    {
      d: 'M66 44 Q56 30 70 24 Q74 14 88 18 Q102 22 98 34 Q98 42 94 44 M72 30 Q80 22 88 30',
    },
    { d: 'M58 74 Q52 92 60 106 Q66 124 80 128 Q94 124 100 106 Q108 92 102 74' },
    { d: 'M58 62 Q80 52 102 62 M62 70 Q80 62 98 70', role: 'soft' },
    { d: 'M62 80 L74 84 M98 80 L86 84 M81 82 Q74 98 76 102 Q82 106 87 101' },
    {
      d: 'M60 90 Q66 88 70 92 M62 98 Q69 97 70 108 M67 110 Q70 112 70 118 M100 90 Q94 88 90 92 M98 98 Q91 97 90 108 M93 110 Q90 112 90 118',
      role: 'soft',
    },
    { d: 'M54 92 Q24 94 18 132 L12 184 M106 92 Q136 94 142 132 L148 184' },
    {
      d: 'M54 92 Q48 112 60 130 L72 184 H88 L100 130 Q112 112 106 92 L118 102 Q122 124 112 142 L104 184 M54 92 L42 102 Q38 124 48 142 L56 184',
      role: 'accent',
    },
    { d: 'M66 132 L80 146 L94 132 M80 146 V184' },
    { d: 'M30 130 L28 184 M130 130 L132 184', role: 'soft' },
    {
      d: 'M36 176 l7 -16 M38 156 l5 -12 M118 176 l7 -16 M120 154 l5 -12',
      role: 'ambient',
    },
    shadow(80, 191, 64),
  ],
  // The pub of Hagrid's story, where he played cards over a drink with a
  // stranger: chapter 16. The hog, in tint, is the one of its name, and the
  // board is ours.
  'hogs-head': [
    { d: 'M12 12 H148 V21 H12 Z M46 21 V32 M114 21 V32' },
    {
      d: 'M30 32 H130 Q134 78 122 106 Q106 126 80 132 Q54 126 38 106 Q26 78 30 32 Z',
    },
    ...HOG,
    { d: 'M8 164 H152 V173 H8 Z' },
    {
      d: 'M18 164 V138 H40 V164 M40 144 Q50 142 50 150 Q50 158 40 157 M18 146 H40',
    },
    {
      d: 'M104 164 L100 142 L114 139 L119 163 M115 144 L128 143 L131 164 M128 148 L140 150 L137 164',
    },
    { d: 'M18 138 Q16 130 24 131 Q30 126 35 131 Q43 130 40 138', role: 'soft' },
    {
      d: 'M38 52 l4 -10 M112 100 l8 -12 M20 184 H64 M84 184 H138',
      role: 'ambient',
    },
  ],
  // The dark-haired Ravenclaw at the meeting, a scarf in tint against the
  // October wind: chapter 110. The scarf and the cut of his hair are ours.
  'michael-corner': [
    {
      d: 'M70 24 Q44 24 42 54 Q40 78 46 100 L56 92 L55 70 Q66 60 70 40 Q80 62 104 68 L105 90 L114 98 Q120 74 116 50 Q110 22 82 22 Q76 20 70 24 Z',
    },
    { d: 'M55 88 L60 106 L74 120 H86 L100 106 L105 88' },
    { d: 'M62 76 L75 78 M99 76 L86 78 M80 80 L76 98 L84 100' },
    { d: 'M64 104 L70 109 M96 102 L91 107', role: 'soft' },
    {
      d: 'M49 84 V68 M50 64 L56 40 M56 58 L63 36 M82 30 L96 54 M90 28 L106 56 M100 32 L111 54 M110 64 V82',
      role: 'ambient',
    },
    {
      d: 'M58 116 Q46 120 48 132 Q78 150 112 132 Q114 120 102 116 Q80 130 58 116 Z M92 139 L98 178 L118 174 L108 134 M96 166 L117 162',
      role: 'accent',
    },
    { d: 'M60 120 Q66 130 64 138 M100 120 Q96 130 98 137', role: 'soft' },
    { d: 'M48 128 L26 138 L14 184 M112 128 L136 138 L146 184' },
    { d: 'M74 142 V184 M34 150 L32 184 M128 150 L130 184' },
    { d: 'M100 178 l1 7 M107 177 l1 7 M114 175 l1 7' },
    { d: 'M46 180 l8 -16 M56 180 l8 -16', role: 'ambient' },
    shadow(80, 191, 58),
  ],
  // Tall, skinny and blond, his upturned nose, in tint, in the air: chapter
  // 110. The folded arms are ours.
  'zacharias-smith': [
    {
      d: 'M56 36 L48 24 L62 26 Q72 8 94 12 Q118 16 116 44 Q116 62 108 76 L101 60 L94 62 Q96 44 84 36 Q70 42 56 36 Z',
    },
    {
      d: 'M54 50 Q53 58 49 60 L41 56 Q36 57 38 63 L45 69 L50 72',
      role: 'accent',
    },
    {
      d: 'M56 36 L54 50 M50 72 L47 78 L51 82 L49 88 L54 92 Q52 102 62 108 Q76 106 90 90 L94 80',
    },
    { d: 'M94 62 Q106 58 105 72 Q101 84 93 80 M98 68 Q101 72 97 75' },
    { d: 'M58 48 L72 44 M64 78 L70 90', role: 'soft' },
    { d: 'M76 102 L78 128 M108 76 L106 126' },
    { d: 'M78 120 L66 128 L80 144 L92 132 L104 144 L114 126 L106 118' },
    { d: 'M66 128 Q46 132 42 152 L40 162 M114 126 Q132 130 136 150 L140 164' },
    {
      d: 'M40 162 Q38 176 54 176 L108 166 L114 156 L100 154 L54 160 M140 164 Q142 178 126 178 L92 171 M62 159 L54 152 L64 148 L80 157',
    },
    { d: 'M52 178 V190 M128 179 V190' },
    {
      d: 'M78 18 Q98 18 106 34 M46 168 L52 164 M132 170 L126 166',
      role: 'soft',
    },
    { d: 'M74 186 l6 -10 M84 187 l6 -10 M118 152 l6 -12', role: 'ambient' },
    shadow(88, 195, 50),
  ],
  // Cho's friend with the curly hair, her sleeve on fire, in tint: chapter 112.
  'marietta-edgecombe': [
    ...MARIETTA_HAIR,
    { d: 'M54 90 L60 104 L72 116 H86 L98 104 L104 90' },
    { d: 'M62 68 L74 64 M96 68 L84 64 M80 70 L76 88 L83 90' },
    { d: 'M72 116 V128 L80 138 L88 128 V116 M62 126 L72 124 M88 124 L98 124' },
    { d: 'M52 130 Q24 136 16 184 M98 126 Q112 132 116 150 L124 160' },
    {
      d: 'M124 160 L122 124 H142 L146 168 Q140 180 124 180 L108 172 M126 124 L124 110 Q126 102 132 106 L142 108 L140 124 M132 106 L133 114',
    },
    {
      d: 'M148 170 Q158 156 152 142 Q150 148 147 150 Q150 134 144 126 M120 156 Q108 144 116 130 Q118 138 121 138 Q116 124 122 114 M128 160 Q124 148 131 140 Q132 146 135 148 Q138 142 137 134 Q144 146 139 160',
      role: 'accent',
    },
    { d: 'M80 138 V184 M36 150 L32 184' },
    { d: 'M48 180 l8 -16 M58 180 l8 -16 M92 180 l7 -14', role: 'ambient' },
    shadow(80, 191, 58),
  ],
  // The polished door, in tint, that appears in the bare wall once someone in
  // need has walked past it three times: chapter 112. Its shape is ours.
  'room-of-requirement': [
    { d: 'M16 10 H144 V160 M16 10 V160' },
    {
      d: 'M46 160 V66 Q46 32 80 30 Q114 32 114 66 V160 Z M54 160 V68 Q54 40 80 38 Q106 40 106 68 V160 M80 38 V160',
      role: 'accent',
    },
    {
      d: 'M60 78 Q60 56 74 50 V88 H60 Z M100 78 Q100 56 86 50 V88 H100 Z M60 100 H74 V148 H60 Z M86 100 H100 V148 H86 Z',
      role: 'soft',
    },
    { d: 'M84 94 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M76 90 V98' },
    {
      d: 'M16 34 H50 M110 34 H144 M34 10 V34 M70 10 V26 M104 10 V30 M126 34 V58 M118 58 H144 M16 58 H42 M30 34 V58',
    },
    {
      d: 'M16 84 H40 M120 84 H144 M16 110 H40 M120 110 H144 M16 136 H40 M120 136 H144',
    },
    { d: 'M26 58 V84 M134 84 V110 M30 110 V136 M130 110 V136 M24 136 V160' },
    { d: 'M4 160 H46 M114 160 H156' },
    {
      d: 'M20 76 l6 -10 M134 54 l6 -10 M20 128 l6 -10 M134 154 l6 -10',
      role: 'ambient',
    },
    {
      d: 'M20 168 H132 Q142 170 132 174 H30 Q18 176 28 180 H132 Q142 182 132 186 H24',
      role: 'ambient',
      dashed: true,
    },
  ],
  // The tapestry of his ballet lesson, himself in tint beside a troll with a
  // club: chapter 112. The poses are ours.
  'barnabas-the-barmy': [
    {
      d: 'M10 18 H150 M10 14 V22 M150 14 V22 M24 18 V26 M58 18 V26 M102 18 V26 M136 18 V26',
    },
    { d: 'M18 26 H142 V172 H18 Z' },
    { d: 'M25 33 H135 V165 H25 Z', role: 'soft' },
    {
      d: 'M44 60 L44 38 L60 58 M37 62 Q50 52 66 60 M44 62 Q43 74 52 75 Q60 74 60 62 M48 75 L44 84 L32 68 L28 76 L42 98 L32 124 H70 L62 98 L74 76 L70 69 L60 84 L56 75 M42 98 H62 M46 124 L48 150 L44 160 M54 124 L53 150 L49 160',
      role: 'accent',
    },
    {
      d: 'M96 72 Q94 58 106 56 Q118 58 116 72 Q112 80 104 79 Z M104 66 L101 73 L106 74',
    },
    {
      d: 'M96 74 Q82 80 82 100 Q82 114 88 120 M116 72 Q130 78 130 96 L124 120',
    },
    {
      d: 'M82 122 Q88 114 106 116 Q126 114 131 122 L133 130 L126 128 L120 134 L112 129 L105 135 L97 129 L90 134 L84 128 L78 131 Z',
    },
    {
      d: 'M92 133 L90 152 H84 V158 H102 L104 134 M110 132 L112 158 H130 V152 H122 L121 134',
    },
    {
      d: 'M130 90 L126 62 M120 62 L132 62 M120 62 L116 42 Q118 36 126 38 Q134 38 133 46 L130 62',
    },
    {
      d: 'M22 172 V184 M34 172 V184 M46 172 V184 M58 172 V184 M70 172 V184 M82 172 V184 M94 172 V184 M106 172 V184 M118 172 V184 M130 172 V184 M140 172 V184',
    },
    {
      d: 'M92 106 l6 -10 M100 108 l6 -10 M30 158 H46 M58 158 H80',
      role: 'ambient',
    },
  ],
  // A thin boy waiting to be Sorted, holding his own hat with a band in tint:
  // chapter 7. His looks and the band are ours.
  'theodore-nott': [
    {
      d: 'M62 66 L60 42 Q62 22 80 22 Q100 22 100 44 L98 66 L94 46 L88 54 L84 44 L78 54 L72 44 L66 54 Z',
    },
    { d: 'M62 64 L64 92 L73 110 H87 L96 92 L98 64' },
    {
      d: 'M62 68 Q54 64 55 76 Q57 84 63 83 M98 68 Q106 64 105 76 Q103 84 97 83',
    },
    { d: 'M67 66 L76 66 M93 66 L84 66 M80 68 L77 90 L83 91' },
    { d: 'M69 88 L71 100 M91 88 L89 100 M74 28 Q86 26 93 34', role: 'soft' },
    {
      d: 'M73 110 V130 M87 110 V130 M73 126 L64 132 L72 144 L80 134 L88 144 L96 132 L87 126',
    },
    { d: 'M64 132 Q50 136 46 152 L40 176 M96 132 Q110 136 114 152 L120 176' },
    {
      d: 'M44 176 Q80 190 116 176 Q114 168 102 168 L92 148 L76 138 L74 148 L58 168 Q46 168 44 176 Z',
    },
    { d: 'M63 160 Q80 167 97 158 L102 168 Q80 176 58 168 Z', role: 'accent' },
    {
      d: 'M40 176 L50 184 L60 181 L56 172 M120 176 L110 184 L100 181 L104 172',
    },
    { d: 'M52 156 l6 -14 M104 158 l5 -12', role: 'ambient' },
    shadow(80, 193, 42),
  ],
  // The new Beater, hugging the bat he has just been given, in tint: chapter
  // 115. His looks are ours.
  'andrew-kirke': [
    {
      d: 'M40 74 Q32 38 58 28 Q80 18 100 30 Q108 36 110 46 M40 74 L48 62 Q66 64 94 54',
    },
    { d: 'M44 68 L46 92 Q52 114 76 116 Q92 114 98 104' },
    { d: 'M44 76 Q34 74 36 86 Q40 94 47 92' },
    {
      d: 'M56 74 Q62 68 69 73 M82 72 Q88 66 94 70 M74 76 Q68 88 71 92 Q76 94 80 90',
    },
    { d: 'M52 40 Q62 32 76 32 M52 96 L58 100', role: 'soft' },
    {
      d: 'M98 104 L96 46 Q96 24 110 22 Q126 24 126 46 L118 126 M102 126 L100 112 M106 146 L106 182 H117 L117 146',
      role: 'accent',
    },
    { d: 'M62 114 V122 L50 128 L62 142 L76 132 L90 140 M84 115 V122' },
    { d: 'M50 128 Q22 134 16 184 M126 134 Q140 142 146 184' },
    {
      d: 'M98 126 H120 Q126 130 124 136 Q126 142 120 145 H98 Q92 142 94 136 Q92 130 98 126 Z M98 136 H122 M98 146 Q92 152 96 160 H118 Q124 154 120 146',
    },
    { d: 'M94 134 L64 160 L46 166 M96 156 L76 178 L50 184 M124 138 L134 150' },
    { d: 'M106 44 L106 92 M112 40 L112 70', role: 'soft' },
    { d: 'M30 176 l8 -16 M58 150 l6 -10 M130 180 l6 -14', role: 'ambient' },
    shadow(80, 191, 58),
  ],
  // The other new Beater at the trial, his bat above the Bludger, in tint, that
  // he lets by: chapter 115. His looks are ours.
  'jack-sloper': [
    {
      d: 'M30 50 L22 38 L34 38 L30 22 L44 28 L52 14 L60 26 L74 20 L72 34 L82 40 L70 46 Q56 46 50 54 L44 66 Z',
    },
    { d: 'M72 46 L74 58 L86 68 L76 73 L75 86 L64 92 L50 86' },
    { d: 'M44 60 Q34 58 38 70 Q42 76 48 72 L50 86 M62 56 L72 54' },
    { d: 'M42 74 L38 100 M62 92 L62 104' },
    { d: 'M38 98 Q18 104 14 132 L10 186 M62 102 L54 114 L38 98' },
    { d: 'M62 102 Q82 100 96 90 L106 98 Q92 120 68 126 L72 186' },
    { d: 'M54 114 Q74 116 98 102', role: 'soft' },
    { d: 'M96 90 L102 80 L112 82 L114 92 L106 98 M104 86 L112 88' },
    {
      d: 'M106 80 L128 30 Q136 18 146 24 Q156 30 150 42 L114 84 M134 32 L124 54',
    },
    { d: `${circle(122, 138, 17)} M112 132 Q116 126 124 126`, role: 'accent' },
    {
      d: 'M100 128 L82 124 M100 140 H84 M102 152 L86 156 M146 92 Q156 78 156 62 M136 96 Q144 90 148 78',
      role: 'soft',
    },
    {
      d: 'M24 180 l8 -16 M34 180 l8 -16 M118 150 l10 -16 M126 150 l7 -11',
      role: 'ambient',
    },
    shadow(66, 192, 52),
  ],
  // Very stout, with a shiny black bun and a cup of coffee, the frill of her
  // collar in tint: chapter 119. The frill is ours, after her shop.
  'madam-puddifoot': [
    { d: 'M58 34 Q54 10 80 8 Q106 10 102 34 Q80 42 58 34 Z' },
    {
      d: 'M50 66 Q46 38 62 36 M110 66 Q114 38 98 36 M50 66 Q58 50 80 44 Q102 50 110 66',
    },
    {
      d: 'M66 30 l6 -14 M76 32 l6 -16 M94 28 l3 -8 M55 56 l5 -12 M100 50 l4 -6',
      role: 'ambient',
    },
    { d: 'M50 64 Q40 90 56 104 Q80 118 104 104 Q120 90 110 64' },
    {
      d: 'M60 70 Q66 65 73 69 M100 70 Q94 65 87 69 M80 74 Q72 86 77 89 Q83 91 87 86',
    },
    {
      d: 'M58 88 Q62 94 68 92 M102 88 Q98 94 92 92 M62 102 Q80 113 98 102',
      role: 'soft',
    },
    {
      d: 'M50 102 Q40 106 42 114 Q46 122 54 118 Q58 128 67 122 Q72 132 80 125 Q88 132 93 122 Q102 128 106 118 Q114 122 118 114 Q120 106 110 102',
      role: 'accent',
    },
    { d: 'M42 110 Q10 116 6 160 Q6 178 12 188 M118 110 Q142 114 150 136' },
    {
      d: 'M80 126 V188 M28 148 Q26 168 34 178 L70 174 M60 166 L72 166 L84 172 L72 180 L64 178',
    },
    {
      d: 'M104 168 L106 154 H138 L140 168 M150 136 Q158 156 146 164 M98 168 H148 L142 175 H104 Z',
    },
    {
      d: 'M108 154 L110 138 H132 L130 154 M131 142 Q140 142 139 148 Q136 152 131 150',
    },
    { d: 'M116 132 q-4 -5 0 -9 q4 -5 0 -9 M126 132 q-4 -5 0 -9', role: 'soft' },
    shadow(80, 193, 66),
  ],
  // A small round table with its lacy cloth and two cups, and the bow on the
  // curtains, in tint: chapter 119. The chairs are ours.
  'madam-puddifoots-tea-shop': [
    { d: 'M30 12 H130 M36 12 V96 M124 12 V96 M80 42 V96 M46 62 H114' },
    {
      d: 'M80 24 Q62 8 50 18 Q46 30 54 38 Q68 38 80 28 Q92 38 106 38 Q114 30 110 18 Q98 8 80 24 Z M74 30 L66 50 L74 48 L78 56 L80 30 L82 56 L86 48 L94 50 L86 30',
      role: 'accent',
    },
    {
      d: 'M36 20 Q50 46 46 62 Q44 80 52 96 L46 92 L42 98 L36 94 M124 20 Q110 46 114 62 Q116 80 108 96 L114 92 L118 98 L124 94',
    },
    { d: ellipse(80, 122, 44, 9) },
    {
      d: 'M36 122 V140 Q41 150 47 142 Q53 153 60 145 Q66 155 73 147 Q80 157 87 147 Q94 155 100 145 Q107 153 113 142 Q119 150 124 140 V122',
    },
    {
      d: 'M48 130 V138 M62 133 V141 M80 134 V143 M98 133 V141 M112 130 V138',
      role: 'soft',
    },
    { d: 'M76 153 V176 M84 153 V176 M76 172 L58 184 M84 172 L102 184' },
    {
      d: 'M50 104 H70 Q70 118 60 118 Q50 118 50 104 Z M50 107 Q43 107 45 112 Q48 115 52 113 M90 104 H110 Q110 118 100 118 Q90 118 90 104 Z M110 107 Q117 107 115 112 Q112 115 108 113',
    },
    {
      d: 'M60 99 q-4 -5 0 -9 q4 -5 0 -9 M100 99 q-4 -5 0 -9 q4 -5 0 -9',
      role: 'soft',
    },
    {
      d: 'M8 184 L14 92 Q22 80 28 92 L30 150 H12 M30 150 L34 184 M152 184 L146 92 Q138 80 132 92 L130 150 H148 M130 150 L126 184',
    },
    { d: 'M62 84 l8 -14 M90 80 l8 -12', role: 'ambient' },
    shadow(80, 191, 62),
  ],
  // The Seeker sneezes into his handkerchief as the Snitch, in tint, gets away:
  // chapter 120. His looks are ours.
  'summerby': [
    {
      d: 'M64 72 L56 78 Q32 74 32 48 Q34 18 64 16 Q86 14 94 32 L108 30 L100 42 L90 50 L82 40 L76 54 L68 44 L64 60 Z',
    },
    { d: 'M90 50 L94 62 L100 68' },
    { d: 'M64 72 Q54 68 53 79 Q55 90 65 87' },
    { d: 'M78 60 L90 63 M80 70 L90 68 M42 42 Q48 28 62 26', role: 'soft' },
    {
      d: 'M100 68 L112 66 L120 76 L116 84 L124 94 L112 100 L108 112 L96 106 L84 110 L82 98 L74 92 L84 84 L88 74 Z M100 78 L96 92 M110 78 L104 96',
    },
    { d: 'M96 106 L92 116 L104 124 L116 118 L112 100 M98 118 L102 112' },
    { d: 'M44 74 L54 90 L48 116 M84 110 L82 124 L66 136 L48 116' },
    {
      d: 'M48 114 Q24 120 16 146 L10 186 M104 124 L96 160 L72 150 M116 118 L124 132 Q118 166 100 176 L74 168 M74 168 L76 186',
    },
    { d: 'M128 72 L138 68 M130 84 L142 86 M126 62 L132 54', role: 'soft' },
    {
      d: `${circle(128, 30, 8)} M121 26 Q108 24 98 8 Q116 6 124 23 M135 26 Q146 24 154 8 Q138 8 132 23`,
      role: 'accent',
    },
    { d: 'M30 180 l8 -16 M40 180 l8 -16 M50 180 l8 -16', role: 'ambient' },
    shadow(62, 192, 54),
  ],
  // The classroom turned into a clearing, its trees growing out of the floor,
  // the leaves in tint: chapter 121.
  'classroom-eleven': [
    {
      d: 'M8 12 H152 M20 12 V152 M140 12 V152 M20 152 L6 184 M140 152 L154 184',
    },
    {
      d: 'M62 148 V74 M62 84 H98 M98 74 V148 M80 74 V148 M62 112 H98 M58 148 H102',
    },
    {
      d: 'M14 62 Q4 54 12 44 Q6 30 20 28 Q24 14 40 20 Q52 8 64 20 Q78 10 88 22 Q102 10 114 22 Q130 14 136 28 Q152 30 148 46 Q156 58 144 64 Q138 74 126 68 Q114 78 104 68 Q92 78 82 66 Q70 78 58 68 Q46 78 36 68 Q22 74 14 62 Z',
      role: 'accent',
    },
    {
      d: 'M30 72 Q36 110 28 148 L14 164 L30 160 L36 172 L42 160 L58 164 L46 146 Q44 110 50 74',
    },
    {
      d: 'M112 74 Q116 104 110 142 L98 156 L112 154 L120 166 L126 154 L142 158 L130 142 Q126 104 130 70',
    },
    {
      d: 'M38 100 Q41 112 38 124 M120 96 Q122 108 119 120 M30 44 Q36 36 42 44 M60 40 Q66 32 72 40 M90 46 Q96 38 102 46 M118 40 Q124 32 130 40 M46 58 Q52 50 58 58 M76 58 Q82 50 88 58',
      role: 'soft',
    },
    {
      d: 'M60 182 Q58 166 72 162 Q86 158 94 168 Q102 174 98 182 Z M76 168 L82 174',
    },
    {
      d: 'M20 182 l3 -7 l3 7 M40 186 l3 -7 l3 7 M112 184 l3 -7 l3 7 M132 180 l3 -7 l3 7',
      role: 'soft',
    },
    {
      d: 'M66 104 l8 -14 M84 106 l8 -14 M66 138 l8 -14 M84 140 l8 -14',
      role: 'ambient',
    },
    shadow(80, 190, 66),
  ],
  // The Chaser straight at the goal, the Quaffle under his arm and his robes,
  // in tint, flying out behind: chapter 124. His looks are ours.
  'bradley': [
    {
      d: 'M62 42 Q58 22 72 18 L70 10 L82 15 L94 10 L94 20 Q104 26 98 42 L92 32 L84 36 L76 30 L68 36 Z',
    },
    { d: 'M62 42 L64 60 L74 72 H86 L96 60 L98 42' },
    { d: 'M67 48 L77 51 M93 48 L83 51 M80 50 L77 60 H83' },
    {
      d: 'M70 72 L42 82 Q20 70 6 46 Q8 88 26 120 L44 112 M90 72 L118 82 Q140 70 154 46 Q152 88 134 120 L122 116',
      role: 'accent',
    },
    { d: 'M70 72 L80 84 L90 72 M80 84 V112' },
    { d: 'M42 82 L44 110 L68 138 M58 96 L60 106 L76 126' },
    { d: 'M118 82 L128 108 L122 124 L108 130 M106 88 L108 94' },
    {
      d: `${circle(106, 111, 16)} M92 104 Q106 112 120 105 M93 121 Q106 113 119 120`,
    },
    {
      d: 'M68 128 H90 Q96 134 90 142 H68 Q62 136 68 128 Z M75 128 V135 M82 128 V135',
    },
    { d: `${circle(80, 162, 9)} M73 156 L75 142 M87 156 L85 142` },
    {
      d: 'M52 120 Q30 124 30 140 Q32 152 46 152 L66 143 M110 130 Q130 128 130 142 Q128 152 114 152 L94 142',
    },
    { d: 'M34 149 L40 178 H56 L50 150 M126 150 L120 178 H104 L110 151' },
    { d: 'M20 76 Q24 94 32 108 M140 76 Q136 94 128 108', role: 'soft' },
    {
      d: 'M52 100 l6 -12 M30 30 v12 M130 30 v12 M46 20 v10 M114 20 v10',
      role: 'ambient',
    },
    shadow(80, 192, 42),
  ],
  // The Chaser from behind, about to throw the Quaffle, in tint, at the hoop:
  // chapter 125. Hair and pose are ours.
  'chambers': [
    { d: `${circle(38, 38, 25)} ${circle(38, 38, 20)}` },
    { d: 'M34 63 V104 M42 63 V98' },
    {
      d: 'M70 92 Q60 70 74 58 Q90 48 104 60 Q116 72 106 92 Q100 88 96 94 Q88 88 82 94 Q76 88 70 92 Z',
    },
    {
      d: 'M88 54 Q84 70 86 84 M78 62 Q74 74 76 84 M98 60 Q102 72 100 84',
      role: 'soft',
    },
    { d: 'M80 94 V102 M96 94 V102 M70 104 Q88 112 106 104' },
    { d: 'M70 104 Q50 108 44 126 L34 150 L48 158 L60 136 M58 132 L54 178' },
    { d: 'M106 104 Q124 100 130 82 L134 56 L120 50 L112 78 M122 118 L128 178' },
    { d: 'M120 50 L116 40 L124 42 M134 56 L142 46 L134 44 M124 42 L134 44' },
    {
      d: `${circle(128, 26, 18)} M113 17 Q128 25 143 16 M113 36 Q128 27 143 35`,
      role: 'accent',
    },
    { d: 'M88 112 V178 M70 130 L66 178 M106 128 L112 178', role: 'soft' },
    { d: 'M54 178 Q62 170 72 178 T92 178 T112 178 T128 178' },
    { d: 'M34 150 L20 152 L20 160 L34 164 L48 158 M4 158 H20 M4 164 L30 163' },
    {
      d: 'M74 168 l7 -16 M96 168 l7 -16 M114 150 l5 -14 M52 20 l4 6',
      role: 'ambient',
    },
    shadow(92, 191, 46),
  ],
  // The seller of the Brain Elixir with a bottle of it, in tint: chapter 125.
  // His looks and the bottle's shape are ours.
  'eddie-carmichael': [
    {
      d: 'M36 66 Q28 44 42 30 Q48 14 72 14 Q96 12 98 30 Q96 42 92 50 L90 66 L86 48 Q66 50 50 40 Q44 50 42 66 Z',
    },
    { d: 'M42 62 L44 90 L56 108 L66 112 L76 108 L88 90 L90 62' },
    { d: 'M42 68 Q32 64 34 76 Q38 86 44 84' },
    { d: 'M49 66 L60 66 M84 56 Q76 54 72 60 M67 66 L63 84 L70 86' },
    {
      d: 'M52 92 L56 98 M80 92 L77 98 M48 34 Q66 42 92 38 M54 26 Q70 32 92 30',
      role: 'soft',
    },
    {
      d: 'M56 108 V120 L66 132 L76 120 V108 M56 118 L44 122 L52 140 L66 132 L80 140 L88 122 L76 118',
    },
    { d: 'M44 122 Q18 128 12 150 L8 184 M88 122 Q102 126 106 140 L110 146' },
    {
      d: 'M118 56 V38 H132 V56 Q148 64 148 82 V120 H102 V82 Q102 64 118 56 Z M115 38 V31 H135 V38 Z M102 84 H148 M102 110 H148',
      role: 'accent',
    },
    { d: star(125, 97, 9, 4) },
    {
      d: 'M108 124 Q102 132 108 146 L116 160 H136 L144 146 Q150 136 146 124 M118 124 V134 M128 124 V134 M138 124 V132',
    },
    {
      d: 'M116 160 L112 168 L138 170 L136 160 M112 168 Q96 176 84 184 M138 170 Q130 182 118 186',
    },
    { d: 'M66 132 V184', role: 'soft' },
    {
      d: 'M110 74 l6 -8 M26 180 l8 -16 M36 180 l8 -16 M78 172 l8 -16',
      role: 'ambient',
    },
    shadow(72, 191, 58),
  ],
  // His robe held open on the little bags he sells, in tint: chapter 125. His
  // looks are ours.
  'harold-dingle': [
    {
      d: 'M54 60 L46 52 L54 46 L48 34 L62 34 L64 20 L76 28 L86 16 L92 28 L106 26 L104 38 L114 46 L106 60 L98 48 L86 52 L74 44 L64 54 Z',
    },
    { d: 'M54 60 L53 78 Q58 100 80 102 Q102 100 107 78 L106 60' },
    {
      d: 'M54 66 Q44 62 46 74 Q49 82 54 80 M106 66 Q116 62 114 74 Q111 82 106 80',
    },
    { d: 'M62 64 L74 67 M98 64 L86 67 M80 68 Q73 80 77 83 Q82 85 86 80' },
    { d: 'M62 86 L68 91 M98 86 L92 91', role: 'soft' },
    { d: 'M70 101 V110 L80 120 L90 110 V101 M70 108 L60 112 M90 108 L100 112' },
    {
      d: 'M60 112 Q34 114 24 134 L8 122 L6 184 H46 L60 112 M100 112 Q126 114 136 134 L152 122 L154 184 H114 L100 112',
    },
    {
      d: 'M24 134 L14 140 L10 150 L20 154 L28 146 M136 134 L146 140 L150 150 L140 154 L132 146',
    },
    {
      d: 'M32 140 H42 M34 140 Q22 156 34 158 H42 Q52 154 40 140 M26 164 H36 M28 164 Q16 180 28 181 H36 Q46 178 34 164 M118 140 H128 M120 140 Q108 154 118 158 H126 Q138 156 126 140 M124 164 H134 M126 164 Q114 178 124 181 H132 Q144 180 132 164',
      role: 'accent',
    },
    { d: 'M80 120 V184 M62 184 V150 M98 184 V150' },
    {
      d: dots([
        [85, 134],
        [85, 150],
        [85, 166],
      ]),
      role: 'soft',
    },
    { d: 'M66 142 l7 -14 M90 142 l6 -12 M68 178 l7 -14', role: 'ambient' },
    shadow(80, 192, 62),
  ],
  // Ready for the practical exam, her wand in tint: chapter 125. Her looks are
  // ours.
  'daphne-greengrass': [
    {
      d: 'M92 20 Q56 12 50 48 Q48 66 54 84 M92 20 Q120 24 118 58 Q116 74 126 90 Q138 108 128 128 Q120 142 126 160 Q110 156 106 140 Q102 122 108 108',
    },
    { d: 'M92 20 Q74 30 66 48 L54 62 M92 20 Q106 36 104 64 Q104 88 108 108' },
    { d: 'M54 62 L57 88 L70 106 L78 110 L88 106 L102 88' },
    { d: 'M62 66 L73 64 M96 64 L84 62 M78 66 L72 86 L79 88' },
    {
      d: 'M112 50 Q108 78 118 96 Q126 114 118 130 M84 24 Q64 30 58 52 M114 112 Q112 128 116 142',
      role: 'soft',
    },
    { d: 'M70 106 V120 L80 134 L90 120 V105' },
    {
      d: 'M70 118 L58 122 L64 142 L80 134 L96 142 L104 124 M58 122 Q40 126 32 142',
    },
    {
      d: 'M126 146 Q136 156 140 184 M80 134 V184 M32 142 L22 158 L38 172 L52 156',
    },
    { d: 'M22 158 Q16 176 30 184 H56 L64 172' },
    {
      d: 'M34 142 L24 138 L22 126 L34 120 L46 124 L48 138 L40 146 M34 120 L36 130 L46 132 M24 130 L33 131',
    },
    {
      d: 'M33 119 L24 48 L28 47 L39 120 M37 146 L40 160 L43 158 L42 146',
      role: 'accent',
    },
    { d: 'M70 180 l7 -16 M90 178 l7 -16 M100 178 l7 -16', role: 'ambient' },
    shadow(82, 191, 56),
  ],
  // The old examiner, almost bald, with his pince-nez in tint and a list:
  // chapter 125. The list and the clothes are ours.
  'professor-tofty': [
    { d: 'M48 70 Q42 18 80 16 Q118 18 112 70' },
    { d: 'M48 70 L52 94 Q62 118 80 120 Q98 118 108 94 L112 70' },
    {
      d: 'M48 54 Q34 48 32 62 Q24 66 30 76 Q28 88 42 88 L50 86 M112 54 Q126 48 128 62 Q136 66 130 76 Q132 88 118 88 L110 86',
    },
    {
      d: 'M78 22 Q70 8 86 8 M82 20 Q84 10 94 12 M74 20 Q66 14 70 8',
      role: 'soft',
    },
    {
      d: `${circle(66, 72, 11)} ${circle(94, 72, 11)} M77 70 Q80 65 83 70 M105 74 Q122 96 112 120 Q106 134 110 146`,
      role: 'accent',
    },
    {
      d: 'M79 74 Q72 88 74 95 Q80 100 87 94 M56 56 Q64 50 72 56 M88 56 Q96 50 104 56',
    },
    {
      d: 'M62 36 Q80 30 98 36 M64 44 Q80 39 96 44 M62 94 Q68 98 68 106 M98 94 Q92 98 92 106',
      role: 'soft',
    },
    { d: 'M66 116 L62 128 L80 146 L98 128 L94 116' },
    {
      d: 'M62 126 Q28 130 20 158 L16 184 M98 126 Q132 130 140 158 L144 184 M80 146 V184',
    },
    {
      d: 'M36 138 H70 Q76 138 74 145 H70 V178 Q70 186 62 186 H32 Q38 184 37 178 Z',
    },
    { d: 'M44 148 H62 M44 156 H62 M44 164 H58 M44 172 H62', role: 'soft' },
    { d: 'M28 168 Q24 158 34 156 L44 158 M26 176 Q34 180 44 176' },
    { d: 'M96 178 l8 -16 M108 178 l8 -16 M120 178 l8 -16', role: 'ambient' },
    shadow(80, 192, 62),
  ],
  // The tallest tower under the midnight sky, a telescope, in tint, at its
  // parapet: chapter 8.
  'astronomy-tower': [
    { d: 'M52 82 V176 M108 82 V176' },
    {
      d: 'M44 82 V60 H54 V67 H66 V60 H76 V67 H88 V60 H98 V67 H108 V60 H116 V82 Q80 92 44 82 Z',
    },
    { d: 'M44 82 L52 91 Q80 99 108 91 L116 82', role: 'soft' },
    {
      d: 'M62 50 L94 24 L101 33 L68 57 Z M90 21 L97 16 L108 30 L102 36 Z M60 54 L54 58 L57 62 L64 58 M78 50 L72 66 M80 48 L86 66',
      role: 'accent',
    },
    {
      d: 'M73 122 V110 Q80 100 87 110 V122 Z M80 105 V122 M64 158 V148 Q69 140 74 148 V158 Z',
    },
    {
      d: 'M52 136 L34 136 V176 M30 136 L42 114 L52 130 M108 144 H132 V176 M104 144 L120 120 L136 144 H132',
    },
    { d: 'M30 36 Q18 30 20 16 Q6 22 10 36 Q18 48 30 36 Z' },
    { d: 'M126 14 v10 M121 19 h10 M142 48 v8 M138 52 h8 M44 14 v8 M40 18 h8' },
    {
      d: dots([
        [60, 30],
        [34, 62],
        [146, 24],
        [126, 72],
        [22, 88],
        [140, 96],
      ]),
      role: 'soft',
    },
    {
      d: 'M94 106 h10 M90 116 h8 M96 130 h8 M58 104 h8 M56 132 h8 M92 154 h10 M84 166 h8',
      role: 'soft',
    },
    {
      d: 'M98 150 l6 -10 M98 126 l6 -10 M124 168 l6 -10 M40 168 l6 -10',
      role: 'ambient',
    },
    { d: 'M10 176 Q28 170 46 176 T82 176 T118 176 T152 176' },
    shadow(80, 187, 62),
  ],
  // Bent low over the exam paper, the quill, in tint, still going: chapter
  // 122. Hair and clothes are ours.
  'stebbins-snapes-year': [
    {
      d: 'M50 74 Q46 44 76 38 Q106 36 110 66 Q112 82 104 98 L96 88 L92 104 L82 92 L74 108 L66 92 L56 100 Q50 88 50 74 Z',
    },
    {
      d: 'M76 38 Q66 54 66 76 M78 38 Q80 58 82 78 M78 38 Q96 50 96 74',
      role: 'soft',
    },
    { d: 'M62 96 L68 112 L78 116 L90 104 M78 106 L75 112' },
    { d: 'M50 70 Q26 76 16 104 L8 138 M110 70 Q136 78 144 106 L150 138' },
    { d: 'M8 138 Q14 146 28 142 L58 134 L64 126 L54 122 L30 126 L36 108' },
    { d: 'M150 138 Q142 148 128 144 L112 138 M126 110 L130 126 L118 124' },
    {
      d: 'M112 138 L102 138 L96 132 L102 124 L112 122 L118 126 M102 130 L110 131',
    },
    {
      d: 'M100 138 L106 118 Q108 84 134 58 Q144 84 122 104 L108 120 M107 118 Q116 90 132 64 M118 88 L128 90 M114 98 L122 101',
      role: 'accent',
    },
    { d: 'M40 132 L32 152 H112 L106 139' },
    { d: 'M46 140 H84 M44 146 H92', role: 'soft' },
    { d: 'M4 152 H156 V162 H4 Z M14 162 V188 M146 162 V188' },
    {
      d: 'M44 162 V174 Q44 184 54 182 Q60 178 54 174 M100 162 V174 Q100 184 110 182 Q116 178 110 174 M54 183 H110 M54 174 H100',
    },
    { d: 'M28 116 l6 -12 M132 104 l5 -10 M30 96 l6 -10', role: 'ambient' },
    shadow(80, 194, 66),
  ],
} satisfies Record<string, Stroke[]>

export const PHOENIX_HOGWARTS_STAGES: Redrawings = {
  // Neville's Boggart is dressed in her clothes.
  'nevilles-grandmother': [
    { ...NOT_SHOWN, chapter: 42, film: 3, value: GRAN_VULTURE },
  ],
  // Harry goes there for the first time and sees its sign.
  'hogs-head': [{ ...NOT_SHOWN, chapter: 110, film: 5, value: HOG_SIGN }],
  // She has talked, and the parchment has marked her.
  'marietta-edgecombe': [
    { ...NOT_SHOWN, chapter: 121, value: MARIETTA_MARKED },
  ],
}
