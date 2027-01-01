import { circle, dots, ellipse, shadow, star } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * Hogwarts' staff, its ghosts and its founders (#2684), from the books'
 * descriptions as the Harry Potter Wiki gives them. No frame of a film or of
 * the show was viewed. A chapter is the site's: book 2 starts at 18.
 */
export const STAFF_DRAWINGS = {
  // A bottle and a dose poured from it, its steam in tint: she cures the
  // whole school's colds, chapter 25. The bottle, the glass and the steam are
  // ours.
  'madam-pomfrey': [
    {
      d: 'M34 92 Q34 78 48 74 V54 H74 V74 Q88 78 88 92 V160 Q88 168 80 168 H42 Q34 168 34 160 Z',
    },
    { d: 'M46 54 V40 Q46 34 52 34 H70 Q76 34 76 40 V54 Z' },
    { d: 'M34 100 H88 M34 144 H88' },
    { d: 'M61 110 V134 M49 122 H73' },
    { d: 'M100 124 H144 L138 162 Q136 168 130 168 H114 Q108 168 106 162 Z' },
    { d: 'M103 138 Q112 132 122 138 T141 138', role: 'soft' },
    {
      d: 'M112 114 Q104 102 112 92 T112 68 M124 112 Q116 98 124 86 T124 58 M136 114 Q128 102 136 92 T136 70',
      role: 'accent',
    },
    { d: 'M42 86 l8 -6 M76 160 l8 -12 M54 48 l6 -8', role: 'ambient' },
    { d: 'M42 154 H62 M110 152 l4 8', role: 'soft' },
    shadow(88, 182, 62),
  ],
  // Short grey hair and the whistle, in tint, that starts a flying lesson:
  // chapter 9.
  'madam-hooch': [
    { d: 'M48 80 Q38 50 54 34 Q78 14 102 32 Q120 48 110 80' },
    { d: 'M52 76 Q52 58 62 50 Q76 56 84 46 Q92 56 104 56 Q107 64 106 76' },
    { d: 'M50 74 Q50 104 64 120 Q79 134 94 120 Q108 104 107 74' },
    { d: 'M80 76 L75 96 Q79 101 84 98' },
    { d: 'M66 122 V138 M92 122 V138' },
    { d: 'M66 136 Q34 142 24 190 M92 136 Q124 142 134 190' },
    { d: 'M66 136 L79 150 L92 136' },
    { d: 'M62 138 Q62 160 76 168 M96 138 Q98 156 88 164', role: 'soft' },
    {
      d: `${circle(80, 176, 10)} M84 166 L106 162 L107 171 L90 175 M80 173 V177`,
      role: 'accent',
    },
    { d: 'M42 178 l8 -14 M112 156 l6 10 M58 90 l5 -9', role: 'ambient' },
    { d: 'M58 44 Q64 34 74 32 M90 32 Q100 36 104 46', role: 'soft' },
  ],
  // The ghost of Gryffindor shows a table how he got his name, his head
  // tipped off his neck, the ruff in tint: chapter 7, film 1.
  'nearly-headless-nick': [
    {
      d: 'M96 92 Q86 64 104 46 Q122 30 140 48 Q152 64 142 84 Q128 102 112 100 Q102 100 96 92',
    },
    {
      d: 'M108 46 Q96 30 112 22 Q124 10 138 22 Q154 24 152 40 Q160 54 148 64 M104 50 Q92 54 92 66 Q84 76 94 84',
    },
    { d: 'M122 62 L132 72 L124 78' },
    { d: 'M62 112 L66 94 Q78 88 90 94 L92 112' },
    { d: 'M88 92 L98 94' },
    {
      d: 'M34 120 Q38 106 48 112 Q54 100 62 110 Q70 100 78 110 Q86 100 94 110 Q104 102 110 112 Q120 108 122 120 Q118 130 108 126 Q102 136 94 128 Q86 138 78 128 Q70 138 62 128 Q54 136 48 126 Q36 130 34 120',
      role: 'accent',
    },
    { d: 'M46 130 Q26 142 24 176 M110 130 Q130 142 132 176' },
    { d: 'M24 176 Q34 190 46 178 T70 180 T94 178 T118 180 T132 176' },
    { d: 'M78 138 V168 M66 142 L70 166 M90 142 L86 166', role: 'soft' },
    { d: 'M70 99 H86', role: 'soft' },
    { d: 'M36 164 l8 -12 M114 156 l6 10 M130 42 l7 8', role: 'ambient' },
  ],
  // A gaunt ghost, his robes stained with blood, in tint: chapter 7. His long
  // hair is ours.
  'bloody-baron': [
    { d: 'M44 118 Q36 60 54 36 Q78 12 102 36 Q122 60 114 118' },
    { d: 'M58 62 Q58 44 78 38 Q100 44 100 62' },
    { d: 'M58 62 L60 84 L68 92 L66 106 L78 120 L92 106 L90 92 L98 84 L100 62' },
    { d: 'M79 66 L74 88 L82 90' },
    { d: 'M70 114 V130 M88 114 V130' },
    { d: 'M70 128 Q32 130 22 178 M88 128 Q126 130 136 178' },
    { d: 'M22 178 Q32 192 46 180 T72 182 T98 180 T122 182 T136 178' },
    {
      d: 'M62 136 Q72 130 78 140 Q88 132 96 142 Q94 150 90 148 V164 Q87 168 84 164 V152 H76 V172 Q73 176 70 172 V150 Q60 148 62 136 Z M108 154 Q114 150 116 158 V168 Q112 172 109 166 Z',
      role: 'accent',
    },
    { d: 'M50 54 Q46 76 50 104 M108 54 Q112 76 108 104', role: 'soft' },
    { d: 'M36 166 l8 -14 M46 166 l6 -10', role: 'ambient' },
  ],
  // A fat little monk, as he looks to Harry: chapter 7. The shaved crown and
  // the rope round his habit, in tint, are any monk's.
  'fat-friar': [
    { d: 'M44 64 Q42 38 60 30 M116 64 Q118 38 100 30 M58 32 Q80 42 102 32' },
    { d: 'M58 32 Q80 16 102 32' },
    { d: 'M44 62 Q40 92 58 104 Q80 114 102 104 Q120 92 116 62' },
    {
      d: 'M44 64 Q36 66 38 76 Q40 84 45 82 M116 64 Q124 66 122 76 Q120 84 115 82',
    },
    { d: 'M78 64 Q70 80 80 82 Q88 82 84 74' },
    {
      d: 'M54 102 Q34 104 32 118 Q56 134 80 134 Q104 134 128 118 Q126 104 106 102',
    },
    { d: 'M32 118 Q12 142 20 178 M128 118 Q148 142 140 178' },
    { d: 'M20 178 Q32 192 48 180 T80 182 T112 180 T140 178' },
    {
      d: 'M17 152 Q80 174 143 152 M17 159 Q80 181 143 159 M92 168 L88 184 M98 167 L102 182',
      role: 'accent',
    },
    { d: 'M50 142 l6 -8 M112 138 l8 10 M58 48 l6 -6', role: 'ambient' },
  ],
  // The hat on its stool, patched and frayed, the patch in tint: chapter 7.
  'sorting-hat': [
    {
      d: 'M42 116 Q50 84 58 66 Q62 46 84 30 Q98 20 116 34 Q104 34 100 44 Q96 52 102 66 Q112 90 118 116',
    },
    {
      d: 'M42 116 Q20 116 16 126 Q40 140 80 140 Q122 140 146 126 Q140 116 118 116',
    },
    { d: 'M42 116 Q80 128 118 116' },
    { d: 'M58 68 Q74 76 102 64 M54 82 Q62 88 70 84', role: 'soft' },
    { d: 'M52 102 Q64 96 76 102 T108 98' },
    {
      d: 'M76 78 L96 74 L100 90 L80 94 Z M76 84 L72 85 M97 79 L102 78 M86 76 L85 72 M90 92 L91 97',
      role: 'accent',
    },
    {
      d: 'M24 130 L20 136 M44 136 L42 143 M112 137 L115 144 M138 130 L143 135',
    },
    { d: 'M44 146 H116 V154 H44 Z' },
    { d: 'M52 154 L44 188 M108 154 L116 188 M80 154 V186' },
    { d: 'M48 172 H112', role: 'soft' },
    { d: 'M108 104 l6 8 M66 56 l6 -10', role: 'ambient' },
    shadow(80, 192, 48),
  ],
  // The squat witch under a patched hat, the patch in tint, hair flying out,
  // earth on her clothes: chapter 23.
  'professor-sprout': [
    { d: 'M48 70 Q58 40 64 24 Q76 12 92 18 Q86 24 92 34 Q104 50 110 70' },
    { d: ellipse(79, 72, 54, 10) },
    {
      d: 'M76 42 L92 38 L96 54 L80 58 Z M76 48 L72 49 M94 46 L99 45 M85 40 L84 36 M88 56 L89 60',
      role: 'accent',
    },
    {
      d: 'M44 82 Q26 84 20 98 M42 88 Q30 96 30 110 M46 94 Q38 104 42 116 M114 82 Q132 84 138 98 M116 88 Q128 96 128 110 M112 94 Q120 104 116 116',
    },
    { d: 'M46 82 Q44 110 60 122 Q79 132 98 122 Q114 110 112 82' },
    { d: 'M79 92 Q72 106 80 108 Q87 108 85 102' },
    { d: 'M60 122 Q26 130 16 190 M98 122 Q132 130 142 190' },
    { d: 'M58 126 L79 146 L100 126 M79 146 V190' },
    {
      d: dots([
        [40, 158],
        [46, 166],
        [36, 172],
        [50, 176],
        [44, 184],
        [106, 160],
        [114, 168],
        [104, 174],
        [118, 180],
      ]),
    },
    { d: 'M34 150 Q44 146 52 152 M104 150 Q114 146 122 154', role: 'soft' },
    { d: 'M56 60 l5 -12 M62 58 l4 -10', role: 'ambient' },
  ],
  // Her portrait in its frame, the pink silk dress in tint: chapter 7. The
  // frame's corners are ours.
  'fat-lady': [
    { d: 'M20 14 H140 V180 H20 Z' },
    { d: 'M32 26 H128 V168 H32 Z' },
    {
      d: 'M20 14 L32 26 M140 14 L128 26 M20 180 L32 168 M140 180 L128 168',
      role: 'soft',
    },
    { d: 'M60 70 Q56 44 80 38 Q104 44 100 70' },
    { d: 'M68 42 Q66 30 80 30 Q94 30 92 42' },
    { d: 'M60 66 Q56 92 80 98 Q104 92 100 66' },
    { d: 'M81 66 L77 80 L83 82' },
    { d: 'M72 97 Q72 106 66 108 M88 97 Q88 106 94 108' },
    {
      d: 'M66 108 Q44 110 40 130 Q36 148 38 168 M94 108 Q116 110 120 130 Q124 148 122 168 M58 112 Q80 134 102 112 M52 168 Q52 148 58 138 M108 168 Q108 148 102 138 M72 128 Q66 148 68 168 M88 128 Q94 148 92 168',
      role: 'accent',
    },
    { d: 'M26 60 V120 M134 60 V120', role: 'soft' },
    { d: 'M40 50 l8 -14 M112 46 l8 -12 M116 54 l6 -10', role: 'ambient' },
    shadow(80, 190, 56),
  ],
  // The ghost who leads the Headless Hunt, his bearded head under his arm,
  // the horn in tint: chapter 25.
  'patrick-delaney-podmore': [
    { d: 'M60 52 Q62 42 78 42 Q94 42 96 52' },
    {
      d: 'M46 56 Q52 46 60 54 Q68 46 78 54 Q88 46 96 54 Q104 46 110 56 Q106 66 96 62 Q88 70 78 62 Q68 70 60 62 Q50 66 46 56',
    },
    { d: 'M54 64 Q24 72 20 120 Q18 140 28 176 M102 64 Q130 72 134 110' },
    { d: 'M134 110 Q138 134 112 142 L84 144 M118 98 Q118 118 104 124' },
    { d: 'M62 118 Q58 90 82 86 Q106 90 102 118' },
    {
      d: 'M62 112 Q60 132 68 142 Q74 156 82 160 Q92 156 98 142 Q104 130 102 112',
    },
    {
      d: 'M64 124 Q74 116 82 124 Q92 116 101 124 M74 138 L78 150 M90 138 L86 150',
      role: 'soft',
    },
    { d: 'M82 102 L78 114 L84 116' },
    {
      d: 'M74 132 Q54 140 46 126 Q40 112 48 98 L30 92 Q22 118 34 138 Q48 158 76 142',
      role: 'accent',
    },
    { d: 'M28 176 Q40 190 54 178 T82 180 T108 178 T128 174 Q130 160 126 138' },
    { d: 'M26 100 l6 -14 M118 84 l6 10 M108 166 l8 -12', role: 'ambient' },
  ],
  // A ghost who came to the party from Kent: chapter 25. The book does not
  // describe her, so the veil and the handkerchief, in tint, are ours.
  'wailing-widow': [
    {
      d: 'M80 18 Q46 20 42 64 Q38 104 20 134 M80 18 Q114 20 118 64 Q122 104 140 134',
    },
    {
      d: 'M20 134 Q32 142 42 134 Q50 142 58 136 M140 134 Q128 142 118 134 Q112 140 108 138',
    },
    { d: 'M56 62 Q56 38 80 36 Q104 38 104 62' },
    { d: 'M56 62 Q56 90 70 102 M104 62 Q104 90 96 98' },
    { d: 'M80 58 L76 74 L82 76' },
    {
      d: 'M70 92 L92 84 L106 100 L98 124 L84 114 L72 122 Z M92 84 L84 114',
      role: 'accent',
    },
    { d: 'M98 120 Q112 116 114 126 Q114 138 102 140 L92 136 Q86 128 92 120' },
    { d: 'M102 140 L108 176 M114 128 Q130 146 130 174' },
    {
      d: 'M60 108 Q36 132 30 174 M30 174 Q42 188 54 176 T80 178 T106 176 T130 174',
    },
    { d: 'M50 54 Q48 88 38 116 M110 54 Q112 84 122 112', role: 'soft' },
    { d: 'M66 30 l8 -5 M46 162 l6 -14 M56 164 l5 -12', role: 'ambient' },
  ],
  // Lank hair and thick glasses, in tint, on the ghost of a girl: chapter 25.
  'moaning-myrtle': [
    { d: 'M44 128 Q34 92 42 56 Q52 22 80 22 Q108 22 118 56 Q126 92 116 128' },
    {
      d: 'M80 22 Q70 40 56 52 Q54 90 58 126 M80 22 Q90 40 104 52 Q106 90 102 126',
    },
    { d: 'M44 128 L50 120 L58 126 M116 128 L110 120 L102 126' },
    { d: 'M58 100 Q66 120 80 122 Q94 120 102 100' },
    {
      d: `${circle(66, 78, 14)} ${circle(94, 78, 14)} ${circle(66, 78, 10)} ${circle(94, 78, 10)} M78 73 Q80 70 82 73`,
      role: 'accent',
    },
    { d: 'M80 88 L77 100 L82 102' },
    { d: 'M70 120 V134 M90 120 V134' },
    { d: 'M70 132 Q36 138 28 176 M90 132 Q124 138 132 176' },
    { d: 'M70 132 L80 152 L90 132' },
    { d: 'M28 176 Q40 190 54 178 T80 182 T108 178 T132 176' },
    { d: 'M48 60 Q44 84 48 110 M112 60 Q116 84 112 110', role: 'soft' },
    { d: 'M42 166 l8 -12 M108 158 l7 11', role: 'ambient' },
  ],
  // The ghost comes in to teach through the blackboard, his small thick
  // glasses in tint: chapter 26.
  'professor-binns': [
    { d: 'M58 30 H10 V134 H46 M106 30 H150 V134 H120' },
    { d: 'M58 38 H18 V126 H48 M106 38 H142 V126 H116', role: 'soft' },
    { d: 'M56 64 Q54 36 82 32 Q110 36 108 64' },
    {
      d: 'M56 62 Q46 66 46 78 Q50 84 57 80 M108 62 Q118 66 118 78 Q114 84 107 80',
    },
    { d: 'M57 64 Q58 92 70 104 Q82 112 94 104 Q106 92 107 64' },
    {
      d: `${circle(72, 70, 8)} ${circle(92, 70, 8)} M80 68 H84 M64 68 L57 65 M100 68 L107 65`,
      role: 'accent',
    },
    { d: 'M82 74 L78 88 L85 89' },
    { d: 'M72 106 V118 M92 106 V118' },
    {
      d: 'M72 116 Q42 122 34 172 M92 116 Q122 122 130 172 M72 116 L82 134 L92 116',
    },
    { d: 'M34 172 Q46 186 58 174 T82 176 T106 174 T130 172' },
    { d: 'M26 60 H44 M26 72 H40 M122 52 H136 M126 64 H136', role: 'soft' },
    { d: 'M66 48 Q82 40 98 48', role: 'soft' },
    { d: 'M50 160 l7 -12 M26 112 l8 -12', role: 'ambient' },
  ],
  // A knight's helmet, its plume in tint: the hat's song gives his house to
  // the brave, chapter 7. The helmet is ours.
  'godric-gryffindor': [
    {
      d: 'M44 96 Q40 48 80 44 Q120 48 116 96 L112 134 Q98 150 80 154 Q62 150 48 134 Z',
    },
    { d: 'M44 88 L80 98 L116 88 M44 78 L80 88 L116 78' },
    { d: 'M80 98 V154' },
    { d: 'M80 44 V88', role: 'soft' },
    {
      d: 'M80 44 Q76 20 98 12 Q128 6 142 34 Q150 58 138 82 Q136 60 122 48 Q108 34 92 42 M98 28 Q118 24 130 46',
      role: 'accent',
    },
    {
      d: dots([
        [58, 112],
        [66, 116],
        [58, 122],
        [66, 126],
        [94, 116],
        [102, 112],
        [94, 126],
        [102, 122],
      ]),
    },
    {
      d: 'M50 136 Q44 150 30 156 Q54 176 80 176 Q106 176 130 156 Q116 150 110 136',
    },
    { d: 'M40 160 Q80 180 120 160', role: 'soft' },
    { d: 'M54 74 l8 -14 M62 72 l6 -10 M98 148 l6 -8', role: 'ambient' },
    shadow(80, 188, 50),
  ],
  // A mason's trowel, in tint, on a wall half built: the four founders raised
  // the castle, chapter 26, and her house never minds hard work, chapter 7.
  // The wall is ours.
  'helga-hufflepuff': [
    {
      d: 'M14 172 V144 H56 V172 Z M56 172 V144 H104 V172 Z M104 172 V144 H146 V172',
    },
    { d: 'M14 172 H146' },
    { d: 'M32 144 V116 H78 V144 M78 116 H122 V144' },
    { d: 'M32 116 Q44 108 56 114 T84 112 T110 112 L122 116', role: 'soft' },
    {
      d: 'M44 100 L92 52 L104 90 Q76 108 44 100 Z M98 70 L112 60 Q116 52 124 46',
      role: 'accent',
    },
    { d: 'M120 42 L140 22 Q148 18 150 26 Q150 32 146 34 L128 50 Z' },
    { d: 'M134 28 L142 36', role: 'soft' },
    { d: 'M60 98 L90 68', role: 'soft' },
    {
      d: 'M24 164 l8 -10 M66 166 l8 -10 M114 164 l8 -10 M44 136 l6 -9 M90 136 l6 -9',
      role: 'ambient',
    },
    {
      d: dots([
        [22, 132],
        [14, 136],
        [132, 136],
        [140, 132],
      ]),
    },
    shadow(80, 186, 62),
  ],
  // An open book and a candle, its flame in tint: the hat gives her house to
  // those of wit and learning, chapter 7. The book is ours.
  'rowena-ravenclaw': [
    {
      d: 'M80 104 Q50 88 14 98 V160 Q50 150 80 166 Q110 150 146 160 V98 Q110 88 80 104 Z',
    },
    { d: 'M80 104 V166' },
    { d: 'M14 160 V168 Q50 158 80 174 Q110 158 146 168 V160' },
    {
      d: 'M26 110 Q48 104 68 112 M26 122 Q48 116 68 124 M26 134 Q48 128 68 136 M92 112 Q112 104 134 110 M92 124 Q112 116 134 122 M92 136 Q112 128 134 134',
      role: 'soft',
    },
    { d: 'M68 90 V52 H92 V90' },
    { d: 'M68 58 Q72 66 76 58 M84 52 Q86 72 92 62', role: 'soft' },
    { d: 'M80 52 V44' },
    { d: 'M80 44 Q66 34 80 12 Q94 34 80 44 Z', role: 'accent' },
    { d: 'M58 30 L48 26 M102 30 L112 26 M60 16 L54 8 M100 16 L106 8' },
    { d: 'M28 150 l8 -10 M120 148 l8 -10', role: 'ambient' },
    shadow(80, 188, 58),
  ],
  // He left the school after the quarrel with the others: a cloaked figure,
  // the clasp in tint, and the gate behind him: chapter 26. The cloak and the
  // gate are ours.
  'salazar-slytherin': [
    { d: 'M18 180 V66 Q18 18 80 16 Q142 18 142 66 V180' },
    { d: 'M32 180 V70 Q34 32 80 30 Q126 32 128 70 V180' },
    {
      d: 'M44 44 V86 M62 33 V60 M98 33 V60 M116 44 V86 M32 84 H52 M108 84 H128 M40 110 V180 M120 110 V180',
      role: 'soft',
    },
    { d: 'M60 92 Q58 62 80 58 Q102 62 100 92' },
    { d: 'M60 92 Q66 104 80 104 Q94 104 100 92' },
    { d: 'M62 98 Q48 110 46 180 H114 Q112 110 98 98' },
    { d: 'M80 118 V180 M64 116 Q60 146 60 180 M96 116 Q100 146 100 180' },
    { d: 'M68 108 Q74 114 80 110 Q86 106 92 110 M80 110 V116', role: 'accent' },
    { d: 'M72 70 Q76 66 82 66', role: 'soft' },
    { d: 'M22 120 l6 -10 M134 130 l5 -9 M52 168 l5 -14', role: 'ambient' },
    shadow(80, 190, 58),
  ],
  // The feather duster, in tint, that she shakes at Harry over her books:
  // chapter 12.
  'madam-pince': [
    {
      d: 'M14 174 V122 H34 V174 Z M34 174 V112 H50 V174 M50 174 V126 H72 V174 M72 174 V116 H90 V174 M90 174 L104 124 L120 128 L108 174',
    },
    { d: 'M6 174 H152 V182 H6 Z' },
    {
      d: 'M14 132 H34 M14 164 H34 M34 122 H50 M50 136 H72 M50 162 H72 M72 126 H90 M72 164 H90',
      role: 'soft',
    },
    { d: 'M98 92 L142 38 Q150 32 152 40 Q152 46 148 48 L104 98 Z' },
    {
      d: 'M98 92 Q92 80 78 82 Q72 68 56 72 Q44 64 32 74 Q40 78 42 86 Q30 88 26 98 Q38 98 44 104 Q54 110 62 104 Q72 114 84 106 Q98 110 104 98 M92 92 Q76 88 48 82 M92 96 Q72 98 46 96',
      role: 'accent',
    },
    {
      d: dots([
        [22, 112],
        [30, 108],
        [60, 118],
        [66, 114],
        [98, 116],
        [112, 112],
        [124, 116],
      ]),
    },
    { d: 'M130 46 L138 54', role: 'soft' },
    { d: 'M20 70 Q14 78 16 88 M28 56 Q18 60 14 68' },
    { d: 'M20 156 l8 -12 M56 154 l8 -12 M76 156 l7 -11', role: 'ambient' },
    shadow(80, 192, 56),
  ],
  // A telescope turned on the stars, the brightest in tint: she teaches
  // Astronomy, and a class of hers needs one, chapter 8.
  'professor-sinistra': [
    { d: 'M30 112 L96 64 L108 82 L42 128 Z' },
    { d: 'M96 64 L102 56 L118 80 L108 82 M118 80 L124 76 L106 50 L102 56' },
    { d: 'M30 112 L20 118 L28 132 L42 128 M20 118 L12 124 L18 134 L28 132' },
    { d: 'M52 97 L64 114 M76 79 L88 97', role: 'soft' },
    { d: circle(72, 110, 7) },
    { d: 'M70 117 L44 184 M74 117 L106 184 M72 117 V180' },
    { d: 'M58 150 H88', role: 'soft' },
    { d: star(136, 30, 15, 6), role: 'accent' },
    {
      d: 'M66 18 V30 M60 24 H72 M34 52 V62 M29 57 H39 M142 104 V114 M137 109 H147',
    },
    {
      d: dots([
        [94, 20],
        [48, 34],
        [18, 34],
        [84, 40],
        [148, 68],
        [130, 132],
      ]),
    },
    { d: 'M60 106 l18 -13 M84 90 l8 -6', role: 'ambient' },
    shadow(76, 192, 46),
  ],
  // A frail old wizard, bald but for a few white wisps, in tint: chapter 30.
  'professor-dippet': [
    { d: 'M48 74 Q46 32 80 28 Q114 32 112 74' },
    {
      d: 'M48 72 Q38 74 40 88 Q43 98 51 94 M112 72 Q122 74 120 88 Q117 98 109 94',
    },
    { d: 'M50 76 Q50 104 64 120 Q80 132 96 120 Q110 104 110 76' },
    {
      d: 'M48 68 Q34 62 30 72 Q24 74 24 84 M46 60 Q36 50 28 56 M112 68 Q126 62 130 72 Q136 74 136 84 M114 60 Q124 50 132 56 M76 28 Q74 16 84 14 M84 28 Q88 20 96 20',
      role: 'accent',
    },
    { d: 'M80 74 L74 96 Q80 102 86 97' },
    { d: 'M62 50 Q80 42 98 50 M66 60 Q80 54 94 60', role: 'soft' },
    { d: 'M58 104 Q64 108 66 114 M102 104 Q96 108 94 114', role: 'soft' },
    { d: 'M70 124 V136 M90 124 V136' },
    {
      d: 'M70 132 Q46 128 32 146 Q20 164 18 190 M90 132 Q114 128 128 146 Q140 164 142 190',
    },
    {
      d: 'M70 132 L80 156 L90 132 M80 156 V190 M56 134 L66 190 M104 134 L94 190',
    },
    { d: 'M34 176 l8 -14 M114 168 l7 12', role: 'ambient' },
  ],
} satisfies Record<string, Stroke[]>

