import type { Stroke } from '~/lib/view/records'

// The plain and accent lines also have to read alone in a browser tab.
export const EMBLEMS: Partial<Record<string, Stroke[]>> = {
  'one-piece': [
    { d: 'M39 114 C32 39 115 30 119 100' },
    { d: 'M38 101 Q78 111 117 87 L119 100 Q81 126 39 114 Z', role: 'accent' },
    { d: 'M38 106 C-32 137 48 152 119 126 C164 110 151 93 118 96' },
    { d: 'M22 131 Q72 143 135 111 M51 76 Q60 61 78 61', role: 'soft' },
    { d: 'M93 70 l-5 8 M102 75 l-5 8 M109 82 l-4 6', role: 'ambient' },
    {
      d: 'M9 151 Q23 142 37 150 T65 150 T93 150 T121 150 Q136 142 151 150 M35 164 Q45 170 56 164 M104 163 Q116 169 127 163',
      role: 'ambient',
    },
  ],
  // An anonymous licence. The X is drawn as a single outline.
  'hunter-x-hunter': [
    {
      d: 'M23 56 L108 39 Q116 37 118 46 L141 153 Q143 161 135 163 L50 180 Q42 182 40 174 L17 66 Q15 58 23 56 Z',
    },
    {
      d: 'M44 87 L64 83 L78 95 L86 79 L106 75 L91 106 L117 129 L97 133 L83 121 L75 137 L55 141 L70 110 Z',
      role: 'accent',
    },
    { d: 'M20 78 L121 57 M37 158 L138 137', role: 'soft' },
    {
      d: 'M32 65 L57 60 M93 53 L105 51 M55 166 L68 163 M79 161 L126 151',
      role: 'soft',
    },
    { d: 'M30 90 L41 143 M114 73 L125 126', role: 'ambient' },
  ],
  'game-of-thrones': [
    { d: 'M32 131 L13 66 L55 99 L80 42 L105 99 L147 66 L128 131' },
    { d: 'M32 131 Q80 146 128 131 L125 152 Q80 167 35 152 Z', role: 'accent' },
    { d: 'M45 91 L48 57 L66 74 M94 74 L112 57 L115 91', role: 'soft' },
    {
      d: 'M80 79 L90 106 L80 123 L70 106 Z M30 94 L44 120 M130 94 L116 120',
      role: 'soft',
    },
    {
      d: 'M43 144 L60 147 M100 147 L117 144 M75 149 L80 144 L85 149 L80 154 Z',
      role: 'soft',
    },
    { d: 'M26 169 Q80 181 134 169', role: 'ambient' },
  ],
  // Round glasses, taped at the bridge, under a bolt.
  'harry-potter': [
    { d: 'M20 124 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0' },
    { d: 'M84 124 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0' },
    { d: 'M94 34 L66 66 L82 69 L62 100 L102 63 L85 59 Z', role: 'accent' },
    { d: 'M73 113 L88 113 L89 124 L72 124 Z M77 113 V124 M83 113 V124' },
    { d: 'M20 120 L8 108 M140 120 L152 108', role: 'soft' },
    { d: 'M32 114 Q38 104 48 103 M96 114 Q102 104 112 103', role: 'soft' },
    { d: 'M24 172 Q80 181 136 172', role: 'ambient' },
  ],
}
