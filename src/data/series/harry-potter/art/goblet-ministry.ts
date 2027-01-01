import type { Redrawings } from '~/data/art/stroke'
import { NOT_SHOWN } from '~/data/series/harry-potter/records/saga'
import { circle, shadow, star } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/** Ludo Bagman's round schoolboy face, short hair and squashed nose. */
const BAGMAN_HEAD: Stroke[] = [
  {
    d: 'M40 76L33 62L41 59L36 46L49 46L50 31L62 37L70 23L80 34L92 22L98 35L111 30L112 45L124 46L119 60L127 64L120 76L111 58Q80 49 50 58Z',
  },
  {
    d: 'M40 76Q32 112 56 127Q80 138 104 127Q128 112 120 76M39 84Q27 80 30 94Q33 103 41 100M121 84Q133 80 130 94Q127 103 119 100',
  },
  { d: 'M75 74L71 84L82 87L74 93Q63 99 71 106H90Q98 99 87 93L89 89' },
  {
    d: 'M52 75Q60 66 69 72M92 72Q101 66 109 75M46 102Q52 95 60 101M100 101Q108 95 114 102M76 30L74 38M98 40L95 47',
    role: 'soft',
  },
]

/**
 * The fourth story's Ministry and press (#2789), from the book as the Harry
 * Potter Wiki gives it. No frame of a film or of the show was viewed. A
 * chapter is the site's: book 4 starts at 58.
 */
