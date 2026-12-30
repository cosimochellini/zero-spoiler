import { circle, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The first story's cast. Each is the object the books give them in the
 * first book, drawn by eye from the Harry Potter Wiki's descriptions; no
 * frame of a film or of the show was viewed, and no costume or prop of
 * theirs is copied.
 */
export const CHARACTER_DRAWINGS = {
  // The scar, in tint, through his untidy fringe: chapter 1. His round
  // glasses, taped at the bridge: chapter 2.
  'harry-potter': [
    { d: 'M24 84 Q14 34 62 26 Q74 12 92 24 Q142 22 138 84' },
    {
      d: 'M24 84 L38 62 L44 76 L58 52 L62 64 M138 84 L126 60 L118 74 L104 50 L98 64',
    },
    { d: 'M84 34 L72 54 L82 55 L73 76 L92 50 L83 49 Z', role: 'accent' },
    { d: `${circle(50, 112, 24)} ${circle(110, 112, 24)}` },
    { d: 'M74 106 H86 V116 H74 Z M78 106 V116 M82 106 V116' },
    { d: 'M26 108 L14 100 M134 108 L146 100' },
    { d: 'M36 104 Q40 94 50 93 M96 104 Q100 94 110 93', role: 'soft' },
    {
      d: 'M40 40 Q52 32 60 34 M112 34 Q124 40 128 54 M34 58 Q38 48 46 44',
      role: 'soft',
    },
    {
      d: 'M58 128 l8 -8 M62 130 l6 -6 M118 128 l8 -8 M122 130 l6 -6',
      role: 'ambient',
    },
    shadow(80, 160, 54),
  ],
  // Scabbers, his old rat, asleep, the bald tail in tint: chapter 6,
  // film 1, episode 2.
  'ron-weasley': [
    {
      d: 'M34 134 Q28 92 72 86 Q112 82 122 114 Q126 134 112 138 H44 Q36 138 34 134 Z',
    },
    { d: 'M112 138 Q136 140 142 130 Q142 116 122 112' },
    { d: ellipse(112, 104, 8, 9) },
    {
      d: 'M34 128 Q12 130 16 148 Q22 162 58 156 Q92 150 104 160',
      role: 'accent',
    },
    { d: 'M120 104 Q126 98 132 104', role: 'soft' },
    {
      d: 'M138 128 L152 124 M138 131 L153 133 M137 126 L148 117',
      role: 'soft',
    },
    { d: 'M92 138 Q96 128 106 130 M46 138 Q48 124 64 126', role: 'soft' },
    {
      d: 'M46 112 l6 -8 M56 116 l7 -10 M66 112 l7 -10 M78 114 l7 -10 M88 108 l6 -8 M62 100 l5 -6 M76 98 l5 -6',
      role: 'ambient',
    },
    shadow(80, 172, 56),
  ],
  // The school books, already read, the open one on top with its ribbon in
  // tint: chapter 6, film 1, episode 2.
  'hermione-granger': [
    {
      d: 'M80 62 Q56 44 22 54 V94 Q56 84 80 100 Q104 84 138 94 V54 Q104 44 80 62 Z',
    },
    { d: 'M80 62 V100 M22 94 V100 Q56 90 80 106 Q104 90 138 100 V94' },
    { d: 'M86 60 Q92 92 88 122 L94 116 L99 122 Q102 90 96 55', role: 'accent' },
    {
      d: 'M34 64 Q52 60 70 68 M34 74 Q52 70 70 78 M108 63 Q120 61 128 63 M108 73 Q120 71 128 73',
      role: 'soft',
    },
    { d: 'M32 112 H82 M104 112 H128 V130 H32 Q26 121 32 112' },
    { d: 'M24 130 H134 Q140 141 134 152 H24 Z' },
    { d: 'M128 117 H36 M128 124 H36 M24 136 H132 M24 146 H132', role: 'soft' },
    { d: 'M44 130 V152 M54 130 V152', role: 'soft' },
    { d: 'M64 148 l10 -14 M74 148 l10 -14 M84 148 l10 -14', role: 'ambient' },
    shadow(80, 168, 58),
  ],
  // The half-moon spectacles in tint, over the long beard tucked into his
  // belt, under the tall hat: chapter 1.
  'albus-dumbledore': [
    { d: 'M46 62 Q62 26 96 10 Q98 32 114 62' },
    { d: 'M34 64 Q80 50 126 64 Q80 78 34 64 Z' },
    {
      d: 'M44 82 H74 Q72 98 59 98 Q46 98 44 82 Z M86 82 H116 Q114 98 101 98 Q88 98 86 82 Z M74 84 Q80 78 86 84',
      role: 'accent',
    },
    { d: 'M80 88 L74 100 L84 104 L78 110' },
    { d: 'M42 74 Q32 122 58 166 M118 74 Q128 122 102 166' },
    { d: 'M52 112 Q66 106 78 114 Q92 106 108 112' },
    {
      d: 'M58 120 Q58 146 70 176 M80 118 V182 M102 120 Q102 146 90 176',
      role: 'soft',
    },
    { d: 'M48 164 H112 V174 H48 Z' },
    { d: 'M68 34 l4 4 M84 26 l3 5 M82 46 l5 3', role: 'soft' },
    { d: 'M66 130 q4 14 6 26 M94 130 q-4 14 -6 26', role: 'ambient' },
    shadow(80, 190, 36),
  ],
  // The tabby cat that sits all day on the garden wall, seen from behind,
  // the striped tail in tint: chapter 1, film 1, episode 1.
  'minerva-mcgonagall': [
    {
      d: 'M58 62 L54 34 L70 46 Q80 42 90 46 L106 34 L102 62 Q104 78 92 84 M58 62 Q56 78 68 84',
    },
    { d: 'M68 84 Q44 100 46 142 H114 Q116 100 92 84' },
    {
      d: 'M100 142 Q130 146 134 120 Q134 104 124 104 Q118 108 122 116 Q122 130 100 130',
      role: 'accent',
    },
    { d: 'M72 52 V62 M80 50 V64 M88 52 V62', role: 'soft' },
    {
      d: 'M64 100 Q80 108 96 100 M58 114 Q80 124 102 114 M54 128 Q80 138 100 130',
      role: 'soft',
    },
    { d: 'M14 142 H146 V152 H14 Z M20 152 V176 H140 V152' },
    {
      d: 'M20 164 H140 M50 152 V164 M80 152 V164 M110 152 V164 M36 164 V176 M66 164 V176 M96 164 V176 M126 164 V176',
      role: 'soft',
    },
    { d: 'M52 130 l6 -8 M54 118 l6 -8 M60 106 l5 -7', role: 'ambient' },
    shadow(80, 188, 64),
  ],
  // The borrowed motorbike in the air, its lamp in tint: chapter 1, film 1,
  // episode 1.
  'rubeus-hagrid': [
    { d: `${circle(38, 118, 22)} ${circle(124, 118, 22)}` },
    {
      d: `${circle(38, 118, 14)} ${circle(124, 118, 5)} ${circle(38, 118, 4)}`,
      role: 'soft',
    },
    { d: 'M124 118 L108 66 M118 116 L103 70 M108 66 L94 56 M108 66 L112 58' },
    { d: 'M58 80 Q74 66 100 78 L94 92 H62 Z' },
    { d: 'M22 84 Q36 74 58 82 L62 92 Q42 94 26 92 Z' },
    {
      d: 'M62 92 L70 126 H96 L98 92 M38 118 H72 M74 100 H94 M74 108 H94 M75 116 H94',
    },
    {
      d: `${circle(118, 78, 8)} M128 74 L148 66 M130 80 L152 80 M128 86 L148 94`,
      role: 'accent',
    },
    { d: 'M96 124 Q80 136 20 132', role: 'soft' },
    { d: 'M110 98 A 24 24 0 0 1 144 104', role: 'soft' },
    {
      d: 'M8 156 q8 -8 18 0 q10 -10 20 0 M96 164 q8 -8 18 0 q10 -10 20 0',
      role: 'ambient',
    },
    { d: 'M66 90 l6 -8 M76 90 l7 -9 M86 90 l7 -9', role: 'ambient' },
  ],
  // A book in two shaking hands, the tremor in tint: he is all nerves in the
  // Leaky Cauldron, and says he is there for a book on vampires: chapter 5.
  'quirrell': [
    { d: 'M46 52 L104 40 L114 118 L56 132 Z' },
    { d: 'M46 52 L38 58 L48 138 L56 132 M48 138 L106 124 L114 118' },
    { d: 'M43 62 L51 134 M41 60 L49 137', role: 'soft' },
    { d: 'M56 60 L98 51 L105 110 L63 121 Z', role: 'soft' },
    {
      d: 'M36 96 Q28 98 28 106 Q28 112 36 112 L62 106 Q68 102 64 98 Q60 95 52 97 L42 99 M36 112 Q30 116 32 122 Q34 128 42 126 L64 120 Q70 116 66 112 Q64 109 58 110',
    },
    {
      d: 'M124 82 Q132 84 132 92 Q132 98 124 99 L100 104 Q93 102 96 97 Q98 93 106 92 L117 89 M124 99 Q132 102 130 108 Q128 114 120 114 L102 118 Q95 117 97 111 Q99 108 105 108',
    },
    {
      d: 'M30 122 L14 146 L34 172 L56 136 M130 108 L148 132 L130 164 L108 126',
    },
    { d: 'M20 146 L36 164 M142 132 L128 154', role: 'soft' },
    {
      d: 'M20 90 Q12 98 20 106 M12 86 Q2 98 12 110 M140 76 Q148 84 140 92 M148 72 Q158 84 148 96',
      role: 'accent',
    },
    { d: 'M94 58 l-14 16 M98 68 l-18 20 M100 80 l-12 12', role: 'ambient' },
    shadow(80, 186, 46),
  ],
  // The Potters' house as he left it, its torn roof in tint. Hagrid tells
  // Dumbledore that it was almost destroyed: chapter 1.
  'lord-voldemort': [
    { d: 'M28 152 V92 L20 96 L50 58' },
    {
      d: 'M50 58 L62 72 L68 66 L74 84 L82 78 L88 100 L98 96 L104 116 L116 112 L122 132',
      role: 'accent',
    },
    { d: 'M122 132 V152' },
    { d: 'M34 84 V48 H46 V63 M31 48 H49' },
    { d: 'M50 152 V122 H70 V152' },
    { d: 'M38 98 H54 V112 H38 Z M46 98 V112 M38 105 H54' },
    { d: 'M64 70 L84 38 M76 82 L100 54 M90 98 L114 72 M106 114 L126 94' },
    { d: 'M126 152 L132 140 L142 144 L150 152 M10 152 L16 144 L26 152' },
    { d: 'M94 152 L102 142 L114 152', role: 'soft' },
    {
      d: 'M78 112 H90 M80 122 H94 M78 134 H92 M100 132 H112 M32 122 H42 M34 134 H44',
      role: 'ambient',
    },
    { d: 'M4 152 H156 M16 162 H60 M78 162 H146 M40 172 H112', role: 'ambient' },
  ],
  // The black robe with the silver clasp he is being fitted for, on its
  // stand, the clasp in tint: chapter 5.
  'draco-malfoy': [
    { d: 'M62 40 Q80 52 98 40 L122 56 L134 140 Q80 156 26 140 L38 56 Z' },
    { d: 'M62 40 Q60 30 70 28 H90 Q100 30 98 40' },
    { d: 'M76 48 L70 148 M84 48 L92 148' },
    {
      d: `${circle(70, 56, 6)} ${circle(92, 56, 6)} M76 56 Q81 62 86 56`,
      role: 'accent',
    },
    {
      d: 'M48 66 Q46 104 42 142 M112 66 Q114 104 118 142 M60 72 Q58 110 56 146 M100 72 Q104 110 106 146',
      role: 'soft',
    },
    {
      d: 'M80 28 V16 M74 16 H86 M80 152 V168 M54 172 L80 164 L106 172',
      role: 'soft',
    },
    {
      d: 'M34 136 l8 -10 M46 140 l8 -10 M110 140 l8 -10 M122 136 l6 -8 M36 116 l7 -9 M118 118 l7 -9',
      role: 'ambient',
    },
    shadow(80, 184, 48),
  ],
  // His toad, always about to leave, the warts on its back in tint:
  // chapter 6, film 1, episode 2.
  'neville-longbottom': [
    {
      d: 'M22 124 Q30 78 82 72 Q104 58 122 74 Q148 84 146 102 Q142 116 120 116',
    },
    { d: circle(114, 78, 10) },
    { d: 'M22 124 Q18 144 44 146 Q62 146 62 132 Q56 112 34 116' },
    {
      d: 'M120 116 Q118 134 126 146 M104 120 Q102 136 104 146 M62 140 Q84 146 104 138',
    },
    {
      d: 'M126 146 L144 150 M126 146 L134 154 M126 146 L120 154 M104 146 L112 153 M104 146 L96 153 M44 146 L28 154 M44 146 L46 155',
    },
    {
      d: `${circle(56, 96, 5)} ${circle(76, 88, 4)} ${circle(74, 106, 5)} ${circle(94, 96, 4)} ${circle(44, 108, 3)}`,
      role: 'accent',
    },
    { d: 'M124 106 Q136 108 144 102 M114 74 V82', role: 'soft' },
    { d: 'M84 130 l7 -9 M94 130 l7 -9 M72 132 l6 -8', role: 'ambient' },
    shadow(84, 168, 60),
  ],
  // Broad shoulders from behind, a bodyguard's, the back of the collar in
  // tint: chapter 6, film 1.
  'crabbe': [
    { d: 'M54 62 Q50 24 80 22 Q110 24 106 62' },
    {
      d: 'M54 56 Q58 46 64 50 Q72 42 80 48 Q88 42 96 50 Q102 46 106 56',
      role: 'soft',
    },
    {
      d: 'M54 48 Q46 46 48 56 Q50 62 55 60 M106 48 Q114 46 112 56 Q110 62 105 60',
    },
    { d: 'M56 62 Q80 78 104 62 L110 74 Q80 92 50 74 Z', role: 'accent' },
    { d: 'M50 74 Q20 78 14 108 L10 158 H150 L146 108 Q140 78 110 74' },
    {
      d: 'M34 158 Q32 126 38 108 M126 158 Q128 126 122 108 M80 86 V158',
      role: 'soft',
    },
    { d: 'M58 104 Q62 130 58 156 M102 104 Q98 130 102 156', role: 'soft' },
    {
      d: 'M128 118 l10 -10 M130 130 l12 -12 M130 142 l14 -14 M132 154 l12 -12',
      role: 'ambient',
    },
    shadow(80, 174, 66),
  ],
  // A heavy fist on the compartment door, its sleeve in tint: chapter 6,
  // film 1.
  'goyle': [
    {
      d: 'M50 74 Q44 44 60 42 Q70 40 72 52 Q74 38 86 40 Q96 42 95 54 Q102 44 111 50 Q118 56 114 78',
    },
    { d: 'M50 74 Q46 96 58 108 H104 Q116 96 114 78' },
    { d: 'M50 74 Q66 66 88 76 Q98 82 90 90 Q74 86 58 90' },
    { d: 'M72 52 V68 M95 54 V74', role: 'soft' },
    {
      d: 'M54 108 H108 L112 126 H50 Z M50 126 L42 164 H122 L112 126',
      role: 'accent',
    },
    {
      d: 'M58 48 Q62 46 66 50 M80 46 Q86 44 90 48 M102 54 Q106 52 110 56',
      role: 'soft',
    },
    { d: 'M136 18 V178 M22 18 V178 M22 18 H136', role: 'soft' },
    {
      d: 'M98 104 l10 -12 M104 106 l8 -10 M96 160 l12 -16 M106 160 l10 -14 M86 160 l12 -16',
      role: 'ambient',
    },
    shadow(80, 188, 50),
  ],
  // The prefect's badge, in tint, pinned to the front of his robes: chapter 6,
  // film 1, episode 2. A star stands in for its letter.
  'percy-weasley': [
    {
      d: 'M 35.8 38 H 124.2 V 95.8 Q 124.2 136.6 80 157 Q 35.8 136.6 35.8 95.8 Z',
      role: 'accent',
    },
    { d: 'M 46 48.2 H 114 V 94.1 Q 114 126.4 80 143.4 Q 46 126.4 46 94.1 Z' },
    {
      d: 'M 80 61.8 L 86.8 80.5 H 105.5 L 90.2 92.4 L 95.3 112.8 L 80 100.9 L 64.7 112.8 L 69.8 92.4 L 54.5 80.5 H 73.2 Z',
    },
    {
      d: 'M 124.2 38 L 132.7 44.8 V 99.2 Q 131 140 83.4 163.8 L 80 157',
      role: 'soft',
    },
    { d: 'M30 20 Q24 100 8 176 M136 20 Q140 100 152 176' },
    {
      d: 'M80 164 V184 M56 150 Q50 168 48 184 M108 150 Q112 168 114 184',
      role: 'soft',
    },
    {
      d: 'M108 128 l12 -16 M100 138 l22 -28 M16 168 l12 -18 M20 176 l14 -20 M132 176 l10 -14',
      role: 'ambient',
    },
    { d: 'M8 176 Q80 196 152 176', role: 'ambient', dashed: true },
  ],
  // Harry's trunk, which the twins lift onto the train, its lock in tint:
  // chapter 6.
  'fred-weasley': [
    { d: 'M22 84 H120 V146 H22 Z M120 84 L142 72 V132 L120 146' },
    { d: 'M22 84 Q24 56 46 54 H124 Q142 56 142 72 M120 84 Q122 58 124 54' },
    {
      d: 'M44 55 Q38 66 38 84 V146 M50 54 Q45 66 46 84 V146 M96 54 Q94 66 94 84 V146 M103 54 Q102 66 102 84 V146',
      role: 'soft',
    },
    { d: 'M62 78 H80 V98 H62 Z M71 85 V91', role: 'accent' },
    { d: 'M127 100 Q136 96 136 106 Q134 114 127 116' },
    { d: 'M22 136 H120', role: 'soft' },
    { d: 'M60 30 Q70 20 82 26 M54 42 Q70 34 88 40', role: 'soft' },
    {
      d: 'M108 140 l8 -10 M108 126 l8 -10 M108 112 l8 -10 M28 128 l6 -8 M28 114 l6 -8',
      role: 'ambient',
    },
    { d: 'M4 156 H156 M12 163 H148', role: 'ambient' },
  ],
  // An owl with a letter: he and Fred promise to send plenty, the letter in
  // tint: chapter 6.
  'george-weasley': [
    { d: 'M56 70 Q52 34 80 32 Q108 34 104 70 Q112 108 80 124 Q48 108 56 70 Z' },
    { d: `${circle(70, 56, 9)} ${circle(90, 56, 9)}` },
    { d: 'M70 56 h0.01 M90 56 h0.01 M80 60 L76 67 L80 73 L84 67 Z' },
    { d: 'M58 40 L52 26 L68 34 M102 40 L108 26 L92 34' },
    {
      d: 'M55 74 Q26 60 10 78 Q22 84 20 92 Q32 92 34 102 Q46 100 54 106 M105 74 Q134 60 150 78 Q138 84 140 92 Q128 92 126 102 Q114 100 106 106',
    },
    { d: 'M50 134 H110 V164 H50 Z M50 134 L80 152 L110 134', role: 'accent' },
    { d: 'M72 122 L70 134 M76 124 V134 M84 124 V134 M88 122 L90 134' },
    {
      d: 'M66 84 q4 5 8 0 M78 84 q4 5 8 0 M72 96 q4 5 8 0 M84 96 q4 5 8 0',
      role: 'soft',
    },
    {
      d: 'M26 74 L38 90 M40 72 L48 88 M134 74 L122 90 M120 72 L112 88',
      role: 'ambient',
    },
    shadow(80, 182, 36),
  ],
  // The girl on the platform who waves the train off, her long hair in tint:
  // chapter 6.
  'ginny-weasley': [
    {
      d: 'M58 48 Q60 22 82 22 Q104 24 104 50 L110 108 Q82 120 54 108 Z',
      role: 'accent',
    },
    {
      d: 'M70 30 Q66 68 68 110 M82 24 V114 M94 32 Q98 68 96 110',
      role: 'soft',
    },
    { d: 'M55 92 Q44 98 42 112 L36 160 H126 L120 112 Q118 98 109 92' },
    { d: 'M112 96 L132 62 L142 68 L120 112' },
    { d: 'M132 62 L130 48 M135 62 V44 M139 64 L143 47 M142 68 L149 56' },
    { d: 'M62 118 L58 158 M100 118 L104 158', role: 'soft' },
    {
      d: 'M44 140 l8 -10 M46 154 l8 -10 M108 154 l8 -10 M106 140 l8 -10',
      role: 'ambient',
    },
    { d: 'M8 168 H152 M14 176 H146', role: 'ambient' },
  ],
  // His hooked nose, in tint, between curtains of black hair, as Harry sees
  // him across the hall at the first feast: chapter 7, film 1, episode 2.
  'severus-snape': [
    {
      d: 'M78 24 Q40 20 32 62 Q26 100 34 134 Q42 142 52 136 Q46 96 58 62 Q64 46 78 40',
    },
    {
      d: 'M78 24 Q120 18 128 62 Q134 100 126 134 Q118 142 108 136 Q114 96 102 62 Q96 46 78 40',
    },
    { d: 'M54 118 Q62 144 80 150 Q98 144 106 118' },
    {
      d: 'M82 62 Q70 72 66 92 Q60 108 68 116 Q74 112 84 114 Q90 112 90 106',
      role: 'accent',
    },
    { d: 'M66 142 V158 M94 142 V158' },
    {
      d: 'M66 154 L56 148 L24 168 Q16 174 14 186 H146 Q144 174 136 168 L104 148 L94 154 L80 172 Z',
    },
    { d: 'M80 172 V186', role: 'soft' },
    {
      d: 'M40 58 Q34 92 42 130 M50 48 Q40 84 46 116 M120 58 Q126 92 118 130 M110 48 Q120 84 114 116',
      role: 'ambient',
    },
    {
      d: 'M30 184 L42 170 M42 184 L54 168 M118 184 L106 168 M130 184 L118 170',
      role: 'ambient',
    },
  ],
  // The pile of books he stands on to see over his desk, and his wand, in
  // tint: chapter 8, film 1.
  'flitwick': [
    { d: 'M36 138 H118 V156 H36 Q30 147 36 138 Z' },
    { d: 'M46 120 H130 Q136 129 130 138 H46 Z' },
    { d: 'M40 104 H112 V120 H40 Q34 112 40 104 Z' },
    {
      d: 'M42 143 H118 M42 150 H118 M46 126 H128 M46 132 H128 M44 109 H112 M44 115 H112',
      role: 'soft',
    },
    { d: 'M46 88 L104 34 L108 38 L50 92 Q44 94 46 88 Z', role: 'accent' },
    { d: 'M58 77 L62 81 M64 71 L68 75', role: 'soft' },
    { d: 'M116 26 L122 14 M120 34 L134 30 M106 24 L104 12 M116 42 L126 48' },
    {
      d: 'M96 154 l8 -14 M106 154 l8 -14 M116 136 l8 -14 M106 136 l8 -14',
      role: 'ambient',
    },
    shadow(82, 172, 54),
  ],
  // Mrs Norris, his scrawny cat, on the prowl, the ridge of her back in tint:
  // chapter 8. She tells nothing more of him than chapter 7 does.
  'filch': [
    { d: 'M46 84 Q56 72 66 82 Q80 90 96 78 Q112 70 122 86', role: 'accent' },
    {
      d: 'M122 86 Q140 78 142 54 Q142 34 130 30 Q122 32 126 40 Q134 48 130 62 Q126 74 116 76',
    },
    {
      d: 'M46 84 L44 66 L35 76 L24 74 L18 62 L14 80 Q8 90 14 98 L10 104 Q20 112 32 108 Q42 104 46 96',
    },
    { d: 'M46 96 Q50 112 62 114 Q84 104 104 112' },
    { d: 'M52 110 L44 134 L32 160 L24 164 H36 L52 138 L62 114' },
    { d: 'M64 113 L70 138 L66 164 H78 L80 138 L76 109' },
    { d: 'M122 86 Q130 102 122 114 L132 136 L126 164 H138 L142 134 L132 112' },
    { d: 'M104 112 L110 130 L98 164 H110 L120 134 L116 116', role: 'soft' },
    {
      d: 'M68 90 Q64 100 68 108 M78 92 Q74 100 78 106 M88 90 Q84 98 88 105 M98 86 Q95 96 98 106',
      role: 'soft',
    },
    { d: 'M12 100 L0 98 M13 103 L2 108', role: 'soft' },
    { d: 'M108 86 l6 8 M112 82 l7 10 M116 80 l6 8', role: 'ambient' },
    shadow(80, 178, 62),
  ],
  // The bundle of walking sticks that floats over the first-years, one in
  // tint: chapter 7.
  'peeves': [
    { d: 'M40 150 L74 38 Q80 18 96 26 Q104 34 96 42' },
    { d: 'M58 156 L84 56 Q92 34 108 46 Q114 56 104 62', role: 'accent' },
    { d: 'M78 158 L100 74 Q110 56 124 70 Q126 80 116 82' },
    { d: 'M34 142 L56 44 Q54 22 38 28 Q30 36 38 42' },
    { d: 'M50 98 Q72 90 98 104 M48 106 Q70 98 96 112' },
    {
      d: 'M72 95 L62 82 Q54 90 66 96 M74 95 L86 84 Q92 94 78 98',
      role: 'soft',
    },
    {
      d: 'M20 60 L10 56 M18 80 H6 M132 100 L146 98 M128 118 L142 124',
      role: 'soft',
    },
    {
      d: 'M46 128 l6 2 M64 132 l6 2 M84 134 l6 2 M40 116 l5 1',
      role: 'ambient',
    },
    shadow(66, 184, 42),
  ],
  // A centaur from behind, turned to the stars, the pale tail in tint:
  // chapter 15, film 1.
  'firenze': [
    { d: 'M96 56 Q94 34 108 32 Q122 34 120 56' },
    { d: 'M96 44 Q92 62 98 68 M120 44 Q124 62 118 68', role: 'soft' },
    { d: 'M98 62 Q84 66 84 82 L88 104 M118 62 Q134 66 134 82 L130 112' },
    { d: 'M84 82 L74 104 L80 116 M134 82 L142 104 L136 116', role: 'soft' },
    {
      d: 'M88 104 Q58 96 42 108 Q34 116 38 130 Q62 142 100 134 Q126 134 130 112',
    },
    {
      d: 'M42 106 Q24 112 24 138 Q26 152 16 162 Q34 160 36 142 Q36 126 40 122',
      role: 'accent',
    },
    {
      d: 'M42 132 L50 148 L44 170 H52 L60 148 L60 137 M66 138 L68 170 H76 L78 137',
    },
    {
      d: 'M104 134 L104 170 H112 L114 133 M120 130 L128 148 L124 168 H132 L138 146 L130 118',
    },
    {
      d: 'M34 28 v8 M30 32 h8 M62 46 v6 M59 49 h6 M54 18 h0.01 M78 24 h0.01 M142 24 v6 M139 27 h6',
      role: 'soft',
    },
    {
      d: 'M50 126 l6 -10 M60 130 l7 -12 M72 131 l7 -12 M84 130 l7 -12',
      role: 'ambient',
    },
    shadow(84, 180, 58),
  ],
  // A wand in its narrow box, the lid off, the wand in tint: chapter 5,
  // film 1, episode 2.
  'ollivander': [
    { d: 'M16 112 L128 72 L140 88 L28 130 Z' },
    { d: 'M28 130 V146 L140 104 V88 M16 112 V128 L28 146' },
    {
      d: 'M34 118 L104 91 L126 85 L107 97 L37 124 Q31 123 34 118 Z',
      role: 'accent',
    },
    { d: 'M48 112 L52 118 M56 109 L60 115', role: 'soft' },
    {
      d: 'M24 78 L112 44 L122 56 L34 92 Z M34 92 V100 L122 64 V56 M24 78 V86 L34 100',
    },
    { d: 'M58 76 L90 63 L95 69 L63 82 Z', role: 'soft' },
    {
      d: 'M40 136 l8 -5 M56 130 l8 -5 M72 124 l8 -5 M88 118 l8 -5 M104 112 l8 -5 M120 106 l8 -5',
      role: 'ambient',
    },
    { d: 'M20 114 L128 76', role: 'soft' },
    shadow(82, 164, 60),
  ],
  // The kitchen scissors she cuts Harry's hair with, one lock in tint:
  // chapter 2, episode 1.
  'petunia-dursley': [
    { d: `${circle(50, 142, 18)} ${circle(104, 146, 18)}` },
    { d: `${circle(50, 142, 11)} ${circle(104, 146, 11)}`, role: 'soft' },
    { d: 'M60 127 L78 96 L112 26 Q116 60 90 104 L94 131' },
    { d: 'M94 131 L76 96 L44 30 Q38 62 66 106 L60 127' },
    { d: circle(78, 101, 4) },
    {
      d: 'M124 88 Q142 92 138 108 Q132 122 146 130 M128 98 Q136 104 132 116 M120 96 Q128 108 124 118',
      role: 'accent',
    },
    { d: 'M104 48 L86 88 M52 50 L70 88', role: 'soft' },
    { d: 'M96 76 l8 -8 M92 86 l10 -11 M100 64 l7 -7', role: 'ambient' },
    shadow(78, 178, 50),
  ],
  // The big moustache over his collar and tie, in tint: chapter 1.
  'vernon-dursley': [
    {
      d: 'M80 56 Q60 40 38 62 Q28 76 14 70 Q26 92 54 86 Q72 82 80 70 Q88 82 106 86 Q134 92 146 70 Q132 76 122 62 Q100 40 80 56 Z',
      role: 'accent',
    },
    { d: 'M68 54 Q64 34 80 32 Q96 34 92 54' },
    { d: 'M20 82 Q26 108 48 116 M140 82 Q134 108 112 116' },
    { d: 'M48 116 L66 104 L80 122 L94 104 L112 116 L98 138 L80 122 L62 138 Z' },
    { d: 'M72 130 H88 L94 172 L80 184 L66 172 Z' },
    { d: 'M48 116 Q20 124 12 164 M112 116 Q140 124 148 164' },
    { d: 'M74 142 L90 152 M71 156 L92 168', role: 'soft' },
    {
      d: 'M46 66 Q54 60 64 64 M96 64 Q106 60 114 66 M42 76 Q54 76 64 70 M96 70 Q106 76 118 76',
      role: 'soft',
    },
    {
      d: 'M116 140 l12 -12 M118 152 l16 -16 M120 164 l18 -18',
      role: 'ambient',
    },
  ],
  // His birthday presents in a pile, the ribbon of the top one in tint:
  // chapter 2, film 1, episode 1.
  'dudley-dursley': [
    { d: 'M18 116 H86 V158 H18 Z M86 116 L96 108 V150 L86 158' },
    {
      d: 'M100 124 H138 V158 H100 Z M100 124 L108 116 H146 L138 124 M146 116 V150 L138 158',
    },
    {
      d: 'M34 76 H104 V116 H34 Z M34 76 L44 68 H114 L104 76 M114 68 V108 L104 116',
    },
    { d: 'M54 42 H94 V68 M54 42 V68 M54 42 L60 36 H100 L94 42 M100 36 V68' },
    {
      d: 'M72 42 V68 M78 42 V68 M75 38 Q56 16 60 34 Q64 40 75 38 Q94 16 92 32 Q88 40 75 38',
      role: 'accent',
    },
    {
      d: 'M48 116 V158 M56 116 V158 M34 92 H104 M34 98 H104 M118 124 V158',
      role: 'soft',
    },
    { d: 'M70 76 V116 M18 134 H48 M56 134 H86', role: 'soft' },
    {
      d: 'M88 130 l6 -6 M88 142 l6 -6 M106 90 l6 -6 M106 102 l6 -6 M140 136 l5 -5 M140 148 l5 -5',
      role: 'ambient',
    },
    shadow(82, 174, 66),
  ],
} satisfies Record<string, Stroke[]>

/**
 * The turban he wears from the first feast, wound tight, its loose end in
 * tint: chapter 7.
 */
export const TURBAN: Stroke[] = [
  { d: 'M34 104 Q22 52 78 38 Q136 40 128 104' },
  {
    d: 'M34 104 Q80 84 128 104 Q126 122 118 126 Q80 108 44 126 Q36 120 34 104 Z',
  },
  { d: 'M30 88 Q66 58 124 78 M32 72 Q66 44 114 58 M46 54 Q70 38 98 44' },
  { d: 'M124 78 Q104 96 92 118 M114 58 Q84 76 62 114', role: 'soft' },
  {
    d: 'M118 122 Q134 134 126 150 Q122 162 132 172 L114 170 Q106 158 112 146 Q116 134 104 118',
    role: 'accent',
  },
  { d: 'M72 44 Q80 32 90 40 Q88 50 78 50 Z', role: 'soft' },
  {
    d: 'M112 90 l8 -8 M116 98 l8 -8 M106 72 l8 -7 M98 60 l7 -6',
    role: 'ambient',
  },
  { d: 'M52 128 Q48 148 58 160 M96 124 Q100 140 96 152', role: 'soft' },
  shadow(78, 182, 46),
]

/**
 * Quirrell with the turban off: the cloth he unwinds in front of the mirror
 * lies in loops, its end still in tint: chapter 17, film 1.
 */
export const TURBAN_UNWOUND: Stroke[] = [
  {
    d: 'M22 148 Q14 122 48 120 Q92 116 100 134 Q104 150 70 152 Q36 156 22 148 Z',
  },
  {
    d: 'M36 140 Q36 130 58 130 Q82 130 84 138 Q80 144 58 144 Q40 146 36 140 Z',
  },
  { d: 'M48 120 Q40 104 62 98 Q100 92 108 108 Q112 120 98 130' },
  { d: 'M62 98 Q84 110 108 108', role: 'soft' },
  {
    d: 'M100 134 Q124 138 126 114 Q126 92 112 78 Q96 60 112 38 L128 30 Q132 40 126 46 Q114 62 128 78 Q146 96 144 120 Q140 152 98 146',
    role: 'accent',
  },
  { d: 'M112 78 Q120 84 128 78 M126 114 Q136 118 144 116', role: 'soft' },
  { d: 'M42 126 Q62 120 90 126 M56 104 Q80 100 100 104', role: 'soft' },
  {
    d: 'M28 142 l6 -8 M44 150 l6 -5 M70 150 l8 -6 M86 146 l8 -8',
    role: 'ambient',
  },
  shadow(80, 168, 64),
]
