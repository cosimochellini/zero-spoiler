import { circle, dots, ellipse, shadow, star } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The students the second story files (#2685), from the books' descriptions
 * as the Harry Potter Wiki gives them. Many are only named, and those show
 * what they do there. No frame of a film or of the show was viewed. A chapter
 * is the site's: book 2 starts at 18.
 */
export const STUDENT_DRAWINGS = {
  // Long locks and the Quidditch megaphone (chapters 6 and 11).
  'lee-jordan': [
    {
      d: 'M40 115C18 142 9 116 25 88C3 105 13 73 21 51Q23 20 52 24Q61 9 84 19Q112 9 119 31Q147 31 144 87Q146 111 130 96L127 77Q128 103 116 105M39 86Q35 62 49 49L45 77Q53 88 59 59L68 38L65 67Q76 76 81 52L86 35L93 63Q101 81 105 63L102 40L116 76L115 91M39 86L45 108Q66 140 95 124M59 122L54 140L21 151L12 173M54 140L80 164L104 144',
    },
    {
      d: 'M48 86Q58 76 69 84M89 83Q99 75 110 82M58 83V88M99 81V86M74 89L71 98L82 100M61 106Q76 115 95 104L94 116Q74 130 61 106Z',
    },
    {
      d: 'M93 104L106 101L132 78Q151 96 151 133L111 119L96 118ZM106 101L111 119M132 78Q126 114 151 133M115 121L119 146L130 144L126 125',
      role: 'accent',
    },
    {
      d: 'M35 46L25 79M119 49L130 67M34 91L28 114M44 145L56 170M110 155L103 172',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // Sandy hair at the feast (chapter 7) and the Charms feather (chapter 10).
  'seamus-finnigan': [
    {
      d: 'M34 77L20 50L37 53L27 29L55 36L59 16L74 28L104 12L99 31L134 26L122 49L139 52L124 78L105 55L108 68L81 49L84 65L56 52L53 68L43 64L44 92Q46 121 79 133Q118 121 118 92L119 72M43 81Q24 70 36 99L46 102M119 82Q137 71 125 99L116 102M57 123L47 142L69 158L80 143L56 130M104 123L113 142L91 158L80 143L105 130M113 142L142 153L148 173',
    },
    {
      d: 'M51 82Q60 74 70 81M92 80Q102 72 112 78M61 81V86M103 80V85M77 91L73 97L81 99M63 108Q85 115 102 101Q86 129 63 108Z',
    },
    {
      d: 'M17 172Q23 145 39 118M23 157C9 157 6 143 14 129L21 135L18 121Q28 111 42 110L40 133L31 137L38 141Q36 153 23 157Z',
      role: 'accent',
    },
    {
      d: 'M51 93L54 94M60 96H62M102 93H104M110 90H112M43 161L60 172M122 146L113 168',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // Applause at the feast (chapter 7). The curls are ours.
  'lavender-brown': [
    {
      d: 'M40 109Q10 111 27 89Q7 74 28 54Q19 27 50 31C54 7 82 22 86 23Q112 11 119 39Q147 39 134 68Q151 88 129 99Q137 121 112 117M40 95Q37 66 66 60L85 43Q97 66 117 67L118 94Q115 119 79 131Q54 123 46 107M100 121L104 140L134 153L145 174M59 128L57 141L79 160L104 140',
    },
    {
      d: 'M51 83Q60 72 69 83M91 83Q101 72 109 83M54 80L49 76M106 80L111 76M80 88L77 94L82 95M62 102Q79 110 98 102Q81 126 62 102Z',
    },
    {
      d: 'M18 161Q10 149 13 130L18 112Q23 106 25 117L24 135L32 106Q37 101 38 109L34 137L43 117Q49 111 49 121L44 141L51 132Q58 129 55 138L38 165ZM15 160L41 165L38 175L12 170Z',
      role: 'accent',
    },
    {
      d: 'M42 48Q28 65 44 66M68 33Q55 27 53 42M107 48Q123 48 120 58M97 147L113 166',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The blonde pigtails, in tint, of the first student under the hat:
  // chapter 7.
  'hannah-abbott': [
    { d: 'M50 78 Q46 30 80 26 Q114 30 110 78' },
    { d: 'M80 26 V46 Q62 50 54 70 M80 46 Q98 50 106 70' },
    { d: 'M52 72 Q50 104 66 118 Q80 128 94 118 Q110 104 108 72' },
    {
      d: 'M50 66 Q34 62 28 78 Q20 98 30 116 Q28 130 20 138 Q40 138 42 120 Q50 100 46 82 M110 66 Q126 62 132 78 Q140 98 130 116 Q132 130 140 138 Q120 138 118 120 Q110 100 114 82',
      role: 'accent',
    },
    { d: 'M44 70 L52 82 M116 70 L108 82' },
    { d: 'M81 74 L76 92 Q81 97 86 93' },
    { d: 'M70 120 V136 M90 120 V136' },
    { d: 'M70 134 Q38 140 28 190 M90 134 Q122 140 132 190' },
    { d: 'M70 134 L80 154 L90 134 M80 154 V190' },
    { d: 'M34 84 Q30 98 36 112 M126 84 Q130 98 124 112', role: 'soft' },
    { d: 'M60 38 l8 -5 M44 180 l8 -14 M110 170 l7 12', role: 'ambient' },
  ],
  // A plate and a goblet, in tint, at the Hufflepuff table, where she goes to
  // sit beside Hannah: chapter 7.
  'susan-bones': [
    { d: 'M6 140 H154 V152 H6 Z' },
    { d: 'M18 152 V186 M142 152 V186' },
    { d: 'M20 132 Q20 140 30 140 M92 132 Q92 140 82 140' },
    { d: ellipse(56, 130, 38, 9) },
    { d: ellipse(56, 129, 24, 5), role: 'soft' },
    {
      d: 'M104 62 H142 Q144 92 128 100 V126 Q142 128 142 138 H104 Q104 128 118 126 V100 Q102 92 104 62 Z M104 72 H142',
      role: 'accent',
    },
    { d: 'M118 108 H128 M118 114 H128' },
    {
      d: 'M22 118 L16 74 M12 56 V72 Q12 78 17 78 Q22 78 21 72 L20 56 M16 56 V70',
    },
    { d: 'M30 60 Q46 52 62 60 M26 46 Q46 36 66 46', role: 'soft' },
    { d: 'M112 90 l6 -12 M40 150 l8 -6 M110 150 l8 -6', role: 'ambient' },
    { d: 'M30 166 H130', role: 'soft' },
    shadow(80, 192, 60),
  ],
  // A curly-haired boy with the earmuffs of a Herbology lesson, in tint:
  // chapter 23.
  'justin-finch-fletchley': [
    {
      d: 'M50 64 Q38 60 44 48 Q38 36 52 32 Q56 18 70 24 Q82 14 92 24 Q108 20 110 34 Q122 38 116 50 Q122 62 110 66',
    },
    {
      d: 'M54 66 Q52 54 62 56 Q66 46 74 54 Q82 44 88 54 Q98 46 100 56 Q108 56 106 66',
    },
    { d: 'M60 38 q6 -6 10 2 M80 34 q6 -6 10 2 M98 42 q6 -4 8 4', role: 'soft' },
    { d: 'M54 66 Q52 102 66 116 Q80 126 94 116 Q108 102 106 66' },
    {
      d: 'M38 62 Q36 8 80 8 Q124 8 122 62 M44 62 Q28 62 28 80 Q28 98 44 98 Q52 96 52 80 Q52 64 44 62 Z M116 62 Q132 62 132 80 Q132 98 116 98 Q108 96 108 80 Q108 64 116 62 Z',
      role: 'accent',
    },
    { d: 'M81 72 L76 90 Q81 95 86 91' },
    { d: 'M70 118 V134 M90 118 V134' },
    { d: 'M70 132 Q38 138 28 190 M90 132 Q122 138 132 190' },
    { d: 'M70 132 Q66 158 72 190 M90 132 Q94 158 88 190' },
    { d: 'M62 136 Q52 154 60 172 M98 136 Q108 154 100 172', role: 'soft' },
    { d: 'M36 88 l5 -12 M118 88 l5 -12 M44 178 l8 -14', role: 'ambient' },
  ],
  // A handshake over the table: the Ravenclaws get up to greet him, chapter
  // 7. The cuff in tint is ours.
  'terry-boot': [
    {
      d: 'M44 74 L72 70 Q84 68 94 76 L122 98 Q128 106 120 112 Q114 114 108 108 L92 96',
    },
    {
      d: 'M108 108 Q114 118 106 122 Q100 124 94 118 L84 108 M94 118 Q98 128 90 130 Q84 130 78 124 L70 114 M78 124 Q78 134 70 132 L48 112',
    },
    {
      d: 'M116 66 L96 64 Q84 64 76 74 L66 86 Q66 96 76 94 Q86 92 92 82 L100 84',
    },
    { d: 'M48 112 L40 112 M122 98 L126 96' },
    { d: 'M18 66 L42 62 L46 118 L22 122 Z', role: 'accent' },
    { d: 'M142 54 L118 58 L122 108 L146 104 Z' },
    { d: 'M18 72 L4 74 M22 116 L8 120 M142 60 L156 58 M146 98 L158 96' },
    {
      d: 'M26 76 L40 74 M28 108 L42 106 M122 68 L138 66 M126 96 L140 94',
      role: 'soft',
    },
    { d: 'M64 46 L60 34 M80 42 V28 M96 46 L100 34' },
    { d: 'M4 150 H156 M4 160 H156' },
    { d: 'M54 92 l6 -10 M102 104 l5 -6', role: 'ambient' },
    shadow(80, 176, 54),
  ],
  // The big girl with the heavy jaw, in tint, whom Hermione is given to duel:
  // chapter 28.
  'millicent-bulstrode': [
    { d: 'M40 86 Q32 34 78 28 Q126 32 120 86' },
    { d: 'M48 80 Q50 58 62 52 Q80 62 98 52 Q110 58 112 80' },
    { d: 'M48 78 L46 96 M112 78 L114 96' },
    {
      d: 'M46 96 L42 112 Q44 130 62 136 H98 Q116 130 118 112 L114 96',
      role: 'accent',
    },
    { d: 'M81 78 Q70 96 76 100 Q84 102 90 98' },
    { d: 'M40 86 L36 104 L44 100 M120 86 L124 104 L116 100' },
    { d: 'M60 137 V144 M100 137 V144' },
    { d: 'M60 142 Q18 144 6 190 M100 142 Q142 144 154 190' },
    { d: 'M60 142 L80 162 L100 142 M80 162 V190' },
    { d: 'M34 168 Q42 176 40 190 M126 168 Q118 176 120 190', role: 'soft' },
    { d: 'M54 44 l8 -6 M22 182 l8 -12 M106 160 l8 10', role: 'ambient' },
  ],
  // The broad-shouldered captain (chapter 9) with the Quaffle (chapter 10).
  'oliver-wood': [
    {
      d: 'M37 76L28 48L37 49L28 28L55 32L58 15L86 29L109 18L108 31L135 30L123 52L130 54L121 78L108 53L88 58L70 48L51 59L45 52Z',
    },
    {
      d: 'M37 76L45 107L63 127L90 132L114 110L122 74M46 66L67 75M109 63L90 74M46 76Q57 94 67 79ZM111 74Q102 91 91 78ZM57 78V83M101 76V81M78 77L73 94L83 96M54 102Q82 115 102 99Q83 124 54 102Z',
    },
    {
      d: 'M58 122L53 138L19 147L8 174M102 121L104 130M53 138L78 158L99 140M42 141L74 174L93 158',
    },
    {
      d: 'M96 148a27 27 0 1 0 54 0a27 27 0 1 0 -54 0M100 135Q123 148 146 135M101 163Q122 149 146 163',
      role: 'accent',
    },
    {
      d: 'M104 134L114 127M30 151L24 171M55 92L64 94M94 94L103 90',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // Long plait and a raised hand during the flying lesson (chapter 9).
  'parvati-patil': [
    {
      d: 'M49 120Q16 100 33 51Q43 15 79 18Q128 17 130 72L120 105L105 122M41 74Q62 67 79 36Q95 66 118 68L115 96Q112 114 81 132L58 117L44 97ZM62 120L60 139L32 149L19 173M98 122L102 139L80 161L60 139M38 104L24 115L37 129L26 143L40 153L30 170L54 166L46 153L56 139L45 128L50 119M37 129L45 128M40 153H46',
    },
    {
      d: 'M50 80L70 82Q59 95 50 80ZM91 82L111 77Q102 94 91 82ZM61 82V86M101 81V85M79 86L75 98L82 99M69 111Q83 106 94 110M94 150L102 159L112 145',
    },
    {
      d: 'M119 152L111 134L108 117Q111 112 115 118L122 129L125 108L126 90Q129 85 132 93L133 112L137 95Q141 91 142 99L141 116L146 105Q151 104 150 113L143 137L140 152ZM115 152H144L147 173H110Z',
      role: 'accent',
    },
    {
      d: 'M49 74L67 71M93 70L108 69M39 54Q61 41 68 29M90 28Q101 44 115 51M32 117L41 123M36 138L47 143',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // A hard-faced girl who mocks Parvati for standing up for Neville: chapter
  // 9. Her short hair and its band, in tint, are ours.
  'pansy-parkinson': [
    { d: 'M50 102 Q36 98 38 66 Q40 24 80 22 Q120 24 122 66 Q124 98 110 102' },
    {
      d: 'M42 52 Q56 32 80 32 Q104 32 118 52 M41 60 Q56 42 80 42 Q104 42 119 60',
      role: 'accent',
    },
    { d: 'M54 70 Q66 66 70 54 Q84 66 106 70' },
    { d: 'M54 70 L56 96 L70 116 L80 120 L90 116 L104 96 L106 70' },
    { d: 'M50 102 Q56 98 56 90 M110 102 Q104 98 104 90' },
    { d: 'M81 74 L78 90 L87 89' },
    { d: 'M62 98 L70 106 M98 98 L90 106', role: 'soft' },
    { d: 'M70 117 V134 M90 117 V134' },
    { d: 'M70 132 L40 142 L26 190 M90 132 L120 142 L134 190' },
    {
      d: 'M70 132 L80 152 L90 132 M80 152 V190 M56 138 L66 158 M104 138 L94 158',
    },
    { d: 'M46 72 Q46 86 50 94 M114 72 Q114 86 110 94', role: 'soft' },
    { d: 'M40 180 l8 -14 M112 168 l7 12', role: 'ambient' },
  ],
  // The tall first-year with his football motif (chapters 9 and 11).
  'dean-thomas': [
    {
      d: 'M42 75C18 59 32 41 39 41Q33 23 51 24Q60 9 76 18Q89 6 101 19Q123 13 123 34Q141 40 119 73L111 54Q97 60 81 51Q65 60 48 53L46 96L57 115L80 128L102 115L114 95L112 58M44 73Q25 64 36 92L46 96M116 74Q135 64 124 93L115 96M58 116L57 142L36 151L22 173M101 117L102 142L112 147M58 141L80 165L102 141',
    },
    {
      d: 'M52 69Q61 65 71 70M89 70Q100 65 109 69M55 76L69 77M92 77L106 76M63 77V82M98 77V82M79 83L73 94Q80 99 87 94M65 103Q84 115 98 102M77 113H85',
    },
    {
      d: 'M106 150a22 22 0 1 0 44 0a22 22 0 1 0 -44 0M128 140L138 148L134 159H122L118 148ZM128 140V129M138 148L149 144M134 159L140 168M122 159L116 168M118 148L107 144',
      role: 'accent',
    },
    {
      d: 'M46 39Q45 30 55 31M69 34Q74 24 83 30M94 41Q103 33 111 40M52 147L65 170',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The Quaffle, in tint, through the hoop: she scores in Harry's first
  // match, chapter 11.
  'angelina-johnson': [
    { d: circle(92, 62, 46) },
    { d: circle(92, 62, 39) },
    { d: 'M86 108 V186 M98 108 V186' },
    {
      d: `${circle(78, 70, 22)} M58 62 Q78 76 98 62 M60 82 Q78 68 96 82`,
      role: 'accent',
    },
    { d: 'M52 90 L18 120 M62 100 L36 126 M46 78 L10 100' },
    { d: 'M72 186 H112' },
    { d: 'M86 128 H98 M86 150 H98 M86 170 H98', role: 'soft' },
    { d: 'M20 40 Q26 30 36 36 Q44 28 50 38', role: 'soft' },
    { d: 'M116 36 l6 9 M122 84 l5 -9 M84 58 l6 -6', role: 'ambient' },
    shadow(92, 194, 30),
  ],
  // Two hands about the Quaffle, in tint: a good find of Wood's, who moves up
  // from the reserves, chapter 11.
  'alicia-spinnet': [
    {
      d: `${circle(80, 78, 38)} M46 62 Q80 88 114 62 M48 98 Q80 70 112 98`,
      role: 'accent',
    },
    {
      d: 'M30 128 Q20 104 30 82 Q34 68 42 70 Q48 74 44 86 L40 100 M44 86 Q52 76 60 80 Q64 86 58 92 L50 102 M58 92 Q66 90 70 96 Q70 102 64 106 L54 112 M64 106 Q72 108 72 114 Q66 124 54 130',
    },
    {
      d: 'M130 128 Q140 104 130 82 Q126 68 118 70 Q112 74 116 86 L120 100 M116 86 Q108 76 100 80 Q96 86 102 92 L110 102 M102 92 Q94 90 90 96 Q90 102 96 106 L106 112 M96 106 Q88 108 88 114 Q94 124 106 130',
    },
    {
      d: 'M26 128 L58 132 L54 152 L20 146 Z M134 128 L102 132 L106 152 L140 146 Z',
    },
    {
      d: 'M22 146 L14 182 M52 152 L46 186 M138 146 L146 182 M108 152 L114 186',
    },
    { d: 'M34 152 L28 182 M126 152 L132 182', role: 'soft' },
    { d: 'M80 30 V16 M54 36 L46 24 M106 36 L114 24' },
    { d: 'M68 58 l8 -8 M74 66 l10 -10', role: 'ambient' },
    shadow(80, 194, 44),
  ],
  // A Chaser from behind, robes flying and the Quaffle, in tint, under one
  // arm: chapter 11.
  'katie-bell': [
    { d: 'M62 48 Q62 28 80 28 Q98 28 98 48 Q98 64 80 66 Q62 64 62 48' },
    { d: 'M74 62 Q70 82 78 92 Q88 84 86 64' },
    { d: 'M64 66 Q40 74 38 104 L52 112 M96 66 Q118 72 124 92' },
    {
      d: 'M52 84 Q42 126 22 150 Q44 156 56 146 Q66 158 80 148 Q94 158 104 146 Q118 156 138 148 Q120 124 110 88',
    },
    { d: 'M124 92 Q130 108 112 116' },
    {
      d: `${circle(112, 98, 17)} M97 92 Q112 102 127 92 M99 108 Q112 96 125 108`,
      role: 'accent',
    },
    { d: 'M80 148 V166 M76 150 V166 M84 150 V166' },
    { d: 'M66 190 L74 166 H86 L94 190 M74 190 L78 170 M86 190 L82 170' },
    { d: 'M66 96 Q62 122 50 140 M92 96 Q94 122 102 140', role: 'soft' },
    { d: 'M20 60 H40 M10 78 H30 M128 40 H148 M134 58 H152' },
    { d: 'M70 42 l6 -6 M74 124 l6 -12', role: 'ambient' },
  ],
  // A big boy who looks to Harry as if there were a troll in the family:
  // chapter 11. The thick neck, the hair and the collar, in tint, are ours.
  'marcus-flint': [
    {
      d: 'M48 66 L44 44 L56 48 L58 30 L70 40 L80 24 L90 40 L104 30 L106 48 L116 46 L112 66',
    },
    { d: 'M48 62 Q62 54 80 60 Q98 54 112 62' },
    { d: 'M48 62 L46 94 Q48 116 64 124 H96 Q112 116 114 94 L112 62' },
    {
      d: 'M46 74 Q36 70 34 82 Q36 94 46 94 M114 74 Q124 70 126 82 Q124 94 114 94',
    },
    { d: 'M78 68 Q66 92 74 96 Q84 100 92 94' },
    { d: 'M50 110 L44 142 M110 110 L116 142' },
    { d: 'M44 136 Q14 142 4 190 M116 136 Q146 142 156 190' },
    {
      d: 'M44 136 L80 168 L116 136 L120 150 L80 184 L40 150 Z',
      role: 'accent',
    },
    { d: 'M56 104 L62 114 M104 104 L98 114', role: 'soft' },
    { d: 'M22 182 l8 -14 M130 166 l8 12 M58 104 l5 -8', role: 'ambient' },
  ],
  // A broom at full speed after the Quaffle, in tint: he makes for the goal
  // and a Bludger stops him, chapter 11.
  'adrian-pucey': [
    { d: 'M52 118 L134 70 M56 124 L138 76 Q142 70 134 70' },
    {
      d: 'M52 118 Q34 116 8 138 Q12 146 8 152 Q16 154 16 162 Q26 160 30 166 Q48 150 56 124 Z',
    },
    { d: 'M58 114 L64 120 M50 116 L58 126' },
    { d: 'M14 142 L46 124 M14 152 L50 128 M24 160 L52 132', role: 'soft' },
    {
      d: `${circle(122, 40, 20)} M104 33 Q122 46 140 33 M106 52 Q122 38 138 52`,
      role: 'accent',
    },
    { d: 'M96 30 H72 M94 42 H62 M98 54 H78' },
    { d: 'M44 92 H18 M62 80 H36 M70 140 H44 M104 120 H78' },
    { d: 'M86 102 l10 -6 M108 88 l10 -6', role: 'soft' },
    { d: 'M114 36 l6 -7 M28 146 l8 -6', role: 'ambient' },
    shadow(80, 180, 50),
  ],
  // The Keeper of the other side, his arms spread before the three hoops, his
  // gloves in tint: chapter 11. The gloves are ours.
  'bletchley': [
    { d: `${circle(26, 44, 18)} ${circle(80, 28, 20)} ${circle(134, 44, 18)}` },
    { d: 'M26 62 V86 M80 48 V58 M134 62 V86 M26 108 V178 M134 108 V178' },
    { d: 'M64 80 Q62 58 80 58 Q98 58 96 80 Q94 96 80 98 Q66 96 64 80' },
    { d: 'M70 96 L68 104 L36 92 M90 96 L92 104 L124 92' },
    { d: 'M34 104 L60 120 L50 168 Q80 180 110 168 L100 120 L126 104' },
    {
      d: 'M36 90 L30 106 L16 108 Q6 106 10 98 L4 92 Q4 84 12 86 L16 82 Q24 80 26 86 Z M124 90 L130 106 L144 108 Q154 106 150 98 L156 92 Q156 84 148 86 L144 82 Q136 80 134 86 Z',
      role: 'accent',
    },
    { d: 'M68 104 L80 120 L92 104 M80 120 V172' },
    { d: 'M66 128 L62 168 M94 128 L98 168', role: 'soft' },
    { d: 'M14 178 H38 M122 178 H146' },
    {
      d: 'M14 40 l6 -8 M70 24 l6 -8 M122 40 l6 -8 M72 76 l5 -8',
      role: 'ambient',
    },
    shadow(80, 190, 60),
  ],
  // The small photographer with his camera (chapters 23 and 24).
  'colin-creevey': [
    {
      d: 'M39 86Q15 35 65 26L56 15L88 24L110 14L108 29Q139 36 122 85L112 65L98 72L101 53L81 69L83 54L52 76L53 64ZM40 85Q25 77 30 95L41 103Q47 125 80 130Q114 125 119 101Q139 83 122 85M40 85L41 103M122 85L119 101M50 119L35 140L12 152L9 172M110 119L125 140L148 152L151 172',
    },
    {
      d: 'M49 91a9 10 0 1 0 18 0a9 10 0 1 0 -18 0M93 91a9 10 0 1 0 18 0a9 10 0 1 0 -18 0M59 89V94M101 89V94M64 108Q80 113 96 108Q80 129 64 108Z',
    },
    {
      d: 'M44 141H63L68 133H91L96 141H116V174H44ZM66 157a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M73 157a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M100 147H110V153H100Z',
      role: 'accent',
    },
    {
      d: 'M47 44L64 35M96 37L111 43M25 157L43 164M135 157L118 164M119 132L134 119M129 139L145 137',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // A stout boy with fair hair, in tint, over the library table where he
  // warns his friends: chapter 28.
  'ernie-macmillan': [
    {
      d: 'M46 62 Q42 30 76 24 Q96 20 108 32 Q120 42 114 62 Q106 48 92 46 Q72 52 60 44 Q50 50 46 62 Z',
      role: 'accent',
    },
    { d: 'M46 62 Q38 98 58 112 Q80 124 102 112 Q122 98 114 62' },
    {
      d: 'M46 70 Q36 68 37 80 Q40 90 46 88 M114 70 Q124 68 123 80 Q120 90 114 88',
    },
    { d: 'M81 66 L75 84 Q81 90 88 85' },
    { d: 'M60 114 Q78 124 100 114', role: 'soft' },
    { d: 'M62 118 Q28 120 16 152 M98 118 Q132 120 144 152' },
    { d: 'M62 118 L80 140 L98 118 M80 140 V152' },
    { d: 'M6 152 H154 V164 H6 Z M18 164 V190 M142 164 V190' },
    {
      d: 'M34 152 Q32 136 54 138 Q72 140 80 150 Q88 140 106 138 Q128 136 126 152',
    },
    { d: 'M44 146 Q58 142 70 148 M90 148 Q102 142 116 146', role: 'soft' },
    { d: 'M64 36 l8 -5 M30 162 l8 -6 M112 162 l8 -6', role: 'ambient' },
    shadow(80, 194, 52),
  ],
  // Two wands crossed and the sparks between them, in tint, at the Duelling
  // Club: chapter 28.
  'miss-fawcett': [
    { d: 'M20 166 L98 62 L103 66 L30 173 Z' },
    { d: 'M140 166 L62 62 L57 66 L130 173 Z' },
    {
      d: 'M34 148 L43 155 M40 140 L49 147 M126 148 L117 155 M120 140 L111 147',
    },
    { d: star(80, 32, 19, 8), role: 'accent' },
    {
      d: 'M52 30 H38 M108 30 H122 M58 12 L48 4 M102 12 L112 4 M54 48 L42 54 M106 48 L118 54',
    },
    {
      d: dots([
        [30, 20],
        [130, 20],
        [26, 44],
        [134, 44],
        [80, 4],
        [66, 58],
        [94, 58],
      ]),
    },
    { d: 'M52 128 L72 102 M108 128 L88 102', role: 'soft' },
    { d: 'M14 172 L26 182 M146 172 L134 182' },
    { d: 'M30 166 l6 -8 M124 158 l6 8', role: 'ambient' },
    shadow(80, 190, 60),
  ],
  // A pair of glasses, in tint, and a laugh behind a hand: she teased Myrtle
  // about hers, chapter 33. The hand is ours.
  'olive-hornby': [
    {
      d: `${circle(50, 44, 22)} ${circle(110, 44, 22)} ${circle(50, 44, 17)} ${circle(110, 44, 17)} M72 40 Q80 34 88 40 M28 40 L14 30 M132 40 L146 30`,
      role: 'accent',
    },
    { d: 'M40 50 l10 -14 M100 50 l10 -14', role: 'ambient' },
    { d: 'M54 92 Q52 84 60 82 L104 84 Q112 86 110 93 Q108 98 102 97 L76 96' },
    {
      d: 'M102 97 Q116 98 115 106 Q113 112 106 111 L78 110 M106 111 Q117 113 115 121 Q112 126 106 125 L80 124 M106 125 Q113 128 110 134 Q106 139 98 138 L78 137',
    },
    { d: 'M54 92 Q42 104 42 122 Q44 138 58 142 L78 137' },
    { d: 'M62 82 L70 70 Q76 64 81 69 Q84 74 79 81 L76 83' },
    { d: 'M42 116 L22 130 L40 166 L62 142 M22 130 L8 142 L28 180 L40 166' },
    { d: 'M14 146 L32 176 M30 136 L46 158', role: 'soft' },
    { d: 'M126 88 L142 82 M128 106 H146 M126 122 L142 130' },
    { d: 'M58 104 Q64 110 62 122', role: 'soft' },
    shadow(84, 186, 40),
  ],
  // A girl with long curls, a prefect's badge in tint on her robes: chapters
  // 29 and 35. The badge has a star, as Percy's does.
  'penelope-clearwater': [
    { d: 'M54 62 Q52 24 80 22 Q108 24 106 62' },
    {
      d: 'M54 50 Q36 52 42 68 Q28 76 38 90 Q26 102 38 114 Q28 128 42 136 Q54 140 56 126 M106 50 Q124 52 118 68 Q132 76 122 90 Q134 102 122 114 Q132 128 118 136 Q106 140 104 126',
    },
    { d: 'M80 22 Q78 42 56 56 M80 22 Q84 42 104 56' },
    { d: 'M56 58 Q54 94 66 108 Q80 118 94 108 Q106 94 104 58' },
    { d: 'M81 62 L76 82 Q81 87 86 83' },
    {
      d: 'M48 72 Q54 80 48 90 Q42 100 50 110 M112 72 Q106 80 112 90 Q118 100 110 110',
      role: 'soft',
    },
    { d: 'M70 110 V128 M90 110 V128' },
    {
      d: 'M70 126 L56 136 M90 126 L104 136 M42 138 Q28 152 22 190 M118 138 Q132 152 138 190',
    },
    { d: 'M70 126 L80 150 L90 126 M80 150 V190' },
    {
      d: `M96 152 H122 V168 Q118 178 109 182 Q100 178 96 168 Z ${star(109, 164, 7, 3)}`,
      role: 'accent',
    },
    { d: 'M40 182 l8 -14 M66 36 l6 -6', role: 'ambient' },
  ],
} satisfies Record<string, Stroke[]>
