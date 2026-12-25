import type { Drawings } from '~/data/art/stroke'
import { circle, dots, shadow } from '~/lib/svg/primitives'

/**
 * The groups of the Summit War saga, one large object each. Drawn from the
 * wiki's text: `docs/content-provenance/one-piece-factions-summit-war.md` says
 * which marks are its own and which are the drawing's.
 */
export const summitWarFactionArt = {
  // The emblem the crew wears on its boiler suits: a round smiling face with
  // six short arms around it. It is the crew's flag, seen on Bepo's suit at
  // Sabaody in episode 392 (ch. 498).
  'heart-pirates': [
    { d: circle(80, 96, 43), role: 'accent' },
    { d: circle(80, 96, 36), role: 'soft' },
    {
      d: 'M74.4 53.4 L75 29.2 A6 6 0 0 1 85 29.2 L85.6 53.4 M85.6 138.6 L85 162.8 A6 6 0 0 1 75 162.8 L74.4 138.6',
    },
    {
      d: 'M114.1 69.9 L135.4 58.2 A6 6 0 0 1 140.4 66.9 L119.7 79.5 M45.9 122.1 L24.6 133.8 A6 6 0 0 1 19.6 125.1 L40.3 112.5',
    },
    {
      d: 'M119.7 112.5 L140.4 125.1 A6 6 0 0 1 135.4 133.8 L114.1 122.1 M40.3 79.5 L19.6 66.9 A6 6 0 0 1 24.6 58.2 L45.9 69.9',
    },
    { d: `${circle(67, 88, 4)} ${circle(93, 88, 4)}` },
    { d: 'M56 102 C62 124 98 124 104 102' },
    { d: 'M60 108 L100 108', role: 'soft' },
    { d: 'M100 124 l10 -10 M106 128 l10 -12', role: 'ambient' },
  ],
  // A leather belt lying open, on it the large round buckle with a four-leaf
  // clover that fastens Kid's own. Leather is what the whole crew wears; the
  // studs, the holes and the way it lies are ours.
  'kid-pirates': [
    {
      d: 'M66 50 H112 C162 50 162 150 112 150 H26 L10 136 L26 122 H108 C126 122 126 78 108 78 H66',
    },
    { d: circle(42, 64, 32), role: 'accent' },
    { d: circle(42, 64, 25), role: 'soft' },
    {
      d: 'M42 64 C28 58 32 44 42 50 C52 44 56 58 42 64 C48 50 62 54 56 64 C62 74 48 78 42 64 C56 70 52 84 42 78 C32 84 28 70 42 64 C36 78 22 74 28 64 C22 54 36 50 42 64 Z',
      role: 'accent',
    },
    {
      d: `${circle(88, 64, 5)} ${circle(108, 64, 5)} ${circle(127, 73, 5)} ${circle(136, 90, 5)} ${circle(136, 110, 5)} ${circle(127, 127, 5)} ${circle(108, 136, 5)} ${circle(88, 136, 5)}`,
    },
    { d: `${circle(32, 136, 2)} ${circle(48, 136, 2)} ${circle(64, 136, 2)}` },
    {
      d: 'M96 57 l6 -5 M118 146 l7 -6 M96 146 l7 -7 M74 146 l7 -7 M143 104 l5 -6',
      role: 'ambient',
    },
    shadow(80, 172, 64),
  ],

  // The Manchu-style gown the crew wears, laid out from the front: a high
  // collar, a flap that closes to one side, wide sleeves and a long skirt. The
  // cut is ours.
  'on-air-pirates': [
    {
      d: 'M66 34 L14 52 L20 84 L54 74 L42 172 H118 L106 74 L140 84 L146 52 L94 34',
    },
    { d: 'M66 34 V22 Q80 28 94 22 V34 Q80 42 66 34 Z' },
    { d: 'M80 38 C82 54 100 56 104 66 L110 172', role: 'accent' },
    { d: 'M84 50 l10 -5 M96 58 l9 -7 M105 80 h9 M107 100 h9' },
    { d: 'M24 48.5 L30 81 M136 48.5 L130 81' },
    { d: 'M66 100 L60 172 M82 110 L82 172', role: 'soft' },
    { d: 'M44 160 H109', role: 'soft' },
    {
      d: 'M50 134 l8 -8 M48 148 l10 -10 M56 90 l7 -7 M55 104 l8 -8',
      role: 'ambient',
    },
    shadow(80, 186, 48),
  ],

  // One of the dark cloaks most of the crew wears, hung open at the neck, with
  // the templar cross of its second flag on the front. The cut is ours.
  'hawkins-pirates': [
    {
      d: 'M60 34 C36 44 22 108 16 172 Q48 182 80 176 Q112 182 144 172 C138 108 124 44 100 34',
    },
    {
      d: 'M60 34 C52 26 54 16 60 14 C66 26 94 26 100 14 C106 16 108 26 100 34 C92 46 68 46 60 34 Z',
    },
    { d: 'M70 42 H90 M80 43 V80 M80 142 V176', role: 'soft' },
    {
      d: 'M70 82 H90 L85 104 L108 99 V121 L85 116 L90 142 H70 L75 116 L52 121 V99 L75 104 Z',
      role: 'accent',
    },
    {
      d: 'M40 84 C34 116 32 146 32 175 M120 84 C126 116 128 146 128 175',
      role: 'soft',
    },
    {
      d: 'M100 60 L112 48 M104 76 L117 60 M44 76 L58 58 M42 92 L54 76',
      role: 'ambient',
    },
    {
      d: 'M100 172 L122 142 M112 172 L124 156 M96 158 L120 126 M38 170 L58 142 M50 174 L64 154 M38 150 L52 130',
      role: 'ambient',
    },
    shadow(80, 190, 62),
  ],

  // A musketeer's hat, wide in the brim, a long plume sweeping over it: the
  // crew looks like European fencers, in the manner of the Three Musketeers.
  // The hat, its plume and its band are ours.
  'drake-pirates': [
    {
      d: 'M6 138 C22 122 38 118 50 118 M112 116 C132 118 148 126 154 138 C146 160 112 172 78 170 C44 168 14 156 6 138',
    },
    {
      d: 'M50 120 C46 96 50 78 62 74 C76 68 94 70 102 78 C112 88 114 102 112 118',
    },
    {
      d: 'M49 108 C64 120 98 120 113 106 V120 C98 134 64 134 50 122 Z',
      role: 'accent',
    },
    {
      d: 'M108 128 C120 104 100 70 72 54 C50 42 30 44 16 58 C8 38 26 16 54 14 C96 12 132 46 132 88 C132 106 124 122 114 130 Z',
    },
    { d: 'M112 126 C124 92 98 48 62 34 C46 28 32 32 24 42', role: 'soft' },
    {
      d: 'M54 14 L58 24 M80 20 L78 32 M104 36 L98 46 M122 60 L112 66 M131 86 L118 88 M72 54 L74 44 M94 72 L98 62',
      role: 'soft',
    },
    { d: 'M20 142 C40 158 116 164 142 140', role: 'soft' },
    {
      d: 'M100 158 L110 146 M112 155 L122 143 M124 151 L133 140',
      role: 'ambient',
    },
    shadow(80, 184, 62),
  ],

  // The beads and wings Urouge wears at 392 / 498; the crew's flag, known from
  // SBS 74, repeats them. How they are set together is ours.
  'fallen-monk-pirates': [
    {
      d: 'M46 78 C34 50 14 42 6 46 C6 56 10 62 16 65 C10 68 10 76 18 80 C14 84 18 92 26 92 C32 94 38 92 42 90',
    },
    {
      d: 'M114 78 C126 50 146 42 154 46 C154 56 150 62 144 65 C150 68 150 76 142 80 C146 84 142 92 134 92 C128 94 122 92 118 90',
    },
    { d: 'M16 65 C26 66 34 72 40 80 M18 80 C26 80 32 82 38 86', role: 'soft' },
    {
      d: 'M144 65 C134 66 126 72 120 80 M142 80 C134 80 128 82 122 86',
      role: 'soft',
    },
    {
      d: `${circle(80, 62, 9)} ${circle(99.5, 66.8, 9)} ${circle(114.6, 80.1, 9)} ${circle(121.7, 98.9, 9)} ${circle(119.3, 118.9, 9)} ${circle(107.9, 135.4, 9)} ${circle(90.1, 144.8, 9)} ${circle(69.9, 144.8, 9)} ${circle(52.1, 135.4, 9)} ${circle(40.7, 118.9, 9)} ${circle(38.3, 98.9, 9)} ${circle(45.4, 80.1, 9)} ${circle(60.5, 66.8, 9)}`,
      role: 'accent',
    },
    {
      d: dots([
        [80, 62],
        [99.5, 66.8],
        [114.6, 80.1],
        [121.7, 98.9],
        [119.3, 118.9],
        [107.9, 135.4],
        [90.1, 144.8],
        [69.9, 144.8],
        [52.1, 135.4],
        [40.7, 118.9],
        [38.3, 98.9],
        [45.4, 80.1],
        [60.5, 66.8],
      ]),
      role: 'soft',
    },
    {
      d: 'M52 124 l5 -5 M66 141 l5 -6 M84 144 l6 -6 M103 135 l5 -6',
      role: 'ambient',
    },
    shadow(80, 172, 44),
  ],

  // A mafioso's felt hat, pinched at the crown, its band in the crew's
  // colour. Many of the men wear one with their suits. The dents and the band
  // are ours.
  'fire-tank-pirates': [
    { d: 'M8 122 C22 148 138 148 152 118 C146 112 136 112 124 114' },
    { d: 'M8 122 C8 112 24 110 36 112' },
    {
      d: 'M36 114 C34 84 40 50 62 46 C70 44 74 54 82 54 C92 54 98 42 108 46 C122 52 126 86 124 114',
    },
    {
      d: 'M35 98 C54 114 106 114 125 98 V116 C106 132 54 132 36 116 Z',
      role: 'accent',
    },
    { d: 'M82 54 C78 64 78 72 82 80 M62 46 C62 56 66 62 72 66', role: 'soft' },
    { d: 'M18 128 C40 142 118 144 144 122', role: 'soft' },
    { d: 'M104 92 L116 66 M96 94 L111 58 M112 92 L120 76', role: 'ambient' },
    {
      d: 'M96 122 L102 112 M106 120 L112 109 M116 116 L120 107',
      role: 'ambient',
    },
    shadow(80, 162, 64),
  ],

  // The plates her crew's captain has emptied, stacked on the table, the top
  // one askew. The crew is at that meal when it is introduced, in episode 392
  // (ch. 498). The plates and their stack are ours.
  'bonney-pirates': [
    { d: 'M22 62 C34 40 112 28 130 42 C136 56 44 80 22 62 Z', role: 'accent' },
    { d: 'M46 58 C56 46 102 40 110 46 C110 54 62 64 46 58 Z', role: 'soft' },
    { d: 'M22 62 C28 82 124 68 130 42' },
    { d: 'M24 72 C18 76 20 81 22 83 M136 72 C142 76 140 80 138 83' },
    { d: 'M22 83 C26 94 48 98 80 98 C112 98 134 94 138 83' },
    { d: 'M24 94 C28 108 52 113 80 113 C108 113 132 108 136 94' },
    { d: 'M20 110 C24 124 50 129 80 129 C110 129 136 124 140 110' },
    { d: 'M24 126 C28 140 52 145 80 145 C108 145 132 140 136 126' },
    { d: 'M20 142 C24 156 50 161 80 161 C110 161 136 156 140 142' },
    { d: 'M56 161 V168 C62 172 98 172 104 168 V161' },
    {
      d: 'M108 107 l6 -5 M120 104 l6 -6 M110 123 l7 -6 M122 120 l6 -6 M108 139 l6 -5 M120 136 l6 -6 M112 154 l6 -5',
      role: 'ambient',
    },
    shadow(80, 182, 62),
  ],

  // One of the giant flying fish they ride, side on and out of the water,
  // with the saddle on its back and the handlebars behind its head.
  'rosy-life-riders': [
    {
      d: 'M12 106 C24 84 52 76 84 82 C108 86 124 98 134 106 L154 84 C152 100 150 112 142 116 C150 122 152 134 152 146 L130 122 C110 134 74 142 44 134 C26 128 16 118 12 106 Z',
    },
    {
      d: 'M62 104 C74 62 100 30 134 18 C134 34 128 44 122 50 C128 54 122 66 112 72 C114 80 100 94 84 108',
    },
    {
      d: 'M72 104 C88 74 108 48 134 18 M78 106 C94 86 110 64 122 50',
      role: 'soft',
    },
    {
      d: 'M52 78 C52 66 62 66 66 72 C74 78 84 76 90 70 L94 84',
      role: 'accent',
    },
    { d: 'M40 82 L32 58 M20 60 C24 50 40 50 46 58' },
    { d: 'M40 92 C48 104 48 118 40 132', role: 'soft' },
    {
      d: 'M56 122 l8 -8 M70 126 l10 -10 M88 124 l9 -9 M104 120 l8 -8',
      role: 'ambient',
    },
    {
      d: 'M10 166 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0',
      role: 'ambient',
    },
    { d: 'M34 180 q10 -8 20 0 t20 0 t20 0 t20 0', role: 'ambient' },
  ],

  // The resin bubble they wear over the head so as not to breathe common
  // people's air, empty, on the round collar and shoulders of the suit.
  'world-nobles': [
    { d: circle(80, 62, 50), role: 'accent' },
    { d: 'M42 56 C45 40 56 29 71 25 M41 70 L41 66', role: 'soft' },
    { d: 'M114 82 C109 91 102 97 93 100', role: 'soft' },
    { d: 'M48 106 C48 96 112 96 112 106 C112 116 48 116 48 106 Z' },
    { d: 'M48 106 V114 C48 126 112 126 112 114 V106' },
    {
      d: 'M48 113 C24 116 10 128 6 150 L2 180 H26 L32 152 M112 113 C136 116 150 128 154 150 L158 180 H134 L128 152',
    },
    { d: 'M32 152 V180 H128 V152' },
    { d: 'M80 123 V180 M60 121 V180 M100 121 V180', role: 'soft' },
    {
      d: 'M108 176 L124 154 M118 176 L126 164 M140 172 L150 156 M108 160 L122 140',
      role: 'ambient',
    },
    shadow(80, 190, 70),
  ],

  // A live snake bent into a bow and strung, held level with its arrow
  // pointing up: the women of the island shoot with snakes. The bands are
  // ours.
  'kuja-tribe': [
    {
      d: 'M132 96 A52 52 0 0 0 28 96 M146 96 A66 66 0 0 0 14 96',
      role: 'accent',
    },
    {
      d: 'M14 96 C8 102 4 112 8 122 C12 130 24 130 28 122 C32 112 30 102 28 96',
    },
    { d: 'M18 128 V140 M18 140 l-5 7 M18 140 l5 7', role: 'soft' },
    {
      d: 'M132 96 C132 108 126 118 134 124 C142 130 154 124 152 116 M146 96 C146 104 144 110 148 114',
    },
    { d: 'M30 112 L80 154 L130 112', role: 'soft' },
    { d: 'M80 166 V24 M80 8 L70 30 L80 25 L90 30 Z' },
    { d: 'M80 154 l-9 9 v15 l9 -7 l9 7 v-15 Z' },
    {
      d: 'M127.1 74 L136 61 M118 60.5 L122.4 45.4 M105.2 50.5 L104.7 34.8 M58 48.9 L45 40 M44.5 58 L29.4 53.6 M34.5 70.8 L18.8 71.3',
      role: 'soft',
    },
    shadow(80, 188, 48),
  ],

  // A playing card with one large spade on it, a second card behind. The
  // spade is in the crew's name and on its flag; the cards are ours.
  'spade-pirates': [
    { d: 'M44 22 L106 12 Q114 11 115 19 L134 146 Q135 154 127 155 L120 156' },
    {
      d: 'M32 34 H108 Q116 34 116 42 V166 Q116 174 108 174 H32 Q24 174 24 166 V42 Q24 34 32 34 Z',
    },
    {
      d: 'M70 58 C76 76 104 88 104 110 C104 126 84 130 74 116 C74 128 78 138 86 144 H54 C62 138 66 128 66 116 C56 130 36 126 36 110 C36 88 64 76 70 58 Z',
      role: 'accent',
    },
    {
      d: 'M36 44 C38 49 44 51 44 56 C44 60 38 60 36 57 C34 60 28 60 28 56 C28 51 34 49 36 44 Z M36 57 V64 M32 64 H40',
    },
    {
      d: 'M104 164 C102 159 96 157 96 152 C96 148 102 148 104 151 C106 148 112 148 112 152 C112 157 106 159 104 164 Z M104 151 V144 M100 144 H108',
    },
    { d: 'M82 114 L96 98 M88 120 L100 106 M76 108 L90 90', role: 'ambient' },
    {
      d: 'M120 60 l4 -5 M121 84 l7 -8 M121 108 l10 -11 M121 132 l12 -13',
      role: 'ambient',
    },
    shadow(76, 188, 56),
  ],

  // The spider the crew takes its name from, seen from above, the back of it
  // a spiral and two of its legs raised, as on its flag.
  'maelstrom-spider-pirates': [
    {
      d: 'M83 120 C83 120.5 83.7 122.2 83.2 123.2 C82.7 124.2 81.4 125.7 80 126.1 C78.6 126.5 76.1 126.4 74.6 125.4 C73.1 124.4 71.2 122.2 70.8 120 C70.4 117.8 70.9 114.4 72.4 112.4 C73.9 110.3 77.1 108.1 80 107.7 C82.9 107.3 87.2 108.2 89.8 110.2 C92.4 112.3 95 116.4 95.4 120 C95.8 123.6 94.6 128.9 92 132 C89.4 135.1 84.4 138.1 80 138.5 C75.6 138.9 69.4 137.3 65.8 134.2 C62.2 131.1 58.8 125.1 58.4 120 C58 114.9 60 107.7 63.6 103.6 C67.2 99.5 74.2 95.7 80 95.3 C85.8 94.9 93.9 97.3 98.6 101.4 C103.2 105.6 107.4 113.4 107.8 120 C108.2 126.6 105.4 135.6 100.8 140.8 C96.1 145.9 87.3 150.5 80 150.9 C72.7 151.3 62.7 148.1 57.1 142.9',
      role: 'accent',
    },
    { d: circle(80, 120, 38) },
    { d: 'M64 84 C62 66 70 56 80 56 C90 56 98 66 96 84' },
    { d: 'M74 58 C72 50 74 46 77 44 M86 58 C88 50 86 46 83 44', role: 'soft' },
    { d: 'M66 66 C48 58 42 38 46 12 M94 66 C112 58 118 38 114 12' },
    { d: 'M63 74 C40 72 24 62 14 44 M97 74 C120 72 136 62 146 44' },
    { d: 'M62 82 C36 88 18 104 10 128 M98 82 C124 88 142 104 150 128' },
    { d: 'M46 102 C32 118 26 142 30 170 M114 102 C128 118 134 142 130 170' },
    { d: 'M96 150 l8 -8 M104 146 l8 -10 M110 138 l5 -7', role: 'ambient' },
    shadow(80, 184, 44),
  ],

  // The bandits' hut on Mount Colubo. The trees and how it is built are ours.
  'dadan-family': [
    { d: 'M44 104 V162 H98 V104 M98 162 L134 150 V98' },
    { d: 'M32 108 L70 60 L110 108 Z', role: 'accent' },
    { d: 'M70 60 L112 52 L146 96 L110 108' },
    { d: 'M60 162 V124 H82 V162 M77 144 v2' },
    { d: 'M108 118 L124 113 V130 L108 135 Z M116 115.5 V132.5' },
    {
      d: 'M44 118 H60 M44 134 H60 M44 148 H60 M82 118 H98 M82 134 H98 M82 148 H98',
      role: 'soft',
    },
    { d: 'M84 66 L122 104 M98 62 L134 100', role: 'soft' },
    {
      d: 'M104 156 L110 142 M113 153 L119 138 M123 150 L129 134',
      role: 'ambient',
    },
    {
      d: 'M24 162 V132 M24 26 L10 62 H17 L6 96 H15 L4 132 H42 M24 26 L38 62 H31 L42 92',
      role: 'ambient',
    },
    {
      d: 'M4 172 C40 164 60 178 90 172 C116 166 136 172 156 164',
      role: 'ambient',
    },
  ],

  // A pirate's cutlass, broad and curved, with a shell round the grip. The
  // crew carries blades in Gray Terminal; the shape of this one is ours.
  'bluejam-pirates': [
    { d: 'M52 132 C82 106 104 70 108 16 C144 58 128 120 76 152 Z' },
    { d: 'M62 132 C94 108 112 76 115 36', role: 'soft' },
    { d: 'M40 124 L82 164 L76 170 L34 130 Z' },
    { d: 'M50 144 L28 164 L38 175 L62 157' },
    { d: 'M42 151 L53 163 M34 158 L46 170', role: 'soft' },
    { d: circle(27, 175, 8) },
    {
      d: 'M34 130 C10 134 4 158 20 172 M42 136 C24 140 18 152 26 164',
      role: 'accent',
    },
    {
      d: 'M96 124 L108 106 M106 122 L118 100 M112 96 L122 78 M116 76 L122 62',
      role: 'ambient',
    },
    shadow(80, 190, 62),
  ],
} satisfies Drawings