export const GOBLET_MINISTRY_DRAWINGS = {
  // A roll of parchment under a big ribboned seal, in tint, and the owl that
  // brings it: Hagrid says that the Minister sends Dumbledore owls every
  // morning, chapter 5. The roll and its seal are ours.
  'ministry-of-magic': [
    {
      d: 'M30 46H130Q142 48 142 57Q142 67 130 68H30Q18 67 18 57Q18 48 30 46ZM130 46Q121 48 121 57Q121 67 130 68M130 53Q135 56 132 61',
    },
    { d: 'M32 68V154M128 68V154' },
    {
      d: 'M58 154H30Q20 155 20 164Q20 173 30 174H54M102 154H130Q140 155 140 164Q140 173 130 174H106M130 154Q122 156 122 164Q122 172 130 174',
    },
    { d: 'M44 80H116M44 90H108M44 100H56M104 100H116', role: 'soft' },
    {
      d: `M80 94L87 100L96 98L99 107L107 112L104 120L107 128L99 133L96 142L87 140L80 146L73 140L64 142L61 133L53 128L56 120L53 112L61 107L64 98L73 100Z ${circle(80, 120, 15)} ${star(80, 120, 10, 4.5)} M66 143L56 182L67 176L74 186L80 150L86 186L93 176L104 182L94 143`,
      role: 'accent',
    },
    {
      d: 'M40 116L36 126M40 130L36 140M124 116L120 126M124 130L120 140',
      role: 'ambient',
    },
    {
      d: 'M90 18Q86 10 89 4L95 8H103L109 4Q112 10 108 18Q114 30 106 41H92Q84 30 90 18Z',
    },
    { d: 'M90 13L99 17L108 13M99 17L97 20L99 24L101 20Z' },
    { d: 'M91 23Q89 32 94 39M107 23Q109 32 104 39M95 41V46M103 41V46' },
    { d: 'M96 30L99 33L102 30', role: 'soft' },
    shadow(80, 191, 54),
  ],
  // A plump witch with her arms crossed and a sulky brow, her hat band in
  // tint. Chapter 58 tells of her; her looks are in the book's later chapters.
  // The hat and the hair are ours.
  'bertha-jorkins': [
    { d: 'M52 50L64 20L88 7L84 20L96 27L108 50' },
    { d: 'M49 57L52 48Q80 39 108 48L111 57Q80 47 49 57Z', role: 'accent' },
    { d: 'M49 56C18 60 22 73 50 69Q80 62 110 69C138 73 142 60 111 56' },
    {
      d: 'M50 69Q36 99 56 112Q80 124 104 112Q124 99 110 69M62 116Q80 129 98 116',
    },
    {
      d: 'M46 70Q28 76 35 90Q24 100 36 109Q42 119 56 113M114 70Q132 76 125 90Q136 100 124 109Q118 119 104 113',
    },
    { d: 'M55 79L73 86M105 79L87 86M80 84Q71 99 84 99' },
    { d: 'M54 97Q60 103 67 99M93 99Q100 103 106 97', role: 'soft' },
    {
      d: 'M60 118Q28 122 16 152Q14 168 30 170L92 160L104 150L96 143L88 149L50 152M100 118Q132 122 144 152Q146 168 130 170L98 165M104 150L118 153M50 153L42 146L36 152L42 160',
    },
    { d: 'M38 138L34 150M122 138L126 150M66 126L80 142L94 126', role: 'soft' },
    shadow(80, 186, 50),
  ],
  // The ruled parting and the narrow toothbrush moustache in tint, over a
  // crisp suit and tie. Percy talks about him in chapter 62; he comes in
  // chapter 64.
  'barty-crouch': [
    {
      d: 'M48 72L44 47Q46 25 66 20L98 20Q116 26 116 48L112 72L107 51L67 44L53 52Z',
    },
    {
      d: 'M67 44L66 20M70 98H91M71 98V107M75 98V108M79 98V108M83 98V108M87 98V108M90.5 98V107',
      role: 'accent',
    },
    {
      d: 'M48 70L51 108L66 130H94L109 108L112 70M48 74Q39 70 41 84L50 95M112 74Q121 70 119 84L110 95',
    },
    { d: 'M55 68H72M88 68H105M80 70L75 91L86 92' },
    {
      d: 'M56 27L53 42M61 24L60 42M76 24L79 40M86 24L92 42M96 25L103 43M57 92L62 106M103 92L98 106',
      role: 'soft',
    },
    {
      d: 'M66 130V137L80 150L94 137V130M66 137L58 142L66 158L80 150L94 158L102 142L94 137',
    },
    { d: 'M58 142L24 150L14 176M102 142L136 150L146 176' },
    { d: 'M75 152L80 149L85 152L83 159L88 176M75 152L77 159L72 176' },
    { d: 'M58 142L50 160L66 176M102 142L110 160L94 176M114 162H126L124 167' },
    shadow(80, 188, 46),
  ],
  // The round face, the short hair and the squashed nose, and in tint the
  // tickets he got the Weasleys: chapter 62. The jacket and the tickets' look
  // are ours.
  'ludo-bagman': [
    ...BAGMAN_HEAD,
    {
      d: 'M58 128L54 138L22 148L10 176M102 128L106 138L124 143M54 138L78 156L106 138',
    },
    {
      d: 'M96 160L86 128L102 123L112 155M104 126L122 122L126 156M122 128L139 132L130 160M94 136L98 135M110 133L118 132',
      role: 'accent',
    },
    {
      d: 'M90 176L92 160Q98 152 104 160Q110 152 116 159Q124 153 128 161Q138 158 136 168L132 176',
    },
    { d: 'M34 158L30 174M62 152L66 174M104 162V168M116 162V168', role: 'soft' },
    shadow(80, 188, 46),
  ],
  // The lawnmower that got him into trouble, off the ground, the powers in
  // tint: chapter 62. Its make and the sparks are ours.
  'otto-bagman': [
    { d: 'M30 106L44 82H104L122 104L118 126H36Z' },
    { d: 'M30 106H122M44 82L40 106', role: 'soft' },
    { d: 'M54 82V62H90V82M50 62H94V54H50ZM66 54V46H78V54' },
    { d: 'M60 68H84M60 74H84', role: 'soft' },
    { d: `${circle(44, 126, 15)} ${circle(44, 126, 5)}` },
    { d: `${circle(108, 126, 18)} ${circle(108, 126, 6)}` },
    { d: 'M102 82L134 26L150 22M112 92L142 34L150 30M150 20V32M122 64L130 70' },
    {
      d: `${star(26, 50, 12, 5)} M104 40L96 30L104 28L97 16M14 82L24 90L16 94L26 102M44 28L48 36M52 22L50 34`,
      role: 'accent',
    },
    {
      d: 'M62 138L56 150M74 136V150M86 138L90 152M68 154L64 160M82 156L86 162',
    },
    {
      d: 'M14 176L18 164L22 176L28 166L32 176L38 162L42 176M58 176L62 169L66 176L72 168L76 176M94 176L100 163L104 176L112 166L116 176L124 162L128 176L136 166L140 176',
      role: 'ambient',
    },
    shadow(80, 184, 60),
  ],
  // His scrubby beard in tint, and the old boot he holds up on the hill:
  // chapter 63.
  'amos-diggory': [
    {
      d: 'M30 68L27 42Q32 20 58 19Q86 12 98 38L97 68L89 46L66 42L50 48L38 44Z',
    },
    {
      d: 'M30 66L32 90M97 66L95 90M30 70Q20 68 24 82L32 90M97 70Q106 68 103 82L95 90',
    },
    {
      d: 'M31 82L42 98L54 94Q64 88 74 94L86 98L96 82L99 96L93 100L97 110L88 112L90 123L80 122L76 133L66 127L56 133L52 123L41 124L42 112L32 111L36 101L29 97Z',
      role: 'accent',
    },
    { d: 'M40 62L56 66M88 62L72 66M64 66L57 85Q64 90 71 85' },
    {
      d: 'M44 106L48 113M58 104L60 112M71 104L69 112M84 106L80 113M37 76L44 80M90 76L84 80M44 33Q60 24 76 30',
      role: 'soft',
    },
    {
      d: 'M46 126L42 138L16 146L6 176M82 126L88 138L104 144M42 138L64 160L88 138',
    },
    { d: 'M110 52Q122 44 136 50L138 78Q156 80 158 96V106H110Z' },
    {
      d: 'M110 98H158M126 60L136 58M127 68L137 66M128 76L138 74M110 106V113H124L128 106M114 52L110 42L120 47',
      role: 'soft',
    },
    {
      d: 'M118 114V124Q110 130 114 142L104 176M134 107V126Q138 138 132 146L128 176M124 114V126',
    },
    shadow(76, 188, 52),
  ],
  // The poncho in tint and the kilt he wears to pass for a Muggle: chapter
  // 64. The hair and the list at his side are ours.
  'basil': [
    { d: 'M62 42L58 26Q62 10 80 11Q100 10 102 28L98 42L94 28Q80 24 66 30Z' },
    {
      d: 'M62 40L65 54L75 64H86L95 54L98 40M67 41L75 43M93 41L85 43M80 43L77 53L83 54',
    },
    { d: 'M68 48L75 50M85 50L92 48', role: 'soft' },
    {
      d: 'M70 62L80 74L90 62L106 72L142 118L80 142L18 118L54 72ZM38 92L50 100L58 94L70 106L80 98L90 106L102 94L110 100L122 92M26 108L40 114L50 108L66 122L80 114L94 122L110 108L120 114L134 108',
      role: 'accent',
    },
    {
      d: 'M24 120L21 128M36 125L33 133M48 130L46 138M60 134L58 142M72 139L71 146M88 139L89 146M100 134L102 142M112 130L114 138M124 125L127 133M136 120L139 128',
    },
    { d: 'M54 142L46 168H114L106 142' },
    { d: 'M64 146L59 168M80 148V168M96 146L101 168M50 156H110', role: 'soft' },
    { d: 'M62 168V184H74V168M86 168V184H98V168M62 175H74M86 175H98' },
    { d: 'M118 138L124 170H152L145 131M126 136L146 130' },
    { d: 'M128 146H142M129 153H144M131 160H142', role: 'soft' },
    shadow(80, 190, 46),
  ],
  // He deals with the goblins, so one stands beside him, in tint: chapter 64.
  // His hat, his face and the goblin are ours.
  'cuthbert-mockridge': [
    {
      d: 'M32 56L44 20L70 8L66 22L92 54M22 58Q58 44 104 56Q106 66 62 62Q24 68 22 58Z',
    },
    {
      d: 'M36 65L39 94L54 112H70L86 94L90 64M35 67Q24 76 32 90L39 94M91 66Q100 74 94 86L88 92',
    },
    { d: 'M44 74Q51 69 58 74M70 74Q77 69 84 74M65 76L60 92L70 93' },
    { d: 'M42 47Q60 40 84 47M49 101L56 98M80 100L73 98', role: 'soft' },
    {
      d: 'M52 111L48 124L18 136L8 176M72 111L76 122L84 125M48 124L62 142L76 122M62 142V176',
    },
    {
      d: 'M104 120Q102 92 122 92Q142 92 140 120L134 138L122 146L110 138ZM104 112L84 102L91 124L107 130M140 112L158 102L153 124L137 130',
      role: 'accent',
    },
    { d: 'M109 116L117 119M135 116L127 119M122 118L117 131L122 136L127 131Z' },
    {
      d: 'M113 144L108 152L94 160L90 178M131 144L136 152L150 160L154 178M108 152L122 166L136 152',
    },
    { d: 'M28 144L24 174M38 140L36 174M114 101Q122 97 130 101', role: 'soft' },
    shadow(80, 188, 52),
  ],
  // His horns, in tint: chapter 64. The thin face, the side hair and the
  // robes are ours.
  'gilbert-wimple': [
    {
      d: 'M58 50Q22 54 18 14Q34 34 66 36ZM102 50Q138 54 142 14Q126 34 94 36ZM34 47L42 36M26 38L33 29M126 47L118 36M134 38L127 29',
      role: 'accent',
    },
    { d: 'M66 36Q80 28 94 36M58 50L54 70M102 50L106 70' },
    {
      d: 'M54 68Q40 62 44 78L36 84L46 88L42 98L56 96M106 68Q120 62 116 78L124 84L114 88L118 98L104 96',
    },
    { d: 'M55 92L60 114L74 132H86L100 114L105 92' },
    { d: 'M62 74L74 70M98 74L86 70M80 74L72 98L84 100' },
    {
      d: 'M64 58Q80 52 96 58M68 64Q80 60 92 64M64 102L70 114M96 102L90 114',
      role: 'soft',
    },
    { d: 'M70 128L66 142L34 150L22 176M90 128L94 142L126 150L138 176' },
    {
      d: 'M66 142Q62 130 56 138L52 150L80 172L108 150L104 138Q98 130 94 142L80 158Z',
    },
    shadow(80, 188, 46),
  ],
  // His wand at work and a memory leaving in tint: chapter 64. What the
  // memory looks like, the hat and the face are ours.
  'arnold-peasegood': [
    {
      d: 'M52 60Q50 26 84 26Q114 28 112 60M44 62Q82 48 122 62Q126 70 82 68Q40 72 44 62Z',
    },
    {
      d: 'M53 70L56 104L72 124H92L108 104L112 70M53 76Q44 74 47 88L55 94M112 76Q121 74 118 88L110 94',
    },
    { d: 'M60 80L75 78M90 78L105 80M83 80L90 98L80 100' },
    { d: 'M57 54Q82 46 108 54M64 110L70 104M100 110L95 104', role: 'soft' },
    {
      d: 'M72 122L68 134L50 140M92 122L98 134L134 146L146 176M68 134L84 156L98 134M84 156V176',
    },
    { d: 'M30 74L26 72L36 138L42 137Z' },
    {
      d: 'M26 138Q22 130 32 128L46 126Q54 130 50 140L54 176M26 138L28 148L16 176M29 135L48 133M30 142L49 140',
    },
    {
      d: 'M28 64Q8 58 14 40Q22 26 34 36Q42 46 30 50Q22 48 26 42M34 30Q34 12 56 12M12 28Q12 16 22 14',
      role: 'accent',
    },
    shadow(80, 188, 52),
  ],
  // A hood, and a finger raised for silence, in tint: his work is secret,
  // chapter 64. The hood, the face and the gesture are ours.
  'bode': [
    { d: 'M36 130Q22 92 34 56Q46 16 84 12Q122 20 128 62Q134 98 122 130' },
    { d: 'M50 122Q40 88 50 62Q60 38 82 36Q104 40 110 64Q118 92 108 122' },
    { d: 'M52 62Q80 50 109 62M51 96L62 118L72 128M109 96L100 116L92 126' },
    { d: 'M58 74L73 78M103 74L88 78M81 76L76 92L87 93' },
    {
      d: 'M76 136V106Q76 100 81 100Q86 100 86 106V130Q92 126 95 132Q101 130 102 137Q108 137 107 144L104 160L98 170H76L66 154L62 142Q66 136 71 142L76 148Z',
      role: 'accent',
    },
    { d: 'M86 130V142M95 133V144M102 138L101 146M77 106H84', role: 'soft' },
    { d: 'M74 170L70 180M100 170L104 180M70 174H106' },
    {
      d: 'M36 130L18 146L8 180M122 130L142 146L152 180M36 130L60 150M122 130L107 146',
    },
    {
      d: 'M44 46Q56 24 80 22M118 52Q122 70 121 86M30 152L26 176M130 152L134 176',
      role: 'soft',
    },
    {
      d: 'M42 104L48 94M42 116L49 106M112 104L118 94M111 116L117 106',
      role: 'ambient',
    },
    shadow(80, 189, 54),
  ],
  // His back, hat and all, since nobody knows what he does: chapter 64. The
  // hat is ours, and so is the case with its lock in tint.
  'croaker': [
    {
      d: 'M48 62L58 26L82 14L78 28L100 60M34 66Q74 46 116 64Q122 76 76 72Q32 78 34 66Z',
    },
    {
      d: 'M52 76L54 94M100 74L97 94M52 78Q44 78 47 90L54 94M100 77Q108 78 104 90L97 94',
    },
    {
      d: 'M58 76L60 92M68 75L69 96M78 75V96M88 75L86 92M56 54Q76 46 96 54',
      role: 'soft',
    },
    {
      d: 'M54 92L48 104Q76 92 104 104L97 92M48 104L42 120Q76 106 110 120L104 104',
    },
    { d: 'M42 118Q22 126 18 178M110 118Q128 124 134 140M18 178H84' },
    { d: 'M76 116V178M52 124L44 174M98 124L100 136', role: 'soft' },
    { d: 'M88 142H150V180H88ZM106 142V132H132V142' },
    {
      d: `M112 154H126V168H112ZM115 154V149Q119 144 123 149V154 ${circle(119, 160, 1.5)}`,
      role: 'accent',
    },
    { d: 'M92 176L100 164M26 174L34 154M134 176L144 162', role: 'ambient' },
    shadow(82, 188, 60),
  ],
  // A carpet on his shoulder, its pattern in tint: chapter 64. His angry
  // brow is Mr Crouch's word for him; the rest of his looks are ours.
  'ali-bashir': [
    {
      d: 'M38 66Q34 36 56 30Q80 20 98 38Q104 48 100 66L94 52Q70 56 54 46L44 54Z',
    },
    { d: 'M38 64L42 96L58 118H80L96 96L100 64M38 68Q28 66 32 80L40 88' },
    { d: 'M46 68L64 75M92 68L76 75M70 76L64 94L74 96' },
    { d: 'M48 98L54 106M90 98L84 106M52 38Q70 30 88 40', role: 'soft' },
    { d: 'M54 114L50 130L18 142L8 178M82 114L84 128M50 130L68 150L84 128' },
    { d: 'M84 176L112 36Q122 22 140 32Q152 38 148 50L118 178' },
    {
      d: 'M112 36Q116 50 132 52Q148 54 148 44M122 38Q128 46 138 42Q138 34 130 34',
    },
    {
      d: 'M103 84L120 78L134 92L118 100ZM95 124L112 118L126 132L109 140ZM112 89L122 88M104 129L114 128M107 64L142 74M88 158L122 166',
      role: 'accent',
    },
    {
      d: 'M84 176L80 184M92 177L89 185M101 178L98 186M110 178L108 186M118 178L117 186',
    },
    {
      d: 'M84 142Q94 136 104 146L116 150Q120 158 110 158L92 156M26 150L20 174',
      role: 'soft',
    },
    shadow(76, 190, 54),
  ],
  // He shrugs at all that Fudge mimes. The gold edge of his black velvet
  // robes is in tint: chapter 65. His face and build are ours.
  'bulgarian-minister': [
    {
      d: 'M52 58Q48 26 80 24Q112 26 108 58M52 54L46 66L54 74M108 54L114 66L106 74',
    },
    {
      d: 'M54 70L58 92Q80 112 102 92L106 70M60 62Q66 54 74 60M86 60Q94 54 100 62M80 62Q68 80 80 81Q92 80 83 64',
    },
    { d: 'M60 90Q66 82 80 86Q94 82 100 90Q98 120 80 126Q62 120 60 90Z' },
    {
      d: 'M70 96L72 112M80 94V116M90 96L88 112M64 40Q78 32 92 38',
      role: 'soft',
    },
    {
      d: 'M60 104L46 108L72 178M100 104L114 108L88 178M54 106L78 170M106 106L82 170M22 134L42 144M138 134L118 144',
      role: 'accent',
    },
    {
      d: 'M46 108Q34 112 22 134M42 144L48 138L44 178M114 108Q126 112 138 134M118 144L112 138L116 178M44 178H116',
    },
    {
      d: 'M26 132L20 120L6 114Q2 109 8 108L19 110L8 98Q7 92 13 95L25 106L22 93Q25 88 29 93L33 108L39 102Q44 103 42 109L38 140M134 132L140 120L154 114Q158 109 152 108L141 110L152 98Q153 92 147 95L135 106L138 93Q135 88 131 93L127 108L121 102Q116 103 118 109L122 140',
    },
    {
      d: 'M50 172L56 156M50 156L54 146M58 176L62 166M110 172L104 156M110 156L106 146M102 176L98 166',
      role: 'ambient',
    },
    shadow(80, 188, 50),
  ],
  // Stiff curls, a heavy jaw and the jewelled spectacles in tint, and her
  // quill beside her. Chapter 67 has only her name; her looks are from
  // chapter 75.
  'rita-skeeter': [
    {
      d: 'M44 82Q28 88 26 74Q14 68 24 56Q16 42 32 38Q32 22 48 26Q56 10 72 20Q88 8 98 24Q114 18 118 36Q134 38 126 54Q138 66 124 74Q124 88 108 82',
    },
    {
      d: 'M40 74Q30 66 40 60Q48 64 42 68M36 48Q44 40 50 48Q48 56 42 52M56 36Q60 26 70 32Q72 40 64 40M84 34Q92 26 100 34Q98 42 92 40M108 48Q116 44 118 54Q112 60 108 56M114 74Q122 68 114 62',
      role: 'soft',
    },
    {
      d: 'M46 80L42 108L54 128L76 136L98 128L110 108L106 80M50 66Q62 50 76 52Q94 50 102 66',
    },
    {
      d: 'M72 82Q70 94 58 94Q46 92 46 82L36 68L62 72Q72 74 72 82ZM80 82Q82 94 94 94Q106 92 106 82L116 68L90 72Q80 74 80 82ZM72 80H80M41 76L45 70M50 77L54 71M62 78L66 73M111 76L107 70M102 77L98 71M90 78L86 73',
      role: 'accent',
    },
    { d: 'M52 64Q60 56 70 62M100 64Q92 56 82 62M76 86L72 104L81 105' },
    { d: 'M52 112L62 118M100 112L90 118', role: 'soft' },
    {
      d: 'M62 131L60 142L26 152L14 178M90 131L92 142L112 148M60 142L76 162L92 142M60 142L48 150L64 172M92 142L104 150L88 172',
    },
    {
      d: 'M116 178L128 138Q124 112 144 92Q154 116 142 138L128 142M128 138L143 104',
    },
    { d: 'M130 122L136 120M133 130L146 124M138 112L149 110', role: 'soft' },
    shadow(80, 188, 52),
  ],
  // His statue, lost, with his gloves on the wrong hands, in tint: named in
  // chapter 80, seen in chapter 82. The hat and the plinth's shape are ours.
  'boris-the-bewildered': [
    {
      d: 'M62 42L68 16L90 4L86 18L98 42M52 44Q80 34 108 44Q112 52 80 50Q48 52 52 44Z',
    },
    {
      d: 'M62 51V66Q66 78 80 78Q94 78 98 66V51M67 58L75 54M93 58L85 54M80 56L77 66L83 67',
    },
    { d: 'M64 70L70 96L80 88L90 96L96 70', role: 'soft' },
    {
      d: 'M64 76L50 82L28 110L40 122L56 106L48 152H112L104 106L120 122L132 110L110 82L96 76',
    },
    {
      d: 'M28 110L22 94L8 92Q6 86 14 84L22 84L20 66L26 66L30 82L32 62L38 62L38 82L44 66L49 68L45 90L46 106L40 122M132 110L138 94L152 92Q154 86 146 84L138 84L140 66L134 66L130 82L128 62L122 62L122 82L116 66L111 68L115 90L114 106L120 122',
      role: 'accent',
    },
    { d: 'M68 104L62 148M80 100V150M92 104L98 148M56 120H104', role: 'soft' },
    { d: 'M40 152H120V160H40ZM48 160V180H112V160M36 180H124' },
    { d: 'M54 176L62 164M66 176L74 164M78 176L86 164', role: 'ambient' },
    shadow(80, 187, 54),
  ],
  // A paunchy man behind his large black camera, its smoke in tint: chapters
  // 75 and 81. The hair is ours.
  'bozo': [
    { d: 'M52 56Q46 22 80 20Q112 22 106 56L100 42Q84 40 72 30Q68 42 58 44Z' },
    {
      d: 'M52 56L54 62M106 56L105 62M52 50Q42 48 46 62L52 66M107 50Q116 48 112 62L107 66M62 48L74 46M84 46L97 48',
    },
    { d: 'M42 64H118V110H42ZM52 64V56H74V64' },
    { d: `${circle(84, 87, 18)} ${circle(84, 87, 11)}` },
    { d: 'M77 84Q79 78 86 79M50 74H60M50 80H60M106 72H112', role: 'soft' },
    { d: 'M47 104L60 88M55 106L63 96M106 106L113 92', role: 'ambient' },
    {
      d: 'M112 56Q104 44 116 38Q114 26 126 26Q130 12 142 20Q154 22 148 34Q156 44 144 48Q138 58 126 52Q120 60 112 56ZM122 38Q130 32 134 40',
      role: 'accent',
    },
    {
      d: 'M42 84Q32 82 32 92Q34 102 42 100M118 84Q128 82 128 92Q126 102 118 100M32 92Q12 116 20 144M128 92Q148 116 140 144',
    },
    {
      d: 'M44 110Q24 132 34 160Q44 178 80 178Q116 178 126 160Q136 132 116 110M80 112V178',
    },
    {
      d: 'M76 126H77M76 142H77M76 158H77M44 142Q40 154 50 164M116 142Q120 154 110 164',
      role: 'soft',
    },
    shadow(80, 187, 50),
  ],
  // The newspaper that tells of his trial, with the goat in tint, held up so
  // that it hides him: chapter 81. The hat, the robes, the shoes and the front
  // page are ours.
  'aberforth-dumbledore': [
    { d: 'M54 40L58 20Q80 8 102 20L106 40M46 40Q80 28 114 40' },
    { d: 'M14 44L80 52L146 44V134L80 142L14 134ZM80 52V142' },
    { d: 'M22 54L72 60M88 60L138 54M22 62L72 68', role: 'soft' },
    {
      d: 'M24 74L70 79M24 84L70 89M24 94L70 99M24 104L70 109M24 114L70 119M24 124L54 128',
      role: 'soft',
    },
    { d: 'M88 69L138 63V125L88 131Z' },
    {
      d: 'M107 82Q98 72 92 80M110 80Q104 68 97 71M107 82L96 91L99 97L108 95L110 101H126L131 95M126 101L130 108L128 121M122 110V122M113 110V123M110 101L107 110V124M100 97L101 103',
      role: 'accent',
    },
    {
      d: 'M14 82Q4 80 4 88Q2 94 6 98Q4 106 14 106M6 98H14M146 82Q156 80 156 88Q158 94 154 98Q156 106 146 106M154 98H146',
    },
    { d: 'M40 138L32 172H128L120 138M80 142V172' },
    { d: 'M56 148L52 168M104 148L108 168', role: 'soft' },
    {
      d: 'M52 172V178Q38 178 36 186H66V172M108 172V178Q122 178 124 186H94V172',
    },
    shadow(80, 191, 56),
  ],
  // Dressed for the concert Mr Crouch talks about, her pearls in tint:
  // chapter 85. Nobody describes her, so her looks are ours.
  'mrs-fudge': [
    {
      d: 'M50 64Q36 52 46 38Q44 12 78 12Q114 10 114 38Q124 52 110 64L102 48Q80 36 58 48Z',
    },
    {
      d: 'M58 24Q80 34 102 24M52 38Q80 46 108 38M92 18Q104 2 124 4Q118 20 100 22',
      role: 'soft',
    },
    {
      d: 'M52 62L56 88L72 106H88L104 88L108 62M60 64Q67 58 74 63M86 63Q93 58 100 64M80 66L76 82L84 83',
    },
    { d: 'M52 76L48 84L52 92L56 84M108 76L112 84L108 92L104 84' },
    { d: 'M70 104V122Q52 132 30 134M90 104V122Q108 132 130 134' },
    {
      d: `${circle(61, 126, 3.5)} ${circle(66, 134, 3.5)} ${circle(73, 139, 3.5)} ${circle(81, 141, 4)} ${circle(89, 139, 3.5)} ${circle(96, 134, 3.5)} ${circle(100, 126, 3.5)}`,
      role: 'accent',
    },
    {
      d: 'M30 134Q18 142 22 156L14 178M130 134Q142 142 138 156L146 178M30 134Q46 160 80 158Q114 160 130 134',
    },
    {
      d: 'M22 156Q46 172 80 170Q114 172 138 156M44 150L40 162M62 157L60 168M98 157L100 168M116 150L120 162',
      role: 'soft',
    },
    shadow(80, 188, 50),
  ],
  // The benches that climb every wall around an empty floor, the front row
  // in tint: chapter 87. The book lights it with torches.
  'ministry-courtroom': [
    { d: 'M8 20H152V176H8Z' },
    {
      d: 'M44 88H116V106H44ZM58 88V106M73 88V106M87 88V106M102 88V106',
      role: 'accent',
    },
    {
      d: 'M34 88V72H126V88M34 88H44M116 88H126M24 72V56H136V72M24 72H34M126 72H136',
    },
    {
      d: 'M24 56L8 74M34 72L8 112M44 88L8 150M136 56L152 74M126 72L152 112M116 88L152 150',
    },
    { d: 'M44 106L22 164H138L116 106M22 164L8 176M138 164L152 176' },
    {
      d: 'M50 72V88M65 72V88M80 72V88M95 72V88M110 72V88M40 56V72M60 56V72M80 56V72M100 56V72M120 56V72',
      role: 'soft',
    },
    {
      d: 'M40 40H52L48 52H44ZM42 40Q36 32 46 22Q56 32 50 40M108 40H120L116 52H112ZM110 40Q104 32 114 22Q124 32 118 40',
    },
    {
      d: 'M8 36H28M62 36H98M80 20V36M132 36H152M44 124H116M36 144H124M72 106L66 164M88 106L94 164',
      role: 'ambient',
    },
    shadow(80, 186, 66),
  ],
  // A goblin with the beard of his name, in tint: chapter 88. The domed
  // head and the long ears are any goblin's; the rest is ours.
  'bodrod-the-bearded': [
    { d: 'M52 62Q46 18 80 16Q114 18 108 62' },
    {
      d: 'M52 52L16 34L26 62L52 74M108 52L144 34L134 62L108 74M26 44L44 62M134 44L116 62',
    },
    { d: 'M58 54L74 60M102 54L86 60M80 58L70 78L80 88L90 78Z' },
    { d: 'M62 32Q80 24 98 32M66 40Q80 34 94 40', role: 'soft' },
    {
      d: 'M52 62L56 76L68 82Q80 92 92 82L104 76L108 62Q124 88 118 116L126 130L112 134L110 154L98 148L80 180L62 148L50 154L48 134L34 130L42 116Q36 88 52 62ZM64 96Q60 118 68 138M80 100V160M96 96Q100 118 92 138',
      role: 'accent',
    },
    {
      d: 'M42 110Q24 118 18 176M118 110Q136 118 142 176M18 176H54M106 176H142',
    },
    {
      d: 'M30 138L26 168M130 138L134 168M40 140L36 168M120 140L124 168',
      role: 'soft',
    },
    shadow(80, 187, 52),
  ],
  // A goblin in profile with the dirt of his name, in tint: chapter 88. The
  // mud, the flies and the torn robe are ours.
  'urg-the-unclean': [
    {
      d: 'M47 46L56 31M111 40L114 64L150 84L120 92L122 100L114 104L116 116L100 126L80 120M54 85Q58 104 72 112',
    },
    {
      d: 'M78 64Q58 48 16 32Q24 66 50 82L72 92Q86 84 78 64ZM34 46L66 74M68 66Q74 74 68 82',
    },
    { d: 'M96 70L112 72M98 92L92 104M108 88L114 84', role: 'soft' },
    {
      d: 'M56 31Q66 20 84 20Q104 21 111 40L109 50Q105 56 102 48Q98 40 94 48V60Q90 66 86 60V44Q80 37 76 44V50Q72 56 68 49Q64 36 56 31Z',
      role: 'accent',
    },
    {
      d: 'M72 110L66 124L36 136L20 178L32 170L42 178L54 170L66 178L78 170L90 178L102 170L112 178L124 170L136 178L122 138L102 126M66 124L84 144L102 126',
    },
    {
      d: 'M46 146Q56 140 60 148Q60 156 50 155Q43 153 46 146ZM104 148Q112 144 115 151Q112 159 104 156ZM76 156Q82 152 85 158Q82 163 76 160Z',
      role: 'soft',
    },
    {
      d: `${circle(132, 34, 2.5)} M130 32L124 26M134 32L138 25 ${circle(30, 16, 2.5)} M28 14L22 10M32 14L36 8 ${circle(146, 62, 2.5)} M144 60L140 54M148 60L153 55`,
    },
    shadow(80, 187, 54),
  ],
} satisfies Record<string, Stroke[]>

