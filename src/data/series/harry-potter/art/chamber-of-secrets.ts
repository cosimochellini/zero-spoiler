import { moved } from '~/data/art/stroke'
import { circle, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

/**
 * The second story's drawings, from the books' descriptions as the Harry
 * Potter Wiki gives them. No frame of a film was viewed.
 */
export const CHAMBER_OF_SECRETS_DRAWINGS = {
  // The second title (chapter 18). The stone arch and keyhole stand
  // for a secret, leaving the actual entrance for its own chapter.
  'the-chamber-of-secrets': moved(
    [
      { d: 'M23 148V83Q23 39 80 13Q137 39 137 83V148' },
      { d: 'M39 148V84Q39 49 80 31Q121 49 121 84V148Z' },
      { d: 'M49 148V86Q49 56 85 34M49 148L39 139M39 84L49 88' },
      {
        d: 'M63 22L71 36M97 22L89 36M39 41L51 53M121 41L109 53M26 62L41 69M134 62L119 69',
      },
      {
        d: 'M23 83H39M23 104H39L49 108M23 126H39L49 130M121 83H137M121 104H137M121 126H137',
        role: 'soft',
      },
      { d: 'M80 36V65M80 132V148M59 66V87M59 113V144M109 65V140' },
      {
        d: 'M75 102A14 14 0 1 1 86 102L93 123H68ZM76 69L72 63M85 69L89 63M63 92L56 90M98 92L105 90',
        role: 'accent',
      },
      { d: 'M23 148H137V156H23ZM23 156L12 164V174H148V164L137 156M12 164H148' },
      { d: 'M30 157H55M90 169H125M100 48L105 51', role: 'soft' },
      {
        d: 'M42 92L46 98M42 101L46 107M43 69L48 74M30 132L34 137M126 109L132 115M83 45L89 41',
        role: 'ambient',
      },
      shadow(80, 187, 61),
    ],
    'translate(21 24) scale(0.74)',
  ),
  // Large eyes and bat-like ears in Harry’s room (chapter 19).
  'dobby': [
    {
      d: 'M40 71C42 10 119 10 120 71Q120 97 96 122Q80 136 64 122Q40 99 40 71ZM40 60Q23 46 4 46Q12 101 46 94M120 60Q137 46 156 46Q148 101 114 94',
    },
    {
      d: `${circle(58, 75, 15)} ${circle(102, 75, 15)} ${circle(59, 75, 6)} ${circle(101, 75, 6)}`,
      role: 'accent',
    },
    {
      d: 'M77 70L74 104Q81 114 86 104L83 70M61 107Q78 123 99 106M71 125V137M89 125V137M50 142L71 137Q78 148 89 137L110 142L118 176H42ZM49 145Q34 152 33 175M111 145Q126 152 127 175',
    },
    {
      d: 'M64 42Q80 34 96 42M59 51Q77 43 101 51M16 58Q31 65 33 83M144 58Q129 65 127 83M57 152L55 165M105 151L107 165M46 170H114',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
  // The wavy hair and shining smile at Flourish and Blotts (chapter 21).
  'gilderoy-lockhart': [
    {
      d: 'M38 76C3 52 38 22 59 33C88 1 152 20 123 46Q145 55 121 76L111 53Q84 66 63 48Q40 53 38 76Z',
    },
    {
      d: 'M38 72Q23 64 29 89L42 95L51 122L70 135H93L112 118L120 94L132 86Q137 65 122 71M38 72L42 95M122 71L120 94',
    },
    {
      d: 'M46 70Q63 59 73 69M92 69Q103 59 116 67M48 78Q59 74 70 79Q61 86 48 78ZM93 78Q102 72 113 77Q102 85 93 78ZM79 76L73 94Q78 98 88 95',
    },
    {
      d: 'M53 99Q81 108 109 98Q101 121 81 121Q61 121 53 99ZM59 108Q82 116 103 107M81 103V112M70 103V111M92 103V111M126 99V115M118 107H134',
      role: 'accent',
    },
    {
      d: 'M53 124L20 111L42 148L12 164L7 175M107 123L141 111L118 148L147 164L154 175M42 148Q80 176 118 148M26 121L73 153L89 153L136 120',
    },
    {
      d: 'M49 40Q20 38 37 57M71 34C89 15 128 34 106 44Q91 49 82 40M75 128H88',
      role: 'soft',
    },
    shadow(80, 188, 46),
  ],
} satisfies Record<string, Stroke[]>

/** The sock that frees him, in tint, over his hand: chapter 35, film 2. */
export const DOBBY_SOCK: Stroke[] = [
  {
    d: 'M68 16 H110 V82 Q112 96 130 100 Q150 106 146 120 Q142 132 120 130 Q82 128 70 106 Q64 94 68 82 Z',
    role: 'accent',
  },
  { d: 'M68 32 H110 M68 82 Q82 86 84 106 M130 100 Q122 112 128 130' },
  { d: 'M76 16 V32 M85 16 V32 M94 16 V32 M103 16 V32', role: 'soft' },
  {
    d: 'M10 196 L24 156 Q14 140 18 126 Q24 122 30 132 L36 144 L40 116 Q46 110 51 118 L52 142 L62 120 Q70 118 70 128 L64 150 L78 138 Q86 138 83 147 L60 172 L52 196',
  },
  { d: 'M30 156 Q40 150 52 158 M26 176 H54', role: 'soft' },
  { d: 'M92 60 l10 -14 M96 72 l10 -14 M114 122 l10 -12', role: 'ambient' },
  shadow(104, 184, 34),
]
