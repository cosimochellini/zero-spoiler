import type { Redrawings, Stroke } from '~/data/art/stroke'
import { NOT_SHOWN } from '~/data/series/harry-potter/records/saga'
import { circle, shadow } from '~/lib/svg/primitives'

/** The stone cell, its barred window and the ring that holds the chain. */
const CELL: Stroke[] = [
  { d: 'M104 14H142V56H104ZM117 14V56M130 14V56' },
  { d: 'M10 170H150' },
  {
    d: 'M10 24H42M22 24V40M10 40H34M108 76H146M128 76V92M116 92H150',
    role: 'ambient',
  },
  { d: circle(138, 112, 5) },
]

/**
 * The centaurs, the giants, the winged horses and the Department of Mysteries,
 * from the fifth story, as the Harry Potter Wiki gives the books'
 * descriptions. Where the books give no looks, the comment says what is ours.
 * No frame of a film or of the show was viewed. A chapter is the site's: book 5
 * starts at 95.
 */
export const PHOENIX_LAST_DRAWINGS = {
  // A black centaur, wilder than the other one, with a beard, his hair in
  // tint: chapter 15. That he rears is ours.
  'bane': [
    {
      d: 'M118 20Q108 8 98 16L84 10L88 22L70 22L80 32L62 40L78 44L68 58L86 54L92 62Q94 44 102 34Q110 32 120 32Z',
      role: 'accent',
    },
    { d: 'M120 32L122 42L127 48L121 51L120 54' },
    { d: 'M109 42L118 40M96 56L106 50L120 54L118 64L112 82L106 74L100 76Z' },
    { d: 'M92 62L80 72Q74 88 82 104M108 72L118 80Q120 94 112 108' },
    {
      d: 'M118 80L134 74L140 54M113 92L142 82L148 56M140 54L139 46L146 44L150 50L148 56',
    },
    { d: 'M80 72L62 84L66 104L74 102L71 88L79 84' },
    { d: 'M82 104Q62 102 46 118Q32 132 38 146Q52 156 70 142Q92 138 112 108' },
    { d: 'M110 112L134 106L140 124L133 127L128 115L106 122' },
    { d: 'M100 128L120 132L118 150L111 149L111 139L92 136' },
    {
      d: 'M38 144L48 162L38 184H47L58 162L55 150M66 144L76 160L70 184H79L86 158L78 140',
    },
    { d: 'M40 124Q20 120 16 142Q16 158 6 166Q26 166 28 148Q30 136 36 136' },
    {
      d: 'M50 132l8 -14M60 136l10 -20M70 134l10 -22M82 130l8 -18M92 122l8 -14M88 96l6 -12',
      role: 'ambient',
    },
    shadow(64, 190, 50),
  ],
  // A centaur with a long red beard, in tint, under the bright planet that he
  // speaks of: chapter 15. The folded arms are ours.
  'ronan': [
    {
      d: 'M63 54L62 36Q64 20 82 20Q100 20 101 38L100 54M63 54Q52 66 50 82M62 34Q48 48 46 68M100 54Q110 66 112 82M101 34Q116 48 117 68',
    },
    {
      d: 'M62 42Q76 36 82 22Q88 36 101 42M68 46L77 48M87 48L96 44M82 47L79 58H85',
    },
    {
      d: 'M63 54Q72 66 82 62Q92 66 100 54Q106 76 94 92L88 88L82 106L76 90L69 92Q58 76 63 54Z',
      role: 'accent',
    },
    { d: 'M73 72L76 82M82 72V90M91 72L89 81', role: 'soft' },
    {
      d: 'M54 78Q40 80 36 94L38 112L58 120M108 78Q124 80 128 94L126 110L106 120',
    },
    {
      d: 'M52 100L46 108L96 122L110 114M112 100L118 106L102 114M58 120L66 124',
    },
    { d: 'M60 122Q50 140 58 156Q82 168 104 156Q112 140 104 122' },
    { d: 'M60 157L62 186H74L76 162M88 162L90 186H102L104 156' },
    { d: 'M110 132Q134 130 140 148L134 164L136 182H126L122 160' },
    { d: 'M138 142Q152 146 150 164L154 180Q142 174 142 160' },
    { d: circle(136, 28, 6) },
    {
      d: 'M136 12V16M136 40V44M120 28H124M148 28H152M125 17L128 20M144 36L147 39',
      role: 'soft',
    },
    { d: 'M112 152l6 -12M120 154l6 -12M128 156l5 -10', role: 'ambient' },
    shadow(96, 192, 54),
  ],
  // A cabinet of papers under chain and padlock, in tint, for work that nobody
  // may speak of: chapter 64. The cabinet is ours.
  'department-of-mysteries': [
    { d: 'M34 32L54 18H132L112 32ZM34 32H112V178H34ZM132 18V164L112 178' },
    { d: 'M42 40H104V74H42ZM42 82H104V122H42ZM42 130H104V170H42Z' },
    { d: 'M64 54H82V60H64ZM64 146H82V152H64Z', role: 'soft' },
    {
      d: 'M34 78L62 94M84 94L112 78L132 64M34 134L62 114M84 114L112 134L132 120',
    },
    {
      d: 'M44 80L48 90M54 86L58 96M92 84L96 92M102 78L106 86M42 124L48 130M52 116L58 124M90 114L94 122M100 122L104 130',
      role: 'soft',
    },
    {
      d: 'M58 98H88V120H58ZM64 98V90Q64 80 73 80Q82 80 82 90V98M73 106V112',
      role: 'accent',
    },
    {
      d: 'M118 48l8 -12M118 62l8 -12M118 92l8 -12M118 150l8 -12M118 160l8 -12',
      role: 'ambient',
    },
    shadow(82, 188, 58),
  ],
  // A goblin with a purse that nobody filled, in tint: chapter 99. The long
  // fingers and the pointed ears are every goblin's, and the purse is ours.
  'ragnok': [
    { d: 'M38 74Q34 24 74 20Q112 22 110 72' },
    { d: 'M40 62L8 44Q12 74 40 84M108 60L140 42Q136 72 109 82' },
    { d: 'M18 54L34 70M130 52L115 67', role: 'soft' },
    { d: 'M38 74L44 98L62 118L74 124L86 118L104 98L110 72' },
    { d: 'M48 62L68 70M100 60L82 70M76 70L66 96L78 100L84 94' },
    {
      d: 'M56 34Q74 26 92 34M60 44Q74 38 88 44M54 100L62 106M96 98L90 106',
      role: 'soft',
    },
    {
      d: 'M58 116L56 130L22 142L12 180M90 116L92 128L106 132M56 130L74 152L92 128M74 152V180',
    },
    {
      d: 'M110 132H142L138 124L142 118H110L114 125ZM114 132Q106 152 112 174L122 168L130 176L140 168Q144 150 138 132',
      role: 'accent',
    },
    {
      d: 'M152 180L150 112L142 92L134 96L140 112M134 96L124 90L118 96L130 114M118 96L108 94L106 102L120 116',
    },
    { d: 'M120 140L118 160M131 142V166M114 156L122 160', role: 'soft' },
    { d: 'M22 172l8 -16M32 174l8 -16M44 174l6 -12', role: 'ambient' },
    shadow(80, 190, 56),
  ],
  // The thinner of the two brothers in his cell, his chain in tint: chapter
  // 100. That he was thin is from chapter 87. The cell and the chain are ours.
  'rabastan-lestrange': [
    ...CELL,
    { d: 'M58 62Q50 40 68 36Q88 34 88 54L90 62L96 68L89 71L88 80L78 86L68 80' },
    { d: 'M58 62L50 82L58 78L56 92L66 84Q66 68 72 56L88 54' },
    { d: 'M80 62L88 60M76 76L82 80' },
    { d: 'M60 90Q34 104 32 168H64M76 86L82 94' },
    { d: 'M64 168L70 150L94 98L104 102L106 154L120 162V170H96L90 124' },
    { d: 'M58 104L70 130L106 122L104 112L76 116L70 100' },
    {
      d: 'M94 150H108V158H95ZM108 154Q124 164 130 146Q130 132 138 117',
      role: 'accent',
    },
    { d: 'M40 160l8 -18M48 162l8 -18M42 134l8 -16', role: 'ambient' },
    shadow(78, 184, 52),
  ],
  // A giant twenty-three feet tall, sitting among his mountains, with the two
  // visitors at his feet and their burning branch in tint: chapter 114.
  'karkus': [
    {
      d: 'M4 128L24 58L36 76M156 128L136 58L124 76M16 86L24 92L30 82M144 86L136 92L130 82',
      role: 'ambient',
    },
    { d: 'M60 44L56 26L66 30L72 14L80 24L90 12L94 28L104 24L100 44' },
    { d: 'M60 44Q54 62 66 72Q80 78 94 72Q106 62 100 44' },
    {
      d: 'M62 44L78 48L98 44M76 50L68 62Q80 68 90 62L84 50M58 46L50 42L52 56L58 58M102 46L110 42L108 56L102 58',
    },
    {
      d: 'M58 62Q34 66 26 94L16 130L28 150M102 62Q126 66 134 94L144 130L132 150',
    },
    { d: 'M46 102L40 126L50 142M114 102L120 126L110 142' },
    { d: 'M28 150Q38 158 52 150L50 142M132 150Q122 158 108 150L110 142' },
    {
      d: 'M28 150Q4 158 8 182H50Q56 164 52 150M132 150Q156 158 152 182H110Q104 164 108 150M54 156Q80 146 106 156',
    },
    {
      d: 'M54 92Q66 100 78 94M106 92Q94 100 82 94M32 96L40 100M128 96L120 100M18 172V182M28 174V182M142 172V182M132 174V182',
      role: 'soft',
    },
    {
      d: 'M62 188V176Q62 172 66 172Q70 172 70 176V188M92 188V174Q92 170 96 170Q100 170 100 174V188M70 177L79 176',
    },
    { d: `${circle(66, 168, 2.5)} ${circle(96, 166, 2.5)}` },
    { d: 'M79 182V166Q70 158 79 142Q88 158 79 166', role: 'accent' },
    { d: 'M30 118l6 -12M26 130l6 -12M122 84l6 10', role: 'ambient' },
    shadow(80, 195, 64),
  ],
  // The chief with the necklace of bones, in tint: chapter 114. The long hair
  // is ours.
  'golgomath': [
    {
      d: 'M44 52Q48 18 80 16Q112 18 116 52M80 16Q52 24 38 46L24 54L32 64L20 76L34 82M80 16Q108 24 122 46L136 54L128 64L140 76L126 82',
    },
    { d: 'M48 62L46 76M112 62L114 76' },
    { d: 'M44 52Q62 42 80 54Q98 42 116 52L112 62Q96 56 80 62Q64 56 48 62Z' },
    { d: 'M48 64L40 88Q48 110 80 112Q112 110 120 88L112 64' },
    { d: 'M74 62L64 78Q80 86 96 78L86 62M52 94L60 86M108 94L100 86' },
    { d: 'M42 78Q12 72 4 110L2 180M118 78Q148 72 156 110L158 180' },
    { d: 'M28 100Q40 132 78 142Q120 134 132 100' },
    {
      d: 'M36 116L30 138Q24 144 30 146Q34 150 37 144L45 124M54 132L50 158Q44 163 50 166Q55 170 58 163L64 138M74 142L72 168Q66 174 73 176Q80 180 83 173L84 142M96 138L102 163Q105 170 110 166Q116 163 110 158L106 133M115 125L123 144Q126 150 130 146Q136 144 130 138L124 116',
      role: 'accent',
    },
    { d: 'M30 132L26 180M130 152L134 180' },
    {
      d: 'M64 96Q80 102 96 96M62 30Q56 36 54 42M98 30Q104 36 106 42M80 24V38M60 100L66 104M100 100L94 104',
      role: 'soft',
    },
    {
      d: 'M10 128l8 -16M10 146l8 -16M10 164l8 -16M142 118l8 14M142 136l8 14M142 154l8 14',
      role: 'ambient',
    },
    shadow(80, 192, 66),
  ],
  // A winged horse with leathery wings, its bones, in tint, showing through the
  // coat, and its eyes blank: chapter 115.
  'thestrals': [
    {
      d: 'M108 84L120 56Q113 42 121 33L120 18L131 27L143 33L148 43L160 58L158 66L148 69L136 61L138 69L130 68L126 98',
    },
    { d: 'M129 38L138 37L142 44L134 46ZM152 57L155 60M146 69L140 56' },
    {
      d: 'M108 84Q88 92 66 90Q46 82 36 98L40 118L54 110Q76 128 104 122Q122 118 126 98',
    },
    {
      d: 'M74 104V118M82 102V121M90 101V122M98 100V121M106 98V119M44 94L52 104M114 90L112 104',
      role: 'accent',
    },
    { d: 'M94 88L88 42L26 10L40 30L30 42L46 50L40 64L58 66L60 80L76 76Z' },
    { d: 'M88 42L40 30M88 42L46 50M90 52L58 66', role: 'soft' },
    { d: 'M104 86L112 42L106 12L92 26L88 42' },
    {
      d: 'M40 116L48 140L38 158L42 182H49L47 160L58 138L54 112M62 116L66 138L60 158L66 180',
    },
    { d: 'M108 122L106 150L110 182H117L114 150L120 116M100 122L94 148L96 178' },
    {
      d: 'M36 98Q20 104 22 126Q24 148 12 164M34 106Q30 122 32 138Q28 152 24 160',
    },
    { d: 'M120 24L112 34L116 46L108 54L112 64L102 72L104 82', role: 'soft' },
    shadow(80, 188, 54),
  ],
  // Hagrid's favourite of the herd, his blank white eye in tint: chapter
  // 115.
  'tenebrus': [
    {
      d: 'M56 62Q52 42 64 34L60 12L78 26L90 30Q108 44 122 70L142 92L144 106L132 112L112 104Q98 106 86 98',
    },
    { d: 'M78 54L88 46L100 56L90 62Z', role: 'accent' },
    { d: 'M74 50L88 40L106 54M132 92L136 96M144 106L118 96L106 94' },
    { d: 'M56 62Q40 86 32 120L14 176M86 98Q84 122 98 140L112 176' },
    {
      d: 'M60 14L44 24L48 36L32 44L38 58L22 70L30 84L14 98L24 110L8 130L18 144',
    },
    { d: 'M84 98Q74 92 76 78M92 70L112 88M86 76L104 92' },
    {
      d: 'M56 84L72 92M50 100L70 110M44 118L74 128M38 136L82 146M32 154L90 164',
    },
    { d: 'M60 72Q46 108 42 170M76 112L88 172', role: 'soft' },
    { d: 'M18 168l8 -14M30 172l8 -14', role: 'ambient' },
    shadow(70, 188, 58),
  ],
  // A giant's round head, its close curls in tint, as high as the trees:
  // chapter 124. The hand on the trunk and the patched tunic are ours.
  'grawp': [
    {
      d: 'M30 72Q18 66 26 56Q20 44 32 40Q32 26 46 28Q52 14 64 20Q74 8 84 20Q98 14 102 28Q116 26 116 40Q128 46 122 56Q130 66 118 72Q112 62 104 64Q98 54 90 60Q82 50 74 58Q64 50 58 60Q50 54 44 64Q36 62 30 72Z',
      role: 'accent',
    },
    {
      d: 'M44 44Q52 36 56 46M66 36Q74 28 80 38M92 44Q100 36 104 48',
      role: 'soft',
    },
    { d: 'M30 72Q26 126 74 130Q122 126 118 72' },
    {
      d: 'M28 82Q16 78 18 92Q22 104 32 100M120 82Q130 80 129 92Q126 102 116 100',
    },
    { d: 'M46 80L64 82M84 82L102 80M66 84Q56 104 72 102Q92 104 82 84' },
    {
      d: 'M136 192V162M152 192V160M152 128V44L158 30M136 128V60L126 44M136 76L128 66M152 74L160 64',
    },
    {
      d: 'M112 180L114 154L130 134Q142 128 156 130Q160 134 154 138H146Q160 138 158 144Q156 148 146 146Q158 148 154 154Q150 158 142 154L130 164L126 182',
    },
    { d: 'M44 112Q50 118 58 120M104 112Q98 118 90 120', role: 'soft' },
    { d: 'M38 118Q8 122 4 158L2 192M108 118Q122 122 130 134M26 146L30 192' },
    { d: 'M44 118L52 138L62 130L74 144L86 130L96 138L104 118M110 150L112 192' },
    {
      d: 'M56 158H82V182H56ZM52 164H60M52 174H60M78 166H86M78 176H86',
      role: 'soft',
    },
    {
      d: 'M141 184l6 -10M141 112l6 -10M141 92l6 -10M10 168l8 -14M12 182l8 -14',
      role: 'ambient',
    },
    shadow(80, 197, 62),
  ],
  // A centaur with high cheekbones and long black hair, in tint, standing with
  // his chin held up: chapter 124. The folded arms are ours.
  'magorian': [
    {
      d: 'M42 24Q48 8 64 12Q80 18 78 40Q80 66 92 92Q78 92 70 80L68 90Q56 74 58 50L54 32Q48 30 42 24Z',
      role: 'accent',
    },
    { d: 'M42 24L40 34L32 42L37 46L36 54L42 62L56 58' },
    { d: 'M41 36L49 33M43 50L53 43L51 54' },
    { d: 'M66 26Q72 44 70 64M60 28Q64 38 64 50', role: 'soft' },
    {
      d: 'M54 60L53 70L40 74Q28 78 26 92L34 102L58 98M88 92L92 100L82 110L58 96L42 100',
    },
    {
      d: 'M40 104Q30 116 36 130Q42 142 58 142Q92 148 122 138Q142 130 138 114Q132 104 112 106Q94 108 82 110',
    },
    {
      d: 'M38 134L42 158L38 186H48L52 158L54 142M62 143L64 160L62 180H71L74 160V145',
    },
    {
      d: 'M104 143L112 158L106 180H115L122 158L118 140M124 138L134 156L128 186H138L144 156L138 124',
    },
    { d: 'M138 112Q154 114 152 136Q150 158 158 170Q142 168 142 146' },
    {
      d: 'M84 138l8 -18M96 138l8 -20M108 136l8 -18M120 132l6 -14',
      role: 'ambient',
    },
    shadow(88, 193, 58),
  ],
  // An old arch that no wall holds up, alone on its step at the bottom of a
  // pit, with the ragged veil in tint: chapter 128.
  'archway-room': [
    { d: 'M46 134V60Q48 16 80 12Q112 16 114 60V134' },
    { d: 'M60 134V62Q62 34 80 30Q98 34 100 62V134' },
    {
      d: 'M46 110H60M46 86H60M46 62H60M54 34L64 44M71 14L74 32M90 15L87 32M107 36L96 44M100 64H114M100 88H114M100 112H114',
      role: 'soft',
    },
    {
      d: 'M61 54Q80 64 99 54M64 56Q72 82 64 104L68 126L73 116L78 131L83 118L90 128L92 114L97 120Q90 90 96 56',
      role: 'accent',
    },
    { d: 'M75 62Q81 86 75 110M86 62Q84 86 88 106', role: 'soft' },
    { d: 'M38 134H122V144H38ZM28 144H132V154H28Z' },
    { d: 'M14 128Q12 166 80 168Q148 166 146 128' },
    {
      d: 'M6 128Q2 178 80 180Q158 178 154 128M-2 128Q-8 190 80 192Q168 190 162 128',
    },
    { d: 'M14 128H-2M146 128H162' },
    {
      d: 'M40 164V174M80 168V180M120 164V174M58 179V190M102 179V190',
      role: 'ambient',
    },
  ],
  // Shelves as high as a church, with rows of dusty glass balls, one of them in
  // tint, and a candle: chapter 129.
  'hall-of-prophecy': [
    { d: 'M8 8V186L58 158V44ZM152 8V186L102 158V44Z' },
    {
      d: 'M8 50L58 72M8 94L58 101M8 138L58 130M152 50L102 72M152 94L102 101M152 138L102 130',
    },
    {
      d: [
        circle(20, 46, 7),
        circle(37, 56, 5),
        circle(50, 63, 3.5),
        circle(20, 88, 7),
        circle(37, 92, 5),
        circle(50, 96, 3.5),
        circle(37, 129, 5),
        circle(50, 127, 3.5),
      ].join(' '),
    },
    {
      d: [
        circle(140, 46, 7),
        circle(123, 56, 5),
        circle(110, 63, 3.5),
        circle(140, 88, 7),
        circle(123, 92, 5),
        circle(110, 96, 3.5),
        circle(140, 127, 7),
        circle(123, 129, 5),
        circle(110, 127, 3.5),
      ].join(' '),
    },
    { d: circle(20, 127, 7), role: 'accent' },
    {
      d: 'M58 158H102M58 44L70 54V148M102 44L90 54V148M70 148H90M75 120H85M80 120V108M80 104Q74 98 80 88Q86 98 80 104',
    },
    { d: 'M80 158V176M66 158L54 184M94 158L106 184', role: 'ambient' },
    shadow(80, 192, 62),
  ],
  // A masked man with both hands on a door, as he is told, the mask in tint:
  // chapter 129. His looks and the cloak are ours.
  'jugson': [
    {
      d: 'M34 62Q26 34 46 24Q64 14 80 28L84 36L70 38L66 50L58 48L56 62L48 74Z',
    },
    {
      d: 'M70 38H86L90 52L98 60L91 64L88 80L76 88L66 76Q62 56 70 38Z',
      role: 'accent',
    },
    { d: 'M74 50L87 48L86 54L76 55ZM78 72V80M83 70V78' },
    { d: 'M54 60Q46 56 46 66Q48 76 56 72M66 50L54 58', role: 'soft' },
    { d: 'M48 74L50 90M72 86L74 96' },
    { d: 'M50 88Q24 96 14 130L4 184M74 96L84 104M78 138L84 184' },
    { d: 'M84 104L112 92L116 102L82 122L62 112' },
    { d: 'M78 128L112 124L114 134L78 142Q62 140 54 126' },
    {
      d: 'M112 92L118 80L126 76M116 102L122 98L126 90M112 124L120 114L126 112M114 134L122 132L126 124',
    },
    { d: 'M126 20V178L150 192V8ZM134 30V168L143 176V26Z' },
    { d: 'M40 104L26 184M52 142L50 184', role: 'soft' },
    {
      d: 'M12 168l8 -18M34 174l8 -18M62 170l8 -18M40 46l8 -12M52 40l6 -10',
      role: 'ambient',
    },
    shadow(66, 194, 58),
  ],
} satisfies Record<string, Stroke[]>