/** His place left empty: the chair, and the tie he kept so straight. */
const EMPTY_CHAIR: Stroke[] = [
  { d: 'M46 118V22Q80 4 114 22V118' },
  { d: 'M56 112V32Q80 18 104 32V112', role: 'soft' },
  { d: 'M36 118H124L134 138H26ZM26 138V146H134V138' },
  { d: 'M34 146V184M126 146V184M48 146V172M112 146V172M48 162H112' },
  { d: 'M46 84H28V94H34V118M114 84H132V94H126V118' },
  {
    d: 'M70 18L90 17L92 27H69ZM72 27L66 78L76 92L84 78L82 27M84 27L88 70L95 78L98 68L91 27',
    role: 'accent',
  },
  { d: 'M70 44L82 52M68 60L83 69M50 128H110', role: 'soft' },
  {
    d: 'M60 106L66 94M98 108L102 96M54 170L60 164M100 170L106 164',
    role: 'ambient',
  },
  shadow(80, 190, 58),
]

/** The jar and the beetle, her spectacles marked around its antennae. */
const BEETLE_JAR: Stroke[] = [
  {
    d: 'M46 20H114V36H46ZM52 36V44Q30 52 30 70V164Q30 178 46 178H114Q130 178 130 164V70Q130 52 108 44V36',
  },
  {
    d: 'M58 20V36M70 20V36M82 20V36M94 20V36M106 20V36M38 72V120',
    role: 'soft',
  },
  {
    d: 'M80 92Q106 96 106 128Q104 160 80 164Q56 160 54 128Q54 96 80 92ZM80 102V164M58 110Q80 98 102 110',
  },
  { d: 'M64 97Q62 80 80 78Q98 80 96 97' },
  {
    d: `${circle(72, 87, 6)} ${circle(88, 87, 6)} M78 87H82M66 84L59 79M94 84L101 79`,
    role: 'accent',
  },
  {
    d: 'M74 79Q72 62 60 62Q52 66 58 72Q64 72 62 67M86 79Q88 62 100 62Q108 66 102 72Q96 72 98 67',
  },
  {
    d: 'M57 112L42 104L38 110M54 130L40 132L36 140M60 148L48 158V166M103 112L118 104L122 110M106 130L120 132L124 140M100 148L112 158V166',
  },
  { d: 'M66 120Q62 134 70 148M94 120Q98 134 90 148', role: 'soft' },
  {
    d: 'M34 170L70 168L126 172M96 170Q104 160 116 162Q112 172 96 170M52 168Q48 160 40 160',
  },
  shadow(80, 186, 56),
]

