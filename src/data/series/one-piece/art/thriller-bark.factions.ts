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
  // The flag’s emblem: a human skull with angry eye holes, pointed cheeks and a
  // long toothed jaw that widens downwards, a buffalo’s horns curling up and in
  // from its sides, and two bones crossed behind. The number of teeth is ours.
  'rumbar-pirates': [
    {
      d: 'M54 66 C30 70 8 56 8 34 C8 16 22 6 36 14 C24 16 20 26 25 34 C30 42 42 46 55 46 M106 66 C130 70 152 56 152 34 C152 16 138 6 124 14 C136 16 140 26 135 34 C130 42 118 46 105 46',
      role: 'accent',
    },
    {
      d: 'M55 46 C58 32 68 26 80 26 C92 26 102 32 105 46 M54 66 L43 94 L61 107 L52 158 C66 168 94 168 108 158 L99 107 L117 94 L106 66',
    },
    { d: 'M53 70 L76 80 L73 93 L57 90 Z M107 70 L84 80 L87 93 L103 90 Z' },
    { d: 'M80 94 L75 105 H85 Z' },
    {
      d: 'M57 131 C70 139 90 139 103 131 M61 119 C72 124 88 124 99 119 M66 121 L63 162 M75 123 L74 165 M85 123 L86 165 M94 121 L97 162',
      role: 'soft',
    },
    { d: 'M98 40 L103 50 M91 36 L99 51', role: 'ambient' },
    {
      d: 'M112.3 115.9 L146.3 95.9 A5.6 5.6 0 1 0 148.3 89.5 A5.6 5.6 0 1 0 141.7 88.1 L107.7 108.1 M52.3 108.1 L18.3 88.1 A5.6 5.6 0 1 0 11.7 89.5 A5.6 5.6 0 1 0 13.7 95.9 L47.7 115.9 M45.3 140.4 L15.3 162.4 A5.6 5.6 0 1 0 14 168.9 A5.6 5.6 0 1 0 20.7 169.6 L50.7 147.6 M109.3 147.6 L139.3 169.6 A5.6 5.6 0 1 0 146 168.9 A5.6 5.6 0 1 0 144.7 162.4 L114.7 140.4',
    },
  ],
} satisfies Drawings
