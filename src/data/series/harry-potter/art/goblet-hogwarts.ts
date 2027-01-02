import type { Redrawings } from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

import { DOBBY_SOCK } from './chamber-of-secrets'

/**
 * Alastor Moody as the book tells him: long grizzled hair, a scarred face, a
 * nose with a piece gone, and the magical eye, in tint. Chapter 69.
 */
const MOODY: Stroke[] = [
  {
    d: 'M44 56 L46 40 L54 40 L60 28 L68 30 L78 20 L88 27 L100 24 L106 34 L116 40 L120 62',
  },
  {
    d: 'M44 52 L30 74 L38 78 L24 104 L35 104 L26 130 L44 122 L52 134 M120 62 L132 80 L124 84 L138 108 L127 108 L134 132 L118 124 L108 134',
  },
  { d: 'M50 70 L51 98 L60 118 L74 130 L90 129 L104 116 L112 96 V72' },
  { d: 'M50 70 L56 54 L66 46 L74 54 L86 44 L100 54 L112 72' },
  { d: `${circle(97, 80, 13)} ${circle(99, 79, 5)}`, role: 'accent' },
  { d: 'M56 78 L72 80 M60 86 L70 86', role: 'soft' },
  { d: 'M78 74 L74 90 L78 94 L74 99 L86 101' },
  {
    d: 'M56 96 L70 112 M58 104 L63 99 M64 111 L69 106 M88 114 L104 102 M94 104 L99 111',
  },
  { d: 'M64 124 L60 138 M100 121 L103 138' },
  {
    d: 'M60 138 L40 144 L16 160 L10 178 M103 138 L122 144 L146 160 L152 178 M60 138 L46 158 L70 154 L82 176 L94 154 L118 158 L103 138',
  },
  {
    d: 'M34 86 L32 98 M128 90 L131 102 M38 110 L36 118 M122 108 L126 118',
    role: 'soft',
  },
  { d: 'M28 172 l8 -12 M38 174 l8 -12 M124 172 l8 -10', role: 'ambient' },
  shadow(80, 188, 52),
]

