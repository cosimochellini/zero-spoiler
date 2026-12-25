import type { Drawings, Redrawings } from '~/data/art/stroke'

/** The drawings of the crews the East Blue's characters add (#2009). */
export const eastBlueFactionArt = {
  // The flag: a skull in profile with big square teeth, a heart on the side of
  // its head and a curl behind its jaw, over two crossed bones. Her ship flies
  // it in episode 1.
  'alvida-pirates': [
    {
      d: 'M98 92 C86 82 81 74 84 66 C87 59 95 60 98 67 C101 60 109 59 112 66 C115 74 110 82 98 92 Z',
      role: 'accent',
    },
    {
      d: 'M38 104 L46 88 C38 60 52 32 82 30 C112 28 130 50 128 78 C127 92 122 102 112 108 L108 128 C106 142 96 150 82 150 L48 150 L46 142',
    },
    {
      d: 'M60 60 C68 60 71 70 70 83 C69 95 65 100 60 100 C54 99 52 90 52 79 C52 69 55 60 60 60 Z',
    },
    {
      d: 'M54 88 L69 73 M56 95 L70 81 M53 79 L66 66 M61 99 L69 91',
      role: 'ambient',
    },
    { d: 'M38 104 H84 V122 H36 Z M46 142 L41 124 H84 V142 Z' },
    {
      d: 'M53 104 L52 122 M68 104 V122 M56 124 L58 142 M70 124 V142',
      role: 'soft',
    },
    { d: 'M84 122 C92 120 98 114 100 104', role: 'soft' },
    {
      d: 'M112 108 C128 104 142 114 140 129 C138 142 121 144 119 132 C118 124 128 121 130 128',
    },
    {
      d: 'M47.5 53.9 L21.4 30.3 A7 7 0 1 0 14.7 31 A7 7 0 1 0 14.6 37.7 L44.4 64.6 M125 56.1 L145.4 37.7 A7 7 0 1 0 145.3 31 A7 7 0 1 0 138.6 30.3 L120.3 46.9 M44.1 133.1 L16.3 164.7 A7 7 0 1 0 17 171.4 A7 7 0 1 0 23.7 171.3 L46.8 145.2 M108 140.5 L134.2 171.2 A7 7 0 1 0 140.9 171.4 A7 7 0 1 0 141.8 164.8 L122.1 141.7',
    },
    { d: 'M56 42 C64 36 74 35 82 36', role: 'soft' },
    {
      d: 'M116 60 L123 53 M117 70 L126 61 M116 81 L127 70 M112 95 L126 81',
      role: 'ambient',
    },
  ],
} satisfies Drawings

/** Where one of them is drawn again. */
export const eastBlueFactionRedrawn: Redrawings = {}
