import { circle, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The second story's drawings, from the books' descriptions as the Harry
 * Potter Wiki gives them. No frame of a film was viewed.
 */
export const CHAMBER_OF_SECRETS_DRAWINGS = {
  // The hedge of Privet Drive, and the two huge eyes Harry sees in it on his
  // birthday, in tint: chapter 18.
  'the-chamber-of-secrets': [
    {
      d: 'M12 150 V76 Q10 58 26 56 Q32 40 50 46 Q62 32 80 42 Q98 32 110 46 Q128 40 134 56 Q150 58 148 76 V150',
    },
    { d: 'M8 150 H152' },
    { d: `${circle(60, 98, 14)} ${circle(100, 98, 14)}`, role: 'accent' },
    { d: `${circle(62, 99, 5)} ${circle(98, 99, 5)}` },
    {
      d: 'M36 92 Q42 74 58 76 Q70 74 80 86 Q90 74 102 76 Q118 74 124 92 M38 108 Q44 122 60 120 Q72 122 80 112 Q88 122 100 120 Q116 122 122 108',
    },
    {
      d: 'M28 72 q8 -8 14 0 q-6 6 -14 0 M64 58 q8 -8 14 0 q-6 6 -14 0 M100 60 q8 -8 14 0 q-6 6 -14 0 M120 74 q8 -8 14 0 q-6 6 -14 0',
      role: 'soft',
    },
    {
      d: 'M22 116 q8 -8 14 0 q-6 6 -14 0 M44 136 q8 -8 14 0 q-6 6 -14 0 M74 134 q8 -8 14 0 q-6 6 -14 0 M104 138 q8 -8 14 0 q-6 6 -14 0 M126 118 q8 -8 14 0 q-6 6 -14 0',
      role: 'soft',
    },
    {
      d: 'M16 158 l3 -8 M30 160 l2 -8 M58 158 l3 -8 M92 160 l2 -8 M122 158 l3 -8 M142 160 l2 -8',
      role: 'ambient',
    },
    shadow(80, 170, 62),
  ],
  // His bat's ears, his long nose and his huge eyes, in tint, over the old
  // pillowcase he wears: chapter 19.
  'dobby': [
    {
      d: 'M50 68 Q52 38 80 36 Q108 38 110 68 Q110 100 92 116 Q80 124 68 116 Q50 100 50 68',
    },
    {
      d: 'M51 62 Q28 40 6 46 Q10 78 34 88 Q46 92 54 88 M109 62 Q132 40 154 46 Q150 78 126 88 Q114 92 106 88',
    },
    {
      d: 'M44 70 Q30 56 16 54 Q22 72 40 80 M116 70 Q130 56 144 54 Q138 72 120 80',
      role: 'soft',
    },
    { d: `${circle(65, 72, 12)} ${circle(95, 72, 12)}`, role: 'accent' },
    { d: `${circle(67, 73, 4)} ${circle(93, 73, 4)}` },
    { d: 'M78 78 L76 100 Q80 106 84 100 L82 78' },
    { d: 'M68 110 Q80 116 92 110' },
    { d: 'M74 119 V130 M86 119 V130' },
    {
      d: 'M52 134 Q66 126 74 130 Q80 138 86 130 Q94 126 108 134 L114 184 H46 Z',
    },
    { d: 'M52 134 Q38 146 38 172 M108 134 Q122 146 122 172' },
    {
      d: 'M58 146 L62 178 M80 144 V180 M102 146 L98 178 M46 176 H114',
      role: 'soft',
    },
    { d: 'M56 52 Q66 46 74 52 M86 52 Q94 46 104 52', role: 'soft' },
    { d: 'M92 160 l10 -12 M94 170 l12 -14', role: 'ambient' },
    shadow(80, 192, 44),
  ],
  // The peacock quill he signs his books with, in tint, over a pile of them:
  // chapter 21, told of no more than his fame.
  'gilderoy-lockhart': [
    {
      d: `M66 104 Q84 70 98 44 Q104 14 126 10 Q142 24 130 50 Q116 72 66 104 ${ellipse(119, 32, 8, 11)} ${circle(119, 33, 3)}`,
      role: 'accent',
    },
    { d: 'M54 118 L112 46' },
    {
      d: 'M98 60 L90 58 M92 70 L82 68 M84 80 L74 80 M108 60 L116 62 M100 72 L108 74 M90 84 L96 88',
      role: 'soft',
    },
    { d: 'M24 122 H128 V144 H24 Q16 133 24 122' },
    { d: 'M34 144 H140 Q146 155 140 166 H34 Z' },
    { d: 'M20 166 H126 V188 H20 Q12 177 20 166' },
    {
      d: 'M124 128 H28 M124 134 H27 M124 139 H28 M38 151 H138 M38 157 H139 M122 173 H24 M122 180 H24',
      role: 'soft',
    },
    { d: 'M34 118 Q40 110 46 116 Q50 122 54 118', role: 'soft' },
    {
      d: 'M100 142 l10 -16 M108 142 l10 -16 M112 164 l10 -16 M96 186 l10 -16',
      role: 'ambient',
    },
    shadow(78, 196, 60),
  ],
} satisfies Record<string, Stroke[]>