/** The round room behind the door: black doors all alike, and no handles. */
const ROUND_ROOM: Stroke[] = [
  { d: 'M4 20Q80 62 156 20M4 178Q80 140 156 178' },
  { d: 'M62 159V72H98V159' },
  { d: 'M10 175V52L38 60V166M150 175V52L122 60V166' },
  {
    d: 'M57 160V67H103V160M5 177V45L43 56V167M155 177V45L117 56V167',
    role: 'soft',
  },
  {
    d: 'M50 98Q43 90 50 76Q57 90 50 98ZM110 98Q103 90 110 76Q117 90 110 98Z',
    role: 'accent',
  },
  {
    d: 'M50 101V114M44 101H56M50 114L44 120M110 101V114M104 101H116M110 114L116 120',
  },
  {
    d: 'M70 104l16 -26M74 134l16 -26M16 100l14 -24M16 136l14 -24M130 100l14 -24M130 136l14 -24M66 166V180M94 166V180M50 170V178M110 170V178M74 174H86',
    role: 'ambient',
  },
  shadow(80, 192, 62),
]

/** His cell with nobody in it, his blanket and the open cuff, in tint. */
const EMPTY_CELL: Stroke[] = [
  ...CELL,
  { d: 'M138 117Q134 150 112 158L96 160', role: 'soft' },
  {
    d: 'M94 160Q80 168 70 158Q64 146 74 140M94 156Q84 160 77 154Q72 148 78 144L74 140',
    role: 'accent',
  },
  { d: 'M18 168V158H64V168M18 158V148H60L64 158M18 148L24 140H56L60 148' },
  { d: 'M26 158V168M34 158V168M26 148V158M34 148V158', role: 'soft' },
  { d: 'M22 164l6 -10', role: 'ambient' },
  shadow(78, 184, 52),
]

