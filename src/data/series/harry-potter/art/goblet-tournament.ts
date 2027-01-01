import type { Redrawings } from '~/data/art/stroke'
import { NOT_SHOWN } from '~/data/series/harry-potter/records/saga'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/** Karkaroff's short hair, long face and sleek furs, his goatee in tint. */
const KARKAROFF: Stroke[] = [
  {
    d: 'M50 66Q40 40 54 27Q66 12 88 16Q112 17 115 40Q117 54 111 66L106 50L96 38L80 44L62 38L55 50Z',
  },
  {
    d: 'M50 64L53 92L62 112M111 64L108 92L100 112M59 62L74 67M88 67L103 61M81 66L75 91L85 93',
  },
  {
    d: 'M66 104Q81 94 97 104Q99 120 91 134Q86 147 94 150Q104 151 102 142Q99 136 94 141M66 104Q64 124 76 140Q83 153 94 150',
    role: 'accent',
  },
  {
    d: 'M54 104Q38 108 34 122L40 124L28 134L36 138L24 150L34 154L26 174M107 104Q123 108 127 122L121 124L133 134L125 138L137 150L127 154L135 174',
  },
  { d: 'M34 124Q14 134 6 174M127 124Q147 134 154 174' },
  {
    d: 'M62 112L50 128M100 112L112 128M52 142L58 156M110 142L104 156M68 160L74 172M96 160L90 172',
    role: 'soft',
  },
  { d: 'M60 78L66 88M102 78L97 88M62 32L72 26M88 24L102 32', role: 'soft' },
  { d: 'M76 110L79 126M86 110L85 126', role: 'soft' },
  { d: 'M20 146L16 160M140 146L144 160', role: 'ambient' },
  shadow(80, 188, 46),
]

/** The bars of a cell behind him. */
const KARKAROFF_CELL: Stroke[] = [
  ...KARKAROFF,
  {
    d: 'M8 8V136M24 8V126M40 8V28M120 8V28M136 8V126M152 8V136M56 8V18M104 8V13',
  },
  { d: 'M4 8H156M4 52H44M118 52H156M4 96H48M112 96H156' },
]

/** His furs from behind, going away, and the footprints he leaves. */
const KARKAROFF_GONE: Stroke[] = [
  {
    d: 'M70 42Q62 18 80 16Q98 18 90 42M70 30L66 32L70 37M90 30L94 32L90 37M70 42H90',
  },
  {
    d: 'M70 42L60 44L62 50L48 52L52 58L40 64Q30 94 28 128L36 124L42 134L50 126L58 138L66 128L74 138L82 128L90 138L98 127L106 136L114 125L122 132L132 126Q130 94 120 64L108 58L112 52L98 50L100 44L90 42',
    role: 'accent',
  },
  { d: 'M62 50Q80 62 98 50M52 58Q80 78 108 58' },
  {
    d: 'M60 76L52 112M80 78V120M100 76L108 112M76 24Q82 21 88 26',
    role: 'soft',
  },
  { d: 'M64 134L62 150H74L75 138M88 138L90 146H102L100 132' },
  { d: 'M2 92L16 70L26 84M134 86L146 66L158 88' },
  { d: 'M4 104H22M138 104H156M44 64L40 84M116 64L120 84', role: 'ambient' },
  {
    d: 'M68 164q6 -4 10 2q-2 7 -8 5q-5 -3 -2 -7 M96 160q6 -3 9 2q-2 6 -7 4q-4 -2 -2 -6 M54 184q8 -5 13 2q-2 8 -10 6q-6 -3 -3 -8 M98 178q8 -4 12 2q-2 8 -9 6q-6 -3 -3 -8',
  },
  { d: 'M38 154Q24 172 18 192M124 154Q138 172 142 192', role: 'ambient' },
]

const FLEUR_HAIR =
  'M108 47Q104 20 78 18Q44 20 40 62Q39 110 18 154L36 146L32 170Q58 158 66 130Q76 110 75 86Q88 72 92 42Q98 48 108 47'
const FLEUR_FACE: Stroke[] = [
  {
    d: 'M108 47L110 58L120 74L111 77L113 86L109 91Q110 104 98 106L84 101M84 100L87 127M96 58L106 55',
  },
  { d: 'M78 80Q70 72 74 84Q76 92 82 88' },
  {
    d: 'M87 127Q112 132 124 146L134 174M87 127Q80 140 66 138M87 127L98 148L112 134',
  },
  { d: 'M98 148L96 174M112 150L118 174', role: 'soft' },
  {
    d: 'M72 28Q54 40 52 76Q50 112 36 138M84 30Q70 44 66 78Q64 108 50 138',
    role: 'soft',
  },
  { d: 'M74 148L68 172M84 150L82 172', role: 'ambient' },
  shadow(80, 188, 46),
]

const MAXIME_OPALS: Stroke = {
  d: `${ellipse(55, 137, 6, 5)} ${ellipse(69, 145, 7, 6)} ${ellipse(86, 147, 8, 7)} ${ellipse(103, 142, 7, 6)} ${ellipse(91, 94, 4, 6)}`,
  role: 'accent',
}

