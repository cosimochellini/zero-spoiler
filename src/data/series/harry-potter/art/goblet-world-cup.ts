import { moved, type Redrawings } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/** Viktor Krum's hooked profile, cropped hair and heavy brow, in tint. */
const KRUM_HEAD: Stroke[] = [
  {
    d: 'M103 45 L112 62 L109 71 Q135 74 143 103 Q136 110 126 106 L118 110 L122 118 L116 123 L118 134 Q106 145 88 138 L68 118',
  },
  {
    d: 'M103 45 L90 44 L77 52 L73 64 L74 80 L67 82 Q60 68 54 82 Q52 98 66 100 L56 114 Q36 96 37 64 Q42 24 78 20 Q100 20 108 36 Z',
  },
  {
    d: 'M82 76 Q86 62 100 62 L112 64 L110 71 Q100 69 93 74 Z M90 73 L92 66 M97 70 L99 63 M104 69 L106 64',
    role: 'accent',
  },
  {
    d: 'M128 98 Q120 94 118 104 M60 86 Q64 84 64 92 M94 112 L100 124',
    role: 'soft',
  },
  { d: 'M46 60 L60 34 M50 76 L74 32 M62 66 L86 32', role: 'ambient' },
]

/** The cloak of matted fur that he wears over them. */
const KRUM_FUR: Stroke[] = [
  {
    d: 'M54 112 L40 116 L42 124 L26 124 L28 134 L14 138 L18 148 L5 156 L11 164 L4 176 M92 139 L106 138 L108 146 L122 146 L122 154 L136 157 L135 166 L148 176',
  },
  {
    d: 'M54 112 L52 128 L62 130 L60 142 L72 144 L70 156 L80 158 L82 174 L90 158 L98 156 L94 146 L106 138',
  },
  {
    d: 'M34 136 L30 146 M46 142 L41 154 M28 156 L23 168 M58 156 L53 168 M42 164 L39 174 M110 156 L112 167 M124 164 L128 174 M98 166 L100 175',
    role: 'soft',
  },
]

/** The field and the rows that stay up the slope behind. */
const FAR_TENTS: Stroke[] = [
  { d: 'M6 62 Q40 48 80 54 Q122 58 154 44', role: 'ambient' },
  {
    d: 'M2 86 L13 66 L24 86 Z M62 84 L73 64 L84 84 Z M92 82 L103 62 L114 82 Z',
  },
  { d: 'M13 66 V86 M73 64 V84 M103 62 V82', role: 'soft' },
]

/** Nose down, at the slope of the Irish Seeker's dive. */
const DIVE = 'rotate(55 80 100)'

