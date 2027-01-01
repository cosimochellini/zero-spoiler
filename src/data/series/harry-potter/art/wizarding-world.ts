import { circle, dots, ellipse, shadow, star } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The Weasleys and the wizarding world (#2683), from the books' descriptions
 * as the Harry Potter Wiki gives them. No frame of a film or of the show was
 * viewed. A chapter is the site's: book 2 starts at 18.
 */
export const WIZARDING_WORLD_DRAWINGS = {
  // Harry's father as the Mirror shows him, thin and untidy, the hair up at
  // the back, his glasses in tint: chapter 12.
  'james-potter': [
    {
      d: 'M52 78 Q42 58 52 40 L42 36 L56 28 L52 16 L68 22 Q84 10 100 20 L114 12 L112 26 L126 26 L118 38 L130 46 L118 52 Q120 66 110 80',
    },
    { d: 'M52 78 L58 56 L66 64 L74 48 L84 60 L94 46 L100 62 L108 54 L110 80' },
    { d: 'M53 76 Q54 112 66 128 Q80 142 94 128 Q107 112 109 78' },
    {
      d: `${circle(67, 86, 11)} ${circle(95, 86, 11)} M78 85 Q81 81 84 85 M56 84 L51 80 M106 84 L111 80`,
      role: 'accent',
    },
    { d: 'M81 92 L77 110 Q80 115 85 112' },
    { d: 'M68 130 V146 M93 130 V146' },
    { d: 'M68 142 L48 152 Q28 160 24 190 M93 142 L112 152 Q132 160 136 190' },
    { d: 'M68 144 L80 172 L93 144 M58 149 L76 186 M103 149 L84 186' },
    { d: 'M66 30 Q76 24 84 28 M106 30 L112 40 M56 46 L62 40', role: 'soft' },
    { d: 'M118 170 l8 -12 M122 182 l9 -13 M98 118 l6 -10', role: 'ambient' },
  ],
  // Harry's mother, whom the Mirror shows him: chapter 12. How long her hair
  // is, is ours. The willow wand, in tint, is the one Ollivander remembers:
  // chapter 5.
  'lily-potter': [
    {
      d: 'M70 24 Q38 28 34 66 Q32 96 22 122 Q38 136 54 124 Q50 104 52 82 Q52 60 70 46',
    },
    {
      d: 'M70 24 Q104 20 110 60 Q112 92 124 118 Q110 134 92 124 Q98 104 96 80 Q94 58 70 46',
    },
    { d: 'M52 78 Q54 104 64 114 Q74 122 84 114 Q95 104 96 78' },
    { d: 'M75 80 L72 95 Q75 99 79 96' },
    {
      d: 'M44 58 Q42 88 34 116 M104 62 Q104 92 112 116 M58 34 Q46 44 44 58',
      role: 'soft',
    },
    { d: 'M65 116 V132 M84 116 V132' },
    { d: 'M65 128 Q36 136 28 162 L26 188 M84 128 Q112 134 118 156 L120 188' },
    { d: 'M58 131 Q74 152 92 131', role: 'soft' },
    { d: 'M138 54 L130 142 H135 L141 54 Z', role: 'accent' },
    {
      d: 'M124 146 Q124 141 130 142 H139 Q144 143 143 149 L141 164 Q134 168 126 164 Z M124 150 H142 M125 157 H142 M128 165 L126 190 M140 164 L142 190',
    },
    { d: 'M42 178 l8 -13 M50 182 l8 -13 M40 108 l5 -14', role: 'ambient' },
  ],
  // The Standard Book of Spells she writes, for a first-year's list, its
  // clasp in tint, a wand on the cover: chapter 5.
  'miranda-goshawk': [
    { d: 'M34 46 L104 34 L122 142 L52 156 Z' },
    { d: 'M34 46 Q24 50 26 60 L42 158 Q44 166 52 164 L52 156' },
    { d: 'M52 164 L126 150 L122 142 M28 66 L34 46' },
    { d: 'M42 160 L124 146 M46 163 L125 148', role: 'soft' },
    { d: 'M44 54 L98 44 L113 134 L58 145 Z', role: 'soft' },
    { d: 'M62 118 L96 66 L99 68 L66 121 Z' },
    { d: 'M98 60 L101 50 M103 65 L112 59 M91 61 L88 52 M104 72 L113 74' },
    {
      d: 'M110 78 L124 75 Q132 74 133 82 L135 96 Q135 102 128 103 L114 106 Z M120 86 L124 85 L126 95 L122 96 Z',
      role: 'accent',
    },
    { d: 'M54 128 l8 -10 M58 136 l10 -14 M98 128 l8 -10', role: 'ambient' },
    shadow(82, 174, 50),
  ],
  // The lime green bowler hat, in tint, over the collar of the cloak:
  // chapter 31.
  'cornelius-fudge': [
    {
      d: 'M44 62 Q42 18 80 16 Q118 18 116 62 M26 62 Q18 58 22 52 Q36 60 44 60 M116 60 Q124 60 138 52 Q142 58 134 62 Q80 82 26 62',
      role: 'accent',
    },
    { d: 'M44 50 Q80 66 116 50' },
    { d: 'M48 70 Q46 106 60 120 Q80 134 100 120 Q114 106 112 70' },
    {
      d: 'M48 76 Q36 78 40 94 Q42 102 50 100 M112 76 Q124 78 120 94 Q118 102 110 100',
    },
    { d: 'M81 82 L78 98 Q82 103 87 99' },
    { d: 'M60 126 L46 134 Q24 144 18 190 M100 126 L114 134 Q136 144 142 190' },
    { d: 'M60 124 L80 144 L100 124 M80 144 L73 152 L80 190 L87 152 Z' },
    {
      d: 'M58 30 Q64 24 72 23 M50 72 Q50 82 54 86 M110 72 Q110 82 106 86',
      role: 'soft',
    },
    {
      d: 'M44 144 L38 190 M58 138 L56 190 M102 138 L104 190 M116 144 L122 190',
      role: 'soft',
    },
    { d: 'M98 34 l8 10 M92 28 l10 14 M30 176 l6 -10', role: 'ambient' },
  ],
  // A school robe on the footstool where the customers stand, half pinned,
  // the turned hem in tint: chapter 5.
  'madam-malkin': [
    { d: 'M64 20 Q80 32 96 20 L108 26 L104 142 M64 20 L52 26 L56 142' },
    {
      d: 'M52 26 Q34 44 26 98 L44 104 L54 70 M108 26 Q126 44 134 98 L116 104 L106 70',
    },
    { d: 'M64 20 L78 56 V142 M96 20 L82 56 V142' },
    { d: 'M55 130 Q80 138 105 130 L108 148 Q80 156 52 148 Z', role: 'accent' },
    { d: 'M60 126 L62 138 M72 128 L73 140 M90 128 L89 140 M100 126 L98 138' },
    {
      d: dots([
        [60, 123],
        [72, 125],
        [90, 125],
        [100, 123],
      ]),
    },
    { d: 'M29 88 L46 94 M131 88 L114 94', role: 'soft' },
    { d: 'M64 80 Q62 104 66 124 M96 76 Q98 104 94 124', role: 'soft' },
    { d: 'M38 160 H122 V170 H38 Z M46 170 L40 188 M114 170 L120 188' },
    { d: 'M54 153 V160 M106 153 V160', role: 'soft' },
    { d: 'M98 60 l6 -10 M98 72 l7 -12 M108 168 l6 -6', role: 'ambient' },
    shadow(80, 192, 52),
  ],
  // A wizard seen from behind, his wand alight, in tint, before a sealed
  // door: he works in Egypt for the wizards' bank, chapter 29. The door, the
  // robes and the hat are ours: the first two books do not describe them.
  'bill-weasley': [
    { d: 'M12 184 V44 M148 184 V44 M6 44 H154 V26 H6 Z' },
    { d: 'M30 184 V60 H130 V184' },
    {
      d: 'M12 78 H30 M12 112 H30 M12 146 H30 M130 78 H148 M130 112 H148 M130 146 H148 M44 26 V44 M80 26 V44 M116 26 V44',
      role: 'soft',
    },
    { d: 'M44 114 L54 90 L58 70 L74 88 L84 114' },
    { d: ellipse(64, 115, 27, 6) },
    { d: 'M50 121 Q50 134 64 136 Q78 134 78 121' },
    { d: 'M52 133 Q40 140 36 184 H94 Q92 156 88 146' },
    { d: 'M76 133 L98 110 L106 117 L88 146' },
    { d: 'M64 144 V184 M50 154 L46 184 M78 154 L82 184', role: 'soft' },
    { d: 'M102 111 L110 97' },
    {
      d: `${star(114, 86, 11, 5)} M114 72 V68 M124 76 L127 73 M104 76 L101 73`,
      role: 'accent',
    },
    {
      d: `${circle(114, 142, 6)} M106 156 H122 M106 164 H122 M106 172 H122`,
      role: 'soft',
    },
    { d: 'M136 100 l6 -10 M136 134 l6 -10 M18 134 l6 -10', role: 'ambient' },
    shadow(80, 190, 70),
  ],
  // The Snitch, in tint, a moment before his hand closes on it. He was the
  // Seeker Gryffindor still talks about: chapter 9.
  'charlie-weasley': [
    { d: circle(100, 48, 14), role: 'accent' },
    { d: 'M87 42 Q66 16 34 22 Q42 34 58 36 Q50 42 44 44 Q62 54 86 50' },
    {
      d: 'M113 42 Q128 18 154 22 Q150 34 138 38 Q144 42 148 46 Q132 54 114 50',
    },
    { d: 'M78 36 L58 28 M78 46 L60 42 M122 36 L138 28', role: 'soft' },
    {
      d: 'M20 150 L46 116 Q50 96 62 84 Q70 78 73 86 L68 102 L84 76 Q92 70 95 78 L86 104 L106 80 Q114 76 116 84 L102 110 L118 94 Q126 92 125 100 L106 126 Q96 142 78 146 L52 174',
    },
    { d: 'M68 112 Q74 104 84 106 M86 114 Q92 106 100 112', role: 'soft' },
    { d: 'M14 144 L58 180 L50 190 L6 154 Z' },
    { d: 'M18 156 L52 184', role: 'soft' },
    { d: 'M96 44 Q100 38 106 40', role: 'soft' },
    { d: 'M76 138 l10 -14 M86 136 l10 -14 M66 146 l8 -11', role: 'ambient' },
    { d: 'M126 66 l10 8 M118 70 l6 10', role: 'ambient' },
  ],
  // Hermione's father at work, a dentist: chapter 12. The mask, in tint, and
  // the little mirror are any dentist's: the books do not say how he looks.
  'mr-granger': [
    { d: 'M48 76 Q40 28 76 24 Q114 22 108 76' },
    { d: 'M52 74 Q52 56 62 48 Q82 58 98 46 Q105 58 104 74' },
    {
      d: 'M48 74 Q40 74 43 86 Q45 94 52 92 M108 74 Q116 74 113 86 Q111 94 104 92',
    },
    { d: 'M79 66 L76 79' },
    {
      d: 'M53 88 Q78 76 103 88 Q105 112 92 124 Q78 134 64 124 Q51 112 53 88 Z M53 90 L45 80 M103 90 L111 80',
      role: 'accent',
    },
    { d: 'M59 99 Q78 92 97 99 M60 110 Q78 104 96 110', role: 'soft' },
    { d: 'M66 128 V142 M90 128 V142' },
    { d: 'M66 140 Q30 146 20 190 M90 140 Q108 144 116 156' },
    {
      d: 'M66 140 L78 162 L90 140 M66 140 L58 152 L70 166 M90 140 L98 152 L86 166 M78 162 V190',
    },
    { d: 'M126 190 L123 162 Q122 152 132 152 H140 Q148 153 146 162 L143 190' },
    { d: 'M123 160 H146 M124 168 H145', role: 'soft' },
    { d: `M133 152 L131 112 M137 152 L135 112 ${circle(133, 100, 12)}` },
    {
      d: 'M127 102 l8 -9 M40 178 l8 -12 M46 182 l8 -12 M60 38 l8 -6',
      role: 'ambient',
    },
  ],
  // A back tooth and the mirror held up to it, its rim in tint: Hermione's
  // mother is a dentist too, chapter 12.
  'mrs-granger': [
    {
      d: 'M30 62 Q30 34 52 36 Q66 38 72 44 Q80 38 94 36 Q111 36 113.5 57 M106 98 Q102 112 100 134 Q98 152 90 150 Q84 148 82 128 Q80 112 72 112 Q64 112 62 128 Q60 148 54 150 Q46 152 44 134 Q42 112 38 98 Q30 84 30 62',
    },
    { d: 'M52 50 Q62 60 72 54 Q82 60 92 50 M72 54 V64', role: 'soft' },
    { d: 'M40 92 Q56 102 72 98 Q90 102 104 92', role: 'soft' },
    { d: ellipse(122, 78, 19, 21), role: 'accent' },
    { d: ellipse(122, 78, 14, 16), role: 'soft' },
    { d: 'M124 99 L128 124 M130 98 L133 123' },
    { d: 'M126 124 L136 122 L144 172 Q140 178 134 174 Z' },
    {
      d: 'M128 134 L138 132 M129 141 L139 139 M130 148 L140 146',
      role: 'soft',
    },
    { d: 'M116 82 l10 -13 M122 86 l7 -9', role: 'ambient' },
    { d: 'M40 74 l8 -14 M46 80 l6 -10 M50 134 l5 -9', role: 'ambient' },
    shadow(80, 184, 60),
  ],
  // A golf ball on its tee, in tint, and the club behind it. Petunia calls
  // him a wonderful golfer: chapter 18.
  'mr-mason': [
    { d: circle(66, 96, 32), role: 'accent' },
    {
      d: dots([
        [54, 80],
        [66, 76],
        [78, 80],
        [48, 92],
        [60, 90],
        [72, 90],
        [84, 92],
        [54, 103],
        [66, 103],
        [78, 103],
        [62, 115],
        [74, 115],
      ]),
      role: 'soft',
    },
    { d: 'M52 130 Q66 138 80 130 L70 142 V172 L66 178 L62 172 V142 Z' },
    { d: 'M144 14 L118 132 M150 15 L124 133' },
    { d: 'M118 132 Q96 138 92 152 Q92 162 106 162 L130 160 L124 133' },
    { d: 'M100 146 L122 142 M98 152 L124 149 M100 157 L126 155', role: 'soft' },
    { d: 'M139 38 L145 39 M136 50 L142 51 M141 26 L147 27', role: 'soft' },
    { d: 'M80 118 l10 -14 M84 108 l8 -12', role: 'ambient' },
    { d: 'M12 172 H52 M80 172 H148', role: 'ambient' },
    { d: 'M24 172 l-3 -10 M28 172 l2 -12 M34 172 l5 -9 M138 172 l3 -10' },
    shadow(80, 186, 60),
  ],
  // Her hair done for the dinner, seen from behind, and the letter that an
  // owl drops on it, in tint: chapter 19.
  'mrs-mason': [
    {
      d: 'M44 14 L104 4 L111 40 L51 50 Z M44 14 L81 29 L104 4',
      role: 'accent',
    },
    { d: 'M62 70 Q60 54 80 54 Q100 54 98 70 Q96 80 80 80 Q64 80 62 70' },
    { d: 'M68 72 Q74 60 90 62 M72 76 Q82 66 94 70', role: 'soft' },
    {
      d: 'M66 78 Q44 86 48 112 Q50 128 66 134 H94 Q110 128 112 112 Q116 86 94 78',
    },
    {
      d: 'M72 82 Q60 100 64 130 M80 82 V132 M88 82 Q100 100 96 130',
      role: 'soft',
    },
    {
      d: 'M49 104 Q40 102 42 112 Q44 120 51 118 M111 104 Q120 102 118 112 Q116 120 109 118',
    },
    {
      d: dots([
        [46, 124],
        [114, 124],
      ]),
    },
    { d: 'M68 134 V146 M92 134 V146' },
    {
      d: 'M66 143 Q34 148 24 190 M94 143 Q126 148 136 190 M52 154 Q80 176 108 154',
    },
    { d: 'M30 28 L22 22 M34 42 L24 42 M122 14 L132 8 M124 30 L136 32' },
    { d: 'M104 180 l9 -14 M114 184 l8 -13 M100 122 l6 -12', role: 'ambient' },
  ],
  // The warning from the Ministry, unrolled, its seal in tint: chapter 19.
  'mafalda-hopkirk': [
    { d: 'M36 40 H120 V146 M36 40 V132' },
    {
      d: 'M36 40 Q24 40 24 30 Q24 20 36 20 H120 Q132 20 132 30 Q132 40 120 40',
    },
    { d: 'M36 20 Q46 22 46 30 Q46 40 36 40', role: 'soft' },
    { d: 'M36 132 Q22 132 22 144 Q22 156 36 156 H108 Q120 156 120 146' },
    { d: 'M36 132 Q46 134 46 144 Q46 154 36 156', role: 'soft' },
    {
      d: 'M50 54 H84 M50 66 H106 M50 76 H106 M50 86 H102 M50 96 H106 M50 106 H78',
      role: 'soft',
    },
    {
      d: 'M98 108 Q106 102 112 110 Q122 112 118 122 Q120 132 110 132 Q102 138 96 130 Q86 128 90 118 Q88 110 98 108',
      role: 'accent',
    },
    { d: 'M98 120 L103 114 L109 120 L104 126 Z' },
    { d: 'M96 132 L92 150 L99 146 L104 153 L108 133' },
    {
      d: 'M112 62 l5 -8 M112 78 l5 -8 M54 152 l8 -8 M64 152 l8 -8',
      role: 'ambient',
    },
    shadow(78, 174, 54),
  ],
  // Her flowered apron, a wand in the pocket, in tint: chapter 20.
  'molly-weasley': [
    { d: 'M58 54 V30 Q58 14 80 14 Q102 14 102 30 V54' },
    { d: 'M54 54 H106 V94 H54 Z' },
    { d: 'M40 94 H120 Q136 140 130 176 Q80 190 30 176 Q24 140 40 94 Z' },
    { d: 'M40 94 L22 88 Q10 84 12 100 M120 94 L138 88 Q150 84 148 100' },
    { d: 'M62 118 H98 V146 Q80 154 62 146 Z' },
    { d: 'M86 118 L104 70 L108 72 L92 118', role: 'accent' },
    { d: 'M62 124 H98', role: 'soft' },
    {
      d: `${circle(68, 74, 4)} ${circle(46, 124, 4)} ${circle(114, 130, 4)} ${circle(50, 160, 4)} ${circle(108, 162, 4)} ${circle(80, 166, 4)}`,
    },
    {
      d: 'M68 66 V69 M68 79 V82 M60 74 H63 M73 74 H76 M46 116 V119 M46 129 V132 M114 122 V125 M114 135 V138 M80 158 V161 M80 171 V174 M50 152 V155 M108 154 V157',
      role: 'soft',
    },
    { d: 'M34 170 Q80 184 126 170', role: 'soft' },
    { d: 'M120 112 l5 -8 M124 122 l5 -8 M122 154 l7 -10', role: 'ambient' },
    shadow(80, 192, 52),
  ],
  // The Muggle car he has put a spell on, in the clouds, its body in tint:
  // chapter 20, film 2.
  'arthur-weasley': [
    {
      d: 'M12 108 Q12 90 26 86 L48 82 L62 58 Q64 54 72 54 H108 Q114 54 118 60 L128 82 L144 88 Q150 92 149 108 H138 M108 108 H60 M30 108 H12',
      role: 'accent',
    },
    { d: `${circle(45, 108, 14)} ${circle(123, 108, 14)}` },
    { d: `${circle(45, 108, 6)} ${circle(123, 108, 6)}`, role: 'soft' },
    { d: 'M56 82 L67 62 H86 V82 Z M92 82 V62 H108 L118 82 Z' },
    { d: 'M48 82 H128 M89 82 V106 M96 90 H104', role: 'soft' },
    { d: circle(20, 95, 5) },
    { d: 'M8 114 H28 M140 114 H152 M10 101 H28' },
    { d: 'M100 78 l8 -12 M72 78 l7 -11 M106 102 l6 -9', role: 'ambient' },
    {
      d: 'M14 152 Q14 140 28 142 Q36 128 52 136 Q66 130 72 144 Q86 142 86 154 H20 Q14 156 14 152',
    },
    {
      d: 'M92 166 Q94 156 106 158 Q114 148 126 156 Q140 154 140 168 H96',
      role: 'soft',
    },
    {
      d: 'M96 34 Q100 26 110 30 Q118 24 124 34 Q132 34 132 42 H96',
      role: 'soft',
    },
    { d: 'M20 176 H60 M84 182 H120', role: 'ambient' },
  ],
  // A long parchment, in tint, in his hand: chapter 21.
  'lucius-malfoy': [
    {
      d: 'M56 30 Q48 22 58 16 L118 24 Q126 28 118 34 L56 30 M58 31 L48 126 Q46 142 34 148 Q28 142 34 136 M118 34 L104 134 Q100 158 78 154 L34 148',
      role: 'accent',
    },
    {
      d: 'M68 46 L102 50 M67 58 L104 62 M66 70 L96 74 M64 82 L100 86 M63 116 L84 119 M61 128 L90 132',
      role: 'soft',
    },
    {
      d: 'M122 96 Q108 88 94 94 Q86 98 92 103 L108 106 M108 104 Q90 100 84 106 Q80 113 88 114 L108 116 M108 115 Q94 113 90 118 Q88 124 96 125 L112 126',
    },
    { d: 'M122 96 Q132 104 130 122 Q124 132 112 126' },
    { d: 'M118 90 L142 100 L138 134 L114 134' },
    { d: 'M142 92 L158 94 M138 142 L158 150 M142 92 L138 142' },
    { d: 'M122 106 Q126 112 122 120', role: 'soft' },
    { d: 'M146 98 L144 140 M152 100 L151 144', role: 'soft' },
    { d: 'M54 140 l8 -10 M64 146 l10 -12 M80 148 l8 -10', role: 'ambient' },
    { d: 'M58 18 Q62 24 58 30', role: 'soft' },
    shadow(76, 176, 48),
  ],
  // The Weasleys' old wireless, which announces her in the kitchen, the
  // sound of it in tint: chapter 20.
  'celestina-warbeck': [
    { d: 'M28 164 V96 Q28 56 72 56 Q116 56 116 96 V164 Z' },
    { d: 'M116 96 L128 90 V156 L116 164 M72 56 L86 52 Q126 54 128 90' },
    { d: 'M44 118 V96 Q46 72 72 72 Q98 72 100 96 V118 Z' },
    { d: 'M56 118 V78 M72 118 V72 M88 118 V78', role: 'soft' },
    { d: `${circle(50, 142, 8)} ${circle(94, 142, 8)}` },
    { d: 'M50 142 V136 M94 142 L99 138 M64 134 H80 V150 H64 Z' },
    {
      d: `M104 38 V12 L126 6 V32 M104 20 L126 14 ${ellipse(99, 39, 5, 4)} ${ellipse(121, 33, 5, 4)}`,
      role: 'accent',
    },
    { d: 'M70 42 Q80 30 92 30 M58 38 Q66 22 82 16', role: 'soft' },
    { d: 'M34 164 V170 H48 V164 M98 164 V170 H112 V164' },
    { d: 'M119 112 l7 -8 M119 126 l7 -8 M119 140 l7 -8', role: 'ambient' },
    shadow(78, 180, 54),
  ],
  // An old wizard at his desk beside Ron's father, seen from behind:
  // chapter 20. His hair, in tint, is ours: the first two books only call
  // him old.
  'perkins': [
    {
      d: 'M44 74 Q30 70 34 56 Q26 44 40 38 Q42 22 58 26 Q66 12 80 20 Q94 12 102 26 Q118 22 120 38 Q134 44 126 56 Q130 70 116 74 Q118 88 106 90 Q80 98 54 90 Q42 88 44 74',
      role: 'accent',
    },
    {
      d: 'M54 46 Q60 38 68 44 M78 36 Q86 30 92 40 M100 52 Q108 48 110 58 M60 66 Q66 60 74 66 M86 64 Q94 58 98 68',
      role: 'soft',
    },
    {
      d: 'M50 78 Q40 76 42 90 Q44 98 52 96 M110 78 Q120 76 118 90 Q116 98 108 96',
    },
    { d: 'M64 94 V108 M96 94 V108' },
    { d: 'M64 104 Q34 110 24 142 M96 104 Q126 110 136 142' },
    { d: 'M60 108 Q80 122 100 108 M80 116 V142', role: 'soft' },
    { d: 'M10 142 H150 V152 H10 Z M20 152 V184 M140 152 V184' },
    {
      d: 'M24 142 V130 H56 V142 M26 130 V122 H52 V130 M112 142 V126 H134 V142',
    },
    { d: 'M30 136 H50 M118 132 H128', role: 'soft' },
    {
      d: 'M108 136 l8 -13 M100 138 l8 -13 M126 178 l8 -12 M126 164 l6 -9',
      role: 'ambient',
    },
    shadow(80, 192, 64),
  ],
  // The box the Ministry carries his ferrets away in, its label in tint:
  // chapter 20. The box is ours: Ron's father only tells of the ferrets.
  'mortlake': [
    { d: 'M20 82 L96 96 V164 L20 146 Z' },
    { d: 'M20 82 L62 64 L138 76 L96 96 M138 76 V140 L96 164' },
    { d: 'M34 95 L82 104 V150 L34 139 Z' },
    { d: 'M44 97 V141 M54 99 V143 M64 101 V146 M73 102 V148' },
    {
      d: 'M58 78 Q56 46 80 46 Q104 48 102 82 M64 79 Q64 54 80 53 Q96 55 96 82',
    },
    { d: 'M96 110 L138 90 M96 150 L138 128', role: 'soft' },
    { d: 'M107 112 L128 102 V130 L107 140 Z', role: 'accent' },
    { d: 'M112 117 L122 112 M112 125 L122 120', role: 'soft' },
    { d: 'M42 134 Q46 122 58 126 M50 138 Q56 128 68 132 M56 122 L62 114' },
    { d: 'M130 98 l5 -7 M100 158 l8 -10 M112 152 l8 -10', role: 'ambient' },
    shadow(80, 180, 58),
  ],
  // A wand round the corner of a wall, the hex in tint: he waits until Ron's
  // father has turned his back. Chapter 20.
  'mundungus-fletcher': [
    { d: 'M92 12 V188 M92 12 H156 M92 188 H156' },
    {
      d: 'M92 44 H156 M92 76 H156 M92 108 H156 M92 140 H156 M92 172 H156 M124 12 V44 M112 44 V76 M136 76 V108 M112 108 V140 M136 140 V172',
      role: 'soft',
    },
    {
      d: 'M92 88 L74 90 Q64 88 66 97 Q56 97 60 106 Q54 110 62 114 L78 118 L92 122',
    },
    { d: 'M66 97 L80 99 M60 106 L78 108', role: 'soft' },
    { d: 'M68 92 L30 66 L28 69 L64 96' },
    {
      d: 'M22 62 L6 52 M24 56 L18 38 M30 54 L36 40 M18 68 L4 72 M22 74 L14 88',
      role: 'accent',
    },
    { d: 'M92 82 L84 84 L86 124 L92 128 M84 92 L78 96 M85 104 L79 106' },
    {
      d: 'M98 40 l8 -10 M98 56 l10 -12 M98 158 l10 -12 M98 170 l12 -14 M98 134 l8 -10',
      role: 'ambient',
    },
    { d: 'M20 184 H88', role: 'ambient' },
    shadow(60, 192, 44),
  ],
  // The stooping man behind the counter, smoothing his greasy hair back, in
  // tint: chapter 21.
  'mr-borgin': [
    {
      d: 'M40 74 Q36 50 58 42 Q82 34 100 52 Q110 64 106 84 Q92 62 66 62 Q50 62 40 74',
      role: 'accent',
    },
    {
      d: 'M44 70 Q40 78 34 90 Q30 96 38 98 L42 112 Q46 122 60 118 Q72 116 78 108',
    },
    { d: 'M54 58 Q74 48 98 66 M50 52 Q72 42 96 56', role: 'soft' },
    { d: 'M80 78 Q90 74 90 86 Q88 94 80 92' },
    { d: 'M100 74 Q116 72 128 92 Q142 112 144 144 M66 118 Q56 132 54 144' },
    {
      d: 'M120 144 Q136 116 122 88 L112 66 Q108 50 92 42 L72 36 Q66 36 68 41 L80 46 L66 46 Q61 48 65 52 L82 54 L72 57 Q69 61 74 63 L94 64 L104 76',
    },
    { d: 'M110 144 Q118 122 108 100', role: 'soft' },
    { d: 'M8 144 H152 V154 H8 Z M16 154 V186 M144 154 V186' },
    {
      d: 'M20 144 V136 H42 V144 M25 136 Q25 126 31 126 Q37 126 37 136 M31 126 V122',
    },
    { d: 'M48 154 V184 M80 154 V184 M112 154 V184', role: 'soft' },
    {
      d: 'M126 138 l8 -14 M130 126 l6 -11 M120 178 l10 -14 M88 178 l10 -14',
      role: 'ambient',
    },
    shadow(80, 192, 64),
  ],
  // The washing she is hanging out when a car goes over, one sheet in tint:
  // chapter 22.
  'hetty-bayliss': [
    { d: 'M14 184 V26 M6 36 H24 M146 184 V26 M136 36 H154' },
    { d: 'M14 42 Q80 62 146 42' },
    { d: 'M30 48 Q34 90 28 126 Q48 134 74 128 Q80 90 76 54', role: 'accent' },
    { d: 'M44 54 Q48 90 42 128 M60 56 Q64 92 58 128', role: 'soft' },
    { d: 'M32 42 V54 M74 47 V59 M92 46 V58 M124 40 V52' },
    {
      d: 'M90 54 L84 70 L92 76 L94 108 H122 L122 72 L132 64 L126 48 Q108 64 90 54',
    },
    { d: 'M108 62 V108', role: 'soft' },
    { d: 'M50 158 H112 L104 184 H58 Z M50 158 Q80 146 112 158' },
    {
      d: 'M54 166 H109 M56 175 H106 M70 158 L74 184 M92 158 L88 184',
      role: 'soft',
    },
    { d: 'M66 120 l6 -12 M66 106 l7 -14 M112 102 l7 -12', role: 'ambient' },
    { d: 'M8 186 H48 M112 186 H152', role: 'ambient' },
    shadow(80, 194, 60),
  ],
  // The telephone he tells the police on about the flying car, the receiver
  // in tint: chapter 22.
  'angus-fleet': [
    {
      d: 'M20 66 Q20 44 44 42 Q80 30 116 42 Q140 44 140 66 V76 H112 V64 Q80 54 48 64 V76 H20 Z',
      role: 'accent',
    },
    { d: 'M58 62 V78 M102 62 V78 M52 78 H66 M94 78 H108' },
    { d: 'M56 82 Q80 74 104 82 L132 142 V158 H28 V142 Z' },
    { d: 'M28 142 H132', role: 'soft' },
    { d: `${circle(80, 112, 23)} ${circle(80, 112, 8)}` },
    {
      d: `${circle(80, 96, 3)} ${circle(92, 101, 3)} ${circle(96, 113, 3)} ${circle(91, 124, 3)} ${circle(80, 128, 3)} ${circle(69, 124, 3)} ${circle(64, 113, 3)} ${circle(68, 101, 3)}`,
      role: 'soft',
    },
    {
      d: 'M28 152 Q12 152 12 162 Q14 172 22 166 Q26 158 32 166 Q36 176 42 168 Q46 162 52 170',
    },
    { d: 'M28 68 H40 M120 68 H132', role: 'soft' },
    { d: 'M112 138 l8 -12 M104 136 l6 -9 M118 156 l8 -8', role: 'ambient' },
    shadow(84, 178, 56),
  ],
  // A bottle of the whisky that has his name, the plain label in tint, and
  // a glass: chapter 23.
  'ogden': [
    {
      d: 'M50 22 H72 V34 H50 Z M52 34 V58 Q52 68 40 76 Q30 84 30 96 V176 H92 V96 Q92 84 82 76 Q70 68 70 58 V34',
    },
    { d: 'M52 50 H70 M52 44 H70', role: 'soft' },
    { d: 'M30 108 H92 V150 H30 Z', role: 'accent' },
    { d: 'M38 116 H84 V142 H38 Z', role: 'soft' },
    {
      d: 'M61 120 Q72 130 66 138 Q60 142 56 136 Q53 130 58 127 Q59 131 62 130 Q63 125 61 120',
    },
    {
      d: `${ellipse(120, 128, 18, 5)} M102 128 L106 174 Q120 180 134 174 L138 128`,
    },
    { d: 'M104 150 Q120 157 136 150' },
    { d: 'M118 118 Q112 108 120 100 Q128 92 122 82', role: 'soft' },
    { d: 'M40 90 Q40 86 46 82', role: 'soft' },
    {
      d: 'M78 104 l8 -10 M80 170 l8 -12 M70 172 l8 -12 M122 172 l8 -12',
      role: 'ambient',
    },
    shadow(82, 184, 60),
  ],
  // The signed photograph Lockhart has for her, in its envelope, a blank
  // figure with his wavy hair, in tint: chapter 24.
  'gladys-gudgeon': [
    { d: 'M44 18 H116 V104 M44 18 V104' },
    { d: 'M52 26 H108 V100 M52 26 V100', role: 'soft' },
    {
      d: 'M66 58 Q58 48 66 42 Q66 34 76 34 Q86 28 92 38 Q100 42 96 52 Q98 58 92 62 Q92 50 82 48 Q72 48 66 58',
      role: 'accent',
    },
    { d: 'M67 56 Q66 72 74 78 Q80 82 86 78 Q94 72 92 58' },
    { d: 'M74 80 Q58 84 56 100 M86 80 Q102 84 104 100' },
    { d: 'M22 92 V164 H138 V92 M22 92 L80 136 L138 92' },
    { d: 'M22 164 L66 126 M138 164 L94 126', role: 'soft' },
    { d: 'M22 92 L44 78 M138 92 L116 78' },
    {
      d: 'M112 158 l12 -14 M122 160 l10 -12 M102 158 l10 -12',
      role: 'ambient',
    },
    shadow(80, 178, 58),
  ],
  // The envelope Harry is writing out for her when he jumps, the blot over
  // the street in tint: chapter 24.
  'veronica-smethley': [
    { d: 'M14 78 L122 56 L142 138 L34 162 Z' },
    { d: 'M34 162 L36 168 L144 144 L142 138', role: 'soft' },
    { d: 'M42 92 L74 85 M46 124 L70 119 M49 136 L84 129', role: 'soft' },
    {
      d: 'M70 102 Q74 88 86 94 Q96 84 104 96 Q118 96 112 108 Q120 118 106 120 Q100 130 90 122 Q78 128 76 116 Q62 112 70 102',
      role: 'accent',
    },
    {
      d: dots([
        [60, 100],
        [64, 118],
        [122, 104],
        [98, 134],
        [120, 122],
      ]),
    },
    { d: 'M104 70 L118 67 L121 80 L107 83 Z' },
    {
      d: 'M92 106 L128 30 M128 30 Q130 12 148 8 Q156 24 144 44 Q134 58 114 62',
    },
    { d: 'M128 30 L146 14 M124 40 L146 32 M120 50 L136 50', role: 'soft' },
    { d: 'M44 154 l10 -12 M54 152 l10 -12 M122 134 l8 -10', role: 'ambient' },
    shadow(88, 184, 54),
  ],
  // A flask of her Scintillation Solution, the sparkle in tint: chapter 25.
  'madam-nettles': [
    {
      d: 'M66 62 V88 Q34 100 34 134 Q36 168 80 168 Q124 168 126 134 Q126 100 94 88 V62',
    },
    { d: 'M60 54 H100 V62 H60 Z' },
    { d: 'M37 122 Q58 114 80 122 Q102 130 123 122' },
    {
      d: 'M80 10 L84 24 L98 28 L84 32 L80 46 L76 32 L62 28 L76 24 Z M116 34 L118 42 L126 44 L118 46 L116 54 L114 46 L106 44 L114 42 Z M44 30 L46 38 L54 40 L46 42 L44 50 L42 42 L34 40 L42 38 Z',
      role: 'accent',
    },
    {
      d: `${circle(62, 142, 5)} ${circle(84, 150, 4)} ${circle(98, 138, 6)} ${circle(76, 132, 3)}`,
    },
    { d: 'M72 68 V90 Q50 98 44 114', role: 'soft' },
    { d: 'M66 74 H94', role: 'soft' },
    { d: 'M108 154 l10 -14 M98 160 l12 -16 M112 142 l8 -10', role: 'ambient' },
    { d: 'M20 40 h0.01 M136 22 h0.01 M104 16 h0.01 M58 14 h0.01' },
    shadow(80, 182, 48),
  ],
  // The envelope of the course by post, in tint, its lessons sliding out,
  // and the wand it is meant for: chapter 25.
  'warlock-prod': [
    { d: 'M30 92 H130 V166 H30 Z M30 92 L80 134 L130 92', role: 'accent' },
    { d: 'M30 92 L36 82 M130 92 L124 82' },
    { d: 'M40 100 V44 L104 34 L114 104' },
    { d: 'M104 34 L120 50 L122 98 M104 34 L106 52 L120 50' },
    {
      d: 'M50 56 L94 49 M50 67 L106 59 M50 78 L107 71 M50 89 L108 82',
      role: 'soft',
    },
    { d: 'M50 98 L58 97 M50 105 L62 103', role: 'soft' },
    { d: 'M16 178 L136 152 L138 156 L18 182 Z' },
    { d: 'M16 178 L40 172 L42 177 M30 175 L32 179', role: 'soft' },
    { d: 'M144 146 L152 138 M146 154 L156 154 M142 160 L148 168' },
    { d: 'M108 148 l10 -14 M118 146 l8 -11 M100 150 l8 -11', role: 'ambient' },
    shadow(80, 192, 58),
  ],
  // The Weasleys' house, floor on floor, all of it crooked, the red roof in
  // tint, boots and a rusty cauldron at the door: chapter 20, film 2.
  'the-burrow': [
    { d: 'M42 40 L78 18 L120 36 L114 48 L46 50 Z', role: 'accent' },
    { d: 'M52 50 L48 82 H106 L108 48' },
    { d: 'M36 84 L112 80 L118 90 L32 94 Z' },
    { d: 'M40 94 L44 122 H122 L114 90' },
    { d: 'M28 124 L132 120 L136 130 L26 134 Z M34 134 V172 H128 V130' },
    {
      d: 'M56 30 V12 H64 V26 M84 20 V6 H92 V24 M102 28 V12 H110 V32 M114 80 V62 H122 V90',
    },
    {
      d: 'M62 58 H76 V72 H62 Z M86 56 H98 V70 H86 Z M56 100 H70 V114 H56 Z M90 98 H106 V112 H90 Z M96 140 H116 V156 H96 Z',
    },
    {
      d: 'M69 58 V72 M92 56 V70 M63 100 V114 M98 98 V112 M106 140 V156',
      role: 'soft',
    },
    { d: 'M58 172 V142 Q67 134 76 142 V172 M72 158 h0.01' },
    {
      d: 'M36 172 V160 H42 V168 L48 172 Z M140 160 Q136 176 146 178 Q156 176 152 160 Z M137 160 H155',
    },
    { d: 'M8 178 V150 M-2 140 L22 136 L24 148 L0 152 Z' },
    {
      d: 'M108 76 l-6 -10 M116 116 l-6 -9 M120 168 l-7 -10 M46 90 l6 -4',
      role: 'ambient',
    },
    shadow(82, 186, 62),
  ],
  // Books as large as paving stones, the one in the middle in tint: chapter
  // 5. The front window they stand in is ours.
  'flourish-and-blotts': [
    { d: 'M8 36 H152 V52 H8 Z M14 52 V178 M146 52 V178' },
    { d: 'M24 62 H136 V152 H24 Z' },
    { d: 'M52 148 V78 L104 72 V148 Z M52 78 L46 82 V148', role: 'accent' },
    { d: 'M62 88 L94 84 V136 H62 Z' },
    {
      d: 'M78 96 L82 106 L92 108 L84 114 L86 124 L78 118 L70 124 L72 114 L64 108 L74 106 Z',
      role: 'soft',
    },
    {
      d: 'M28 152 V96 L40 94 V152 M34 95 V152 M110 152 V90 H120 V152 M120 152 V98 H132 V152',
    },
    {
      d: 'M28 106 H40 M28 140 H40 M110 100 H120 M110 142 H120 M120 108 H132 M120 144 H132',
      role: 'soft',
    },
    { d: 'M20 152 H140 V160 H20 Z M24 160 V178 H136 V160' },
    { d: 'M24 72 H46 M108 72 H136', role: 'soft' },
    {
      d: 'M28 88 l12 -14 M124 86 l9 -11 M112 84 l9 -11 M96 140 l6 -8',
      role: 'ambient',
    },
    { d: 'M4 178 H156' },
    shadow(80, 188, 66),
  ],
  // The racing broom behind the glass, its tail in tint: chapter 5. The balls
  // beside it are ours.
  'quality-quidditch-supplies': [
    { d: 'M16 60 Q80 10 144 60 V160 H16 Z' },
    { d: 'M24 64 Q80 22 136 64 V152 H24 Z', role: 'soft' },
    { d: 'M32 72 L98 108 M30 77 L95 113' },
    {
      d: 'M95 113 Q92 124 112 136 L134 142 Q136 128 128 118 Q114 104 98 108 Z',
      role: 'accent',
    },
    {
      d: 'M100 114 L128 134 M104 110 L132 126 M100 120 L118 134',
      role: 'soft',
    },
    { d: 'M92 104 L88 112 M97 107 L92 116' },
    { d: circle(50, 128, 17) },
    { d: 'M34 122 Q50 132 66 122 M50 111 Q44 128 50 145', role: 'soft' },
    { d: circle(104, 70, 6) },
    {
      d: 'M98 68 Q88 58 78 62 Q84 70 98 72 M110 68 Q120 58 130 64 Q124 71 110 72',
    },
    { d: 'M10 160 H150 V170 H10 Z M18 170 V184 M142 170 V184' },
    {
      d: 'M30 98 l12 -16 M30 110 l8 -10 M112 92 l12 -16 M122 94 l10 -13',
      role: 'ambient',
    },
    shadow(80, 192, 62),
  ],
  // The dark alley of the Dark Arts, narrow and bent, and the poisonous
  // candles a shop there sells, their flames in tint: chapter 21. The stall
  // is ours.
  'knockturn-alley': [
    { d: 'M8 184 V22 L44 10 L38 56 L56 88 L50 184' },
    { d: 'M152 184 V16 L110 6 L118 50 L100 86 L108 184' },
    { d: 'M56 88 Q68 60 60 30 M100 86 Q88 58 96 28', role: 'soft' },
    {
      d: 'M14 54 L32 50 V78 L14 84 Z M23 52 V81 M126 48 L144 52 V84 L126 78 Z M135 50 V81',
    },
    { d: 'M53 100 H76 M60 100 V108 M72 100 V108 M56 108 H80 V120 H56 Z' },
    { d: 'M54 156 H106 V164 H54 Z M60 164 V184 M100 164 V184' },
    { d: 'M62 156 V144 H68 V156 M77 156 V138 H83 V156 M92 156 V146 H98 V156' },
    {
      d: 'M65 140 Q60 134 65 126 Q70 134 65 140 M80 134 Q75 128 80 124 Q85 128 80 134 M95 142 Q90 136 95 128 Q100 136 95 142',
      role: 'accent',
    },
    {
      d: 'M14 118 l12 -14 M14 136 l22 -26 M14 154 l30 -36 M14 172 l32 -38 M146 118 l-12 -14 M146 136 l-22 -26 M146 154 l-30 -36 M146 172 l-32 -38',
      role: 'ambient',
    },
    { d: 'M4 184 H156', role: 'ambient' },
    shadow(80, 194, 50),
  ],
  // The Hand of Glory on its cushion, the candle's flame in tint, and masks
  // on the wall behind it: chapter 21, film 2.
  'borgin-and-burkes': [
    { d: 'M80 30 Q70 20 80 6 Q92 20 80 30', role: 'accent' },
    { d: 'M74 74 V34 H87 V72 M74 42 Q78 46 78 54 M87 40 Q84 46 84 50' },
    {
      d: 'M62 140 V118 Q50 108 48 92 L42 74 Q42 66 49 68 L58 88 L56 58 Q58 50 64 56 L70 84 M92 82 L98 56 Q104 50 106 58 L104 88 L114 78 Q122 76 120 84 L104 112 L98 122 V140',
    },
    { d: 'M70 84 Q72 72 80 72 Q90 72 92 82 Q82 92 70 84' },
    {
      d: 'M66 104 Q80 98 96 104 M72 112 V134 M84 112 V134 M92 114 V130',
      role: 'soft',
    },
    {
      d: 'M24 148 Q18 134 34 138 Q80 128 126 138 Q142 134 136 148 Q142 170 126 166 Q80 174 34 166 Q18 170 24 148',
    },
    {
      d: 'M62 140 Q80 148 98 140 M40 146 Q50 152 58 150 M120 146 Q110 152 102 150',
      role: 'soft',
    },
    {
      d: 'M12 26 Q24 18 36 26 Q38 48 24 60 Q10 48 12 26 M124 26 Q136 18 148 26 Q150 48 136 60 Q122 48 124 26',
    },
    {
      d: 'M24 28 V44 M17 30 Q24 24 31 30 M136 28 V44 M129 30 Q136 24 143 30',
      role: 'soft',
    },
    { d: 'M110 162 l10 -12 M120 162 l8 -10 M100 164 l8 -10', role: 'ambient' },
    shadow(80, 184, 60),
  ],
} satisfies Record<string, Stroke[]>
