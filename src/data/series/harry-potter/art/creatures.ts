import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The creatures and the last characters of the second story (#2686), from the
 * books' descriptions as the Harry Potter Wiki gives them. An animal is drawn
 * as itself. No frame of a film or of the show was viewed. A chapter is the
 * site's: book 2 starts at 18.
 */
export const CREATURE_DRAWINGS = {
  // Ron's fat grey rat, fast asleep, its tail in tint: chapter 6.
  'scabbers': [
    {
      d: 'M44 148 Q18 142 22 116 Q28 84 66 76 Q104 70 122 96 Q134 112 142 124 Q146 130 140 134 Q128 146 110 146 Z',
    },
    { d: 'M100 92 Q94 74 106 70 Q120 72 118 88 M110 82 Q108 76 104 78' },
    { d: 'M86 88 Q82 74 92 72 Q100 72 100 84' },
    { d: 'M140 124 q5 0 4 5' },
    {
      d: 'M126 130 L146 138 M124 134 L140 144 M128 126 L150 130',
      role: 'soft',
    },
    {
      d: 'M26 134 Q2 142 6 160 Q12 174 50 168 Q88 162 112 168 Q130 172 138 164',
      role: 'accent',
    },
    {
      d: 'M98 146 Q100 136 112 138 Q120 142 116 147 M58 148 Q58 132 76 132 Q88 136 86 148',
    },
    {
      d: 'M40 104 q8 -8 14 -10 M36 120 q6 -6 12 -8 M62 98 q8 -4 14 -4 M52 124 q8 -6 14 -6',
      role: 'soft',
    },
    { d: 'M142 108 q8 -4 6 -12 M152 112 q8 -8 4 -20' },
    { d: 'M34 138 l6 -8 M92 118 l8 -8', role: 'ambient' },
    shadow(80, 182, 58),
  ],
  // The scrawny cat on watch, her tail in tint: chapter 8.
  'mrs-norris': [
    {
      d: 'M52 66 L48 34 L66 50 Q80 46 94 50 L112 34 L108 66 Q108 86 92 94 L80 98 L68 94 Q52 86 52 66 Z',
    },
    { d: 'M54 44 L60 54 M106 44 L100 54', role: 'soft' },
    { d: 'M76 78 L84 78 L80 83 Z' },
    {
      d: 'M64 80 L38 74 M64 85 L38 88 M96 80 L122 74 M96 85 L122 88',
      role: 'soft',
    },
    {
      d: 'M66 94 Q54 118 54 142 Q52 160 46 176 H70 M94 94 Q106 118 106 142 Q110 160 112 176 H90',
    },
    { d: 'M70 176 V138 M90 176 V138 M80 140 V172' },
    {
      d: 'M62 112 Q68 116 74 113 M60 122 Q67 126 73 123 M60 132 Q66 136 72 133 M98 112 Q92 116 86 113 M100 122 Q93 126 87 123 M100 132 Q94 136 88 133',
    },
    {
      d: 'M110 168 Q138 170 140 144 Q140 124 128 116 Q120 106 132 98 M118 160 Q130 158 131 144 Q130 130 120 122',
      role: 'accent',
    },
    {
      d: 'M52 176 V170 M60 176 V170 M100 176 V170 M106 176 V170',
      role: 'soft',
    },
    { d: 'M62 64 l6 -9 M92 62 l6 -9', role: 'ambient' },
    shadow(82, 186, 48),
  ],
  // The huge boarhound that licks Ron's ears, his tongue in tint: chapter 8.
  'fang': [
    { d: 'M50 44 Q62 26 82 26 Q102 26 114 44' },
    {
      d: 'M50 44 Q32 42 24 64 Q20 88 32 98 Q44 94 50 74 M114 44 Q132 42 140 64 Q144 88 132 98 Q120 94 114 74',
    },
    {
      d: 'M50 44 Q46 66 54 84 Q50 104 60 114 Q72 120 82 112 Q92 120 104 114 Q114 104 110 84 Q118 66 114 44',
    },
    { d: 'M70 84 Q82 76 94 84 Q94 94 82 98 Q70 94 70 84 Z M82 98 V112' },
    { d: 'M74 117 V136 Q82 148 90 136 V117 M82 120 V134', role: 'accent' },
    { d: 'M76 40 Q82 44 88 40 M78 34 Q82 37 86 34', role: 'soft' },
    { d: 'M56 112 Q34 130 26 190 M108 112 Q130 130 138 190' },
    { d: 'M58 130 Q82 156 106 130' },
    { d: 'M62 160 V190 M102 160 V190', role: 'soft' },
    {
      d: dots([
        [62, 100],
        [66, 106],
        [102, 100],
        [98, 106],
      ]),
    },
    { d: 'M30 72 l5 -12 M130 72 l5 -12 M40 176 l8 -14', role: 'ambient' },
  ],
  // The snowy owl on the perch of her cage, the owl in tint: chapter 20. A
  // plain cage: what happens to it is for the log to tell.
  'hedwig': [
    { d: 'M24 168 V78 Q26 24 80 22 Q134 24 136 78 V168 Z' },
    { d: 'M80 22 V14 M72 8 Q72 0 80 0 Q88 0 88 8 Q88 14 80 14 Q72 14 72 8' },
    { d: 'M40 44 V168 M120 44 V168 M24 92 H42 M118 92 H136', role: 'soft' },
    {
      d: 'M56 80 Q54 48 80 46 Q106 48 104 80 Q116 104 108 130 Q100 150 80 152 Q60 150 52 130 Q44 104 56 80',
      role: 'accent',
    },
    {
      d: 'M60 66 Q66 56 80 66 Q94 56 100 66 Q102 82 90 86 Q82 88 80 80 Q78 88 70 86 Q58 82 60 66',
    },
    { d: 'M77 76 L80 86 L83 76' },
    { d: 'M54 92 Q62 120 58 142 M106 92 Q98 120 102 142' },
    {
      d: 'M72 104 q4 5 8 0 q4 5 8 0 M68 116 q4 5 8 0 M84 116 q4 5 8 0 M72 128 q4 5 8 0 q4 5 8 0',
      role: 'soft',
    },
    { d: 'M38 154 H122 M70 152 V158 M76 152 V158 M84 152 V158 M90 152 V158' },
    { d: 'M30 72 l6 -14 M62 58 l6 -6', role: 'ambient' },
    shadow(80, 180, 58),
  ],
  // The ancient owl, known to collapse on a delivery: chapter 20. The letter,
  // in tint, is chapter 21's, and the pose is ours.
  'errol': [
    {
      d: 'M36 118 Q34 96 54 92 Q66 92 72 102 Q104 92 126 112 Q134 130 120 144 Q96 158 70 144 Q58 150 46 144 Q36 136 36 118',
    },
    {
      d: 'M44 108 Q52 102 58 110 Q64 120 56 126 Q46 128 42 120 M50 116 L40 112',
    },
    {
      d: 'M78 106 Q68 76 82 50 Q88 58 90 68 Q96 54 104 48 Q106 62 102 74 Q112 66 120 66 Q118 86 104 104',
    },
    { d: 'M70 144 Q62 164 42 176 Q44 164 40 160 Q52 154 58 148' },
    {
      d: 'M112 112 L124 92 M124 92 L118 88 M124 92 L126 84 M124 92 L132 92 M122 118 L138 102 M138 102 L134 96 M138 102 L142 94 M138 102 L146 104',
    },
    { d: 'M124 132 L148 128 M126 138 L150 142 M120 144 L142 154' },
    { d: 'M82 120 q4 5 8 0 q4 5 8 0 M78 132 q4 5 8 0 q4 5 8 0', role: 'soft' },
    { d: 'M8 84 L36 76 L42 98 L14 106 Z M8 84 L28 92 L36 76', role: 'accent' },
    {
      d: 'M26 48 Q32 40 30 30 Q22 36 26 48 M140 56 Q148 50 148 40 Q138 44 140 56 M58 62 Q62 52 56 44 Q52 54 58 62',
    },
    { d: 'M88 76 l5 -12 M104 136 l8 -8', role: 'ambient' },
    shadow(86, 182, 58),
  ],
  // The sick old bird on his golden perch as he catches fire, the flames in
  // tint: chapter 29.
  'fawkes': [
    {
      d: 'M34 134 H126 M80 134 V178 M58 186 Q60 178 80 178 Q100 178 102 186 Z',
    },
    { d: 'M34 128 V140 M126 128 V140' },
    {
      d: 'M72 130 Q56 118 62 96 Q66 84 70 76 Q66 62 78 58 Q90 56 92 68 Q92 78 88 84 Q102 98 96 118 Q92 128 86 130',
    },
    { d: 'M92 64 L104 70 L92 74' },
    { d: 'M76 58 L72 48 M80 57 L82 46' },
    { d: 'M78 96 Q70 108 76 120 M86 100 Q90 110 86 120', role: 'soft' },
    { d: 'M76 130 V138 M84 130 V138 M70 136 L62 158 M74 138 L72 152' },
    {
      d: 'M48 126 Q28 106 42 82 Q46 92 52 90 Q44 62 62 40 Q62 52 68 54 Q68 28 90 12 Q88 34 102 46 Q106 40 106 34 Q124 58 112 82 Q120 80 122 74 Q132 104 112 126',
      role: 'accent',
    },
    { d: 'M52 160 Q56 152 50 148 M108 158 Q104 150 110 146' },
    {
      d: dots([
        [32, 60],
        [126, 48],
        [44, 34],
        [118, 24],
      ]),
    },
    { d: 'M76 166 l5 -10 M46 110 l5 -10', role: 'ambient' },
    shadow(80, 194, 40),
  ],
  // The schoolboy in the diary’s memory (chapter 30).
  'tom-riddle': [
    {
      d: 'M43 83C31 51 55 19 83 23C108 9 142 37 124 81L115 62L108 54Q84 66 66 56L78 44Q53 49 43 83Z',
    },
    {
      d: 'M43 80Q29 68 34 93L46 102L52 116L77 133L100 124L116 106L118 95Q131 91 130 75L121 81M44 76L46 102M120 74L118 95',
    },
    {
      d: 'M50 73Q58 67 73 74M89 73Q102 65 112 70M51 81L71 82Q61 91 51 81ZM91 80L109 77Q100 87 91 80ZM79 83L73 100L82 100M65 110Q77 115 93 107',
    },
    {
      d: 'M62 123L58 136L80 150L102 130L101 123M58 136L47 143L64 169L80 150L94 160M47 143L15 153L8 175M35 148L48 172M77 156L74 175M82 156L85 175',
    },
    {
      d: 'M96 132L132 120L146 160L108 175ZM101 132L113 171M105 136L129 128L139 157L112 167',
      role: 'accent',
    },
    { d: 'M68 35Q82 35 91 29M83 47Q102 50 112 35M112 43L119 53', role: 'soft' },
    shadow(80, 188, 46),
  ],
  // A hat and coat on their pegs: a Muggle his son is named for, chapter 30.
  // The story does not say how he looks, so both are ours.
  'tom-riddles-father': [
    { d: 'M20 26 H140 V38 H20 Z' },
    { d: 'M52 38 V46 Q52 52 58 50 M108 38 V46 Q108 52 114 50' },
    {
      d: 'M30 76 Q52 86 76 76 M30 76 Q24 72 30 68 Q36 68 38 70 Q36 50 46 50 Q52 56 58 50 Q70 50 68 70 Q72 66 76 68 Q82 72 76 76',
    },
    { d: 'M38 70 Q53 78 68 70 M37 63 Q53 71 69 63', role: 'accent' },
    {
      d: 'M108 52 Q94 56 86 66 L78 128 L90 132 M108 52 Q122 56 130 66 L138 128 L126 132',
    },
    { d: 'M92 80 L86 180 H130 L124 80' },
    { d: 'M100 54 L108 84 L116 54 M108 84 V180' },
    { d: 'M100 54 L92 70 L102 78 M116 54 L124 70 L114 78' },
    {
      d: `${dots([
        [102, 98],
        [102, 116],
        [102, 134],
      ])} M90 142 H100 M116 142 H126`,
      role: 'soft',
    },
    { d: 'M94 168 l6 -12 M116 166 l6 -12 M44 62 l5 -6', role: 'ambient' },
    shadow(98, 190, 44),
  ],
  // An old portrait frame with nobody in it, its oval in tint: only a middle
  // name tells of him, chapter 30. The frame is ours.
  'marvolo': [
    { d: 'M28 32 H132 V172 H28 Z' },
    { d: 'M38 42 H122 V162 H38 Z', role: 'soft' },
    {
      d: `${ellipse(80, 102, 34, 48)} ${ellipse(80, 102, 29, 43)}`,
      role: 'accent',
    },
    {
      d: 'M28 32 Q20 24 30 20 Q40 22 38 32 M132 32 Q140 24 130 20 Q120 22 122 32 M28 172 Q20 180 30 184 Q40 182 38 172 M132 172 Q140 180 130 184 Q120 182 122 172',
    },
    { d: 'M62 32 Q66 20 80 20 Q94 20 98 32 M80 20 V12' },
    { d: 'M80 12 L60 4 M80 12 L100 4' },
    {
      d: 'M122 42 L102 62 M122 62 Q114 60 112 52 Q104 50 102 42 M122 74 Q110 70 106 58 Q94 54 90 42',
      role: 'soft',
    },
    { d: 'M68 176 H92 V182 H68 Z' },
    { d: 'M62 96 l10 -18 M70 104 l12 -22', role: 'ambient' },
    shadow(80, 194, 44),
  ],
  // The spider as big as a small elephant, at the heart of the web, the web's
  // threads in tint: chapter 32.
  'aragog': [
    {
      d: 'M80 2 V40 M12 20 L50 62 M148 20 L110 62 M2 112 L24 114 M158 112 L136 114 M28 30 Q54 40 80 20 Q106 40 132 30 M8 70 Q20 48 28 38 M152 70 Q140 48 132 38',
      role: 'accent',
    },
    { d: 'M48 84 Q46 52 80 48 Q114 52 112 84 Q110 108 80 110 Q50 108 48 84' },
    { d: 'M58 104 Q58 130 80 132 Q102 130 102 104' },
    { d: 'M72 130 Q66 140 72 148 L78 140 M88 130 Q94 140 88 148 L82 140' },
    {
      d: 'M56 104 L30 78 L14 106 L8 142 M58 112 L32 98 L24 136 L22 166 M62 120 L44 122 L40 156 L46 182 M104 104 L130 78 L146 106 L152 142 M102 112 L128 98 L136 136 L138 166 M98 120 L116 122 L120 156 L114 182 M66 126 L58 142 L62 170 L72 184 M94 126 L102 142 L98 170 L88 184',
    },
    {
      d: 'M64 66 Q80 58 96 66 M60 78 Q80 70 100 78 M62 92 Q80 84 98 92',
      role: 'soft',
    },
    {
      d: 'M30 78 L26 72 M130 78 L134 72 M44 122 L38 118 M116 122 L122 118 M20 100 L14 98 M140 100 L146 98',
      role: 'soft',
    },
    { d: 'M58 74 l6 -10 M70 104 l6 -8', role: 'ambient' },
    shadow(80, 192, 62),
  ],
  // A spider on her thread over a full cradle of eggs, the eggs in tint: the
  // mate Hagrid found for Aragog, chapter 32. The eggs are ours.
  'mosag': [
    { d: 'M80 2 V34' },
    { d: 'M62 52 Q62 34 80 34 Q98 34 98 52 Q98 68 80 70 Q62 68 62 52' },
    { d: 'M68 67 Q68 84 80 86 Q92 84 92 67' },
    {
      d: 'M66 70 L46 54 L30 72 L28 92 M68 76 L48 72 L40 92 L44 108 M72 82 L60 90 L58 108 M94 70 L114 54 L130 72 L132 92 M92 76 L112 72 L120 92 L116 108 M88 82 L100 90 L102 108 M64 58 L44 36 L26 42 M96 58 L116 36 L134 42',
    },
    { d: 'M72 46 Q80 42 88 46 M70 56 Q80 52 90 56', role: 'soft' },
    {
      d: `${circle(58, 144, 12)} ${circle(82, 138, 12)} ${circle(105, 145, 12)} ${circle(70, 163, 12)} ${circle(94, 163, 12)}`,
      role: 'accent',
    },
    { d: 'M26 124 Q36 186 80 188 Q124 186 134 124' },
    {
      d: 'M26 124 L4 108 M134 124 L156 108 M30 142 L6 148 M130 142 L154 148 M44 170 L28 188 M116 170 L132 188',
    },
    {
      d: 'M34 148 Q46 176 80 180 Q114 176 126 148 M42 122 Q46 132 46 140 M118 122 Q114 132 114 140',
      role: 'soft',
    },
    { d: 'M54 146 l5 -7 M78 140 l5 -7 M102 146 l5 -7', role: 'ambient' },
  ],
  // The huge snake in its coils, its tongue in tint: Hermione's page tells what
  // it is, chapter 33.
  'chamber-monster': [
    {
      d: 'M52 76 Q34 64 40 42 Q52 22 84 20 Q118 20 142 38 Q150 46 142 52 Q112 52 92 62',
    },
    { d: 'M92 62 Q114 70 138 68 Q146 72 138 82 Q116 96 88 92' },
    { d: 'M136 52 L130 66 M122 53 L117 64 M132 69 L128 60 M116 69 L113 62' },
    {
      d: 'M96 65 Q122 62 148 60 M148 60 L158 54 M148 60 L158 66',
      role: 'accent',
    },
    {
      d: 'M52 76 Q62 96 46 108 Q16 118 14 142 Q16 172 60 178 Q112 182 142 166 Q156 152 142 138 Q120 126 84 130',
    },
    {
      d: 'M88 92 Q88 112 70 124 Q44 132 44 144 Q50 156 78 154 Q104 150 126 154',
    },
    { d: 'M84 130 Q62 134 62 142 Q72 146 92 142 Q116 140 126 154' },
    {
      d: 'M60 92 L86 98 M56 104 L80 112 M44 110 L58 126 M24 122 L46 136 M14 144 L44 146 M26 166 L52 154 M58 178 L70 155 M92 180 L94 152 M124 174 L116 153',
      role: 'soft',
    },
    {
      d: 'M54 40 Q62 34 70 38 M50 52 Q58 46 66 50 M74 30 Q82 26 90 30 M70 48 Q78 42 86 46',
      role: 'soft',
    },
    { d: 'M104 34 l10 -4 M106 176 l8 -10', role: 'ambient' },
    shadow(80, 190, 62),
  ],
  // A bare stone arch walled up, one torch beside it, in tint: at chapter 25
  // only the words on a wall name it. The arch, the bricks and the torch are
  // ours.
  'chamber-of-secrets': [
    { d: 'M30 180 V76 Q34 30 80 26 Q126 30 130 76 V180' },
    { d: 'M44 180 V80 Q48 44 80 40 Q112 44 116 80 V180' },
    {
      d: 'M31 70 L45 76 M44 46 L55 56 M72 27 L74 41 M102 31 L96 44 M124 58 L112 64 M30 108 H44 M30 142 H44 M116 108 H130 M116 142 H130',
      role: 'soft',
    },
    { d: 'M45 74 H115 M44 96 H116 M44 118 H116 M44 140 H116 M44 162 H116' },
    {
      d: 'M66 46 V74 M94 46 V74 M56 74 V96 M80 74 V96 M104 74 V96 M66 96 V118 M94 96 V118 M56 118 V140 M80 118 V140 M104 118 V140 M66 140 V162 M94 140 V162 M56 162 V180 M80 162 V180 M104 162 V180',
    },
    {
      d: 'M142 92 Q134 82 142 68 Q144 76 148 74 Q154 84 148 92 Z',
      role: 'accent',
    },
    { d: 'M138 94 H152 L148 104 H142 Z M145 104 V128 M138 118 H152' },
    { d: 'M6 180 H154' },
    { d: 'M52 110 l8 -10 M86 134 l8 -10 M70 90 l6 -8', role: 'ambient' },
    shadow(80, 190, 62),
  ],
} satisfies Record<string, Stroke[]>

/**
 * The phoenix in flight, as big as a swan, his long tail in tint: chapter 34,
 * film 2.
 */
export const PHOENIX: Stroke[] = [
  { d: 'M78 74 Q74 56 82 46 Q82 32 94 32 Q106 34 104 46 Q100 58 94 70' },
  { d: 'M103 40 L120 46 L103 50' },
  { d: 'M90 32 Q84 22 88 12 M96 32 Q96 20 104 14 M85 36 Q76 30 76 20' },
  {
    d: 'M78 74 Q54 40 12 30 Q14 42 22 48 Q12 48 6 46 Q14 62 28 68 Q20 70 14 70 Q28 88 50 90 Q62 94 72 102',
  },
  {
    d: 'M94 70 Q118 62 152 72 Q148 82 138 84 Q148 88 154 86 Q144 100 130 102 Q136 106 140 106 Q122 118 104 110',
  },
  { d: 'M72 102 Q80 116 96 114 Q102 112 104 106' },
  {
    d: 'M26 40 Q50 52 68 78 M34 58 Q52 68 66 88 M140 78 Q118 80 102 92',
    role: 'soft',
  },
  {
    d: 'M74 108 Q44 120 34 160 Q32 174 20 184 Q46 182 52 162 Q58 134 80 114 M84 115 Q64 146 72 172 Q74 184 66 194 Q90 186 90 168 Q84 140 92 115 M98 113 Q100 140 116 158 Q122 168 118 182 Q138 170 132 152 Q114 132 104 109',
    role: 'accent',
  },
  { d: 'M84 84 q4 5 8 0 M82 94 q4 5 8 0 q3 4 6 0', role: 'soft' },
  { d: 'M90 44 l5 -6 M44 82 l8 -5', role: 'ambient' },
]

/**
 * A boy out of a memory, his edges blurred, with Harry's wand, the lines he
 * writes in the air in tint and not to be read here: chapter 34, film 2.
 */
export const MEMORY: Stroke[] = [
  { d: 'M50 66 Q46 32 72 28 Q98 26 98 62 Q92 46 78 46 Q62 46 50 66' },
  { d: 'M52 62 Q50 90 62 102 Q74 110 86 102 Q98 90 96 62' },
  { d: 'M76 64 L72 82 Q76 86 81 83' },
  { d: 'M64 104 V118 M84 104 V118' },
  { d: 'M64 116 Q60 136 64 160 M84 116 Q88 136 84 160' },
  {
    d: 'M64 116 Q40 120 32 142 M30 150 V158 M28 166 V174 M84 116 Q104 118 112 128',
  },
  {
    d: 'M112 128 L122 108 L132 112 L122 138 Q116 146 108 142 M108 142 V150 M109 158 V166 M110 174 V182',
  },
  { d: 'M126 108 L140 74' },
  {
    d: 'M108 20 Q114 12 120 20 T132 18 T144 22 T154 18 M112 36 Q118 30 124 36 T136 34 T150 38 M116 52 Q122 46 128 52 T142 52',
    role: 'accent',
  },
  {
    d: 'M22 130 V138 M18 150 V158 M40 176 V184 M56 178 V186 M90 178 V186 M42 48 V56 M106 78 V86 M44 84 V92',
    role: 'soft',
  },
  { d: 'M62 40 l6 -6 M46 156 l6 -12', role: 'ambient' },
]

/**
 * The snake dead, the sword through the roof of its mouth, in tint: chapter
 * 34, film 2.
 */
export const SLAIN_SNAKE: Stroke[] = [
  {
    d: 'M6 154 Q10 108 52 96 Q92 88 128 104 Q150 112 152 124 Q146 130 130 126 Q104 120 86 130',
  },
  {
    d: 'M86 130 Q108 142 132 140 Q146 142 142 152 Q112 168 74 160 Q40 158 30 176',
  },
  {
    d: 'M134 126 L130 138 M120 123 L117 133 M128 140 L126 132 M110 138 L108 130',
  },
  {
    d: 'M98 112 V50 L105 34 L112 50 V112 M105 46 V108 M88 112 H122 V118 H88 Z M101 118 V134 H109 V118 M100 139 Q105 132 110 139 Q105 146 100 139',
    role: 'accent',
  },
  {
    d: 'M14 134 Q24 140 32 136 M22 116 Q32 122 40 118 M38 104 Q46 112 52 110 M18 152 Q26 156 34 152',
    role: 'soft',
  },
  { d: 'M6 154 Q4 170 8 180 M30 176 L28 182' },
  { d: 'M112 180 Q126 174 142 180 Q128 188 112 180', role: 'soft' },
  { d: 'M44 142 l8 -8 M116 112 l8 -4 M56 152 l8 -6', role: 'ambient' },
  shadow(80, 192, 62),
]

/**
 * The wall at the end of the tunnel, two snakes carved round each other, the
 * emeralds of their eyes in tint: chapter 33.
 */
export const CARVED_SNAKES: Stroke[] = [
  { d: 'M10 184 V60 Q14 12 80 8 Q146 12 150 60 V184 Z' },
  {
    d: 'M58 176 Q34 156 60 138 Q106 118 104 98 Q102 80 62 72 Q46 62 54 44 M70 176 Q52 160 74 146 Q120 124 118 98 Q114 74 74 62 Q66 58 68 48',
  },
  {
    d: 'M102 176 Q126 156 100 138 M90 176 Q108 160 86 146 M84 128 Q42 112 42 96 Q46 78 76 74 M72 134 Q28 116 28 96 Q32 74 64 66 M92 66 Q108 60 106 44 M84 62 Q94 58 92 48',
  },
  {
    d: 'M54 44 Q42 34 50 24 Q62 18 72 28 Q76 40 68 48 M106 44 Q118 34 110 24 Q98 18 88 28 Q84 40 92 48',
  },
  {
    d: 'M56 30 L61 26 L66 31 L61 37 Z M94 31 L99 26 L104 30 L99 37 Z',
    role: 'accent',
  },
  { d: 'M74 34 L80 38 L86 34 M80 38 V44' },
  {
    d: 'M108 90 L118 86 M108 104 L118 108 M96 118 L104 126 M78 130 L84 138 M62 142 L70 150 M52 156 L62 158 M38 86 L30 82 M38 106 L30 110 M50 118 L42 126',
    role: 'soft',
  },
  {
    d: 'M10 80 H24 M136 80 H150 M10 124 H30 M130 124 H150 M80 184 V178',
    role: 'soft',
  },
  { d: 'M20 60 l8 -14 M130 160 l8 -12', role: 'ambient' },
  shadow(80, 193, 60),
]

/**
 * The long chamber, the stone snakes round its pillars in tint and a great
 * statue against the far wall: chapter 34, film 2. The pillars are the
 * book's, where the film has snakes' heads.
 */
export const CHAMBER: Stroke[] = [
  {
    d: 'M6 4 V186 M34 4 V172 M126 4 V172 M154 4 V186 M0 186 H10 L34 172 M160 186 H150 L126 172',
  },
  { d: 'M46 30 V152 M58 34 V146 M102 34 V146 M114 30 V152' },
  {
    d: 'M6 168 Q24 160 34 142 M6 152 Q22 146 34 126 M34 110 Q20 92 6 100 M34 96 Q18 76 6 86 M6 62 Q24 54 34 36 M6 48 Q22 40 34 20 M154 168 Q136 160 126 142 M154 152 Q138 146 126 126 M126 110 Q140 92 154 100 M126 96 Q142 76 154 86 M154 62 Q136 54 126 36 M154 48 Q138 40 126 20',
    role: 'accent',
  },
  {
    d: 'M46 136 L58 124 M46 126 L58 114 M46 86 L58 74 M46 76 L58 64 M114 136 L102 124 M114 126 L102 114 M114 86 L102 74 M114 76 L102 64',
    role: 'soft',
  },
  {
    d: 'M74 44 Q74 32 80 32 Q86 32 86 44 Q86 52 80 54 Q74 52 74 44 M76 52 L78 84 L80 90 L82 84 L84 52 M74 54 Q66 58 66 76 V134 M86 54 Q94 58 94 76 V134 M70 134 V142 H78 V134 M82 134 V142 H90 V134 M66 134 H94',
  },
  { d: 'M34 172 L66 142 H94 L126 172' },
  { d: 'M52 160 Q80 166 108 160 M44 172 Q80 182 116 172', role: 'soft' },
  { d: 'M74 92 L72 128 M86 92 L88 128', role: 'soft' },
  { d: 'M14 124 l8 -10 M136 30 l8 -10', role: 'ambient' },
  shadow(80, 190, 50),
]
