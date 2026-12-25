import type { Drawings, Redrawings } from '~/data/art/stroke'
import { circle, ellipse, shadow, wave } from '~/lib/svg/primitives'

/**
 * The groups of the Egghead saga, one large object each. Drawn from the wiki's
 * text: `docs/content-provenance/one-piece-factions-egghead.md` says which
 * marks are its own and which are the drawing's.
 */
export const eggheadFactionArt = {
  // A Pacifista's gloved hand, the hole its laser beams leave from open in the
  // palm. The group's page gives it the Pacifista, the Pacifista's own gives
  // the gloves and the beams from the hands. The cuff and the seams are ours.
  'ssg': [
    {
      d: 'M54 148 C50 128 38 118 24 98 C18 88 28 79 37 87 L53 104 L50 50 C49 37 65 36 66 49 L68 82 L69 32 C69 19 85 19 85 32 L85 82 L89 38 C90 26 105 28 104 41 L100 88 L108 58 C111 46 125 50 122 62 L113 108 C110 126 108 134 108 148',
    },
    { d: circle(82, 114, 15), role: 'accent' },
    { d: circle(82, 114, 6) },
    {
      d: 'M82 92 V95 M97.6 98.4 L95.4 100.6 M104 114 H101 M66.4 98.4 L68.6 100.6 M60 114 H63 M66.4 129.6 L68.6 127.4 M97.6 129.6 L95.4 127.4 M82 136 V133',
      role: 'soft',
    },
    { d: 'M46 148 C62 154 100 154 116 148 L122 184 C100 190 62 190 40 184 Z' },
    {
      d: 'M44 158 C62 164 100 164 118 158 M52 166 V184 M81 169 V188 M110 166 V184',
      role: 'soft',
    },
    { d: 'M53 66 H64 M71 50 H83 M90 56 H101 M108 72 L117 74', role: 'soft' },
    shadow(81, 194, 56),
  ],

  // A royal crown on a cushion: at the Reverie it is only the country Kuma was
  // king of. Both objects are ours.
  'sorbet-kingdom': [
    {
      d: 'M41 106 L31 60 L56 86 L64 46 L80 82 L96 46 L104 86 L129 60 L119 106',
    },
    {
      d: `${circle(30, 54, 5)} ${circle(63, 40, 5)} ${circle(97, 40, 5)} ${circle(130, 54, 5)}`,
    },
    {
      d: 'M41 106 C58 117 102 117 119 106 L117 121 C100 132 60 132 43 121 Z',
      role: 'accent',
    },
    {
      d: 'M41 106 C46 101 54 99 60 98 M119 106 C114 101 106 99 100 98 M60 98 C72 96 88 96 100 98',
      role: 'soft',
    },
    {
      d: 'M43 126 C34 129 28 128 22 124 C12 120 6 128 12 137 C18 148 18 158 12 168 C6 178 14 186 24 181 C52 173 108 173 136 181 C146 186 154 178 148 168 C142 158 142 148 148 137 C154 128 148 120 138 124 C132 128 126 129 117 126',
    },
    {
      d: 'M26 134 C60 146 100 146 134 134 M28 160 C40 154 52 152 62 152 M132 160 C122 155 114 153 106 153',
      role: 'soft',
    },
    {
      d: 'M12 126 L3 120 M12 126 L6 114 M148 126 L157 120 M148 126 L154 114 M12 179 L4 187 M12 179 L2 181 M148 179 L156 187 M148 179 L158 181',
    },
    shadow(80, 191, 66),
  ],

  // A lifebuoy adrift, for the ship Lucci says is lost. Chapter 1068. The
  // object is ours.
  'cp8': [
    { d: 'M32 129 A62 52 0 1 1 128 129' },
    { d: ellipse(80, 90, 32, 23) },
    { d: 'M48 91 C50 108 64 119 80 119 C96 119 110 108 112 91', role: 'soft' },
    {
      d: 'M36 60 L58 73 M50 51 L67 68 M124 60 L102 73 M110 51 L93 68 M27 124 L53 104 M43 138 L65 110 M133 124 L107 104 M117 138 L95 110',
      role: 'accent',
    },
    {
      d: 'M54 48 C62 32 98 32 106 48 M27 68 C4 82 4 112 24 126 M133 68 C156 82 156 112 136 126',
    },
    { d: 'M4 142 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t12 -3' },
    { d: 'M14 158 q10 -7 20 0 t20 0 t20 0 t20 0 t20 0 t20 0', role: 'soft' },
    { d: wave(174), role: 'ambient' },
    { d: wave(188), role: 'ambient' },
  ],

  // Two scientists shake hands over a flask: the cover of chapter 1078 is only
  // told as the group's formation. The hands and the flask are ours.
  'neo-mads': [
    { d: 'M4 30 L24 22 L40 60 L20 70 Z M156 30 L136 22 L120 60 L140 70 Z' },
    { d: 'M26 28 C42 26 54 28 66 34 L80 30 C98 24 118 24 134 28' },
    {
      d: 'M38 58 C46 64 52 72 60 78 C66 84 74 80 71 73 C79 82 88 77 83 69 C92 76 100 70 95 61 C103 65 109 58 104 51 L86 38 C78 46 68 52 60 48 L66 34',
    },
    { d: 'M121 58 C114 60 108 60 105 58' },
    { d: 'M71 73 L64 64 M83 69 L75 60 M95 61 L86 52', role: 'soft' },
    {
      d: 'M66 98 H94 M70 98 V124 L38 174 C34 182 38 186 46 186 H114 C122 186 126 182 122 174 L90 124 V98',
    },
    {
      d: 'M52 152 C66 146 78 158 92 152 C100 149 104 150 108 152',
      role: 'accent',
    },
    {
      d: `${circle(70, 170, 4)} ${circle(88, 166, 5.5)} ${circle(98, 176, 3)}`,
      role: 'soft',
    },
    shadow(80, 192, 50),
  ],
} satisfies Drawings

export const eggheadFactionRedrawn: Redrawings = {
  // The country itself, from Kuma's childhood on: a tower shaped like a
  // popsicle among palm trees. The door, the windows and the ground are ours.
  'sorbet-kingdom': [
    {
      episode: 1129,
      chapter: 1095,
      value: [
        { d: 'M56 136 V56 C56 24 104 24 104 56 V136 Z' },
        { d: 'M72 60 V112 M88 60 V112', role: 'accent' },
        {
          d: 'M71 136 V178 M89 136 V178 M75 178 V162 C75 154 85 154 85 162 V178',
        },
        { d: 'M56 122 H104 M63 129 H67 M78 129 H82 M93 129 H97', role: 'soft' },
        {
          d: 'M24 180 C30 152 30 128 26 104 M31 180 C36 152 36 128 30 104 M129 180 C124 158 126 138 133 118 M136 180 C131 158 132 138 137 118',
        },
        {
          d: 'M28 104 C16 94 6 98 2 110 M28 104 C22 86 10 80 2 86 M28 104 C30 86 38 78 48 82 M28 104 C38 96 48 100 50 112 M135 118 C124 108 114 112 110 124 M135 118 C130 100 118 94 110 100 M135 118 C138 100 146 92 156 96 M135 118 C146 110 154 114 157 126',
        },
        {
          d: 'M27 160 L33 158 M29 140 L35 138 M128 160 L133 158 M129 140 L133 138',
          role: 'soft',
        },
        { d: 'M4 182 C40 176 120 176 156 182' },
        { d: 'M20 190 H50 M70 192 H110 M124 189 H140', role: 'ambient' },
      ],
    },
  ],
}