/** Her whole height, and two students beside her. */
const MAXIME_TALL: Stroke[] = [
  {
    d: 'M70 30Q70 12 86 12Q100 14 100 28Q100 36 94 40L82 42Q74 40 74 35L66 34Z',
  },
  { d: `${circle(104, 38, 6)} M74 22Q88 18 99 32` },
  {
    d: 'M80 42L79 50M94 40L97 50M79 50Q58 54 54 72L46 110L54 114L64 84M97 50Q118 54 122 72L128 110L120 114L112 84',
  },
  { d: 'M64 84Q70 98 64 112Q50 146 42 180H134Q126 146 112 112Q106 98 112 84' },
  {
    d: `${circle(80, 54, 3)} ${circle(88, 57, 3.5)} ${circle(96, 54, 3)}`,
    role: 'accent',
  },
  {
    d: 'M76 116Q68 148 64 174M88 112V174M100 116Q108 148 112 174',
    role: 'soft',
  },
  { d: 'M116 128L124 170M108 124L119 174', role: 'ambient' },
  { d: `${circle(22, 106, 8)} M14 118Q22 112 30 118L36 180H8Z M22 126V174` },
  { d: `${circle(145, 110, 7)} M138 121Q145 116 152 121L157 180H138` },
  shadow(82, 188, 70),
]

/** Grown, in grey armour, the sting over its back. */
const SKREWT_GROWN: Stroke[] = [
  {
    d: 'M28 140Q24 112 48 104Q84 92 116 108Q136 118 134 138Q120 152 82 152Q42 154 28 140Z',
  },
  {
    d: 'M48 104Q58 126 50 150M70 98Q82 124 74 152M94 98Q106 124 98 152M116 108Q124 128 118 147',
  },
  {
    d: 'M116 108Q138 104 142 78L126 74Q124 90 104 94M142 78Q146 52 126 38L114 50Q126 58 126 74M126 38Q108 22 86 32L92 47Q106 42 114 50',
  },
  { d: 'M86 32Q66 34 54 62Q74 52 92 47', role: 'accent' },
  {
    d: 'M36 146L20 156L12 176M52 152L42 164L40 180M74 153L70 168L76 182M98 152L104 166L100 182M118 148L130 160L128 178',
  },
  { d: 'M60 100L54 86L42 82M30 126L14 118L8 104' },
  { d: 'M136 126L156 118M137 134L158 136M134 142L152 152', role: 'soft' },
  {
    d: 'M36 120L44 112M60 112L66 106M84 112L90 104M108 116L112 110M132 62L138 58M108 40L112 34',
    role: 'ambient',
  },
  shadow(76, 190, 62),
]

/** The hedges grown, twenty feet high. */
const MAZE_GROWN: Stroke[] = [
  { d: 'M4 24V184L58 134V62M156 24V184L102 134V62' },
  {
    d: 'M4 24Q4 8 16 14Q28 10 30 24Q42 22 42 38Q52 36 52 50Q60 52 58 62M156 24Q156 8 144 14Q132 10 130 24Q118 22 118 38Q108 36 108 50Q100 52 102 62M58 76Q64 68 70 76M90 76Q96 68 102 76',
    role: 'accent',
  },
  { d: 'M58 134H70V76M90 76V134H102' },
  {
    d: 'M70 128H90M72 120H88M74 112H86M70 90L76 96V110M90 90L84 96V110',
    role: 'ambient',
  },
  {
    d: 'M14 42q5 -6 10 0 M30 62q5 -6 10 0 M12 84q5 -6 10 0 M34 104q5 -6 10 0 M14 130q5 -6 10 0 M44 82q4 -5 8 0 M136 42q5 -6 10 0 M120 62q5 -6 10 0 M138 84q5 -6 10 0 M116 104q5 -6 10 0 M136 130q5 -6 10 0 M108 82q4 -5 8 0 M30 138q5 -6 10 0 M120 138q5 -6 10 0',
    role: 'soft',
  },
  {
    d: 'M60 86q3 -4 6 0 M94 86q3 -4 6 0 M61 110q3 -4 6 0 M93 110q3 -4 6 0',
    role: 'soft',
  },
  { d: 'M64 146H96M48 160H84M84 174H124M40 182H62', role: 'ambient' },
]

