import type { Drawings, Redrawings } from '~/data/art/stroke'
import { shadow } from '~/lib/svg/primitives'

/** The drawings of the groups the Water Seven saga’s characters add (#2012). */
export const waterSevenFactionArt = {
  // The crew’s first flag: a skull with a fox’s ears and Foxy’s long, round-
  // tipped nose, over two crossed bones. The name written on it is left out. It
  // flies over the Sexy Foxy from episode 208.
  'foxy-pirates': [
    {
      d: 'M44 72 C36 52 34 30 40 12 C54 22 65 34 72 48 M116 72 C124 52 126 30 120 12 C106 22 95 34 88 48 M75 86 C74 97 68 101 68 110 C68 126 92 126 92 110 C92 101 86 97 85 86',
      role: 'accent',
    },
    {
      d: 'M72 48 C77 46.6 83 46.6 88 48 M44 72 C32 86 33 106 46 115 C52 119 56 121 57 127 V146 C70 153 90 153 103 146 V127 C104 121 108 119 114 115 C127 106 128 86 116 72',
    },
    {
      d: 'M44 84 C50 76 62 78 67 88 C66 100 52 104 46 97 C43 93 42 88 44 84 Z M116 84 C110 76 98 78 93 88 C94 100 108 104 114 97 C117 93 118 88 116 84 Z',
    },
    {
      d: 'M57 134 C70 139 90 139 103 134 M69 130 V150 M80 129 V151 M91 130 V150',
      role: 'soft',
    },
    {
      d: 'M47 56 C44 45 43 36 44 27 C51 33 56 39 60 46 M113 56 C116 45 117 36 116 27 C109 33 104 39 100 46',
      role: 'soft',
    },
    {
      d: 'M107 112 L120 99 M104 122 L122 106 M112 90 L121 81',
      role: 'ambient',
    },
    {
      d: 'M132.7 61 L146.7 48 A5.6 5.6 0 1 0 147 40.3 A5.6 5.6 0 1 0 139.3 40 L125.3 53 M34.7 53 L20.7 40 A5.6 5.6 0 1 0 13 40.3 A5.6 5.6 0 1 0 13.3 48 L27.3 61 M46 130.2 L18 160.2 A5.6 5.6 0 1 0 18.2 168 A5.6 5.6 0 1 0 26 167.8 L54 137.8 M106 137.8 L134 167.8 A5.6 5.6 0 1 0 141.8 168 A5.6 5.6 0 1 0 142 160.2 L114 130.2',
    },
  ],
  // The gang’s goggles, off and lying in 3/4: two boxy lenses in deep frames,
  // blank and hatched, on the band that goes round the head. The men who come
  // for Zoro wear them on the Going Merry (231, ch. 325).
  'franky-family': [
    {
      d: 'M20 92 Q19 84 27 83 L73 78 Q81 77 82 85 L86 125 Q87 133 79 134 L34 141 Q26 142 25 134 Z M98 84 Q97 77 104 76 L134 73 Q141 72 142 79 L145 114 Q146 121 139 122 L109 127 Q102 128 101 121 Z',
      role: 'accent',
    },
    {
      d: 'M28 97 Q28 92 33 91 L68 87 Q74 86 74 92 L77 119 Q78 125 72 126 L39 131 Q33 132 32 126 Z M105 88 Q105 84 109 83 L130 81 Q135 80 135 85 L138 109 Q138 114 134 114 L114 118 Q109 119 108 114 Z',
    },
    { d: 'M82 96 Q91 89 99 93 M84 109 Q92 102 100 105' },
    {
      d: 'M20 92 L10 84 Q8 77 15 75 L62 69 Q69 68 73 78 M10 84 L15 124 L25 134 M98 84 L91 77 Q90 71 96 70 L125 67 Q131 66 134 73',
    },
    {
      d: 'M11 92 C-2 74 8 46 46 36 C88 26 138 36 148 62 C151 72 148 82 142 88 M14 112 C6 106 2 98 3 86 M22 74 C22 62 34 54 54 49 C86 42 122 48 131 60 C133 63 133 65 132 67',
    },
    { d: 'M66 32 L70 46 M78 31 L81 45', role: 'soft' },
    {
      d: 'M34 118 L54 92 M40 126 L66 92 M54 125 L72 101 M68 123 L75 113 M110 106 L126 84 M113 115 L134 88 M126 113 L136 99',
      role: 'ambient',
    },
    {
      d: 'M34 54 L46 40 M20 66 L30 50 M130 44 L128 56 M140 52 L134 64',
      role: 'ambient',
    },
    shadow(82, 152, 66),
  ],
  // A drafting table in the yard’s office, in 3/4: the slanted board on its
  // trestle with a sheet pinned to it, the first lines of a hull on the sheet, a
  // rolled plan along the ledge and a mallet on the floor. The agents
  // break into the room and find the tables (248, ch. 352).
  'toms-workers': [
    {
      d: 'M14 104 L56 34 L148 48 L112 122 Z M14 104 V112 L112 131 V122 M112 131 L148 57 V48',
    },
    { d: 'M34 98 L64 47 L134 58 L106 111 Z' },
    {
      d: 'M59.7 67.6 Q82.2 82.7 120 73 C104.4 93.4 89 98.7 74.6 96.2 C60.3 93.6 53 84.4 59.7 67.6 M85.1 77.5 L96.7 56.7 M96.1 57.7 Q114.3 66.3 106.4 75.3 L87.4 73.3',
      role: 'soft',
    },
    {
      d: 'M20 98 C16 92 20 85 27 87 L108 102 C115 104 115 114 108 114 L26 100 M108 102 C103 104 103 112 108 114 M108 105.5 C106 107 107 110 109 109.5',
      role: 'accent',
    },
    {
      d: 'M32 115 L22 184 H30 L41 117 M104 129 L100 186 H109 L114 127 M136 82 L144 172 H136 L128 98',
    },
    { d: 'M108 150 L133 141', role: 'soft' },
    {
      d: 'M40 160 L58 163 V183 L40 180 Z M40 160 L48 153 L66 156 L58 163 M66 156 V175 L58 183 M66 162 L93 166 Q96 169 93 172 L66 168',
    },
    {
      d: 'M104 140 l8 -4 M103 150 l8 -4 M102 172 l7 -4 M131 112 l6 -5 M133 126 l6 -5 M59 172 l6 -7 M59 180 l6 -7',
      role: 'ambient',
    },
    shadow(82, 190, 68),
  ],
  // The Tree of Knowledge whole: a trunk as wide as a tower with a door
  // between its roots and rows of windows up the bark, under a crown in heavy
  // lobes. It is the scholars’ library, standing in the flashback of 275
  // (ch. 391).
  'scholars-of-ohara': [
    {
      d: 'M54 88 C34 94 14 82 20 64 C6 54 12 34 30 34 C34 16 56 10 68 20 C80 6 104 8 110 24 C128 20 144 34 138 50 C152 60 146 82 128 84 C120 92 112 92 106 88 C96 96 64 96 54 88 Z',
    },
    {
      d: 'M56 90 C62 112 60 138 48 156 C40 166 28 172 14 174 M104 90 C98 112 100 138 112 156 C120 166 132 172 146 174',
    },
    {
      d: 'M48 156 C50 166 46 176 38 182 M112 156 C110 166 114 176 122 182 M64 182 C62 176 61 172 60 168 M96 182 C98 176 99 172 100 168',
    },
    {
      d: 'M68 182 V160 C68 144 92 144 92 160 V182 M80 148 V182 M70 132 V122 C70 116 78 116 78 122 V132 Z M84 132 V122 C84 116 92 116 92 122 V132 Z M72 108 V101 C72 96 78 96 78 101 V108 Z M84 108 V101 C84 96 90 96 90 101 V108 Z',
      role: 'accent',
    },
    {
      d: 'M34 60 C40 50 52 50 58 58 M66 40 C74 32 86 34 90 42 M96 66 C104 56 118 58 122 66 M46 76 C52 70 60 72 64 78',
      role: 'soft',
    },
    {
      d: 'M94 106 l7 -7 M94 119 l6 -6 M94 132 l7 -7 M97 143 l7 -7 M101 154 l7 -7 M126 78 l10 -10 M118 82 l16 -16 M130 58 l8 -8 M106 34 l6 -6',
      role: 'ambient',
    },
    shadow(80, 188, 66),
  ],
} satisfies Drawings

