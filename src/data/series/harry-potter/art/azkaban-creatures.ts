import type { Redrawings } from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The creatures and the last characters of the third story (#2743), from the
 * books' descriptions as the Harry Potter Wiki gives them. An animal is drawn
 * as itself. No frame of a film or of the show was viewed. A chapter is the
 * site's: book 3 starts at 36.
 */
export const AZKABAN_CREATURE_DRAWINGS = {
  // Neville's toad, sitting still for once, his warts in tint: chapter 6,
  // film 1, episode 2.
  'trevor': [
    {
      d: 'M32 104 Q34 88 44 84 Q42 62 58 60 Q70 60 74 74 H86 Q90 60 102 60 Q118 62 116 84 Q126 88 128 104',
    },
    { d: 'M32 104 Q56 118 80 118 Q104 118 128 104' },
    { d: 'M75 92 v2 M85 92 v2' },
    { d: 'M44 110 Q52 138 80 140 Q108 138 116 110', role: 'soft' },
    {
      d: 'M31 110 Q10 122 10 148 Q12 166 32 168 H44 M129 110 Q150 122 150 148 Q148 166 128 168 H116',
    },
    {
      d: 'M44 124 Q38 148 46 164 L34 176 M46 164 L46 179 M46 164 L58 176 M116 124 Q122 148 114 164 L126 176 M114 164 L114 179 M114 164 L102 176',
    },
    {
      d: 'M58 132 Q60 150 54 164 M102 132 Q100 150 106 164 M56 166 Q80 174 104 166',
    },
    {
      d: `${circle(24, 132, 4)} ${circle(30, 148, 3)} ${circle(136, 132, 4)} ${circle(130, 148, 3)} ${circle(44, 96, 3)} ${circle(116, 96, 3)} ${circle(20, 146, 2)} ${circle(140, 146, 2)}`,
      role: 'accent',
    },
    { d: 'M70 156 l8 -10 M82 158 l8 -10', role: 'ambient' },
    shadow(80, 186, 62),
  ],
  // Aunt Marge's bulldog and the saucer he has his tea from, his collar in
  // tint: chapter 37. The collar is ours.
  'ripper': [
    {
      d: 'M52 40 Q80 30 108 40 Q116 52 114 64 Q136 78 136 102 Q132 122 110 116 Q92 110 80 92 Q68 110 50 116 Q28 122 24 102 Q24 78 46 64 Q44 52 52 40',
    },
    {
      d: 'M52 40 Q40 32 31 38 L33 54 L45 56 M31 38 L45 49 M108 40 Q120 32 129 38 L127 54 L115 56 M129 38 L115 49',
    },
    { d: 'M67 66 Q80 58 93 66 Q92 77 80 78 Q68 77 67 66 Z M80 78 V92' },
    {
      d: 'M56 64 Q66 48 80 52 Q94 48 104 64 M68 41 Q80 47 92 41 M46 76 Q38 86 40 100 M114 76 Q122 86 120 100',
      role: 'soft',
    },
    {
      d: 'M60 113 Q80 126 100 113 M67 108 L70 100 L75 105 M93 108 L90 100 L85 105',
    },
    {
      d: `M36 118 Q80 150 124 118 M32 126 Q80 162 128 126 ${dots([
        [56, 135],
        [72, 140],
        [88, 140],
        [104, 135],
      ])}`,
      role: 'accent',
    },
    {
      d: 'M30 116 Q8 126 10 148 Q12 160 24 168 L20 176 H46 Q52 164 46 150 M130 116 Q152 126 150 148 Q148 160 136 168 L140 176 H114 Q108 164 114 150',
    },
    { d: 'M49 162 Q80 168 111 162' },
    {
      d: 'M29 176 V170 M37 176 V170 M123 176 V170 M131 176 V170',
      role: 'soft',
    },
    { d: `${ellipse(80, 178, 24, 6)} M64 182 Q80 192 96 182` },
    { d: 'M20 144 l8 -12 M132 144 l8 -12 M54 92 l7 -10', role: 'ambient' },
    shadow(80, 190, 66),
  ],
  // The cat’s flattened muzzle, tufted cheeks and glare (chapter 39).
  'crookshanks': [
    {
      d: 'M27 81L20 21L59 41L72 31L75 39L94 30L99 41L142 20L133 80L147 97L135 96L145 115L128 112L133 127L109 129L112 139L89 146L80 154L68 146L49 142L52 131L28 128L33 114L15 120L25 99L13 101ZM44 136L28 169M114 140L133 169',
    },
    {
      d: 'M38 69L69 82Q40 96 38 69ZM122 69L91 82Q120 96 122 69ZM52 76V84M108 76V84M71 94Q80 89 89 94L80 102ZM80 102V111Q68 120 57 108M80 111Q93 120 103 108M69 126Q80 121 91 126',
    },
    {
      d: 'M32 63L28 36L50 49M129 63L132 36L110 49M62 50L69 66M80 49V63M98 50L91 66',
      role: 'accent',
    },
    {
      d: 'M56 96L9 87M54 103L5 108M56 111L17 135M104 96L151 87M106 103L155 108M104 111L143 135',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // A folded hood and ragged cloak on the train (chapter 40).
  'dementors': [
    {
      d: 'M30 104C11 63 47 15 73 12Q118 12 133 80L126 105L96 127L86 145L70 133L40 120ZM35 110L10 137L5 174L28 152L34 168L47 142L69 164L65 147M123 108L148 132L155 175L134 152L126 169L112 145L91 168L95 140',
    },
    {
      d: 'M39 87Q42 51 77 40Q108 51 119 85L109 103L78 116L52 102ZM48 72Q69 47 86 53M67 102L86 109L105 95',
    },
    {
      d: 'M9 55H28M18 44V66M11 47L26 63M11 63L26 47M132 28H152M142 17V39M134 20L150 36M134 36L150 20',
      role: 'accent',
    },
    {
      d: 'M31 77Q35 40 62 29M90 26L114 50M53 119L79 131M95 121L113 112M22 135L15 153M139 135L146 153',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The hippogriff’s eagle head above his folded wings (chapter 41).
  'buckbeak': [
    {
      d: 'M26 137L19 128L38 89Q24 51 57 31L49 25L78 23L72 15Q119 19 123 61M106 99L96 120L102 117L84 150L76 136L64 153L57 132L42 140L47 109M35 101Q8 120 9 166L32 151L24 171L55 155M106 104Q145 106 151 161L130 149L139 170L104 150',
    },
    {
      d: 'M100 58C145 50 153 85 132 101Q132 80 110 86L87 97Q101 82 100 58ZM95 88L112 99L123 87M54 52L96 67M64 57Q68 87 90 65',
    },
    {
      d: 'M71 66a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M27 137L40 119M112 123L133 141M105 132L121 148',
      role: 'accent',
    },
    {
      d: 'M110 70L118 67M57 83L48 97M63 89L56 108M78 104L69 127M57 40L78 44',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // Lavender's rabbit as she would remember him, in the clover, his long ears
  // in tint: chapter 43. The clover is ours.
  'binky': [
    {
      d: 'M94 84 Q76 58 78 34 Q86 20 96 36 Q104 56 107 77 M107 77 Q106 46 120 28 Q132 24 130 44 Q128 62 120 78',
      role: 'accent',
    },
    { d: 'M98 74 Q86 54 86 40 M113 72 Q114 52 122 40', role: 'soft' },
    {
      d: 'M92 104 Q86 84 104 78 Q124 74 134 94 Q142 106 130 114 Q118 122 106 118',
    },
    { d: 'M135 97 Q131 100 135 103 M131 108 Q126 108 124 104' },
    { d: 'M126 102 L148 96 M126 105 L149 106', role: 'soft' },
    { d: 'M92 102 Q66 84 42 104 Q24 120 28 146 Q30 160 44 166' },
    {
      d: 'M44 166 H84 Q92 164 86 157 Q78 155 74 157 Q86 134 66 124 Q48 120 40 136',
    },
    {
      d: 'M108 119 Q114 138 108 156 Q122 154 124 166 H94 M96 134 Q100 148 94 158',
    },
    { d: 'M28 138 Q14 134 12 146 Q12 158 24 158 Q28 158 31 155' },
    {
      d: 'M140 168 V146 M140 146 Q128 146 130 138 Q136 134 140 142 Q138 130 146 130 Q152 134 144 142 Q154 140 154 148 Q148 154 140 146',
    },
    {
      d: 'M54 108 l8 -6 M46 120 l7 -7 M70 104 l8 -4 M58 146 l6 -9',
      role: 'ambient',
    },
    shadow(80, 178, 62),
  ],
  // A pocket watch whose hand has been twice right round, the turns in tint: a
  // day after what he saw, he was dead, chapter 41. The book does not say how
  // he looks, and the watch is ours.
  'bilius': [
    { d: circle(94, 122, 46) },
    { d: circle(94, 122, 39), role: 'soft' },
    {
      d: 'M94 108 A15 15 0 0 1 94 138 A18 18 0 0 1 94 102 A21.5 21.5 0 0 1 94 145 A24.6 24.6 0 0 1 87 97 M79 94 L87 97 L82 105',
      role: 'accent',
    },
    { d: 'M94 122 V92 M90 98 L94 91 L98 98 M94 122 L103 128' },
    { d: circle(94, 122, 3) },
    {
      d: 'M94 84 v4 M132 122 h-4 M94 160 v-4 M56 122 h4 M113 89 l-2 3.5 M127 103 l-3.5 2 M127 141 l-3.5 -2 M113 155 l-2 -3.5 M75 155 l2 -3.5 M61 141 l3.5 -2 M61 103 l3.5 2 M75 89 l2 3.5',
      role: 'soft',
    },
    { d: 'M88 76 V66 H100 V76 M85 66 H103 V58 H85 Z M91 58 V66 M97 58 V66' },
    { d: 'M86 58 Q78 40 94 38 Q110 40 102 58' },
    {
      d: 'M49 112 Q40 84 24 82 Q8 86 8 122 Q8 158 24 162 Q40 160 49 132 M44 122 Q42 94 26 91',
    },
    {
      d: `${ellipse(85, 35, 8, 4)} ${ellipse(72, 29, 7, 4)} ${ellipse(59, 25, 7, 4)} ${ellipse(46, 23, 7, 4)} ${ellipse(33, 24, 7, 4)} ${ellipse(20, 28, 7, 4)}`,
    },
    { d: 'M18 134 l10 -18 M20 146 l12 -22 M118 156 l10 -14', role: 'ambient' },
    shadow(84, 180, 60),
  ],
  // The plump schoolboy they remember and his Order of Merlin (chapter 45).
  'peter-pettigrew': [
    {
      d: 'M35 83L25 63L31 64L26 40L42 44L43 25L55 28Q68 11 94 24L108 18L111 30L132 36L126 47L136 52L125 80L116 55L102 60L90 47L70 60L67 51L45 64L38 86M37 78Q17 74 31 96L39 99C45 150 120 148 122 95Q141 74 124 78M39 96L37 78M123 78L122 95',
    },
    {
      d: 'M48 75L65 71M95 71L112 75M51 83Q58 76 65 84Q57 91 51 83ZM95 83Q101 76 109 83Q101 91 95 83ZM80 81L71 99L84 97M63 113Q79 105 96 113',
    },
    {
      d: 'M65 136L75 150H85L95 136M67 162a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M80 154L83 160L89 161L84 165L85 170L80 167L75 170L76 165L71 161L77 160Z',
      role: 'accent',
    },
    {
      d: 'M52 125L22 140L11 174M108 125L138 140L149 174M42 133L57 160L65 151M118 133L103 160L95 151',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The great lake between its banks, the line of the water in tint, two small
  // boats on it and the castle far off: chapter 6, film 1, episode 2.
  'hogwarts-lake': [
    {
      d: 'M0 62 L20 38 L32 50 L54 20 L78 54 L92 40 L104 52 M136 52 L146 42 L160 56',
      role: 'soft',
    },
    { d: 'M102 62 L108 52 H134 L140 62' },
    {
      d: 'M111 52 V40 L115 33 L119 40 V52 M119 44 H125 M125 52 V36 L129 28 L133 36 V52',
    },
    {
      d: 'M30 76 Q50 66 84 70 Q120 64 140 74 Q156 84 144 98 Q140 108 152 122 Q164 150 134 168 Q104 182 62 176 Q20 176 8 154 Q0 134 16 116 Q24 104 16 92 Q14 82 30 76 Z',
      role: 'accent',
    },
    {
      d: `M44 128 Q68 135 92 128 L83 144 H54 Z ${circle(59, 117, 3.5)} ${circle(76, 117, 3.5)} M52 130 Q52 122 59 122 Q66 122 67 132 M69 132 Q70 122 76 122 Q83 122 83 130`,
    },
    {
      d: 'M100 97 Q113 101 126 97 L121 106 H105 Z M108 98 q0 -6 3 -6 t3 7 q0 -7 3 -7 t3 6',
    },
    {
      d: 'M42 138 Q34 144 30 152 M94 138 Q102 144 106 152 M56 150 H80',
      role: 'soft',
    },
    {
      d: 'M36 88 q8 -4 16 0 t16 0 M34 104 q8 -4 16 0 M112 126 q8 -4 16 0 M112 160 q8 -4 16 0 M28 164 q8 -4 16 0 t16 0',
      role: 'ambient',
    },
    { d: 'M46 44 l8 -12 M56 50 l8 -12 M16 54 l6 -8', role: 'ambient' },
    { d: 'M2 184 q4 -6 9 0 M144 182 q5 -7 11 0 M134 188 q3 -4 7 0' },
  ],
} satisfies Record<string, Stroke[]>

/**
 * The stake with nobody tied to it, the slack tether and its empty loop in
 * tint, beside the pumpkins: chapter 51, film 3.
 */
const EMPTY_TETHER: Stroke[] = [
  { d: 'M88 126 V34 L92 26 H106 L110 34 V126 M88 34 H110 M102 34 V122' },
  {
    d: 'M86 52 H112 M86 59 H112 M88 56 Q58 70 62 104 Q66 132 44 136 Q12 138 10 156 Q12 172 42 172 Q74 172 76 156 Q74 142 44 136 M44 136 L54 128 M44 136 L38 126',
    role: 'accent',
  },
  {
    d: 'M116 104 Q114 88 132 90 Q136 86 142 90 Q158 90 156 108 Q156 124 142 124 H130 Q116 122 116 104 M136 90 Q134 80 142 78',
  },
  { d: 'M130 91 Q122 108 130 124 M143 91 Q151 108 142 124', role: 'soft' },
  {
    d: 'M92 164 Q88 144 108 144 Q117 138 126 144 Q148 144 146 164 Q144 180 130 180 H108 Q94 180 92 164 M116 142 Q114 132 124 130',
  },
  { d: 'M108 145 Q98 162 108 180 M127 145 Q138 162 129 180', role: 'soft' },
  {
    d: 'M6 118 Q10 104 24 108 Q22 122 6 118 M6 118 L18 112 M24 108 Q36 98 46 104',
  },
  { d: 'M0 134 Q10 130 20 134 M80 132 H112 M66 180 H80', role: 'ambient' },
  { d: 'M92 72 l7 -12 M92 96 l7 -12 M92 118 l7 -12', role: 'ambient' },
  shadow(80, 190, 66),
]

/**
 * The hippogriff free, his wings in tint against the moon: chapter 56, film 3.
 */
const HIPPOGRIFF_ALOFT: Stroke[] = [
  {
    d: 'M108 86 Q104 64 120 59 Q134 57 138 70 Q153 72 152 88 Q144 81 137 85 Q133 93 127 95',
  },
  { d: 'M138 70 Q133 76 137 85 M109 72 L101 68 M113 63 L106 57' },
  { d: 'M127 95 Q134 112 120 126 Q112 132 104 132 Q84 142 64 140' },
  {
    d: 'M122 124 L140 130 L136 144 L144 150 M136 144 L135 154 M136 144 L127 150 M106 132 L120 144 L114 156 L122 163 M114 156 L112 166 M114 156 L104 161',
  },
  {
    d: 'M92 104 Q84 62 50 34 Q32 18 8 12 Q10 28 22 36 Q12 38 8 37 Q16 54 32 58 Q24 62 19 62 Q32 80 50 82 Q46 88 42 88 Q56 106 78 112 M100 88 Q98 46 122 8 Q98 14 86 42 Q82 50 82 62',
    role: 'accent',
  },
  {
    d: 'M28 30 Q62 52 80 96 M38 54 Q58 66 74 98 M104 30 Q92 50 92 74',
    role: 'soft',
  },
  { d: 'M66 110 Q46 108 38 122 Q34 132 38 142' },
  {
    d: 'M44 142 Q42 156 28 164 L20 180 L31 186 L41 171 Q62 162 70 141 M26 168 L37 174',
  },
  { d: 'M38 142 Q26 148 12 148 L0 158 L7 167 L18 158 L31 158 M7 152 L13 161' },
  { d: 'M38 122 Q22 106 10 114 Q7 117 4 115 Q4 131 16 132 Q26 130 35 132' },
  { d: `${circle(144, 24, 13)} M144 17 q5 1 5 6`, role: 'soft' },
  { d: 'M114 98 q4 5 8 0 M106 108 q4 5 8 0 q4 5 8 0', role: 'soft' },
  { d: 'M50 130 l8 -10 M62 132 l8 -10 M78 130 l6 -8', role: 'ambient' },
]

/**
 * The rat just before he is forced back into his own shape, up on its hind
 * legs and thin, a toe short on one front paw, its bare tail in tint: chapter
 * 54, film 3.
 */
const RAT_UPRIGHT: Stroke[] = [
  {
    d: 'M80 66 Q82 48 98 44 Q108 44 116 52 L138 66 Q144 72 136 77 L116 84 Q108 88 102 86',
  },
  { d: 'M84 54 Q66 48 70 28 L78 34 L82 24 Q98 28 96 44' },
  { d: 'M98 43 Q100 30 110 30 Q118 36 112 48' },
  { d: 'M80 66 Q76 82 64 96 Q44 116 46 146 Q48 164 62 172' },
  { d: 'M104 87 Q116 106 110 132 Q110 146 104 156' },
  {
    d: 'M90 106 Q104 118 120 112 L133 104 M120 112 L130 122 M109 96 Q118 98 124 92 L133 84 M124 92 L139 94',
  },
  { d: 'M62 172 H112 Q118 166 108 163 L96 162 Q106 140 86 132 Q66 132 62 152' },
  {
    d: 'M47 156 Q20 166 12 142 Q6 112 22 96 Q36 84 40 98 Q40 110 30 108',
    role: 'accent',
  },
  { d: 'M128 72 L148 60 M130 74 L152 72 M128 77 L148 84', role: 'soft' },
  {
    d: 'M92 116 Q102 120 110 116 M90 124 Q102 128 110 124 M70 102 l-6 8 M62 114 l-5 9 M58 128 l-3 9',
    role: 'soft',
  },
  { d: 'M78 96 l6 -10 M74 112 l8 -12 M76 152 l8 -10', role: 'ambient' },
  shadow(80, 184, 52),
]

/** Their later stages, and those of earlier records in this group. */
export const AZKABAN_CREATURE_STAGES: Redrawings = {
  // The rat is forced back into the shape of a man.
  'scabbers': [
    { episode: 8, chapter: 54, film: 3, untold: 'episode', value: RAT_UPRIGHT },
  ],
  // The axe is heard from the path, and later he turns out to have got away.
  // The film tells both, so its viewer gets the second.
  'buckbeak': [
    {
      episode: 8,
      chapter: 51,
      film: 3,
      untold: 'episode',
      value: EMPTY_TETHER,
    },
    {
      episode: 8,
      chapter: 56,
      film: 3,
      untold: 'episode',
      value: HIPPOGRIFF_ALOFT,
    },
  ],
  // He is forced back into his own shape.
  'peter-pettigrew': [
    { episode: 8, chapter: 54, film: 3, untold: 'episode', value: RAT_UPRIGHT },
  ],
}