/** Ludo Bagman in his old Quidditch robes. The wasp is in tint. */
const BAGMAN_ROBES: Stroke[] = [
  ...BAGMAN_HEAD,
  {
    d: 'M56 127L50 136L24 144L8 178M104 127L110 136L136 144L152 178M50 136Q80 150 110 136M34 153Q40 152 46 156M126 153Q120 152 114 156',
  },
  {
    d: 'M36 140L30 178M124 140L130 178M19 153H33M14 164H31M127 153H141M129 164H146',
  },
  {
    d: 'M70 160Q86 150 100 160L112 164L100 168Q86 176 70 166ZM79 156V170M88 155V172M97 158V169M70 163Q60 158 58 164Q60 170 70 166M80 156Q66 140 74 138Q84 142 86 154M90 155Q92 140 100 142Q102 148 95 157M60 160L54 154M58 163L50 161',
    role: 'accent',
  },
  shadow(80, 188, 52),
]

/** The body he comes back in: bald, white, the nose flat with two slits. */
const REBORN: Stroke[] = [
  {
    d: 'M42 74Q36 14 80 12Q124 14 118 74L112 100L96 130L80 138L64 130L48 100Z',
  },
  { d: 'M76 86Q68 94 72 106M84 86Q92 94 88 106', role: 'accent' },
  { d: 'M50 66L72 76M110 66L88 76' },
  { d: 'M52 90L64 102L66 118M108 90L96 102L94 118' },
  {
    d: 'M60 30Q56 40 58 50M98 28Q104 38 103 48M66 54Q80 48 94 54',
    role: 'soft',
  },
  { d: 'M66 132L64 146M94 132L96 146M74 138L72 150M86 138L88 150' },
  { d: 'M64 144L40 122L34 148L80 176L126 148L120 122L96 144' },
  { d: 'M35 146L14 156L6 180M125 146L146 156L154 180M80 176V182' },
  {
    d: 'M24 178L32 158M38 178L44 162M52 178L56 168M136 178L128 158M122 178L116 162M108 178L104 168',
    role: 'ambient',
  },
  shadow(80, 190, 50),
]

