import type { Drawings, Redrawings } from '~/data/art/stroke'
import { shadow } from '~/lib/svg/primitives'

/** The drawings of the groups the Water Seven saga’s characters add (#2012). */
export const waterSevenFactionArt = {
  // The crew’s first flag: a wide, flat head with two short ears, the eyes shut
  // to slits, Foxy’s nose spread like a moustache with a point in the middle,
  // and a narrow jaw, over two crossed bones. The name written on it is left
  // out. It flies over the Sexy Foxy from episode 208.
  'foxy-pirates': [
    {
      d: 'M80 87 C88 78 102 82 109 88 C115 92 122 91 127 84 C126 101 108 108 95 102 C88 99 84 102 80 111 C76 102 72 99 65 102 C52 108 34 101 33 84 C38 91 45 92 51 88 C58 82 72 78 80 87 Z',
      role: 'accent',
    },
    {
      d: 'M56 118 C40 116 24 104 24 84 C24 74 27 66 32 60 L28 30 L54 45 C70 41 90 41 106 45 L132 30 L128 60 C133 66 136 74 136 84 C136 104 120 116 104 118',
    },
    { d: 'M41 67 Q56 63 69 73 M119 67 Q104 63 91 73' },
    { d: 'M56 116 L59 144 C70 151 90 151 101 144 L104 116' },
    {
      d: 'M58 128 C70 134 90 134 102 128 M69 116 V148 M80 118 V149 M91 116 V148',
      role: 'soft',
    },
    { d: 'M37 53 L35 41 L46 47 M123 53 L125 41 L114 47', role: 'soft' },
    { d: 'M119 106 L130 94 M111 109 L122 98', role: 'ambient' },
    {
      d: 'M139.9 68.4 L146.9 62.4 A5.6 5.6 0 1 0 147.8 55.8 A5.6 5.6 0 1 0 141.1 55.6 L134.1 61.6 M25.9 61.6 L18.9 55.6 A5.6 5.6 0 1 0 12.2 55.8 A5.6 5.6 0 1 0 13.1 62.4 L20.1 68.4 M46.9 130.7 L16.9 158.7 A5.6 5.6 0 1 0 16.4 165.4 A5.6 5.6 0 1 0 23.1 165.3 L53.1 137.3 M106.9 137.3 L136.9 165.3 A5.6 5.6 0 1 0 143.6 165.4 A5.6 5.6 0 1 0 143.1 158.7 L113.1 130.7',
    },
  ],
  // The gang’s goggles, off and lying in 3/4: two round lenses in thick rims
  // with cups at the sides, a short bridge between them, on the band that goes
  // round the head. The men who come for Zoro wear them on the Going Merry
  // (231, ch. 325). The way they lie is ours.
  'franky-family': [
    {
      d: 'M18 108 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0 M91 102 a27 27 0 1 0 54 0 a27 27 0 1 0 -54 0',
      role: 'accent',
    },
    {
      d: 'M28 108 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0 M100 102 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0',
    },
    { d: 'M81 100 Q87 93 93 97 M81 112 Q87 105 92 108' },
    {
      d: 'M22 92 L14 82 C18 72 32 66 46 67 L56 76 M14 82 C8 96 8 114 16 124 L24 127 M106 78 L104 70 C114 65 128 66 136 72 L139 85',
    },
    {
      d: 'M12 88 C-2 66 14 42 50 34 C90 26 136 34 148 58 C152 68 150 80 144 92 M22 73 C24 58 38 50 56 46 C88 40 122 46 132 58 C134 62 135 66 135 71',
    },
    { d: 'M68 31 L71 44 M80 30 L82 43', role: 'soft' },
    {
      d: 'M34 114 L52 90 M41 122 L62 94 M52 126 L69 104 M107 108 L122 88 M112 115 L131 92 M121 118 L134 102',
      role: 'ambient',
    },
    {
      d: 'M34 52 L46 38 M20 62 L30 46 M128 40 L126 52 M140 48 L133 60',
      role: 'ambient',
    },
    shadow(82, 152, 66),
  ],
  // A drafting table in the yard’s hidden room, in 3/4: the slanted board on
  // its four legs, a sheet with the first lines of a ship, and a rolled plan
  // along the ledge. The agents find the tables and look there for the
  // blueprints (248, ch. 352). The roll lies in front: the sheet and the board
  // stop at it.
  'toms-workers': [
    {
      d: 'M24.8 86 L56 34 L148 48 L112 122 L14 104 L17.6 98 M14 104 V112 L112 131 V122 M112 131 L148 57 V48',
    },
    { d: 'M39.8 88 L64 47 L134 58 L111.4 100.8' },
    {
      d: 'M59.7 67.6 Q82.2 82.7 120 73 C104.4 89 89 93 75.5 91 C62 89 54 82 59.7 67.6 M85.1 77.5 L96.7 56.7 M96.1 57.7 Q114.3 66.3 106.4 75.3 L87.4 73.3',
      role: 'soft',
    },
    {
      d: 'M20 98 C16 92 20 85 27 87 L108 102 C115 104 115 114 108 114 L20 98 M108 102 C103 104 103 112 108 114 M108 105.5 C106 107 107 110 109 109.5',
      role: 'accent',
    },
    {
      d: 'M32 115 L22 184 H30 L41 117 M104 129 L100 186 H109 L114 127 M136 82 L144 172 H136 L128 98 M57 122 L63 171 H71 L66 124',
    },
    { d: 'M108 150 L133 141 M37 148 L59 140', role: 'soft' },
    {
      d: 'M104 140 l8 -4 M103 150 l8 -4 M102 172 l7 -4 M131 112 l6 -5 M133 126 l6 -5',
      role: 'ambient',
    },
    shadow(82, 190, 68),
  ],
  // The Tree of Knowledge whole: a trunk as wide as a tower, under a crown in
  // heavy lobes, and between its roots the way in, open on the bookcases. It
  // is the scholars’ library, standing in the flashback of 275 (ch. 391).
  'scholars-of-ohara': [
    {
      d: 'M54 88 C34 94 14 82 20 64 C6 54 12 34 30 34 C34 16 56 10 68 20 C80 6 104 8 110 24 C128 20 144 34 138 50 C152 60 146 82 128 84 C120 92 112 92 106 88 C96 96 64 96 54 88 Z',
    },
    {
      d: 'M56 90 C62 112 60 138 48 156 C40 166 28 172 14 174 M104 90 C98 112 100 138 112 156 C120 166 132 172 146 174',
    },
    { d: 'M48 156 C50 166 46 176 38 182 M112 156 C110 166 114 176 122 182' },
    {
      d: 'M62 182 V146 C62 118 98 118 98 146 V182 M62 150 H98 M62 167 H98',
      role: 'accent',
    },
    {
      d: 'M70 150 V136 M77 150 V133 M84 150 V135 M89 150 L93 139 M69 167 V155 M75 167 V155 M81 167 L86 156 M92 167 V155',
      role: 'soft',
    },
    {
      d: 'M34 60 C40 50 52 50 58 58 M66 40 C74 32 86 34 90 42 M96 66 C104 56 118 58 122 66 M46 76 C52 70 60 72 64 78',
      role: 'soft',
    },
    {
      d: 'M94 106 l7 -7 M94 119 l6 -6 M101 141 l5 -5 M101 154 l7 -7 M126 78 l10 -10 M118 82 l16 -16 M130 58 l8 -8 M106 34 l6 -6',
      role: 'ambient',
    },
    shadow(80, 188, 66),
  ],
} satisfies Drawings

