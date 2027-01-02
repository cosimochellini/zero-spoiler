import { moved, type Redrawings, type Stroke } from '~/data/art/stroke'
import { NOT_SHOWN } from '~/data/series/harry-potter/records/saga'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

import { AZKABAN_WORLD_STAGES } from './azkaban-wizarding-world'

/**
 * The fifth story's heading, the people and places around Privet Drive, the
 * guard that comes for Harry and the people of Moody's old photograph. Site
 * chapter = 94 + chapter of the fifth book. Drawn by eye from what the books
 * say; no frame of a film or of the show was viewed, and no costume, prop or
 * set of theirs is copied.
 */
export const PHOENIX_ORDER_DRAWINGS = {
  // The fifth title (chapter 95). A phoenix with a crested head and
  // long streaming tail, climbing out of fire. The pose is ours.
  'the-order-of-the-phoenix': moved(
    [
      {
        d: 'M60 88Q76 74 67 56Q61 38 78 30Q95 23 107 41Q99 37 91 45Q81 53 94 67Q108 84 94 111L82 126L62 107Z',
      },
      {
        d: 'M71 33Q59 35 48 18Q60 25 70 24L61 10Q77 12 82 24L88 8Q95 17 90 29',
      },
      {
        d: 'M91 45Q86 40 77 44M71 61Q79 68 86 60M70 77L78 83L87 77M68 92L76 98L82 92L89 98L95 92M76 108L82 114L87 108',
      },
      {
        d: 'M63 72C43 63 29 33 23 10Q13 30 24 54L8 32Q5 64 26 81L10 73Q20 100 49 105L34 111Q49 119 66 112',
      },
      {
        d: 'M94 67C110 62 132 32 137 10Q147 30 136 54L152 32Q155 64 134 81L150 73Q140 100 111 105L126 111Q109 119 94 111',
      },
      {
        d: 'M24 54Q36 74 51 79M26 81Q40 92 54 94M136 54Q124 74 109 79M134 81Q120 92 106 94',
        role: 'soft',
      },
      {
        d: 'M66 112C72 137 28 151 55 187Q48 162 77 152C105 141 101 125 94 111M82 126C77 143 54 143 48 158M86 147C108 160 83 181 69 190Q81 174 72 154M101 127Q126 148 105 182Q105 159 94 153',
        role: 'accent',
      },
      {
        d: 'M33 177Q6 161 17 130Q20 145 33 145Q23 128 46 122Q34 138 40 155Q32 153 28 150Q25 163 33 177Z',
      },
      {
        d: 'M126 177Q153 161 144 130Q140 143 128 145Q138 128 114 122Q126 138 121 155Q130 153 133 150Q136 163 126 177Z',
      },
      {
        d: 'M29 38L39 55M130 38L121 55M47 98L54 100M113 98L106 100',
        role: 'ambient',
      },
    ],
    'translate(21 24) scale(0.74)',
  ),
  // Her short, spiky hair, in tint, and her heart-shaped face: chapter 97.
  'nymphadora-tonks': [
    {
      d: 'M43 84 L30 78 L38 68 L22 60 L37 52 L26 36 L44 37 L42 18 L58 27 L66 8 L77 23 L92 6 L96 24 L114 14 L112 32 L132 30 L122 46 L138 54 L124 63 L133 76 L118 83 L113 64 L104 72 L97 56 L86 69 L76 54 L66 70 L57 58 L49 66 Z',
      role: 'accent',
    },
    { d: 'M43 84 Q44 104 58 118 L80 136 L102 118 Q117 104 118 83' },
    { d: 'M43 86 Q34 84 38 97 L46 102 M118 86 Q127 84 123 97 L115 102' },
    { d: 'M54 82 Q62 76 71 81 M90 81 Q99 76 107 82' },
    { d: 'M82 86 L77 103 L85 105' },
    { d: 'M67 126 L66 142 L30 154 L14 174 M93 126 L94 142 L130 154 L146 174' },
    { d: 'M66 142 L80 166 L94 142 M50 148 L68 174 M110 148 L92 174' },
    {
      d: 'M46 48 L56 42 M70 38 L74 30 M92 40 L98 32 M108 50 L116 46',
      role: 'soft',
    },
    { d: 'M56 102 L62 107 M105 102 L99 107', role: 'soft' },
    { d: 'M30 164 L26 174 M130 164 L134 174', role: 'ambient' },
    shadow(80, 188, 46),
  ],
  // The bald head, the broad shoulders and the gold hoop, in tint, in one
  // ear: chapter 97.
  'kingsley-shacklebolt': [
    {
      d: 'M46 72 Q40 14 80 12 Q120 14 114 72 L110 98 Q100 122 80 124 Q60 122 50 98 Z',
    },
    {
      d: 'M46 66 Q34 62 37 80 Q40 92 49 92 M114 66 Q126 62 123 80 Q120 92 111 92',
    },
    { d: circle(119, 100, 7), role: 'accent' },
    { d: 'M54 68 L72 72 M88 72 L106 68' },
    { d: 'M76 76 L71 96 Q80 101 89 96 L84 76' },
    { d: 'M58 116 L56 134 Q16 140 4 174 M102 116 L104 134 Q144 140 156 174' },
    {
      d: 'M56 134 L44 138 L62 166 L80 150 L98 166 L116 138 L104 134 L80 150 Z',
    },
    { d: 'M80 150 V174', role: 'soft' },
    { d: 'M62 26 Q72 20 84 21 M60 104 L66 100 M100 104 L94 100', role: 'soft' },
    { d: 'M52 48 l8 -12 M52 58 l12 -18 M54 92 l6 -9', role: 'ambient' },
    { d: 'M24 152 L16 174 M136 152 L144 174', role: 'ambient' },
    shadow(80, 188, 52),
  ],
  // The swings in the play park, the one whole seat in tint, and a house
  // behind them: chapter 95. The house is ours.
  'little-whinging': [
    { d: 'M20 44 H104 M20 50 H104' },
    { d: 'M20 44 L4 160 M20 44 L32 160 M104 44 L92 160 M104 44 L118 160' },
    { d: 'M12 104 H26 M98 104 H111', role: 'soft' },
    { d: 'M40 50 L41 122 M66 50 L65 122' },
    { d: 'M34 122 H72 V131 H34 Z', role: 'accent' },
    { d: 'M78 50 L77 112 L80 136 M92 50 L91 84' },
    { d: 'M72 132 L90 143 L87 149 L69 138 Z' },
    {
      d: 'M112 88 L132 62 L158 92 M140 71 V58 H148 V80 M118 82 V104 M153 88 V146',
    },
    { d: 'M126 94 H142 V110 H126 Z M134 94 V110 M126 102 H142', role: 'soft' },
    { d: 'M118 142 Q122 132 130 137 Q138 130 144 137 Q152 132 158 142' },
    { d: 'M2 160 H158' },
    { d: 'M40 168 q13 5 26 0 M74 168 q8 4 16 0', role: 'ambient' },
    shadow(80, 184, 56),
  ],
  // A thin boy with a face like a rat, his nose in tint: chapter 2.
  'piers-polkiss': [
    {
      d: 'M58 52 L54 40 L64 42 L66 28 L78 32 L88 18 L96 28 L112 24 L112 38 L126 44 L118 54 L124 74 L112 70 L106 56 Q84 62 58 52 Z',
    },
    { d: 'M58 52 L56 62 Q46 80 24 86 Q30 94 50 96', role: 'accent' },
    { d: 'M50 96 L46 102 L54 107 L56 115 L66 122 L82 123 L102 112 L112 94' },
    {
      d: 'M96 72 Q102 56 116 66 Q122 82 104 92 Q96 92 97 82 M103 74 Q110 72 108 82',
    },
    { d: 'M62 68 L78 72 M66 92 L74 99' },
    { d: 'M74 42 L82 34 M96 46 L104 38', role: 'soft' },
    { d: 'M76 123 L75 146 M104 111 L106 146' },
    { d: 'M75 146 L54 154 L46 174 M106 146 L126 154 L132 174' },
    { d: 'M75 142 Q90 158 106 142 M72 148 Q90 166 109 148' },
    { d: 'M84 130 L83 140 M58 164 L56 174', role: 'soft' },
    shadow(88, 188, 42),
  ],
  // She stands at the Dursleys' open door on the morning of the trip to the
  // zoo: chapter 2. Her hair, her coat and her handbag, in tint, are ours.
  'mrs-polkiss': [
    { d: 'M30 176 V14 H118 V176 M38 176 V22 H110 V176' },
    {
      d: 'M118 14 L150 26 V186 L118 176 M125 34 L143 40 V88 L125 84 Z M125 100 L143 105 V160 L125 154 Z',
    },
    { d: 'M146 98 h0.01 M20 176 H130', role: 'soft' },
    {
      d: 'M58 62 Q52 32 74 30 Q98 30 94 62 Q88 66 84 60 L84 48 Q74 50 70 42 Q68 50 64 52 V60 Q62 66 58 62 Z',
    },
    { d: 'M64 58 Q66 72 75 74 Q84 70 85 60 M75 54 L73 62 L77 63' },
    { d: 'M70 73 V80 L76 90 L82 80 V72' },
    {
      d: 'M70 80 Q56 82 54 96 L50 124 M82 80 Q96 82 98 96 L100 112 L92 122 M62 100 L54 152 H98 L90 120 M76 90 V152',
    },
    { d: 'M68 152 V172 L60 176 H72 L74 152 M82 152 V172 L90 176 H79 L78 152' },
    {
      d: 'M40 136 H62 L65 158 H37 Z M44 136 Q46 122 51 122 Q56 122 58 136 M49 142 H53',
      role: 'accent',
    },
    { d: 'M80 104 h0.01 M80 118 h0.01 M80 132 h0.01', role: 'soft' },
    { d: 'M44 50 l8 -12 M44 64 l6 -9 M100 46 l6 -10', role: 'ambient' },
    shadow(84, 190, 58),
  ],
  // One of the photographs Mrs Figg shows Harry, its corners in tint:
  // chapter 2. The cat's coat is ours.
  'mr-tibbles': [
    { d: 'M22 34 L130 22 L142 148 L34 160 Z' },
    {
      d: 'M18 52 L20 32 L40 29 M112 21 L132 19 L134 40 M145 130 L146 151 L126 153 M52 161 L32 163 L30 142',
      role: 'accent',
    },
    {
      d: 'M44 82 L42 54 L56 66 Q64 63 72 64 L84 50 L87 78 Q86 94 68 98 Q50 97 44 82 Z',
    },
    {
      d: 'M86 72 Q118 70 126 98 Q132 124 120 130 L60 136 Q44 136 44 122 Q44 106 52 94',
    },
    { d: 'M120 130 Q108 118 88 122 Q72 126 74 134' },
    { d: 'M52 136 Q50 126 58 124 Q68 124 68 135' },
    { d: 'M62 82 L70 81 L66 86 Z M66 86 V90' },
    { d: 'M48 84 L34 82 M49 89 L35 92 M82 82 L96 78 M82 87 L96 88' },
    {
      d: 'M62 67 V74 M68 66 V73 M98 78 L96 90 M108 82 L105 95 M117 90 L113 102',
      role: 'soft',
    },
    { d: 'M102 42 l10 -8 M110 50 l12 -10', role: 'ambient' },
    shadow(84, 176, 54),
  ],
  // Big, like the rest of the gang, the folded arms in tint: chapter 3. The
  // flat crop is ours.
  'gordon': [
    { d: 'M54 52 Q46 18 80 18 Q114 18 108 52 L102 42 Q80 36 60 42 Z' },
    { d: 'M54 50 L50 72 Q48 98 66 102 H94 Q112 98 110 72 L108 50' },
    { d: 'M52 60 Q42 58 45 72 L51 78 M109 60 Q119 58 116 72 L110 78' },
    { d: 'M60 62 L76 65 M86 65 L101 62 M80 66 Q72 82 80 83 L87 82' },
    {
      d: 'M56 98 Q54 108 40 110 Q12 114 8 146 Q8 166 30 166 M106 98 Q108 108 122 110 Q150 114 154 146 Q154 166 130 166',
    },
    {
      d: 'M30 166 L98 154 Q112 150 110 140 Q104 132 92 136 L40 146 M130 166 L102 160 M118 142 L112 141 M84 137 L64 130 Q52 126 52 136 L56 142',
      role: 'accent',
    },
    { d: 'M62 104 Q80 118 98 104' },
    { d: 'M34 166 V177 M126 166 V177' },
    {
      d: 'M62 34 L60 30 M71 31 L70 26 M80 30 V25 M89 31 L90 26 M98 34 L100 30',
      role: 'soft',
    },
    { d: 'M58 88 L66 92 M102 88 L94 92', role: 'soft' },
    { d: 'M26 126 L22 140 M136 126 L140 140', role: 'ambient' },
    shadow(80, 188, 50),
  ],
  // Bent over the handlebars, in tint, of his bicycle: the gang rides about
  // Little Whinging in chapter 95. His hair and the shape of the bars are
  // ours.
  'malcolm': [
    {
      d: 'M50 62 Q40 30 66 20 Q96 6 112 30 Q122 44 112 64 Q108 46 94 42 Q70 48 58 44 Q54 52 50 62 Z',
    },
    { d: 'M50 62 Q48 92 68 100 H94 Q114 92 112 64' },
    { d: 'M50 66 Q40 64 43 78 L50 82 M112 66 Q122 64 119 78 L112 82' },
    { d: 'M58 62 L74 66 M88 66 L104 62 M81 68 L76 82 L85 84' },
    {
      d: 'M52 90 Q24 86 14 112 Q10 128 24 134 M110 90 Q138 86 148 112 Q152 128 138 134',
    },
    {
      d: 'M62 100 Q80 112 100 100 M40 108 Q44 120 38 132 M122 108 Q118 120 124 132',
    },
    {
      d: 'M80 122 H40 Q16 122 18 142 Q22 160 38 154 M80 122 H122 Q146 122 144 142 Q140 160 124 154 M74 116 H88 V130 H74 Z',
      role: 'accent',
    },
    {
      d: 'M20 134 Q28 126 36 132 L36 144 Q26 150 19 146 M142 134 Q134 126 126 132 L126 144 Q136 150 143 146',
    },
    { d: 'M76 130 L70 180 M86 130 L92 180 M74 150 Q81 142 88 150' },
    { d: 'M76 156 V182 M86 156 V182 M76 156 Q81 150 86 156', role: 'soft' },
    { d: 'M64 32 Q76 24 90 28 M62 84 L68 88', role: 'soft' },
    shadow(81, 190, 44),
  ],
  // A fist in the other hand, in tint: the gang likes to hunt Harry in
  // chapter 3. The long fringe is ours.
  'dennis': [
    {
      d: 'M44 78 Q34 34 70 24 Q112 14 122 54 L118 82 L108 70 L102 80 L92 68 L84 80 L74 68 L66 80 L56 70 Z',
    },
    { d: 'M44 78 Q42 106 62 112 H100 Q118 106 118 82' },
    { d: 'M84 84 Q76 98 86 99 M54 94 L62 98 M108 94 L100 98' },
    { d: 'M44 96 Q18 98 8 130 L4 174 M118 96 Q144 98 152 130 L156 174' },
    { d: 'M30 142 L28 174 M130 142 L132 174' },
    {
      d: 'M58 136 Q56 124 66 124 Q72 118 78 124 Q86 120 90 126 Q98 126 98 136 L96 152 Q82 160 64 152 Z M68 126 V136 M79 126 V137 M89 128 V137',
      role: 'accent',
    },
    {
      d: 'M30 142 L60 150 M98 148 Q112 138 118 146 Q112 162 92 164 Q72 166 62 156 M116 150 L130 144',
    },
    { d: 'M60 112 Q80 122 102 112' },
    {
      d: 'M58 54 Q62 38 78 34 M98 36 Q108 44 110 58 M76 50 L80 42',
      role: 'soft',
    },
    { d: 'M20 124 L16 140 M140 124 L144 140', role: 'ambient' },
    shadow(80, 188, 52),
  ],
  // The budgerigar that has learned to water-ski, its skis in tint, as the
  // evening news tells it: chapter 95.
  'bungy': [
    {
      d: 'M52 52 Q50 24 76 22 Q100 24 98 52 Q96 66 104 78 Q116 102 98 124 Q82 136 66 124 Q48 110 52 84 Q56 66 52 52',
    },
    { d: 'M54 40 Q38 38 40 60 Q50 60 54 50 M45 42 L48 46' },
    { d: 'M66 62 Q64 78 54 84 L24 78 M24 78 L20 70 M24 78 L18 84' },
    { d: 'M88 70 Q74 88 84 112 Q100 122 122 140 Q118 102 104 78' },
    { d: 'M98 122 L126 144 L114 145 L86 130' },
    { d: 'M68 126 L64 150 M84 130 L88 140' },
    {
      d: 'M20 138 Q10 144 20 150 L112 168 L114 162 L26 145 Q20 143 20 138 Z M52 130 Q42 136 52 141 L146 158 L147 152 L58 136 Q52 134 52 130 Z',
      role: 'accent',
    },
    { d: 'M20 74 L2 66', role: 'soft' },
    { d: 'M88 86 q6 5 12 0 M90 98 q7 5 14 0 M96 110 q6 4 12 0', role: 'soft' },
    {
      d: 'M72 28 q4 4 8 0 M84 34 q4 4 8 0 M60 68 h0.01 M70 70 h0.01',
      role: 'soft',
    },
    {
      d: 'M116 172 Q138 170 148 148 M128 176 Q150 172 156 156 M4 160 Q14 154 22 160',
    },
    {
      d: 'M2 176 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 M12 188 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0',
      role: 'ambient',
    },
  ],
  // She reports for the television news, the microphone in tint: chapter 95.
  // Her hair and jacket are ours.
  'mary-dorkins': [
    { d: 'M12 40 H148 V160 H12 Z' },
    { d: 'M24 50 H124 V150 H24 Z' },
    { d: 'M78 40 L56 12 M82 40 L108 10 M70 40 Q80 32 90 40' },
    {
      d: `${circle(136, 62, 5)} ${circle(136, 80, 5)} M131 100 H141 M131 108 H141 M131 116 H141`,
    },
    {
      d: 'M48 104 Q42 62 70 58 Q100 56 100 104 L90 106 L90 80 Q72 82 64 72 L58 84 L58 106 Z',
    },
    { d: 'M58 92 Q60 110 74 114 Q88 110 90 92 M75 88 L72 98 L77 99' },
    {
      d: 'M66 112 V122 L44 128 Q34 134 32 150 M82 112 V122 L104 128 Q112 134 114 150',
    },
    { d: 'M66 122 L74 138 L82 122' },
    {
      d: `${ellipse(96, 118, 6, 8)} M93 126 L90 146 M99 126 L97 146`,
      role: 'accent',
    },
    { d: 'M88 136 Q98 132 102 138 Q102 146 90 147', role: 'soft' },
    { d: 'M30 160 L24 176 M130 160 L136 176' },
    { d: 'M30 66 l10 -10 M30 78 l20 -20', role: 'ambient' },
    shadow(80, 184, 60),
  ],
  // A boy of ten, small and not afraid to answer back: chapter 95. The
  // plaster, in tint, is ours.
  'mark-evans': [
    {
      d: 'M52 66 L44 50 L54 50 L50 34 L64 38 L68 24 L80 34 L94 24 L94 38 L110 36 L104 50 L114 54 L106 68 L100 56 L90 62 L82 52 L70 62 L62 54 Z',
    },
    {
      d: 'M52 66 Q50 96 80 98 Q108 96 106 68 M52 70 Q43 68 46 79 L53 82 M106 70 Q115 68 112 79 L105 82',
    },
    { d: 'M60 68 L70 65 M86 66 L96 69 M79 70 L76 79 L82 80' },
    { d: 'M86 82 L97 76 L100 82 L89 88 Z M91 79 L94 85', role: 'accent' },
    { d: 'M72 98 V104 M88 98 V104 M68 104 Q80 112 92 104' },
    {
      d: 'M68 104 L54 110 L34 128 L54 140 M92 104 L106 110 L126 128 L106 140 M58 122 L50 128 L58 134 M102 122 L110 128 L102 134',
    },
    { d: 'M58 118 V144 H102 V118' },
    { d: 'M58 144 L56 162 H76 L80 150 L84 162 H104 L102 144' },
    { d: 'M62 162 V176 M71 162 V176 M89 162 V176 M98 162 V176' },
    {
      d: 'M71 176 H54 Q52 184 58 184 H72 Z M89 176 H106 Q108 184 102 184 H88 Z',
    },
    { d: 'M62 122 H98 M60 130 H100', role: 'soft' },
    shadow(80, 190, 40),
  ],
  // The man at the end of the street, in tint, on the night Mrs Figg walks
  // Harry home: chapter 96. The street, his coat
  // and his hat are ours.
  'mr-prentice': [
    { d: 'M4 178 L66 112 M156 178 L94 112' },
    {
      d: 'M68 84 H92 M73 84 L75 75 H85 L87 84 M73 86 Q73 97 80 97 Q87 97 87 86 M76 98 Q66 99 65 110 L63 132 H97 L95 110 Q94 99 84 98 M73 132 V146 M87 132 V146',
      role: 'accent',
    },
    {
      d: 'M130 158 V34 M136 164 V34 M126 34 H140 L144 20 H122 Z M124 20 L133 11 L142 20',
    },
    { d: 'M106 124 V66 M109 128 V66 M104 66 H111 L113 58 H102 Z' },
    { d: 'M4 96 L4 60 L24 42 L44 72 V104 M44 82 L54 70 L64 86 V112' },
    { d: 'M0 150 V126 Q14 118 20 124 Q32 112 40 116 Q52 106 60 112' },
    { d: 'M14 76 H26 V92 H14 Z M20 76 V92 M50 90 H56 V99 H50 Z', role: 'soft' },
    { d: 'M80 152 V156 M80 162 V168 M80 174 V184', role: 'soft' },
    { d: 'M116 30 L108 38 M118 44 L112 50 M150 30 L156 36', role: 'ambient' },
    { d: 'M58 146 H100', role: 'ambient', dashed: true },
    shadow(80, 190, 62),
  ],
  // Percy's screech owl with one of the many letters he sends, in tint:
  // chapter 20.
  'hermes': [
    {
      d: 'M56 54 L50 26 L68 38 Q80 34 92 38 L110 26 L104 54 Q104 74 80 76 Q56 74 56 54 Z',
    },
    { d: 'M76 54 L80 66 L84 54 Z M58 46 Q72 44 78 54 M102 46 Q88 44 82 54' },
    {
      d: 'M58 66 Q34 50 6 52 Q2 72 10 92 L20 88 L22 104 L34 98 L40 112 L52 104 M102 66 Q126 50 154 52 Q158 72 150 92 L140 88 L138 104 L126 98 L120 112 L108 104',
    },
    { d: 'M58 70 Q48 92 58 116 Q68 130 80 130 Q92 130 102 116 Q112 92 102 70' },
    {
      d: 'M20 62 L22 88 M36 62 L36 96 M50 68 L48 102 M140 62 L138 88 M124 62 L124 96 M110 68 L112 102',
      role: 'soft',
    },
    {
      d: 'M70 86 V94 M80 84 V94 M90 86 V94 M68 104 V112 M80 104 V114 M92 104 V112',
      role: 'soft',
    },
    { d: 'M66 124 L58 142 L80 136 L102 142 L94 124' },
    {
      d: 'M70 128 L70 148 M90 128 L90 148 M64 148 L70 144 L76 148 M84 148 L90 144 L96 148',
    },
    { d: 'M50 148 H110 V178 H50 Z M50 148 L80 166 L110 148', role: 'accent' },
    { d: 'M54 174 L68 162 M106 174 L92 162', role: 'soft' },
    shadow(80, 190, 40),
  ],
  // The tiny man in the violet top hat, in tint, who bows to Harry in a shop
  // in chapter 2, and the shooting stars over Kent: chapter 1.
  'dedalus-diggle': [
    {
      d: 'M50 84 L38 30 Q66 14 98 20 L96 76 M30 92 Q26 82 50 80 Q78 84 96 74 Q118 64 118 74 Q116 90 78 98 Q40 102 30 92 Z M48 72 Q74 76 96 66',
      role: 'accent',
    },
    { d: 'M40 31 Q68 34 97 21 M54 44 L58 62', role: 'soft' },
    { d: 'M52 99 Q52 124 74 130 Q98 126 102 92' },
    { d: 'M52 102 Q42 102 46 113 L54 117 M102 96 Q112 94 109 106 L100 112' },
    {
      d: 'M62 106 Q67 101 72 105 M84 103 Q89 98 95 101 M78 106 Q70 116 80 118 Q86 116 84 110',
    },
    { d: 'M62 126 L60 136 Q42 142 38 176 M90 124 L94 134 Q116 140 120 176' },
    {
      d: 'M60 136 L78 148 L94 134 M78 148 L66 156 V142 M78 148 L92 154 L90 138',
    },
    { d: 'M78 156 V176 M52 156 L50 176 M106 156 L108 176', role: 'soft' },
    {
      d: 'M136 46 L139 54 L147 55 L141 60 L143 68 L136 63 L129 68 L131 60 L125 55 L133 54 Z',
    },
    { d: 'M142 42 L152 22 M136 40 L142 24 M22 62 L30 46 M18 54 L24 40' },
    {
      d: 'M18 62 L20 66 L25 67 L21 70 L22 75 L18 72 L14 75 L15 70 L11 67 L16 66 Z',
    },
    shadow(80, 188, 46),
  ],
  // An old man, his silver hair, in tint: chapter 97. The beard and the stoop
  // are ours.
  'elphias-doge': [
    {
      d: 'M50 56 Q34 50 28 66 Q14 72 18 92 Q8 106 20 120 L30 114 L34 126 L48 108 M110 56 Q126 50 132 66 Q146 72 142 92 Q152 106 140 120 L130 114 L126 126 L112 108 M62 38 Q66 26 76 32 M82 31 Q92 24 98 38',
      role: 'accent',
    },
    { d: 'M50 88 L48 62 Q50 36 80 36 Q110 36 112 62 L110 88' },
    { d: 'M60 52 Q80 46 100 52 M64 60 Q80 55 96 60', role: 'soft' },
    { d: 'M54 74 Q62 64 72 72 M88 72 Q98 64 106 74' },
    { d: 'M78 74 Q66 94 80 97 Q92 95 84 78' },
    {
      d: 'M50 88 L58 112 L66 110 L70 134 L80 146 L90 134 L94 110 L102 112 L110 88',
    },
    { d: 'M62 102 Q72 94 80 102 Q88 94 98 102' },
    { d: 'M76 112 L78 134 M86 112 L84 130', role: 'soft' },
    { d: 'M56 112 Q20 122 14 174 M104 112 Q140 122 146 174' },
    { d: 'M48 118 L56 150 L72 174 M112 118 L104 150 L88 174' },
    { d: 'M58 84 L54 90 M102 84 L106 90', role: 'soft' },
    { d: 'M30 146 L26 166 M130 146 L134 166', role: 'ambient' },
    shadow(80, 188, 48),
  ],
  // A stately witch in her emerald shawl, in tint: chapter 97. The high
  // knot of hair is ours.
  'emmeline-vance': [
    { d: 'M66 26 Q58 8 78 4 Q100 4 94 24' },
    {
      d: 'M56 64 Q46 26 80 22 Q112 24 106 64 L100 48 Q82 46 74 34 Q68 48 58 52 Z',
    },
    { d: 'M57 56 L60 80 L72 98 H88 L101 80 L104 56' },
    { d: 'M64 60 Q70 55 76 59 M87 59 Q93 55 99 60 M81 62 L77 79 L84 80' },
    { d: 'M70 97 L68 124 M90 97 L92 124' },
    {
      d: 'M62 120 Q30 128 16 172 L52 166 L82 150 L110 172 L146 172 Q130 128 98 120 Q94 136 82 150 Q66 138 62 120 Z M82 150 L70 158',
      role: 'accent',
    },
    {
      d: 'M18 172 L15 181 M28 170 L26 179 M39 168 L38 177 M50 166 L51 176 M112 172 L110 181 M122 172 L122 181 M133 172 L134 181 M144 172 L147 181',
    },
    { d: 'M66 124 Q80 132 94 124' },
    {
      d: 'M52 134 Q40 146 36 162 M62 142 L50 158 M108 134 Q120 146 124 164 M100 144 L114 162',
      role: 'soft',
    },
    { d: 'M70 14 Q80 8 88 15 M64 40 Q68 30 78 28 M76 108 V118', role: 'soft' },
    shadow(80, 190, 50),
  ],
  // The square jaw, and the straw-coloured hair, in tint, as thick as
  // thatch: chapter 97.
  'sturgis-podmore': [
    {
      d: 'M34 86 L30 66 L26 88 L20 60 Q30 18 80 14 Q130 18 140 60 L134 88 L130 66 L126 86 L120 62 L114 74 L108 58 L100 72 L94 56 L86 70 L80 54 L72 70 L66 56 L58 72 L52 58 L46 74 L40 62 Z',
      role: 'accent',
    },
    { d: 'M42 76 L42 108 L54 130 H106 L118 108 V76' },
    { d: 'M52 80 L72 82 M88 82 L108 80 M80 82 L74 102 H86' },
    { d: 'M54 118 L62 112 M106 118 L98 112', role: 'soft' },
    { d: 'M58 130 V142 L24 150 L8 174 M102 130 V142 L136 150 L152 174' },
    { d: 'M58 142 L48 146 L60 164 L80 150 L100 164 L112 146 L102 142' },
    { d: 'M80 150 V174 M70 158 L68 174 M90 158 L92 174', role: 'soft' },
    {
      d: 'M78 18 L70 44 M64 22 L54 46 M92 20 L96 44 M108 26 L114 48 M48 30 L38 52 M122 36 L128 54',
      role: 'soft',
    },
    { d: 'M30 162 L24 174 M130 162 L136 174', role: 'ambient' },
    shadow(80, 188, 48),
  ],
  // Black hair and pink cheeks, in tint; she waves at Harry from beside the
  // toaster: chapter 97. The curls, her clothes
  // and the pose of her arm are ours.
  'hestia-jones': [
    {
      d: 'M36 88 Q22 82 30 68 Q20 54 34 46 Q32 28 50 30 Q58 14 74 24 Q92 14 100 30 Q116 32 112 48 Q124 58 114 70 Q122 84 108 88 L104 64 Q86 64 78 48 Q66 64 44 64 Z',
    },
    { d: 'M43 66 Q40 110 74 116 Q108 110 105 66' },
    { d: 'M52 74 Q58 69 65 73 M82 73 Q89 69 96 74 M74 76 L70 89 L77 91' },
    { d: `${circle(54, 93, 7)} ${circle(93, 93, 7)}`, role: 'accent' },
    { d: 'M62 114 L60 128 Q24 134 16 174 M86 114 L88 128 Q104 132 114 142' },
    { d: 'M60 128 L74 150 L88 128 M74 150 V174' },
    { d: 'M114 142 L126 112 L142 118 L134 160 Q128 174 110 168 L104 158' },
    {
      d: 'M126 112 L120 94 Q122 88 126 94 L130 102 L128 82 Q132 76 135 82 L137 100 L142 84 Q147 80 148 88 L146 104 L152 98 Q157 100 154 106 L142 118',
    },
    { d: 'M110 168 V176' },
    {
      d: 'M38 60 l8 -14 M48 54 l10 -20 M62 46 l8 -16 M86 48 l8 -18 M94 58 l10 -18 M106 64 l6 -10',
      role: 'ambient',
    },
    { d: 'M32 152 L28 172', role: 'ambient' },
    shadow(78, 188, 50),
  ],
  // A row of shabby London houses, one window broken, and Moody's note with
  // the address, in tint, its writing not to be read: chapter 97. The shape of
  // the houses is ours.
  'grimmauld-place': [
    { d: 'M6 152 V44 H154 V152 M2 44 H158 M6 52 H154 M80 52 V98' },
    {
      d: 'M18 44 V30 H32 V44 M128 44 V30 H142 V44 M72 44 V26 H88 V44 M76 26 V20 M84 26 V20',
    },
    {
      d: 'M16 62 H32 V84 H16 Z M50 62 H66 V84 H50 Z M94 62 H110 V84 H94 Z M128 62 H144 V84 H128 Z',
    },
    {
      d: 'M24 62 V84 M16 73 H32 M58 62 V84 M50 73 H66 M136 62 V84 M128 73 H144',
      role: 'soft',
    },
    { d: 'M94 68 L101 74 L98 84 M110 66 L103 72 L110 78' },
    {
      d: 'M14 152 V106 H32 V152 M128 152 V106 H146 V152 M10 152 H36 M124 152 H150',
    },
    {
      d: 'M28 130 h0.01 M132 130 h0.01 M18 112 H28 V122 H18 Z M132 112 H142 V122 H132 Z',
      role: 'soft',
    },
    { d: 'M46 104 L106 96 L116 162 L56 170 Z M98 97 L108 110', role: 'accent' },
    {
      d: 'M57 118 q5 -6 9 -1 t9 -1 t9 -1 t8 -1 M59 131 q5 -6 9 -1 t9 -1 t9 -1 t9 -1 t8 -1 M61 144 q5 -6 9 -1 t9 -1 t9 -1',
    },
    { d: 'M2 158 H50 M120 158 H158' },
    {
      d: 'M38 92 l6 8 M118 92 l-4 6 M70 92 l6 -6 M12 92 l6 6',
      role: 'ambient',
    },
    shadow(80, 184, 60),
  ],
  // A thief and his sack of stolen toads, in tint, one foot sticking out:
  // chapter 99. His cap and build are ours.
  'will': [
    {
      d: 'M44 50 Q42 30 68 26 Q92 26 94 44 L90 52 Q66 46 44 50 Z M44 50 Q28 52 24 60 Q36 62 52 55',
    },
    { d: 'M44 56 L40 68 L30 80 L40 84 L40 92 L48 104 L66 106 L84 94 L90 54' },
    { d: 'M76 66 Q86 60 86 72 Q84 82 76 80 M46 66 L56 68' },
    { d: 'M64 106 L62 116 M84 94 L88 110' },
    { d: 'M62 116 Q34 124 28 176 M88 110 Q104 118 108 136' },
    {
      d: 'M78 120 L90 106 Q94 92 104 86 Q132 74 148 98 Q160 124 144 146 Q126 160 106 146 Q94 134 96 118 L86 128 Z',
      role: 'accent',
    },
    {
      d: 'M42 150 Q54 132 72 126 Q76 116 84 118 Q90 124 86 130 L64 148 L58 176',
    },
    { d: 'M108 136 L112 176 M108 148 L110 150' },
    { d: 'M134 86 L130 74 L142 62 L136 54 M142 62 L144 50 M142 62 L153 57' },
    {
      d: 'M106 104 Q114 94 124 102 M124 118 Q134 108 142 120 M108 128 Q116 120 124 130 M98 112 L106 110',
      role: 'soft',
    },
    { d: 'M54 40 Q66 34 80 38 M56 92 L62 96', role: 'soft' },
    shadow(76, 188, 54),
  ],
  // The first owner of the toads, bent over the basket they were taken from,
  // in tint and empty: chapter 99. His wizard's hat, his nose and the basket
  // are ours.
  'warty-harris': [
    { d: 'M76 48 L90 26 L118 6 L116 26 L134 48' },
    { d: 'M58 62 Q62 50 76 48 Q106 38 134 47 Q152 46 154 54 Q116 54 58 62 Z' },
    {
      d: 'M80 60 L76 70 L58 88 Q62 94 74 92 L74 100 L84 112 L102 110 L118 96 L126 54',
    },
    { d: 'M108 70 Q120 64 118 78 Q114 88 106 84 M82 72 L94 74' },
    { d: 'M102 110 L102 122 M120 92 L126 112' },
    {
      d: 'M102 122 Q78 124 68 138 L50 128 M126 112 Q148 124 154 176 M102 122 Q112 124 126 112',
    },
    {
      d: 'M50 128 Q40 122 38 130 Q40 138 48 138 L70 154 Q84 158 94 146 L98 176',
    },
    {
      d: 'M8 132 Q8 124 32 122 M58 138 Q48 142 34 142 Q10 142 8 132 L14 174 Q34 184 54 174 L58 150',
      role: 'accent',
    },
    {
      d: 'M10 148 Q30 158 54 150 M12 162 Q32 172 55 163 M24 142 L27 178 M40 142 L40 178',
      role: 'soft',
    },
    {
      d: 'M58 178 Q58 160 72 154 Q84 152 84 162 Q82 178 66 182 Q60 182 58 178 Z M66 172 Q68 164 76 162',
    },
    { d: 'M88 42 L98 28 M90 96 L96 100', role: 'soft' },
    { d: 'M140 142 L146 170', role: 'ambient' },
    shadow(80, 190, 62),
  ],
  // She stands in the photograph Moody shows Harry: chapter 103. Her plait, in
  // tint, and her high collar are ours.
  'marlene-mckinnon': [
    {
      d: 'M46 84 Q34 26 78 20 Q122 22 116 82 L108 62 Q88 58 78 36 Q70 58 50 64 Z',
    },
    { d: 'M50 64 L52 90 L70 114 H88 L108 90 V62' },
    { d: 'M58 74 L72 71 M86 71 L100 74 M80 76 L76 93 L83 95' },
    {
      d: 'M114 78 Q128 84 120 98 Q108 92 114 78 M120 98 Q132 106 122 118 Q110 110 116 96 M122 118 Q132 126 122 138 Q110 130 117 115 M122 138 L128 154 L120 150 L114 156 L116 136 M114 138 H126',
      role: 'accent',
    },
    { d: 'M66 109 L54 104 L48 134 L78 158 L106 134 L100 106 L92 109' },
    { d: 'M66 109 L78 130 L92 109 M78 130 V158' },
    { d: 'M48 134 L22 146 L10 174 M110 136 L138 148 L150 174' },
    { d: 'M78 158 L70 174 M78 158 L88 174', role: 'soft' },
    { d: 'M54 52 Q58 34 74 28 M88 30 Q104 38 108 52', role: 'soft' },
    { d: 'M28 158 L24 174 M132 160 L136 174', role: 'ambient' },
    shadow(80, 188, 48),
  ],
  // The round, happy face beside Frank's in the photograph, and her short
  // hair, in tint: chapter 103. The cut of the hair is ours.
  'alice-longbottom': [
    {
      d: 'M34 88 Q24 46 52 32 Q80 14 110 32 Q138 48 126 88 L118 80 L114 64 Q100 66 92 58 Q74 68 48 64 L42 80 Z',
      role: 'accent',
    },
    { d: 'M42 78 Q34 128 80 132 Q126 128 118 78' },
    {
      d: 'M54 80 Q62 73 70 79 M90 79 Q98 73 106 80 M80 84 Q70 96 80 98 Q87 97 86 92',
    },
    { d: 'M48 100 Q56 92 64 101 M96 101 Q104 92 112 100', role: 'soft' },
    { d: 'M62 130 L60 140 Q26 144 14 174 M98 130 L100 140 Q134 144 146 174' },
    {
      d: 'M60 140 Q46 146 52 158 Q68 164 80 152 Q92 164 108 158 Q114 146 100 140',
    },
    { d: 'M80 152 V174' },
    {
      d: `${dots([
        [86, 162],
        [86, 170],
      ])} M58 50 Q62 38 78 34 M98 38 Q112 44 116 56`,
      role: 'soft',
    },
    { d: 'M30 156 L26 172 M130 156 L134 172', role: 'ambient' },
    shadow(80, 188, 46),
  ],
  // He lifts his glass, in tint, as some in the photograph do: chapter 103.
  // His dark curls are ours.
  'benjy-fenwick': [
    {
      d: 'M30 62 Q20 54 28 46 Q22 34 34 32 Q36 18 50 22 Q60 10 70 20 Q84 14 88 28 Q100 32 94 44 Q102 54 92 62 L88 50 Q76 52 70 44 Q58 54 40 48 Z',
    },
    { d: 'M36 54 L38 80 L54 102 H70 L88 80 V54' },
    { d: 'M44 62 L56 60 M68 60 L80 62 M63 64 L58 80 L65 82' },
    { d: 'M52 100 V112 L24 120 Q10 130 6 176 M74 98 L76 112 L96 118' },
    { d: 'M52 112 L64 134 L76 112 M64 134 V176' },
    {
      d: 'M96 118 L120 116 L126 86 L142 90 L138 128 Q134 138 118 138 L100 140 V176',
    },
    { d: 'M124 88 Q116 78 124 70 L140 68 Q148 76 143 90' },
    {
      d: 'M118 22 L122 44 Q126 52 134 52 Q142 52 146 44 L150 22 Z M134 52 V76 M124 78 H144',
      role: 'accent',
    },
    { d: 'M119 30 Q134 36 149 30', role: 'soft' },
    {
      d: 'M34 46 l8 -14 M46 44 l10 -18 M60 42 l10 -16 M76 44 l8 -12 M86 48 l6 -8',
      role: 'ambient',
    },
    { d: 'M20 142 L16 172 M88 134 V172', role: 'ambient' },
    shadow(76, 188, 54),
  ],
  // The great wizard of the photograph: chapter 103. His broad beard, in tint,
  // his swept-back hair and his high collar are ours.
  'edgar-bones': [
    {
      d: 'M52 72 L40 60 L46 54 L40 40 L50 38 Q52 20 72 20 Q94 8 110 26 L108 32 Q122 40 114 54 L120 60 L108 72 L104 46 Q88 48 80 36 Q72 46 56 46 Z',
    },
    { d: 'M56 48 L52 84 M104 48 L108 84' },
    { d: 'M60 64 L74 68 M86 68 L100 64 M80 68 L74 86 H86' },
    {
      d: 'M50 74 L46 104 L36 128 L50 126 L54 146 L68 142 L80 162 L92 142 L106 146 L110 126 L124 128 L114 104 L110 74 L102 92 Q90 86 80 94 Q70 86 58 92 Z',
      role: 'accent',
    },
    {
      d: 'M62 108 L60 128 M74 108 L75 138 M86 108 L85 138 M98 108 L100 128',
      role: 'soft',
    },
    { d: 'M40 118 L26 96 L18 132 L28 150 M120 118 L134 96 L142 132 L132 150' },
    { d: 'M20 140 Q8 150 4 176 M140 140 Q152 150 156 176' },
    { d: 'M28 150 L66 176 M132 150 L94 176' },
    { d: 'M70 28 Q60 30 58 38 M88 24 Q100 28 102 38', role: 'soft' },
    {
      d: 'M27 110 L25 130 M33 118 L31 138 M133 110 L135 130 M127 118 L129 138',
      role: 'ambient',
    },
    shadow(80, 188, 50),
  ],
  // He stands in the photograph Moody shows Harry: chapter 103. The side view,
  // the tied hair, the pointed beard and the cloak's clasp, in tint, are ours.
  'caradoc-dearborn': [
    {
      d: 'M102 42 Q92 16 64 20 Q34 26 38 62 Q28 76 36 84 Q48 82 54 74 L62 62 Q70 48 102 42 Z',
    },
    { d: 'M36 84 Q16 96 22 120 L12 132 Q34 130 40 108 Q42 94 40 84' },
    { d: 'M102 42 L104 58 L120 78 L108 82 L108 90' },
    {
      d: 'M108 92 L94 87 Q84 92 78 82 L69 84 Q68 104 86 114 L108 130 L114 110 Z',
    },
    { d: 'M62 66 Q52 62 54 76 Q58 86 66 82 M88 60 L102 60' },
    { d: 'M62 84 L58 128 M88 116 L90 132' },
    { d: 'M58 124 Q30 132 20 174 M90 130 Q124 138 134 174' },
    { d: 'M50 128 Q70 146 98 134 L104 144 Q72 160 42 138 Z' },
    { d: `${circle(78, 148, 9)} M78 142 V154 M72 148 H84`, role: 'accent' },
    { d: 'M76 157 L68 176 M84 156 L94 176', role: 'soft' },
    {
      d: 'M48 40 Q60 28 80 30 M50 52 Q60 42 76 40 M84 102 L94 112 M96 98 L104 112 M30 104 L28 116',
      role: 'soft',
    },
    { d: 'M38 152 L34 172 M114 152 L120 172', role: 'ambient' },
    shadow(78, 188, 50),
  ],
  // He fought like a hero beside his brother, his wand alight, in tint:
  // chapter 103. The beard and the stance are ours.
  'gideon-prewett': [
    {
      d: 'M28 66 L24 46 L34 46 L34 28 L48 30 L58 16 L68 26 L84 20 L88 34 L102 38 L96 50 L100 66 L90 52 Q62 56 42 48 Z',
    },
    {
      d: 'M34 58 L28 72 L32 84 L26 92 L36 102 L36 114 L50 116 L62 128 L74 116 L90 114 L90 102 L100 92 L94 84 L98 72 L92 58',
    },
    { d: 'M44 64 L58 67 M68 67 L82 64 M63 68 Q54 84 63 86 Q70 84 68 78' },
    { d: 'M38 84 L46 96 Q56 88 63 95 Q70 88 80 96 L88 84' },
    { d: 'M52 106 L56 114 M63 104 V116 M74 106 L70 114', role: 'soft' },
    { d: 'M40 116 Q12 124 6 174 M88 114 Q104 118 112 128' },
    { d: 'M62 128 V174 M46 118 L54 174', role: 'soft' },
    { d: 'M112 128 L122 110 L138 118 L132 148 Q126 164 104 160 V174' },
    { d: 'M122 110 Q116 100 124 94 L138 96 Q144 106 138 118 M124 102 H140' },
    { d: 'M130 94 L134 40 M135 95 L134 40 M130 120 L129 128' },
    {
      d: 'M134 34 L137 22 L134 8 L131 22 Z M142 34 L154 26 M143 42 L156 46 M126 34 L114 26 M125 42 L112 46',
      role: 'accent',
    },
    { d: 'M20 142 L16 170', role: 'ambient' },
    shadow(74, 188, 56),
  ],
  // Gideon's brother, in the middle of a duel, the end of his spell in tint:
  // chapter 103. The tied-back hair and the stance are ours.
  'fabian-prewett': [
    {
      d: 'M58 58 Q44 34 64 22 Q86 12 98 32 L96 42 Q82 36 76 46 L72 58 L64 54 Z',
    },
    { d: 'M58 54 Q40 52 34 40 M58 58 Q38 62 26 54' },
    { d: 'M96 42 L97 52 L108 64 L99 67 L98 78 L84 86 L72 78 L66 66' },
    { d: 'M72 58 Q64 56 66 66 Q70 70 74 66 M86 50 L96 51' },
    { d: 'M70 76 L66 90 M86 86 L86 94' },
    { d: 'M66 90 L90 94 L128 84 L132 96 L98 116 L92 134' },
    { d: 'M66 90 Q48 92 38 104 L16 118 L22 128 L52 120 L54 134' },
    {
      d: 'M128 84 L138 80 Q144 84 142 92 L132 96 M16 118 L8 122 Q6 130 12 132 L22 128',
    },
    { d: 'M138 84 L152 74' },
    {
      d: 'M54 134 Q44 156 10 170 L24 178 H62 L74 156 L92 178 H132 Q108 158 92 134',
    },
    {
      d: 'M148 64 L150 50 L153 64 M138 66 L130 54 M156 82 L158 94 M144 62 L138 42',
      role: 'accent',
    },
    {
      d: 'M54 134 Q74 140 92 134 M76 104 L74 124 M52 152 L40 170 M94 152 L108 170 M68 28 Q76 24 84 26',
      role: 'soft',
    },
    shadow(74, 188, 56),
  ],
  // She stands in the photograph Moody shows Harry: chapter 103. Her cloud of
  // black hair and its band, in tint, are ours.
  'dorcas-meadowes': [
    {
      d: 'M46 106 Q28 110 26 94 Q8 90 14 72 Q4 54 20 46 Q20 26 40 26 Q50 8 68 14 Q82 4 96 14 Q114 10 122 28 Q142 28 140 48 Q156 58 146 74 Q150 92 134 96 Q130 110 114 106',
    },
    { d: 'M44 58 Q80 32 116 58 L118 70 Q80 44 42 70 Z', role: 'accent' },
    { d: 'M44 69 L48 96 L66 120 L80 126 L94 120 L112 96 L116 69' },
    {
      d: 'M56 78 Q64 72 72 77 M88 77 Q96 72 104 78 M80 80 L75 98 Q80 102 87 98',
    },
    { d: 'M68 121 L67 138 M92 121 L93 138' },
    { d: 'M67 138 Q32 142 18 174 M93 138 Q128 142 142 174' },
    { d: 'M60 139 Q80 168 100 139 M52 142 Q80 182 108 142' },
    { d: `${circle(45, 112, 4)} ${circle(115, 112, 4)}` },
    {
      d: 'M24 82 l10 -16 M22 62 l12 -20 M36 92 l6 -10 M40 46 l12 -22 M58 38 l10 -18 M78 34 l10 -18 M96 38 l10 -18 M112 46 l10 -14 M124 62 l10 -16 M124 84 l12 -18',
      role: 'ambient',
    },
    { d: 'M34 158 L28 172 M126 158 L132 172', role: 'ambient' },
    shadow(80, 188, 46),
  ],
} satisfies Record<string, Stroke[]>