export const GOBLET_TOURNAMENT_DRAWINGS = {
  // The short white hair, the goatee that ends in a curl, in tint, and the
  // sleek silver furs he arrives in: chapter 72.
  'igor-karkaroff': KARKAROFF,
  // The long sheet of silvery hair, in tint, that falls almost to her waist:
  // chapter 73. The cut of the robes is ours.
  'fleur-delacour': [{ d: FLEUR_HAIR, role: 'accent' }, ...FLEUR_FACE],
  // The beaky nose, the hair drawn back in a shining knob at the nape, and
  // her opals, in tint, as she is first seen: chapter 72.
  'madame-maxime': [
    {
      d: 'M54 46L50 62Q38 68 32 84Q38 88 47 85L44 93L48 97L46 102Q46 118 62 120L84 112M56 61L68 57',
    },
    { d: 'M54 46Q56 20 86 18Q120 22 118 62Q117 76 106 84' },
    { d: `${circle(121, 94, 16)} M113 88Q120 82 128 88M113 98Q121 104 130 97` },
    { d: 'M84 84Q82 72 92 74Q100 80 92 88' },
    { d: 'M60 119L56 130M106 112L110 132' },
    { d: 'M52 138Q24 144 8 174M110 132Q142 140 154 174' },
    MAXIME_OPALS,
    {
      d: 'M58 44Q84 34 110 78M66 32Q96 28 114 66M54 52Q72 46 84 62',
      role: 'soft',
    },
    {
      d: 'M34 156L28 172M128 152L136 170M60 158L58 174M112 158L116 174',
      role: 'soft',
    },
    { d: 'M66 128L70 120M96 126L100 116', role: 'ambient' },
    shadow(80, 188, 46),
  ],
  // The palace and the fountain of its park, in tint. The school is named at
  // chapter 66 and never visited: how it looks here is ours.
  'beauxbatons': [
    { d: 'M62 128V62H98V128M58 62H102M62 62Q64 38 80 32Q96 38 98 62M80 32V16' },
    { d: 'M62 76H26V128M98 76H134V128M26 76L32 58H62M134 76L128 58H98' },
    {
      d: 'M26 128H8V70H26M134 128H152V70H134M8 70L17 42L26 70M134 70L143 42L152 70',
    },
    { d: 'M73 128V104Q80 94 87 104V128M70 72V84M80 70V84M90 72V84' },
    {
      d: 'M36 88V102M48 88V102M112 88V102M124 88V102M17 82V94M143 82V94M36 112V120M48 112V120M112 112V120M124 112V120',
      role: 'soft',
    },
    { d: 'M44 58V50H50V58M110 58V50H116V58M72 50H88', role: 'soft' },
    { d: 'M4 128H156M62 134H98' },
    {
      d: `${ellipse(80, 170, 30, 8)} M80 166V146M80 146Q68 138 62 156M80 146Q92 138 98 156M80 146Q74 134 70 150M80 146Q86 134 90 150`,
      role: 'accent',
    },
    { d: 'M50 170Q52 184 80 184Q108 184 110 170' },
    {
      d: 'M58 138L34 180M102 138L126 180M8 148H40M120 148H152',
      role: 'ambient',
    },
  ],
  // A castle of four floors between mountains and a lake, the snow in tint.
  // The school is told of at chapter 68 and never visited. The floors, the
  // lake and the mountains are told at chapter 80; the rest is ours.
  'durmstrang': [
    { d: 'M2 104L36 30L62 76M50 54L86 12L112 54M102 66L126 34L158 98' },
    {
      d: 'M24 56L30 52L36 60L42 52L48 51L36 30ZM70 31L78 38L86 30L94 38L100 34L86 12ZM113 51L120 48L126 56L134 50L126 34Z',
      role: 'accent',
    },
    {
      d: 'M44 146V82H116V146M44 82V74H52V80H60V74H68V80H76V74H84V80H92V74H100V80H108V74H116V82',
    },
    { d: 'M30 146V72L38 58L46 72V82M130 146V72L122 58L114 72V82' },
    { d: 'M72 146V128Q80 118 88 128V146' },
    {
      d: 'M54 92V97M68 92V97M92 92V97M106 92V97M54 106V111M68 106V111M80 106V111M92 106V111M106 106V111M54 120V125M106 120V125M54 134V139M106 134V139M80 92V97',
      role: 'soft',
    },
    {
      d: 'M34 86L42 78M34 100L42 92M34 114L42 106M34 128L42 120',
      role: 'ambient',
    },
    { d: 'M6 146H154' },
    {
      d: 'M20 160H62M78 160H140M36 172H100M114 172H136M60 184H112',
      role: 'ambient',
    },
  ],
  // One of them newly hatched, soft and slimy, with no shell, no head and legs
  // in odd places, the sparks from its end in tint, and the crate behind:
  // chapter 70.
  'blast-ended-skrewts': [
    {
      d: 'M32 82Q32 68 46 68Q54 58 64 68Q78 66 82 80Q96 78 98 94Q114 96 110 110Q126 116 120 130Q122 144 106 142Q96 150 88 138Q74 140 72 126Q58 128 56 114Q42 114 42 102Q28 98 32 82Z',
    },
    {
      d: 'M62 67L60 48L74 40M90 81L106 70L104 54M110 103L130 98L140 106M43 106L32 120L18 118M64 126L54 142L60 154M90 141L82 156L90 168',
    },
    { d: 'M84 79L90 62M50 113L42 132L30 138' },
    {
      d: 'M25 76L10 66M23 87L4 90M28 99L12 110M32 68L24 52M6 76H7M14 100H15M12 52H13',
      role: 'accent',
    },
    { d: 'M6 176V150H44M100 176H154V130H130M6 162H50M100 162H154M6 176H154' },
    {
      d: 'M44 80Q48 74 54 78M66 82Q72 78 76 86M86 98Q92 94 96 102M98 120Q104 116 108 124',
      role: 'soft',
    },
    { d: 'M62 98L68 106M74 110L80 118M52 92L56 98', role: 'ambient' },
    { d: 'M112 168H122M134 146H148M16 169H32', role: 'ambient' },
    shadow(80, 186, 60),
  ],
  // The carriage, big as a house, with two crossed wands, three stars from
  // each, in tint, and one of the winged horses that pull it: chapter 72.
  'beauxbatons-carriage': [
    { d: 'M8 64H64L60 118Q58 127 50 127H22Q14 127 12 118Z' },
    { d: 'M5 64Q11.8 42 36.1 40Q60.5 42 67.2 64M30.2 40L36.1 30L42 40' },
    { d: 'M15 69H27V77H15.5ZM45 69H57L56.5 77H45Z', role: 'soft' },
    {
      d: 'M26 95L46 119M46 95L26 119M15 96H19M17 94V98M17 86H21M19 84V88M26 84H30M28 82V86M53 96H57M55 94V98M51 86H55M53 84V88M42 84H46M44 82V86',
      role: 'accent',
    },
    { d: `${circle(19, 137, 12)} ${circle(53, 137, 12)}` },
    { d: 'M19 125V149M7 137H31M53 125V149M41 137H65', role: 'soft' },
    { d: 'M62 112L86 112M63 100L90 104' },
    {
      d: 'M86.1 104.2Q96 88.9 118.3 94Q130.7 86.3 133.2 68.4L143.1 55.6L158 73.5L153 81.2L143.1 76.1Q143.1 99.1 133.2 114.5Q113.4 124.7 93.5 119.6Q83.6 117 86.1 104.2',
    },
    {
      d: 'M128.2 114.5L143.1 127.3L138.2 142.6M118.3 120.9L130.7 135L123.3 147.8M93.5 119.6L83.6 135L91 150.3M88.6 114.5L76.2 127.3L78.6 142.6M86.1 101.7Q73.7 99.1 72.4 117',
    },
    {
      d: 'M120.8 96.6Q113.4 65.8 81.1 32.6Q78.6 55.6 86.1 65.8Q81.1 68.4 78.6 65.8Q86.1 86.3 103.4 94',
    },
    {
      d: 'M133.2 71Q125.8 42.8 110.9 22.3Q108.4 40.2 113.4 53M135.7 63.3L128.2 76.1L125.8 88.9',
      role: 'soft',
    },
    {
      d: 'M4 182L14 164L24 182L36 168L48 184L62 172L74 186L90 170L104 186L118 172L130 184L144 166L156 182',
      role: 'ambient',
    },
  ],
  // The ship come up from the lake, bare as a wreck, with the misty lights at
  // its portholes in tint: chapter 72.
  'durmstrang-ship': [
    {
      d: 'M10 92L34 96L38 110H112L118 92L146 84Q146 122 124 148H40Q16 128 10 92Z',
    },
    { d: 'M56 110V26M98 110V18M118 92L154 68' },
    { d: 'M36 48H76M40 72H72M76 40H120M80 66H116' },
    { d: 'M56 26L14 93M56 26L76 110M98 18L78 110M98 18L142 84', role: 'soft' },
    {
      d: `${circle(44, 126, 5)} ${circle(64, 128, 5)} ${circle(84, 128, 5)} ${circle(104, 126, 5)}`,
      role: 'accent',
    },
    { d: 'M38 110Q36 118 24 116M112 110Q124 112 138 106', role: 'soft' },
    { d: 'M40 48L44 60L50 48M84 40L90 54L96 40M108 66L112 78L116 66' },
    {
      d: 'M4 152Q14 142 24 150Q34 158 46 150Q58 142 70 150Q82 158 94 150Q106 142 118 150Q130 158 142 148Q150 144 158 150',
    },
    {
      d: 'M14 166q10 -6 20 0 t20 0 M90 166q10 -6 20 0 t20 0 M40 182q10 -6 20 0 t20 0 t20 0',
      role: 'ambient',
    },
    { d: 'M20 132L16 140M138 130L142 138M130 144L134 148', role: 'ambient' },
  ],
  // The food down the front of his robes, in tint, and the cup he would like
  // filled: chapter 73. His hair and his build are ours.
  'poliakoff': [
    {
      d: 'M38 74Q24 50 38 34L32 24L50 26Q62 8 82 18L94 10L98 22Q122 26 118 48Q122 60 114 76L108 62L96 68L88 58L76 70L66 58L56 70L48 60Z',
    },
    {
      d: 'M38 72Q26 74 32 90L40 94Q42 122 76 126Q112 122 114 94L122 90Q128 74 115 72M70 76Q60 96 78 98Q92 96 84 78',
    },
    {
      d: 'M50 78L64 82M90 82L104 78M54 110L62 104M100 110L92 104',
      role: 'soft',
    },
    {
      d: 'M52 120Q30 128 18 142L10 174M100 120Q118 126 128 138M52 120Q56 142 76 146Q96 142 100 120',
    },
    { d: 'M76 146V174', role: 'soft' },
    {
      d: 'M62 136Q56 150 64 152Q70 148 66 158Q60 168 68 172M84 142Q92 150 84 156Q80 162 88 166M96 150H97M54 164H55',
      role: 'accent',
    },
    {
      d: 'M122 92H152Q152 116 137 118Q122 116 122 92ZM137 118V134M126 136H148',
    },
    {
      d: 'M128 138Q118 144 124 152Q118 160 128 164L140 174M146 138Q154 146 150 160L154 174M128 150H140',
    },
    { d: 'M128 100Q130 108 134 111', role: 'soft' },
    { d: 'M28 150L24 166M40 148L38 168', role: 'ambient' },
    shadow(80, 188, 46),
  ],
  // A wandmaker's hands at the bench, with a wand, in tint, rather thicker than
  // most, like the one of his that Ollivander checks: chapter 75. The knife and
  // the bench are ours.
  'gregorovitch': [
    {
      d: 'M25.9 101.0L10.1 107.4L13.9 116.6L29.6 110.3M56.5 88.7L62.0 86.4V95.7L60.2 97.9M62.4 87.3L146.4 55.1L148.3 59.7L65.4 94.8',
      role: 'accent',
    },
    {
      d: 'M28 114Q22 102 30 97Q33 89 40 92Q45 85 51 89Q58 86 60 94Q65 104 60 113L56 124M28 114L32 130',
    },
    { d: 'M30 97L34 107M40 92L44 103M51 89L54 99', role: 'soft' },
    { d: 'M28 132L58 123L62 135L31 145ZM31 145L10 188M62 135L54 188' },
    {
      d: 'M102 124Q94 114 98 104Q98 96 106 98Q112 92 118 98Q126 96 128 104Q134 112 128 126',
    },
    { d: 'M98 104L108 108M106 98L114 104M118 98L122 106', role: 'soft' },
    { d: 'M98 108L92 104L72 90Q74 102 84 110L97 115' },
    { d: 'M100 124L131 127L130 140L98 136ZM98 136L96 188M130 140L150 188' },
    {
      d: 'M70 132Q64 126 70 121Q78 120 76 128M80 146Q86 134 94 142M72 156Q76 150 82 154M66 114L70 110',
    },
    { d: 'M26 40H134L158 150M26 40L2 150' },
    { d: 'M40 50L84 46L85 50L41 55Z', role: 'soft' },
    {
      d: 'M22 74H52M100 48H124M16 94H24M136 84H142M140 106H148M66 172H88M134 136H150M8 136H20',
      role: 'ambient',
    },
  ],
  // The black one: low as a lizard, horned, her spiked tail, in tint, over
  // her back: chapter 76.
  'hungarian-horntail': [
    {
      d: 'M52 122Q44 108 30 110L8 124Q2 130 6 136L28 137L14 144L32 148Q44 146 52 140',
    },
    { d: 'M30 110Q32 96 20 88Q36 90 41 108M42 110Q50 98 46 84Q56 98 51 117' },
    { d: 'M52 122Q70 106 96 112Q122 112 130 134M52 140Q72 154 98 152' },
    {
      d: 'M130 134Q156 108 148 70Q136 30 94 28Q68 28 60 50L72 50Q80 40 96 41Q126 46 134 78Q136 100 120 116M149 80L160 76L148 66M142 53L154 42L134 41M123 34L128 18L111 30M98 28L96 12L84 30M72 35L60 22L62 46M60 50L42 52L56 63L72 50',
      role: 'accent',
    },
    {
      d: 'M70 114Q56 90 58 64L66 58L70 66Q92 64 112 78Q102 82 102 92Q92 92 92 102Q84 102 82 110',
    },
    { d: 'M70 66L75 110M70 66Q86 76 92 102M70 66Q90 70 102 92', role: 'soft' },
    {
      d: 'M62 149L54 164L40 168M54 164L50 174M54 164L62 173M116 118Q92 130 108 152L102 166L88 170M102 166L100 176M102 166L114 174M108 152Q134 154 130 134',
    },
    {
      d: 'M18 122L24 118M58 134L64 126M68 142L76 132M80 146L88 136M114 142L120 132',
      role: 'ambient',
    },
    { d: 'M12 180L32 184M118 180L146 176', role: 'ambient' },
    shadow(80, 186, 62),
  ],
  // The red one: the fringe of fine gold spikes round her face, in tint, and
  // the mushroom of fire she shoots: chapter 76.
  'chinese-fireball': [
    {
      d: 'M64 90Q62 76 76 74Q88 74 90 86L104 78Q106 70 114 72Q122 74 122 84L118 92L100 99L120 104Q122 114 110 118Q96 126 82 130',
    },
    {
      d: 'M65.6 73.4L48.7 56.3L56.3 79.1L34.7 68.5L49.3 87.6L25.4 84.7L45.6 97.9L22.0 103.0L45.4 108.9L24.8 121.4L48.8 119.3L33.4 137.9L55.4 128.1L47.0 150.7L64.6 134.1',
      role: 'accent',
    },
    { d: `${circle(76, 87, 7)} M110 79Q113 77 115 80M100 99Q92 102 88 98` },
    { d: 'M110 95L111 100M104 97L105 102', role: 'soft' },
    { d: 'M50 138Q26 152 20 178M88 130Q80 154 92 178' },
    {
      d: 'M124 92Q134 82 128 58M114 66Q118 62 116 58M90 56Q76 54 80 40Q78 26 94 24Q100 8 118 12Q136 4 144 20Q158 24 154 40Q158 54 142 58Q134 62 128 58H116Q102 64 90 56Z',
    },
    {
      d: 'M92 42Q96 34 104 38M116 24Q124 18 130 26M132 44Q140 40 144 46',
      role: 'soft',
    },
    {
      d: 'M62 138Q72 146 84 144M50 148Q64 160 84 157M40 164Q60 174 85 171',
      role: 'soft',
    },
    { d: 'M36 160L42 150M30 174L36 164', role: 'ambient' },
    shadow(66, 188, 54),
  ],
  // The silvery-blue one, on the wing, with her blunt snout and her long
  // pointed horns, in tint: chapter 76. The flight is ours.
  'swedish-short-snout': [
    {
      d: 'M44 88Q30 84 20 92L12 92Q6 96 8 106L12 112L30 110L14 118Q16 128 30 126Q48 126 62 116M44 88Q56 90 66 96',
    },
    {
      d: 'M36 86Q38 54 78 34Q60 60 52 89M22 90Q16 62 36 40Q34 64 36 86',
      role: 'accent',
    },
    { d: 'M12 99L16 98M26 97L36 101', role: 'soft' },
    {
      d: 'M66 96Q88 98 102 108Q130 118 152 92L149 105L160 108Q134 138 100 128Q78 126 62 116',
    },
    {
      d: 'M78 98Q78 48 114 6Q116 24 130 28Q126 44 138 54Q124 60 126 78Q110 82 102 108',
    },
    {
      d: 'M86 100Q90 52 114 6M93 103Q104 58 130 28M98 106Q112 74 138 54',
      role: 'soft',
    },
    { d: 'M72 121Q56 146 28 154Q46 158 50 170Q62 162 74 168Q78 148 94 127' },
    { d: 'M78 123Q66 150 50 170', role: 'soft' },
    {
      d: 'M104 128L108 144L100 152M108 144L115 153M120 128L128 140L122 150M128 140L137 147',
    },
    {
      d: 'M60 104L66 108M74 106L80 112M88 110L94 116M104 114L110 120',
      role: 'ambient',
    },
    { d: 'M20 182H60M84 184H126M102 172H142', role: 'ambient' },
  ],
  // The smooth-scaled green one, up on her hind legs and stamping, her long
  // neck and back in tint: chapter 76.
  'common-welsh-green': [
    {
      d: 'M62 40Q86 40 84 64Q80 86 98 104Q120 124 112 150Q122 166 138 160Q150 152 142 136',
      role: 'accent',
    },
    {
      d: 'M62 40Q50 22 32 32L14 42Q12 50 22 52L40 54Q56 56 62 66Q60 88 52 104Q46 126 60 146',
    },
    { d: 'M50 54Q40 52 24 48M44 38Q50 36 54 42', role: 'soft' },
    {
      d: 'M60 146L56 166L40 174H66L74 156M142 136L154 130L156 142L149 144Q152 166 130 174H82L84 158Q92 132 78 126',
    },
    {
      d: 'M54 100L34 92L22 104M34 92L24 88M52 114L34 120L30 134M34 120L22 122',
    },
    { d: 'M90 94Q96 60 128 40Q128 54 142 60Q134 72 140 86Q124 88 110 116' },
    { d: 'M98 98Q108 66 128 40M104 106Q116 80 142 60', role: 'soft' },
    {
      d: 'M66 72Q72 76 78 74M62 88Q72 92 80 88M58 104Q72 110 84 104M58 120Q68 126 76 124',
      role: 'soft',
    },
    { d: 'M22 42H23', role: 'soft' },
    shadow(84, 184, 60),
  ],
  // A child of eight at the most with clouds of silvery hair, in tint, wet
  // from the lake: chapter 83. The blanket is ours.
  'gabrielle-delacour': [
    {
      d: 'M60 78Q56 56 82 46Q104 56 100 78Q104 92 114 98Q108 108 118 114Q108 122 116 128M60 78Q56 92 46 98Q52 108 42 114Q52 122 44 128M44 128Q22 134 28 118Q12 112 24 98Q10 86 26 74Q18 56 36 48Q40 26 62 28Q80 14 98 28Q122 26 124 48Q142 56 134 74Q150 86 136 98Q148 112 132 118Q138 134 116 128',
      role: 'accent',
    },
    {
      d: 'M60 78Q58 106 80 110Q102 106 100 78M65 77L74 75M86 75L95 77M80 88L78 94L82 95',
    },
    { d: 'M74 109V118M87 109V118' },
    {
      d: 'M74 118Q50 122 42 138Q32 152 32 176M87 118Q110 122 118 138Q128 152 128 176',
    },
    { d: 'M60 122L88 156L104 124M52 128L84 168M88 156L70 176M112 130L96 148' },
    {
      d: 'M36 66Q40 44 62 40M124 66Q120 44 100 40M34 84Q46 92 34 104M126 84Q114 92 126 104',
      role: 'soft',
    },
    { d: 'M44 152L42 172M116 152L118 172M100 160L102 174', role: 'soft' },
    {
      d: 'M14 136Q10 144 14 146Q18 144 14 136M146 130Q142 138 146 140Q150 138 146 130M22 156Q18 164 22 166Q26 164 22 156',
    },
    shadow(80, 188, 54),
  ],
  // The chief of the merpeople with her wild hair, a spear, and the ropes of
  // pebbles her people wear, in tint: chapter 83.
  'murcus': [
    {
      d: 'M54 72Q36 80 24 68Q12 58 2 66Q8 46 26 48Q18 32 4 30Q20 18 38 30Q40 14 30 4Q52 4 60 20Q70 12 70 0Q86 8 86 22Q98 18 106 8Q112 24 104 34Q116 36 124 30Q124 46 112 52Q112 62 122 68Q110 76 101 70M60 44Q46 46 36 40M76 34Q78 26 72 20M98 46Q104 44 108 40',
    },
    {
      d: 'M54 58Q52 40 78 34Q102 40 102 58L96 78L78 90L60 78ZM62 54L74 60M84 60L95 54M78 60L74 72L82 72',
    },
    {
      d: 'M68 84V94M88 84V94M68 94Q46 96 40 110L34 132L46 136L54 114M88 94Q108 96 116 108L134 102L130 92',
    },
    {
      d: `${circle(62, 99, 3.5)} ${circle(70, 105, 3.5)} ${circle(79, 107, 3.5)} ${circle(88, 104, 3.5)} ${circle(95, 98, 3.5)} ${circle(66, 114, 3)} ${circle(78, 118, 3.5)} ${circle(91, 113, 3)}`,
      role: 'accent',
    },
    {
      d: 'M54 114Q58 130 52 142Q50 168 82 174Q108 176 118 160Q106 160 90 154Q96 140 104 116',
    },
    {
      d: 'M118 160Q120 142 136 138Q134 150 128 156Q142 156 150 168Q132 174 118 160',
    },
    { d: 'M138 190V34M138 34L131 24L138 6L145 24Z' },
    { d: 'M130 92Q142 90 146 98Q146 106 134 104' },
    {
      d: 'M56 146q6 5 12 0 q6 5 12 0 q6 5 12 0 M60 158q6 5 12 0 q6 5 12 0',
      role: 'soft',
    },
    {
      d: `${circle(16, 100, 4)} ${circle(24, 86, 2.5)} M10 184q10 -6 20 0 t20 0`,
      role: 'ambient',
    },
  ],
  // The crude stone houses, and the merperson carved from a boulder, in tint,
  // in the square: chapter 83.
  'merpeople-village': [
    { d: 'M52 168L56 152L68 146L98 148L108 154L112 168Z' },
    {
      d: 'M70 58Q62 42 80 36Q98 42 90 58L102 64L108 88L96 104L92 98L98 86L94 78Q94 98 90 108Q106 122 104 136Q114 136 122 126L112 114L126 116L138 106L134 124Q128 146 104 148H76Q62 132 70 108Q66 98 66 78L62 86L68 98L64 104L52 88L58 64Z',
      role: 'accent',
    },
    {
      d: 'M72 54Q66 62 68 70M88 54Q94 62 92 70M74 116q5 4 10 0 q5 4 10 0 M76 126q5 4 10 0 q5 4 10 0 M80 136q5 4 10 0',
      role: 'soft',
    },
    {
      d: 'M4 168V104L10 92L38 88L46 100V168M114 104L122 88L148 92L156 104V168',
    },
    {
      d: 'M16 110L31 108L33 122L17 124ZM20 168V142L34 140V168M145 108L151 109V118L145 117ZM136 168V142L148 144V168',
    },
    {
      d: 'M14 90L18 62L40 58L44 84M118 82L124 54L146 58L148 90M26 70H34V78H26ZM131 68H139V76H131Z',
    },
    {
      d: 'M4 128L12 126M38 104L45 108M38 130L46 132M150 134L156 132M6 148L14 147',
      role: 'soft',
    },
    {
      d: 'M10 192Q4 182 12 176Q18 170 12 160M46 192Q40 184 48 178M146 192Q154 182 148 176Q142 170 150 160M116 192Q122 184 114 178',
    },
    {
      d: `${circle(56, 22, 4)} ${circle(64, 10, 2.5)} ${circle(104, 28, 3)}`,
      role: 'ambient',
    },
    {
      d: 'M64 180H98M22 184H36M124 184H136M4 30q10 -6 20 0 t20 0 M112 16q10 -6 20 0 t20 0',
      role: 'ambient',
    },
  ],
  // The young hedges, low walls that cross each other, the ones at the centre
  // in tint: chapter 85. Their plan is ours.
  'triwizard-maze': [
    {
      d: 'M65.0 152.0L5.0 152.0L37.1 52.3L122.9 52.3L155.0 152.0L92.0 152.0L91.3 138.8L139.4 138.8L117.3 57.0L42.7 57.0L20.6 138.8L65.8 138.8ZM5.0 152.0L5.0 162.0L65.0 162.0L65.0 152.0M92.0 152.0L92.0 162.0L155.0 162.0L155.0 152.0',
    },
    {
      d: 'M85.1 116.5L41.9 116.5L51.9 64.8L104.4 64.8L113.1 116.5L102.9 116.5L101.9 108.1L103.1 108.1L98.4 69.7L57.7 69.7L52.0 108.1L84.9 108.1ZM41.9 116.5L41.9 125.0L85.1 125.0L85.1 116.5M102.9 116.5L102.9 125.0L113.1 125.0L113.1 116.5',
    },
    {
      d: 'M73.2 96.3L66.3 96.3L67.7 78.2L88.2 78.2L89.1 96.3L82.3 96.3L82.2 91.4L83.3 91.4L83.2 82.3L72.6 82.3L72.2 91.4L73.3 91.4ZM66.3 96.3L66.3 103.9L73.2 103.9L73.2 96.3M82.3 96.3L82.3 103.9L89.1 103.9L89.1 96.3',
      role: 'accent',
    },
    {
      d: 'M35.2 84.9L48.0 84.9M33.7 90.4L46.9 90.4L46.9 97.8L33.7 97.8M105.6 71.9L121.3 71.9M106.4 76.5L122.6 76.5L122.6 83.3L106.4 83.3',
    },
    {
      d: 'M14.0 158.0q3 -4 6 0M32.0 158.0q3 -4 6 0M50.0 158.0q3 -4 6 0M101.0 158.0q3 -4 6 0M119.0 158.0q3 -4 6 0M137.0 158.0q3 -4 6 0M49.5 121.6q3 -4 6 0M64.7 121.6q3 -4 6 0',
      role: 'soft',
    },
    { d: 'M70 178H94M62 187H102M8 50H34M118 46H152', role: 'ambient' },
  ],
  // The sphinx across the path between the hedges, her hair in tint: chapter
  // 88.
  'maze-sphinx': [
    {
      d: 'M60 24Q48 28 47 42L48 50L38 62L45 65L43 71L46 75Q46 86 58 86L68 82M62 84L64 94M50 47L60 44',
    },
    {
      d: 'M60 24Q64 8 84 10Q108 14 108 46Q110 82 98 112Q84 104 78 88Q66 76 70 54Q60 44 60 24',
      role: 'accent',
    },
    { d: 'M88 22Q100 48 94 98M76 22Q88 42 82 84', role: 'soft' },
    {
      d: 'M64 92Q48 98 52 120L50 160Q34 160 32 172H62L68 130M78 100Q74 124 76 160Q64 160 62 172H90Q92 150 90 134',
    },
    {
      d: 'M104 88Q126 100 132 130Q140 160 130 172H90M90 134Q100 118 116 128Q128 142 114 160Q102 160 100 172',
    },
    { d: 'M132 162Q154 158 150 132Q146 112 152 96' },
    { d: 'M152 96Q138 86 148 68Q160 80 152 96' },
    {
      d: 'M38 166V172M46 166V172M68 166V172M76 166V172M106 166V172M116 166V172M58 104Q64 110 70 106',
      role: 'soft',
    },
    {
      d: 'M4 150V44Q10 34 18 42Q26 32 34 42M112 42Q120 32 128 42Q136 32 144 42Q150 36 156 44V60M34 42V60M112 42V84',
      role: 'ambient',
    },
    {
      d: 'M10 62q5 -6 10 0 M16 86q5 -6 10 0 M8 110q5 -6 10 0 M18 132q5 -6 10 0 M124 62q5 -6 10 0 M122 84q5 -6 10 0',
      role: 'ambient',
    },
    shadow(84, 184, 60),
  ],
} satisfies Record<string, Stroke[]>

