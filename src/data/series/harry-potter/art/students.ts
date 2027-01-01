import { circle, dots, ellipse, shadow, star } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The students the second story files (#2685), from the books' descriptions
 * as the Harry Potter Wiki gives them. Many are only named, and those show
 * what they do there. No frame of a film or of the show was viewed. A chapter
 * is the site's: book 2 starts at 18.
 */
export const STUDENT_DRAWINGS = {
  // The megaphone he tells the match through, in tint: chapter 11. Its shape
  // is ours.
  'lee-jordan': [
    { d: 'M34 86 L106 46 V134 L34 110 Z', role: 'accent' },
    {
      d: 'M106 46 Q120 52 120 90 Q120 128 106 134 Q96 126 96 90 Q96 54 106 46',
    },
    { d: 'M34 86 Q26 86 26 98 Q26 110 34 110' },
    { d: 'M26 92 H14 V104 H26' },
    { d: 'M54 117 V146 Q54 154 62 154 H70 Q78 154 78 146 V125' },
    { d: 'M54 132 H78', role: 'soft' },
    {
      d: 'M128 68 Q136 90 128 112 M138 58 Q150 90 138 122 M148 48 Q164 90 148 132',
    },
    { d: 'M46 90 L88 68 M46 100 H84', role: 'soft' },
    { d: 'M60 110 l8 -12 M70 114 l8 -12', role: 'ambient' },
    shadow(80, 174, 52),
  ],
  // The feather he was meant to lift, and set alight, the flame in tint:
  // chapter 10.
  'seamus-finnigan': [
    { d: 'M24 166 Q50 128 74 104' },
    {
      d: 'M40 144 Q26 120 42 96 Q56 76 78 66 M48 136 Q72 142 92 126 Q104 114 108 100',
    },
    { d: 'M74 104 Q88 90 98 84' },
    {
      d: 'M58 122 L44 108 M68 110 L54 94 M62 118 L82 124 M74 106 L94 110 M82 96 L70 80',
      role: 'soft',
    },
    {
      d: 'M78 66 Q72 48 88 36 Q90 48 98 46 Q94 24 114 10 Q112 30 126 40 Q142 56 134 80 Q128 98 108 100 Q92 98 84 86 Q78 78 78 66 Z',
      role: 'accent',
    },
    { d: 'M102 88 Q92 78 102 64 Q106 72 112 64 Q124 78 114 88' },
    { d: 'M140 26 q6 -6 2 -14 M66 34 q-6 -6 -2 -14 M146 52 q8 -2 8 -10' },
    {
      d: dots([
        [62, 48],
        [136, 104],
        [148, 92],
        [122, 114],
        [74, 20],
      ]),
    },
    { d: 'M36 132 l6 -10 M60 92 l6 -8', role: 'ambient' },
    shadow(74, 182, 50),
  ],
  // Hands clapping: she is the first new Gryffindor, and the house cheers,
  // chapter 7. The cuffs, in tint, are ours.
  'lavender-brown': [
    {
      d: 'M52 142 L40 110 Q34 92 44 82 L62 48 Q68 40 74 46 Q78 50 74 58 L64 80 L82 38 Q88 30 94 36 Q98 40 94 48 L80 84',
    },
    {
      d: 'M80 84 L98 50 Q104 42 110 48 Q114 54 110 60 L92 94 L106 74 Q112 68 117 74 Q120 80 116 86 L96 118 Q90 130 78 136',
    },
    { d: 'M108 138 Q120 124 122 108 Q130 98 128 84 L124 62 Q122 54 117 56' },
    {
      d: 'M48 140 L80 128 L90 156 L58 168 Z M78 132 L112 136 L106 162 L90 160',
      role: 'accent',
    },
    { d: 'M58 168 L62 182 M90 160 L96 178 M106 162 L110 178' },
    { d: 'M54 104 Q62 98 68 104 M60 114 Q68 108 76 112', role: 'soft' },
    {
      d: 'M36 44 L28 34 M52 30 L48 18 M74 24 V12 M98 24 L102 12 M122 36 L130 26 M140 58 L150 52',
    },
    { d: 'M52 150 l20 -7 M98 146 l8 1', role: 'soft' },
    { d: 'M48 92 l6 -10 M104 100 l6 -9', role: 'ambient' },
    shadow(82, 192, 38),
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
  // A hand held up: she tells Malfoy to shut up when he laughs at Neville,
  // chapter 9. The cuff in tint is ours.
  'parvati-patil': [
    {
      d: 'M52 128 Q46 108 48 92 L40 54 Q40 44 48 44 Q55 44 57 54 L64 84 L62 34 Q62 24 70 24 Q78 24 78 34 L80 82 L88 32 Q90 22 98 24 Q105 26 103 36 L98 86 L112 50 Q116 42 123 45 Q129 49 126 58 L112 98',
    },
    {
      d: 'M112 98 L126 88 Q136 84 139 90 Q141 96 134 102 L112 120 Q106 128 104 134',
    },
    { d: 'M46 130 H110 V152 H46 Z', role: 'accent' },
    { d: 'M50 152 L42 188 M106 152 L116 188' },
    { d: 'M78 152 V186 M62 158 L58 186 M94 158 L98 186', role: 'soft' },
    {
      d: 'M60 104 Q76 96 100 102 M62 114 Q74 122 78 126 M66 112 Q80 108 92 112',
      role: 'soft',
    },
    { d: 'M28 34 L18 28 M26 56 L14 56 M142 38 L152 32 M146 62 L156 62' },
    { d: 'M54 146 l8 -11 M94 146 l8 -11', role: 'ambient' },
    shadow(80, 194, 40),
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
  // The football poster by his bed that Ron cannot get to move, the ball in
  // tint: chapter 9. What is on the poster is ours.
  'dean-thomas': [
    { d: 'M26 16 H134 V176 H26 Z' },
    { d: 'M34 24 H126 V168 H34 Z', role: 'soft' },
    {
      d: `${circle(80, 82, 34)} M80 66 L94 76 L89 92 H71 L66 76 Z M80 66 V48 M94 76 L112 70 M89 92 L100 108 M71 92 L60 108 M66 76 L48 70`,
      role: 'accent',
    },
    { d: 'M40 138 H120 M54 138 V122 M106 138 V122' },
    { d: 'M34 152 H126', role: 'soft' },
    { d: 'M26 16 L20 10 M134 16 L140 10 M26 176 L20 182 M134 176 L140 182' },
    { d: 'M118 168 L134 152', role: 'soft' },
    { d: 'M44 40 Q52 34 60 38 M100 38 Q108 34 116 40' },
    { d: 'M42 126 l8 -12 M112 62 l8 -12 M44 64 l6 -9', role: 'ambient' },
    shadow(80, 190, 46),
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
  // The ordinary Muggle camera he takes everywhere, chapter 24. Its flash, in
  // tint, is ours.
  'colin-creevey': [
    {
      d: 'M16 74 H50 L58 60 H102 L110 74 H144 Q150 74 150 80 V144 Q150 150 144 150 H16 Q10 150 10 144 V80 Q10 74 16 74 Z',
    },
    { d: `${circle(80, 110, 31)} ${circle(80, 110, 23)}` },
    { d: circle(80, 110, 12), role: 'soft' },
    {
      d: 'M104 56 V40 H134 V56 Z M108 74 V56 H130 V74 M119 32 V16 M100 34 L90 22 M138 34 L148 22 M142 48 H156',
      role: 'accent',
    },
    { d: 'M22 74 V66 H40 V74 M66 66 H90' },
    { d: 'M10 96 H49 M111 96 H150 M10 138 H66 M94 138 H150', role: 'soft' },
    {
      d: 'M12 78 Q-2 110 14 162 Q40 190 80 184 Q120 190 146 162 Q162 110 148 78',
    },
    { d: 'M126 84 H140 V90 H126 Z' },
    { d: 'M68 104 l9 -10 M74 112 l10 -11 M22 130 l8 -12', role: 'ambient' },
    shadow(80, 194, 44),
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