/**
 * The house pushes the two beside it apart as it comes out between them, its
 * battered door, in tint, at the top of worn steps: chapter 98 and the fifth
 * film. The number of floors is ours.
 */
const HOUSE_APPEARS: Stroke[] = [
  { d: 'M52 168 V30 L56 22 H104 L108 30 V168' },
  { d: 'M48 30 H112 M52 38 H108 M62 22 V10 H70 V22 M90 22 V10 H98 V22' },
  {
    d: 'M66 158 V118 Q80 104 94 118 V158 Z M73 124 H87 V136 H73 Z M73 143 H87 V152 H73 Z',
    role: 'accent',
  },
  { d: 'M64 158 H96 M60 164 H100 M56 170 H104 M52 176 H108' },
  { d: 'M60 48 H74 V70 H60 Z M86 48 H100 V70 H86 Z M67 48 V70 M93 48 V70' },
  { d: 'M60 80 H74 V102 H60 Z M86 80 H100 V102 H86 Z M67 80 V102 M93 80 V102' },
  { d: 'M40 176 L34 46 L2 52 M6 176 L2 120 M34 46 L30 38 L2 43' },
  { d: 'M120 176 L126 46 L158 52 M154 176 L158 120 M126 46 L130 38 L158 43' },
  {
    d: 'M10 66 L24 64 L26 86 L11 88 Z M12 104 L27 102 L29 126 L13 128 Z M150 66 L136 64 L134 86 L149 88 Z M148 104 L133 102 L131 126 L147 128 Z',
    role: 'soft',
  },
  {
    d: 'M44 72 L40 74 M46 100 L42 102 M47 130 L43 132 M116 72 L120 74 M114 100 L118 102 M113 130 L117 132',
    role: 'ambient',
  },
  shadow(80, 186, 66),
]