/** The one flag that changes, where the scene that changes it is told. */
export const waterSevenFactionRedrawn: Redrawings = {
  // Luffy takes the flag he won and paints them another on the sail, the same
  // one badly drawn: a round head with round ears, two staring eyes that do not
  // match, a line down to a ball of a nose, scribbles under it, no jaw, and fat
  // uneven bones. The word on it is left out.
  'foxy-pirates': [
    {
      episode: 219,
      chapter: 318,
      value: [
        {
          d: 'M81 66 C78 75 83 82 79 90 C70 89 66 97 69 104 C73 112 89 112 91 102 C92 94 87 89 79 90',
          role: 'accent',
        },
        {
          d: 'M56 44 C68 37 90 36 103 42 M121 58 C134 76 134 104 118 122 C102 140 62 142 44 124 C26 108 24 80 39 60',
        },
        {
          d: 'M56 44 C56 30 40 26 33 36 C27 46 30 56 39 60 M103 42 C102 32 112 24 122 30 C132 38 131 54 121 58',
        },
        {
          d: 'M39 80 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 M88 74 C88 64 108 62 109 75 C109 86 89 87 88 74 Z',
        },
        {
          d: 'M52 82 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M94 72 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0',
        },
        {
          d: 'M64 104 C54 102 50 113 38 107 M66 111 C57 112 58 122 48 122 M73 115 C74 121 66 122 67 130 M81 115 C78 121 85 123 81 131 M89 112 C92 119 97 117 99 126 M95 105 C103 102 108 113 119 106',
          role: 'soft',
        },
        {
          d: 'M139.9 75.9 L145.9 69.9 A7 7 0 1 0 146.4 59.6 A7 7 0 1 0 136.1 60.1 L130.1 66.1 M32.7 67.8 L21.7 60.8 A6.5 6.5 0 1 0 14.4 62 A6.5 6.5 0 1 0 16.3 69.2 L27.3 76.2 M42.9 124.5 L18.9 146.5 A8 8 0 1 0 17.9 157.6 A8 8 0 1 0 29.1 157.5 L53.1 135.5 M107.5 135.1 L129.5 167.1 A6 6 0 1 0 137.4 169 A6 6 0 1 0 138.5 160.9 L116.5 128.9',
        },
      ],
    },
  ],
}
