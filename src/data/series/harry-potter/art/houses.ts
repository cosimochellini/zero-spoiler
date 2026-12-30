import { circle, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The four houses, each by its animal on a small banner hung from a rod. The
 * animals are the books' own (the crest on the school's letters, chapter 3).
 * Which house each belongs to is drawn before a page tells it, because it
 * gives away no plot. No house's colour is shaded in: the tint carries it.
 */
const BANNER: Stroke[] = [
  { d: 'M22 26 H138' },
  { d: `${circle(18, 26, 4)} ${circle(142, 26, 4)}` },
  { d: 'M36 26 V146 L80 172 L124 146 V26' },
  { d: 'M42 36 V142 L80 164 L118 142 V36', role: 'soft' },
  { d: 'M48 26 V31 M64 26 V31 M96 26 V31 M112 26 V31', role: 'ambient' },
  shadow(80, 188, 36),
]

export const HOUSE_DRAWINGS = {
  // The lion rampant, its mane ragged: Gryffindor's.
  gryffindor: [
    ...BANNER,
    {
      d: 'M72 56 Q62 52 58 62 Q50 66 56 74 Q50 82 60 86 Q62 96 72 92 Q82 98 86 88 Q94 82 88 74 Q92 62 82 62 Q80 54 72 56 Z',
      role: 'accent',
    },
    { d: 'M64 70 L54 74 L58 80 L66 80 M66 92 Q62 108 68 124 L60 140 H72' },
    { d: 'M86 88 Q100 102 96 122 L104 138 H92 L84 124 Q76 122 70 116' },
    { d: 'M64 98 L48 94 L46 100 M66 108 L50 112 L50 118', role: 'soft' },
    { d: 'M97 116 Q112 112 106 96 Q102 86 110 80', role: 'soft' },
  ],
  // The snake coiled in an S, its head raised: Slytherin's.
  slytherin: [
    ...BANNER,
    {
      d: 'M62 60 Q84 46 96 62 Q104 78 84 88 Q58 98 60 114 Q64 132 90 130 Q106 128 106 116',
      role: 'accent',
    },
    {
      d: 'M66 70 Q82 58 87 68 Q90 76 76 80 Q48 92 50 116 Q56 144 92 140 Q114 136 106 116',
    },
    { d: 'M62 60 Q50 58 48 68 Q54 76 66 70' },
    { d: 'M48 68 L40 72 M44 70 L42 78', role: 'soft' },
    {
      d: 'M92 64 l-6 6 M78 84 l-5 -5 M60 100 l-7 -3 M56 118 l-6 3 M72 132 l-3 8 M94 130 l2 8',
      role: 'ambient',
    },
  ],
  // The badger on all fours, two stripes along its head: Hufflepuff's.
  hufflepuff: [
    ...BANNER,
    { d: 'M46 104 Q48 92 60 92 Q82 74 104 88 Q116 98 112 118' },
    { d: 'M46 104 Q44 110 52 112 L62 112 Q70 122 92 118 L112 118' },
    { d: 'M46 102 L64 90 M52 111 L70 97', role: 'accent' },
    { d: 'M62 91 Q62 84 68 86 M112 104 Q120 106 118 114', role: 'soft' },
    { d: 'M64 114 L60 132 H70 L74 120 M94 119 L94 132 H104 L106 118' },
    {
      d: 'M78 90 l-4 8 M86 88 l-4 9 M94 89 l-4 9 M102 93 l-4 9',
      role: 'ambient',
    },
  ],
  // The eagle with its wings spread, its head turned: Ravenclaw's.
  ravenclaw: [
    ...BANNER,
    { d: 'M76 70 Q74 56 84 56 Q92 58 90 70', role: 'soft' },
    { d: 'M76 62 L68 66 L76 69' },
    {
      d: 'M76 72 Q60 58 46 62 Q46 86 54 102 Q62 108 72 100 M90 72 Q104 58 116 62 Q116 86 108 102 Q100 108 92 100',
      role: 'accent',
    },
    { d: 'M72 78 Q68 104 82 124 Q96 104 92 78' },
    { d: 'M74 116 L66 138 L82 132 L98 138 L90 116' },
    {
      d: 'M52 72 Q56 84 62 92 M110 72 Q106 84 100 92 M80 88 l2 3 l2 -3 M80 100 l2 3 l2 -3',
      role: 'ambient',
    },
  ],
} satisfies Record<string, Stroke[]>
