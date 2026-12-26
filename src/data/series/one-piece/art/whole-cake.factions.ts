import type { Drawings, Redrawings } from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * The groups of the Whole Cake Island saga, one large object each. Drawn from
 * the wiki's text: `docs/content-provenance/one-piece-factions-whole-cake.md`
 * says which marks are its own and which are the drawing's.
 */
export const wholeCakeFactionArt = {
  // The badge of the kingdom, a daisy under three feathers, as the group's
  // page describes it. The round rim is ours. Episode 496, chapter 584.
  'goa-kingdom': [
    { d: circle(80, 98, 74) },
    { d: circle(80, 98, 67), role: 'soft' },
    {
      d: 'M76 84 L74 76 L68 71 L72 67 C70 57 71 48 80 38 C89 48 90 57 88 65 L93 69 L87 75 L84 84',
    },
    {
      d: 'M76 84 L74 76 L68 71 L72 67 C70 57 71 48 80 38 C89 48 90 57 88 65 L93 69 L87 75 L84 84',
      transform: 'rotate(-48 80 116)',
    },
    {
      d: 'M76 84 L74 76 L68 71 L72 67 C70 57 71 48 80 38 C89 48 90 57 88 65 L93 69 L87 75 L84 84',
      transform: 'rotate(48 80 116)',
    },
    { d: 'M80 48 V84 M80 63 L75 57 M80 63 L85 57', role: 'soft' },
    {
      d: 'M80 48 V84 M80 63 L75 57 M80 63 L85 57',
      transform: 'rotate(-48 80 116)',
    },
    {
      d: 'M80 48 V84 M80 63 L75 57 M80 63 L85 57',
      transform: 'rotate(48 80 116)',
    },
    {
      d: `${ellipse(80, 96, 7, 11)} ${ellipse(80, 136, 7, 11)} ${ellipse(60, 116, 11, 7)} ${ellipse(100, 116, 11, 7)}`,
    },
    {
      d: `${ellipse(80, 96, 7, 11)} ${ellipse(80, 136, 7, 11)} ${ellipse(60, 116, 11, 7)} ${ellipse(100, 116, 11, 7)}`,
      transform: 'rotate(45 80 116)',
    },
    { d: circle(80, 116, 9), role: 'accent' },
    shadow(80, 186, 52),
  ],

  // A duke's coronet, leaves and no points, tilted on a broken block of the
  // ruined city. Both media show the ruins; the coronet and the block are
  // ours. Episode 753, chapter 807.
  'mokomo-dukedom': [
    {
      d: 'M28 84 V104 C46 119 114 119 132 104 V84 C114 99 46 99 28 84 Z',
      role: 'accent',
      transform: 'translate(0 16) rotate(-11 80 90)',
    },
    {
      d: 'M66 95 C68 87 65 82 57 82 C51 75 57 65 66 68 C65 57 73 48 80 43 C87 48 95 57 94 68 C103 65 109 75 103 82 C95 82 92 87 94 95 M30 86 C30 79 27 76 22 74 C19 66 25 60 31 63 C32 54 37 48 42 45 C47 50 51 59 49 67 C56 66 59 74 53 79 C47 80 45 85 46 92 M130 86 C130 79 133 76 138 74 C141 66 135 60 129 63 C128 54 123 48 118 45 C113 50 109 59 111 67 C104 66 101 74 107 79 C113 80 115 85 114 92',
      transform: 'translate(0 16) rotate(-11 80 90)',
    },
    {
      d: 'M80 56 V84 M80 72 L70 75 M80 72 L90 75 M40 57 V80 M120 57 V80',
      role: 'soft',
      transform: 'translate(0 16) rotate(-11 80 90)',
    },
    {
      d: 'M20 130 L30 121 M130 104 L142 112 L112 134 M20 130 H64 L72 139 L84 131 L96 142 L112 134 V178 H20 Z',
    },
    { d: 'M142 112 V156 L112 178' },
    {
      d: 'M72 139 L66 150 L76 160 L70 170 M96 142 L100 152 M30 142 H48 M34 164 H52',
      role: 'soft',
    },
    {
      d: 'M118 168 L136 134 M118 156 L136 122 M120 142 L132 122',
      role: 'ambient',
    },
    {
      d: 'M124 184 L132 174 L146 176 L150 184 Z M6 184 L10 176 L18 178 L20 184',
    },
    shadow(80, 190, 64),
  ],

  // A thick bough scored by three claw marks: the minks lie in wait among the
  // trees. The bough and the marks are ours. Episode 754, chapter 805.
  'whale-forest-guardians': [
    { d: 'M-2 92 C34 88 64 84 92 72 C116 62 136 48 162 26' },
    { d: 'M-2 156 C40 154 76 148 104 136 C126 126 144 112 162 96' },
    { d: 'M92 72 C88 54 78 40 60 28 M108 65 C104 46 94 30 82 20' },
    {
      d: 'M50 80 C42 100 42 124 52 146 C60 126 60 100 50 80 Z M74 74 C66 96 66 120 76 142 C84 120 84 94 74 74 Z M98 66 C90 88 90 112 100 134 C108 112 108 86 98 66 Z',
      role: 'accent',
    },
    {
      d: 'M60 28 C44 30 32 22 28 10 C44 6 56 14 60 28 M60 28 C50 40 36 42 24 36 C32 24 46 20 60 28 M82 20 C74 10 78 0 88 -4 C96 6 94 16 82 20',
    },
    { d: 'M60 28 L38 18 M60 28 L34 34', role: 'soft' },
    {
      d: 'M4 108 C18 108 28 106 36 104 M2 126 C14 126 24 125 32 123 M8 142 C20 142 30 140 40 138 M118 74 C130 68 142 58 154 46 M120 94 C134 86 146 76 158 64 M118 112 C132 104 144 94 156 84',
      role: 'ambient',
    },
    {
      d: 'M120 126 C122 142 128 152 138 160 M138 160 C126 160 118 168 118 180 C130 180 138 172 138 160 M138 160 C150 162 156 172 154 184 C142 180 136 172 138 160',
    },
    { d: 'M138 160 L126 172 M138 160 L148 174', role: 'soft' },
  ],

  // A cuffed glove lying across a sheathed sword. Its members fight with
  // swords; the glove and the shape of the hilt are ours. Episode 758, chapter
  // 808.
  'inuarashi-musketeers': [
    { d: circle(114, 14, 6) },
    { d: 'M108 21 L95 50 L103 53 L116 24 Z' },
    { d: 'M74 45 C88 42 112 52 122 65 C106 66 84 58 74 45 Z', role: 'accent' },
    { d: 'M120 16 C136 24 136 48 120 62 M92 59 L83 80 M101 63 L93 82' },
    {
      d: 'M94 90 C74 82 48 84 24 92 C14 96 16 107 27 106 L58 104 M27 106 C15 108 17 119 29 118 L58 116 M29 118 C19 121 22 131 33 130 L60 127 M33 130 C26 134 31 142 41 140 C62 141 80 138 94 132',
    },
    { d: 'M76 85 C68 72 58 64 48 64 C39 65 40 75 48 78 C54 80 58 83 60 86' },
    {
      d: 'M94 90 L142 72 C152 94 152 132 142 152 L94 132 C99 119 99 103 94 90 Z',
    },
    {
      d: 'M134 75 C143 96 143 130 134 149 M66 96 C74 98 80 104 82 112 M66 120 C72 120 78 118 82 114',
      role: 'soft',
    },
    { d: 'M108 98 L126 94 M108 112 H130 M108 126 L126 130', role: 'ambient' },
    { d: 'M66 142 L46 188 L48 196 L56 192 L76 142' },
    { d: 'M52 174 L62 178', role: 'soft' },
    shadow(98, 186, 48),
  ],

  // The invitation Bege hands over at the gate: an envelope opened, the card
  // half out, a seal left blank. The envelope and the seal are ours. Episode
  // 763, chapter 812.
  'charlotte-family': [
    { d: 'M30 116 V22 H130 V116' },
    { d: 'M38 110 V30 H122 V110', role: 'soft' },
    { d: 'M52 46 H108 M52 58 H108 M52 70 H108 M52 82 H94', role: 'ambient' },
    { d: 'M30 78 L10 94 M130 78 L150 94' },
    { d: 'M10 94 V176 H150 V94 L94 134 M10 94 L66 134' },
    { d: 'M10 176 L64 136 M150 176 L96 136', role: 'soft' },
    { d: 'M150 94 L156 99 V182 H16 L10 176 M150 176 L156 182' },
    {
      d: 'M80 118 C87 114 92 119 93 124 C101 126 102 134 98 139 C100 147 94 152 87 151 C82 157 75 156 72 151 C64 152 60 146 62 139 C58 133 60 126 67 124 C69 118 74 115 80 118 Z',
      role: 'accent',
    },
    { d: circle(80, 136, 10) },
    { d: 'M24 90 L10 108 M136 90 L150 108', role: 'ambient' },
    shadow(83, 190, 66),
  ],

  // A ring in its open box, for the marriage told at the gate. The object is
  // ours. Episode 763, chapter 812.
  'vinsmoke-family': [
    {
      d: 'M34 104 L28 38 C28 28 34 24 42 24 H126 C134 24 140 28 140 38 L134 104',
    },
    {
      d: 'M42 98 L38 42 C38 36 41 34 46 34 H122 C127 34 130 36 130 42 L126 98',
    },
    {
      d: 'M34 104 H64 M104 104 H134 L148 120 H20 L34 104 M20 120 V170 H148 V120',
    },
    { d: 'M44 111 H62 M106 111 H124 M20 132 H148', role: 'soft' },
    { d: 'M66 113 A23 23 0 1 1 102 113 M71 108 A16.5 16.5 0 1 1 97 108' },
    { d: 'M68 72 L76 58 H92 L100 72 L84 84 Z', role: 'accent' },
    { d: 'M68 72 H100 M76 58 L80 72 L84 84 L88 72 L92 58', role: 'soft' },
    { d: 'M76 132 V142 H92 V132', role: 'soft' },
    {
      d: 'M112 168 L124 154 M122 168 L142 145 M132 168 L143 155',
      role: 'ambient',
    },
    shadow(84, 182, 64),
  ],

  // Three rifles stacked: at the gate the family's army is only a name. The
  // rifles and the strap are ours. Episode 765, chapter 815.
  'germa-66': [
    {
      d: 'M77 4 H83 V30 H77 Z M77 62 V104 M83 62 V104 M74 104 H86 V126 L93 182 H72 L74 126 Z',
    },
    {
      d: 'M77 0 H83 V30 H77 Z M77 66 V104 M83 66 V104 M74 104 H86 V126 L93 178 H72 L74 126 Z',
      transform: 'rotate(21 80 46)',
    },
    {
      d: 'M77 0 H83 V30 H77 Z M77 66 V104 M83 66 V104 M74 104 H86 V126 L93 178 H72 L74 126 Z',
      transform: 'rotate(-21 80 46)',
    },
    { d: 'M66 34 H94 L97 58 H63 Z', role: 'accent' },
    { d: 'M65 42 H95 M64 50 H96', role: 'soft' },
    { d: 'M86 112 C94 113 94 124 86 125 M78 134 V170' },
    {
      d: 'M86 112 C94 113 94 124 86 125 M78 134 V168',
      role: 'soft',
      transform: 'rotate(21 80 46)',
    },
    {
      d: 'M86 112 C94 113 94 124 86 125 M78 134 V168',
      role: 'soft',
      transform: 'rotate(-21 80 46)',
    },
    shadow(80, 190, 70),
  ],

  // The closed carriage they step out of at the chateau, its step let down.
  // Both media have the carriage, in episode 830 and chapter 860; its look is
  // ours. The manga names them in chapter 861.
  'underworld-emperors': [
    {
      d: 'M30 46 C30 36 38 32 48 32 H110 C120 32 128 38 128 48 V106 C128 122 116 128 104 128 H54 C40 128 30 120 30 106 Z',
    },
    { d: 'M24 32 H134 M34 32 C40 22 118 22 124 32' },
    { d: 'M58 40 H100 V128 M58 40 V128' },
    { d: 'M64 48 H94 V82 H64 Z', role: 'accent' },
    {
      d: 'M71 48 V82 M79 48 V82 M87 48 V82 M36 48 H52 V76 H36 Z M106 48 H121 V76 H106 Z',
      role: 'soft',
    },
    { d: 'M66 96 H92 V120 H66 Z M96 90 V96', role: 'soft' },
    { d: `${circle(34, 152, 26)} ${circle(34, 152, 5)}` },
    { d: `${circle(130, 157, 21)} ${circle(130, 157, 4)}` },
    {
      d: 'M34 126 V147 M34 157 V178 M8 152 H29 M39 152 H60 M15.6 133.6 L30.5 148.5 M37.5 155.5 L52.4 170.4 M15.6 170.4 L30.5 155.5 M37.5 148.5 L52.4 133.6',
      role: 'soft',
    },
    {
      d: 'M130 136 V153 M130 161 V178 M109 157 H126 M134 157 H151 M115 142 L127 154 M133 160 L145 172 M115 172 L127 160 M133 154 L145 142',
      role: 'soft',
    },
    { d: 'M62 128 V146 H96 V128 M70 146 V162 H104 V146 M62 146 H104' },
    {
      d: 'M128 78 H146 C152 78 154 84 152 90 L144 108 L128 110 M146 78 V60 H154',
    },
    {
      d: 'M34 90 L46 112 M34 102 L42 118 M108 122 L124 94 M116 122 L125 108',
      role: 'ambient',
    },
    shadow(80, 184, 70),
  ],

  // The house's giant front door, with a small one cut into it, as the group's
  // page describes it. The arch, the iron and the steps are ours. Episode 836,
  // chapter 866.
  'sheeps-house': [
    { d: 'M16 176 V74 C16 32 46 10 80 10 C114 10 144 32 144 74 V176' },
    { d: 'M28 176 V76 C28 42 52 23 80 23 C108 23 132 42 132 76 V176' },
    { d: 'M80 23 V112' },
    {
      d: 'M60 176 V132 C60 120 69 114 80 114 C91 114 100 120 100 132 V176 Z',
      role: 'accent',
    },
    { d: 'M66 82 H74 V104 H66 Z M86 82 H94 V104 H86 Z' },
    {
      d: 'M28 66 H54 L60 71 L54 76 H28 M132 66 H106 L100 71 L106 76 H132 M28 150 H50 M132 150 H110',
    },
    {
      d: 'M46 38 V62 M46 80 V146 M46 154 V176 M63 26 V80 M114 38 V62 M114 80 V146 M114 154 V176 M97 26 V80',
      role: 'soft',
    },
    { d: 'M73 118 V176 M87 118 V176', role: 'soft' },
    {
      d: dots([
        [94, 148],
        [34, 71],
        [44, 71],
        [126, 71],
        [116, 71],
      ]),
    },
    {
      d: 'M6 176 H154 V188 H6 Z M16 74 H28 M132 74 H144 M80 10 V23 M42 24 L48 36 M118 24 L112 36',
    },
    {
      d: 'M18 92 H26 M18 112 H26 M18 132 H26 M18 152 H26 M134 92 H142 M134 112 H142 M134 132 H142 M134 152 H142',
      role: 'ambient',
    },
  ],
} satisfies Drawings