/** The one flag that changes: the stage opens with the scene that changes it. */
export const waterSevenFactionRedrawn: Redrawings = {
  // Luffy takes the flag he won and paints them another on the sail, a clumsy
  // copy: one ear short and bent, the eyes of two sizes, the nose off centre.
  // The word on it is left out.
  'foxy-pirates': [
    {
      episode: 219,
      chapter: 318,
      value: [
        {
          d: 'M46 74 C34 60 26 44 22 20 C40 24 58 38 68 54 M110 66 C116 56 126 44 124 28 C112 32 100 42 94 52 M70 90 C74 98 62 104 63 113 C64 127 87 126 86 112 C85 104 79 98 81 88',
          role: 'accent',
        },
        {
          d: 'M68 54 C76 48 88 50 94 52 M46 74 C30 84 36 110 45 114 C54 120 50 126 54 130 L51 148 C66 160 84 146 106 154 L102 128 C112 124 124 112 122 96 C122 82 118 74 110 66',
        },
        {
          d: 'M44 88 C46 76 64 76 66 88 C66 104 44 104 44 88 Z M92 86 C92 80 104 80 105 87 C105 95 92 95 92 86 Z',
        },
        {
          d: 'M54 136 C66 146 86 132 102 142 M64 136 L62 153 M78 137 L80 151 M91 136 L90 151',
          role: 'soft',
        },
        {
          d: 'M50 60 C44 52 38 42 35 32 M112 52 C115 46 117 41 118 37',
          role: 'soft',
        },
        { d: 'M106 116 L116 102 M100 122 L110 110', role: 'ambient' },
        {
          d: 'M128 68 L146 59 A4.6 4.6 0 1 0 148 53 A4.6 4.6 0 1 0 142 51 L124 60 M34.7 63.3 L20.7 52.3 A6.1 6.1 0 1 0 12.3 53.3 A6.1 6.1 0 1 0 13.3 61.7 L27.3 72.7 M42.5 133.2 L16.5 152.2 A6.1 6.1 0 1 0 15.2 160.5 A6.1 6.1 0 1 0 23.5 161.8 L49.5 142.8 M110.1 134.3 L128.1 164.3 A4.6 4.6 0 1 0 134.3 165.9 A4.6 4.6 0 1 0 135.9 159.7 L117.9 129.7',
        },
      ],
    },
  ],
}
