import { circle, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * What a person of the third story shows until #2741 to #2743 draw them: a bust
 * with a blank head and no face. It stands for nobody, so it tells nothing.
 */
const PERSON: Stroke[] = [
  { d: circle(80, 58, 19) },
  { d: 'M72 76 V88 M88 76 V88', role: 'soft' },
  { d: 'M72 88 Q44 92 38 118 L36 150 M88 88 Q116 92 122 118 L124 150' },
  { d: 'M64 90 Q80 104 96 90', role: 'accent' },
  { d: 'M56 112 Q60 130 58 148 M104 112 Q100 130 102 148', role: 'soft' },
  { d: 'M30 150 H130', role: 'ambient' },
  shadow(80, 154, 46),
]

/** The same for a place: a signpost with a blank board. */
const PLACE: Stroke[] = [
  { d: 'M76 60 V148 M84 60 V148' },
  { d: 'M40 62 H112 L126 78 L112 94 H40 Z', role: 'accent' },
  { d: 'M74 60 V48 H86 V60', role: 'soft' },
  { d: 'M60 148 Q70 140 80 148 Q92 140 102 148', role: 'soft' },
  { d: 'M50 72 H66 M50 84 H58', role: 'ambient' },
  shadow(80, 154, 40),
]

/** The same for a creature: an empty hook on a stable door. */
const CREATURE: Stroke[] = [
  { d: 'M44 40 H116 V150 H44 Z' },
  { d: 'M44 92 H116' },
  { d: `${circle(80, 70, 4)} M80 74 Q80 84 88 84`, role: 'accent' },
  { d: 'M62 92 V150 M80 92 V150 M98 92 V150', role: 'soft' },
  { d: 'M30 150 H130', role: 'ambient' },
  shadow(80, 156, 46),
]

/** The third story’s drawings, with placeholders for the remaining records. */
export const PRISONER_OF_AZKABAN_DRAWINGS = {
  'the-prisoner-of-azkaban': PLACE,
  // Sirius as a young man when named in chapter 1, dark hair swept back.
  'sirius-black': [
    {
      d: 'M38 79C18 40 56 10 82 22C114 5 146 43 126 78Q140 102 130 127L118 115L119 135L97 122M39 78Q22 90 28 129L40 118L45 132L61 120',
    },
    {
      d: 'M35 79Q64 68 75 37Q83 63 120 71L116 55Q132 81 118 105M78 42Q57 54 48 48',
      role: 'accent',
    },
    {
      d: 'M43 78L47 106L70 133L87 134L112 110L120 73M54 76L72 72M90 73L107 69M55 82Q63 87 70 81M92 80Q100 84 106 78M81 77L75 98L82 100M66 110Q77 116 96 107',
    },
    {
      d: 'M62 124L58 141L22 154L13 174M99 123L104 140L139 153L149 174M41 147L62 164L75 150L59 138M119 146L99 164L87 150L103 137',
    },
    {
      d: 'M79 28Q54 22 39 56M90 31Q110 33 120 48M34 110L38 94M99 93L108 89',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The weary eyes, streaks of grey and darned robes on the train (chapter 40).
  'remus-lupin': [
    {
      d: 'M34 77Q22 34 49 32L43 22L65 26Q77 8 103 25L122 21L115 35Q138 40 125 82L114 68L109 45Q84 47 71 59L75 44L43 63L42 84Z',
    },
    {
      d: 'M42 79L48 109L66 136L84 141L106 123L118 83M50 72L69 67M88 68L109 72M51 79L70 80Q59 88 51 79M89 80L108 79Q99 87 89 80M80 77L72 103L82 104M65 118L85 115L92 118',
    },
    {
      d: 'M35 68L48 45M41 69L59 42M120 59L108 37M62 149L43 141L31 159L51 169ZM37 148L43 153M42 143L47 148M51 162L57 167',
      role: 'accent',
    },
    {
      d: 'M58 124L58 137L20 146L10 174M100 129L104 139L141 150L148 174M60 138L79 167L104 139M69 153L58 175M93 152L105 175',
    },
    {
      d: 'M54 90Q62 94 69 89M89 89Q98 95 105 90M54 98L60 108M102 97L95 109M122 146L116 154L129 166',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The glasses, shawls and beads in Divination (chapter 41).
  'sybill-trelawney': [
    {
      d: 'M36 56C19 35 58 13 75 21Q113 5 126 53Q153 66 133 87Q154 99 130 126L141 146L102 132M34 54Q8 58 23 90Q6 117 31 130L16 146L54 134M48 91L54 112L80 137L106 112L112 91',
    },
    {
      d: 'M24 72a26 26 0 1 0 52 0a26 26 0 1 0 -52 0M84 72a26 26 0 1 0 52 0a26 26 0 1 0 -52 0M76 71H84M39 72a11 13 0 1 0 22 0a11 13 0 1 0 -22 0M99 72a11 13 0 1 0 22 0a11 13 0 1 0 -22 0',
      role: 'accent',
    },
    {
      d: 'M33 72Q49 50 68 72Q51 95 33 72ZM92 72Q110 50 127 72Q109 95 92 72ZM50 67V77M110 67V77M80 82L73 102L83 103M70 115L88 115',
    },
    {
      d: 'M64 124L58 141L13 160L9 174M96 124L102 141L147 160L151 174M40 149L58 174M119 149L104 174M56 145a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M65 154a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M75 160a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M87 154a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M96 145a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
    },
    {
      d: 'M39 43Q68 23 117 41M64 37L78 46L90 35M32 101Q21 110 37 119M126 102Q139 113 123 119',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  'aunt-marge': PERSON,
  'tom-the-barman': PERSON,
  'bathilda-bagshot': PERSON,
  'wendelin-the-weird': PERSON,
  'colonel-fubster': PERSON,
  'stan-shunpike': PERSON,
  'ernie-prang': PERSON,
  'madam-marsh': PERSON,
  'florean-fortescue': PERSON,
  'cassandra-vablatsky': PERSON,
  'madam-rosmerta': PERSON,
  'davey-gudgeon': PERSON,
  'macnair': PERSON,
  'azkaban': PLACE,
  'hogsmeade': PLACE,
  'knight-bus': PLACE,
  'fortescues-parlour': PLACE,
  'magical-menagerie': PLACE,
  'honeydukes': PLACE,
  'shrieking-shack': PLACE,
  'three-broomsticks': PLACE,
  'zonkos-joke-shop': PLACE,
  'professor-kettleburn': PERSON,
  'sir-cadogan': PERSON,
  'professor-vector': PERSON,
  // The Hufflepuff captain’s broad shoulders (chapter 44).
  'cedric-diggory': [
    {
      d: 'M39 79Q20 61 39 36Q43 21 68 23Q87 8 116 25L108 29Q139 38 119 78L111 51Q97 48 88 37L63 63L64 51L47 63L44 80',
    },
    {
      d: 'M40 76L47 110L68 132L91 132L113 111L120 79M51 69L72 74M90 73L109 68M52 81Q59 86 69 80M92 79Q102 85 109 79M79 78L74 96L85 98M64 111Q81 116 98 109M73 123H88',
    },
    {
      d: 'M50 125L80 154L110 124L121 135L80 174L39 135ZM47 134L80 164L113 133',
      role: 'accent',
    },
    {
      d: 'M56 120L53 129M105 120L107 127M39 135L13 144L5 174M121 135L147 144L155 174',
    },
    {
      d: 'M44 47L60 35M98 29L113 39M50 92L60 99M109 92L102 97M26 146L22 161M134 146L138 161',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  'derek': PERSON,
  // Ravenclaw’s Seeker, long dark hair and freckled nose (chapter 48).
  'cho-chang': [
    {
      d: 'M57 131Q36 149 10 126Q42 121 33 80C22 14 92 5 113 38Q135 49 136 93Q137 117 151 122L129 130L137 139L99 128',
    },
    {
      d: 'M42 81Q54 50 95 39Q87 59 62 64M95 39Q110 56 118 80M42 81Q46 117 79 134Q111 120 118 80M51 74Q60 68 72 73M89 72Q103 66 111 73M50 82Q60 87 70 81M90 81Q100 87 110 80M80 86L76 99L83 100M65 109Q79 120 95 108M65 127L61 141M95 126L98 141',
    },
    {
      d: 'M51 136L80 158L105 137L117 143L80 174L41 143ZM49 142L80 166L109 143',
      role: 'accent',
    },
    {
      d: 'M41 143L15 155L9 174M117 143L145 155L151 174M65 90H66M70 94H71M75 91H76M84 91H85M89 95H90M94 90H95',
    },
    {
      d: 'M44 61Q48 43 70 34M37 110Q45 124 31 128M116 54Q131 83 126 106L131 117',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  'roger-davies': PERSON,
  'warrington': PERSON,
  'montague': PERSON,
  'derrick': PERSON,
  'bole': PERSON,
  'defence-classroom': PLACE,
  'divination-classroom': PLACE,
  'trevor': CREATURE,
  'ripper': CREATURE,
  'crookshanks': CREATURE,
  'dementors': CREATURE,
  'buckbeak': CREATURE,
  'binky': CREATURE,
  'bilius': PERSON,
  'peter-pettigrew': PERSON,
  'hogwarts-lake': PLACE,
} satisfies Record<string, Stroke[]>
