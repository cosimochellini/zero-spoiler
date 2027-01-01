import type { Redrawings } from '~/data/art/stroke'
import { circle, dots, ellipse, shadow, star } from '~/lib/svg/primitives'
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
  // The big ginger cat on bandy legs, his face squashed flat and his
  // bottlebrush of a tail in tint: chapter 39.
  'crookshanks': [
    {
      d: 'M88 66 L84 42 L101 51 Q112 48 123 51 L140 42 L136 66 Q146 74 140 84 L146 92 L136 96 Q126 108 112 108 Q98 108 88 96 L78 92 L84 84 Q78 74 88 66',
    },
    { d: 'M89 50 L95 58 M135 50 L129 58', role: 'soft' },
    { d: 'M107 77 H117 L112 82 Z M112 82 V87 M106 91 Q112 86 118 91' },
    {
      d: 'M99 69 Q112 60 125 69 M104 73 Q112 68 120 73 M103 61 Q112 55 121 61',
      role: 'soft',
    },
    { d: 'M82 76 Q62 76 46 84 Q24 96 26 122' },
    {
      d: 'M26 122 Q8 140 20 158 L16 170 H36 Q42 152 54 138 M54 138 Q74 146 90 138',
    },
    { d: 'M48 148 Q44 160 50 170 H62 Q62 154 70 143' },
    {
      d: 'M90 138 Q76 152 86 162 L84 170 H102 Q104 152 110 142 Q124 150 116 162 L114 170 H132 Q144 138 132 102',
    },
    {
      d: 'M30 96 L18 92 L24 84 L8 78 L18 70 L4 60 L16 54 L6 42 L18 38 L12 24 L25 26 L26 11 L37 19 L46 8 L50 21 L63 20 L58 32 L68 40 L55 45 L60 56 L47 57 L52 68 L44 70 L52 81',
      role: 'accent',
    },
    {
      d: 'M100 114 l4 8 l4 -8 l4 8 l4 -8 l4 8 M50 98 q6 4 4 10 M62 92 q6 4 4 10 M40 112 q6 4 4 10',
      role: 'soft',
    },
    { d: 'M30 150 l6 -10 M70 126 l8 -10 M122 136 l5 -10', role: 'ambient' },
    shadow(78, 182, 62),
  ],
  // Tall hooded figures in ragged cloaks that hang clear of the ground, and
  // the cold that comes with them, in tint: chapter 40.
  'dementors': [
    {
      d: 'M80 12 Q52 18 52 52 Q52 68 62 78 Q80 90 98 78 Q108 68 108 52 Q108 18 80 12',
    },
    { d: 'M80 28 Q64 34 64 56 Q66 70 80 76 Q94 70 96 56 Q96 34 80 28' },
    {
      d: 'M68 48 L82 32 M66 60 L92 38 M70 68 L95 48 M78 73 L95 60',
      role: 'ambient',
    },
    {
      d: 'M58 74 Q38 88 36 124 L28 166 L38 156 L44 174 L54 158 L62 180 L72 160 L81 184 L90 160 L99 178 L107 157 L117 173 L122 155 L132 164 L124 124 Q122 88 102 74',
    },
    {
      d: 'M66 86 Q56 112 54 146 M76 90 Q72 120 74 150 M94 86 Q104 112 106 146 M85 92 Q90 120 88 148',
      role: 'soft',
    },
    {
      d: 'M40 92 Q40 64 24 62 Q8 66 10 90 Q2 108 2 148 L9 140 L14 154 L21 143 L27 152 M120 92 Q120 64 136 62 Q152 66 150 90 Q158 108 158 148 L151 140 L146 154 L139 143 L133 152',
    },
    {
      d: 'M33 90 Q33 74 24 73 Q16 76 17 90 Q22 98 28 97 M127 90 Q127 74 136 73 Q144 76 143 90 Q138 98 132 97',
      role: 'soft',
    },
    {
      d: 'M28 14 V34 M19 19 L37 29 M37 19 L19 29 M134 20 V40 M125 25 L143 35 M143 25 L125 35 M14 170 V184 M8 173 L20 181 M20 173 L8 181 M146 168 V182 M140 171 L152 179 M152 171 L140 179',
      role: 'accent',
    },
    { d: 'M19 88 L30 78 M130 88 L141 78', role: 'ambient' },
    shadow(80, 194, 48),
  ],
  // The hippogriff of Hagrid's first lesson, an eagle in front and a grey
  // horse behind, his folded wing in tint: chapter 41.
  'buckbeak': [
    {
      d: 'M98 54 Q94 28 114 22 Q130 20 134 34 Q150 36 148 54 Q140 46 132 50 Q128 58 122 60',
    },
    { d: 'M134 34 Q128 40 132 50 M100 40 L90 34 M98 48 L87 46 M105 28 L98 20' },
    { d: 'M122 60 Q134 78 126 98 Q124 110 118 118 M98 54 Q96 66 86 74' },
    {
      d: 'M118 118 L120 156 L131 166 M120 156 L120 169 M120 156 L110 166 M102 120 L100 154 L109 163 M100 154 L98 167 M100 154 L89 163',
    },
    {
      d: 'M98 92 Q94 72 72 68 Q42 64 10 42 Q14 58 28 66 Q20 68 16 67 Q26 80 42 84 Q38 88 34 88 Q50 104 76 106 Q96 106 98 92',
      role: 'accent',
    },
    { d: 'M30 60 Q56 76 84 80 M44 76 Q62 86 84 90', role: 'soft' },
    {
      d: 'M30 90 Q16 98 20 120 Q22 132 28 138 L20 154 L23 168 H36 L33 154 L46 136 Q54 128 56 122 Q80 130 102 120',
    },
    { d: 'M48 133 L54 152 L50 168 H62 L64 152 L62 125' },
    { d: 'M22 98 Q4 100 6 128 Q8 148 0 160 Q18 154 17 130 Q16 118 20 114' },
    {
      d: 'M108 66 q4 5 8 0 M106 78 q4 5 8 0 q4 5 8 0 M108 92 q4 5 8 0 M22 163 H35 M50 163 H62',
      role: 'soft',
    },
    { d: 'M28 124 l8 -12 M38 128 l8 -12 M72 120 l6 -8', role: 'ambient' },
    shadow(76, 182, 62),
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
  // The Order of Merlin he was given, a medal on its ribbon, the star in
  // tint: chapter 45. What it looks like is ours.
  'peter-pettigrew': [
    { d: 'M44 10 H116 V22 H44 Z' },
    { d: 'M50 22 L68 86 H92 L110 22' },
    { d: 'M62 22 L75 86 M98 22 L85 86', role: 'soft' },
    { d: 'M70 86 H90 V94 H70 Z' },
    { d: circle(80, 136, 42) },
    { d: 'M112 109 Q130 124 126 146 Q120 168 100 175' },
    { d: circle(80, 136, 35), role: 'soft' },
    { d: star(80, 134, 21, 9), role: 'accent' },
    {
      d: 'M58 150 Q66 164 78 165 M102 150 Q94 164 82 165 M60 154 L55 158 M65 159 L62 165 M100 154 L105 158 M95 159 L98 165',
    },
    {
      d: 'M56 34 l6 -8 M62 54 l8 -12 M60 120 l8 -10 M116 130 l5 -7',
      role: 'ambient',
    },
    shadow(82, 188, 46),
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
