import {
  type Drawings,
  moved,
  type Redrawings,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * Catelyn Stark: the letter that brings the news of Jon Arryn's death, the
 * news she carries to her husband in the godswood in episode 1 and in
 * Catelyn I (chapter 3). The roll lies on its own unrolled sheet, a plain
 * wax seal on the paper; the accent is the cord round the roll.
 */
const LETTER: Stroke[] = [
  { d: ellipse(34, 68, 13, 22) },
  {
    d: 'M34 82 C24 73 28 54 34 55 C43 56 41 74 35 73 Q32 72 33 65',
    role: 'soft',
  },
  { d: 'M34 46 L116 30 C131 28 141 66 122 73 L34 90' },
  { d: 'M35 90 Q39 112 22 137 L116 150 Q137 123 119 74' },
  { d: 'M22 137 C12 150 23 161 33 151 L116 158 Q122 156 116 150' },
  { d: 'M33 151 Q37 145 32 139 M110 75 Q125 108 112 131', role: 'soft' },
  {
    d: 'M68 40 Q86 53 75 82 L86 80 Q97 52 78 38 Z M81 81 Q64 103 58 86 Q59 78 81 81 Q102 62 104 83 Q101 91 81 81 L86 102',
    role: 'accent',
  },
  { d: 'M69 122 L59 137 L73 132 L82 142 L87 125' },
  { d: circle(80, 113, 14) },
  { d: circle(80, 113, 8), role: 'soft' },
  { d: 'M112 42 l8 -3 M117 51 l9 -3 M119 61 l8 -3', role: 'ambient' },
  shadow(73, 169, 55),
]

/**
 * The same letter dropped and lying open on the ground, its roll undone and
 * its seal still on the sheet: Catelyn's later stages keep it and move only
 * the cord.
 */
const LETTER_DROPPED: Stroke[] = [
  { d: 'M18 127 Q40 116 45 83 L138 98 Q135 128 111 145 Z' },
  { d: 'M45 83 C30 77 39 61 48 69 Q53 75 45 83 M46 68 L137 83 Q149 89 138 98' },
  { d: 'M47 78 Q41 73 43 71 M129 91 l9 2', role: 'soft' },
  {
    d: 'M18 127 C7 131 14 146 24 141 Q30 137 24 128 M21 142 L112 158 Q122 154 111 145',
  },
  { d: 'M52 96 L106 105 M47 104 L83 110 M40 112 L66 117', role: 'soft' },
  { d: circle(101, 123, 12) },
  { d: circle(101, 123, 6), role: 'soft' },
  { d: 'M117 112 l12 -4 M116 121 l8 -3', role: 'ambient' },
  shadow(68, 172, 54),
]

/**
 * Robb Stark: a longsword in its scabbard, laid at a slant: the pommel, the
 * wrapped grip, the crossguard, the far side of the leather hatched and the
 * belt's two ends hanging from the locket. The accent is the locket's band.
 * Steel would be Ice, so the blade stays sheathed.
 */
const SHEATHED_SWORD: Stroke[] = [
  { d: 'M70 25 L75 15 H85 L90 25 L85 32 H75 Z' },
  { d: circle(80, 24, 4), role: 'soft' },
  { d: 'M74 32 H86 L85 56 H75 Z' },
  { d: 'M74 36 L86 42 M75 43 L86 49 M75 50 L85 55', role: 'soft' },
  { d: 'M44 52 Q80 60 116 52 L114 62 L89 65 L80 71 L71 65 L46 62 Z' },
  { d: 'M68 65 L71 141 L80 154 L89 141 L92 65' },
  { d: 'M66 74 L94 79 V89 L66 84 Z', role: 'accent' },
  { d: 'M66 78 C28 75 28 110 53 120 L51 110 L60 109 Q34 91 66 84' },
  { d: 'M94 81 Q125 83 120 111 L109 121 L110 106 Q114 91 94 88' },
  { d: 'M71 133 L80 141 L89 133 M76 90 L78 128', role: 'soft' },
  {
    d: 'M83 98 l6 -4 M83 108 l6 -4 M83 118 l5 -3 M83 128 l5 -3',
    role: 'ambient',
  },
]

/** Robb's first drawing: the sheathed sword at a slant, as it stands. */
const ROBB_SWORD: Stroke[] = moved(SHEATHED_SWORD, 'rotate(-38 80 90)')

/**
 * The crown the book forges for him as King in the North, a circlet of
 * bronze seen a little from above with its iron spikes, set on the ground
 * beside the sword.
 */
const NORTHERN_CROWN: Stroke[] = [
  { d: 'M22 120 Q42 128 64 120 V132 Q42 140 22 132 Z' },
  { d: 'M22 120 Q42 112 64 120', role: 'soft' },
  {
    d: 'M26 122 L28 106 L31 124 M36 125 L38 108 L41 126 M46 125 L48 108 L51 125 M56 123 L58 106 L61 122',
  },
  { d: 'M26 128 Q42 134 60 128', role: 'soft' },
  shadow(43, 146, 26),
]

/**
 * Sansa Stark: an embroidery hoop seen a little from above, the cloth
 * hanging loose past its rim and a needle with its thread beside it. The
 * accent is her stitched flower, the work Septa Mordane praises in episode
 * 1. The book first shows her needlework in Arya I (chapter 8), three
 * chapters after her own; the owner rules the hoop her first drawing in
 * both media (#854).
 */
const HOOP: Stroke[] = [
  { d: ellipse(74, 82, 53, 45) },
  { d: ellipse(74, 82, 46, 38), role: 'soft' },
  { d: 'M66 37 V28 H82 V37 M61 28 H87 M74 28 V21' },
  { d: 'M21 82 V91 C21 149 127 149 127 91 V82' },
  {
    d: 'M27 111 L12 145 Q24 154 42 147 C70 136 89 170 114 148 Q128 154 146 141 L123 106',
  },
  {
    d: 'M50 131 L42 147 M63 135 L60 142 M102 130 L114 148 M117 121 L130 142',
    role: 'soft',
  },
  {
    d: 'M71 88 C41 90 43 66 64 74 C56 53 83 49 78 73 C98 62 105 85 71 88 Q79 99 70 111 M75 101 Q84 88 95 94 Q89 104 75 101',
    role: 'accent',
  },
  { d: 'M94 69 L133 26 Q142 19 137 30 L112 53' },
  { d: 'M135 28 C163 57 143 96 114 80 Q106 75 102 83', role: 'soft' },
  { d: 'M30 109 l6 1 M37 117 l8 1 M49 124 l8 1', role: 'ambient' },
  shadow(78, 168, 55),
]

/**
 * Arya Stark: Needle, the slim sword Jon has made for her, held diagonally.
 * A small pommel, a wrapped grip, a thin crossguard and a blade
 * hardly wider than the line, which is the accent. He gives it to her in
 * episode 2 and in Jon II (chapter 11), within her first season and her
 * first book, so it is her first drawing: the object every reader knows her
 * by (owner, 2026-11-05, #1058).
 */
const NEEDLE_HILT: Stroke[] = [
  { d: circle(84, 25, 6) },
  { d: 'M79 29 Q82 41 78 54 H90 Q86 41 89 29' },
  { d: 'M80 36 L88 40 M80 44 L88 48', role: 'soft' },
  { d: 'M57 51 Q84 58 111 51 L108 58 Q84 64 60 58 Z' },
]

export const NEEDLE_SWORD: Stroke[] = [
  ...NEEDLE_HILT,
  { d: 'M79 61 L84 159 L89 61 Z', role: 'accent' },
  { d: 'M84 65 V91', role: 'soft' },
]

const NEEDLE: Stroke[] = [
  ...moved(NEEDLE_SWORD, 'rotate(39 84 91)'),
  shadow(45, 151, 25),
]

/**
 * Needle thrust through a man-at-arms' belt, no longer hers: the belt, its
 * buckle and its holes, with the far side hatched.
 */
const NEEDLE_IN_BELT: Stroke[] = [
  { d: 'M14 96 Q80 116 146 96 M14 114 Q80 134 146 114' },
  { d: 'M38 100 H56 V122 H38 Z M44 111 H56', role: 'soft' },
  {
    d: dots([
      [68, 114],
      [92, 112],
      [112, 110],
      [130, 104],
    ]),
    role: 'soft',
  },
  { d: 'M24 108 l6 -4 M126 112 l6 -4', role: 'ambient' },
  ...moved(
    [
      ...NEEDLE_HILT,
      // The belt hides the middle of the blade.
      {
        d: 'M79 61 L81 109 M89 61 L87 105 M82 130 L84 159 L86 127',
        role: 'accent',
      },
      { d: 'M84 65 V91', role: 'soft' },
    ],
    'rotate(34 84 100)',
  ),
]

/**
 * A cupbearer's flagon pouring into a cup, the wine in the accent, the
 * flagon's far side hatched: Arya serving at Harrenhal under a name not
 * her own.
 */
const FLAGON_CUP: Stroke[] = [
  {
    d: 'M32 44 Q59 50 96 51 L76 63 C64 89 105 107 78 146 H28 C5 109 52 83 32 44 Z',
  },
  {
    d: 'M32 44 Q54 28 96 51 M38 64 Q54 72 76 63 M22 123 Q54 138 86 123',
    role: 'soft',
  },
  { d: 'M39 71 C1 48 1 101 26 106 M38 80 Q15 66 30 97' },
  { d: 'M96 51 Q124 55 124 105', role: 'accent' },
  {
    d: 'M67 95 l8 -5 M71 105 l9 -6 M74 115 l10 -6 M68 142 l9 -6',
    role: 'ambient',
  },
  {
    d: `${ellipse(124, 106, 22, 6)} M102 106 Q105 128 124 130 Q143 128 146 106 M124 130 V143 M109 149 Q124 137 139 149 Z`,
  },
  shadow(80, 154, 50),
]

/**
 * Needle hidden under the stones, only its hilt standing out of the pile:
 * Arya cannot throw it away and hides it outside the temple before she
 * serves the House of Black and White. Her costume as a shellfish seller
 * comes and goes over it.
 */
const NEEDLE_UNDER_STONES: Stroke[] = [
  ...moved(NEEDLE_HILT, 'translate(0 52)'),
  { d: 'M79 113 L84 123 L89 113', role: 'accent' },
  {
    d: 'M16 150 L23 130 L50 119 L73 128 L83 150 Z M83 150 L91 131 L112 116 L134 125 L147 150 Z',
  },
  {
    d: 'M50 119 L58 108 L76 111 L84 123 L97 109 L112 116 M23 130 L48 137 L73 128 M91 131 L121 138 L134 125 M121 138 L126 150',
    role: 'soft',
  },
  { d: 'M60 134 l6 -3 M104 136 l6 -3 M70 142 l5 -3', role: 'ambient' },
  { d: 'M30 152 H134', role: 'ambient', dashed: true },
]

/**
 * An acolyte's robe hung by its cowl from a hook on a peg rail, open down
 * the front, one half black and hatched, the other white: the robe of the
 * House of Black and White the kindly man gives Arya when he raises her to
 * acolyte. Which half is black, the cut and the rail are drawn by eye; the
 * accent is the seam down its middle, where the black meets the white.
 */
const ACOLYTE_ROBE: Stroke[] = [
  { d: 'M50 22 H110', role: 'ambient' },
  { d: 'M80 22 V30 Q80 34 84 33' },
  {
    d: 'M66 40 Q80 26 94 40 Q100 52 96 62 L120 140 Q100 148 80 148 Q60 148 40 140 L64 62 Q60 52 66 40 Z',
  },
  { d: 'M72 44 Q80 36 88 44 Q92 54 86 62 H74 Q68 54 72 44 Z', role: 'soft' },
  { d: 'M80 62 V148', role: 'accent' },
  {
    d: 'M64 62 Q50 80 44 104 L54 106 Q60 88 68 76 M96 62 Q110 80 116 104 L106 106 Q100 88 92 76',
    role: 'soft',
  },
  {
    d: 'M48 136 l8 -10 M54 122 l8 -10 M60 108 l8 -10 M66 94 l8 -10 M58 142 l12 -14 M66 130 l10 -12 M72 116 l6 -8 M70 76 l6 -8',
    role: 'ambient',
  },
  shadow(80, 156, 44),
]

/**
 * A pie on its dish, its crust scored, and a knife laid beside it: Arya at
 * the Twins as a serving girl, who brings Walder Frey his pie. No face is
 * drawn, neither the borrowed one nor her own. The crust's scoring and the
 * knife are drawn by eye; the accent is the knife's blade.
 */
const PIE_AND_KNIFE: Stroke[] = [
  { d: ellipse(72, 124, 54, 14) },
  { d: 'M28 118 Q28 96 72 92 Q116 96 116 118' },
  { d: ellipse(72, 118, 44, 9), role: 'soft' },
  {
    d: 'M40 108 Q56 100 72 100 Q88 100 104 108 M48 100 L56 116 M72 98 V117 M96 100 L88 116',
    role: 'soft',
  },
  {
    d: 'M30 132 l6 -3 M44 136 l6 -3 M92 136 l6 -3 M106 132 l6 -3',
    role: 'ambient',
  },
  {
    d: 'M94 164 L110 155 L113 160 L97 169 Z M100 162 l3 -2 M104 160 l3 -2',
    role: 'soft',
  },
  { d: 'M111 156 L150 130 Q146 142 114 161 Z', role: 'accent' },
  shadow(80, 172, 66),
]

/**
 * A handcart heaped with shellfish, two long handles and a leg at one end
 * and a spoked wheel under the bed: Arya selling oysters, clams and cockles
 * on the canals from her cart under a name not her own. The far side of
 * the bed is hatched; the accent is the handles she pushes it by, the mark
 * of the costume while Needle is hidden.
 */
const SHELLFISH_CART: Stroke[] = [
  { d: 'M50 92 H126 L120 120 H114 M78 120 H56 L50 92' },
  { d: 'M50 92 L60 84 H134 L126 92 M134 84 L128 112 L120 120' },
  { d: 'M50 98 L8 90 M53 108 L10 100', role: 'accent' },
  { d: 'M22 102 V148' },
  { d: circle(96, 132, 21) },
  {
    d: `${circle(96, 132, 3)} M96 112 V129 M96 135 V152 M76 132 H93 M99 132 H116 M82 118 L94 130 M98 134 L110 146 M82 146 L94 134 M98 130 L110 118`,
    role: 'soft',
  },
  {
    d: 'M58 92 Q56 78 68 74 Q80 74 82 90 M64 90 L67 78 M70 90 V76 M76 90 L75 78',
  },
  {
    d: 'M80 90 Q78 76 90 68 Q98 64 106 70 Q114 78 112 88 Q106 84 100 88 Q92 84 86 90 Z',
  },
  { d: 'M88 82 Q96 74 106 78', role: 'soft' },
  {
    d: 'M110 90 Q110 78 120 76 Q130 78 130 90 M115 88 L117 79 M120 88 V78 M125 88 L123 79',
    role: 'soft',
  },
  { d: 'M128 92 l3 -3 M127 100 l3 -3 M125 108 l3 -3', role: 'ambient' },
  { d: 'M4 150 H156', role: 'ambient', dashed: true },
  shadow(80, 156, 60),
]

/**
 * Bran Stark: the broken tower he climbs, its corner seen in 3/4 with the
 * stone courses, the handholds and the high window in the accent. He climbs
 * Winterfell's walls in episode 1 and falls from the tower at its end, and
 * the book tells his climbing in Bran II (chapter 9). The owner makes the
 * tower his first drawing in both media at his threshold (2026-11-15,
 * overturning #854): the tower is no fate, and the fall stays out of it.
 */
const BROKEN_TOWER: Stroke[] = [
  {
    d: 'M31 150 L39 46 L33 40 V22 L52 27 V39 L65 42 V30 L85 36 L99 31 V42 L111 38 V27 L127 21 V40 L121 47 L130 150',
  },
  { d: 'M33 40 L85 55 L127 40 M39 49 L85 63 L121 49' },
  { d: 'M85 55 L88 150' },
  {
    d: 'M48 98 L49 77 Q50 68 60 65 Q71 73 70 83 V102 Z M55 99 V80 Q55 75 60 73',
    role: 'accent',
  },
  { d: 'M96 94 V78 Q96 70 103 66 Q110 68 110 75 V90 Z', role: 'soft' },
  { d: 'M35 105 L87 114 L126 105 M33 127 L87 134 L128 128', role: 'soft' },
  {
    d: 'M57 109 V130 M74 133 V150 M45 129 V139 M110 109 V130 M99 133 V149',
    role: 'soft',
  },
  { d: 'M33 119 l13 2 M57 141 l11 1 M75 91 l9 2' },
  {
    d: 'M94 59 l9 -4 M114 68 l6 -3 M115 79 l6 -3 M94 105 l16 -7 M115 121 l10 -5 M115 142 l11 -5',
    role: 'ambient',
  },
  { d: 'M15 150 H145', role: 'ambient', dashed: true },
  shadow(80, 158, 43),
]

/**
 * Rickon Stark: a child's mantle, fur at the collar and the hem, the ermine
 * tails along both in the accent. Its far side is hatched.
 */
const MANTLE: Stroke[] = [
  { d: ellipse(80, 50, 18, 6) },
  {
    d: 'M62 50 Q50 58 44 80 Q34 116 30 146 M98 50 Q110 58 116 80 Q126 116 130 146',
  },
  { d: 'M30 146 Q80 158 130 146' },
  {
    d: 'M62 52 Q80 66 98 52 Q100 60 94 64 Q80 74 66 64 Q60 60 62 52',
    role: 'soft',
  },
  { d: 'M32 136 Q80 148 128 136', role: 'soft' },
  { d: 'M74 80 Q70 110 72 142 M92 82 Q96 110 94 144', role: 'soft' },
  {
    d: 'M70 60 v5 M80 66 v5 M90 60 v5 M44 140 v6 M62 144 v6 M80 146 v6 M98 144 v6 M116 140 v6',
    role: 'accent',
  },
  { d: 'M112 96 l6 -3 M116 110 l6 -3 M119 124 l6 -3', role: 'ambient' },
]

/**
 * Benjen Stark: the black cloak of the Night's Watch on a peg, hatched
 * because it is black, its collar turned down. The accent is the silver
 * clasp and its chain. He comes to the feast in black in episode 1 and in
 * Jon I (chapter 6).
 */
/** The peg the cloak hangs from, and the rail it is set in. */
const PEG_HOOK: Stroke = { d: 'M72 30 V40 H88 V30', role: 'soft' }
const RAIL: Stroke = {
  d: 'M13 30 H147 V19 H13 Z M25 25 H46 M121 24 H132',
  role: 'ambient',
}
const PEG: Stroke[] = [PEG_HOOK, RAIL]

const BLACK_CLOAK: Stroke[] = [
  ...PEG,
  {
    d: 'M70 40 L44 48 L28 72 L36 70 L15 143 Q40 159 65 147 Q90 166 144 143 L125 70 L137 74 L116 47 L90 40',
  },
  {
    d: 'M44 48 L43 65 L55 60 L60 76 L73 68 M116 47 L117 65 L105 60 L100 76 L87 68',
  },
  {
    d: `${circle(80, 61, 10)} ${circle(80, 61, 4)} M70 59 L48 47 M90 59 L111 45`,
    role: 'accent',
  },
  {
    d: 'M73 78 L65 147 M87 78 L95 150 M57 85 Q54 120 33 142 M103 85 Q105 117 126 142',
    role: 'soft',
  },
  {
    d: 'M38 97 l12 -7 M34 115 l14 -8 M28 131 l14 -8 M111 89 l10 -6 M114 105 l11 -7 M119 119 l10 -5 M123 132 l10 -5',
    role: 'ambient',
  },
  shadow(80, 165, 61),
]

/**
 * The black cloak he comes back in, its hem torn to rags, the far side
 * still hatched and the clasp in the accent.
 */
const TORN_CLOAK: Stroke[] = [
  {
    d: 'M72 40 L42 47 L30 70 L37 67 L16 149 L38 134 L42 151 L58 125 L69 145 L82 132 L105 148 L98 115 L103 70 L111 74 L97 45 L88 40',
  },
  { d: 'M43 48 L55 64 L62 58 L67 69 M97 45 L88 64' },
  { d: `${circle(78, 61, 9)} ${circle(78, 61, 3)}`, role: 'accent' },
  { d: 'M66 76 L57 114 M84 76 L89 127 M51 79 L40 120', role: 'soft' },
  {
    d: 'M36 86 l11 -7 M32 103 l10 -6 M28 120 l10 -7 M89 90 l10 -5 M90 104 l9 -6',
    role: 'ambient',
  },
]

/** The flail he swings, its chain hanging from the rail to an iron ball. */
const FLAIL: Stroke[] = [
  { d: 'M129 30 V96 M123 42 H135 M123 56 H135 M123 70 H135 M124 83 H134' },
  { d: circle(129, 111, 14) },
]

/** The fire on the flail's ball. */
const FLAME: Stroke = {
  d: 'M119 127 Q105 113 113 78 L122 95 Q117 76 136 61 L137 92 L149 77 Q159 115 138 129',
}

/**
 * Theon Greyjoy: a kraken, the animal of his house, in the water with its
 * arms curled and no eye. Nothing of his own reads at tile size by his
 * threshold in both media, so the house's animal stands in (owner, #854);
 * the accent is one arm.
 */
const KRAKEN_BODY: Stroke[] = [
  { d: 'M63 76 C56 53 59 34 80 19 C101 34 104 53 97 76 Q80 85 63 76 Z' },
  { d: 'M60 55 Q42 48 59 33 L80 19 M100 55 Q118 48 101 33 L80 19' },
  { d: 'M68 63 Q65 43 80 27 M64 68 Q80 76 96 68', role: 'soft' },
  { d: 'M63 76 C31 81 48 37 22 54 C11 63 26 74 29 62' },
  { d: 'M97 76 C129 81 112 37 138 54 C149 63 134 74 131 62' },
  { d: 'M65 79 C46 113 12 70 16 103 C18 118 39 111 30 101' },
  { d: 'M95 79 C114 113 148 70 144 103 C142 118 121 111 130 101' },
  { d: 'M71 81 C63 119 28 112 43 133 C52 145 68 134 57 126' },
  { d: 'M89 81 C97 119 132 112 117 133 C108 145 92 134 103 126' },
  {
    d: 'M78 83 C80 105 53 149 81 149 C99 149 96 130 85 136 Q79 139 85 142 C68 140 88 107 83 83',
    role: 'accent',
  },
  { d: 'M85 42 l6 -4 M89 51 l6 -4 M90 61 l6 -4', role: 'ambient' },
]

/** The two rows of sea under the kraken. */
const KRAKEN_SEA: Stroke[] = [
  {
    d: 'M20 158 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0',
    role: 'ambient',
    dashed: true,
  },
  {
    d: 'M30 172 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0',
    role: 'ambient',
    dashed: true,
  },
]

const KRAKEN: Stroke[] = [...KRAKEN_BODY, ...KRAKEN_SEA]

/**
 * The kraken on a banner, hung from its staff over a run of battlements,
 * the wall's courses soft: Theon's stage as the prince of Winterfell. The
 * kraken keeps its accent arm.
 */
const KRAKEN_BANNER: Stroke[] = [
  { d: `${circle(40, 14, 4)} M40 18 V112` },
  { d: 'M40 26 H134' },
  { d: 'M48 26 V100 L91 88 L134 100 V26' },
  ...moved(KRAKEN_BODY, 'translate(91 56) scale(0.42) translate(-80 -88)'),
  { d: 'M54 32 Q52 64 56 94 M128 32 Q130 64 126 94', role: 'soft' },
  {
    d: 'M14 150 V118 H24 V112 H34 V118 H46 V112 H56 V118 H68 V112 H78 V118 H90 V112 H100 V118 H112 V112 H122 V118 H134 V112 H146 V150',
  },
  {
    d: 'M14 132 H146 M30 132 V150 M62 132 V150 M94 132 V150 M126 132 V150 M46 118 V132 M78 118 V132 M110 118 V132',
    role: 'soft',
  },
  { d: 'M10 152 H150', role: 'ambient', dashed: true },
]

/**
 * Luwin: a maester's chain laid on a table in a loop, its links of mixed
 * metals, the far ones drawn lighter and the dark iron ones hatched. The
 * accent is one link.
 */
const CHAIN_NEAR_LINKS: Stroke = {
  d: `${ellipse(36, 116, 5, 3)} ${ellipse(46, 128, 4, 3)} ${ellipse(60, 135, 5, 3)} ${ellipse(76, 138, 5, 3)} ${ellipse(92, 137, 5, 3)} ${ellipse(108, 132, 5, 3)} ${ellipse(122, 124, 5, 3)}`,
}

const MAESTER_CHAIN: Stroke[] = [
  CHAIN_NEAR_LINKS,
  {
    d: `${ellipse(126, 110, 4, 3)} ${ellipse(116, 102, 5, 3)} ${ellipse(100, 98, 5, 3)} ${ellipse(68, 98, 5, 3)} ${ellipse(52, 101, 5, 3)} ${ellipse(40, 106, 4, 3)}`,
    role: 'soft',
  },
  { d: ellipse(84, 98, 6, 4), role: 'accent' },
  { d: 'M60 135 l3 -2 M92 137 l3 -2 M122 124 l3 -2', role: 'ambient' },
  { d: 'M76 138 Q80 150 78 156 M78 156 h6', role: 'soft' },
  { d: 'M24 160 H136', role: 'ambient', dashed: true },
  shadow(80, 162, 54),
]

/**
 * Rodrik Cassel: two wooden practice swords leaning crossed against a post
 * in the yard, as he sets the boys to fight with them in Arya I (chapter
 * 8). The accent is the leather wrap on one grip.
 */
const YARD_POST: Stroke[] = [
  { d: 'M80 150 V44 M86 150 V48', role: 'soft' },
  { d: 'M76 44 H90 V150' },
  { d: 'M80 70 l6 3 M80 96 l6 -2 M80 120 l6 3', role: 'ambient' },
]

const PRACTICE_SWORDS: Stroke[] = [
  ...YARD_POST,
  { d: 'M44 148 L96 40 L102 43 L50 151 Z' },
  { d: 'M88 56 L104 64 M93 50 L100 53', role: 'soft' },
  { d: 'M98 44 L106 28 L112 31 L104 47', role: 'accent' },
  { d: 'M124 150 L66 46 L60 49 L118 153' },
  { d: 'M60 62 L76 54', role: 'soft' },
  { d: 'M64 50 L56 34 L50 37 L58 53', role: 'soft' },
  { d: 'M28 152 H136', role: 'ambient', dashed: true },
]

/**
 * Old Nan: a wicker basket of her knitting, a ball of yarn on top with two
 * needles through it, the work trailing over the rim in the accent. The
 * basket's far side is hatched.
 */
const KNITTING_BASKET: Stroke[] = [
  { d: ellipse(80, 104, 40, 12) },
  { d: 'M40 104 Q42 136 52 148 Q80 156 108 148 Q118 136 120 104' },
  { d: 'M44 118 Q80 128 116 118 M48 132 Q80 142 112 132', role: 'soft' },
  { d: 'M60 112 V148 M80 116 V152 M100 112 V148', role: 'soft' },
  { d: 'M108 120 l6 -3 M106 134 l6 -3', role: 'ambient' },
  { d: circle(82, 92, 14) },
  { d: 'M70 86 Q82 82 94 90 M70 96 Q82 92 94 100', role: 'soft' },
  { d: 'M66 100 L44 54 M98 98 L118 52' },
  { d: 'M44 54 h0.01 M118 52 h0.01' },
  { d: 'M96 96 Q120 100 126 80 Q130 66 120 64', role: 'accent' },
  shadow(80, 156, 42),
]

/**
 * Hodor: a stableboy's bucket of staves and hoops, a hayfork leaning on the
 * stall post behind it and a tuft of straw. The accent is the bucket's top
 * hoop.
 */
const BUCKET: Stroke[] = [
  { d: ellipse(56, 85, 44, 14) },
  { d: ellipse(56, 85, 35, 8), role: 'soft' },
  { d: 'M12 85 L22 145 Q59 159 91 145 L100 85' },
  { d: 'M14 101 Q55 124 98 101 L96 112 Q56 132 16 112 Z', role: 'accent' },
  {
    d: 'M20 133 Q56 149 93 133 M35 98 L40 150 M73 98 L69 150 M55 123 V149',
    role: 'soft',
  },
  { d: 'M80 126 l11 -7 M80 135 l9 -6', role: 'ambient' },
]

/** The stall post and the hayfork leaning on it. */
const HAYFORK: Stroke[] = [
  { d: 'M104 150 L113 63 L122 65 L114 150 Z' },
  {
    d: 'M116 64 Q90 58 88 21 Q95 47 113 49 L117 12 L122 50 Q140 47 149 20 Q146 57 119 65',
  },
  { d: 'M134 150 V62 M144 150 V51' },
  { d: 'M114 74 L120 76 M113 83 L119 85 M139 75 V122', role: 'soft' },
]

const STABLE: Stroke[] = [
  ...BUCKET,
  ...HAYFORK,
  { d: 'M93 151 L100 130 M97 151 L116 137 M100 150 L128 146', role: 'ambient' },
  shadow(70, 156, 34),
]

/**
 * Osha: her spear planted upright, a long shaft with a binding below the
 * head, its far side hatched. She yields it to Robb in episode 6 and in
 * Bran V (chapter 38); the accent is its steel head. The rust the book
 * gives the head is the book's alone, so it is not drawn.
 */
const SPEAR_SHAFT: Stroke[] = [
  { d: 'M78 150 L84 52 M84 150 L90 52' },
  { d: 'M84 52 Q80 40 87 18 Q94 40 90 52 Z', role: 'accent' },
  { d: 'M87 22 V50', role: 'soft' },
  { d: 'M89 30 l2 -1 M90 40 l2 -1', role: 'ambient' },
  { d: 'M84 56 L91 60 M84 62 L91 66 M83 68 L90 72', role: 'soft' },
  {
    d: 'M88 84 l4 -2 M87 100 l4 -2 M86 116 l4 -2 M85 132 l4 -2',
    role: 'ambient',
  },
]

const SPEAR: Stroke[] = [
  ...SPEAR_SHAFT,
  { d: 'M40 150 H128', role: 'ambient', dashed: true },
  { d: 'M74 150 q6 -6 14 0', role: 'soft' },
  shadow(82, 154, 22),
]

/** Mordane's pincushion: a round cushion seen a little from above. */
const PINCUSHION: Stroke[] = [
  { d: ellipse(64, 128, 26, 10) },
  { d: 'M38 128 Q40 108 64 106 Q88 108 90 128', role: 'soft' },
  {
    d: 'M64 106 V138 M46 112 Q52 124 50 136 M82 112 Q76 124 78 136',
    role: 'soft',
  },
]

/** Mordane's spool of thread, standing, its windings drawn across. */
const SPOOL: Stroke[] = [
  { d: `${ellipse(118, 112, 12, 4)} ${ellipse(118, 146, 12, 4)}` },
  { d: 'M110 114 V144 M126 114 V144' },
  {
    d: 'M110 120 H126 M110 126 H126 M110 132 H126 M110 138 H126',
    role: 'soft',
  },
]

/**
 * Mordane: a needle stuck in a pincushion, its thread running from the eye
 * to a spool beside it, the septa's needlework lesson in episode 1 and in
 * Arya I (chapter 8). The accent is the thread.
 */
const NEEDLEWORK: Stroke[] = [
  ...PINCUSHION,
  ...SPOOL,
  { d: 'M64 112 L80 46 M79 50 l2 -6' },
  { d: 'M81 44 Q100 30 104 60 Q108 90 112 112', role: 'accent' },
  { d: 'M84 120 l5 -3 M86 130 l5 -3', role: 'ambient' },
  shadow(90, 156, 50),
]

/**
 * Jory Cassel: the captain's open steel helm in 3/4, the band round its
 * brim in the accent, its rivets and the far side hatched. He rides out
 * with Eddard Stark to the execution in episode 1 and in Bran I (chapter
 * 2).
 */
const HELM: Stroke[] = [
  { d: 'M42 112 Q42 52 80 46 Q118 52 118 112' },
  { d: ellipse(80, 112, 38, 9) },
  { d: 'M42 98 Q80 108 118 98', role: 'accent' },
  { d: 'M80 46 V102', role: 'soft' },
  {
    d: dots([
      [52, 104],
      [64, 106],
      [96, 106],
      [108, 104],
    ]),
    role: 'soft',
  },
  { d: 'M100 62 l8 -5 M104 76 l9 -5 M106 90 l9 -5', role: 'ambient' },
]

/**
 * The six direwolves, each a silhouette side on with no eye or mouth, told
 * apart by their pose. The accent is the ruff on the chest, or for Ghost,
 * who is white, his tail.
 */

/**
 * Grey Wind: lean and mid-bound, forelegs reaching, hind legs pushing off,
 * named for his speed. His threshold is episode 8, where he leaps on the
 * Greatjon, and chapter 11 in the book.
 */
const GREY_WIND: Stroke[] = [
  {
    d: 'M18 92 L34 84 Q40 76 46 74 L46 60 L54 70 L60 60 L62 74 Q74 76 92 80 Q114 84 128 92',
  },
  { d: 'M18 92 Q22 100 34 98 Q44 98 50 104' },
  { d: 'M50 104 Q60 112 72 112 Q96 114 114 108' },
  { d: 'M54 106 Q44 118 30 122 Q24 124 26 128 Q34 130 46 124 Q58 116 64 112' },
  { d: 'M60 110 Q54 124 44 134 Q40 138 44 140', role: 'soft' },
  {
    d: 'M114 106 Q120 120 134 130 Q144 136 146 142 Q138 144 128 136 Q116 126 108 112',
  },
  { d: 'M120 98 Q132 112 148 118 Q154 120 152 126', role: 'soft' },
  { d: 'M128 92 Q142 92 154 82 Q156 90 146 98 Q138 102 126 102' },
  { d: 'M52 76 Q46 86 50 94 Q44 100 48 106', role: 'accent' },
  { d: 'M50 64 L52 72 M58 64 L58 72', role: 'soft' },
  { d: 'M84 86 Q90 96 86 108 M100 88 Q106 98 102 108', role: 'soft' },
  { d: 'M40 160 H120', role: 'ambient', dashed: true },
]

/**
 * Lady: the gentlest of the litter, sitting with her head bowed and her
 * tail round her feet. Sansa names her in episode 1; the book names her in
 * Sansa I (chapter 16).
 */
const LADY: Stroke[] = [
  {
    d: 'M62 104 L48 114 Q42 114 44 108 L54 94 L54 78 L62 86 L68 78 L70 90 Q78 92 84 94 Q98 98 106 112 Q116 128 112 146',
  },
  { d: 'M48 114 Q54 114 60 110', role: 'soft' },
  { d: 'M60 100 Q58 112 62 120 V146 Q62 150 68 150 Q74 150 74 146 V124' },
  { d: 'M78 122 V148 Q78 150 84 150', role: 'soft' },
  { d: 'M112 146 Q104 150 90 150 M98 132 Q92 140 96 150', role: 'soft' },
  { d: 'M112 146 Q126 154 132 146 Q128 140 118 142', role: 'soft' },
  { d: 'M70 96 Q64 106 66 114 Q62 120 64 126', role: 'accent' },
  { d: 'M57 84 L58 90 M66 84 L66 90', role: 'soft' },
  { d: 'M90 100 Q98 110 96 122', role: 'soft' },
  shadow(88, 153, 40),
]

/**
 * Nymeria: standing alert, head up and tail down, the wolf that waits on
 * Arya. Her threshold is episode 2 and Arya I (chapter 8), where the book
 * has her waiting for Arya after her lesson.
 */
const NYMERIA: Stroke[] = [
  {
    d: 'M26 70 L42 64 Q48 56 54 54 L56 38 L64 50 L70 40 L72 54 Q78 64 90 70 Q112 76 128 78 Q136 80 138 88',
  },
  { d: 'M26 70 Q28 78 42 80 Q52 82 56 92' },
  { d: 'M56 92 Q56 100 60 104 M72 108 Q96 104 118 106' },
  { d: 'M60 102 V146 Q60 150 66 150 Q70 150 70 146 V108' },
  { d: 'M74 108 V150', role: 'soft' },
  {
    d: 'M118 100 Q128 112 122 128 V146 Q122 150 128 150 Q132 150 132 146 V124 Q138 108 134 94',
  },
  { d: 'M112 110 Q114 128 110 150', role: 'soft' },
  { d: 'M138 86 Q150 96 150 122 Q148 130 144 124 Q142 106 134 98' },
  { d: 'M60 66 Q54 76 58 84 Q52 90 56 98', role: 'accent' },
  { d: 'M58 46 L60 54 M68 46 L68 56', role: 'soft' },
  { d: 'M96 82 Q104 90 102 100 M86 80 Q92 88 92 98', role: 'soft' },
  shadow(96, 153, 46),
]

/**
 * Summer: lying watchful at the foot of Bran's bed, head up, as he keeps
 * guard by him in episode 4 and before his naming in Bran III (chapter
 * 18).
 */
const SUMMER: Stroke[] = [
  { d: 'M22 150 V72 M138 150 V72', role: 'ambient' },
  { d: 'M18 72 H142 M22 80 H138', role: 'soft' },
  {
    d: 'M40 120 L54 114 Q60 106 64 104 L64 90 L72 100 L78 90 L80 104 Q90 112 106 116 Q124 120 132 134 Q134 146 124 148',
  },
  { d: 'M40 120 Q42 128 56 128 Q64 130 66 138' },
  {
    d: 'M66 138 Q62 146 50 146 Q40 148 42 150 H80 Q74 146 72 140',
    role: 'soft',
  },
  { d: 'M80 150 H124' },
  { d: 'M124 148 Q138 152 146 148', role: 'soft' },
  { d: 'M74 110 Q68 120 72 128 Q66 134 70 140', role: 'accent' },
  { d: 'M68 94 L70 102 M76 94 L76 102', role: 'soft' },
  { d: 'M98 120 Q104 130 100 142', role: 'soft' },
  shadow(84, 154, 54),
]

/**
 * Shaggydog: the black one, crouched low to spring, hackles up, his body
 * hatched because he is black. He leaps out in the crypt in episode 10 and
 * corners Tyrion with the others in Bran IV (chapter 25).
 */
const SHAGGYDOG: Stroke[] = [
  {
    d: 'M20 112 L36 106 Q42 98 48 96 L50 80 L58 92 L64 82 L66 96 Q78 88 96 92 Q118 96 132 108',
  },
  { d: 'M20 112 Q24 120 38 120 Q50 120 54 128' },
  { d: 'M54 128 L40 146 Q38 150 44 150 H58 L66 132 M72 134 L64 150 H76' },
  { d: 'M90 132 Q104 136 116 132' },
  { d: 'M116 128 Q108 140 112 150 H128 Q124 140 132 126 Q136 116 132 108' },
  {
    d: 'M132 106 Q146 100 150 88 Q154 96 146 108 Q140 114 132 116',
    role: 'soft',
  },
  {
    d: 'M74 100 l8 -6 M84 104 l10 -8 M94 108 l12 -9 M104 114 l12 -9 M80 116 l12 -9 M90 122 l14 -10 M100 126 l14 -10 M112 124 l8 -6',
    role: 'ambient',
  },
  {
    d: 'M60 92 Q54 102 58 110 Q52 116 56 124 M70 90 l2 -8 M78 88 l2 -8 M86 89 l1 -8',
    role: 'accent',
  },
  { d: 'M54 86 L56 94 M62 86 L62 94', role: 'soft' },
  shadow(84, 154, 54),
]

/**
 * Ghost: grown, white and silent, standing tall with his head low and his
 * bushy tail carried high, so he reads apart from Jon's sitting pup. He
 * stands over Rast at Jon's word in episode 4 and is named in Jon I
 * (chapter 6). Nothing is hatched: he is white.
 */
const GHOST: Stroke[] = [
  {
    d: 'M22 86 L38 80 Q46 74 52 72 L54 58 L62 68 L68 58 L70 72 Q80 78 94 78 Q114 78 128 74',
  },
  { d: 'M22 86 Q24 94 38 94 Q50 94 56 102' },
  { d: 'M56 102 Q58 108 62 112 M72 114 Q96 110 116 110' },
  { d: 'M62 110 V146 Q62 150 68 150 Q72 150 72 146 V114' },
  { d: 'M76 114 V150', role: 'soft' },
  {
    d: 'M116 104 Q126 116 120 130 V146 Q120 150 126 150 Q130 150 130 146 V126 Q136 110 130 92',
  },
  { d: 'M110 112 Q112 130 108 150', role: 'soft' },
  { d: 'M128 74 Q140 60 136 40 Q146 46 148 60 Q148 76 130 92', role: 'accent' },
  { d: 'M136 48 Q142 58 138 70', role: 'soft' },
  { d: 'M58 66 L60 72 M66 64 L66 72', role: 'soft' },
  { d: 'M60 82 Q56 92 60 100', role: 'soft' },
  shadow(94, 153, 46),
]

/** The Winterfell household's first drawings, keyed by record id (#854). */
export const WINTERFELL_DRAWINGS = {
  'catelyn-stark': LETTER,
  'robb-stark': [...ROBB_SWORD, shadow(80, 156, 40)],
  'sansa-stark': HOOP,
  'bran-stark': BROKEN_TOWER,
  'rickon-stark': [...MANTLE, shadow(80, 158, 46)],
  'benjen-stark': BLACK_CLOAK,
  'grey-wind': GREY_WIND,
  'lady-direwolf': LADY,
  'nymeria': NYMERIA,
  'summer-direwolf': SUMMER,
  'shaggydog': SHAGGYDOG,
  'ghost-direwolf': GHOST,
  'theon-greyjoy': KRAKEN,
  'luwin': MAESTER_CHAIN,
  'rodrik-cassel': PRACTICE_SWORDS,
  'old-nan': KNITTING_BASKET,
  'hodor': STABLE,
  'osha': SPEAR,
  'mordane': NEEDLEWORK,
  'arya-stark': NEEDLE,
  'jory-cassel': [...HELM, shadow(80, 132, 44)],
} satisfies Drawings

/** Their later stages, each with its true pin in each medium. */
export const winterfellRedrawn: Redrawings = {
  'catelyn-stark': [
    // The letter dropped and lying open, its cord undone beside it: she dies
    // at the Red Wedding, in "The Rains of Castamere" (episode 29) and in
    // Catelyn VII of A Storm of Swords (chapter 195). How she dies is not
    // drawn (owner, 2026-11-15).
    {
      episode: 29,
      chapter: 195,
      value: [
        ...LETTER_DROPPED,
        {
          d: 'M40 154 C69 133 74 178 112 163 C143 151 133 124 148 132 C163 144 129 154 123 172',
          role: 'accent',
        },
      ],
    },
    // The same cord taken up as a noose hanging from a branch over the
    // letter: the book alone brings her back as Lady Stoneheart, who hangs
    // her captives, in the epilogue of A Storm of Swords (chapter 225). The
    // show never does, and episode 30 only orders the stage (owner,
    // 2026-11-15).
    {
      episode: 30,
      chapter: 225,
      source: 'chapter',
      value: [
        ...moved(LETTER_DROPPED, 'translate(18 50) scale(0.75)'),
        {
          d: 'M12 18 Q59 26 102 17 L123 7 M116 21 L148 18 M148 26 Q99 25 65 34 Q32 35 12 30',
        },
        { d: 'M24 25 L45 29 M99 24 L111 21', role: 'soft' },
        {
          d: `M72 21 L72 57 M79 21 L79 53 M66 52 H84 M66 58 H84 M69 64 H82 M72 64 C34 106 116 117 79 64`,
          role: 'accent',
        },
      ],
    },
  ],
  'robb-stark': [
    // The crown of bronze and iron spikes set down beside the sword: the
    // book's King in the North wears it, as Catelyn I of A Clash of Kings
    // first describes it (chapter 81). The show's Robb never wears a
    // crown, so the stage is the book's alone and episode 10, the show's
    // proclamation, only orders it (owner, 2026-11-15: a crown is a
    // costume).
    {
      episode: 10,
      chapter: 81,
      source: 'chapter',
      value: [
        ...moved(ROBB_SWORD, 'translate(18 -8)'),
        shadow(96, 156, 40),
        ...moved(NORTHERN_CROWN, 'translate(-8 12)'),
      ],
    },
    // The sword fallen flat across the ground, without the crown: he dies at
    // the Red Wedding, in "The Rains of Castamere" (episode 29) and in
    // Catelyn VII of A Storm of Swords (chapter 195).
    {
      episode: 29,
      chapter: 195,
      value: [
        ...moved(SHEATHED_SWORD, 'translate(2 23) rotate(-78 80 90)'),
        { d: 'M14 158 H146', role: 'ambient', dashed: true },
      ],
    },
  ],
  'bran-stark': [
    // A raven perched on a weirwood branch, its three eyes in the accent:
    // Bran is the Three-Eyed Raven from "Blood of My Blood" (episode 56).
    // In the books he is still the raven's pupil, so the stage is the
    // show's alone and chapter 344 only orders it. The three eyes are the
    // owner's exception to the house style, as the raven is the sigil of
    // his title (2026-11-15).
    {
      episode: 56,
      chapter: 344,
      source: 'episode',
      value: [
        {
          d: 'M50 104 Q52 72 73 55 C77 31 97 17 117 34 L121 43 Q132 43 146 57 L119 55 L113 65 L117 77 L111 74 Q113 103 88 117 L64 119 L24 147 L28 135 L13 139 Z',
        },
        { d: 'M119 43 L115 51 L140 55' },
        { d: 'M44 111 Q53 65 89 62 Q104 83 77 101 L41 121 Z' },
        {
          d: 'M58 93 Q64 74 87 71 M51 107 L79 84 M55 112 L86 90',
          role: 'soft',
        },
        {
          d: 'M80 53 L88 59 M97 63 L104 72 L105 65 M29 130 L42 121',
          role: 'soft',
        },
        {
          d: `${circle(101, 36, 3)} ${circle(94, 47, 3)} ${circle(107, 47, 3)}`,
          role: 'accent',
        },
        { d: 'M84 105 l14 -11 M89 110 l11 -9 M69 59 l7 -5', role: 'ambient' },
        {
          d: 'M72 119 L69 132 L60 137 M69 132 L76 136 M92 114 L95 129 L104 133 M95 129 L89 135',
        },
        {
          d: 'M44 139 Q91 131 115 131 L136 109 L132 126 L150 120 M149 131 Q107 149 31 151 L14 159',
        },
        { d: 'M56 144 L77 141 M108 138 L122 135', role: 'soft' },
      ],
    },
  ],
  'rickon-stark': [
    // The mantle fallen across the ground: he dies at the Battle of the
    // Bastards (episode 59). In the books he lives, so the stage is the
    // show's alone and chapter 344 only orders it. How he dies is not
    // drawn (owner, 2026-11-15).
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(MANTLE, 'translate(0 68) scale(1 0.6) rotate(-80 80 100)'),
        { d: 'M12 160 H148', role: 'ambient', dashed: true },
      ],
    },
  ],
  'benjen-stark': [
    // The empty peg, the cloak gone and only the clasp's chain left hanging:
    // he rides beyond the Wall and does not come back. His horse returns
    // without him in "You Win or You Die" (episode 7); in the book Yoren
    // tells Robb and Bran he is missing, in Bran IV of A Game of Thrones
    // (chapter 25, #1361).
    {
      episode: 7,
      chapter: 25,
      value: [
        ...PEG,
        {
          d: `M74 40 C41 59 50 99 70 108 M86 40 C119 59 110 99 90 108 ${circle(80, 121, 16)} ${circle(80, 121, 8)} M52 63 L63 69 M51 82 L62 80 M108 63 L97 69 M109 82 L98 80`,
          role: 'accent',
        },
        { d: 'M40 156 H120', role: 'ambient', dashed: true },
      ],
    },
    // The black cloak back on the peg, its hem torn, with a chain hanging
    // beside it that ends in a burning ball: he returns as the hooded rider
    // with the flaming flail in "Blood of My Blood" (episode 56). The book's
    // Coldhands is someone else, so the stage is the show's alone and
    // chapter 344 only orders it.
    {
      episode: 56,
      chapter: 344,
      source: 'episode',
      value: [...PEG, ...TORN_CLOAK, ...FLAIL, FLAME, shadow(80, 156, 40)],
    },
    // The same torn cloak on the ground, the chain slack and the fire out:
    // he dies holding off the dead in "Beyond the Wall" (episode 66), the
    // show's alone.
    {
      episode: 66,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          TORN_CLOAK,
          'translate(76 103) rotate(-76) scale(0.84) translate(-66 -95)',
        ),
        {
          d: `M90 160 Q104 166 116 158 Q126 152 136 157 ${circle(142, 157, 6)}`,
        },
        { d: 'M12 162 H148', role: 'ambient', dashed: true },
      ],
    },
  ],
  'grey-wind': [
    // Lying on his side, still, his head low on the ground: he is killed at
    // the Red Wedding, in "The Rains of Castamere" (episode 29); the book
    // first tells it after the wedding, in chapter 54 of A Storm of Swords
    // (chapter 198). How he dies is not drawn (owner, 2026-11-15).
    {
      episode: 29,
      chapter: 198,
      value: [
        {
          d: 'M16 146 L28 142 Q34 138 40 138 L38 126 L46 134 L52 126 L54 138 Q66 130 90 130 Q118 130 132 140 Q138 148 132 152',
        },
        { d: 'M16 146 Q24 154 44 154 Q76 156 104 156 Q122 156 132 152' },
        { d: 'M58 152 L74 160 M66 152 L84 160', role: 'soft' },
        { d: 'M104 154 L122 162 M112 154 L130 162', role: 'soft' },
        { d: 'M132 146 Q146 142 154 150 Q146 156 134 154', role: 'soft' },
        { d: 'M56 134 Q52 142 58 150', role: 'accent' },
        { d: 'M42 128 L44 134 M50 128 L50 134', role: 'soft' },
        { d: 'M86 134 Q92 144 88 154', role: 'soft' },
        { d: 'M10 164 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'summer-direwolf': [
    // Lying on his side in the snow, out of the bed he guarded: he dies
    // holding the cave in "The Door" (episode 55). He lives in the books,
    // so the stage is the show's alone and chapter 344 only orders it.
    {
      episode: 55,
      chapter: 344,
      source: 'episode',
      value: [
        {
          d: 'M144 140 L132 136 Q126 132 120 132 L122 120 L114 128 L108 120 L106 132 Q94 126 72 128 Q46 130 32 140 Q26 148 32 152',
        },
        { d: 'M144 140 Q136 150 116 152 Q86 156 58 156 Q42 156 32 152' },
        { d: 'M100 152 L88 162 M92 152 L78 162', role: 'soft' },
        { d: 'M56 154 L40 162 M48 154 L32 162', role: 'soft' },
        { d: 'M32 146 Q18 140 12 128 Q22 130 30 142', role: 'soft' },
        { d: 'M104 134 Q108 142 102 150', role: 'accent' },
        { d: 'M118 124 L116 130 M110 124 L110 130', role: 'soft' },
        {
          d: 'M126 160 h8 M140 156 h8 M136 166 h8 M150 164 h6 M20 166 h8',
          role: 'ambient',
        },
        { d: 'M14 160 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'shaggydog': [
    // The black wolf lying on his side, his head on the ground, still
    // hatched: his head is brought to Ramsay in "Oathbreaker" (episode 53).
    // He lives in the books, so the stage is the show's alone and chapter
    // 344 only orders it.
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        {
          d: 'M18 144 L30 140 Q36 136 42 136 L42 124 L48 132 L56 124 L56 136 Q70 126 96 128 Q120 130 134 142 Q140 150 132 154',
        },
        { d: 'M18 144 Q26 152 46 152 Q78 156 106 156 Q124 156 132 154' },
        { d: 'M62 152 L76 160 M70 152 L86 160', role: 'soft' },
        { d: 'M108 154 L124 162 M116 154 L132 162', role: 'soft' },
        { d: 'M134 146 Q148 140 152 130 Q154 140 136 152', role: 'soft' },
        {
          d: 'M74 136 l8 -6 M84 140 l10 -8 M96 144 l12 -9 M108 146 l12 -9 M84 150 l12 -9 M98 152 l12 -9',
          role: 'ambient',
        },
        {
          d: 'M58 132 Q54 140 60 148 M66 130 l2 -6 M74 129 l2 -6',
          role: 'accent',
        },
        { d: 'M46 128 L48 134 M54 128 L54 134', role: 'soft' },
        { d: 'M12 164 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'theon-greyjoy': [
    // The kraken on a banner flying over Winterfell's battlements, the arm
    // still in the accent: Theon takes the castle and calls himself its
    // prince in "The Old Gods and the New" (episode 16) and in Bran VI
    // (chapter 120).
    { episode: 16, chapter: 120, value: KRAKEN_BANNER },
    // The kraken back in the sea, the castle lost: his own men hand him to
    // the Boltons in "Valar Morghulis" (episode 20), and the Bastard of
    // Bolton strikes him down in the sack in Theon VI (chapter 140).
    { episode: 20, chapter: 140, value: KRAKEN },
    // The kraken dragged out of the sea and huddled on bare ground, an iron
    // ring round one arm chained to a stake: Ramsay breaks him into Reek,
    // naming him so in "Mhysa" (episode 30) and in Reek I of A Dance with
    // Dragons (chapter 284).
    {
      episode: 30,
      chapter: 284,
      value: [
        ...moved(KRAKEN_BODY, 'translate(24 44) scale(0.72)'),
        { d: ellipse(66, 140, 5, 3) },
        {
          d: `M61 141 Q46 146 34 138 ${circle(30, 136, 4)} M30 132 V108 M26 108 H34`,
        },
        { d: 'M14 152 H146', role: 'ambient', dashed: true },
      ],
    },
    // The kraken back in the sea, as at 20/140: Theon escapes Winterfell and
    // the Boltons with Sansa in "Mother's Mercy" (episode 50), and with Jeyne
    // Poole in Theon I of A Dance with Dragons (chapter 323), so Reek ends
    // as a temporary identity does (#1667, as Arya's Needle comes back).
    { episode: 50, chapter: 323, value: KRAKEN },
    // The same kraken capsized on the waves, its arms thrown loose: he dies
    // defending Bran in "The Long Night" (episode 70). He lives in the books,
    // so the stage is the show's alone and chapter 344 only orders it.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          KRAKEN_BODY,
          'translate(80 102) rotate(-96) scale(0.76) translate(-80 -80)',
        ),
        ...KRAKEN_SEA,
      ],
    },
  ],
  'luwin': [
    // The chain broken open on the table, a few links scattered from it and
    // the accent link lying apart: he dies of his wounds in the godswood, in
    // "Valar Morghulis" (episode 20) and in Bran VII of A Clash of Kings
    // (chapter 143).
    {
      episode: 20,
      chapter: 143,
      value: [
        CHAIN_NEAR_LINKS,
        {
          d: `${ellipse(40, 106, 4, 3)} ${ellipse(52, 101, 5, 3)} ${ellipse(126, 110, 4, 3)}`,
          role: 'soft',
        },
        { d: `${ellipse(98, 152, 4, 3)} ${ellipse(132, 150, 4, 3)}` },
        { d: ellipse(116, 154, 6, 4), role: 'accent' },
        { d: 'M60 135 l3 -2 M92 137 l3 -2 M122 124 l3 -2', role: 'ambient' },
        { d: 'M24 160 H136', role: 'ambient', dashed: true },
        shadow(80, 162, 54),
      ],
    },
  ],
  'rodrik-cassel': [
    // The bare post, the two practice swords fallen at its foot and one
    // snapped in two: Theon has him beheaded in "The Old Gods and the New"
    // (episode 16), and the book's Ramsay kills him outside Winterfell, told
    // in Theon VI of A Clash of Kings (chapter 140). How he dies is not
    // drawn (owner, 2026-11-15).
    {
      episode: 16,
      chapter: 140,
      value: [
        ...YARD_POST,
        { d: 'M18 146 L70 138 L71 144 L19 152 Z' },
        { d: 'M64 139 l1 6 M58 140 l1 6', role: 'soft' },
        { d: 'M70 138 L82 136 L83 142 L71 144', role: 'accent' },
        { d: 'M98 150 L132 140 L134 146 L100 156 Z' },
        { d: 'M120 132 L142 124 L144 130 L122 138' },
        { d: 'M14 158 H146', role: 'ambient', dashed: true },
      ],
    },
  ],
  'hodor': [
    // The bucket knocked over on its side by the stall, the straw spilled:
    // he dies holding the door in "The Door" (episode 55). He lives in the
    // books, so the stage is the show's alone and chapter 344 only orders
    // it. The door is not drawn (owner, 2026-11-15).
    {
      episode: 55,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(BUCKET, 'translate(62 111) rotate(-82) translate(-56 -112)'),
        ...HAYFORK,
        {
          d: 'M8 152 L27 125 M11 133 L25 140 M23 158 L37 146 M16 115 L29 120',
          role: 'ambient',
        },
        shadow(64, 156, 44),
      ],
    },
  ],
  'osha': [
    // The spear fallen flat on the ground: she is killed at Winterfell in
    // "Book of the Stranger" (episode 54). She lives in the books, so the
    // stage is the show's alone and chapter 344 only orders it.
    {
      episode: 54,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(SPEAR_SHAFT, 'translate(0 56) rotate(-88 84 92)'),
        { d: 'M12 156 H148', role: 'ambient', dashed: true },
      ],
    },
  ],
  'lady-direwolf': [
    // Lying on her side, still, her head flat on the ground: Eddard Stark
    // kills her himself, at the Inn at the Crossroads in "The Kingsroad"
    // (episode 2) and at Castle Darry in Eddard III (chapter 17). The
    // weapon differs between the two, so none is drawn.
    {
      episode: 2,
      chapter: 17,
      value: [
        {
          d: 'M22 140 L34 134 Q40 130 46 130 L44 118 L52 126 L58 118 L60 130 Q70 122 92 120 Q116 118 128 128 Q136 136 132 146',
        },
        { d: 'M22 140 Q30 148 50 148 Q70 150 96 150 Q116 150 132 146' },
        { d: 'M60 146 L74 152 M68 146 L84 152', role: 'soft' },
        { d: 'M108 146 L124 154 M116 144 L132 152', role: 'soft' },
        { d: 'M132 140 Q146 146 150 154 Q140 156 132 150', role: 'soft' },
        { d: 'M62 128 Q58 136 64 142', role: 'accent' },
        { d: 'M48 122 L50 128 M56 122 L56 128', role: 'soft' },
        { d: 'M16 156 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'jory-cassel': [
    // The same helm rolled onto its side on the cobbles: the Lannister men
    // kill him in the street in "The Wolf and the Lion" (episode 5) and in
    // Eddard IX (chapter 36).
    {
      episode: 5,
      chapter: 36,
      value: [
        ...moved(HELM, 'rotate(-80 80 100) translate(-14 -10)'),
        { d: 'M24 150 H136', role: 'ambient', dashed: true },
        {
          d: 'M30 156 h12 M54 158 h14 M84 156 h12 M110 158 h14',
          role: 'ambient',
        },
      ],
    },
  ],
  'mordane': [
    // The same pincushion, the needle fallen flat, the spool on its side
    // and the thread loose: the episode and the chapter that show her
    // dead, "Fire and Blood" (episode 10) and Sansa VI (chapter 68).
    {
      episode: 10,
      chapter: 68,
      value: [
        ...PINCUSHION,
        ...moved(SPOOL, 'rotate(40 118 146) translate(8 -2)'),
        { d: 'M40 150 L104 144 M100 144 l6 -1' },
        { d: 'M106 143 Q124 150 132 140 Q140 128 124 130', role: 'accent' },
        { d: 'M28 152 H136', role: 'ambient', dashed: true },
      ],
    },
  ],
  'arya-stark': [
    // Needle thrust through a man-at-arms' belt, no longer hers: Polliver
    // takes it from her when the Lannister men capture her, in "What Is
    // Dead May Never Die" (episode 13) and in Arya V of A Clash of Kings
    // (chapter 93).
    { episode: 13, chapter: 93, value: NEEDLE_IN_BELT },
    // The flagon and the cup, a temporary costume: she serves at Harrenhal
    // under a name not her own, as Tywin's cupbearer from "Garden of Bones"
    // (episode 14) and, as Weasel, running errands and filling the wine
    // cups in the Barracks Hall for Weese in Arya VII of A Clash of Kings
    // (chapter 104).
    { episode: 14, chapter: 104, value: FLAGON_CUP },
    // Needle in the belt again, the costume gone: she walks out of
    // Harrenhal with Gendry and Hot Pie in "The Prince of Winterfell"
    // (episode 18) and in Arya X of A Clash of Kings (chapter 138).
    { episode: 18, chapter: 138, value: NEEDLE_IN_BELT },
    // Needle back in hand as in her first drawing: she kills Polliver
    // and takes it back at the inn at the crossroads, in "Two Swords"
    // (episode 31) and in Arya XIII of A Storm of Swords (chapter 218).
    { episode: 31, chapter: 218, value: NEEDLE },
    // The hilt standing out of a pile of stones, the blade hidden under
    // them: she cannot throw it away and hides it before she serves the
    // House of Black and White, in "High Sparrow" (episode 43) and in Arya II
    // of A Feast for Crows (chapter 248).
    { episode: 43, chapter: 248, value: NEEDLE_UNDER_STONES },
    // The shellfish cart, a temporary costume: as Lanna she sells oysters,
    // clams and cockles on the canals in "Hardhome" (episode 48), and is
    // "once again pushing her cart" in "The Dance of Dragons" (49), Game of
    // Thrones Wiki, the episodes. The show's alone in the
    // engine: the books' Arya, sent out as Cat in Arya II (248), is first
    // shown selling from her cart in Cat of the Canals (chapter 260), the
    // same chapter that ends with her back in the temple, so no bookmark
    // of the books ever sees the cart; chapter 260 orders it (#1852).
    { episode: 48, chapter: 260, source: 'episode', value: SHELLFISH_CART },
    // Needle under the stones again, the costume gone: she is back in the
    // temple, struck blind, in "Mother's Mercy" (episode 50) and at the end
    // of Cat of the Canals (chapter 260). The blindness is a state of the
    // body and is not drawn.
    { episode: 50, chapter: 260, value: NEEDLE_UNDER_STONES },
    // The acolyte's robe, a costume: after she kills the insurance man the
    // kindly man raises her to acolyte and gives her a black and white robe
    // to wear in the temple, in The Ugly Little Girl of A Dance with Dragons
    // (chapter 336; A Wiki of Ice and Fire, the chapter's cached synopsis).
    // The books' alone (#1981, owner decision Q10): the show gives her no
    // acolyte's robe. Episode 49, the pair of her acolyte role step, only
    // orders it.
    { episode: 49, chapter: 336, source: 'chapter', value: ACOLYTE_ROBE },
    // Needle in hand again: she takes it back from the stones in
    // "Blood of My Blood" (episode 56). In the books it is still hidden, so
    // the stage is the show's alone and chapter 344 only orders it. #1987:
    // neither Dance chapter of hers, The Blind Girl (317) or The Ugly
    // Little Girl (336), has her take it back (A Wiki of Ice and Fire,
    // Chapters 45 and 64).
    { episode: 56, chapter: 344, source: 'episode', value: NEEDLE },
    // The pie and a knife, a costume: as a serving girl at the Twins she
    // brings Walder Frey a pie in "The Winds of Winter" (episode 60; Game of
    // Thrones Wiki, the episode), then shows who she is and kills him. The
    // show's alone (#1981, owner decision Q10: drawn with no face), so
    // chapter 344 only orders it. The disguise is a borrowed face, and no
    // face is drawn.
    { episode: 60, chapter: 344, source: 'episode', value: PIE_AND_KNIFE },
  ],
}