/**
 * Gryffindor's silver sword, the rubies on its hilt in tint, out of the old
 * hat: chapters 34 and 35, film 2.
 */
export const GRYFFINDOR_SWORD: Stroke[] = [
  { d: 'M74 62 V132 M90 62 V132 M82 70 V130' },
  {
    d: 'M48 54 Q46 48 52 46 H112 Q118 48 116 54 Q116 62 108 62 H56 Q48 62 48 54 Z',
  },
  { d: 'M75 46 V24 H89 V46' },
  { d: 'M75 38 L89 32 M75 44 L89 38 M75 31 L89 25', role: 'soft' },
  {
    d: `${circle(82, 15, 8)} ${circle(82, 54, 5)} ${circle(58, 54, 4)} ${circle(106, 54, 4)}`,
    role: 'accent',
  },
  {
    d: 'M36 140 Q40 124 82 124 Q124 124 128 140 Q124 152 82 152 Q40 152 36 140 Z',
  },
  {
    d: 'M40 146 Q44 166 30 180 Q50 190 76 184 Q104 190 132 178 Q122 166 124 146',
  },
  {
    d: 'M14 142 Q24 132 38 136 M150 142 Q140 132 126 136 M14 142 Q22 156 42 156 M150 142 Q142 156 122 156',
  },
  { d: 'M56 164 Q70 170 84 164 M90 174 Q102 176 112 170', role: 'soft' },
  {
    d: 'M78 104 l8 -12 M78 118 l8 -12 M40 30 l-8 -6 M126 30 l8 -6',
    role: 'ambient',
  },
]

