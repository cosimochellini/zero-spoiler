import type { Redrawings, Stroke } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/** Kreacher’s bald head, his snout and his ear, which both drawings keep. */
const KREACHER_HEAD: Stroke[] = [
  {
    d: 'M44 62Q48 32 78 30Q100 32 106 56M44 62L40 72Q20 74 15 88Q14 101 28 101Q38 101 43 94M43 94L40 103L47 113Q58 122 74 118',
  },
  {
    d: 'M92 88Q82 78 84 64Q88 54 100 58Q124 54 150 34Q150 74 122 88Q106 96 92 88Z',
  },
  {
    d: 'M98 68Q108 66 114 54L117 62L128 48L127 59L141 52L132 66L146 66L132 75L142 82L126 82L128 92L116 84Q106 84 98 78',
    role: 'accent',
  },
  {
    d: 'M54 46Q64 40 76 42M50 54Q62 48 74 51M49 68L64 63M24 84Q29 82 31 87M56 104Q62 98 64 90M64 110Q71 103 72 94',
    role: 'soft',
  },
]

/** Kreacher’s bent back and his rag, below the head. */
const KREACHER_BODY: Stroke[] = [
  { d: 'M116 91Q142 104 136 142M74 118Q64 128 70 142' },
  {
    d: 'M68 140Q100 150 138 138L142 160L132 156L126 168L116 158L106 169L96 159L86 168L78 158L66 163Z',
  },
  {
    d: 'M80 166L78 178L60 180Q58 186 66 186H90L92 164M116 164L114 178L98 181Q97 186 104 186H126L129 164',
  },
  { d: 'M122 108Q129 118 128 130', role: 'soft' },
  { d: 'M82 150l4 8M100 151l3 8M120 149l3 9', role: 'ambient' },
  shadow(94, 192, 48),
]

/** The rod and the wall behind Mrs Black’s curtains, open or closed. */
const CURTAIN_ROD: Stroke[] = [
  { d: 'M12 16H148M12 12V20M148 12V20' },
  shadow(80, 190, 60),
]