/** Her picture in the newspaper, the hair now straggly, in tint. */
const IN_THE_NEWSPAPER: Stroke[] = [
  { d: 'M14 12H140V186H14ZM140 20H148V192H22V186' },
  { d: 'M24 22H130M24 30H104' },
  { d: 'M26 40H128V144H26Z' },
  {
    d: 'M78 50Q56 42 48 66L40 78L46 88L36 104L44 112L34 134L46 126L50 138L58 118L54 100L62 82Q74 72 78 50Q82 72 94 82L100 100L98 118L106 138L110 124L120 132L112 110L120 102L110 88L116 76L108 66Q98 42 78 50Z',
    role: 'accent',
  },
  { d: 'M60 88L64 110L74 122H84L92 110L95 88' },
  { d: 'M62 92L74 94M82 94L93 92M78 96L75 107H81' },
  { d: 'M74 122L72 132L58 144M84 122L86 132L100 144' },
  { d: 'M50 74L46 100M106 74L110 98M62 62L56 78M94 62L100 78', role: 'soft' },
  {
    d: 'M26 154H72M26 164H72M26 174H60M82 154H128M82 164H128M82 174H116',
    role: 'ambient',
  },
  shadow(80, 197, 60),
]

export const PHOENIX_LAST_STAGES: Redrawings = {
  // Harry and his friends come in.
  'department-of-mysteries': [
    { ...NOT_SHOWN, chapter: 128, film: 5, value: ROUND_ROOM },
  ],
  // The newspaper prints her picture among those who got out.
  'mrs-lestrange': [
    { ...NOT_SHOWN, chapter: 119, film: 5, value: IN_THE_NEWSPAPER },
  ],
  // He gets out. The book alone.
  'rabastan-lestrange': [{ ...NOT_SHOWN, chapter: 119, value: EMPTY_CELL }],
}
