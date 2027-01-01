import { moved, type Redrawings } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

import { STAFF_DRAWINGS } from './hogwarts-staff'

/** A Beater's broom coming in from the left, and the club he has let go. */
const BRISTLES_IN =
  'M36 112 L31 110 L39 124 L41 119 M31 110 Q12 110 1 126 L10 128 L5 140 L15 138 L15 150 Q35 142 39 124 M29 118 L14 127 M33 124 L21 137'
const MIRROR = 'translate(160 0) scale(-1 1)'

/**
 * The third story's staff, students and classrooms (#2742), from the book as
 * the Harry Potter Wiki gives it. No frame of a film or of the show was viewed.
 * A chapter is the site's: book 3 starts at 36.
 */
export const AZKABAN_HOGWARTS_DRAWINGS = {
  // One boot and one wooden leg, its strap in tint: he retires to enjoy more
  // time with the limbs he has left, chapter 40. The wooden leg is ours.
  'professor-kettleburn': [
    { d: ellipse(50, 48, 21, 6) },
    { d: 'M29 48 L34 108 Q32 120 20 126 Q8 132 10 148 H74 V128 Q69 116 71 48' },
    { d: 'M10 148 V156 H46 L50 152 H56 V156 H76 V148 H74' },
    { d: 'M34 108 Q46 116 58 110 M28 120 Q40 128 50 120', role: 'soft' },
    { d: 'M50 54 V84 M44 62 H56 M44 72 H56 M44 82 H56', role: 'soft' },
    { d: ellipse(116, 42, 23, 7) },
    { d: 'M93 42 L100 98 Q116 106 132 98 L139 42' },
    { d: 'M102 100 L106 111 Q116 115 126 111 L130 100' },
    { d: 'M109 113 L111 152 Q116 157 121 152 L123 113' },
    {
      d: 'M94.5 58 Q102 63 109 64.5 M123 64.5 Q130 63 137 58 M96.5 72 Q102 76 109 77.5 M123 77.5 Q130 76 135.5 72 M109 61 H123 V81 H109 Z M116 66 V76',
      role: 'accent',
    },
    { d: 'M110 86 Q108 92 111 98 M116 122 V142', role: 'soft' },
    { d: 'M128 86 l-5 8 M133 84 l-5 10 M64 92 l-6 10', role: 'ambient' },
    shadow(80, 166, 62),
  ],
  // The short, squat knight of a painting, his sword in tint and far too big
  // for him, with his pony behind: chapter 41. The frame is ours.
  'sir-cadogan': [
    { d: 'M6 22 H154 V172 H6 Z' },
    { d: 'M16 32 H144 V162 H16 Z' },
    {
      d: 'M6 22 L16 32 M154 22 L144 32 M6 172 L16 162 M154 172 L144 162',
      role: 'soft',
    },
    { d: 'M50 84 V70 Q50 50 68 50 Q86 50 86 70 V84 Q68 92 50 84 Z' },
    { d: 'M50 68 H86 M50 74 H86 M68 74 V87' },
    {
      d: 'M50 86 Q36 86 35 101 Q41 107 48 101 M86 86 Q100 86 101 101 Q95 107 88 101',
    },
    { d: 'M48 101 Q44 118 52 128 H84 Q92 118 88 101 M68 92 V128' },
    {
      d: 'M52 128 L50 150 H42 V156 H64 L66 132 M84 128 L86 150 H94 V156 H72 L70 132',
    },
    {
      d: 'M25 110 L21 46 L26 37 L32 45 L36 109 M18 112 L43 109 M29 122 L30 130 M25 131 L35 130',
      role: 'accent',
    },
    {
      d: 'M36 104 L34 110 M47 106 L40 120 Q34 125 27 121 Q24 115 28 112 M99 104 L100 118 L90 120',
    },
    {
      d: 'M100 122 Q110 120 116 112 L121 90 L123 82 L128 89 L140 101 Q143 107 138 110 Q133 111 129 106 Q127 116 130 128 L130 156 H124 L122 140 Q112 145 105 140 V156 H98 V130',
    },
    {
      d: 'M121 90 Q113 92 116 98 Q109 101 113 106 Q106 109 109 115',
      role: 'soft',
    },
    {
      d: 'M20 156 H34 M52 138 l6 4 M78 138 l6 4 M112 124 l4 3 M118 131 l4 3',
      role: 'ambient',
    },
    shadow(80, 184, 60),
  ],
  // A chart for her subject: Arithmancy works with numbers, told here in rings,
  // and every row and column of the square, in tint, adds up to the same.
  // Chapter 47. What is on the chart is ours.
  'professor-vector': [
    ...moved(
      [
        { d: 'M16 14 H132 V124 L112 146 H16 Z' },
        { d: 'M132 124 Q120 128 112 124 Q116 136 112 146' },
        { d: 'M132 20 L140 22 V136 L122 156 H24 L22 146', role: 'soft' },
        {
          d: 'M24.5 24.5 H123.5 V123.5 H24.5 Z M57.5 24.5 V123.5 M90.5 24.5 V123.5 M24.5 57.5 H123.5 M24.5 90.5 H123.5',
          role: 'accent',
        },
        {
          d: [
            circle(41, 41, 2.6),
            circle(67, 48, 2.6),
            circle(81, 34, 2.6),
            circle(98, 50, 2.6),
            circle(107, 41, 2.6),
            circle(116, 32, 2.6),
            circle(34, 81, 2.6),
            circle(48, 67, 2.6),
            circle(65, 83, 2.6),
            circle(74, 74, 2.6),
            circle(83, 65, 2.6),
            circle(107, 74, 2.6),
            circle(32, 116, 2.6),
            circle(41, 107, 2.6),
            circle(50, 98, 2.6),
            circle(74, 107, 2.6),
            circle(100, 114, 2.6),
            circle(114, 100, 2.6),
          ].join(' '),
        },
        { d: 'M26 134 H98', role: 'soft' },
        { d: 'M128 150 l8 -9 M120 153 l6 -7', role: 'ambient' },
      ],
      'rotate(-6 80 90)',
    ),
    {
      d: 'M14 160 L146 154 L148 168 L16 175 Z M16 175 L17 180 L149 173 L148 168',
    },
    {
      d: 'M30 159.3 v8 M50 158.4 v5 M70 157.5 v8 M90 156.6 v5 M110 155.7 v8 M130 154.8 v5',
      role: 'soft',
    },
    shadow(82, 188, 60),
  ],
  // A hand closed on the Snitch, in tint, in the pouring rain: he catches it
  // in the match against Gryffindor, chapter 44.
  'cedric-diggory': [
    {
      d: 'M54 102 V86 Q54 78 60.5 78 Q67 78 67 86 Q67 75 73.5 75 Q80 75 80 85 Q80 75 86.5 75 Q93 75 93 86 Q93 79 99.5 79 Q106 79 106 88 V104 Q106 122 94 130 H66 Q54 122 54 102',
    },
    { d: 'M67 86 V97 M80 85 V98 M93 86 V102', role: 'soft' },
    { d: 'M54 102 Q68 94 84 100 Q92 106 84 112 Q70 110 62 116' },
    { d: 'M67.5 74 A15 15 0 1 1 92.5 74', role: 'accent' },
    {
      d: 'M66 62 Q52 62 44 54 L48 52 Q32 50 24 38 L30 38 Q20 32 16 22 Q50 22 68 56 M94 62 Q108 62 116 54 L112 52 Q128 50 136 38 L130 38 Q140 32 144 22 Q110 22 92 56',
    },
    { d: 'M36 32 Q50 38 60 52 M124 32 Q110 38 100 52', role: 'soft' },
    { d: 'M66 130 V140 M94 130 V140 M54 140 H106 V153 H54 Z' },
    { d: 'M56 153 L48 184 M104 153 L112 184 M72 158 L69 180 M90 158 L92 180' },
    {
      d: 'M34 76 l-6 18 M24 112 l-6 18 M40 124 l-6 18 M30 154 l-6 18 M132 72 l-6 18 M146 94 l-6 18 M128 116 l-6 18 M142 142 l-6 18 M80 14 l-5 15',
    },
    { d: 'M98 116 l5 -9 M92 124 l6 -10', role: 'ambient' },
  ],
  // The dish of small sausages, in tint, that Dumbledore offers him at
  // Christmas lunch, and a cracker beside it: chapter 46.
  'derek': [
    ...moved(
      [
        {
          d: 'M24 100 Q18 88 32 80 Q50 71 68 80 Q82 88 76 100 Q71 106 65 99 Q50 90 35 99 Q29 106 24 100 Z M84 100 Q78 88 92 80 Q110 71 128 80 Q142 88 136 100 Q131 106 125 99 Q110 90 95 99 Q89 106 84 100 Z M54 72 Q48 60 62 52 Q80 43 98 52 Q112 60 106 72 Q101 78 95 71 Q80 62 65 71 Q59 78 54 72 Z',
          role: 'accent',
        },
        {
          d: 'M26 102 l-3 5 M74 102 l3 5 M86 102 l-3 5 M134 102 l3 5 M54 74 l-6 2 M106 74 l6 2',
        },
        {
          d: 'M34 86 Q50 78 62 83 M94 86 Q110 78 122 83 M64 58 Q80 50 92 55',
          role: 'soft',
        },
        {
          d: 'M18 98 Q6 102 6 108 Q12 122 80 122 Q148 122 154 108 Q154 102 142 98',
        },
        { d: 'M6 108 Q14 131 52 133 H108 Q146 131 154 108' },
        {
          d: 'M44 42 q-6 -8 0 -16 q6 -8 0 -16 M80 38 q-6 -8 0 -16 q6 -8 0 -16 M116 42 q-6 -8 0 -16 q6 -8 0 -16',
          role: 'soft',
        },
      ],
      'translate(-3 26) scale(0.86)',
    ),
    ...moved(
      [
        {
          d: 'M53 149 L105 143 L107 159 L55 165 Z M53 149 L36 146 L43 158 L39 172 L55 165 M105 143 L120 136 L117 149 L124 162 L107 159',
        },
        { d: 'M65 147.5 L67 163.5 M93 144.5 L95 160.5', role: 'soft' },
      ],
      'translate(36 22) scale(0.92)',
    ),
    { d: 'M2 184 H158 M2 192 H158' },
    { d: 'M26 145 H106 M78 178 L136 173', role: 'ambient' },
  ],
  // The only girl on her team, flying, her robes in tint: chapter 48. Her long
  // hair is told in a later book, and gives nothing away.
  'cho-chang': [
    {
      d: 'M104 34 Q113 42 113 53 L120 65 L113 69 L115 75 L112 78 L113 84 Q110 92 97 90 L90 87',
    },
    {
      d: 'M104 34 Q92 20 74 28 Q48 36 14 24 Q26 36 40 39 Q24 46 8 44 Q22 56 42 54 Q28 64 14 66 Q36 74 56 68 Q46 78 36 82 Q62 86 78 74 Q88 66 88 54 Q98 48 104 34',
    },
    {
      d: 'M92 34 Q72 40 52 40 M88 44 Q70 54 54 54 M82 58 Q74 66 62 68',
      role: 'soft',
    },
    { d: 'M90 64 Q98 62 97 70 Q94 76 90 73' },
    { d: 'M80 74 L76 98 M99 91 L100 102' },
    {
      d: 'M76 94 Q88 106 102 98 L112 114 L124 128 L113 139 L98 126 L92 150 Q66 156 40 150 Q26 146 16 134 Q40 128 52 110 Q62 98 76 94 M64 110 Q58 130 42 142 M80 114 Q78 136 66 148',
      role: 'accent',
    },
    {
      d: 'M113 139 Q114 150 124 150 L134 144 Q137 136 131 131 L124 128 M120 141 L128 136',
    },
    {
      d: 'M92 155 L119 149 M136 145 L153 141 Q158 144 155 148 L134 153 L60 169 M62 154 L44 158 M60 169 L46 172',
    },
    {
      d: 'M44 158 L46 172 M44 158 Q24 156 4 170 L12 174 L6 180 L16 180 L14 188 Q34 184 46 172 M36 166 L18 174',
    },
    { d: 'M130 50 H150 M134 82 H154 M8 104 H28 M4 118 H18', role: 'soft' },
    { d: 'M84 132 l6 -10 M78 140 l6 -10', role: 'ambient' },
  ],
  // A captain with his broom in hand, his robes in tint, and his team in a line
  // behind him: chapter 48.
  'roger-davies': [
    { d: 'M52 44 V50 Q54 66 68 67 Q82 66 84 50 V44' },
    {
      d: 'M52 46 Q46 26 62 24 Q76 16 86 28 Q92 36 84 46 Q82 38 76 36 Q64 42 56 37 Q54 40 52 46 Z M69 46 L66 55 L70 56',
    },
    {
      d: 'M60 72 Q42 75 38 98 L30 170 H106 L99 98 Q95 75 76 72 L68 86 Z M68 86 V170 M52 108 L47 168 M86 108 L90 168',
      role: 'accent',
    },
    { d: 'M62 66 L60 72 M74 66 L76 72' },
    {
      d: 'M101 62 Q96 42 112 40 Q128 42 125 60 Q122 72 113 73 Q104 72 101 62 M100 54 Q112 54 117 48 Q120 54 126 54',
    },
    {
      d: 'M118 72 L119 76 Q131 80 133 97 L138 161 H105 M107 72 L106 76 Q100 77 96 81 M114 96 V157',
    },
    {
      d: 'M129 64 Q126 50 139 48 Q152 50 150 64 Q147 75 139.5 76 Q133 75 129 64 M128 60 Q138 60 142 54 Q145 59 151 60',
    },
    {
      d: 'M144 75 L145 79 Q153 83 154 98 L157 152 H138 M135 75 L134 79 L130 82 M145 98 V149',
    },
    {
      d: 'M36 112 L24 104 Q12 104 13 112 Q14 121 24 120 L34 127 M13 111 L24 110',
    },
    { d: 'M15 104 V68 M22 104 V68 M15 121 V176 H22 V121' },
    {
      d: 'M13 68 H24 V60 H13 Z M13 60 Q0 40 5 16 L11 22 L14 10 L19 20 L25 10 L27 22 L33 16 Q37 40 24 60 M16 56 L12 32 M21 56 L25 32',
    },
    { d: 'M88 136 l8 -13 M90 150 l9 -14', role: 'ambient' },
    shadow(86, 182, 66),
  ],
  // A player so big that his broom, in tint, bends under him: Lee Jordan says
  // he was picked for size, chapter 50. The bend is ours.
  'warrington': [
    {
      d: 'M108 42 Q101 30 109 21 Q119 12 129 20 Q134 26 132 32 L137 39 L132 41 L131 48 Q125 54 116 52',
    },
    {
      d: 'M108 42 Q113 39 113 31 Q121 30 129 20 M102 42 Q106 58 128 62 L132 54',
    },
    {
      d: 'M102 42 Q74 32 56 58 Q42 84 48 114 Q49 120 52 125 M129 60 Q140 78 132 100 M98 134 Q106 134 112 130',
    },
    { d: 'M88 60 Q70 78 86 98 Q98 112 113 122 M108 64 Q118 86 133 103' },
    {
      d: 'M113 122 Q110 132 120 136 Q132 138 137 126 Q140 110 133 103 Q121 107 113 122 M122 117 L133 124',
    },
    {
      d: 'M36 110 Q48 130 70 139 M100 142 Q108 141 115 136 M138 121 Q148 110 153 96 M32 116 Q46 138 68 147 M98 150 Q110 149 120 140 M138 131 Q153 116 159 99 M153 96 Q159 92 159 99',
      role: 'accent',
    },
    {
      d: 'M36 110 L32 116 M36 110 Q28 90 8 84 L11 93 L2 97 L10 104 L3 113 Q18 120 32 116 M28 107 L15 97 M26 112 L13 109',
    },
    {
      d: 'M70 132 Q86 124 98 134 Q106 146 97 158 L84 174 M64 152 Q76 153 80 151 L68 167 M68 167 L84 174 L79 184 L54 180 Q52 171 58 169 Z',
    },
    { d: 'M62 62 Q52 84 58 108 M72 106 Q68 116 70 124', role: 'soft' },
    { d: 'M50 84 l7 -12 M50 98 l8 -13 M53 112 l7 -12', role: 'ambient' },
    shadow(80, 194, 46),
  ],
  // A hand, its cuff in tint, that takes a Chaser by the head while the Quaffle
  // falls: he fouls Katie Bell in the final, chapter 50.
  'montague': [
    ...moved(
      [
        {
          d: 'M118 30 Q100 28 88 37 L60 46 Q52 50 55 57 Q60 61 68 57 L86 52 L58 65 Q51 71 57 77 Q64 79 71 73 L90 63 L68 83 Q63 90 69 94 Q76 96 82 89 L98 72 L88 93 Q86 101 93 103 Q99 102 103 93 L114 68 Q126 60 130 47',
        },
        { d: 'M115 24 L136 50 L148 40 L127 14 Z', role: 'accent' },
        { d: 'M129 15 L148 -8 Q166 4 172 26 L147 39 M148 -8 Q152 14 172 26' },
        {
          d: 'M53 54 Q42 62 41 78 L40 86 L28 102 L37 106 L35 112 L39 115 L38 122 Q42 130 62 125',
        },
        {
          d: 'M54 78 Q67 98 63 122 Q60 142 50 156 Q64 165 77 156 Q90 166 104 156 Q118 162 132 150 Q111 128 109 80',
        },
        { d: 'M80 102 Q84 126 77 156 M98 108 Q98 134 104 156', role: 'soft' },
        { d: 'M62 125 V132 M55 148 Q28 154 20 188 M122 156 Q136 164 142 188' },
        { d: circle(16, 138, 15) },
        { d: 'M2 133 Q16 141 30 133 M4 146 Q16 139 28 146' },
        { d: 'M8 116 V96 M18 115 V84', role: 'soft' },
        {
          d: 'M42 180 l7 -12 M52 180 l7 -12 M118 176 l7 -12 M152 18 l8 -6',
          role: 'ambient',
        },
      ],
      'translate(2 12) scale(0.9)',
    ),
    shadow(76, 188, 58),
  ],
  // Two brooms that run into each other, the blow in tint: he and the other
  // Beater both go for Harry, who slips away, chapter 50. The dropped club is
  // ours.
  'derrick': [
    { d: 'M36 112 L90 76 M41 119 L95 83 M90 76 Q97 76 95 83' },
    {
      d: 'M124 112 L90 89 M119 119 L84 95.5 M77 79 L72 75 Q64 74 66 82 L70 85',
    },
    { d: BRISTLES_IN },
    { d: BRISTLES_IN, transform: MIRROR },
    {
      d: 'M58 86 L36 80 L56 68 L44 46 L68 54 L80 26 L92 54 L116 46 L104 68 L124 80 L102 86',
      role: 'accent',
    },
    {
      d: 'M70 138 L100 148 Q117 156 113 166 Q108 176 92 168 L65 150 M67 134 L72 138 L66 152 L60 149 Z',
    },
    { d: 'M76 141 L72 154 M104 156 Q109 160 106 165', role: 'soft' },
    {
      d: 'M18 98 L34 87 M8 92 L22 82 M142 98 L126 87 M152 92 L138 82',
      role: 'soft',
    },
    { d: 'M86 158 l6 -9 M94 163 l6 -9', role: 'ambient' },
    shadow(80, 184, 60),
  ],
  // A Beater's club held high, the cuff in tint: he hits Alicia Spinnet with
  // it and says he took her for a Bludger, chapter 50.
  'bole': [
    { d: 'M84 92 L42 52 Q22 30 34 18 Q48 8 66 28 L101 76' },
    { d: 'M122 110 L128 118 L136 111 L130 103' },
    { d: 'M76 84 L93 65 M70 78 L87 57', role: 'soft' },
    {
      d: 'M84 92 Q78 84 86 78 L102 72 Q110 70 112 77 Q120 76 121 84 Q128 85 127 93 Q133 96 130 103 L120 112 Q112 124 100 118 Q86 112 84 92 Z',
    },
    {
      d: 'M112 77 L96 86 M121 84 L102 95 M127 93 L108 104 M84 92 Q92 88 96 86',
      role: 'soft',
    },
    { d: 'M98 118 L94 127 M115 116 L118 126' },
    { d: 'M84 128 L126 126 L128 142 L84 145 Z', role: 'accent' },
    {
      d: 'M88 145 Q80 164 78 188 M124 142 Q134 162 136 188 M104 150 Q100 168 101 186',
    },
    { d: 'M82 14 Q104 24 116 46 M94 6 Q118 18 130 42 M20 58 Q24 78 40 92' },
    { d: 'M40 24 Q46 20 52 26', role: 'soft' },
    {
      d: 'M44 42 l10 -10 M52 50 l10 -10 M122 168 l6 -10 M122 180 l7 -12',
      role: 'ambient',
    },
  ],
  // The teacher's desk and the cage, in tint, that Lockhart opens in his first
  // lesson: chapter 23. The blackboard behind is ours.
  'defence-classroom': [
    { d: 'M52 88 H10 V20 H150 V88 H128' },
    { d: 'M52 81 H17 V27 H143 V81 H128', role: 'soft' },
    {
      d: 'M56 112 V68 Q56 44 80 44 Q104 44 104 68 V112 Z M56 72 H80 M68 47.5 V112 M80 44 V112 M92 47.5 V72 M76 44 Q74 36 80 36 Q86 36 84 44',
      role: 'accent',
    },
    { d: 'M104 72 L124 66 V106 L104 112 M114 69 V109 M104 92 L124 86' },
    { d: 'M14 124 L28 108 H56 M108 110 L110 108 H132 L146 124 M14 124 H146' },
    { d: 'M14 124 V131 H146 V124 M22 131 V172 H138 V131' },
    { d: 'M30 138 H74 V164 H30 Z M86 138 H130 V164 H86 Z', role: 'soft' },
    { d: 'M28 118 L34 111 H50 L46 118 Z' },
    { d: 'M26 40 H46 M26 50 H42 M26 60 H48', role: 'ambient' },
    {
      d: 'M118 58 Q126 46 120 36 M126 60 Q142 52 134 40 M110 62 Q112 52 106 42',
    },
    { d: 'M62 158 l6 -10 M118 158 l6 -10', role: 'ambient' },
    shadow(80, 182, 64),
  ],
  // A small round table set for tea, a lamp under a scarf in tint and the
  // curtains closed: chapter 41.
  'divination-classroom': [
    { d: 'M12 150 V60 Q14 14 80 12 Q146 14 148 60 V150' },
    { d: 'M24 142 V62 Q28 26 80 24 Q132 26 136 62 V142' },
    {
      d: 'M40 40 Q44 84 36 140 M56 30 Q60 50 58 62 M58 88 Q58 96 54 104 M120 40 Q116 84 124 140 M104 30 Q100 50 102 62 M102 88 Q102 96 106 104',
      role: 'soft',
    },
    { d: 'M80 12 V43 M88 88 V92 Q80 98 72 92 V88' },
    {
      d: 'M70 46 Q80 40 90 46 L106 74 Q100 84 106 96 Q92 92 86 80 Q74 92 62 84 Q58 92 50 92 Q56 82 54 74 Z M80 46 Q80 64 86 80 M73 50 Q66 66 62 84',
      role: 'accent',
    },
    {
      d: 'M69 119.5 Q44 121 44 128 Q44 137 80 137 Q116 137 116 128 Q116 121 92 119.5',
    },
    {
      d: 'M44 128 L38 168 Q46 175 54 169 Q63 177 72 171 Q80 178 89 171 Q98 177 106 169 Q114 175 122 168 L116 128',
    },
    { d: 'M58 138 L54 166 M80 140 V170 M102 138 L106 166', role: 'soft' },
    {
      d: 'M70 112 H90 Q90 126 80 126 Q70 126 70 112 M90 114 Q97 113 96 118 Q94 122 88 121',
    },
    { d: 'M76 106 q-4 -5 0 -10 M84 106 q-4 -5 0 -10', role: 'soft' },
    {
      d: 'M38 152 Q32 148 20 149 Q6 150 6 162 Q6 174 20 175 H37 M122 152 Q128 148 140 149 Q154 150 154 162 Q154 174 140 175 H123 M6 161 Q20 168 37 163 M154 161 Q140 168 123 163',
    },
    { d: 'M106 156 l5 -12 M110 162 l5 -12 M142 172 l5 -6', role: 'ambient' },
    shadow(80, 186, 66),
  ],
} satisfies Record<string, Stroke[]>