export const PHOENIX_PORTRAITS_DRAWINGS = {
  // Folded skin, hairy ears and a snout, chapter 100.
  'kreacher': [
    {
      d: 'M35 67C41 9 114 4 125 67L152 42Q156 97 120 103Q121 121 97 133Q84 151 64 135Q39 128 38 102Q8 95 6 40ZM35 67L38 102M125 67L120 103M45 73L70 85Q50 104 45 73ZM91 85L114 72Q110 103 91 85ZM57 81V87M103 81V87M73 80Q74 91 64 97C51 119 111 120 96 97L87 81M64 124Q77 116 96 123',
    },
    {
      d: 'M59 133L40 144L30 174M100 133L120 143L131 174M48 143Q76 169 111 138L108 157L74 175L57 163L50 166Z',
    },
    {
      d: 'M70 105L75 103L76 107ZM85 106L88 102L91 105ZM32 84L17 65M31 89L19 83M128 85L144 62M128 90L142 81',
      role: 'accent',
    },
    {
      d: 'M55 45Q79 34 106 45M49 56Q72 44 112 56M47 64L69 73M93 72L113 63M44 97L55 103M104 101L116 96M48 112Q53 122 59 123M69 130L84 132M100 121L113 109',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The life-size portrait of an old woman in a black cap, as its velvet
  // curtains fly apart: chapter 98. Her raised hands are ours.
  'mrs-black': [
    ...CURTAIN_ROD,
    {
      d: 'M16 16Q20 70 10 118L8 180H24Q34 120 42 16M144 16Q140 70 150 118L152 180H136Q126 120 118 16M26 16Q28 80 16 180M134 16Q132 80 144 180',
      role: 'accent',
    },
    { d: 'M41 26H119M28 172H132M40 34H120M30 164H130' },
    {
      d: 'M58 74Q48 40 80 38Q112 40 102 74Q92 62 80 62Q68 62 58 74ZM58 74L54 84M102 74L106 84',
    },
    { d: 'M60 72L62 92L72 110L80 114L88 110L98 92L100 72' },
    { d: 'M66 80L76 84M94 80L84 84M80 84L76 97L82 99' },
    { d: 'M65 92L70 102M95 92L90 102M74 112V122M86 112V122', role: 'soft' },
    {
      d: 'M74 120L54 129L42 164M86 120L106 129L118 164M74 120L80 134L86 120M80 134V164',
    },
    {
      d: 'M62 46l-4 12M70 42l-5 16M79 41l-5 16M88 42l-5 16M96 47l-4 12',
      role: 'ambient',
    },
    {
      d: 'M44 158L42 128L34 116L36 113L42 119L39 104L43 103L46 117L48 102L52 103L51 118L56 110L59 112L53 128L54 144M116 158L118 128L126 116L124 113L118 119L121 104L117 103L114 117L112 102L108 103L109 118L104 110L101 112L107 128L106 144',
    },
  ],
  // Tonks’s mother, of whom Sirius speaks in chapter 100. Her soft brown hair
  // is ahead of the record and gives away no plot. The cloak is ours.
  'andromeda-tonks': [
    {
      d: 'M88 24Q52 14 40 48Q34 74 40 92Q24 108 34 126Q24 144 40 166Q64 156 60 136Q70 120 57 106Q60 92 52 78Q72 66 88 36Q98 62 110 74L108 96Q116 112 108 124Q130 122 130 104Q122 90 124 70Q126 30 88 24Z',
      role: 'accent',
    },
    { d: 'M54 90L62 112L78 126H88L104 112L112 92' },
    { d: 'M62 78Q70 71 78 76M92 76Q100 71 107 77M85 80L82 98L89 99' },
    { d: 'M76 126V138M94 122V138' },
    { d: 'M76 136L62 144L84 164L108 144L94 136M84 164V180' },
    { d: 'M60 146Q36 158 30 180M108 144Q136 152 142 180' },
    { d: 'M78 158a6 6 0 1 0 12 0', role: 'soft' },
    {
      d: 'M50 44Q62 30 80 30M46 62Q46 82 50 96M44 112Q50 122 46 134M44 146Q50 148 52 140',
      role: 'soft',
    },
    { d: 'M44 176l6 -12M122 172l6 -12', role: 'ambient' },
    shadow(84, 189, 48),
  ],
  // Tonks’s father, of whom Sirius speaks in chapter 100. His fair hair and big
  // belly are ahead of the record and give away no plot. The waistcoat is ours.
  'ted-tonks': [
    {
      d: 'M58 50Q50 34 62 28Q62 16 76 20Q86 10 94 20Q108 20 104 34Q110 40 102 52L96 40L86 44L80 36L70 44L64 42Z',
    },
    {
      d: 'M58 50Q52 50 54 60L60 62M102 50Q108 50 106 60L100 62M59 60Q60 82 80 84Q100 82 101 60',
    },
    { d: 'M66 54L75 53M85 53L94 54M80 56Q72 68 80 69Q86 69 85 65' },
    { d: 'M68 80V90M92 80V90M68 88L62 96L80 104L98 96L92 88' },
    {
      d: 'M62 94Q36 98 28 120L16 148L34 166M98 94Q124 98 132 120L144 148L126 166',
    },
    {
      d: 'M58 97Q50 112 38 126Q26 156 44 172Q80 190 116 172Q134 156 122 126Q110 112 102 97M80 104V181',
      role: 'accent',
    },
    {
      d: 'M38 128L34 146L46 156M122 128L126 146L114 156M34 166Q46 170 52 160Q52 154 46 154M126 166Q114 170 108 160Q108 154 114 154',
    },
    { d: 'M84 120H86M84 136H86M84 152H86M84 168H86', role: 'soft' },
    { d: 'M66 30Q74 24 80 28M88 26Q96 26 98 32M70 24L74 32', role: 'soft' },
    { d: 'M54 142l7 -12M62 160l8 -14M98 132l6 -10', role: 'ambient' },
    shadow(80, 191, 50),
  ],
  // A clever face with thin eyebrows and a pointed beard, and robes with the
  // green of Slytherin: chapter 116. The shape of the hat is ours.
  'phineas-nigellus': [
    { d: 'M44 58Q56 40 62 22Q72 6 96 14L118 30L100 30Q106 44 114 54' },
    { d: 'M34 60Q80 40 126 54Q132 62 120 66Q80 54 42 70Q32 68 34 60Z' },
    { d: 'M50 68L52 90L62 108M112 66L110 90L100 108' },
    { d: 'M56 78Q66 68 76 79M88 79Q98 68 107 77M82 78L76 98L84 100' },
    {
      d: 'M62 108Q66 102 70 106L82 104L94 106Q98 102 100 108Q96 130 81 148Q66 130 62 108ZM66 106Q74 102 81 105Q88 102 96 106',
    },
    {
      d: 'M70 114L76 126M79 112V136M88 114L84 128M72 42l8 -14M84 40l8 -16',
      role: 'ambient',
    },
    { d: 'M60 118L36 130Q20 142 14 180M102 118L126 130Q142 142 146 180' },
    {
      d: 'M60 118L46 134L66 180M102 118L116 134L96 180M56 126L74 168M106 126L88 168',
      role: 'accent',
    },
    {
      d: 'M58 92L64 99M104 92L98 99M34 150L30 176M128 150L132 176',
      role: 'soft',
    },
    shadow(80, 189, 50),
  ],
  // Sirius’s younger brother, of whom Sirius speaks in chapter 100. His slight
  // build, dark hair and haughty look are ahead of the record and give away no
  // plot. The collar, in tint, is ours.
  'regulus-black': [
    {
      d: 'M62 102Q42 92 42 62Q44 28 78 22Q104 20 114 42Q108 44 108 58Q98 54 97 46Q96 62 86 66L82 78L76 74Q68 78 72 90L66 96Z',
    },
    { d: 'M112 42L116 58L130 68L120 74L121 82L116 88Q116 100 104 102L82 98' },
    { d: 'M102 56L113 55M118 73L113 71' },
    { d: 'M76 76Q68 72 68 82Q70 92 78 90' },
    { d: 'M64 100L60 132M92 101L96 130' },
    { d: 'M58 118L52 136L78 156L104 136L99 116L78 142Z', role: 'accent' },
    { d: 'M52 134Q36 142 32 180M104 134Q118 142 122 180M78 156V180' },
    {
      d: 'M52 56l10 -18M50 76l20 -36M56 88l28 -50M70 78l22 -40M86 62l14 -24',
      role: 'ambient',
    },
    {
      d: 'M102 64L108 65M98 84L106 90M48 158L44 180M106 158L110 180',
      role: 'soft',
    },
    shadow(78, 189, 44),
  ],
  // The gold he left to Sirius, in tint, under the family tapestry with a
  // burn where his name was: chapter 100. The purse is ours.
  'alphard-black': [
    { d: 'M14 16H146M14 12V20M146 12V20' },
    {
      d: 'M24 16L22 104L32 98L42 105L52 98L62 104M138 16L140 104L130 98L122 104',
    },
    { d: 'M52 28H108V40H52ZM80 40V54M44 64V54H118V60' },
    { d: 'M30 64H58V76H30Z' },
    {
      d: 'M100 62Q106 66 110 59Q117 66 124 60Q124 68 132 70Q125 76 130 85Q121 83 117 91Q111 84 102 88Q105 79 97 76Q104 71 100 62Z',
    },
    { d: 'M107 76l6 -11M109 83l11 -19M116 84l8 -14', role: 'ambient' },
    {
      d: 'M96 62l-5 -4M134 90l5 4M98 92l-4 4M34 30l6 -10M34 46l10 -16',
      role: 'ambient',
    },
    {
      d: 'M62 116Q44 132 42 156Q44 176 68 176H84Q104 172 102 152Q98 130 82 116M56 106L62 116H82L90 106Q80 102 73 108Q66 102 56 106ZM60 120Q72 124 85 119',
    },
    {
      d: `${ellipse(118, 172, 14, 5)} M104 172V178Q118 188 132 178V172 ${ellipse(118, 162, 14, 5)} M104 162V168M132 162V168 ${circle(28, 172, 9)} ${circle(142, 148, 8)}`,
      role: 'accent',
    },
    { d: 'M54 140Q52 152 56 162M76 130Q88 140 90 152', role: 'soft' },
    shadow(80, 190, 62),
  ],
  // The Bill she tried to force through the Ministry, to make the hunting of
  // Muggles legal: chapter 100. The hunting horn on it is ours.
  'araminta-meliflua': [
    {
      d: 'M36 30Q24 26 26 16Q30 8 42 12H124Q136 14 134 26Q130 34 120 30H36Q46 26 42 12',
    },
    { d: 'M36 30L34.6 84M33.6 106L32 158M120 30L121.4 80M123.2 112L126 158' },
    {
      d: 'M32 158Q20 160 22 170Q26 180 38 176H128Q140 174 138 164Q134 156 126 158H32Q42 164 38 176',
    },
    { d: 'M50 44H106M48 54H108M48 64H84', role: 'soft' },
    {
      d: 'M30 92Q36 128 78 132Q116 132 132 100L144 106L138 72L116 84L122 94Q108 114 80 114Q50 112 42 88ZM30 92Q32 84 42 88',
      role: 'accent',
    },
    { d: 'M116 84Q128 88 132 100M56 108L50 124M104 108L112 122' },
    { d: 'M44 116Q50 148 76 142Q96 136 118 117', role: 'soft' },
    { d: `${circle(108, 156, 9)} M102 163L98 176L106 171L110 178L113 164` },
    { d: 'M66 122l6 -6M78 126l6 -8M90 124l6 -8M46 154h34', role: 'ambient' },
    shadow(80, 189, 54),
  ],
  // The tea tray that an old house-elf could no longer carry, under a wooden
  // plaque with nothing on it: chapters 98 and 100. The tea things are ours.
  'elladora-black': [
    { d: 'M52 20Q66 20 80 12Q94 20 108 20V44Q108 68 80 80Q52 68 52 44Z' },
    {
      d: 'M60 28Q70 27 80 21Q90 27 100 28V44Q100 61 80 70Q60 61 60 44Z',
      role: 'soft',
    },
    { d: 'M66 46l10 -16M72 56l16 -26M84 58l10 -16', role: 'ambient' },
    {
      d: 'M54 112Q46 136 62 150H92Q108 136 100 112ZM52 112H102M62 112Q64 102 77 102Q90 102 92 112M74 102Q72 95 77 94Q82 95 80 102',
    },
    {
      d: 'M52 122Q40 122 38 108L30 104M52 136Q34 134 30 104M101 118Q120 112 120 126Q120 140 102 138M102 124Q112 120 112 127Q111 133 104 133',
    },
    { d: 'M60 122Q60 136 68 144', role: 'soft' },
    {
      d: 'M112 138H138Q138 152 128 154H122Q114 152 112 138ZM138 141Q146 141 144 147Q141 151 136 149',
    },
    {
      d: 'M22 158Q22 150 40 150H62M92 150H118M132 152Q140 154 138 158Q132 170 80 170Q28 170 22 158',
      role: 'accent',
    },
    {
      d: 'M24 152Q6 148 8 158Q10 166 26 164M138 154Q152 148 153 158Q152 166 134 165',
    },
    { d: 'M40 158Q56 164 80 164Q104 164 120 159', role: 'soft' },
    shadow(80, 184, 58),
  ],
  // The sallow wizard with the short black fringe: chapter 116. The frame, and
  // the curtain that he lifts to his brow, are ours.
  'everard': [
    { d: 'M18 180V14H142V180M28 180V24H132V180M18 14L28 24M142 14L132 24' },
    { d: 'M46 78Q38 38 66 36Q92 32 98 54L92 64L48 68M46 78L50 80' },
    { d: 'M56 62l4 -18M65 62l4 -22M74 61l4 -22M83 60l3 -18', role: 'ambient' },
    { d: 'M49 68L50 94L62 114L74 118L88 110L94 92' },
    { d: 'M53 79L63 78M68 82L65 96L72 97' },
    { d: 'M54 94L60 103M84 98L81 107', role: 'soft' },
    {
      d: 'M62 114V126M86 112V126M62 124L50 132L74 146L96 130L86 122M50 132L36 142L32 180M74 146V180',
    },
    {
      d: 'M132 24H102Q108 42 96 52L76 56L68 66L76 72L72 80M110 84Q120 100 116 122L132 126M114 24Q118 46 108 60M124 24Q128 60 114 82',
      role: 'accent',
    },
    {
      d: 'M100 60L82 60Q76 64 83 67Q75 70 82 74Q76 78 84 81Q80 86 88 88L98 90L102 134M100 60Q112 64 112 80L124 138L122 180M102 134L98 180M83 67H92M82 74H92M84 81H93',
    },
    shadow(80, 190, 62),
  ],
  // The elderly headmistress with the long silver ringlets, in tint:
  // chapter 116. The shawl is ours.
  'dilys-derwent': [
    { d: 'M46 62Q38 24 80 20Q122 24 114 62M54 62Q72 56 80 34Q88 56 106 62' },
    {
      d: 'M46 62Q28 66 34 78Q48 84 52 72M34 78Q24 86 32 96Q48 102 52 88M32 96Q22 104 30 114Q46 120 50 106M30 114Q22 122 30 132Q44 136 48 124M114 62Q132 66 126 78Q112 84 108 72M126 78Q136 86 128 96Q112 102 108 88M128 96Q138 104 130 114Q114 120 110 106M130 114Q138 122 130 132Q116 136 112 124',
      role: 'accent',
    },
    { d: 'M54 58Q50 90 60 106Q70 120 80 120Q90 120 100 106Q110 90 106 58' },
    { d: 'M62 74Q68 69 75 73M85 73Q92 69 98 74M80 76L76 92Q80 96 84 92' },
    {
      d: 'M66 102Q68 96 67 92M94 102Q92 96 93 92M74 62H86M54 48Q58 34 72 28M106 48Q102 34 88 28',
      role: 'soft',
    },
    { d: 'M72 119V130M88 119V130' },
    { d: 'M72 128Q40 138 24 180M88 128Q120 138 136 180' },
    { d: 'M58 133L80 156L102 133M80 156L64 180M80 156L96 180' },
    { d: 'M34 174l6 -12M120 174l6 -12', role: 'ambient' },
    { d: 'M52 150L46 180M108 150L114 180', role: 'soft' },
    shadow(80, 189, 54),
  ],
  // Her portrait at the Ministry, where Everard goes for a good view:
  // chapter 116. The book does not describe her: the tall hat and the ruff
  // are ours.
  'elfrida-cragg': [
    { d: 'M20 180V72Q22 12 80 10Q138 12 140 72V180Z' },
    { d: 'M30 170V74Q32 22 80 20Q128 22 130 74V170Z' },
    {
      d: 'M20 180L30 170M140 180L130 170M80 10V20M20 74H30M140 74H130',
      role: 'soft',
    },
    {
      d: 'M62 74L70 34Q80 30 90 34L98 74M48 78Q48 72 62 72H98Q112 72 112 78Q112 82 80 82Q48 82 48 78ZM64 66H96',
    },
    { d: 'M62 82Q60 104 72 114L80 117L88 114Q100 104 98 82' },
    { d: 'M67 91L75 90M85 90L93 91M80 92L77 102L82 103' },
    {
      d: 'M66 110L50 108L54 116L42 118L50 124L42 130L54 132L54 140L66 136L72 144L80 138L88 144L94 136L106 140L106 132L118 130L110 124L118 118L106 116L110 108L94 110',
      role: 'accent',
    },
    {
      d: 'M66 110L72 124M94 110L88 124M80 117V126M58 122L66 126M102 122L94 126',
      role: 'soft',
    },
    { d: 'M54 138Q40 146 38 170M106 138Q120 146 122 170M80 138V170' },
    {
      d: 'M40 60l10 -18M40 74l6 -10M114 54l6 -12M112 66l10 -18',
      role: 'ambient',
    },
    shadow(80, 189, 58),
  ],
  // A wizard of the seventeenth century on the wall of the ward: chapter 116.
  // The book’s label is left blank. His scowl, the great curled wig, the
  // moustache, the beard and the collar are ours.
  'urquhart-rackharrow': [
    {
      d: 'M80 36Q76 12 58 12Q40 12 36 30Q20 34 24 52Q10 62 18 78Q6 90 16 104Q8 118 20 128Q20 142 36 142L46 134M80 36Q84 12 102 12Q120 12 124 30Q140 34 136 52Q150 62 142 78Q154 90 144 104Q152 118 140 128Q140 142 124 142L114 134',
    },
    {
      d: 'M80 36Q74 54 54 62Q44 74 50 88Q40 100 48 112Q44 120 52 128M80 36Q86 54 106 62Q116 74 110 88Q120 100 112 112Q116 120 108 128',
    },
    {
      d: 'M66 22Q52 22 50 36M42 44Q32 48 36 60M32 74Q24 82 32 92M30 108Q24 116 34 124M94 22Q108 22 110 36M118 44Q128 48 124 60M128 74Q136 82 128 92M130 108Q136 116 126 124',
      role: 'soft',
    },
    { d: 'M54 64L56 94L72 116L80 120L88 116L104 94L106 64' },
    { d: 'M59 74L76 83M101 74L84 83M80 82L73 98L80 103L87 98' },
    {
      d: 'M80 107Q72 99 64 107Q54 112 46 98Q45 92 50 93Q53 104 62 101Q72 94 80 101Q88 94 98 101Q107 104 110 93Q115 92 114 98Q106 112 96 107Q88 99 80 107ZM80 112L75 117L80 128L85 117Z',
    },
    {
      d: 'M58 126L42 134L46 158L78 150L80 130L82 150L114 158L118 134L102 126',
      role: 'accent',
    },
    { d: 'M32 144L22 150L16 174M128 144L138 150L144 174' },
    { d: 'M44 168H116V182H44ZM50 175H50.1M110 175H110.1' },
    { d: 'M50 146l8 -2M110 146l-8 -2', role: 'ambient' },
    shadow(80, 190, 50),
  ],
  // The corpulent, red-nosed former headmaster, who shouts from the wall:
  // chapter 121. The nose takes the record’s tint, which is blue. The bald head
  // and the raised fist are ours.
  'fortescue-headmaster': [
    { d: 'M34 68Q34 26 72 24Q110 26 110 68' },
    {
      d: 'M34 66Q22 60 20 74Q14 84 26 90M110 66Q122 60 124 74Q128 82 120 88M34 66Q40 58 40 48M110 66Q104 58 104 48',
    },
    { d: 'M34 68Q14 104 36 124Q72 142 108 124Q130 104 110 68' },
    { d: 'M44 64L62 70M100 64L82 70' },
    {
      d: 'M66 70Q62 78 62 82Q48 82 50 94Q54 102 62 98Q72 110 82 98Q90 102 94 94Q96 82 82 82Q82 78 78 70M68 88Q72 84 77 86',
      role: 'accent',
    },
    {
      d: 'M40 102Q36 112 44 118M104 102Q108 112 100 118M30 128Q72 156 114 128',
      role: 'soft',
    },
    { d: 'M34 124Q24 134 36 142Q72 160 108 142Q120 134 110 124' },
    { d: 'M34 140Q10 150 4 180M110 140L122 150M72 152V180M116 180L114 168' },
    {
      d: 'M122 150L128 122M150 180L148 120M128 122Q120 116 122 104Q122 94 130 94Q136 90 140 94Q148 92 150 100Q156 110 148 120ZM122 106H136Q142 108 138 114H128',
    },
    { d: 'M126 130H148M131 95V105M140 95V106', role: 'soft' },
    { d: 'M24 172l6 -12M44 174l6 -12M130 168l6 -14', role: 'ambient' },
    shadow(80, 190, 58),
  ],
} satisfies Record<string, Stroke[]>

/** The same elf with a bandaged hand. */
const KREACHER_BANDAGED: Stroke[] = [
  ...KREACHER_HEAD.map((stroke): Stroke =>
    stroke.role === 'accent' ? { ...stroke, role: 'soft' } : stroke,
  ),
  ...KREACHER_BODY,
  { d: 'M98 104Q84 112 78 126L68 133M104 120L88 134L78 141' },
  {
    d: 'M76 127L62 130Q54 122 48 128Q46 134 52 137Q40 142 38 152Q40 162 50 161Q62 160 68 150L84 141ZM56 133L64 155M46 141L56 160M66 129L74 147M50 161Q52 170 46 174L54 177Q60 168 57 160',
    role: 'accent',
  },
]

/** The curtains pulled shut over her portrait. */
const CURTAINS_CLOSED: Stroke[] = [
  ...CURTAIN_ROD,
  {
    d: 'M16 16Q20 90 10 178Q28 184 44 178Q62 184 79 178V16M144 16Q140 90 150 178Q132 184 116 178Q98 184 81 178',
    role: 'accent',
  },
  {
    d: 'M30 20Q32 100 26 178M46 20Q48 100 44 176M62 20Q62 100 62 178M98 20Q98 100 98 178M114 20Q112 100 116 176M130 20Q128 100 134 178',
  },
  {
    d: `${circle(22, 16, 3)} ${circle(46, 16, 3)} ${circle(70, 16, 3)} ${circle(90, 16, 3)} ${circle(114, 16, 3)} ${circle(138, 16, 3)}`,
  },
  {
    d: 'M36 130Q40 126 42 132Q38 138 36 130ZM104 92Q108 88 110 94Q106 100 104 92ZM122 148Q126 144 128 150Q124 156 122 148Z',
    role: 'soft',
  },
  {
    d: 'M52 60l6 -14M52 80l6 -14M88 120l6 -14M88 140l6 -14M120 66l6 -14M34 90l6 -14',
    role: 'ambient',
  },
]

export const PHOENIX_PORTRAITS_STAGES: Redrawings = {
  // Dumbledore tells Harry what he did, and that he hurt Buckbeak to do it. The
  // bandage on his hand is ours.
  'kreacher': [
    { episode: 8, chapter: 131, source: 'chapter', value: KREACHER_BANDAGED },
  ],
  // She is dead, and the curtains are closed over her portrait. The rings and
  // the moth holes are ours.
  'mrs-black': [
    { episode: 8, chapter: 99, source: 'chapter', value: CURTAINS_CLOSED },
  ],
}
