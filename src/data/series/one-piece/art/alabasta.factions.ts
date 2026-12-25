import { type Drawings, moved } from '~/data/art/stroke'
import { circle, dots, ellipse, SEA, shadow, star } from '~/lib/svg/primitives'

/**
 * The drawings of the Alabasta saga's own crews, kingdoms and families
 * (`../records/alabasta.factions`), one object or emblem each.
 */
export const alabastaFactionArt = {
  // A horned helmet over a longsword and an axe crossed, the arms of the two
  // captains Mr. 3 speaks of. Chapters 116 to 118, episode 71. The flag is
  // left out: the wiki does not say where it is first seen.
  'giant-warrior-pirates': [
    {
      d: 'M49 72 C25 76 5 54 12 14 C21 36 34 46 57 46 M111 72 C135 76 155 54 148 14 C139 36 126 46 103 46',
      role: 'accent',
    },
    {
      d: 'M20 34 q-6 1 -9 5 M31 45 q-7 4 -9 11 M140 34 q6 1 9 5 M129 45 q7 4 9 11',
      role: 'soft',
    },
    { d: 'M48 86 C48 30 112 30 112 86' },
    { d: 'M44 86 Q80 74 116 86 V99 Q80 87 44 99 Z' },
    { d: 'M80 44 V80 M74 45 V80', role: 'soft' },
    {
      d: dots([
        [54, 90.5],
        [71, 87],
        [89, 87],
        [106, 90.5],
      ]),
      role: 'soft',
    },
    ...moved(
      [
        { d: 'M-6 38 V-60 L0 -76 L6 -60 V38' },
        { d: 'M0 30 V-56', role: 'soft' },
        { d: 'M-17 38 H17 V43 H-17 Z M-3 43 V60 M3 43 V60' },
        { d: circle(0, 65, 5) },
      ],
      'translate(80 142) rotate(60)',
    ),
    ...moved(
      [
        { d: 'M-4 70 V9 M4 70 V9 M-4 70 H4 M-4 -9 V-66 H4 V-9' },
        {
          d: 'M-4 -30 L-26 -20 C-36 -34 -36 -58 -26 -72 L-4 -60 M-25 -29 C-31 -40 -31 -53 -25 -63',
        },
        { d: 'M-4 64 l8 -6 M-4 52 l8 -6 M-4 40 l8 -6', role: 'soft' },
      ],
      'translate(80 142) rotate(-60)',
    ),
    { d: 'M98 60 l8 -8 M100 70 l9 -9 M102 79 l8 -8', role: 'ambient' },
    shadow(80, 192, 56),
  ],
  // The Bliking coming up: a round ship in steel plates that make a star,
  // with a gear on its side and the head of a woolly hippo at the bow.
  // Chapter 131, episode 79.
  'bliking-pirates': [
    {
      d: 'M54 66 C66 46 80 38 98 38 C134 38 154 74 152 140 M34 140 C33 132 33 124 34 118',
    },
    { d: star(100, 88, 27, 12), role: 'accent' },
    {
      d: 'M100 61 V38 M125.7 79.7 L145.3 73 M116 110 L124 121 M84 110 L70 140 M74.3 79.7 L62.6 75.8',
      role: 'soft',
    },
    {
      d: 'M52 66 C42 58 28 62 25 74 C14 75 6 84 7 96 C8 110 22 117 35 113 C47 118 60 112 63 101 C67 88 64 74 52 66 Z',
    },
    { d: 'M29 66 C24 56 34 52 39 60 M50 65 C50 55 61 56 58 66' },
    {
      d: 'M8 92 C16 82 33 84 38 96 C40 104 38 109 33 113 M14 97 q1 -5 5 -4 M25 98 q1 -5 5 -4 M50 84 q6 3 2 9 M57 88 q5 4 0 10 M44 90 q6 3 2 10',
      role: 'soft',
    },
    {
      d: `${circle(136, 124, 7)} M117 140 C116 134 116 128 118 123 L112 119 L117 110 L124 113 C127 110 129 109 131 108 V101 H141 V108 C144 109 147 111 149 113`,
    },
    { d: 'M124 50 l8 -8 M132 58 l9 -9 M139 68 l8 -8', role: 'ambient' },
    {
      d: dots([
        [22, 34],
        [52, 20],
        [98, 18],
        [138, 28],
        [8, 58],
      ]),
      role: 'ambient',
    },
    {
      d: 'M8 146 q10 -12 22 -3 q12 -12 26 -1 q10 -8 20 0 M98 142 q10 -10 22 -1 q14 -12 34 3',
    },
    ...SEA,
  ],
  // Drum Castle under snow, on the flat top of its mountain: the steep hall,
  // the round towers and the gatehouse. Chapter 132, episode 80. The flag on
  // its roof is not drawn: Wapol’s has been burnt, and the one in its place
  // has a story the reader has not been told.
  'drum-kingdom': [
    { d: 'M52 100 V58 L80 14 L108 58 V100' },
    { d: 'M22 142 V66 M46 104 V66 M114 104 V52 M138 142 V52' },
    {
      d: 'M18 66 L34 26 L50 66 Q34 73 18 66 Z M110 52 L126 10 L142 52 Q126 59 110 52 Z',
      role: 'accent',
    },
    { d: 'M52 146 V112 L80 88 L108 112 V146 M46 114 L80 84 L114 114' },
    { d: 'M70 146 V126 C70 113 90 113 90 126 V146' },
    {
      d: 'M66 58 v9 M75 58 v9 M85 58 v9 M94 58 v9 M66 74 v8 M94 74 v8 M80 36 v8 M34 80 v10 M126 68 v10 M126 92 v10',
      role: 'soft',
    },
    {
      d: 'M56 58 q6 5 12 0 q6 5 12 0 q6 5 12 0 q6 5 12 0 M24 108 q5 4 10 0 q5 4 10 0 M116 116 q5 4 10 0 q5 4 10 0',
      role: 'soft',
    },
    {
      d: 'M129 76 l7 -5 M129 90 l7 -5 M129 128 l7 -5 M129 138 l7 -5',
      role: 'ambient',
    },
    {
      d: 'M4 154 C10 142 22 140 32 144 C46 138 60 146 72 146 H90 C104 146 116 138 128 144 C140 140 150 144 156 154',
    },
    { d: 'M10 154 V188 M150 154 V188' },
    {
      d: 'M138 160 V184 M126 162 V178 M142 176 l6 -5 M142 186 l6 -5 M28 164 V184 M52 166 V176',
      role: 'ambient',
    },
    {
      d: dots([
        [10, 24],
        [60, 14],
        [98, 22],
        [6, 92],
        [152, 78],
        [148, 26],
      ]),
      role: 'ambient',
    },
  ],
  // A head cloth over a covered face, before a sabre and a spear: the desert
  // dress and the arms of the rebels. Chapter 164, episode 100. No emblem of
  // theirs is known.
  'alabasta-rebel-army': [
    {
      d: 'M44 62 C44 34 60 22 80 22 C100 22 116 34 116 62 C118 84 124 104 132 124 C116 134 104 138 96 148 M44 62 C42 84 36 104 28 124 C44 134 56 138 64 148',
    },
    {
      d: 'M43 60 C56 44 104 44 117 60 L117 68 C104 52 56 52 43 68 Z',
      role: 'accent',
    },
    {
      d: 'M56 62 C54 74 54 84 58 92 C70 102 90 102 102 92 C106 84 106 74 104 62',
    },
    {
      d: 'M55 74 C70 82 90 82 105 74 M58 92 C54 112 62 134 80 156 C98 134 106 112 102 92',
    },
    {
      d: 'M68 100 C70 114 74 126 78 136 M80 102 V122 M92 100 C91 110 89 118 86 126',
      role: 'soft',
    },
    {
      d: 'M62 66 l4 -4 M70 70 l7 -8 M80 71 l8 -9 M90 70 l7 -8',
      role: 'ambient',
    },
    {
      d: 'M48 84 C46 100 42 112 38 122 M112 84 C114 100 118 112 122 122 M66 32 C70 28 76 27 82 27',
      role: 'soft',
    },
    {
      d: 'M35 110 L13 46 M29 116 L8 48 M41 134 L56 176 M35 131 L51 178 L56 176',
    },
    { d: 'M6 50 L5 17 L19 44 Z M9 46 L8 25' },
    {
      d: 'M126 110 C142 84 150 56 146 18 C156 58 152 92 134 124 M118 132 L112 144 M126 137 L120 149',
    },
    {
      d: 'M104 140 C108 138 126 150 126 154 C122 156 104 144 104 140 Z M110 152 L98 172 M117 156 L105 177 M98 172 C96 178 102 181 105 177',
    },
    shadow(80, 190, 50),
  ],
  // One of the ducks saluting, in a flying cap and goggles. Chapter 181,
  // episode 112. Not Karoo: he has no goggles, and the drawing is the squad’s.
  'super-spot-billed-duck-squad': [
    { d: 'M48 64 C46 34 64 18 88 20 C108 22 118 36 118 54' },
    { d: 'M60 67 C80 70 100 64 118 54' },
    {
      d: 'M118 54 C128 56 142 60 152 66 C158 70 156 78 148 80 C134 82 120 82 110 76',
    },
    {
      d: 'M142 63 C138 69 138 75 142 80.5 M116 56 C113 62 111 70 111 76',
      role: 'accent',
    },
    {
      d: `${ellipse(78, 46, 11, 10)} ${ellipse(102, 42, 10, 9.5)} M89 44 q2 -2 3 -1 M112 41 L116.5 42`,
    },
    { d: 'M73 50 l8 -8 M98 45 l7 -7', role: 'ambient' },
    {
      d: 'M58 80 C60 94 58 106 52 114 M34 146 C24 158 20 172 20 186 M106 82 C104 100 112 112 122 124 C136 140 142 162 140 186',
    },
    {
      d: 'M54 146 C34 154 6 144 5 122 C4 102 26 74 42 50 C44 44 52 44 52 50 C58 47 63 52 60 58 C66 58 68 65 62 69 C56 84 44 98 40 108 C38 116 46 120 56 116 Z',
    },
    {
      d: 'M52 50 L42 66 M60 58 L49 74 M16 124 C16 114 24 100 32 90 M26 130 C26 122 30 112 36 104',
      role: 'soft',
    },
    {
      d: 'M56 116 C74 130 96 128 110 110 M56 126 C76 140 100 136 116 118 M80 134 V146 M90 133 V146',
    },
    { d: 'M70 146 H100 V174 H70 Z M70 154 H100' },
    { d: 'M124 142 l8 -7 M128 156 l8 -7 M130 170 l8 -7', role: 'ambient' },
    shadow(80, 194, 60),
  ],
  // The king’s coat over a robe with its sash, and his daughter’s dress as a
  // princess, each on a stand. Chapters 160 and 216, episodes 93 and 129. The
  // family has no crest.
  'nefertari-family': [
    {
      d: 'M44 34 C34 38 24 42 18 50 L6 104 L18 108 L24 84 V170 H40 M56 34 C66 38 76 42 82 50 L94 104 L82 108 L76 84 V170 H60',
    },
    { d: 'M44 34 C46 42 54 42 56 34 M44 34 L40 170 M56 34 L60 170' },
    {
      d: 'M43 92 L58 88 V104 L42 108 Z M50 106 L47 146 L55 144 L56 104',
      role: 'accent',
    },
    { d: 'M42 164 H59 M43 44 C46 62 54 62 57 44', role: 'soft' },
    { d: 'M12 90 L22 94 M88 90 L78 94 M24 160 H39 M61 160 H76', role: 'soft' },
    { d: `${circle(50, 26, 5)} M50 170 V186 M36 188 L50 182 L64 188` },
    {
      d: 'M108 82 V62 M130 82 V62 M108 82 C114 88 124 88 130 82 L126 108 H112 Z',
    },
    { d: 'M111 108 H127 V115 H111 Z' },
    {
      d: 'M111 115 C108 136 100 154 94 168 C110 178 130 178 146 168 C138 154 130 136 127 115',
    },
    {
      d: 'M114 122 C112 140 108 156 105 166 M124 122 C126 140 130 156 134 166 M119 122 V170',
      role: 'soft',
    },
    {
      d: `${circle(119, 56, 4)} M108 62 C112 66 126 66 130 62 M119 175 V186 M106 188 L119 182 L132 188`,
    },
    {
      d: 'M66 118 l8 -8 M66 132 l8 -8 M66 146 l8 -8 M130 150 l6 -6',
      role: 'ambient',
    },
    shadow(80, 194, 66),
  ],
  // A dark castle of pointed towers under a stormy sky. Chapter 823, episode
  // 778.
  'black-drum-kingdom': [
    { d: 'M66 84 L80 8 L94 84 Z', role: 'accent' },
    { d: 'M69 84 V150 M91 84 V150' },
    {
      d: 'M36 96 L46 40 L56 96 Z M104 96 L114 34 L124 96 Z M14 122 L23 76 L32 122 Z M128 122 L137 70 L146 122 Z',
    },
    {
      d: 'M39 96 V150 M53 96 V150 M107 96 V150 M121 96 V150 M17 122 V150 M29 122 V150 M131 122 V150 M143 122 V150',
    },
    {
      d: 'M53 116 h4 v-5 h4 v5 h4 v-5 h4 M91 116 h4 v-5 h4 v5 h4 v-5 h4 M29 134 h5 v-5 h5 M121 134 h5 v-5 h5',
    },
    { d: 'M74 150 V138 L80 130 L86 138 V150' },
    {
      d: 'M80 94 v10 M80 112 v8 M46 106 v8 M46 122 v8 M114 106 v8 M114 122 v8 M23 130 v6 M137 130 v6',
      role: 'soft',
    },
    {
      d: 'M82 30 l3 -4 M82 46 l6 -7 M83 60 l7 -8 M84 74 l8 -9 M115 60 l4 -5 M116 74 l5 -6 M116 88 l6 -7 M85 104 l5 -5 M85 124 l5 -5 M116 118 l4 -4 M116 140 l4 -4 M138 96 l4 -5 M139 114 l5 -6',
      role: 'ambient',
    },
    {
      d: 'M4 50 C4 40 16 38 20 44 C26 38 36 42 34 50 Z M120 26 C120 16 132 14 136 20 C142 14 154 18 152 26 Z M36 22 C36 14 46 12 50 18 C56 14 62 18 60 22 Z',
      role: 'soft',
    },
    { d: 'M2 160 C22 144 50 150 80 150 C110 150 138 144 158 160' },
    {
      d: 'M20 166 l10 -8 M44 166 l10 -9 M106 166 l10 -9 M130 166 l10 -8',
      role: 'ambient',
    },
    shadow(80, 184, 62),
  ],
} satisfies Drawings
