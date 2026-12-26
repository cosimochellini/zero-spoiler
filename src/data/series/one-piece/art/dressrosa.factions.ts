import type { Drawings, Redrawings, Stroke } from '~/data/art/stroke'
import { circle, dots, ellipse, shadow, wave } from '~/lib/svg/primitives'

/** The empty throne of the Riku family, before and after it is given back. */
const THRONE: Stroke[] = [
  { d: 'M52 118 V46 L58 30 L70 38 L80 16 L90 38 L102 30 L108 46 V118' },
  { d: 'M36 118 H124 L132 136 H28 Z' },
  { d: 'M36 136 V174 H48 V136 M112 136 V174 H124 V136' },
  {
    d: 'M52 90 H34 C26 90 26 100 34 100 H38 V118 M108 90 H126 C134 90 134 100 126 100 H122 V118',
  },
  { d: 'M48 156 H112 M48 164 H112', role: 'soft' },
  { d: 'M114 152 l8 -8 M114 164 l8 -8 M122 116 V104', role: 'ambient' },
  shadow(80, 186, 62),
]

/** Two crossed bones, behind a skull at the middle of the box. */
const BONES =
  'M52 132 L22 154 A7 7 0 1 0 17 163 A7 7 0 1 0 27 164 L62 140 M108 132 L138 154 A7 7 0 1 1 143 163 A7 7 0 1 1 133 164 L98 140'

/**
 * The groups of the Dressrosa saga, one large object each. Drawn from the
 * wiki's text, and the Barto Club's flag from its picture:
 * `docs/content-provenance/one-piece-factions-dressrosa.md` says which marks
 * are the wiki's and which are the drawing's.
 */
