import { circle, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The second story's drawings, from the books' descriptions as the Harry
 * Potter Wiki gives them. No frame of a film was viewed.
 */
export const CHAMBER_OF_SECRETS_DRAWINGS = {
  // Hedwig's cage at the Dursleys', shut with a padlock in tint, one white
  // feather on the floor beside it: chapter 18, film 2.
  'the-chamber-of-secrets': [
    { d: 'M34 78 Q34 30 80 26 Q126 30 126 78' },
    { d: `M80 26 V20 ${circle(80, 13, 7)}` },
    { d: 'M34 78 H126 M34 78 V148 M126 78 V148' },
    { d: 'M28 148 H132 V160 H28 Z' },
    {
      d: 'M50 78 V148 M66 78 V94 M66 128 V148 M80 78 V90 M80 128 V148 M94 78 V94 M94 128 V148 M110 78 V148',
    },
    {
      d: 'M50 78 Q50 42 80 26 M66 78 Q66 46 80 26 M80 78 V26 M94 78 Q94 46 80 26 M110 78 Q110 42 80 26',
      role: 'soft',
    },
    {
      d: 'M64 102 H96 V128 H64 Z M71 102 V96 Q71 87 80 87 Q89 87 89 96 V102',
      role: 'accent',
    },
    { d: `${circle(80, 112, 3)} M80 115 V121` },
    { d: 'M118 186 Q126 172 148 170 Q146 186 126 188 Z M112 192 L140 175' },
    { d: 'M34 154 H126', role: 'soft' },
    { d: 'M100 144 l10 -16 M112 142 l8 -12', role: 'ambient' },
    shadow(76, 174, 44),
  ],
  // His bat's ears and his long nose, over the old pillowcase he wears, in
  // tint: chapter 19.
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
    { d: 'M76 66 L72 100 Q80 110 88 100 L84 66' },
    { d: 'M68 46 Q80 42 92 46 M66 53 Q80 49 94 53', role: 'soft' },
    { d: 'M74 119 V130 M86 119 V130' },
    {
      d: 'M52 134 Q66 126 74 130 Q80 138 86 130 Q94 126 108 134 L114 184 H46 Z',
      role: 'accent',
    },
    { d: 'M52 134 Q38 146 38 172 M108 134 Q122 146 122 172' },
    { d: 'M58 146 L62 172 M80 144 V172 M102 146 L98 172', role: 'soft' },
    { d: 'M48 176 H112', role: 'soft' },
    { d: 'M88 160 l10 -12 M90 170 l12 -14', role: 'ambient' },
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

/** The sock that frees him, in tint, over his hand: chapter 35, film 2. */
export const DOBBY_SOCK: Stroke[] = [
  {
    d: 'M68 16 H110 V82 Q112 96 130 100 Q150 106 146 120 Q142 132 120 130 Q82 128 70 106 Q64 94 68 82 Z',
    role: 'accent',
  },
  { d: 'M68 32 H110 M68 82 Q82 86 84 106 M130 100 Q122 112 128 130' },
  {
    d: 'M76 16 V32 M85 16 V32 M94 16 V32 M103 16 V32 M68 48 H110 M68 64 H110',
    role: 'soft',
  },
  {
    d: 'M10 196 L24 156 Q14 140 18 126 Q24 122 30 132 L36 144 L40 116 Q46 110 51 118 L52 142 L62 120 Q70 118 70 128 L64 150 L78 138 Q86 138 83 147 L60 172 L52 196',
  },
  { d: 'M30 156 Q40 150 52 158 M26 176 H54', role: 'soft' },
  { d: 'M92 60 l10 -14 M96 72 l10 -14 M114 122 l10 -12', role: 'ambient' },
  shadow(104, 184, 34),
]