/** The groups drawn again, from the episode that shows what marks them. */
export const wholeCakeFactionRedrawn: Redrawings = {
  // A soldier of the army as the group's page describes the uniform: a pointed
  // white cowl over the shoulders, thin goggles, headphones. The number is
  // left out.
  'germa-66': [
    {
      episode: 784,
      chapter: 826,
      value: [
        {
          d: 'M80 4 C70 30 40 44 38 84 M38 110 C38 124 42 134 36 144 C22 150 12 160 8 178 H152 C148 160 138 150 124 144 C118 134 122 124 122 110 M122 84 C120 44 90 30 80 4',
        },
        {
          d: 'M50 88 C50 66 62 56 80 56 C98 56 110 66 110 88 M50 104 C52 124 64 138 80 138 C96 138 108 124 110 104',
        },
        {
          d: 'M46 87 H114 V101 C104 108 90 107 80 100 C70 107 56 108 46 101 Z',
          role: 'accent',
        },
        { d: `${ellipse(36, 97, 9, 14)} ${ellipse(124, 97, 9, 14)}` },
        { d: 'M38 82 C42 34 118 34 122 82', role: 'soft' },
        {
          d: 'M80 14 C78 28 78 34 80 42 M54 142 C60 156 70 164 80 168 C90 164 100 156 106 142 M36 144 C46 152 50 164 50 178 M124 144 C114 152 110 164 110 178',
          role: 'soft',
        },
        {
          d: 'M56 98 L62 90 M66 100 L74 90 M88 100 L96 90 M100 101 L107 90',
          role: 'ambient',
        },
        {
          d: 'M18 172 L26 156 M27 174 L34 158 M126 174 L132 158 M136 174 L141 162',
          role: 'ambient',
        },
        shadow(80, 188, 66),
      ],
    },
  ],
}