/** His long hair in a ponytail, and the fang on his earring in tint. */
const BILL_FANG: Stroke[] = [
  {
    d: 'M44 58L40 44Q46 18 80 18Q112 18 118 50Q118 70 106 80M44 58Q58 54 64 40Q72 54 84 60',
  },
  { d: 'M44 56L42 72L26 90L40 94L38 104L44 108L44 120L58 128L84 116' },
  { d: 'M84 68Q96 60 98 74Q96 88 84 86ZM88 74Q92 72 91 78' },
  { d: 'M88 88V94M84 94H93Q96 108 84 120Q86 106 84 94Z', role: 'accent' },
  {
    d: 'M114 58L124 54L126 66L116 70ZM125 56Q152 62 146 98Q144 124 154 140Q132 138 128 116Q124 92 120 70',
  },
  {
    d: 'M134 70Q138 92 136 116M64 30Q86 24 102 42M74 42Q92 42 106 60',
    role: 'soft',
  },
  { d: 'M48 68L62 66M68 90L74 104', role: 'soft' },
  {
    d: 'M74 121L72 140M100 84L104 138M72 140L36 150L22 178M104 138L132 148L146 178',
  },
  {
    d: 'M72 140L62 134L54 152L78 172M104 138L112 132L118 150L78 172M78 172V180',
  },
  shadow(84, 189, 50),
]

/** Their later stages, and those of earlier records in this group. */
export const GOBLET_MINISTRY_STAGES: Redrawings = {
  // Harry hears how he died. The film shows him dead.
  'barty-crouch': [{ ...NOT_SHOWN, chapter: 92, film: 4, value: EMPTY_CHAIR }],
  // He is in his Quidditch robes at the World Cup. The book alone.
  'ludo-bagman': [{ ...NOT_SHOWN, chapter: 64, value: BAGMAN_ROBES }],
  // Hermione shows her in the jar. The book alone.
  'rita-skeeter': [{ ...NOT_SHOWN, chapter: 94, value: BEETLE_JAR }],
  // He has a body again.
  'lord-voldemort': [{ ...NOT_SHOWN, chapter: 89, film: 4, value: REBORN }],
  // Harry meets him at the Burrow. The book alone.
  'bill-weasley': [{ ...NOT_SHOWN, chapter: 62, value: BILL_FANG }],
}
