import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The first story's cast. Each is the object the books give them, or their own
 * features, in the books, drawn by eye from the Harry Potter Wiki's
 * descriptions; no frame of a film or of the show was viewed, and no costume
 * or prop of theirs is copied.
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
  // Ron himself, as the books describe him: red hair in tint, freckles and a
  // long nose, in a jumper. Draco knows him by the hair and the freckles:
  // chapter 6. The first film's actor has neither the freckles nor the nose.
  'ron-weasley': [
    {
      d: 'M44 88 Q36 66 44 46 L36 42 Q50 22 70 24 L72 14 Q84 18 88 24 Q112 22 122 42 L130 42 Q126 52 122 58 Q124 74 116 88 L110 70 L102 78 L96 58 L84 72 L76 56 L66 74 L58 62 L50 74 Z',
      role: 'accent',
    },
    {
      d: 'M47 84 Q46 112 56 128 Q68 146 80 147 Q94 146 105 128 Q114 112 113 84',
    },
    {
      d: 'M46 90 Q34 84 34 98 Q36 114 50 114 M114 90 Q126 84 126 98 Q124 114 110 114',
    },
    { d: 'M82 82 L77 116 Q76 124 84 124 Q90 124 90 118' },
    {
      d: dots([
        [58, 104],
        [64, 110],
        [57, 113],
        [68, 103],
        [66, 118],
        [99, 104],
        [105, 110],
        [96, 112],
        [103, 118],
        [94, 120],
      ]),
    },
    { d: 'M66 142 V158 M95 142 V158' },
    { d: 'M58 156 Q80 172 103 156 L106 166 Q80 184 55 166 Z' },
    { d: 'M55 162 Q28 166 20 190 M106 162 Q132 166 140 190' },
    {
      d: 'M60 40 Q66 32 74 32 M94 34 Q106 36 112 46 M52 56 Q54 50 58 48',
      role: 'soft',
    },
    { d: 'M66 164 V173 M74 167 V176 M87 167 V176 M95 164 V173', role: 'soft' },
    {
      d: 'M100 134 l8 -10 M94 140 l14 -18 M118 186 l8 -12 M126 188 l7 -11',
      role: 'ambient',
    },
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
  // The Potters' house, its roof burst open by the flash of green light, in
  // tint. Hagrid says that the house was almost destroyed: chapter 1. Harry
  // remembers the light: chapter 2. In the show he dreams of it: episode 1.
  'lord-voldemort': [
    {
      d: 'M60 84 L26 58 L56 58 L50 22 L74 44 L85 6 L95 44 L121 20 L113 56 L142 56 L108 82',
      role: 'accent',
    },
    {
      d: 'M26 172 V112 L14 118 L46 82 L54 92 L58 104 L66 98 L72 114 L82 104 L92 118 L104 106 L108 96 L114 88 L148 118 L134 112 V172',
    },
    { d: 'M68 172 V138 H92 V172 M80 138 V172' },
    { d: 'M36 124 H56 V144 H36 Z M46 124 V144 M36 134 H56' },
    { d: 'M104 124 H124 V144 H104 Z M114 124 V144 M104 134 H124' },
    { d: 'M70 92 L74 70 M84 90 L85 60 M98 92 L96 70', role: 'soft' },
    {
      d: 'M8 82 L16 74 L22 84 Z M140 80 L150 72 L152 86 Z M22 34 L32 28 L34 38 Z M130 28 L140 24 L140 36 Z',
    },
    { d: 'M30 122 L40 112 M116 104 L128 114', role: 'soft' },
    {
      d: 'M32 154 H50 M38 162 H60 M102 154 H118 M108 162 H128',
      role: 'ambient',
    },
    { d: 'M4 172 H156 M16 182 H64 M82 182 H146', role: 'ambient' },
  ],
  // Draco himself, in profile: a pale, pointed face and sleek white-blond
  // hair, in tint, as the wiki describes him from the later books, over the
  // collar of the robe he is being fitted for: chapter 5.
  'draco-malfoy': [
    {
      d: 'M56 60 Q54 40 72 30 Q100 16 124 36 Q146 58 140 94 Q138 114 130 128 L124 116 L118 124 L112 110 Q116 94 106 82 Q98 72 84 70 Q66 68 56 60 Z',
      role: 'accent',
    },
    {
      d: 'M56 60 Q48 74 48 82 L30 104 Q30 110 44 110 Q46 118 44 124 L40 142 Q42 150 52 148 L92 130 Q102 124 106 112',
    },
    { d: 'M106 84 Q96 78 92 88 Q90 100 98 108 Q104 110 107 104' },
    { d: 'M84 134 Q86 148 78 160 M120 118 Q120 140 128 152' },
    {
      d: 'M78 160 L66 148 Q58 160 60 176 L92 188 L134 172 Q140 158 132 146 L128 152 Q108 168 78 160 Z',
    },
    { d: 'M60 176 Q38 180 28 194 M134 172 Q148 178 152 192' },
    {
      d: 'M66 54 Q100 54 118 80 Q124 94 122 106 M72 42 Q110 40 128 74 Q132 90 130 104 M90 31 Q116 32 130 56',
      role: 'soft',
    },
    { d: 'M98 94 Q96 88 101 88', role: 'soft' },
    {
      d: 'M70 138 l12 -14 M80 134 l14 -16 M94 156 l10 -16 M106 156 l10 -16',
      role: 'ambient',
    },
    { d: 'M100 182 l10 -14 M112 178 l10 -14 M124 174 l8 -12', role: 'ambient' },
  ],
  // The Remembrall his grandmother sends him, the smoke in it in tint: a glass
  // ball that shows when he has forgotten something. Chapter 9, film 1.
  'neville-longbottom': [
    { d: circle(80, 78, 50) },
    {
      d: 'M44 92 Q58 76 74 88 Q90 100 104 86 Q112 72 98 68 Q86 68 90 78 M50 70 Q60 54 74 62 Q86 68 92 54 Q94 42 82 42 Q74 46 79 52 M58 108 Q74 98 88 106 Q100 112 110 100',
      role: 'accent',
    },
    { d: 'M42 62 Q50 42 68 36', role: 'soft' },
    { d: 'M38 105 Q22 96 18 106 Q18 118 36 134 Q46 152 60 158 V184' },
    { d: 'M108 184 V160 Q128 150 134 130 Q146 112 140 104 Q132 98 122 108' },
    { d: 'M38 105 Q46 116 50 128 M122 108 Q116 118 110 126' },
    { d: 'M50 128 Q60 140 72 130 Q82 142 92 130 Q102 138 110 126' },
    { d: 'M72 130 Q74 142 72 150 M92 130 Q92 142 90 150', role: 'soft' },
    { d: 'M56 184 H112 M56 184 V196 M112 184 V196' },
    { d: 'M112 114 l12 -16 M104 120 l8 -9 M120 100 l7 -11', role: 'ambient' },
    { d: 'M100 178 l8 -12 M114 156 l12 -18 M92 180 l6 -9', role: 'ambient' },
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
  // The Beater's bat he hits a Bludger with, for Gryffindor, the Bludger in
  // tint: chapter 11, film 1.
  'fred-weasley': [
    { d: circle(46, 58, 27), role: 'accent' },
    {
      d: 'M74 154 L72 118 Q62 92 63 58 Q65 40 80 40 Q95 40 97 58 Q98 92 88 118 L86 154 Z',
      transform: 'translate(16 10) rotate(32 80 100)',
    },
    {
      d: 'M71 154 H89 V163 H71 Z',
      transform: 'translate(16 10) rotate(32 80 100)',
    },
    {
      d: 'M73 124 L87 130 M73 132 L87 138 M74 140 L86 146',
      role: 'soft',
      transform: 'translate(16 10) rotate(32 80 100)',
    },
    {
      d: 'M72 60 Q72 88 78 110 M80 52 Q79 70 81 84',
      role: 'soft',
      transform: 'translate(16 10) rotate(32 80 100)',
    },
    {
      d: 'M88 66 l6 -8 M88 78 l8 -11 M87 90 l8 -11 M85 102 l7 -10',
      role: 'ambient',
      transform: 'translate(16 10) rotate(32 80 100)',
    },
    { d: 'M30 50 Q34 40 44 38', role: 'soft' },
    { d: 'M48 78 l16 -22 M40 78 l22 -30 M57 77 l10 -14', role: 'ambient' },
    { d: 'M14 34 L6 26 M24 24 L18 14 M10 48 L0 44' },
    shadow(80, 186, 50),
  ],
  // A toilet seat: he promises to send Ginny one from Hogwarts. The seat in
  // tint: chapter 6.
  'george-weasley': [
    { d: 'M38 104 Q24 26 80 22 Q136 26 122 104 Z' },
    { d: 'M47 96 Q38 36 80 32 Q122 36 113 96', role: 'soft' },
    { d: 'M50 104 V114 H64 V104 M96 104 V114 H110 V104' },
    {
      d: 'M44 114 H116 Q142 122 138 142 Q130 172 80 174 Q30 172 22 142 Q18 122 44 114 Z M56 124 H104 Q118 128 114 140 Q106 156 80 157 Q54 156 46 140 Q42 128 56 124 Z',
      role: 'accent',
    },
    { d: 'M22 142 V150 Q30 182 80 184 Q130 182 138 150 V142' },
    { d: 'M48 143 Q54 133 62 132 H98 Q106 133 112 143', role: 'soft' },
    { d: 'M34 136 Q34 128 44 123', role: 'soft' },
    { d: 'M96 88 l12 -17 M84 88 l24 -34 M102 90 l8 -11', role: 'ambient' },
    { d: 'M112 176 l8 -9 M120 173 l8 -9 M104 179 l7 -8', role: 'ambient' },
    shadow(80, 192, 58),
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
  // The chains he keeps in his office, well oiled, the cuffs in tint. He
  // tells the first-years of them on the way to a detention: chapter 15.
  'filch': [
    { d: 'M58 14 H102 V34 H58 Z' },
    { d: `${circle(66, 24, 2)} ${circle(94, 24, 2)}`, role: 'soft' },
    { d: 'M74 34 V42 Q74 52 80 52 Q86 52 86 42 V34' },
    {
      d: `${ellipse(70, 58, 6, 10)} ${ellipse(60, 84, 6, 10)} ${ellipse(50, 110, 6, 10)} ${ellipse(90, 58, 6, 10)} ${ellipse(100, 84, 6, 10)} ${ellipse(110, 110, 6, 10)}`,
    },
    {
      d: 'M67 65 L63 77 M57 91 L53 103 M47 117 L45 124 M93 65 L97 77 M103 91 L107 103 M113 117 L115 124',
    },
    {
      d: `${ellipse(42, 146, 28, 20)} ${ellipse(42, 142, 19, 11)} ${ellipse(118, 146, 28, 20)} ${ellipse(118, 142, 19, 11)}`,
      role: 'accent',
    },
    {
      d: 'M14 146 V160 Q20 180 42 180 Q64 180 70 160 V146 M90 146 V160 Q96 180 118 180 Q140 180 146 160 V146',
    },
    {
      d: 'M36 166 V180 M48 166 V180 M112 166 V180 M124 166 V180',
      role: 'soft',
    },
    {
      d: dots([
        [42, 173],
        [118, 173],
      ]),
      role: 'soft',
    },
    {
      d: 'M54 176 l8 -11 M60 172 l8 -11 M130 176 l8 -11 M136 172 l8 -11',
      role: 'ambient',
    },
    {
      d: 'M20 40 H44 M116 40 H140 M8 66 H34 M126 66 H152 M18 92 H36 M124 92 H142',
      role: 'ambient',
    },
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