/** What a person or a place of the fourth story's Hogwarts shows first. */
export const GOBLET_HOGWARTS_DRAWINGS = {
  // The tiny owl, in tint, bouncing about in his cage in Ron's room: chapter
  // 62. The cage's shape is ours.
  'pigwidgeon': [
    { d: 'M30 158 V84 Q30 34 80 30 Q130 34 130 84 V158' },
    { d: circle(80, 20, 9) },
    { d: 'M22 158 H138 V172 H22 Z' },
    { d: 'M30 84 H50 M112 84 H130' },
    {
      d: 'M54 158 V134 M54 82 Q56 48 80 30 M106 158 V138 M106 74 Q104 48 80 30',
    },
    {
      d: 'M62 84 L58 76 L68 78 L72 68 L79 75 L87 67 L91 77 L101 74 L98 84 L106 91 L99 97 L104 107 L95 108 L92 118 L83 113 L75 120 L70 110 L59 111 L62 101 L54 95 Z',
      role: 'accent',
    },
    { d: `${circle(73, 90, 6)} ${circle(89, 89, 6)}` },
    { d: 'M79 95 L82 101 L84 95 Z M76 120 L74 127 M86 116 L87 124' },
    {
      d: 'M54 92 L38 82 Q34 90 38 94 Q35 100 41 103 Q42 109 59 109 M106 89 L120 78 Q126 86 121 90 Q125 96 118 99 Q118 105 105 106 M38 94 L50 97 M121 90 L110 95',
    },
    { d: 'M44 124 Q52 140 66 132 M98 130 Q112 138 118 118', role: 'ambient' },
    { d: 'M70 158 V150 M90 158 V150 M32 165 H128', role: 'soft' },
    shadow(80, 184, 56),
  ],
  // Large eyes, round nose and tea towel, chapter 65.
  'winky': [
    {
      d: 'M31 67C41 8 125 10 129 68Q145 55 154 33Q158 99 127 105Q116 137 81 141Q44 137 33 104Q6 100 6 33Q19 60 31 67ZM31 67L33 104M129 68L127 105M43 69C71 51 84 98 57 99Q35 98 43 69ZM90 80C95 55 125 61 118 85Q112 109 92 94M51 80Q57 69 62 81Q59 95 51 80ZM101 80Q109 68 111 82Q107 95 101 80ZM69 125Q81 116 91 125',
    },
    {
      d: 'M58 136L41 150L32 174M102 136L119 150L129 174M54 141Q73 160 108 145L118 154Q95 175 46 159ZM48 162L47 174M112 159L113 174',
    },
    {
      d: 'M63 104C58 82 104 81 98 105C96 121 64 122 63 104ZM72 108L75 109M86 109L89 108',
      role: 'accent',
    },
    {
      d: 'M40 59Q57 58 62 49M97 49Q104 58 119 59M15 66Q19 85 27 88M145 66Q139 84 134 88M57 149Q75 166 109 151M63 166L67 173',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // Long grizzled hair, scars and the magical eye, chapter 69.
  'alastor-moody': [
    {
      d: 'M16 145L23 92L13 99L28 50L23 52L50 22L63 25L81 12L96 23L117 20L131 49L136 42L143 111L134 103L146 148M38 68L54 42L71 53L85 34L114 56L125 95L111 132L88 148L58 137L39 110Z',
    },
    {
      d: 'M43 71L69 80L56 83L46 78M53 88L65 86M60 87V90M76 83L69 107L79 105L83 110L90 106M61 122L80 116L98 121M47 125L19 144L7 174M113 130L139 144L152 174M39 135L45 162L82 175L124 151L119 135',
    },
    {
      d: 'M83 77A18 18 0 1 0 119 77A18 18 0 1 0 83 77ZM101 70A7 7 0 1 0 115 70A7 7 0 1 0 101 70ZM108 69V72',
      role: 'accent',
    },
    {
      d: 'M58 50L64 64L58 69L73 99M54 63L66 59M95 98L101 107L99 115L108 125M95 104L105 101M29 79L26 119M47 35L33 56M126 70L136 124M69 128L89 126',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The smallest of the new pupils, in Hagrid's overcoat after his fall in the
  // lake, its collar in tint: chapter 69.
  'dennis-creevey': [
    { d: 'M64 60 L60 46 Q64 34 78 34 L88 28 L87 35 Q100 38 100 50 L97 60' },
    { d: 'M64 58 L66 72 L74 83 L87 83 L95 72 L97 60 L88 54 L81 60 L74 53 Z' },
    { d: 'M81 62 L78 72 L83 73' },
    {
      d: 'M80 112 L70 102 L62 107 L58 97 L48 99 L50 88 L40 83 L50 76 L47 66 L58 67 L68 84 L80 94 L93 84 L103 67 L113 66 L110 76 L120 83 L110 88 L112 99 L102 97 L98 107 L90 102 Z',
      role: 'accent',
    },
    { d: 'M48 99 Q24 116 12 176 M112 99 Q136 116 148 176' },
    {
      d: 'M12 176 L24 184 L36 177 L50 186 L64 178 L80 187 L96 178 L110 186 L124 177 L136 184 L148 176',
    },
    { d: 'M80 112 V187' },
    {
      d: 'M44 116 L32 158 L50 163 L60 122 M116 116 L128 158 L110 163 L100 122',
    },
    { d: 'M36 148 L53 153 M124 148 L107 153', role: 'soft' },
    {
      d: dots([
        [87, 126],
        [87, 142],
        [87, 158],
      ]),
    },
    {
      d: 'M24 168 l5 -10 M62 168 l5 -10 M70 140 l4 -9 M98 172 l5 -10 M132 170 l5 -10',
      role: 'ambient',
    },
    shadow(80, 194, 62),
  ],
  // A boy soaked by the storm who trembles, in tint, on his way to the Sorting
  // Hat: chapter 69. His hair and his folded arms are ours.
  'stewart-ackerley': [
    {
      d: 'M54 92 L50 58 Q52 28 80 26 Q108 28 110 58 L106 92 L101 72 L97 82 L92 54 L86 66 L79 50 L73 66 L68 54 L64 82 L59 72 Z',
    },
    { d: 'M60 76 L63 96 L74 109 H87 L98 96 L100 76' },
    { d: 'M80 74 L76 88 L83 90' },
    {
      d: 'M70 107 L62 110 Q40 108 34 126 L28 178 M90 107 L98 110 Q120 108 126 126 L132 178',
    },
    { d: 'M64 110 L80 124 L96 110' },
    { d: 'M46 178 L42 164 L94 140 Q106 130 113 137 L117 145 L110 152 L62 176' },
    {
      d: 'M114 178 L118 164 L100 155 M84 145 L66 137 Q54 130 47 137 L43 145 L50 152 L58 155',
    },
    { d: 'M102 137 L106 145 M58 137 L54 145', role: 'soft' },
    {
      d: 'M24 84 L16 92 L24 100 L16 108 L24 116 L16 124 M136 84 L144 92 L136 100 L144 108 L136 116 L144 124 M36 58 L30 64 L36 70 L30 76 M124 58 L130 64 L124 70 L130 76',
      role: 'accent',
    },
    { d: 'M52 98 V103 M108 97 V102 M64 88 V91', role: 'soft' },
    { d: 'M66 42 l8 -7 M36 160 l4 -12 M122 158 l-3 -12', role: 'ambient' },
    shadow(80, 188, 50),
  ],
  // A boy of Slytherin in profile, a snake on his cloak in tint: chapter 69.
  // His hair and the clasp are ours.
  'malcolm-baddock': [
    {
      d: 'M108 48 L98 32 Q80 20 58 28 Q36 38 37 68 L46 102 L58 100 L60 86 M74 76 L78 62 L108 48',
    },
    { d: 'M108 48 L109 64 L122 82 L110 86 V98 L100 110 L82 107 L72 95' },
    { d: 'M74 78 Q62 70 60 82 Q62 94 73 92 M67 80 L69 87' },
    { d: 'M52 102 L50 120 M84 108 L88 126' },
    { d: 'M50 112 L34 128 L60 152 L88 126 L104 136 L84 156' },
    { d: 'M38 133 L18 146 L8 178 M103 137 L126 146 L138 178' },
    {
      d: 'M44 166 Q52 154 62 164 T82 164 T101 160 Q112 156 108 148 Q102 142 96 148 M95 148 L88 145 M95 149 L89 152',
      role: 'accent',
    },
    {
      d: 'M100 38 Q72 36 54 52 Q46 62 48 80 M92 46 Q72 50 62 66',
      role: 'soft',
    },
    { d: 'M100 72 L106 71 M66 108 L66 122', role: 'soft' },
    { d: 'M24 172 l8 -14 M118 172 l8 -14', role: 'ambient' },
    shadow(76, 188, 50),
  ],
  // A girl of Hufflepuff with rain in her long hair, her hat's band in her
  // house's colour: chapter 69. Her hair is ours.
  'eleanor-branstone': [
    { d: 'M58 44 L70 22 L94 8 L90 22 L102 44' },
    { d: 'M52 60 Q24 64 22 74 Q48 86 80 84 Q112 86 138 74 Q136 64 108 60' },
    { d: 'M58 44 Q80 36 102 44 L108 60 Q80 68 52 60 Z', role: 'accent' },
    {
      d: 'M48 83 L42 116 L30 148 L44 142 L48 156 L60 132 L62 108 L58 84 M112 83 L118 116 L130 148 L116 142 L112 156 L100 132 L98 108 L102 84',
    },
    { d: 'M62 108 L72 119 H88 L98 108' },
    { d: 'M81 88 L77 100 L83 102' },
    { d: 'M72 119 V130 L80 144 L88 130 V119' },
    { d: 'M34 149 L18 180 M126 149 L142 180 M80 144 V182' },
    {
      d: 'M52 92 L48 122 M108 92 L112 122 M62 132 L70 150 M98 132 L90 150',
      role: 'soft',
    },
    { d: 'M76 28 l6 -6 M34 176 l7 -13 M118 176 l7 -13', role: 'ambient' },
    shadow(80, 190, 54),
  ],
  // A curly-haired boy of Hufflepuff in a scarf of his house, in tint: chapter
  // 69. The curls and the scarf are ours.
  'owen-cauldwell': [
    {
      d: 'M48 76 Q34 70 42 56 Q34 40 52 36 Q56 18 74 25 Q88 12 100 26 Q118 24 116 42 Q128 50 118 62 Q122 74 112 76',
    },
    { d: 'M48 76 Q54 62 64 68 Q70 56 80 66 Q90 56 97 68 Q106 62 112 76' },
    { d: 'M48 76 L46 98 L54 113 M112 76 L114 98 L106 113' },
    { d: 'M80 76 Q72 92 79 94 Q86 95 86 89' },
    {
      d: 'M50 112 Q80 124 110 112 L122 122 L114 142 Q80 154 46 142 L38 122 Z M60 117 L56 145 M100 117 L104 145 M90 149 L92 184 L112 181 L108 145 M91 162 L110 160 M92 172 L111 170',
      role: 'accent',
    },
    { d: 'M42 138 L22 150 L12 180 M118 138 L138 150 L148 180' },
    {
      d: 'M58 46 Q64 38 70 46 M84 38 Q92 32 97 42 M102 54 Q108 50 110 58',
      role: 'soft',
    },
    { d: 'M54 94 H60 M100 94 H106', role: 'soft' },
    { d: 'M28 174 l7 -13 M40 176 l7 -13 M126 174 l7 -13', role: 'ambient' },
    shadow(80, 190, 54),
  ],
  // A girl seen from behind as she waits for the Sorting Hat, for the book
  // does not say where she goes: chapter 69. Her plaits and the bows, in tint,
  // are ours.
  'emma-dobbs': [
    { d: 'M48 78 Q44 28 80 24 Q116 28 112 78' },
    { d: 'M80 24 L77 40 L82 56 L78 74 L80 94' },
    { d: 'M48 78 L60 92 L80 94 L100 92 L112 78' },
    {
      d: 'M47 62 Q38 60 39 70 Q42 80 48 77 M113 62 Q122 60 121 70 Q118 80 112 77',
    },
    {
      d: 'M48 80 Q34 88 42 98 Q30 106 38 116 Q28 124 36 134 L46 135 Q56 128 50 118 Q60 110 54 100 Q62 94 60 92 M42 98 L54 100 M38 116 L50 118',
    },
    {
      d: 'M112 80 Q126 88 118 98 Q130 106 122 116 Q132 124 124 134 L114 135 Q104 128 110 118 Q100 110 106 100 Q98 94 100 92 M118 98 L106 100 M122 116 L110 118',
    },
    {
      d: 'M40 136 L24 128 V148 Z M40 136 L56 130 V150 Z M36 142 L32 162 M44 144 L46 162 M120 136 L104 130 V150 Z M120 136 L136 128 V148 Z M116 144 L114 162 M124 142 L128 162',
      role: 'accent',
    },
    { d: 'M70 95 V112 M90 95 V112' },
    { d: 'M70 108 L58 116 Q56 158 80 168 Q104 158 102 116 L90 108' },
    { d: 'M66 122 Q66 146 80 152 Q94 146 94 122 Q80 130 66 122' },
    { d: 'M24 156 L16 182 M136 156 L144 182' },
    {
      d: 'M56 70 Q56 46 70 36 M104 70 Q104 46 90 36 M80 152 V182',
      role: 'soft',
    },
    { d: 'M58 176 l6 -14 M94 176 l6 -14', role: 'ambient' },
    shadow(80, 190, 54),
  ],
  // A girl of Hufflepuff with a bow in her short hair, in tint: chapter 69.
  // The hair and the bow are ours.
  'laura-madley': [
    {
      d: 'M100 36 Q84 28 68 34 Q42 42 40 74 L32 108 L56 112 L55 82 L66 58 L104 70 L106 112 L130 106 L120 74 L117 56',
    },
    { d: 'M55 86 L58 104 L72 118 H90 L103 104 L105 84' },
    { d: 'M82 80 L77 95 L84 97' },
    {
      d: 'M108 40 L84 16 L78 38 L102 46 M114 44 L142 34 L136 62 L110 50 M102 38 L112 36 L117 47 L107 52 L101 46 Z',
      role: 'accent',
    },
    { d: 'M72 118 L71 130 M90 118 L91 130' },
    {
      d: 'M71 130 L50 132 L42 148 L60 158 L80 144 L100 158 L120 148 L112 132 L91 130 L80 144 Z',
    },
    { d: 'M44 149 L28 158 L20 180 M117 149 L134 158 L142 180 M80 144 V182' },
    {
      d: 'M50 58 L44 96 M112 72 L116 98 M88 24 L96 38 M132 42 L120 47',
      role: 'soft',
    },
    { d: 'M34 176 l7 -12 M116 176 l7 -12 M62 44 l8 -5', role: 'ambient' },
    shadow(80, 190, 52),
  ],
  // A girl of Gryffindor with a ribbon of her house's red, in tint, tied in
  // her windblown curls: chapter 69. The curls and the ribbon are ours.
  'natalie-mcdonald': [
    {
      d: 'M46 50 Q30 52 34 68 Q20 74 28 88 Q14 98 26 110 Q18 124 34 128 Q40 138 52 130 L56 118 M114 50 Q130 52 126 68 Q140 74 132 88 Q146 98 134 110 Q142 124 126 128 Q120 138 108 130 L104 118',
    },
    { d: 'M50 40 Q50 24 66 24 Q76 12 92 20' },
    {
      d: 'M45 50 Q80 30 115 50 L112 60 Q80 42 48 60 Z M100 41 Q92 22 104 20 Q114 24 106 41 M108 42 Q118 24 127 32 Q130 44 112 46 M101 41 L112 46 M104 50 L112 66 M110 52 L122 62',
      role: 'accent',
    },
    { d: 'M50 60 Q56 76 66 70 Q76 74 82 58 Q92 74 110 62' },
    { d: 'M50 62 L53 92 L68 112 H92 L107 92 L110 62' },
    { d: 'M81 78 L76 92 L84 94' },
    { d: 'M70 112 V126 M90 112 V126' },
    {
      d: 'M70 124 L56 132 L68 150 L80 140 L92 150 L104 132 L90 124 M80 140 V184',
    },
    { d: 'M48 136 L28 146 L16 180 M112 136 L132 146 L144 180' },
    {
      d: 'M42 66 Q36 74 42 82 M38 96 Q32 104 40 112 M118 66 Q124 74 118 82 M122 96 Q128 104 120 112',
      role: 'soft',
    },
    { d: 'M32 174 l7 -13 M44 176 l7 -13 M122 174 l7 -13', role: 'ambient' },
    shadow(80, 190, 54),
  ],
  // A boy of Slytherin with the patched hat in his hand after his turn, its
  // patch in tint: chapter 69. His hair is ours.
  'graham-pritchard': [
    {
      d: 'M36 64 L30 46 Q34 28 54 30 L60 20 L68 28 L80 22 L80 32 Q96 36 95 50 L90 64 L84 50 L70 56 L58 48 L44 56 Z',
    },
    { d: 'M37 63 L39 84 L51 99 H75 L87 84 L89 63' },
    { d: 'M64 64 L60 78 L67 80' },
    { d: 'M53 99 V110 M73 99 V110' },
    {
      d: 'M53 108 L38 114 L50 132 L63 124 L76 132 L88 114 L73 108 M63 124 V182',
    },
    {
      d: 'M38 114 L18 126 L8 180 M88 114 L112 120 L134 102 M92 142 L118 138 L144 112',
    },
    {
      d: 'M134 102 L132 92 L140 84 L150 88 L152 100 L144 112 Z M140 94 L150 96',
    },
    {
      d: 'M136 110 L128 128 L122 142 L112 166 M147 109 L146 128 L150 146 L156 164',
    },
    { d: 'M112 166 Q96 164 92 172 Q124 188 160 176 M112 166 Q134 174 156 164' },
    {
      d: 'M126 140 L142 137 L145 153 L129 156 Z M132 135 L133 143 M138 150 L139 158 M122 149 L130 147 M141 144 L149 143',
      role: 'accent',
    },
    { d: 'M28 140 L24 180 M46 42 Q52 36 60 36', role: 'soft' },
    { d: 'M34 174 l7 -13 M46 176 l7 -13 M78 150 l6 -11', role: 'ambient' },
    shadow(80, 190, 58),
  ],
  // A girl of Ravenclaw with her hair in two puffs, their bands in tint:
  // chapter 69. Her hair is ours.
  'orla-quirke': [
    {
      d: 'M50 54 Q38 60 32 50 Q18 52 20 38 Q10 28 22 20 Q24 6 38 12 Q50 4 56 16 Q68 20 62 32 Q66 38 62 44',
    },
    {
      d: 'M110 54 Q122 60 128 50 Q142 52 140 38 Q150 28 138 20 Q136 6 122 12 Q110 4 104 16 Q92 20 98 32 Q94 38 98 44',
    },
    {
      d: 'M46 52 L62 40 L67 47 L51 60 Z M114 52 L98 40 L93 47 L109 60 Z',
      role: 'accent',
    },
    {
      d: 'M51 60 L48 82 L60 68 L80 60 L100 68 L112 82 L109 60 M67 47 Q80 42 93 47',
    },
    { d: 'M49 82 L52 102 L68 121 H92 L108 102 L111 82' },
    { d: 'M81 82 L76 98 L84 100' },
    { d: 'M70 121 V134 M90 121 V134' },
    {
      d: 'M70 132 L54 136 L64 160 L80 172 L96 160 L106 136 L90 132 M70 134 L80 156 L90 134 M80 172 V184',
    },
    { d: 'M54 136 L26 148 L16 180 M106 136 L134 148 L144 180' },
    {
      d: 'M32 24 Q36 18 42 24 M34 38 Q40 32 46 38 M116 24 Q122 18 128 24 M114 38 Q120 32 126 38 M80 44 V58',
      role: 'soft',
    },
    { d: 'M32 174 l7 -13 M122 174 l7 -13', role: 'ambient' },
    shadow(80, 190, 54),
  ],
  // The last of the new pupils on the stool, the hat down to his nose and its
  // patch in tint: chapter 69.
  'kevin-whitby': [
    { d: 'M58 54 L66 38 L68 24 L84 10 L106 16 L92 26 L104 54' },
    { d: 'M58 54 L36 58 L32 66 Q80 82 128 66 L124 58 L104 54 Q80 62 58 54' },
    {
      d: 'M74 28 L89 24 L93 40 L78 44 Z M79 22 L80 30 M87 38 L88 46 M71 37 L79 35 M88 31 L96 29',
      role: 'accent',
    },
    { d: 'M62 75 L64 86 L74 96 H87 L96 86 L98 75 M80 77 L77 84 L83 85' },
    {
      d: 'M73 96 L54 104 L44 138 M88 96 L106 104 L116 138 M73 96 L80 108 L88 96',
    },
    { d: 'M62 116 L58 138 M98 116 L102 138 M80 108 V138' },
    { d: 'M36 138 H124 V147 H36 Z' },
    { d: 'M44 147 L34 190 M116 147 L126 190 M40 168 H60 M100 168 H120' },
    {
      d: 'M62 147 L63 168 L56 176 H74 L75 147 M86 147 L87 176 H105 L98 168 L99 147',
    },
    {
      d: 'M48 132 L44 138 M112 132 L116 138 M63 163 H74 M87 163 H98',
      role: 'soft',
    },
    { d: 'M66 130 l5 -12 M88 130 l5 -12 M62 50 l6 -8', role: 'ambient' },
    shadow(80, 194, 56),
  ],
  // A girl who lets her hair fall over her face, and the spots that the others
  // talk about, in tint: chapter 70. Her hair is ours.
  'eloise-midgen': [
    {
      d: 'M64 30 Q34 44 38 92 L30 144 L44 138 L54 146 M64 30 Q92 14 112 38 Q124 54 120 92 L130 144 L116 138 L106 146',
    },
    { d: 'M64 30 L72 62 L66 98 L72 126 L58 146 L54 132 L48 100 L52 66 Z' },
    { d: 'M64 30 Q98 40 106 74 L108 120 L106 146' },
    { d: 'M71 120 L80 126 L92 122 L108 104' },
    { d: 'M81 70 L86 88 L79 91' },
    {
      d: `${circle(95, 84, 2.5)} ${circle(99, 97, 2.5)} ${circle(88, 108, 2.5)} ${circle(84, 56, 2.5)} ${dots(
        [
          [93, 62],
          [102, 88],
          [91, 98],
          [80, 104],
          [95, 111],
          [76, 114],
          [99, 74],
        ],
      )}`,
      role: 'accent',
    },
    { d: 'M76 125 V138 M95 120 V138' },
    { d: 'M58 146 L76 138 L86 156 L95 138 L106 146 M86 156 V182' },
    { d: 'M34 145 L18 156 L10 180 M126 145 L140 156 L148 180' },
    {
      d: 'M60 44 L62 72 L57 104 M92 32 Q112 50 113 84 L118 120 M44 78 L42 112',
      role: 'soft',
    },
    { d: 'M26 174 l7 -12 M124 174 l7 -12', role: 'ambient' },
    shadow(80, 190, 54),
  ],
  // A boy with the long white beard that the Age Line gives him, in tint:
  // chapter 73. His untidy hair is ours.
  'summers': [
    {
      d: 'M50 74 L42 50 L54 52 L54 34 L68 38 L76 20 L86 34 L102 26 L103 42 L118 42 L110 74',
    },
    { d: 'M50 74 L60 58 L68 68 L78 54 L88 66 L98 56 L110 74' },
    {
      d: 'M50 74 Q40 70 41 80 Q44 90 52 88 M110 74 Q120 70 119 80 Q116 90 108 88',
    },
    { d: 'M81 70 L76 86 L84 88' },
    {
      d: 'M52 78 L58 92 L80 98 L102 92 L108 78 L114 104 L106 116 L112 134 L100 146 L102 164 L88 172 L78 190 L70 172 L58 164 L60 146 L48 134 L54 116 L46 104 Z',
      role: 'accent',
    },
    {
      d: 'M68 108 L72 130 L68 150 M92 108 L88 132 L92 150 M80 106 L79 168 M58 106 L62 126',
      role: 'soft',
    },
    { d: 'M48 118 L28 130 L16 180 M112 118 L132 130 L144 180' },
    { d: 'M42 142 L40 180 M118 142 L120 180', role: 'soft' },
    { d: 'M24 174 l6 -14 M128 174 l6 -14', role: 'ambient' },
    shadow(80, 194, 52),
  ],
  // A wizened witch who passes on her gossip from a painting, her hat in
  // tint: chapter 74. The round frame and the hat are ours.
  'violet': [
    { d: ellipse(80, 98, 68, 86) },
    { d: ellipse(80, 98, 58, 76) },
    {
      d: 'M58 62 L68 42 L60 30 L82 34 L100 60 M44 70 Q76 52 116 62 Q108 74 80 72 Q56 76 44 70',
      role: 'accent',
    },
    { d: 'M62 75 L60 86 L48 102 L60 104 L58 112 L68 124 L84 120 L98 104' },
    { d: 'M104 68 L112 82 L106 88 L116 98 L108 104 L112 114 L98 112' },
    { d: 'M92 82 Q84 84 87 94 Q92 98 96 92' },
    {
      d: 'M66 84 L72 82 M66 92 L74 96 M68 100 L78 104 M70 110 L76 112',
      role: 'soft',
    },
    {
      d: 'M40 140 L36 122 L40 110 Q44 106 46 112 L47 120 L54 122 L56 132 L48 142',
    },
    {
      d: 'M40 140 L34 150 M48 142 L54 160 L66 140 L74 123 M96 108 L102 124 L124 136',
    },
    { d: 'M74 124 L84 142 L102 124 M84 142 L86 172' },
    { d: 'M80 12 V22 M80 174 V184 M12 98 H22 M138 98 H148', role: 'soft' },
    { d: 'M30 78 l8 -16 M104 158 l8 -14 M114 158 l7 -12', role: 'ambient' },
    shadow(80, 192, 46),
  ],
  // The round tower where the owls live, with no glass in its windows and an
  // owl in tint: chapter 16.
  'owlery': [
    { d: 'M36 66 L80 12 L124 66' },
    { d: 'M30 66 Q80 82 130 66 L126 76 Q80 92 34 76 Z' },
    { d: 'M40 80 L36 182 M120 80 L124 182' },
    { d: 'M66 124 V106 Q66 94 80 94 Q94 94 94 106 V124 Z' },
    {
      d: 'M72 124 V109 L70 102 L77 105 H83 L90 102 L88 109 V124 M80 110 V113 M77 109 H76.9 M84 109 H84.1',
      role: 'accent',
    },
    {
      d: 'M44 118 V104 Q46 94 54 98 V121 Z M116 118 V104 Q114 94 106 98 V121 Z',
    },
    {
      d: 'M52 158 V144 Q53 136 62 138 V160 Z M108 158 V144 Q107 136 98 138 V160 Z',
    },
    { d: 'M36 182 Q80 196 124 182 M37 128 Q80 140 123 128' },
    {
      d: 'M137 38 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M137 38 Q130 26 122 30 Q124 42 138 43 M147 38 Q152 26 159 29 Q158 42 146 43 M138 43 Q142 56 146 43 M13 96 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M13 96 Q8 86 1 89 Q2 100 14 101 M23 96 Q28 86 34 88 Q33 100 22 101 M14 101 Q18 113 22 101',
    },
    { d: 'M80 12 V4 M58 48 L62 66 M80 30 V68 M102 48 L98 66', role: 'soft' },
    {
      d: 'M74 150 H84 M78 160 H90 M70 172 H82 M112 90 V96 M116 126 L117 138 M114 168 L118 178',
      role: 'ambient',
    },
    shadow(80, 192, 60),
  ],
  // The great brick fireplace, its fire in tint, and the brass pots heaped
  // against the wall: chapter 78.
  'hogwarts-kitchens': [
    { d: 'M34 50 H126 L134 64 H26 Z' },
    { d: 'M44 50 L52 12 M116 50 L108 12' },
    { d: 'M32 64 V166 M128 64 V166' },
    { d: 'M50 166 V112 Q50 84 80 84 Q110 84 110 112 V166' },
    {
      d: 'M62 88 L54 74 M80 84 V68 M98 88 L106 74 M52 98 L36 90 M108 98 L124 90 M50 116 H33 M110 116 H127 M50 134 H33 M110 134 H127 M50 150 H33 M110 150 H127',
      role: 'soft',
    },
    {
      d: 'M62 160 Q56 140 68 130 Q68 140 74 142 Q72 124 84 112 Q84 126 92 132 Q94 128 93 122 Q106 138 98 160 Z',
      role: 'accent',
    },
    { d: 'M60 166 L98 158 M62 158 L100 166' },
    {
      d: 'M4 160 Q4 142 8 142 H28 V166 H10 Q4 166 4 160 M6 142 Q6 128 18 128 Q28 128 28 142 M18 128 V123',
    },
    {
      d: 'M132 150 H156 L153 166 H134 M134 150 Q134 138 144 138 Q154 138 154 150 M144 138 V133 M156 153 L160 150',
    },
    { d: 'M2 166 H158 V174 H2 Z' },
    { d: 'M62 30 H74 M84 38 H98 M58 42 H68', role: 'ambient' },
    { d: 'M12 158 l6 -8 M140 162 l6 -7', role: 'ambient' },
    shadow(80, 184, 66),
  ],
  // The squid of the lake, the tip of one tentacle, in tint, up to be tickled:
  // chapter 16.
  'giant-squid': [
    { d: 'M56 112 L52 74 Q54 34 80 12 Q106 34 108 74 L104 112' },
    { d: 'M60 42 L34 54 L28 76 L52 76 M100 42 L126 54 L132 76 L108 76' },
    { d: `${circle(66, 98, 7)} ${circle(94, 98, 7)}` },
    { d: 'M66 97 V99 M94 97 V99' },
    {
      d: 'M56 112 Q40 128 24 118 Q8 106 16 92 Q26 84 30 94 Q30 102 24 100 M60 120 Q46 142 28 146',
    },
    {
      d: 'M104 112 Q122 124 130 106 Q134 88 146 76 Q156 72 155 82 Q152 88 148 84 M114 118 Q136 128 142 108 Q144 94 155 82',
      role: 'accent',
    },
    {
      d: 'M70 118 Q66 136 54 148 M80 120 V146 M90 118 Q94 136 106 148 M100 120 Q112 140 130 146',
    },
    {
      d: 'M4 152 Q14 144 24 152 T44 152 T64 152 T84 152 T104 152 T124 152 T144 152 T158 150',
      role: 'ambient',
    },
    {
      d: 'M16 168 Q26 160 36 168 T56 168 T76 168 T96 168 T116 168 T136 168',
      role: 'ambient',
    },
    { d: 'M40 184 Q50 176 60 184 T80 184 T100 184 T120 184', role: 'ambient' },
    { d: 'M80 28 V60 M68 50 L66 76 M92 50 L94 76', role: 'soft' },
    {
      d: 'M40 68 l8 -8 M120 68 l-8 -8 M128 118 V119 M136 108 V109 M140 94 V95',
      role: 'soft',
    },
  ],
  // Padma in front of her twin, both with long dark hair, her plait in tint:
  // chapter 79. The plait is ours.
  'padma-patil': [
    { d: 'M34 86 Q28 34 64 30 Q100 34 94 86' },
    { d: 'M64 30 L64 44 L42 70 L40 84 M64 44 L86 70 L88 84' },
    { d: 'M40 84 L44 104 L58 120 H70 L84 104 L88 84' },
    { d: 'M65 78 L61 93 L68 95' },
    {
      d: 'M35 88 Q22 96 30 106 Q20 114 28 124 Q20 132 28 142 L33 150 L28 170 L44 168 L41 150 L46 142 Q54 132 46 124 Q54 114 46 106 Q50 100 43 96 M30 106 L46 98 M28 124 L46 106 M28 142 L46 124 M33 150 H41',
      role: 'accent',
    },
    { d: 'M58 120 L56 132 M71 120 L73 132 M56 132 L66 150 L73 132' },
    { d: 'M26 140 L14 146 L6 178 M73 132 L96 140 L108 178 M66 150 V182' },
    { d: 'M84 40 Q96 20 114 24 Q142 30 138 82 L146 134 L128 128' },
    {
      d: 'M114 24 L113 38 L95 54 M113 38 L131 66 L132 84 L126 104 L112 118 L95 112',
    },
    {
      d: 'M113 72 L109 87 L116 89 M108 118 V130 M122 109 L124 130 L112 144 M130 129 L146 142 L154 178',
    },
    {
      d: 'M44 46 L38 66 M54 38 L44 54 M84 46 L90 66 M74 38 L84 54 M126 36 L133 54 M137 96 L140 122',
      role: 'soft',
    },
    { d: 'M18 172 l6 -13 M84 172 l6 -13 M134 172 l6 -13', role: 'ambient' },
    shadow(80, 190, 62),
  ],
  // Three very hairy players in torn robes with a lute, in tint: the band is
  // named in chapter 79 and plays in chapter 80.
  'weird-sisters': [
    {
      d: 'M56 94 L46 104 L50 76 L42 78 L52 50 L46 48 L62 32 L66 20 L78 28 L90 18 L96 32 L112 42 L106 48 L118 74 L110 76 L114 104 L102 94',
    },
    {
      d: 'M66 78 L62 56 L72 62 L79 48 L87 62 L97 54 L94 78 M79 66 L76 78 L82 79',
    },
    {
      d: 'M66 78 L60 90 L70 92 L72 106 L80 98 L89 106 L90 92 L100 90 L94 78 L80 86 Z',
    },
    {
      d: 'M44 60 L36 48 L30 56 L22 46 L18 60 L8 62 L14 76 L4 88 L14 92 L8 110 L22 106 L28 118 L38 104 L46 108',
    },
    {
      d: 'M116 60 L124 46 L130 56 L140 46 L142 60 L154 62 L146 76 L156 88 L146 92 L152 110 L138 106 L132 118 L122 104 L114 108',
    },
    { d: 'M30 74 L28 84 L33 85 M130 74 L127 84 L132 85' },
    {
      d: 'M78 130 Q92 128 96 144 Q98 166 74 176 Q50 180 44 164 Q42 148 60 142 Q70 140 78 130 M88 133 L128 100 L134 107 L96 142 M128 100 L124 90 L134 92 L142 102 L134 107',
      role: 'accent',
    },
    { d: `${circle(70, 156, 7)} M54 170 L62 162 M76 150 L112 119` },
    {
      d: 'M60 112 L40 124 L30 152 L40 162 M100 112 L112 116 M122 120 L134 144 L112 158 L96 154',
    },
    {
      d: 'M34 158 L30 182 L42 172 L48 186 L60 180 M98 166 L104 186 L114 172 L124 184 L124 152',
    },
    {
      d: 'M20 118 L10 134 L12 170 L20 160 L28 168 M140 118 L150 134 L148 170 L140 160 L132 168',
    },
    {
      d: 'M56 60 L54 84 M104 60 L106 84 M18 70 L16 84 M142 70 L146 82',
      role: 'soft',
    },
    shadow(80, 192, 62),
  ],
  // A boy caught in the rose bushes of the castle's garden, a rose in tint:
  // chapter 80. His hair is ours.
  'stebbins': [
    { d: 'M50 64 L44 44 Q50 22 82 20 Q112 22 116 44 L110 64 L102 46 L62 44 Z' },
    { d: 'M51 64 L54 84 L68 102 H92 L106 84 L109 64' },
    {
      d: 'M50 62 Q42 62 44 72 Q48 80 53 76 M110 62 Q118 62 116 72 Q112 80 107 76',
    },
    { d: 'M81 62 L76 78 L84 80' },
    {
      d: 'M70 102 L68 112 M90 102 L92 112 M68 112 L80 124 L92 112 M68 112 L46 118 M92 112 L114 118',
    },
    {
      d: 'M6 182 L10 164 L4 152 L16 146 L14 130 L30 132 L34 118 L46 126 L56 120 L62 134 L76 128 L84 138 L96 126 L106 132 L116 118 L124 130 L142 126 L142 144 L156 150 L148 164 L154 182',
    },
    {
      d: 'M50 140 L60 136 L66 146 L64 158 L52 166 L40 160 L36 148 L42 137 Z M50 140 L44 148 L48 157 L57 156 L60 148 Z M36 148 L44 148 M60 148 L66 146 M48 157 L40 160 M50 150 L54 151',
      role: 'accent',
    },
    {
      d: 'M52 166 L54 182 M53 174 L42 176 L36 170 L46 168 M110 182 L106 162 L112 148 M84 182 L80 164',
    },
    {
      d: 'M106 162 L94 158 L98 148 Z M112 148 L124 140 L128 150 Z M80 164 L70 168 M107 170 L120 166 L122 174 Z',
    },
    {
      d: 'M58 34 Q76 26 100 32 M18 156 L26 150 M132 166 L140 160 M22 172 L30 166',
      role: 'soft',
    },
    { d: 'M86 38 L92 28 L100 34 Z', role: 'soft' },
    { d: 'M6 182 H154', role: 'ambient' },
    shadow(80, 190, 62),
  ],
  // The rectangular bath sunk in the floor and the taps along its edges, in
  // tint: Cedric names the room in chapter 80, and the book goes in later. The
  // tiles and the bubbles are ours.
  'prefects-bathroom': [
    { d: 'M44 82 H116 L142 152 H18 Z' },
    { d: 'M44 82 V100 M116 82 V100 M31 117 L44 100 H116 L129 117' },
    {
      d: 'M26 131 Q34 123 42 130 T58 130 T74 130 T90 130 T106 130 T122 130 L134 131',
    },
    {
      d: 'M54 82 V68 Q54 61 60 61 Q66 61 66 68 V72 M50 70 H58 M74 82 V68 Q74 61 80 61 Q86 61 86 68 V72 M70 70 H78 M94 82 V68 Q94 61 100 61 Q106 61 106 68 V72 M90 70 H98 M36 103 V87 Q36 79 43 79 Q50 79 50 87 V91 M31 89 H41 M124 103 V87 Q124 79 117 79 Q110 79 110 87 V91 M119 89 H129 M25 134 V114 Q25 105 33 105 Q41 105 41 114 V119 M19 116 H31 M135 134 V114 Q135 105 127 105 Q119 105 119 114 V119 M129 116 H141',
      role: 'accent',
    },
    { d: 'M66 77 V96 M86 77 V96 M106 77 V96', role: 'soft' },
    { d: 'M2 82 H32 M128 82 H158 M2 152 H18 M142 152 H158 M2 178 H158' },
    {
      d: 'M18 152 L8 178 M56 152 L52 178 M104 152 L108 178 M142 152 L152 178',
      role: 'soft',
    },
    { d: `${circle(62, 42, 6)} ${circle(98, 34, 8)} ${circle(114, 48, 4)}` },
    { d: 'M52 142 H68 M88 144 H108 M58 110 H72 M90 112 H102', role: 'ambient' },
    shadow(80, 188, 62),
  ],
  // A giantess who stands taller than the pines, her wild hair in tint:
  // chapter 81. The book does not describe her, so the hair and the furs are
  // ours.
  'fridwulfa': [
    {
      d: 'M48 74 L34 84 L38 66 L24 66 L36 50 L26 38 L42 36 L42 18 L58 26 L68 8 L80 20 L94 8 L102 24 L120 16 L118 34 L136 38 L124 50 L136 66 L122 66 L126 84 L112 74',
      role: 'accent',
    },
    { d: 'M48 74 L54 50 L66 58 L80 44 L94 58 L106 50 L112 74' },
    { d: 'M48 74 L46 92 L58 110 L70 114 H92 L104 110 L114 92 L112 74' },
    { d: 'M80 62 L70 84 Q72 92 82 91 Q92 90 88 82' },
    {
      d: 'M54 72 L72 74 M106 72 L90 74 M58 94 L64 100 M102 94 L96 100',
      role: 'soft',
    },
    { d: 'M60 111 L58 122 M100 111 L102 122' },
    {
      d: 'M58 122 L44 116 L36 126 L24 124 L14 142 L4 166 M102 122 L116 116 L124 126 L136 124 L146 142 L156 166 M58 122 L66 132 L74 128 L80 140 L88 128 L95 132 L102 122',
    },
    {
      d: 'M28 186 V178 M28 142 L18 158 H24 L14 178 H42 L32 158 H38 Z M58 186 V180 M58 152 L50 166 H55 L46 180 H70 L61 166 H66 Z',
    },
    {
      d: 'M100 186 V180 M100 156 L93 168 H97 L90 180 H110 L103 168 H107 Z M132 186 V178 M132 140 L122 157 H128 L118 178 H146 L136 157 H142 Z',
    },
    { d: 'M4 186 H156', role: 'ambient' },
    {
      d: 'M44 132 l5 -9 M110 138 l5 -9 M74 158 l5 -12 M84 166 l5 -12',
      role: 'ambient',
    },
    shadow(80, 192, 62),
  ],
  // An elderly witch with short grey hair and a very prominent chin, in tint:
  // chapter 81.
  'professor-grubbly-plank': [
    {
      d: 'M98 42 L104 28 L88 32 L82 18 L68 28 L54 22 L50 38 L34 44 L42 56 L30 68 L42 76 L36 90 L54 94 L62 84 M80 74 L86 56 L98 42',
    },
    { d: 'M98 42 L104 60 L120 78 L108 84 L109 94 L104 98' },
    {
      d: 'M104 98 L112 101 L124 100 L128 110 L117 121 L98 118 L82 106',
      role: 'accent',
    },
    { d: 'M78 78 Q66 72 65 83 Q68 96 77 91 M71 81 L73 87' },
    { d: 'M90 64 L101 65 M90 88 L95 97', role: 'soft' },
    { d: 'M58 94 L56 120 M90 114 L92 132' },
    { d: 'M56 114 L40 124 L50 150 L92 130 L106 142 L74 166 L50 150' },
    { d: 'M41 128 L20 142 L8 180 M105 143 L126 150 L138 180 M74 166 V184' },
    {
      d: 'M58 40 L62 52 M72 36 L73 48 M46 58 L56 62 M46 74 L56 74 M88 40 L84 48',
      role: 'soft',
    },
    { d: 'M98 160 L114 160 V176 H98 Z M98 165 H114', role: 'soft' },
    { d: 'M24 174 l7 -14 M36 176 l7 -14', role: 'ambient' },
    shadow(74, 190, 52),
  ],
  // The narrow way into the rock, in tint, a little way up the mountain above
  // the village: chapter 84. The boulders, the path and the roofs are ours.
  'cave-above-hogsmeade': [
    {
      d: 'M4 150 L18 112 L32 102 L42 64 L56 48 L68 16 L82 6 L96 28 L110 42 L120 76 L138 94 L156 146',
    },
    {
      d: 'M56 48 L62 62 L54 78 L62 88 M96 28 L88 40 L96 52 L90 64 M32 102 L44 110 M120 76 L112 86 L118 96',
    },
    { d: 'M68 16 L74 30 L70 40', role: 'soft' },
    {
      d: 'M68 146 L63 132 L68 120 L65 108 L74 97 L79 109 L86 119 L82 132 L88 146 Z',
      role: 'accent',
    },
    {
      d: 'M71 142 L69 130 L73 118 L71 107 M76 142 L75 128 L78 116 M82 142 L79 132',
      role: 'ambient',
    },
    {
      d: 'M90 146 L88 136 L98 128 L110 134 L114 146 Z M95 142 L98 135 L106 133',
    },
    { d: 'M44 146 L42 138 L50 132 L60 136 L64 146 Z M48 141 L53 137' },
    { d: 'M24 148 L44 146 H114 L138 149' },
    { d: 'M76 150 Q62 156 78 162 Q96 168 84 178', role: 'soft', dashed: true },
    {
      d: 'M10 184 V172 L22 160 L34 172 V184 M40 184 V176 L49 167 L58 176 V184 M102 184 V176 L111 167 L120 176 V184 M126 184 V172 L138 160 L150 172 V184',
    },
    {
      d: 'M28 166 V159 H32 V170 M144 166 V159 H148 V170 M19 184 V177 H25 V184 M135 184 V177 H141 V184',
      role: 'soft',
    },
    { d: 'M4 184 H156' },
    {
      d: 'M22 130 l6 -12 M32 132 l6 -12 M100 84 l-5 -12 M132 126 l-5 -12 M68 78 l4 -12',
      role: 'ambient',
    },
    shadow(80, 191, 64),
  ],
  // A girl by the greenhouses, where Bertha saw her, her long hair in tint:
  // chapter 87. Her looks are ours.
  'florence': [
    {
      d: 'M88 42 Q72 22 50 34 Q30 46 36 76 Q40 92 28 104 Q16 120 26 136 Q34 148 28 164 Q46 162 50 144 Q52 128 60 116 Q68 104 62 88 L70 66 L88 42',
      role: 'accent',
    },
    { d: 'M88 42 L90 58 L102 74 L91 78 V88 L82 100 L66 97' },
    { d: 'M80 62 L86 61 M80 86 L90 85', role: 'soft' },
    { d: 'M63 108 L62 124 M78 101 L82 120' },
    { d: 'M82 120 L72 138 L54 128 M82 120 L104 130 L116 180 M72 138 L74 182' },
    { d: 'M26 166 L22 182 M104 148 L98 182' },
    { d: 'M98 50 L124 22 L154 50 V182 M98 50 V62 M98 88 V122 M98 50 H154' },
    { d: 'M124 22 V182 M112 36 V50 M138 36 V50 M110 50 V140 M140 50 V182' },
    { d: 'M102 84 H154 M100 118 H154 M116 152 H154' },
    {
      d: 'M44 50 Q40 70 46 88 Q38 110 38 128 M58 42 Q50 62 54 84',
      role: 'soft',
    },
    {
      d: 'M128 72 l7 -12 M114 106 l6 -11 M144 140 l6 -12 M128 174 l6 -11',
      role: 'ambient',
    },
    { d: 'M14 182 H156', role: 'ambient' },
    shadow(80, 190, 60),
  ],
  // A woman lays her hand, in tint, on her husband's arm to stop him:
  // chapter 88. Her hair and his sleeve are ours.
  'mrs-diggory': [
    {
      d: 'M28 80 Q12 74 18 58 Q10 40 28 34 Q34 14 54 20 Q74 12 82 30 Q98 38 90 54 Q98 72 82 80',
    },
    { d: 'M28 80 L32 58 Q48 58 56 40 Q66 54 80 58 L82 80' },
    { d: 'M29 80 L32 94 L46 110 H64 L78 94 L81 80' },
    { d: 'M56 66 L52 82 L59 84' },
    { d: 'M46 110 V122 M64 110 V122' },
    { d: 'M46 120 L30 126 L55 148 L80 126 L64 120 M55 148 V184' },
    {
      d: 'M32 129 L12 138 L4 182 M78 129 L90 134 L104 144 M50 158 L70 170 L100 162',
    },
    {
      d: 'M104 144 L116 134 L132 126 L136 131 L126 138 L142 134 L144 140 L128 145 L143 144 L143 150 L128 152 L138 153 L136 158 L120 161 L100 162 Z',
      role: 'accent',
    },
    {
      d: 'M158 52 Q136 50 130 66 L108 76 Q98 82 98 100 L100 134 M104 170 L106 186 M158 80 L146 88 L134 72',
    },
    { d: 'M138 106 L142 126 M143 160 L146 186' },
    { d: 'M104 178 H145 M112 92 L110 128', role: 'soft' },
    {
      d: 'M28 44 Q36 42 40 32 M68 28 Q74 38 84 42 M28 66 L24 62',
      role: 'soft',
    },
    {
      d: 'M18 176 l6 -14 M30 178 l6 -14 M124 100 l6 -12 M150 120 l6 -12',
      role: 'ambient',
    },
    shadow(80, 194, 62),
  ],
  // The caretaker of Mr and Mrs Weasley's school days, out at night with a
  // lantern, its light in tint: chapter 88. The lantern and his looks are ours.
  'apollyon-pringle': [
    { d: 'M30 70 Q28 26 56 24 Q84 26 82 70' },
    {
      d: 'M30 58 L18 62 L24 72 L14 82 L26 86 L20 98 L36 98 M82 58 L94 62 L88 72 L98 82 L86 86 L92 98 L76 98',
    },
    { d: 'M30 70 L34 96 L46 118 L56 122 L66 118 L78 96 L82 70' },
    { d: 'M58 60 L48 86 L54 92 L62 88' },
    {
      d: 'M38 64 L50 68 M74 64 L64 68 M42 40 Q56 34 70 40 M44 48 Q56 43 68 48 M42 100 L48 94 M70 100 L66 94',
      role: 'soft',
    },
    { d: 'M46 118 L32 108 L28 128 L56 150 L84 128 L80 108 L66 118' },
    {
      d: 'M29 128 L12 138 L4 182 M83 128 L98 134 L112 92 M128 96 L112 158 L98 154 V182 M56 150 V182',
    },
    { d: 'M112 92 L110 80 L117 73 L130 76 L132 88 L128 96 Z M116 82 H130' },
    {
      d: 'M122 96 V108 M132 88 L138 108 M118 116 L124 108 H142 L148 116 Z M121 116 V146 M145 116 V146 M116 146 H150 V153 H116 Z',
    },
    {
      d: 'M133 141 Q123 135 133 122 Q143 135 133 141 M152 112 L157 108 M153 130 H159 M152 148 L157 152',
      role: 'accent',
    },
    {
      d: dots([
        [63, 160],
        [63, 172],
      ]),
    },
    { d: 'M18 174 l6 -14 M30 176 l6 -14 M42 176 l6 -14', role: 'ambient' },
    shadow(76, 190, 58),
  ],
  // The gamekeeper before Hagrid in a broad hat, the feather in it in tint:
  // chapter 88. The book gives only his trade, so the rest is ours.
  'ogg': [
    { d: 'M50 50 L54 26 L68 20 L80 26 L94 20 L106 28 L110 50' },
    {
      d: 'M50 50 L24 46 L8 60 L40 70 L80 74 L120 70 L152 60 L136 46 L110 50 L80 56 Z',
    },
    { d: 'M52 42 L80 48 L108 42', role: 'soft' },
    {
      d: 'M104 46 Q112 22 138 4 Q142 22 126 36 Q118 44 104 46 M108 42 Q120 26 134 12 M118 32 L118 24 M124 26 L132 24',
      role: 'accent',
    },
    { d: 'M52 73 L50 90 M108 73 L110 90 M81 76 L73 92 Q77 100 86 96' },
    {
      d: 'M50 82 L40 98 L50 106 L46 120 L60 122 L66 136 L80 128 L94 136 L100 122 L114 120 L110 106 L120 98 L110 82',
    },
    {
      d: 'M80 104 L70 101 L58 106 L52 116 L68 114 L80 108 L92 114 L108 116 L102 106 L90 101 Z',
    },
    {
      d: 'M46 120 L32 124 L28 144 L60 166 L80 146 L100 166 L132 144 L128 124 L114 120',
    },
    { d: 'M28 138 L14 146 L6 182 M132 138 L146 146 L154 182 M80 146 V184' },
    {
      d: 'M34 164 H52 V178 H34 Z M34 169 H52 M108 164 H126 V178 H108 Z M108 169 H126',
      role: 'soft',
    },
    {
      d: 'M30 62 l10 -7 M42 66 l8 -7 M18 176 l6 -13 M136 176 l6 -13 M76 120 l4 -6',
      role: 'ambient',
    },
    shadow(80, 190, 58),
  ],
} satisfies Record<string, Stroke[]>

/**
 * Winky among the elves of the kitchens, in a blouse, a skirt and a hat, in
 * tint, with holes for her ears: chapter 78. The hat's shape and the cut of
 * the clothes are ours.
 */
const WINKY_CLOTHES: Stroke[] = [
  { d: 'M44 82 Q43 96 52 108 L68 120 H92 L108 108 Q117 96 116 82' },
  {
    d: 'M39 52 Q28 46 20 20 L12 38 L4 36 Q4 72 37 72 M121 52 Q132 46 140 20 L148 38 L156 36 Q156 72 123 72',
  },
  { d: 'M16 46 Q22 58 33 62 M144 46 Q138 58 127 62', role: 'soft' },
  {
    d: 'M37 78 Q34 34 58 26 Q72 14 90 22 Q126 28 123 78 Q80 66 37 78 Z M37 78 L36 86 Q80 74 124 86 L123 78 M39 50 Q47 62 38 74 M121 50 Q113 62 122 74',
    role: 'accent',
  },
  { d: `${circle(80, 99, 13)} M80 86 L76 82 M80 86 L85 82` },
  { d: 'M58 94 V103 M102 94 V103 M58 26 Q66 36 82 34', role: 'soft' },
  { d: 'M70 120 V130 M90 120 V130' },
  {
    d: 'M70 130 L54 134 L40 164 L54 168 L58 156 M90 130 L106 134 L120 164 L106 168 L102 156',
  },
  {
    d: 'M70 130 L64 140 L80 144 L96 140 L90 130 M80 144 V162 M58 148 V162 H102 V148',
  },
  {
    d: 'M58 162 L46 184 H114 L102 162 M68 166 L64 184 M80 166 V184 M92 166 L96 184',
  },
  {
    d: 'M58 176 L54 180 M86 172 L90 176 M74 154 V157 M88 150 L92 155',
    role: 'ambient',
  },
  shadow(80, 192, 46),
]

/**
 * The real Moody asleep at the bottom of his own trunk, without his magical
 * eye, the trunk's locks in tint: chapter 92 and the fourth film.
 */
const MOODY_TRUNK: Stroke[] = [
  { d: 'M20 70 L30 14 H130 L140 70' },
  { d: 'M30 64 L38 22 H122 L130 64', role: 'soft' },
  { d: 'M10 70 H150 V154 H10 Z' },
  { d: 'M20 78 H140 V136 H20 Z' },
  { d: 'M40 128 L34 116 L42 114 L36 100 L48 100 L48 88 L60 92 L70 84 L78 92' },
  { d: 'M48 126 L52 108 L64 102 L80 104 L92 112 L90 124 L78 130 L58 130 Z' },
  {
    d: 'M62 112 Q67 116 72 113 M66 120 L80 116 L82 122 M56 114 L60 122',
    role: 'soft',
  },
  { d: 'M92 112 L112 100 L130 106 V130 H90' },
  { d: 'M110 110 L108 126 M120 108 L122 126', role: 'soft' },
  {
    d: `${circle(26, 143, 3)} ${circle(44, 143, 3)} ${circle(62, 143, 3)} ${circle(80, 143, 3)} ${circle(98, 143, 3)} ${circle(116, 143, 3)} ${circle(134, 143, 3)} M26 146 V150 M44 146 V150 M62 146 V150 M80 146 V150 M98 146 V150 M116 146 V150 M134 146 V150`,
    role: 'accent',
  },
  { d: 'M10 154 V172 H150 V154 M22 154 V172 M138 154 V172' },
  {
    d: 'M26 96 l6 -12 M92 94 l6 -10 M104 92 l5 -8 M50 46 l8 -14 M60 46 l8 -14',
    role: 'ambient',
  },
  shadow(80, 182, 66),
]

/**
 * Cedric's jersey folded on the grass with his wand laid on it, the collar in
 * tint as on his portrait: chapter 89 and the fourth film.
 */
const CEDRIC_LAID_DOWN: Stroke[] = [
  { d: 'M48 60 L30 68 L24 142 L136 142 L130 68 L112 60' },
  {
    d: 'M48 60 L58 52 L80 84 L102 52 L112 60 L80 102 Z M53 56 L80 93 L107 56',
    role: 'accent',
  },
  { d: 'M58 52 Q80 62 102 52' },
  { d: 'M24 142 L22 154 H138 L136 142 M22 154 L24 164 H136 L138 154' },
  {
    d: 'M44 64 L40 112 M116 64 L120 112 M40 112 L37 142 M120 128 L123 142',
    role: 'soft',
  },
  { d: 'M28 134 L30 138 L128 112 L140 106 L127 108 Z' },
  { d: 'M48 129 L49 133 M54 127 L55 131' },
  { d: 'M6 172 L10 160 L14 172 M146 172 L150 158 L154 172 M16 176 L20 168' },
  { d: 'M4 172 H24 M136 172 H156', role: 'ambient' },
  { d: 'M62 118 l6 -10 M94 102 l6 -10 M54 104 l5 -9', role: 'ambient' },
  shadow(80, 182, 56),
]

/**
 * Dobby at work in the kitchens, with a tea cosy for a hat, in tint, a tie on
 * his bare chest, shorts and odd socks: chapter 78. The cosy's loop, the
 * badges' places and the patterns of the socks are ours.
 */
const DOBBY_COSY: Stroke[] = [
  {
    d: 'M50 50 Q52 22 80 20 Q108 22 110 50 L112 58 Q80 48 48 58 Z M74 20 Q72 8 80 8 Q88 8 86 20',
    role: 'accent',
  },
  { d: 'M50 57 Q48 78 66 94 Q80 104 94 94 Q112 78 110 57' },
  {
    d: 'M49 62 Q34 50 14 52 Q22 86 54 80 M111 62 Q126 50 146 52 Q138 86 106 80',
  },
  { d: `${circle(67, 68, 9)} ${circle(93, 68, 9)}` },
  { d: 'M78 68 L76 84 Q80 90 84 84 L82 68' },
  {
    d: `${circle(66, 36, 4)} ${circle(82, 32, 4)} ${circle(96, 40, 4)}`,
    role: 'soft',
  },
  {
    d: 'M74 99 V104 Q62 105 58 112 Q50 124 40 134 L34 136 M40 134 L36 142 M40 134 L43 142 M64 116 Q56 130 44 138 M86 99 V104 Q98 105 102 112 Q110 124 120 134 L126 136 M120 134 L124 142 M120 134 L117 142 M96 116 Q104 130 116 138',
  },
  { d: 'M64 116 Q68 128 64 140 M96 116 Q92 128 96 140' },
  {
    d: 'M74 104 L80 108 L86 104 M77 108 H83 L82 113 L86 130 L80 137 L74 130 L78 113 Z',
  },
  { d: 'M63 140 H97 L102 156 H84 L80 149 L76 156 H58 Z' },
  {
    d: 'M63 156 V162 M73 156 V162 M61 162 H75 V177 Q74 187 64 187 H50 Q42 187 43 181 Q45 176 54 176 Q61 175 61 168 Z M87 156 V168 M97 156 V168 M85 168 H99 Q98 175 106 176 Q115 176 117 181 Q118 187 110 187 H95 Q86 187 86 178 Z',
  },
  {
    d: 'M61 167 H75 M61 172 H75 M56 176 L60 187 M49 177 L52 187 M92 175 V175.1 M95 181 V181.1 M103 180 V180.1 M110 182 V182.1',
  },
  { d: 'M24 58 Q34 62 42 74 M136 58 Q126 62 118 74', role: 'soft' },
  shadow(80, 194, 46),
]

/** Later stages of the drawings above and of earlier people's. */
export const GOBLET_HOGWARTS_STAGES: Redrawings = {
  // Mr Crouch has given her clothes, and she works at Hogwarts.
  'winky': [
    { episode: 8, chapter: 78, source: 'chapter', value: WINKY_CLOTHES },
  ],
  // The trunk is opened. He is back at the staff table, with his eye, for the
  // end of the book.
  'alastor-moody': [
    { episode: 8, chapter: 92, film: 4, untold: 'episode', value: MOODY_TRUNK },
    { episode: 8, chapter: 94, source: 'chapter', value: MOODY },
  ],
  // He is killed in the graveyard.
  'cedric-diggory': [
    {
      episode: 8,
      chapter: 89,
      film: 4,
      untold: 'episode',
      value: CEDRIC_LAID_DOWN,
    },
  ],
  // Harry tricks his master into freeing him, then finds him in the kitchens,
  // in the clothes that he now chooses.
  'dobby': [
    { episode: 8, chapter: 35, film: 2, untold: 'episode', value: DOBBY_SOCK },
    { episode: 8, chapter: 78, source: 'chapter', value: DOBBY_COSY },
  ],
}
