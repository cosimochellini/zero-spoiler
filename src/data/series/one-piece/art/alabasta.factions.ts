import { type Drawings, moved } from '~/data/art/stroke'
import {
  circle,
  dots,
  ellipse,
  SEA,
  shadow,
  star,
} from '~/lib/svg/primitives'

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
      d: 'M44 74 C54 52 72 42 92 42 C130 42 150 78 146 132 M30 134 C30 128 30 122 31 116',
    },
    { d: star(96, 88, 25, 11), role: 'accent' },
    {
      d: 'M96 63 V42.2 M119.8 80.3 L139.6 73 M110.7 108.2 L122 124 M81.3 108.2 L68 128 M72.2 80.3 L52.6 74',
      role: 'soft',
    },
    {
      d: 'M44 74 C34 68 22 72 20 82 C10 84 4 92 6 102 C8 114 22 118 34 114 C44 118 54 112 56 102 C60 92 54 78 44 74 Z',
    },
    {
      d: 'M24 74 C20 66 28 62 32 69 M42 73 C42 64 51 64 50 73 M8 106 C14 104 22 104 30 108',
    },
    { d: 'M12 91 l3 -3 M20 90 l3 -3', role: 'soft' },
    {
      d: 'M44 88 q5 3 2 8 M50 92 q4 4 0 9 M38 94 q5 3 2 9',
      role: 'soft',
    },
    {
      d: `${circle(132, 122, 6)} M114 134 C112 128 112 120 115 114 L111 109 L117 104 L121 108 C124 106 127 105 130 105 V98 H138 V105 C141 106 143 107 145 108`,
    },
    {
      d: 'M126 60 l8 -8 M132 70 l9 -9 M136 82 l8 -8',
      role: 'ambient',
    },
    {
      d: dots([
        [26, 34],
        [58, 22],
        [104, 24],
        [140, 34],
        [12, 58],
      ]),
      role: 'ambient',
    },
    { d: 'M16 138 q10 -10 20 -2 q10 -10 22 0 M100 138 q10 -10 22 -1 q12 -10 24 0' },
    ...SEA,
  ],
  // Drum Castle under snow, on the flat top of its mountain: the steep hall,
  // the round towers and the gatehouse. Chapter 133, episode 80. The flag on
  // its roof is not drawn: Wapol’s has been burnt, and the one in its place
  // has a story the reader has not been told.
  'drum-kingdom': [
    { d: 'M52 100 V58 L80 14 L108 58 V100' },
    {
      d: 'M22 142 V66 M46 104 V66 M114 104 V52 M138 142 V52',
    },
    {
      d: 'M18 66 L34 26 L50 66 Q34 73 18 66 Z M110 52 L126 10 L142 52 Q126 59 110 52 Z',
      role: 'accent',
    },
    {
      d: 'M52 146 V112 L80 88 L108 112 V146 M46 114 L80 84 L114 114',
    },
    { d: 'M70 146 V126 C70 113 90 113 90 126 V146' },
    {
      d: 'M66 58 v9 M75 58 v9 M85 58 v9 M94 58 v9 M66 74 v8 M94 74 v8 M80 36 v8 M34 80 v10 M126 68 v10 M126 92 v10',
      role: 'soft',
    },
    {
      d: 'M56 58 q6 5 12 0 q6 5 12 0 q6 5 12 0 q6 5 12 0 M24 108 q5 4 10 0 q5 4 10 0 M116 116 q5 4 10 0 q5 4 10 0',
      role: 'soft',
    },
    { d: 'M129 76 l7 -5 M129 90 l7 -5 M129 128 l7 -5 M129 138 l7 -5', role: 'ambient' },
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
  // The ruins the children play in, and the crude wooden clubs they fight
  // with. Chapters 163 and 164, episode 100.
  'sand-sand-clan': [
    {
      d: 'M20 150 V52 M54 150 V74 M20 52 L28 44 L34 56 L42 50 L47 66 L54 74',
    },
    { d: 'M28 62 V146 M37 70 V146 M46 80 V146', role: 'soft' },
    { d: 'M14 150 H60 V162 H14 Z' },
    { d: 'M66 162 V126 L82 116 H146 V152 L132 162 Z M66 126 H132 V162 M132 126 L146 116' },
    { d: 'M96 126 L92 136 L98 142 L94 152', role: 'soft' },
    ...moved(
      [
        {
          d: 'M-3 58 L-10 -40 C-12 -56 10 -58 9 -42 L3 58 Z',
          role: 'accent',
        },
      ],
      'translate(92 72) rotate(16)',
    ),
    ...moved(
      [
        {
          d: 'M-3 27 L-10 -40 C-12 -56 10 -58 9 -42 L5 16',
          role: 'accent',
        },
      ],
      'translate(118 72) rotate(-14)',
    ),
    {
      d: 'M103 28 L99 62 M97 34 L94 60 M107 30 l2 14 M112 48 l3 16',
      role: 'soft',
    },
    {
      d: 'M136 136 l8 -7 M136 146 l8 -7 M136 156 l8 -7 M49 100 l4 -4 M49 116 l4 -4 M49 132 l4 -4',
      role: 'ambient',
    },
    {
      d: 'M4 176 q14 -7 28 0 t28 0 M88 180 q14 -7 28 0 t28 0',
      role: 'ambient',
    },
    shadow(84, 192, 60),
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
      d: 'M66 86 C76 90 86 90 96 85 M68 104 C76 110 88 110 94 103 M74 122 C78 126 84 126 88 121',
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
      d: 'M35 110 L10 44 M29 116 L5 46 M41 134 L56 176 M35 131 L51 178 L56 176',
    },
    { d: 'M2 48 L-1 14 L15 42 Z M4 46 L1 20', },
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
    {
      d: 'M46 62 C46 32 66 18 88 20 C108 22 118 36 118 54',
    },
    {
      d: 'M46 62 C66 70 96 66 118 54 M46 62 C42 74 44 88 50 96 C58 94 62 84 60 67',
    },
    {
      d: 'M118 54 C128 56 142 60 152 66 C158 70 156 78 148 80 C134 82 120 82 110 76',
    },
    { d: 'M142 63 C138 69 138 75 142 80.5 M156 74 C142 74 128 72 114 68', role: 'accent' },
    {
      d: `${ellipse(76, 46, 11, 10)} ${ellipse(101, 42, 10, 9.5)} M87 44 q2 -2 4 -1 M65 48 L46 54 M111 41 L116 42`,
    },
    { d: 'M71 50 l8 -8 M97 45 l7 -7', role: 'ambient' },
    {
      d: 'M52 97 C56 116 48 128 36 140 C22 154 18 170 20 184 M106 82 C104 100 112 112 122 124 C136 140 142 162 140 184',
    },
    {
      d: 'M36 140 C20 134 6 112 10 84 C12 66 26 52 46 40 L42 50 L54 46 L46 58 M36 140 C44 130 38 110 34 98 C32 84 36 74 44 68',
    },
    { d: 'M20 98 C20 82 28 70 38 62 M27 116 C24 104 26 90 32 80', role: 'soft' },
    {
      d: 'M54 118 C70 130 94 130 110 112 M50 126 C68 140 98 140 116 120 M76 134 V146 M86 134 V146',
    },
    { d: 'M66 146 H96 V174 H66 Z M66 154 H96' },
    { d: 'M124 142 l8 -7 M128 156 l8 -7 M130 170 l8 -7', role: 'ambient' },
    shadow(80, 194, 60),
  ],
  // The flag of Ace’s ship: a skull in his hat, on a spade, over crossed bones.
  // Chapter 552, episode 461. The word under it is left out.
  'spade-pirates': [
    {
      d: 'M50 72 C34 88 18 100 18 124 C18 146 42 154 58 140 M110 72 C126 88 142 100 142 124 C142 146 118 154 102 140 M74 148 C74 164 68 176 56 186 H104 C92 176 86 164 86 148',
      role: 'accent',
    },
    {
      d: 'M44 68 C56 78 104 78 116 68 C128 62 132 56 134 50 C122 58 110 60 102 60 M58 60 C50 60 38 58 26 50 C28 56 32 62 44 68',
    },
    {
      d: 'M58 60 C58 44 62 32 70 32 C76 32 76 36 80 36 C84 36 84 32 90 32 C98 32 102 44 102 60 C90 66 70 66 58 60 Z',
    },
    { d: `${circle(71, 50, 7)} ${circle(89, 50, 7)}` },
    {
      d: `${dots([
        [69, 48],
        [73, 48],
        [87, 48],
        [91, 48],
      ])} M67.5 51.5 q3.5 4 7 0 M85.5 54 q3.5 -4 7 0`,
      role: 'soft',
    },
    {
      d: 'M66 30 C58 22 64 14 68 8 C70 14 74 14 76 10 C78 6 78 4 77 0 C88 4 90 12 88 16 C92 16 93 12 93 9 C100 18 98 26 92 30 M78 28 C76 22 80 20 82 16 C86 22 86 26 84 28',
    },
    {
      d: 'M54 74 C50 84 48 96 54 104 C56 108 60 110 64 111 V124 C72 130 88 130 96 124 V111 C100 110 104 108 106 104 C112 96 110 84 106 74',
    },
    {
      d: 'M60 90 C62 84 74 86 76 94 C76 102 66 104 62 100 C59 97 59 94 60 90 Z M100 90 C98 84 86 86 84 94 C84 102 94 104 98 100 C101 97 101 94 100 90 Z M80 100 L77 107 H83 Z',
    },
    { d: 'M64 116 C74 121 86 121 96 116 M72 113 V126 M80 114 V128 M88 113 V126', role: 'soft' },
    {
      d: 'M54 112 L28 100 C28 94 20 92 17 97 C10 98 10 106 16 108 C16 114 24 116 27 110 L60 126 M106 112 L132 100 C132 94 140 92 143 97 C150 98 150 106 144 108 C144 114 136 116 133 110 L100 126',
    },
    {
      d: 'M66 95 l5 -5 M69 98 l5 -5 M88 95 l5 -5 M91 98 l5 -5',
      role: 'ambient',
    },
  ],
  // The king’s chair in the palace of Alubarna, with the patterned border of
  // its high back. The family has no crest. Chapter 142, episode 91.
  'nefertari-family': [
    { d: 'M44 118 V34 C44 18 62 8 80 8 C98 8 116 18 116 34 V118' },
    {
      d: 'M53 112 V38 C53 26 66 17 80 17 C94 17 107 26 107 38 V112',
    },
    {
      d: 'M44 108 L53 100 L44 92 L53 84 L44 76 L53 68 L44 60 L53 52 L44 44 L54 35 L51 24 L64 23 L68 11 L80 17 L92 11 L96 23 L109 24 L106 35 L116 44 L107 52 L116 60 L107 68 L116 76 L107 84 L116 92 L107 100 L116 108',
      role: 'accent',
    },
    {
      d: 'M66 96 V48 C66 40 72 34 80 34 C88 34 94 40 94 48 V96',
      role: 'soft',
    },
    { d: 'M40 118 C54 108 106 108 120 118 L128 134 H32 Z M32 134 V144 H128 V134' },
    {
      d: 'M44 92 C30 88 20 94 22 102 C24 108 32 106 32 100 M22 102 V150 H32 V104 M116 92 C130 88 140 94 138 102 C136 108 128 106 128 100 M138 102 V150 H128 V104',
    },
    { d: 'M32 144 V168 H42 V144 M118 144 V168 H128 V144' },
    { d: 'M8 168 H152 V178 H8 Z M50 144 V168 M110 144 V168' },
    { d: 'M62 124 H98 M56 129 H104', role: 'soft' },
    {
      d: 'M56 160 l10 -10 M68 162 l12 -12 M82 162 l12 -12 M96 160 l10 -10',
      role: 'ambient',
    },
    shadow(80, 190, 66),
  ],
  // A dark castle of pointed towers under a stormy sky. Chapter 823, episode
  // 778.
  'black-drum-kingdom': [
    {
      d: 'M66 84 L80 8 L94 84 Z',
      role: 'accent',
    },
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