/**
 * Slytherin's statue, an old face over a thin beard that falls almost to the
 * hem of the robes, the beard in tint: chapter 34.
 */
export const SLYTHERIN_STATUE: Stroke[] = [
  { d: 'M58 46 Q56 18 80 16 Q104 18 102 46' },
  {
    d: 'M58 44 Q52 46 54 56 Q58 60 60 56 M102 44 Q108 46 106 56 Q102 60 100 56',
  },
  { d: 'M60 46 Q60 62 70 70 M100 46 Q100 62 90 70' },
  { d: 'M80 42 L74 56 Q80 60 86 56' },
  { d: 'M66 30 Q80 24 94 30', role: 'soft' },
  {
    d: 'M70 66 Q80 60 90 66 Q96 110 82 160 Q66 110 70 66 M78 72 Q76 108 81 142 M84 72 Q86 100 83 124',
    role: 'accent',
  },
  { d: 'M62 66 Q38 74 32 110 L26 168 H134 L128 110 Q122 74 98 66' },
  { d: 'M46 92 L42 168 M114 92 L118 168 M60 100 L58 168 M100 100 L102 168' },
  { d: 'M50 168 V176 H72 V168 M88 168 V176 H110 V168' },
  { d: 'M12 176 H148 V188 H12 Z' },
  {
    d: 'M10 20 V176 M22 20 V176 M138 20 V176 M150 20 V176 M4 20 H28 M132 20 H156',
    role: 'soft',
  },
  {
    d: 'M36 150 l6 -12 M120 150 l6 -12 M30 184 l8 -5 M110 184 l8 -5',
    role: 'ambient',
  },
]
