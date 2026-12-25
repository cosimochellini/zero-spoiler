import type { Drawings } from '~/data/art/stroke'
import { shadow } from '~/lib/svg/primitives'

/** The drawings of the groups Thriller Bark’s characters add (#2013). */
export const thrillerBarkFactionArt = {
  // A loose shadow twisting free, with nobody to cast it: the crew brings out
  // the shadows it has caught and pushes one into Luffy, in chapter 476 and
  // episode 370. The wiki finds no flag of theirs.
  'rolling-pirates': [
    {
      d: 'M78 14 C62 14 52 26 53 40 C54 50 59 56 64 60 C48 64 38 74 32 88 C27 100 18 104 8 102 C14 114 28 116 38 108 C44 104 48 98 52 92 C54 108 52 122 60 136 C70 152 92 152 104 164 C112 172 108 184 96 184 C88 184 85 177 89 171 C74 172 72 192 90 196 C112 200 130 184 124 164 C118 146 100 142 98 124 C97 112 102 102 104 92 C112 100 124 100 132 92 C140 84 142 72 154 66 C140 58 126 62 120 72 C116 78 110 76 104 70 C100 65 96 62 92 60 C99 55 104 48 104 39 C104 25 94 14 78 14 Z',
      role: 'accent',
    },
    {
      d: 'M58 34 L70 20 M56 46 L82 18 M62 54 L92 21 M70 58 L99 27 M80 59 L102 36 M48 82 L68 62 M46 94 L80 62 M54 98 L92 63 M56 108 L102 69',
      role: 'soft',
    },
    {
      d: 'M56 122 L103 80 M60 132 L98 98 M68 140 L97 115 M80 145 L99 129 M92 150 L105 139 M101 157 L114 146 M110 164 L121 154 M113 173 L124 163',
      role: 'soft',
    },
    {
      d: 'M112 86 C120 88 128 84 134 76 M20 106 C28 106 36 102 42 94',
      role: 'soft',
    },
    {
      d: 'M20 78 C14 72 14 64 20 58 M140 106 C148 110 150 118 146 126 M44 150 C36 154 34 162 38 170 M128 30 C134 34 136 40 134 47',
      role: 'ambient',
    },
  ],
  // The giant scissors that cut the shadow of each of them off its owner.
  // Moria uses them on Luffy in episode 349, and the shadows return where the
  // association is named. Spoil’s lantern is his own drawing.
  'thriller-bark-victims-association': [
    {
      d: 'M122 8 L106.8 25 L75.5 83.1 L60.3 120.2 M122 8 L117.5 30.4 L89.8 90.2 L69.3 124.6',
    },
    {
      d: 'M38 8 L53.2 25 L78.8 72.6 M89.3 94.7 L99.7 120.2 M38 8 L42.5 30.4 L70.2 90.2 M81.9 109.8 L90.7 124.6',
    },
    {
      d: 'M19 148 a27 29 0 1 0 54 0 a27 29 0 1 0 -54 0 M29 149 a17 19 0 1 0 34 0 a17 19 0 1 0 -34 0 M87 148 a27 29 0 1 0 54 0 a27 29 0 1 0 -54 0 M97 149 a17 19 0 1 0 34 0 a17 19 0 1 0 -34 0',
      role: 'accent',
    },
    { d: 'M80 88 a4 4 0 1 0 0.01 0 Z' },
    { d: 'M112 30 L84 85 M48 30 L73 79', role: 'soft' },
    {
      d: 'M98 60 L106 44 M96 72 L102 60 M23 134 C20 142 20 152 24 160 M91 134 C88 142 88 152 92 160',
      role: 'ambient',
    },
    shadow(80, 190, 50),
  ],
  // The flag’s emblem: the smiling skull of a buffalo, also the figurehead of
  // the ship in Brook’s memory. Maneless, as first drawn in chapter 104 and
  // episode 63: chapter 487 and episode 380 give the figurehead a mane.
  'rumbar-pirates': [
    {
      d: 'M56 80 C40 82 26 74 20 58 C17 49 18 40 24 32 C10 38 2 52 4 68 C7 88 26 102 52 100 M104 80 C120 82 134 74 140 58 C143 49 142 40 136 32 C150 38 158 52 156 68 C153 88 134 102 108 100',
      role: 'accent',
    },
    {
      d: 'M56 80 C62 68 98 68 104 80 C112 86 112 96 108 102 C108 114 102 122 100 132 L102 154 C104 166 96 172 80 172 C64 172 56 166 58 154 L60 132 C58 122 52 114 52 102 C48 96 48 86 56 80 Z',
    },
    {
      d: 'M58 104 C60 94 72 94 75 104 C75 114 68 119 63 116 C59 113 57 109 58 104 Z M102 104 C100 94 88 94 85 104 C85 114 92 119 97 116 C101 113 103 109 102 104 Z',
    },
    { d: 'M72 134 C68 138 69 146 74 148 M88 134 C92 138 91 146 86 148' },
    {
      d: 'M60 150 C68 161 92 161 100 150 M68 157 V169 M76 159 V172 M84 159 V172 M92 157 V169',
    },
    {
      d: 'M70 76 C73 82 74 86 74 91 M90 76 C87 82 86 86 86 91 M80 112 V128',
      role: 'soft',
    },
    {
      d: 'M6 58 L18 52 M6 74 L21 63 M15 87 L27 72 M29 96 L36 79 M154 58 L142 52 M154 74 L139 63 M145 87 L133 72 M131 96 L124 79',
      role: 'soft',
    },
    { d: 'M92 127 L102 115 M93 136 L99 128 M94 144 L99 138', role: 'ambient' },
  ],
} satisfies Drawings