export const dressrosaFactionArt = {
  // Two daggers for two assassins, one huge and one short. That they are
  // assassins, and their sizes, is on their pages; the daggers are ours.
  'funk-brothers': [
    { d: 'M44 116 L42 42 L60 10 L78 42 L76 116 Z' },
    { d: 'M60 10 V116', role: 'soft' },
    { d: 'M26 116 H94 V126 H26 Z', role: 'accent' },
    { d: 'M52 126 V164 H68 V126 M52 138 L68 132 M52 150 L68 144' },
    { d: circle(60, 172, 8) },
    { d: 'M108 128 L107 98 L117 82 L127 98 L126 128 Z' },
    { d: 'M117 82 V128', role: 'soft' },
    { d: 'M98 128 H136 V135 H98 Z M112 135 V158 H122 V135 M112 146 H122' },
    { d: circle(117, 163, 5) },
    { d: 'M64 60 l10 -10 M64 76 l12 -12 M64 92 l12 -12', role: 'ambient' },
    shadow(82, 188, 60),
  ],

  // The gate of a city in the family's country. The page says only that its
  // houses look like those of old China: the gate, its roofs and its lantern
  // are ours.
  'chinjao-family': [
    {
      d: 'M4 62 C22 62 34 54 42 40 H118 C126 54 138 62 156 62 L150 72 H10 Z',
      role: 'accent',
    },
    { d: 'M42 40 C52 36 56 30 60 20 H100 C104 30 108 36 118 40' },
    {
      d: 'M58 42 L50 70 M74 42 L72 70 M88 42 L90 70 M103 42 L111 70',
      role: 'soft',
    },
    { d: 'M26 72 V174 H40 V72 M120 72 V174 H134 V72' },
    { d: 'M18 90 H142 V102 H18 Z' },
    { d: 'M20 174 H46 V182 H20 Z M114 174 H140 V182 H114 Z' },
    {
      d: 'M80 102 V112 M70 112 H90 C98 122 98 134 90 144 H70 C62 134 62 122 70 112 Z M80 144 V156',
    },
    {
      d: 'M76 112 C72 122 72 134 76 144 M84 112 C88 122 88 134 84 144',
      role: 'soft',
    },
    {
      d: 'M122 122 l10 -10 M122 138 l10 -10 M122 154 l10 -10',
      role: 'ambient',
    },
    shadow(80, 192, 66),
  ],

  // The checkered cape with a furred collar its king wears.
  // The way it is spread is ours.
  'prodence-kingdom': [
    {
      d: 'M56 48 C30 74 14 124 8 170 Q44 186 80 178 Q116 186 152 170 C146 124 130 74 104 48',
    },
    {
      d: 'M80 58 C70 66 60 62 56 54 C44 56 38 46 44 38 C38 28 46 18 56 20 C62 12 74 14 80 22 C86 14 98 12 104 20 C114 18 122 28 116 38 C122 46 116 56 104 54 C100 62 90 66 80 58 Z',
      role: 'accent',
    },
    { d: 'M62 40 C70 48 90 48 98 40', role: 'soft' },
    {
      d: 'M66 62 C56 98 48 142 44 180 M94 62 C104 98 112 142 116 180 M80 62 V178',
    },
    {
      d: 'M38 78 Q80 92 122 78 M25 108 Q80 124 135 108 M15 140 Q80 158 145 140',
    },
    {
      d: 'M44 94 L55 80 M40 104 L58 84 M84 104 L96 90 M84 114 L102 92 M56 134 L76 118 M58 146 L78 126 M110 132 L128 114 M114 146 L132 120 M16 162 L38 150 M24 172 L42 160 M84 170 L110 154',
      role: 'ambient',
    },
    shadow(80, 194, 66),
  ],

  // One sunflower from its flower fields. Luffy walks past the fields at the
  // gate; the sunflowers are those of the hill in the middle of the island.
  'dressrosa-kingdom': [
    {
      d: 'M80 26 C90 6 100 12 98 32 C114 18 124 28 112 44 C132 38 138 50 120 60 C140 66 136 80 116 76 C130 92 118 102 102 92 C108 112 94 118 84 100 C76 118 62 114 64 94 C48 106 36 96 48 80 C28 86 22 72 42 64 C22 58 26 44 46 48 C32 32 44 20 60 34 C58 12 70 8 80 26 Z',
      role: 'accent',
    },
    { d: circle(80, 62, 24) },
    { d: circle(80, 62, 17), role: 'soft' },
    {
      d: dots([
        [80, 62],
        [72, 56],
        [88, 56],
        [72, 68],
        [88, 68],
        [80, 51],
        [80, 73],
      ]),
    },
    { d: 'M76 107 C74 130 76 150 72 176 M84 101 C84 130 84 152 80 176' },
    {
      d: 'M75 146 C56 122 34 120 16 126 C24 148 48 160 74 156 M16 126 C36 130 56 138 74 152',
    },
    {
      d: 'M83 136 C98 112 122 108 142 114 C136 136 110 150 82 146 M142 114 C120 118 100 128 83 142',
    },
    {
      d: 'M32 142 l8 -12 M46 150 l6 -14 M112 134 l4 -12 M124 128 l2 -10',
      role: 'ambient',
    },
    { d: 'M20 178 H140', role: 'ambient' },
  ],

  // One of its captain's high-heeled boots, with the ruffle at the knee and
  // the buckled strap above the ankle, as his page describes them.
  'beautiful-pirates': [
    {
      d: 'M56 44 C58 80 60 104 54 126 C40 136 20 142 10 156 C8 164 12 168 20 168 H66 L82 152 L84 176 H96 C100 150 104 126 102 100 L108 44',
    },
    { d: 'M10 158 C30 162 56 164 70 154 C78 148 84 144 90 142', role: 'soft' },
    {
      d: 'M48 26 C54 18 60 26 66 20 C72 26 78 18 84 22 C90 18 98 26 104 20 C110 24 118 24 116 34 C120 42 114 50 106 46 C100 54 94 46 86 50 C80 54 72 48 66 52 C58 54 48 50 48 42 C42 36 44 30 48 26 Z',
    },
    { d: 'M55 106 L103 98 L102 112 L54 120 Z' },
    {
      d: 'M70 98 L90 95 L91 119 L71 122 Z M76 104 L85 102.5 L86 113 L77 114.5 Z',
      role: 'accent',
    },
    {
      d: 'M60 34 L62 48 M76 32 V48 M92 32 L91 46 M106 32 L102 44',
      role: 'soft',
    },
    {
      d: 'M88 72 L104 56 M88 86 L104 70 M88 140 L100 126 M88 154 L98 142',
      role: 'ambient',
    },
    shadow(58, 186, 54),
  ],

  // Gambia, who names the crew: beehive hair, sideburns, a headband with
  // goggles and sunglasses. Eyes and mouth are left out.
  'barto-club': [
    { d: 'M42 92 C34 62 42 14 80 4 C118 14 126 62 118 92' },
    {
      d: 'M45 58 C66 48 94 48 115 58 M52 38 C68 30 92 30 108 38',
      role: 'soft',
    },
    { d: 'M42 78 C66 70 94 70 118 78 V92 C94 84 66 84 42 92 Z' },
    {
      d: 'M50 66 C58 60 72 60 77 66 C80 74 78 86 72 90 C62 94 52 92 49 86 C46 80 46 72 50 66 Z M110 66 C102 60 88 60 83 66 C80 74 82 86 88 90 C98 94 108 92 111 86 C114 80 114 72 110 66 Z M77 74 H83',
      role: 'accent',
    },
    { d: 'M44 92 C44 126 56 152 80 160 C104 152 116 126 116 92' },
    {
      d: 'M54 104 H76 C76 120 58 122 54 104 Z M106 104 H84 C84 120 102 122 106 104 Z M76 107 H84',
    },
    {
      d: 'M44 104 H52 C52 118 52 124 48 130 M116 104 H108 C108 118 108 124 112 130',
    },
    {
      d: 'M60 113 l6 -7 M66 116 l7 -8 M90 113 l6 -7 M96 116 l7 -8',
      role: 'ambient',
    },
    {
      d: 'M64 154 V174 C48 178 34 182 28 190 M96 154 V174 C112 178 126 182 132 190',
    },
    { d: 'M98 34 l8 10 M92 24 l8 8', role: 'ambient' },
  ],

  // The puffy trousers with thick bands across that all its men wear. Sai has
  // his on in the colosseum; the sash and the folds are ours.
  'happo-navy': [
    {
      d: 'M50 38 C32 62 14 92 18 124 C20 142 32 154 46 158 H66 C76 138 80 112 80 90 C80 112 84 138 94 158 H114 C128 154 140 142 142 124 C146 92 128 62 110 38',
    },
    {
      d: 'M48 22 H112 V38 H48 Z M100 38 L108 60 M106 38 L118 56',
      role: 'accent',
    },
    { d: 'M44 158 H68 V170 H44 Z M92 158 H116 V170 H92 Z' },
    {
      d: 'M40 54 Q80 66 120 54 M29 74 Q80 88 131 74 M20 100 Q50 112 79 104 M81 104 Q110 112 140 100 M19 128 Q46 140 74 128 M86 128 Q114 140 141 128',
    },
    {
      d: 'M28 114 L40 98 M96 122 L108 106 M58 154 L68 140 M112 86 L122 72',
      role: 'ambient',
    },
    shadow(80, 186, 58),
  ],

  // The throne they were driven from, empty. Its shape is ours.
  'riku-family': [
    ...THRONE,
    { d: 'M64 108 V56 L80 40 L96 56 V108 Z', role: 'accent' },
  ],

  // The bicorn with a small skull that its admiral wears, with the four
  // braids hanging from it.
  'yonta-maria-grand-fleet': [
    {
      d: 'M6 102 C20 100 28 88 36 68 C46 40 62 28 80 26 C98 28 114 40 124 68 C132 88 140 100 154 102 C132 118 106 112 80 112 C54 112 28 118 6 102 Z',
    },
    {
      d: 'M18 100 C34 96 42 82 48 66 C56 46 66 38 80 36 C94 38 104 46 112 66 C118 82 126 96 142 100',
      role: 'soft',
    },
    {
      d: 'M80 56 C92 56 97 64 96 73 C95 79 92 81 90 83 V91 H70 V83 C68 81 65 79 64 73 C63 64 68 56 80 56 Z M77 85 V91 M83 85 V91',
      role: 'accent',
    },
    { d: `${circle(74, 73, 3)} ${circle(86, 73, 3)}` },
    { d: 'M46 113 C52 124 108 124 114 113' },
    {
      d: 'M30 113 C22 124 38 130 30 142 C22 152 36 158 30 170 M42 114 C50 126 34 132 42 142 C50 152 36 160 30 170',
    },
    {
      d: 'M118 114 C110 126 126 132 118 142 C110 152 124 160 130 170 M130 113 C138 124 122 130 130 142 C138 152 124 158 130 170',
    },
    {
      d: 'M54 121 C48 132 62 138 56 150 M64 122 C70 134 56 140 56 150 M96 122 C90 134 104 140 104 150 M106 121 C112 132 98 138 104 150',
    },
    {
      d: 'M112 92 L122 80 M104 100 L118 82 M118 100 L128 88 M34 96 L42 84',
      role: 'ambient',
    },
  ],

  // The mansion they hide in, at the top of the hill of a ghost town, in the
  // snow. Its towers, its windows and the dead tree are ours.
  'barrels-pirates': [
    { d: 'M0 152 C24 140 34 122 48 116 H116 C128 122 138 140 160 152' },
    { d: 'M52 116 V70 H108 V116' },
    { d: 'M44 70 L60 42 H100 L116 70 Z' },
    { d: 'M66 42 V18 L80 4 L94 18 V42 M62 18 H98' },
    {
      d: 'M60 92 V80 H70 V92 Z M90 92 V80 H100 V92 Z M75 34 V26 H85 V34 Z',
      role: 'accent',
    },
    { d: 'M72 116 V98 C72 90 88 90 88 98 V116' },
    { d: 'M52 60 H109 M56 52 H105', role: 'soft' },
    {
      d: 'M10 176 V160 L22 150 L34 160 V176 M112 176 V164 L126 152 L140 164 V176 M18 168 l8 8 M26 168 l-8 8',
    },
    {
      d: 'M136 140 C132 124 138 116 134 100 M135 122 L148 108 M134 112 L122 100',
    },
    { d: 'M98 112 l8 -8 M98 104 l8 -8 M0 178 H160', role: 'ambient' },
    {
      d: dots([
        [18, 40],
        [34, 80],
        [24, 112],
        [130, 24],
        [146, 62],
        [122, 52],
        [40, 20],
      ]),
      role: 'ambient',
    },
  ],

  // A punching bag on its chains with three crosses down it: the fighting
  // rank its captain and the gym are called by. The bag is ours.
  'xxx-gym-alliance': [
    { d: 'M46 48 V164 C46 178 114 178 114 164 V48' },
    { d: ellipse(80, 48, 34, 10) },
    { d: 'M48 44 L80 12 L112 44 M80 12 V38' },
    { d: circle(80, 7, 5) },
    {
      d: 'M68 70 L92 92 M92 70 L68 92 M68 102 L92 124 M92 102 L68 124 M68 134 L92 156 M92 134 L68 156',
      role: 'accent',
    },
    {
      d: 'M46 62 C56 72 104 72 114 62 M46 158 C56 170 104 170 114 158',
      role: 'soft',
    },
    {
      d: 'M102 92 L112 80 M100 108 L112 94 M100 122 L112 108 M100 136 L112 122 M100 150 L112 136',
      role: 'ambient',
    },
    shadow(80, 192, 44),
  ],

  // Their ship, the Naglfar, side on: a horned ox skull over feathers at the
  // prow, shields along the rail, a striped sail and long oars. One mast of the
  // two is drawn; the shields' round shape is ours.
  'new-giant-warrior-pirates': [
    {
      d: 'M34 112 C46 146 66 152 92 152 C122 152 142 138 152 88 L140 96 C136 108 130 112 120 112 Z',
    },
    { d: 'M84 112 V20 M56 26 H114' },
    { d: 'M58 26 C52 50 54 72 60 92 Q86 100 112 92 C118 72 118 50 112 26' },
    {
      d: 'M70 27 C66 52 68 74 73 95 M98 27 C104 52 102 74 98 95',
      role: 'soft',
    },
    {
      d: 'M20 74 C6 72 2 60 6 48 C10 58 16 62 24 62 C28 58 36 58 40 62 C48 62 52 56 52 46 C58 58 54 70 44 74 C44 84 38 92 32 98 C26 92 20 84 20 74 Z',
      role: 'accent',
    },
    {
      d: `${circle(27, 73, 2.5)} ${circle(37, 73, 2.5)} M30 88 V92 M34 88 V92`,
    },
    {
      d: 'M22 88 C14 96 18 104 12 110 C22 112 24 108 28 104 M42 88 C50 96 42 104 48 112 M32 98 V116',
    },
    {
      d: `${circle(60, 116, 9)} ${circle(82, 118, 9)} ${circle(104, 117, 9)} ${circle(125, 111, 8)}`,
    },
    { d: 'M58 138 L46 166 M80 146 L70 170 M102 148 L94 170 M122 142 L118 168' },
    {
      d: 'M104 78 L112 66 M102 90 L114 76 M112 140 L130 122 M100 144 L112 132',
      role: 'ambient',
    },
    { d: wave(172), role: 'ambient' },
    { d: wave(186), role: 'ambient' },
  ],
} satisfies Drawings