/** Their later stages. */
export const GOBLET_TOURNAMENT_STAGES: Redrawings = {
  // Sirius tells Harry where he knows him from.
  'igor-karkaroff': [
    { ...NOT_SHOWN, chapter: 76, film: 4, value: KARKAROFF_CELL },
    // He has fled. The book alone.
    { ...NOT_SHOWN, chapter: 92, value: KARKAROFF_GONE },
  ],
  // Her wand has a hair of her grandmother's in it. The book alone.
  'fleur-delacour': [
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        { d: FLEUR_HAIR },
        ...FLEUR_FACE,
        { d: 'M141 138L143 64L148 64L147 138M141 156L140 172H146L147 156' },
        {
          d: 'M134 138H150Q156 142 152 147Q155 153 149 156H136Q130 148 134 138ZM137 147H151M134 156L136 174M149 156L154 174',
        },
        {
          d: 'M154 42Q142 50 140 60Q140 72 149 76Q156 84 148 92Q136 98 139 108Q152 112 152 122Q150 130 140 132',
          role: 'accent',
        },
      ],
    },
  ],
  // Hagrid says what he takes her to be. The book alone.
  'madame-maxime': [{ ...NOT_SHOWN, chapter: 80, value: MAXIME_TALL }],
  // They have grown, and have armour. The book alone.
  'blast-ended-skrewts': [{ ...NOT_SHOWN, chapter: 75, value: SKREWT_GROWN }],
  // The night of the third task.
  'triwizard-maze': [{ ...NOT_SHOWN, chapter: 88, film: 4, value: MAZE_GROWN }],
}