const PORTRAIT = STAFF_DRAWINGS['fat-lady']

/**
 * Her own frame, the canvas slashed, in tint, and torn, and she is gone from
 * it: chapter 43.
 */
const SLASHED_PORTRAIT: Stroke[] = [
  ...PORTRAIT.slice(0, 3),
  {
    d: 'M116 34 Q92 74 42 110 Q62 64 116 34 Z M70.5 68 Q60 52 40 46 Q50 64 60.2 79.8 M73.8 84.3 Q94 106 118 124 Q106 94 85.5 73',
    role: 'accent',
  },
  {
    d: 'M32 128 L46 134 L42 146 L58 142 L66 154 L78 138 L90 150 L100 136 L112 146 L128 132',
  },
  {
    d: 'M58 142 Q50 156 58 166 Q66 164 66 154 M100 136 Q94 156 104 164 Q112 158 112 146',
  },
  {
    d: 'M36 158 l6 -10 M44 164 l6 -12 M74 162 l6 -12 M82 164 l5 -9 M118 160 l6 -12',
    role: 'ambient',
  },
  { d: 'M26 60 V120 M134 60 V120', role: 'soft' },
  { d: 'M40 50 l8 -14 M112 46 l8 -12 M116 54 l6 -10', role: 'ambient' },
  {
    d: 'M30 190 Q40 182 50 190 Q58 196 64 188 M96 192 Q106 184 114 190 L128 186',
  },
  shadow(80, 196, 56),
]

/** Their later stages, and those of earlier records in this group. */
export const AZKABAN_HOGWARTS_STAGES: Redrawings = {
  // Her canvas is slashed on Halloween, then the book tells that she is mended
  // and back at her post. Both are held in chapters alone: no page read says
  // whether the film shows her mended, and a film reader gets it all at once.
  'fat-lady': [
    { episode: 8, chapter: 43, source: 'chapter', value: SLASHED_PORTRAIT },
    { episode: 8, chapter: 49, source: 'chapter', value: PORTRAIT },
  ],
}
