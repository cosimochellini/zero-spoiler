import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

// The twins have the same red hair, freckles and stocky build (chapter 6).
const TWINS: Stroke[] = [
  {
    d: 'M44 76L32 50L39 49L28 32L59 33L54 18L82 26L103 14L99 26L128 31L120 42L134 44L119 74L109 60L100 67L91 51L79 64L68 50L57 65L50 58Z',
    role: 'accent',
  },
  {
    d: 'M43 76Q24 65 33 91L45 99L53 114L73 128H88L108 113L118 96Q133 91 129 73L118 77M43 75L45 99M118 74L118 96M78 77L73 94L83 95',
  },
  {
    d: dots([
      [51, 89],
      [58, 93],
      [66, 89],
      [61, 98],
      [95, 91],
      [101, 96],
      [109, 89],
      [106, 99],
    ]),
  },
  {
    d: 'M61 120L59 134Q80 149 102 134L101 119M51 138Q80 164 110 138',
    role: 'soft',
  },
]

/**
 * The first story's cast. Each is the object the books give them, or their own
 * features, in the books, drawn by eye from the Harry Potter Wiki's
 * descriptions; no frame of a film or of the show was viewed, and no costume
 * or prop of theirs is copied.
 */
export const CHARACTER_DRAWINGS = {
  // His scar in the unruly fringe (chapter 1) and taped glasses (chapter 2).
  'harry-potter': [
    {
      d: 'M34 82L20 64L28 63L16 39L39 45L32 20L61 29L74 10L83 25L110 14L103 27L139 26L126 43L147 51L128 64L132 82L114 66L110 75L99 53L92 64M64 54L50 74L48 63L34 82',
    },
    { d: 'M85 34L68 53L80 54L72 73L93 47L81 48Z', role: 'accent' },
    {
      d: 'M34 83Q25 76 25 89Q26 103 38 104Q41 124 73 137Q81 140 89 136Q116 122 122 104Q134 103 135 89Q135 77 126 83',
    },
    { d: `${circle(54, 91, 20)} ${circle(106, 91, 20)}` },
    { d: 'M74 88H86V95H74ZM78 88V95M82 88V95M35 88L29 85M125 88L131 85' },
    {
      d: 'M46 91Q53 85 62 91M98 91Q106 85 114 91M55 90V95M105 90V95M80 99L76 108L82 109M69 118Q79 125 94 117',
    },
    {
      d: 'M61 132L60 148L27 159L16 175M99 131L100 148L134 159L145 175M52 152Q80 175 108 152M46 154Q80 185 114 154',
    },
    {
      d: 'M43 40L55 47M111 37L119 50M40 89L49 78M113 101L119 94',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // Freckles and a long nose under the red hair on the train (chapter 6).
  'ron-weasley': [
    {
      d: 'M41 83Q27 64 36 44L24 42Q37 23 62 26L57 14L80 22L98 11L97 23Q118 25 129 38L137 35L125 56L118 79L111 59L104 70L99 53L89 67L77 50L66 68L57 54L45 64Z',
      role: 'accent',
    },
    {
      d: 'M42 80Q22 65 28 91Q31 102 44 102L52 122Q70 144 81 143Q100 140 111 120L117 102Q135 102 133 80Q131 71 119 79M42 80L44 102M119 79L117 102',
    },
    {
      d: 'M49 75Q58 67 69 74M94 74Q103 70 111 78M51 83Q60 78 68 84M94 84Q103 79 110 86M60 82V88M101 83V89M81 79L74 110Q77 116 87 111M64 121Q80 126 97 117',
    },
    {
      d: dots([
        [51, 95],
        [57, 100],
        [64, 95],
        [60, 108],
        [68, 102],
        [99, 96],
        [106, 102],
        [93, 101],
        [98, 109],
        [110, 96],
      ]),
    },
    {
      d: 'M63 134L61 149L27 158L14 174M98 135L100 149L134 158L146 174M55 151Q80 169 105 151L111 153Q80 184 49 153Z',
    },
    {
      d: 'M60 155L57 160M71 160L69 166M90 160L92 167M100 155L103 161M49 40L65 32M89 33L105 42',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // Bushy hair, large front teeth and a schoolbook on the train (chapter 6).
  'hermione-granger': [
    {
      d: 'M79 25C54 6 46 30 40 31Q21 27 25 49Q8 53 18 70Q2 79 16 95C-1 116 16 124 21 123Q11 142 30 151M79 25C95 4 120 19 118 36Q143 29 138 56Q158 65 143 84Q161 100 141 114Q157 139 130 151',
    },
    {
      d: 'M80 37Q64 61 46 60L52 69L38 75Q38 117 79 129Q116 122 123 75L109 64L115 61Q91 55 80 37Z',
    },
    {
      d: 'M46 74Q58 65 69 74M92 74Q101 67 114 73M48 82Q58 75 68 82Q58 93 48 82ZM92 82Q103 75 113 82Q102 93 92 82ZM58 81V85M102 81V85M80 86L76 95L81 96M62 103Q80 110 98 102Q82 123 62 103ZM74 106V112H86V106M80 107V112',
    },
    {
      d: 'M23 136Q51 129 80 145Q107 129 137 136L130 169Q105 164 80 178Q51 164 30 169ZM80 145V178M100 137L97 157L103 153L107 158L111 135',
      role: 'accent',
    },
    {
      d: 'M64 39Q50 34 44 49M97 34Q118 43 122 58M31 69Q18 89 30 100Q20 114 33 125M128 69Q140 79 129 101Q142 118 127 129M39 147Q54 147 68 154M92 163L122 153',
      role: 'soft',
    },
    { d: 'M44 111L37 125M50 119L45 130M117 114L123 126', role: 'ambient' },
    shadow(80, 188, 46),
  ],
  // Half-moon spectacles and long beard at Privet Drive (chapter 1).
  'albus-dumbledore': [
    {
      d: 'M35 56Q49 22 107 7L97 23Q107 43 121 55M18 62Q85 42 143 61Q85 73 18 62Z',
    },
    {
      d: 'M40 65Q18 97 25 132L38 126Q45 159 78 179L89 164L95 172Q119 149 124 122L139 129Q139 95 120 65M41 69L39 100L51 111M119 68L122 102L109 110',
    },
    {
      d: 'M44 74L64 68L71 73M88 73L102 68L115 74M53 78Q60 74 66 78M94 78Q101 74 108 78M60 78V81M101 78V81',
    },
    {
      d: 'M40 83H72Q72 98 57 98Q43 98 40 83ZM88 83H120Q117 98 103 98Q88 98 88 83ZM72 84Q80 79 88 84',
      role: 'accent',
    },
    {
      d: 'M80 88L74 98L80 100L74 108L85 109M79 113C62 101 55 120 42 114Q56 130 80 117Q104 130 119 114C102 120 96 101 79 113M70 125Q79 130 90 125',
    },
    {
      d: 'M51 38L82 25M53 128Q58 145 73 157M77 136L79 165M106 127Q102 141 90 153',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // Square spectacles and a tight bun at Privet Drive (chapter 1).
  'minerva-mcgonagall': [
    {
      d: 'M58 32C42 5 113 0 106 34M30 80Q17 35 78 28Q144 32 129 78L115 65Q88 58 76 41Q63 61 46 62L41 78',
    },
    {
      d: 'M39 79Q20 72 29 94L41 102L58 128L76 138L95 134L116 105L128 96Q139 71 121 79M40 89L41 102M120 89L116 105',
    },
    {
      d: 'M34 73H72V97H36ZM88 73H126L124 97H88ZM72 79H88M35 78L28 75M125 78L132 75',
      role: 'accent',
    },
    {
      d: 'M43 79L66 83M94 83L117 79M47 86L65 88M96 88L113 86M57 87V91M104 87V91M81 86L75 108L85 107M69 118L92 117M76 123H85',
    },
    {
      d: 'M56 125L38 116L50 146L18 157L11 174M103 123L125 114L111 148L145 159L150 174M50 145L75 158M86 158L111 146M75 156Q81 151 86 156L84 167H76ZM69 163L55 176M91 164L104 176',
    },
    {
      d: 'M64 27Q68 17 87 17M41 54L62 38M95 41L117 56M46 102L57 106M103 106L114 102',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // Hair and beard nearly hiding his face at Privet Drive (chapter 1).
  'rubeus-hagrid': [
    {
      d: 'M32 136Q8 142 15 114Q1 103 16 86Q5 66 24 57Q15 34 44 32Q49 8 79 21Q105 3 120 32Q145 33 138 59Q157 72 142 91Q157 118 137 121Q142 142 123 138',
    },
    {
      d: 'M32 85L44 55L50 65L63 43L76 57L90 41L105 62L113 56L128 89L117 86L112 104M33 87L43 84L48 104',
    },
    {
      d: 'M46 73L64 68L71 75M90 75L100 68L115 73M57 81L60 81M101 81L104 81M75 80Q60 106 81 102Q100 105 87 81M69 116Q80 125 92 116',
    },
    {
      d: 'M46 94Q59 88 66 100L80 107L95 99Q104 88 114 94L126 109L140 107L122 144L111 140L107 162L87 156L79 177L61 155L48 166L46 141L31 146L21 110L35 115Z',
      role: 'accent',
    },
    {
      d: 'M48 115L60 126L54 131L72 146M107 115L95 130L103 128L90 146M74 133L81 155M32 63L43 43M99 28L112 42',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The nervous teacher and his book at the Leaky Cauldron (chapter 5).
  'quirrell': [
    {
      d: 'M41 72Q25 37 61 29Q71 15 91 25Q127 28 118 77L109 57L101 63L95 48L78 61L72 52L51 56Z',
    },
    {
      d: 'M41 71Q26 65 34 91L46 98L58 123L80 135L102 123L113 99Q129 90 125 74L118 78M41 71L46 98M118 78L113 99',
    },
    {
      d: 'M49 72L65 65M89 65Q102 62 112 72M49 81L68 79L54 85M95 74Q112 73 108 86Q94 92 95 74ZM101 78V83M78 77L69 100L83 101M65 116Q74 105 93 114L95 119Q78 114 65 116ZM102 122L109 139L134 149L145 173M108 140L90 159L82 149L94 174',
    },
    {
      d: 'M19 137L60 120L78 163L35 178ZM25 135L41 175M34 139L57 130L68 158L45 166',
    },
    {
      d: 'M42 77L33 69M42 84L29 83M16 143Q9 154 25 169M66 116Q78 115 81 136M78 121Q85 121 88 131',
      role: 'accent',
    },
    { d: 'M60 45Q73 35 91 40M53 91L63 95M96 94L105 91', role: 'soft' },
    shadow(80, 188, 46),
  ],
  // The missing wizard (chapter 1) and Harry’s flash of green (chapter 2).
  'lord-voldemort': [
    {
      d: 'M32 119L22 107Q33 74 38 52Q48 19 86 13L106 23Q126 35 128 70L142 108L124 117M55 134L17 150L7 174M105 134L143 150L153 174',
    },
    {
      d: 'M29 111Q35 75 55 58L77 36Q119 57 132 108M32 113L73 143L44 139L65 170M126 114L86 144L115 139L96 170',
    },
    {
      d: 'M67 71L80 87L98 52L91 87L119 79L95 97L109 117L84 104L69 134L74 103L42 112L66 94L50 76L72 88Z',
      role: 'accent',
    },
    {
      d: 'M49 49L76 23M98 32Q118 51 115 64M39 151L48 169M117 153L107 174',
      role: 'soft',
    },
    {
      d: 'M43 85L37 99M51 90L48 98M60 113L56 122M67 114L62 126M107 95L114 105M110 90L119 100',
      role: 'ambient',
    },
    shadow(80, 188, 46),
  ],
  // The pointed face and sleek hair at Madam Malkin’s (chapter 5).
  'draco-malfoy': [
    {
      d: 'M31 86C14 52 38 8 89 21Q132 20 137 62L125 82L115 52Q90 56 70 44Q61 59 43 62L42 83ZM40 52Q60 45 68 32M81 31Q98 43 118 42',
      role: 'accent',
    },
    {
      d: 'M41 82Q23 70 31 93Q34 102 45 101L51 116L86 139L113 111L119 96Q134 93 133 75L122 81M43 80L46 101M118 68L119 96',
    },
    {
      d: 'M48 71L73 77M92 74L112 64M52 79L72 81Q62 89 52 79ZM93 78L111 72Q103 85 93 78ZM82 81L89 99L81 100M70 113L90 111L102 104M90 111L97 112',
    },
    {
      d: 'M62 124L63 140L38 133L12 169M104 120L104 138L124 127L149 169M39 133L60 160L79 152L63 140M124 127L105 159L79 152L104 138M79 152V175',
    },
    { d: 'M45 34L57 29M123 49L128 61M55 94L65 92M94 91L101 89', role: 'soft' },
    shadow(80, 188, 46),
  ],
  // Round cheeks on the train (chapter 6) and his Remembrall (chapter 9).
  'neville-longbottom': [
    {
      d: 'M33 80Q20 51 46 34L40 28Q62 19 75 28L87 19L91 27Q134 28 126 78L114 67L104 73L93 59L88 69L69 56L67 69L53 64L43 80',
    },
    {
      d: 'M40 76Q19 68 29 92L38 99C36 146 115 151 122 101Q138 96 133 78L121 79M39 79L38 99M121 79L122 101',
    },
    {
      d: 'M48 82L66 77M91 77L110 82M50 90Q60 86 68 89M92 89Q100 86 109 90M60 89V94M101 89V94M75 98Q66 108 85 105M65 118Q76 112 94 118M74 116V122H85V116M79 116V122',
    },
    {
      d: 'M55 130L53 143L22 154L12 174M98 134L102 142M43 147Q67 174 99 151M40 154Q62 182 96 161',
    },
    {
      d: `${circle(121, 151, 25)} M99 139Q123 154 145 146M97 146Q120 160 146 152`,
    },
    {
      d: 'M114 167Q136 162 122 149C107 132 141 131 133 144M122 143Q100 147 109 158',
      role: 'accent',
    },
    {
      d: 'M52 49L65 39M97 39L111 49M46 102L53 105M104 104L112 101',
      role: 'soft',
    },
    shadow(80, 188, 46),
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
  // Fred at the station (chapter 6) with his Beater’s bat (chapter 11).
  'fred-weasley': [
    ...TWINS,
    {
      d: 'M50 73L68 70M91 67L109 69M50 80L68 78L58 83ZM92 78Q101 71 109 77M62 105Q81 110 101 100Q85 128 62 105Z',
    },
    {
      d: 'M59 134L40 141M102 134L136 147L151 174M48 146L70 175M115 149L95 175',
    },
    {
      d: 'M27 175L19 138L4 88Q3 81 17 79L30 132L36 173ZM20 144L32 141M24 161L34 158',
    },
    { d: 'M44 42L58 38M95 38L114 45M25 168L35 165', role: 'soft' },
    shadow(80, 188, 46),
  ],
  // George waving at the station (chapter 6).
  'george-weasley': [
    ...TWINS,
    {
      d: 'M51 70Q63 65 69 72M91 71L110 70M51 79Q59 71 68 80M92 78Q101 71 108 79M61 78V82M100 77V81M59 101Q75 118 98 105',
    },
    { d: 'M59 134L22 147L8 175M102 134L119 141M48 148L67 173M112 149L93 173' },
    {
      d: 'M124 174L125 152Q112 142 111 122Q113 117 117 122L124 130L120 106Q123 100 126 106L131 120L131 98Q135 92 137 99L139 119L144 103Q149 100 149 107L146 125L153 116Q158 117 156 124L145 153L146 174ZM124 159H146M125 165H145',
    },
    { d: 'M132 135Q143 135 143 145M61 37L74 42M98 37L108 42', role: 'soft' },
    shadow(80, 188, 46),
  ],
  // The little girl with long red hair on the platform (chapter 6).
  'ginny-weasley': [
    {
      d: 'M84 26Q57 11 36 42C16 65 34 107 12 142Q24 142 30 134L22 159Q45 155 56 135Q33 135 41 82Q79 67 86 45Q93 62 119 73C116 97 136 128 103 136Q118 154 139 160L131 137L151 146C127 111 149 64 115 34Q103 22 84 26Z',
      role: 'accent',
    },
    {
      d: 'M42 81Q39 118 79 133Q114 125 119 80M65 128L63 142L38 157L28 174M94 128L97 142L121 157L132 174',
    },
    {
      d: 'M48 80Q56 74 68 79M91 78Q103 70 111 77M51 88Q59 81 69 86Q60 96 51 88ZM92 86Q102 79 111 84Q103 94 92 86ZM60 86V90M101 84V88M79 93L75 101L81 102M67 112Q80 121 95 109',
    },
    {
      d: dots([
        [52, 99],
        [58, 102],
        [65, 98],
        [96, 98],
        [103, 101],
        [110, 97],
      ]),
    },
    { d: 'M63 142Q76 163 97 142M54 148Q75 180 106 148' },
    {
      d: 'M43 63Q66 55 74 36M95 39Q118 51 124 61M33 87Q34 110 26 124M128 85Q128 113 135 122',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The hooked nose between curtains of black hair at the feast (chapter 7).
  'severus-snape': [
    {
      d: 'M81 24C51 4 27 31 26 74L16 150L42 134L33 152L59 128M81 24C109 3 138 32 135 82L145 151L117 131L125 152L101 128',
    },
    {
      d: 'M81 31Q76 63 48 74L54 96L47 91L54 117L82 140L106 119L115 89L108 96L114 69Q94 59 81 31Z',
    },
    {
      d: 'M51 70L74 79L62 82ZM110 70L91 79L102 82ZM59 66L74 71M95 71L104 66M68 116Q83 110 96 116M75 122L87 120',
    },
    { d: 'M83 73Q76 82 70 96Q64 112 81 106L91 103L85 99', role: 'accent' },
    {
      d: 'M57 122L46 141L77 174M105 122L114 142L86 174M63 138L81 151L99 138M40 154L16 164L9 176M119 154L145 164L151 176',
    },
    {
      d: 'M63 31Q37 53 39 100L33 124M98 30Q126 52 124 86L130 119M60 91L66 94M101 91L96 94',
      role: 'soft',
    },
    shadow(80, 188, 46),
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