/**
 * His empty chair, his cloak over its back, in tint, and the prints of a dog
 * that stop beside it: chapter 129 and the fifth film. The composition is
 * ours.
 */
const EMPTY_CHAIR: Stroke[] = [
  {
    d: 'M44 36 V22 Q49 12 54 22 V30 M106 30 V22 Q111 12 116 22 V36 M54 28 Q80 18 106 28',
  },
  {
    d: 'M62 30 Q40 32 34 44 L28 108 Q38 102 46 110 Q58 118 68 110 Q80 102 92 110 Q104 118 114 109 Q120 104 126 112 L140 146 Q146 120 126 44 Q120 32 98 30 L80 54 Z',
    role: 'accent',
  },
  { d: 'M62 30 L54 42 L68 56 L80 54 L92 56 L106 42 L98 30' },
  {
    d: 'M50 58 L46 98 M68 66 L66 98 M92 66 L94 98 M110 58 L116 96',
    role: 'soft',
  },
  { d: 'M46 116 L36 128 H124 L118 116' },
  {
    d: 'M36 128 V164 H43 V136 M117 136 V164 H124 V128 M36 136 H124 M52 136 V158 M108 136 V158',
  },
  { d: 'M43 150 H117', role: 'soft' },
  {
    d: 'M12 184 q5 -7 10 0 q-5 5 -10 0 M50 180 q5 -7 10 0 q-5 5 -10 0 M84 186 q5 -7 10 0 q-5 5 -10 0',
    role: 'soft',
  },
  {
    d: dots([
      [11, 177],
      [17, 174],
      [23, 177],
      [49, 173],
      [55, 170],
      [61, 173],
      [83, 179],
      [89, 176],
      [95, 179],
    ]),
  },
  shadow(80, 194, 58),
]

/** Their later stages, and those of earlier people this story changes. */
export const PHOENIX_ORDER_STAGES: Redrawings = {
  // Harry thinks of the address, and the house appears.
  'grimmauld-place': [
    { ...NOT_SHOWN, chapter: 98, film: 5, value: HOUSE_APPEARS },
  ],
  // He dies at the Ministry, after the stage of the third story.
  'sirius-black': [
    ...(AZKABAN_WORLD_STAGES['sirius-black'] ?? []),
    { ...NOT_SHOWN, chapter: 129, film: 5, value: EMPTY_CHAIR },
  ],
}