/** The later stages of the saga's groups, by record (`Dated`). */
export const dressrosaFactionRedrawn: Redrawings = {
  // The crew's flag, first seen in chapter 720 (p. 4), episode 650: a skull
  // like a drop upside down, two lobes at the top and a long, narrow, open jaw,
  // with flames round its top and sides and two thin curved blades crossed
  // behind it. It follows the wiki's picture where the page's text differs:
  // there it has spiky hair and crossed spikes. The hilts are ours.
  'barto-club': [
    {
      episode: 650,
      chapter: 720,
      value: [
        {
          d: 'M43 102 C24 98 12 80 18 58 C21 68 25 71 30 69 C22 50 29 32 44 22 C42 31 46 34 50 32 C50 18 62 13 70 4 C70 13 74 16 80 16 C88 14 90 10 94 5 C98 14 110 18 111 32 C115 33 118 29 116 21 C131 32 138 50 130 69 C135 71 139 67 142 57 C148 80 136 98 117 102',
          role: 'accent',
        },
        {
          d: 'M80 46 C74 32 56 30 46 42 C36 56 42 76 50 88 C57 98 60 104 61 112 L65 162 C70 172 90 172 95 162 L99 112 C100 104 103 98 110 88 C118 76 124 56 114 42 C104 30 86 32 80 46 Z',
        },
        {
          d: 'M51 62 C58 54 72 60 74 74 C68 84 54 80 51 62 Z M109 62 C102 54 88 60 86 74 C92 84 106 80 109 62 Z',
        },
        { d: 'M80 84 L76 93 H84 Z' },
        { d: 'M67 112 C74 108 86 108 93 112 L90 154 C86 160 74 160 70 154 Z' },
        {
          d: 'M68 119 H92 M74 110 V119 M80 109 V119 M86 110 V119 M70 149 H90 M75 149 V158 M80 149 V159 M85 149 V158',
          role: 'soft',
        },
        {
          d: 'M155 98 C148 130 128 148 100 158 M155 98 C144 127 125 143 99 152 M62 168 C54 172 46 175 38 177 M61 160 C54 165 46 169 38 171 M5 98 C12 130 32 148 60 158 M5 98 C16 127 35 143 61 152 M98 168 C106 172 114 175 122 177 M99 160 C106 165 114 169 122 171',
        },
        {
          d: 'M42 164 L45 182 M38 169 L22 174 L24 183 L38 177 M118 164 L115 182 M122 169 L138 174 L136 183 L122 177',
        },
        { d: 'M104 52 L112 46 M106 88 L115 72', role: 'ambient' },
      ],
    },
  ],

  // The throne given back: a royal mantle hangs over it, as the king wore
  // before. Chapter 796, episode 740. The way it hangs is ours.
  'riku-family': [
    {
      episode: 740,
      chapter: 796,
      value: [
        ...THRONE,
        {
          d: 'M52 58 C64 50 96 50 108 58 C112 78 108 98 114 124 C118 140 126 150 124 160 C108 168 94 158 88 144 C80 130 60 128 56 112 C50 96 52 78 52 58 Z',
          role: 'accent',
        },
        {
          d: 'M54 66 C68 60 92 60 108 66 M72 62 C70 86 78 106 92 122 M92 62 C94 90 100 116 108 136',
          role: 'soft',
        },
      ],
    },
  ],

  // The fleet's flag, first seen in chapter 800 (p. 14-15), episode 745: a
  // skull and bones between the two halves of an egg.
  'yonta-maria-grand-fleet': [
    {
      episode: 745,
      chapter: 800,
      value: [
        {
          d: 'M34 72 C36 30 56 6 80 6 C104 6 124 30 126 72 L114 62 L102 74 L91 62 L80 74 L69 62 L58 74 L46 62 Z',
          role: 'accent',
        },
        {
          d: 'M36 154 L48 146 L59 158 L70 146 L80 158 L91 146 L102 158 L113 146 L124 154 C120 180 102 194 80 194 C58 194 40 180 36 154 Z',
        },
        {
          d: 'M80 80 C100 80 108 92 106 106 C105 114 102 117 99 120 V136 H61 V120 C58 117 55 114 54 106 C52 92 60 80 80 80 Z',
        },
        {
          d: `${circle(70, 106, 6)} ${circle(90, 106, 6)} M80 114 L76 121 H84 Z`,
        },
        { d: 'M70 126 V136 M80 126 V136 M90 126 V136', role: 'soft' },
        { d: BONES },
        { d: 'M54 40 C60 26 68 20 76 18', role: 'soft' },
        {
          d: 'M104 180 l10 -14 M94 186 l10 -14 M104 48 l10 -14',
          role: 'ambient',
        },
      ],
    },
  ],

  // The crew's flag, on the cover of chapter 919: a skull in a helmet with two
  // horns, whose lower edge is seen, over two crossed swords. The anime has no
  // dated sight of it, so its episode only orders the stage.
  'new-giant-warrior-pirates': [
    {
      episode: 1159,
      chapter: 919,
      source: 'chapter',
      value: [
        {
          d: 'M42 58 C18 58 6 38 10 10 C22 30 32 38 48 40 M118 58 C142 58 154 38 150 10 C138 30 128 38 112 40',
          role: 'accent',
        },
        { d: 'M42 72 C40 36 58 18 80 18 C102 18 120 36 118 72' },
        { d: 'M36 72 H124 V86 H36 Z M80 18 V72' },
        {
          d: 'M44 86 C42 100 46 108 54 114 V134 Q80 144 106 134 V114 C114 108 118 100 116 86',
        },
        {
          d: `${circle(65, 101, 8)} ${circle(95, 101, 8)} M80 108 L75 117 H85 Z`,
        },
        {
          d: 'M64 124 V137 M75 125 V139 M85 125 V139 M96 124 V137',
          role: 'soft',
        },
        {
          d: 'M50 138 L32 160 M58 142 L40 166 M22 154 L46 174 M29 160 L16 176 M37 168 L24 184 M16 176 A6 6 0 1 0 24 184 M110 138 L128 160 M102 142 L120 166 M138 154 L114 174 M131 160 L144 176 M123 168 L136 184 M144 176 A6 6 0 1 1 136 184',
        },
        {
          d: dots([
            [46, 79],
            [62, 79],
            [98, 79],
            [114, 79],
          ]),
        },
        { d: 'M104 62 l8 -14 M96 66 l12 -20', role: 'ambient' },
      ],
    },
  ],
}