/** The characters, creatures and places of the Quidditch World Cup. */
export const GOBLET_WORLD_CUP_DRAWINGS = {
  // The rough wooden goblet of chapter 73. The blue flames rise above
  // the rim before any name goes in.
  'the-goblet-of-fire': moved(
    [
      { d: 'M31 79Q31 74 40 72M125 73Q129 75 129 79Q121 91 80 91Q39 91 31 79' },
      {
        d: 'M31 79L35 102L46 120L60 133L71 137Q78 141 89 137L105 130L119 114L126 95L129 79',
      },
      {
        d: 'M33 87Q42 98 83 98Q115 98 127 87M43 105L49 116M113 101L107 117M69 118L74 131',
        role: 'soft',
      },
      {
        d: 'M46 81C19 46 63 48 48 22Q67 27 66 49C86 32 68 23 95 6Q88 27 102 37Q116 50 106 64Q121 58 122 42Q142 64 115 81M64 85Q51 72 67 59L68 70Q86 59 84 40C107 63 92 64 98 82M80 84L84 71',
        role: 'accent',
      },
      {
        d: 'M29 56Q21 49 25 40Q35 48 29 56ZM108 24Q104 15 112 10Q116 17 108 24Z',
        role: 'soft',
      },
      {
        d: 'M71 137L69 147L71 155L52 162L42 169L42 174Q78 184 118 174L118 169L108 161L89 155L91 147L89 137',
      },
      { d: 'M70 146Q79 150 90 146M71 155Q81 159 89 155M42 169Q78 177 118 169' },
      {
        d: 'M62 102Q55 115 67 122M76 104Q85 118 83 130M94 103C85 111 92 125 100 117Q104 109 98 105M98 110L96 114',
        role: 'soft',
      },
      {
        d: 'M41 96L47 106M50 101L57 117M55 101L58 109M56 166L65 163M103 166L108 167',
        role: 'ambient',
      },
      shadow(80, 190, 49),
    ],
    'translate(21 24) scale(0.74)',
  ),
  // Stooped shoulders, hooked nose and heavy brows, chapter 65.
  'viktor-krum': [
    {
      d: 'M29 84L22 42L36 45L33 27L51 31L65 14L74 21L103 16L98 24L121 32L119 50L134 64L119 66L104 50L102 61L72 45L74 55L50 49L45 83Q25 65 29 88L41 103L54 120L95 145L110 134L117 112M116 64L118 86L132 105L116 112L105 109',
    },
    {
      d: 'M70 84L91 89Q75 97 70 84M81 87V91M110 91L119 87M114 89V92M92 124L111 121M43 106Q11 105 7 162M45 110L35 128L82 175L115 151L111 137M115 144Q142 143 151 174',
    },
    {
      d: 'M57 62L78 69L95 81L73 76ZM106 82L117 71L124 74L115 82Z',
      role: 'accent',
    },
    {
      d: 'M34 58L39 66M48 41L57 34M78 32L93 27M62 93L77 102M88 112L94 106M46 124L85 159L106 145M25 144L40 165',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The steep hill with its rabbit holes, and the old boot on the top, in
  // tint and larger than life, with The Burrow far below: chapter 63.
  'stoatshead-hill': [
    { d: 'M2 170 Q20 150 32 118 Q46 72 74 66 Q100 62 112 88 Q126 130 158 170' },
    {
      d: 'M74 30 L90 28 L91 47 Q104 49 107 56 L107 62 H75 L76 47 Z M75 62 V67 H84 V64 H107 V62',
      role: 'accent',
    },
    { d: 'M75 36 L90 34 M84 41 L91 40 M84 47 L91 46', role: 'soft' },
    {
      d: 'M50 110 Q51 99 61 100 Q70 102 69 111 Q59 114 50 110 Z M90 122 Q92 110 103 111 Q113 114 110 124 Q100 127 90 122 Z M42 152 Q44 140 56 141 Q67 144 64 155 Q52 158 42 152 Z',
    },
    {
      d: 'M56 109 Q57 103 63 104 M96 121 Q98 115 105 116 M48 151 Q50 145 58 146',
      role: 'ambient',
    },
    {
      d: 'M78 88 L80 80 L84 87 L88 80 M30 142 L31 134 L35 141 L40 134 M76 138 L78 130 L82 137 L87 130 M116 152 L118 144 L122 151 L127 145 M86 164 L88 156 L92 163 L97 157',
      role: 'soft',
    },
    { d: 'M4 142 V128 L14 116 L24 128 V136 M10 124 V114 H14 V117' },
    {
      d: 'M2 104 Q16 96 34 102 M118 96 Q138 86 158 98 M132 124 Q146 116 158 122',
      role: 'ambient',
    },
    shadow(80, 182, 68),
  ],
  // The rows of tents up the slope: one has a chimney, and one a weather vane,
  // in tint. Chapter 64.
  'world-cup-campsite': [
    ...FAR_TENTS,
    { d: 'M4 166 L40 96 L76 166 Z M40 96 L32 166 M40 96 L50 166' },
    { d: 'M84 166 L90 126 L122 102 L150 126 L156 166 Z M90 126 H150' },
    { d: 'M112 166 V142 Q121 134 130 142 V166 M136 113 V98 H145 V121' },
    {
      d: 'M40 96 V68 M28 78 H52 M28 78 L33 74 M28 78 L33 82 M40 68 Q34 58 42 56 L46 62 L54 56 Q54 68 40 68',
      role: 'accent',
    },
    {
      d: 'M140 92 Q134 86 141 80 Q148 74 142 68 M98 134 V158 M142 134 V158',
      role: 'soft',
    },
    {
      d: 'M4 166 L0 172 M76 166 L82 172 M156 166 L160 172 M18 152 L22 162 M62 152 L66 162',
      role: 'ambient',
    },
    shadow(80, 182, 70),
  ],
  // The stands in levels round the oval pitch, and the three hoops, in tint,
  // at each end: chapter 65.
  'world-cup-stadium': [
    { d: ellipse(80, 76, 74, 36) },
    { d: 'M6 76 L14 136 Q40 170 80 170 Q120 170 146 136 L154 76' },
    { d: ellipse(80, 86, 56, 18) },
    { d: 'M16 80 Q26 50 80 50 Q134 50 144 80', role: 'soft' },
    {
      d: `M34 84 V47 ${circle(34, 39, 8)} M48 92 V33 ${circle(48, 24, 9)} M62 97 V47 ${circle(62, 39, 8)} M98 97 V47 ${circle(98, 39, 8)} M112 92 V33 ${circle(112, 24, 9)} M126 84 V47 ${circle(126, 39, 8)}`,
      role: 'accent',
    },
    {
      d: 'M30 106 L36 155 M54 114 L57 166 M80 116 V170 M106 114 L103 166 M130 106 L124 155',
    },
    {
      d: 'M9 98 Q42 130 80 130 Q118 130 151 98 M12 118 Q42 150 80 150 Q118 150 148 118',
      role: 'soft',
    },
    {
      d: 'M134 112 L133 124 M140 108 L138 120 M138 130 L136 141',
      role: 'ambient',
    },
    shadow(80, 184, 60),
  ],
  // The Muggle at the door of his stone cottage, with the map of the campsite
  // that he hands out, in tint: chapter 64. His face is ours.
  'mr-roberts': [
    { d: 'M22 176 V56 Q24 12 80 10 Q136 12 138 56 V176' },
    {
      d: 'M36 176 V60 Q38 26 80 24 Q122 26 124 60 V176 M22 60 H36 M22 92 H36 M22 124 H36 M22 152 H36 M124 60 H138 M124 92 H138 M124 124 H138 M124 152 H138 M44 18 L52 31 M80 10 V24 M116 18 L108 31',
      role: 'soft',
    },
    {
      d: 'M57 70 Q50 44 66 42 Q82 32 98 42 Q110 48 103 70 L98 58 Q86 60 80 52 Q72 60 62 58 Z',
    },
    {
      d: 'M57 70 L60 90 L70 103 H90 L100 90 L103 70 M57 72 Q50 72 54 84 L59 86 M103 72 Q110 72 106 84 L101 86 M80 72 L76 87 L82 88',
    },
    { d: 'M64 70 L74 73 M86 68 L97 64' },
    {
      d: 'M70 103 L68 112 L46 120 L42 176 M90 103 L92 112 L112 120 L118 176 M68 112 L80 124 L92 112 M80 124 V134',
    },
    {
      d: 'M56 138 L72 132 L88 138 L104 132 V164 L88 170 L72 164 L56 170 Z M72 132 V164 M88 138 V170 M61 154 L64.5 147 L68 153 M93 150 L96.5 143 L100 148',
      role: 'accent',
    },
    shadow(80, 188, 62),
  ],
  // The Muggle who runs the next field, behind his gate, with the sign of a
  // tent in tint: chapter 64. The cap, the gate and the sign are ours.
  'mr-payne': [
    {
      d: 'M46 52 Q46 24 82 22 Q116 24 118 48 L134 58 Q112 62 92 56 Q66 52 46 62 Z M92 56 Q104 50 118 48',
    },
    {
      d: 'M49 61 L52 86 L66 104 L88 106 L104 92 L109 60 M49 66 Q40 64 44 80 L52 82 M88 66 L96 84 L86 86',
    },
    { d: 'M72 94 Q84 86 90 92 Q98 88 104 96 M66 70 L78 68 M96 67 L106 69' },
    {
      d: 'M64 104 L62 114 L34 124 M90 106 L92 114 L124 124 M62 114 L78 124 L92 114',
    },
    {
      d: 'M8 116 V180 H18 V116 Z M142 116 V180 H152 V116 Z M18 126 H142 V134 H18 M18 166 H142 V174 H18 M18 150 H48 M112 150 H142',
    },
    { d: 'M18 166 L48 148 M112 148 L142 166', role: 'soft' },
    {
      d: 'M48 130 H112 V164 H48 Z M62 158 L80 137 L98 158 Z M80 137 L74 158 M80 137 L86 158',
      role: 'accent',
    },
    { d: 'M58 40 L72 32 M62 48 L82 38', role: 'ambient' },
    shadow(80, 190, 66),
  ],
  // A tiny boy crouched on the grass with his father's wand, and the slug, in
  // tint, that swells under it: chapter 64. His curl is ours.
  'kevin': [
    {
      d: 'M24 66 Q20 30 54 26 Q92 24 94 62 Q100 64 97 74 Q92 96 62 98 Q32 98 25 78 Q16 78 18 68 Q20 64 24 66',
    },
    {
      d: 'M54 26 Q50 12 62 12 Q70 16 62 22 M54 26 Q64 42 82 40 M30 46 Q42 44 48 34',
    },
    { d: 'M70 58 L80 56 M84 66 Q90 68 86 73 M52 60 L60 58' },
    {
      d: 'M44 97 Q20 116 22 152 Q28 164 48 162 M72 97 Q82 106 84 118 M48 162 Q40 134 62 130 Q82 130 80 150 L78 162 H94 Q94 172 84 172 H46 L48 162',
    },
    {
      d: 'M58 108 Q72 124 92 118 L102 112 M62 120 Q78 132 94 126 L104 118 M102 112 Q110 108 110 116 L104 118',
    },
    { d: 'M106 112 L126 134 M109 109 L128 132 L126 134' },
    {
      d: 'M94 172 Q100 150 118 146 Q138 142 144 156 Q148 166 156 172 Z M146 158 L152 144 M141 151 L144 138',
      role: 'accent',
    },
    {
      d: 'M108 160 Q116 154 124 156 M112 167 H134 M38 128 L34 144',
      role: 'soft',
    },
    { d: 'M6 174 L8 166 L11 174 L15 168', role: 'ambient' },
    shadow(80, 186, 66),
  ],
  // The very old wizard in his long nightdress, its flowers in tint: chapter
  // 64. His beard and the frills are ours.
  'archie': [
    {
      d: 'M64 32 Q62 12 80 10 Q98 12 96 32 M64 30 L54 26 L57 38 L50 44 L62 46 M96 30 L106 26 L103 38 L110 44 L98 46',
    },
    {
      d: 'M63 40 Q62 66 72 78 L80 92 L88 78 Q98 66 97 40 Q90 48 80 46 Q70 48 63 40 M80 28 L77 39 L83 40 M67 28 L74 26 M86 26 L93 28',
    },
    { d: 'M73 54 L77 76 M87 54 L83 76 M80 54 V68', role: 'soft' },
    {
      d: 'M66 64 L48 72 L28 110 L42 118 L52 102 L36 158 M94 64 L112 72 L132 110 L118 118 L108 102 L124 158',
    },
    {
      d: 'M36 158 L32 166 Q38 172 44 166 Q50 172 56 166 Q62 172 68 166 Q74 172 80 166 Q86 172 92 166 Q98 172 104 166 Q110 172 116 166 Q122 172 128 166 L124 158 Z',
    },
    {
      d: 'M30 112 L24 122 Q28 130 36 126 L40 118 M130 112 L136 122 Q132 130 124 126 L120 118 M66 170 V181 L54 184 M94 170 V181 L106 184',
    },
    {
      d: `${circle(60, 88, 2.5)} M60 85.5 V81 M62.5 88 H67 M60 90.5 V95 M57.5 88 H53 ${circle(101, 92, 2.5)} M101 89.5 V85 M103.5 92 H108 M101 94.5 V99 M98.5 92 H94 ${circle(74, 114, 3)} M74 111 V105 M77 114 H83 M74 117 V123 M71 114 H65 ${circle(104, 128, 3)} M104 125 V119 M107 128 H113 M104 131 V137 M101 128 H95 ${circle(58, 140, 3)} M58 137 V131 M61 140 H67 M58 143 V149 M55 140 H49 ${circle(85, 145, 3)} M85 142 V136 M88 145 H94 M85 148 V154 M82 145 H76`,
      role: 'accent',
    },
    shadow(80, 191, 46),
  ],
  // Seamus's sandy-haired mother in front of their tent, its shamrocks in
  // tint: chapter 64. How she wears her hair is ours.
  'mrs-finnigan': [
    { d: 'M52 56 L6 158 M108 56 L154 158 M70 20 L80 4 L90 20 M80 4 V12' },
    {
      d: 'M58 76 Q46 84 52 98 Q40 110 52 122 L62 118 M102 76 Q114 84 108 98 Q120 110 108 122 L98 118 M58 76 Q48 50 64 36 Q80 22 98 36 Q114 52 102 76',
    },
    {
      d: 'M60 74 Q60 54 86 46 Q90 60 101 66 M60 74 L62 94 L74 110 H86 L98 94 L101 66 M80 74 L76 89 L83 90 M66 72 L75 70 M86 70 L95 73',
    },
    {
      d: 'M72 110 L70 122 L44 132 L36 174 M88 110 L90 122 L116 132 L124 174 M70 122 Q80 138 90 122',
    },
    {
      d: 'M30 122 Q18 120 22 112 Q25 107 30 112 Q28 103 34 103 Q40 103 37 112 Q43 107 46 113 Q48 120 34 121 Q34 130 30 134 M126 102 Q114 100 118 92 Q121 87 126 92 Q124 83 130 83 Q136 83 133 92 Q139 87 142 93 Q144 100 130 101 Q131 110 135 114 M134 148 Q124 146 128 139 Q131 135 135 139 Q133 131 139 131 Q145 131 142 139 Q147 135 150 140 Q152 147 139 147 Q139 154 136 158',
      role: 'accent',
    },
    {
      d: 'M66 46 Q58 56 58 66 M104 84 Q102 92 106 102 M56 86 Q58 92 55 102 M54 144 L52 172 M106 144 L108 172 M80 132 V172',
      role: 'soft',
    },
    { d: 'M14 158 H28 M132 166 H150', role: 'ambient' },
    shadow(80, 188, 62),
  ],
  // A wizard with the gold, in tint, that he bets on the first goal: chapter
  // 64, where Bagman only names him. His looks are ours.
  'roddy-pontner': [
    {
      d: 'M42 64 L58 38 L50 14 L76 22 L104 62 M26 70 Q40 58 76 60 Q112 58 124 70 Q104 78 76 76 Q44 78 26 70 Z',
    },
    { d: 'M52 50 Q72 44 94 48 M50 14 L64 30 M60 36 L74 30', role: 'soft' },
    {
      d: 'M48 77 L50 94 Q50 102 56 108 M104 77 L101 94 L96 108 M76 80 L71 96 L79 97 M56 86 L66 83 M86 83 L96 86',
    },
    { d: 'M56 108 Q62 100 74 104 Q88 100 96 108 L90 120 L76 134 L62 120 Z' },
    {
      d: 'M58 116 L54 128 L24 138 L12 174 M93 116 L97 126 M54 128 L76 152 L97 126 M76 152 V176',
    },
    {
      d: 'M104 178 L108 156 L98 146 Q98 138 106 141 L116 147 H144 Q152 148 148 156 L138 164 L134 178 M118 155 H134',
    },
    {
      d: `${ellipse(128, 108, 16, 6)} M112 108 V116 Q128 128 144 116 V108 M112 116 V124 Q128 136 144 124 V116 M112 124 V132 Q128 144 144 132 V124 M112 132 V140 Q128 150 144 140 V132`,
      role: 'accent',
    },
    shadow(80, 188, 52),
  ],
  // The eel farmer with one of her eels, in tint: chapter 64, where Bagman
  // only names her. Her looks are ours.
  'agatha-timms': [
    {
      d: 'M44 58 Q44 28 80 26 Q116 28 116 58 M28 64 Q50 50 80 52 Q110 50 132 64 Q138 72 126 72 Q104 64 80 64 Q56 64 34 72 Q22 72 28 64 Z',
    },
    { d: 'M48 44 Q80 36 112 44 M60 34 L66 30', role: 'soft' },
    {
      d: 'M50 68 L54 92 Q62 110 80 112 Q98 110 106 92 L110 68 M80 74 Q72 92 80 94 L86 92 M58 78 L70 75 M90 75 L102 78',
    },
    {
      d: 'M50 72 Q34 78 42 90 Q32 98 44 106 L54 100 M110 72 Q126 78 118 90 Q128 98 116 106 L106 100',
    },
    { d: 'M66 109 L64 122 L30 130 L20 176 M94 109 L96 122 L130 130 L140 176' },
    {
      d: 'M14 148 Q6 124 24 120 Q42 120 48 140 Q56 160 78 152 Q100 140 116 148 Q134 156 148 140 L156 134 L152 148 Q138 168 116 162 Q100 156 84 166 Q52 176 38 152 Q32 134 24 134 Q20 138 24 146 Q18 154 14 148 Z',
      role: 'accent',
    },
    {
      d: 'M50 144 Q44 150 50 160 L60 168 M58 148 L54 157 M104 144 Q112 150 106 160 L98 166 M98 145 L102 155 M18 142 h1',
    },
    shadow(80, 188, 56),
  ],
  // Long blonde hair and a turned-up nose, chapter 65.
  'narcissa-malfoy': [
    {
      d: 'M46 61Q48 81 30 88L41 95L46 112L59 128L95 112L110 90Q127 85 121 66L110 70M48 73L55 74M60 75Q74 75 84 68L90 63M63 75Q69 84 79 74M68 76V79M56 64L79 59M42 92L51 90M44 105L65 102L70 105M51 109L60 108',
    },
    {
      d: 'M73 122L72 139L33 151L14 174M103 100L110 138L142 154L149 175M45 147L41 130L72 150L121 124L117 141L84 174M55 153L64 174',
    },
    {
      d: 'M26 150Q37 121 31 94M32 79C18 14 82 3 114 25Q136 40 133 92L145 146M37 67Q63 44 73 33Q91 62 112 68M118 90L123 122',
      role: 'accent',
    },
    {
      d: 'M41 51Q49 36 62 29M85 28Q103 49 120 53M127 72L132 125M79 88L95 78M64 135L63 126M79 159L106 143',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // One of them as she dances, her white-gold hair, in tint, fanned out with
  // no wind to lift it: chapter 65. Her dress is ours.
  'veela': [
    {
      d: 'M92 42 Q106 28 104 8 Q94 20 86 14 Q80 8 78 2 Q72 16 62 12 Q54 10 48 6 Q50 22 38 24 Q26 24 18 20 Q28 38 18 44 Q12 50 4 52 Q22 60 20 70 Q18 80 12 86 Q46 86 70 62',
      role: 'accent',
    },
    {
      d: 'M68 50 Q66 36 80 34 Q94 36 92 52 Q90 64 80 68 Q70 64 68 50 Z M80 48 L78 56 L82 57',
    },
    {
      d: 'M76 68 L74 78 Q62 80 50 94 L24 104 L12 98 M86 66 L88 76 Q100 76 112 62 L122 36 L130 26',
    },
    {
      d: 'M24 104 L14 108 M54 100 L30 112 L24 104 M102 82 Q116 76 122 62 L130 38 L122 36',
    },
    {
      d: 'M74 78 Q80 86 88 76 M54 100 L66 96 Q72 110 66 120 Q42 138 20 172 Q54 180 84 170 Q116 178 146 160 Q116 142 96 118 Q92 106 102 82',
    },
    {
      d: 'M66 120 Q82 126 96 118 M72 126 Q62 150 48 172 M84 126 Q86 150 84 168 M94 124 Q106 146 120 164',
      role: 'soft',
    },
    {
      d: 'M32 36 Q48 48 64 50 M28 62 Q48 62 64 56 M56 24 Q62 36 70 40 M84 22 V31',
      role: 'soft',
    },
    shadow(82, 188, 58),
  ],
  // One of the tiny bearded men of Ireland, with his vest and his lamp, in
  // tint, and the gold he throws: chapter 65. Its light is ours.
  'leprechauns': [
    {
      d: 'M44 50 Q34 40 42 34 Q40 22 52 22 Q58 12 68 18 Q80 10 86 22 Q98 24 95 35 Q102 42 92 50 M52 40 Q60 30 70 34 Q80 28 86 40',
    },
    {
      d: 'M44 48 Q34 44 36 56 Q38 62 46 60 Q44 84 58 92 L66 108 L76 92 Q92 84 90 60 Q100 60 100 52 Q100 44 92 48 M46 60 Q56 70 68 66 Q80 70 90 60 M68 50 Q60 60 68 62 Q76 60 72 54 M52 46 L62 48 M76 48 L86 44',
    },
    { d: 'M56 74 L62 90 M68 74 V96 M80 74 L74 90', role: 'soft' },
    {
      d: 'M54 90 L44 98 L42 134 L66 140 L90 134 L88 98 L80 90 M66 110 V140 M48 134 L34 152 L20 148 M34 152 L30 160 L16 156 L20 148 M84 136 L88 158 L76 168 M88 158 L98 162 L88 174 L76 168',
    },
    {
      d: 'M88 98 L112 84 L122 64 M90 110 L118 94 L128 68 M44 100 L24 112 L14 128 M43 112 L30 120 L20 132 L14 128',
    },
    {
      d: 'M114 28 Q126 12 138 28 M112 30 H140 L136 58 H116 Z M126 52 Q118 44 126 36 Q134 44 126 52 M104 24 L97 20 M148 24 L155 20 M104 44 H96 M148 44 H156',
      role: 'accent',
    },
    {
      d: `${circle(12, 146, 5)} ${circle(52, 166, 5)} ${circle(112, 150, 5)} ${circle(132, 136, 5)} ${circle(134, 166, 5)}`,
      role: 'soft',
    },
    {
      d: 'M12 132 V136 M52 152 V156 M112 136 V140 M132 122 V126',
      role: 'ambient',
    },
    shadow(78, 190, 50),
  ],
  // Flat on his broom, head down, as he flies into Moran: chapter 65. The robes
  // are in tint. His looks are ours.
  'dimitrov': [
    {
      d: 'M106 84 Q100 66 114 58 Q132 54 138 70 L146 84 L138 88 L138 98 L126 104 Q112 102 106 84',
    },
    { d: 'M106 84 L114 78 L120 84 L124 70 L138 70 M130 80 L138 79' },
    {
      d: 'M106 84 Q88 78 70 88 Q40 84 8 62 L18 82 L4 88 L22 98 L14 110 Q40 116 58 122 L92 126 Q112 120 114 101',
      role: 'accent',
    },
    {
      d: 'M100 106 L112 122 L126 132 M90 118 L106 134 L122 142 M122 142 Q134 146 136 138 Q134 130 126 132',
    },
    { d: 'M44 142 L154 134 M44 148 L154 139 V134' },
    {
      d: 'M44 138 L8 130 L14 140 L2 144 L12 150 L4 160 L44 152 Z M38 139 V151',
    },
    {
      d: 'M60 122 L48 130 L56 160 L42 166 L44 174 L66 170 L70 146 M72 124 L78 130 L72 139',
    },
    {
      d: 'M28 92 Q48 100 66 98 M30 104 Q50 110 70 108 M14 140 L34 144 M12 150 L34 148',
      role: 'soft',
    },
    { d: 'M6 44 H40 M58 64 H84 M22 52 H62', role: 'ambient' },
    shadow(84, 188, 56),
  ],
  // The Chaser with the Quaffle, in tint, as she throws for her goal: chapter
  // 65. The long plait is ours.
  'ivanova': [
    {
      d: 'M44 74 Q36 44 58 34 Q82 26 94 46 Q98 56 94 68 L86 54 Q66 58 54 54 Z',
    },
    {
      d: 'M48 74 L52 96 L66 112 L78 110 L90 92 L94 66 M74 72 L72 88 L79 88 M56 74 L66 71 M80 70 L89 70',
    },
    {
      d: 'M44 56 Q28 52 26 68 Q16 74 24 84 Q12 92 20 102 Q10 110 16 120 L8 138 L24 132 L26 120 Q34 112 28 102 Q38 94 32 84 Q40 78 44 72 M24 84 L32 84 M20 102 L28 102 M16 120 L26 120',
    },
    {
      d: 'M62 108 L60 122 L30 132 L20 176 M78 110 L82 120 L104 118 L122 88 L118 62 M60 122 L74 138 L82 120',
    },
    {
      d: 'M104 176 L106 148 Q132 136 140 98 L134 62 M118 62 L112 52 Q110 44 118 48 L124 54 M134 62 L142 54 Q148 46 140 44 L134 50 M118 62 Q126 66 134 62',
    },
    {
      d: `${circle(126, 30, 21)} M108 20 Q126 32 144 20 M108 40 Q126 28 144 40`,
      role: 'accent',
    },
    {
      d: 'M74 138 V176 M44 142 L40 172 M116 118 L124 112 M60 42 L54 50',
      role: 'soft',
    },
    shadow(76, 188, 52),
  ],
  // The Chaser as the Quaffle, in tint, slips out of his hands: chapter 65. His
  // looks are ours.
  'levski': [
    {
      d: 'M54 52 Q42 30 62 22 Q72 10 88 18 Q112 18 112 42 L108 56 L100 38 L88 46 L86 34 L70 48 L68 38 Z',
    },
    {
      d: 'M54 52 L58 72 L70 88 H88 L102 74 L108 54 M82 54 L78 68 L85 69 M62 52 L72 47 M90 47 L101 51',
    },
    {
      d: 'M70 88 L68 98 L38 106 L10 134 L22 150 M90 87 L93 98 L122 106 L150 134 L138 150 M68 98 L80 112 L93 98',
    },
    {
      d: 'M40 128 L34 138 L44 144 M120 128 L126 138 L116 144 M40 128 V176 M120 128 V176',
    },
    {
      d: 'M22 150 L34 138 M44 144 L54 136 Q60 134 58 140 L52 146 L62 146 Q66 150 60 152 L50 154 L54 160 Q50 164 44 160 L22 150 M138 150 L126 138 M116 144 L106 136 Q100 134 102 140 L108 146 L98 146 Q94 150 100 152 L110 154 L106 160 Q110 164 116 160 L138 150',
    },
    {
      d: `${circle(80, 168, 15)} M67 161 Q80 169 93 161 M67 175 Q80 167 93 175`,
      role: 'accent',
    },
    { d: 'M72 132 V144 M80 126 V146 M88 132 V144', role: 'ambient' },
    { d: 'M62 30 L56 42 M34 120 L26 130 M126 120 L134 130', role: 'soft' },
    shadow(80, 190, 50),
  ],
  // The Keeper in front of his hoop, in tint, with his elbows out as when he
  // fouls Mullet: chapter 65. His looks are ours.
  'zograf': [
    {
      d: 'M84 26 A36 36 0 1 1 98 78 M94 23 A30 30 0 1 1 101 73 M110 82 V100 M118 82 V101',
      role: 'accent',
    },
    {
      d: 'M62 56 Q52 50 58 42 Q56 32 66 32 Q72 24 80 29 Q90 26 94 34 Q104 38 100 46 Q104 52 98 56 L92 48 Q80 54 70 46 Z',
    },
    {
      d: 'M62 54 L64 76 L72 88 H88 L96 76 L98 56 M80 58 L77 70 L83 71 M68 58 L76 60 M84 60 L93 57',
    },
    {
      d: 'M72 88 L70 98 L44 102 L6 122 L14 136 L46 150 M88 88 L90 98 L116 102 L154 122 L146 136 L114 150',
    },
    {
      d: 'M52 122 L32 126 L56 138 M108 122 L128 126 L104 138 M46 150 L58 152 Q66 148 60 142 L56 138 M114 150 L102 152 Q94 148 100 142 L104 138 M52 122 L54 138 M54 152 L50 178 M108 122 L106 138 M106 152 L110 178',
    },
    { d: 'M70 98 L80 114 L90 98 M80 114 V178' },
    {
      d: 'M14 124 L22 132 M146 124 L138 132 M68 126 L66 146 M92 126 L94 146 M66 158 V176 M94 158 V176',
      role: 'soft',
    },
    shadow(80, 190, 46),
  ],
  // The Beater with his bat, in tint, behind his neck: chapter 65. His beard
  // and his build are ours.
  'vulchanov': [
    { d: 'M50 54 Q46 24 80 22 Q114 24 110 54 L104 42 Q80 34 56 42 Z' },
    {
      d: 'M50 54 L48 74 L40 84 L50 92 L46 106 L60 110 L66 126 L80 118 L94 126 L100 110 L114 106 L110 92 L120 84 L112 74 L110 54 M50 74 Q62 88 72 80 L80 84 L88 80 Q98 88 110 74 M80 56 Q70 74 80 76 L88 73',
    },
    { d: 'M58 58 L72 60 M88 60 L102 58' },
    {
      d: 'M44 96 H24 L8 92 Q0 96 4 106 Q8 112 24 108 L48 106 M114 96 L134 97 M113 106 L134 105 M134 94 H152 Q157 101 152 108 H134 Z',
      role: 'accent',
    },
    {
      d: 'M24 96 Q24 84 32 86 L38 96 M126 96 Q128 84 136 86 L140 94 M24 108 Q10 126 20 142 L42 138 M138 108 Q150 126 140 142 L118 138 M38 107 Q34 118 42 122 L60 118 M124 106 Q126 118 118 122 L100 118',
    },
    {
      d: 'M42 138 L38 178 M118 138 L122 178 M66 126 L80 142 L94 126 M80 142 V178',
    },
    {
      d: 'M60 96 L64 106 M100 96 L96 106 M80 100 V112 M54 146 L52 174 M106 146 L108 174',
      role: 'soft',
    },
    shadow(80, 190, 52),
  ],
  // The other Beater, lean and close-cropped, both hands on his bat, in tint:
  // chapter 65. His looks are ours.
  'volkov': [
    { d: 'M38 58 Q38 24 66 22 Q94 24 94 58 L88 44 Q66 36 44 44 Z' },
    {
      d: 'M38 58 L42 92 L54 114 L68 118 L82 112 L91 90 L94 58 M38 62 Q28 62 34 80 L41 82 M68 60 L64 84 L72 85 M46 62 L58 66 M74 66 L87 60',
    },
    {
      d: 'M50 34 L48 42 M60 30 V38 M72 30 V38 M82 34 L84 42 M48 84 L54 96 M85 82 L80 94',
      role: 'ambient',
    },
    {
      d: 'M110 124 L106 42 Q104 12 120 10 Q138 12 136 40 L124 124 M108 160 L108 168 H124 V160',
      role: 'accent',
    },
    {
      d: 'M104 124 H126 Q134 126 132 134 Q134 142 126 142 H104 Q96 140 100 132 Q98 126 104 124 M100 142 H126 Q134 146 130 152 Q132 160 124 160 H102 Q94 158 98 150 Q94 146 100 142 M100 133 H130 M98 151 H130',
    },
    {
      d: 'M52 112 L50 126 L18 138 L8 178 M80 113 L82 124 L98 130 M50 126 L66 146 L82 124 M66 146 V178 M34 152 L44 178 M98 156 L84 166 L44 160 M130 156 L142 178',
    },
    { d: 'M111 40 Q112 22 120 18 M28 150 L24 174', role: 'soft' },
    shadow(76, 190, 56),
  ],
  // The Beater with Lynch, dazed, held up under his arm after the final:
  // chapter 65. His sleeve is in tint. Their looks are ours.
  'connolly': [
    {
      d: 'M60 48 Q54 22 76 16 Q100 10 108 30 Q112 40 106 52 L98 36 L74 38 L68 48 Z',
    },
    {
      d: 'M60 48 L64 72 L76 86 H90 L102 74 L106 52 M84 50 L81 65 L88 66 M70 52 L78 49 M90 48 L99 50',
    },
    {
      d: 'M12 94 Q2 86 8 78 Q8 68 20 70 Q30 60 40 69 Q54 70 52 82 Q56 88 48 92 M12 92 Q10 116 26 124 L40 124 Q54 114 52 96 M48 92 L36 88 L22 94 L12 92 M34 102 L30 112 L36 114',
    },
    {
      d: 'M92 86 L94 96 L128 104 Q142 126 146 178 M76 86 L74 96 L84 112 L94 96 M84 112 V178 M118 132 L122 178',
    },
    {
      d: 'M74 96 Q58 96 54 112 Q50 130 30 132 L10 138 L14 156 L44 152 Q68 146 76 124 M16 137 L20 154',
      role: 'accent',
    },
    {
      d: 'M10 138 Q0 138 2 146 Q2 156 14 156 M4 146 H12 M16 158 L10 178 M60 146 L64 178 M36 156 L38 178',
    },
    { d: 'M72 28 L66 38 M98 112 L104 120 M132 130 L136 150', role: 'soft' },
    shadow(78, 190, 62),
  ],
  // The Keeper in flight, arms wide, with the Quaffle stopped in one hand, in
  // tint: chapter 65. His looks are ours.
  'ryan': [
    {
      d: 'M62 62 Q56 40 70 36 Q86 28 96 42 Q100 52 96 62 L88 52 L74 54 L68 50 Z M62 62 L66 78 L76 86 L86 84 L94 76 L96 62 M80 62 L78 72 L83 73',
    },
    {
      d: 'M72 84 L70 92 L44 82 L22 52 L34 44 L54 66 L70 74 M90 80 L94 90 L112 78 L124 54 L136 60 L126 88 L104 110',
    },
    {
      d: 'M22 52 L14 42 Q4 38 6 32 Q10 28 16 34 L12 20 Q14 14 19 18 L22 28 L23 14 Q28 10 30 16 L31 28 L36 18 Q42 18 41 24 L36 36 L34 44 M124 54 L116 42 M136 60 L148 48',
    },
    {
      d: `${circle(132, 30, 19)} M115 22 Q132 32 149 22 M115 38 Q132 28 149 38`,
      role: 'accent',
    },
    {
      d: 'M60 90 L64 112 L44 150 M104 110 L100 118 L118 150 M70 92 L82 106 L94 90 M44 150 H118',
    },
    {
      d: 'M30 148 Q16 140 0 140 L8 147 L-2 150 L8 155 L-2 160 L8 163 L0 169 Q18 168 30 161 Z M25 146 V163 M30 150 H152 V159 H30 M54 159 L50 174 L62 180 H74 L70 172 L66 159 M98 159 L102 174 L96 182 H112 L114 172 L112 159',
    },
    {
      d: 'M82 106 L82 148 M70 118 L60 146 M94 118 L104 146 M40 62 L48 56 M10 152 H22 M10 158 H21',
      role: 'soft',
    },
    shadow(80, 192, 50),
  ],
  // The Chaser with the Quidditch World Cup, in tint, over his head at the end
  // of the final: chapter 65. His looks and the shape of the Cup are ours.
  'troy': [
    {
      d: 'M54 8 H106 Q106 40 88 48 L88 56 L98 62 H62 L72 56 L72 48 Q54 40 54 8 Z M54 14 Q36 12 40 26 Q44 36 58 34 M106 14 Q124 12 120 26 Q116 36 102 34',
      role: 'accent',
    },
    {
      d: 'M60 92 Q58 76 74 74 Q82 68 92 76 Q102 78 100 92 L94 86 L84 88 L78 82 L66 90 Z',
    },
    {
      d: 'M60 92 L64 110 L74 122 H86 L96 110 L100 92 M80 95 L77 106 L83 107 M66 96 L74 93 M86 93 L94 96',
    },
    {
      d: 'M74 122 L72 130 L50 136 L20 112 L30 66 L46 42 M86 122 L88 130 L110 136 L140 112 L130 66 L114 42',
    },
    {
      d: 'M54 50 L44 72 L40 104 L56 118 M106 50 L116 72 L120 104 L104 118 M46 42 Q44 34 50 36 L58 42 Q60 48 54 50 M114 42 Q116 34 110 36 L102 42 Q100 48 106 50',
    },
    {
      d: 'M34 124 L36 178 M126 124 L124 178 M72 130 L80 144 L88 130 M80 144 V178',
    },
    {
      d: 'M64 16 Q64 30 72 38 M30 72 L42 76 M130 72 L118 76 M52 146 L54 176 M108 146 L106 176',
      role: 'soft',
    },
    shadow(80, 190, 50),
  ],
  // The Chaser in profile with her Firebolt upright beside her, its twigs in
  // tint: chapter 65. Her high ponytail is ours.
  'mullet': [
    {
      d: 'M44 62 L34 84 L42 87 L42 96 L47 100 L44 106 L50 118 L66 118 L78 106',
    },
    {
      d: 'M44 62 Q46 36 72 36 Q96 38 94 66 Q92 84 80 92 L76 80 Q66 66 44 62 Z',
    },
    {
      d: 'M88 44 Q92 20 112 24 Q126 30 120 54 Q114 76 122 96 Q104 92 102 70 Q102 54 94 54 M84 40 L96 52',
    },
    { d: 'M48 74 L58 72 M62 84 Q70 78 70 90 Q68 98 62 94' },
    {
      d: 'M62 118 L60 130 L28 140 L16 178 M80 92 L84 126 L112 138 M60 130 L74 146 L84 126 M74 146 V178',
    },
    {
      d: 'M135 78 Q122 58 125 20 L130 25 L133 16 L137 23 L141 14 L145 22 L149 15 L152 24 L157 19 Q160 56 145 78 Z M130 62 H150 M131 69 H149',
      role: 'accent',
    },
    {
      d: 'M136 76 V134 M144 76 V134 M136 154 V182 H144 V154 M112 138 L130 136 Q148 130 150 140 Q152 152 142 154 L128 154 L106 164 M132 143 H148 M106 156 V178',
    },
    {
      d: 'M110 34 Q114 54 110 74 M56 50 Q72 46 82 58 M131 34 L134 62 M137 32 L138 62 M144 32 L142 62 M151 34 L146 62 M36 150 L32 174',
      role: 'soft',
    },
    shadow(82, 190, 58),
  ],
  // The Chaser from behind, as the crowd sees her go past: her curls and the
  // stitched band on her robes, in tint, where the name is. Chapter 65. The
  // curls are ours.
  'moran': [
    {
      d: 'M52 98 Q36 100 36 86 Q24 78 32 66 Q24 52 38 46 Q38 30 54 32 Q62 18 78 24 Q92 14 102 28 Q118 26 120 42 Q134 48 128 62 Q138 74 126 84 Q126 98 110 98 Q104 108 94 102 Q82 112 72 102 Q60 108 52 98 Z',
    },
    {
      d: 'M52 50 Q60 42 66 52 Q66 62 56 62 M84 38 Q94 36 96 46 Q92 56 84 50 M106 58 Q116 58 114 70 Q106 76 102 68 M70 72 Q80 68 84 78 Q80 88 72 84 M46 78 Q54 74 58 84 M94 86 Q102 82 106 90',
      role: 'soft',
    },
    {
      d: 'M70 106 L68 116 L34 124 L16 150 L8 178 M94 106 L96 116 L128 124 L146 150 L152 178 M68 116 Q82 124 96 116',
    },
    {
      d: 'M42 134 H120 V152 H42 Z M50 143 L55 139 L60 147 L65 139 L70 147 L75 139 L80 147 L85 139 L90 147 L95 139 L100 147 L105 139 L112 143',
      role: 'accent',
    },
    { d: 'M34 150 L36 178 M128 150 L126 178' },
    { d: 'M60 160 L58 178 M81 160 V178 M102 160 L104 178', role: 'soft' },
    { d: 'M4 96 H22 M2 110 H26 M140 96 H156 M138 110 H158', role: 'ambient' },
    shadow(80, 190, 56),
  ],
  // The Beater at the end of his swing, and the Bludger, in tint, on its way to
  // Krum: chapter 65. His looks are ours.
  'quigley': [
    {
      d: 'M34 62 Q24 36 46 30 L48 20 L60 28 Q82 26 86 46 L88 58 L74 50 L66 56 L60 48 L48 60 L46 70 Z',
    },
    {
      d: 'M88 58 L96 76 L88 79 L88 88 L84 91 L86 100 L74 108 L54 104 L42 88 M46 70 Q34 66 36 80 Q40 88 48 84 M74 64 L87 66',
    },
    {
      d: 'M44 94 L42 112 L16 122 L6 178 M66 107 L68 116 L92 118 L116 100 M42 112 L56 130 L68 116 M56 130 V178',
    },
    {
      d: 'M90 178 L88 146 Q114 140 128 114 M36 140 L60 146 L92 134 L112 118 M116 100 L112 90 Q116 84 122 90 L128 98 Q134 106 128 114 L116 122 Q108 122 112 110',
    },
    {
      d: 'M120 88 L112 52 Q104 30 116 24 Q130 22 134 46 L130 90 M118 116 L120 130 H128 L127 114',
    },
    {
      d: `${circle(142, 20, 13)} M134 14 Q138 9 144 11 M124 8 L112 2 M122 18 L100 12`,
      role: 'accent',
    },
    {
      d: 'M118 44 Q116 34 120 32 M26 134 L22 174 M70 150 L72 176',
      role: 'soft',
    },
    { d: 'M96 30 Q82 14 62 12 M98 44 Q96 38 92 34', role: 'ambient' },
    shadow(74, 190, 54),
  ],
  // The Seeker in his dive after Krum, straight at the ground, his robes in
  // tint: chapter 65. His looks are ours.
  'aidan-lynch': [
    {
      d: 'M102 88 Q98 68 114 66 Q130 66 132 80 L140 90 L133 92 L132 100 L120 104 Q106 102 102 88 Z',
      transform: DIVE,
    },
    {
      d: 'M102 88 Q90 84 90 73 Q97 76 101 74 Q97 64 105 59 Q109 66 115 66 M102 88 Q112 84 116 74 Q124 72 131 77 M122 88 L131 86',
      transform: DIVE,
    },
    {
      d: 'M102 84 Q84 78 66 86 Q36 78 6 56 L12 72 L-2 76 L14 88 L4 96 Q34 106 60 108 L92 110',
      role: 'accent',
      transform: DIVE,
    },
    {
      d: 'M98 101 L114 112 L136 107 Q146 107 146 114 Q144 121 136 120 L110 123 L90 110',
      transform: DIVE,
    },
    {
      d: 'M38 117 L90 115 M146 112 L154 111 V117 L142 118 M38 123 L106 120',
      transform: DIVE,
    },
    {
      d: 'M38 113 L2 102 L9 112 L-4 118 L9 124 L0 134 L38 127 Z M32 111 V128',
      transform: DIVE,
    },
    {
      d: 'M26 78 Q46 92 66 94 M22 92 Q44 102 62 101 M8 113 L28 116 M8 123 L28 121',
      role: 'soft',
      transform: DIVE,
    },
    {
      d: 'M14 178 H150 M92 174 L84 168 M110 173 V166 M124 174 L132 168 M30 108 L48 134 M26 66 L32 76 M98 22 L112 42 M116 40 L132 64',
      role: 'ambient',
    },
  ],
  // The small, bald referee from Egypt with his large moustache, in tint, and
  // the whistle under it: chapter 65.
  'hassan-mostafa': [
    {
      d: 'M50 74 Q44 28 80 24 Q116 28 110 74 M50 62 Q36 56 38 74 Q42 88 52 84 M110 62 Q124 56 122 74 Q118 88 108 84',
    },
    {
      d: 'M52 84 L54 92 M108 84 L106 92 M58 116 L67 128 L76 132 M92 131 L84 133 M80 60 Q68 78 76 82 L84 82 Q90 78 84 70 M58 62 Q66 54 74 60 M86 60 Q94 54 102 62',
    },
    {
      d: 'M80 88 Q62 80 46 96 Q34 106 22 96 Q24 118 46 116 Q68 114 80 98 Q92 114 114 116 Q136 118 138 96 Q126 106 114 96 Q98 80 80 88 Z',
      role: 'accent',
    },
    { d: 'M78 104 L84 101 L99 111 A11 11 0 1 1 90 122 L75 110 Z' },
    {
      d: 'M68 130 V142 L44 150 L32 178 M93 130 V142 L116 150 L128 178 M68 142 L62 138 L56 148 L80 168 L104 148 L99 138 L93 142 M80 168 V178',
    },
    {
      d: 'M62 38 Q68 32 76 32 M42 68 L46 76 M118 68 L114 76 M40 102 Q56 102 70 94 M120 102 Q104 102 90 94',
      role: 'soft',
    },
    { d: circle(101, 122, 3.5), role: 'soft' },
    shadow(80, 190, 46),
  ],
  // The Muggle woman in her nightdress, its ribbon in tint: chapter 66. Her
  // hair in rollers and the frills are ours.
  'mrs-roberts': [
    {
      d: 'M44 70 Q34 62 42 54 Q34 42 48 38 Q50 24 64 28 Q80 16 96 28 Q110 24 112 38 Q126 42 118 54 Q126 62 116 70',
    },
    {
      d: 'M60 30 Q54 42 64 48 Q76 44 72 26 M88 26 Q84 44 96 48 Q106 42 100 30 M44 54 Q56 48 62 58 Q58 68 46 70 M116 54 Q104 48 98 58 Q102 68 114 70 M64 48 Q80 54 96 48',
    },
    {
      d: 'M48 70 Q44 96 60 108 Q80 120 100 108 Q116 96 112 70 M80 66 Q74 82 80 84 L86 82 M58 74 Q64 69 71 73 M89 73 Q96 69 102 74',
    },
    {
      d: 'M66 112 L64 122 M94 112 L96 122 M64 122 Q56 118 52 126 Q44 126 46 134 Q54 142 62 136 Q70 144 80 138 Q90 144 98 136 Q106 142 114 134 Q116 126 108 126 Q104 118 96 122 Q80 132 64 122',
    },
    {
      d: 'M80 144 Q64 134 60 146 Q62 156 80 146 Q98 156 100 146 Q96 134 80 144 Z M78 147 L68 170 L76 168 M82 147 L92 170 L84 168',
      role: 'accent',
    },
    {
      d: 'M46 134 Q18 138 10 178 M114 134 Q142 138 150 178 M36 156 L40 178 M124 156 L120 178',
    },
    {
      d: 'M56 128 L60 134 M70 130 L70 138 M90 130 V138 M104 128 L100 134 M52 156 L54 176 M108 156 L106 176',
      role: 'soft',
    },
    shadow(80, 190, 58),
  ],
  // The Beater in the moving picture of Harry's book, with the cannonball of
  // the Chudley Cannons on his chest, in tint: chapter 79. His looks are ours.
  'joey-jenkins': [
    { d: 'M34 30 H126 V150 M34 30 V150' },
    {
      d: 'M80 166 Q50 144 6 154 V178 Q50 168 80 186 Q110 168 154 178 V154 Q110 144 80 166 Z M80 166 V186',
    },
    {
      d: 'M60 72 Q52 50 68 46 L66 38 L78 44 Q98 40 98 60 L96 72 L88 60 L72 62 Z M60 72 L64 88 L74 98 H84 L94 88 L96 72 M80 72 L77 83 L83 84',
    },
    {
      d: 'M74 98 L72 106 L50 112 L42 152 M84 98 L87 106 L108 104 L122 82 M110 150 L108 126 L134 96',
    },
    {
      d: 'M122 82 L118 74 Q122 68 130 74 L140 84 Q142 94 134 96 M124 72 L128 40 Q130 14 142 14 Q154 18 148 42 L136 78',
    },
    {
      d: `${circle(86, 128, 9)} M74 122 H58 M73 129 H52 M74 136 H60`,
      role: 'accent',
    },
    {
      d: 'M136 36 Q138 24 142 22 M68 78 L74 76 M85 76 L91 78 M20 162 Q44 158 66 168 M140 162 Q116 158 94 168',
      role: 'soft',
    },
    { d: `${circle(50, 50, 7)} M40 60 L36 64`, role: 'ambient' },
    shadow(80, 193, 66),
  ],
} satisfies Record<string, Stroke[]>

/** A stage told in chapters alone: the film tells it with the record. */
const BOOK_ONLY = { episode: 8, source: 'chapter' } as const

/** Their later stages. */
export const GOBLET_WORLD_CUP_STAGES: Redrawings = {
  // He comes to Hogwarts with his school, in a cloak of matted fur.
  'viktor-krum': [
    {
      ...BOOK_ONLY,
      chapter: 72,
      value: [...KRUM_HEAD, ...KRUM_FUR, shadow(76, 188, 56)],
    },
  ],
  // The night after the final, tents fall and burn, the flames in tint.
  'world-cup-campsite': [
    {
      ...BOOK_ONLY,
      chapter: 66,
      value: [
        ...FAR_TENTS,
        {
          d: 'M4 168 L14 142 L30 148 L40 128 L50 150 L66 146 L78 168 Z M40 128 L36 168 M14 142 L20 168 M66 146 L58 168',
        },
        {
          d: 'M84 166 L90 130 M150 130 L156 166 H84 M90 130 L102 122 M150 130 L142 124',
        },
        {
          d: 'M96 166 Q84 140 100 124 Q102 134 108 136 Q102 110 124 92 Q122 112 134 120 Q138 114 136 106 Q154 126 144 146 Q142 160 138 166 M112 166 Q106 150 122 138 Q122 148 130 152 Q132 160 128 166',
          role: 'accent',
        },
        { d: 'M26 156 L30 166 M48 156 L46 166 M90 142 L92 158', role: 'soft' },
        {
          d: 'M124 80 Q112 70 122 60 M138 92 Q148 82 142 70 M4 168 L0 174 M78 168 L82 174 M52 120 L62 106',
          role: 'ambient',
        },
        shadow(80, 182, 70),
      ],
    },
  ],
}
