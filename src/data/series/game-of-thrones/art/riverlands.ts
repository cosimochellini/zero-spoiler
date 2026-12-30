import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

import { HANGING_BANNER } from './court'
import { NEEDLE_SWORD } from './winterfell'

/** One eagle's wing, the crest of the Mallister helm; the helm wears two. */
const EAGLE_WING: Stroke[] = [
  {
    d: 'M58 82 Q40 62 26 38 Q40 44 46 54 Q42 48 40 42 Q50 52 54 60 Q52 54 52 48 Q58 60 60 72',
    role: 'accent',
  },
]
/**
 * Jason Mallister: a helm crested with an eagle's wings, for the lord of
 * Seagard who rides past the inn at the crossroads in Catelyn V (chapter
 * 29). The book's alone. The far side is hatched; the accent is the wings.
 */
const EAGLE_HELM: Stroke[] = [
  { d: 'M56 122 V86 Q56 62 80 60 Q104 62 104 86 V122 Q80 130 56 122 Z' },
  ...EAGLE_WING,
  ...moved(EAGLE_WING, 'translate(160 0) scale(-1 1)'),
  { d: 'M60 94 Q80 90 100 94', role: 'soft' },
  { d: 'M56 122 L50 134 Q80 144 110 134 L104 122' },
  { d: 'M98 100 l5 -3 M98 112 l5 -3', role: 'ambient' },
  shadow(80, 150, 36),
]

/**
 * A stoneware ale jug, its far side hatched. Masha Heddle's first drawing
 * and her death share it.
 */
const ALE_JUG: Stroke[] = [
  {
    d: 'M54 138 Q44 118 50 100 Q54 90 52 80 H74 Q72 90 76 100 Q82 118 72 138 Z',
  },
  { d: 'M74 92 Q90 96 86 116 Q84 124 76 126', role: 'soft' },
  { d: 'M66 100 l4 -3 M68 112 l4 -3 M66 124 l4 -3', role: 'ambient' },
]
/** An ale mug drawn from its base, placed by its transform. */
const MUG: Stroke[] = [
  { d: 'M0 0 V-22 H16 V0 Z M16 -16 Q24 -14 22 -6 Q20 -2 16 -4' },
]
/**
 * Masha Heddle: the ale jug and two mugs on a plank, for the innkeeper at
 * the crossroads in episode 4 and in Catelyn V (chapter 29). The accent is
 * the ale's head.
 */
const MASHA: Stroke[] = [
  ...ALE_JUG,
  ...moved(MUG, 'translate(92 138)'),
  ...moved(MUG, 'translate(114 138)'),
  { d: 'M92 116 q4 -5 8 0 t8 0 M114 116 q4 -5 8 0 t8 0', role: 'accent' },
  { d: 'M16 138 H144 M16 146 H144 M16 138 V146 M144 138 V146' },
  shadow(80, 154, 62),
]

/**
 * Kevan Lannister: the lion of his house walking side on, a mane and no
 * muzzle, for Tywin's brother at his side in episode 8 and in Tyrion VII
 * (chapter 57). The accent is the mane. Retinted from `wine`: nothing on
 * it is red.
 */
const LION: Stroke[] = [
  {
    d: 'M50 84 Q44 74 50 64 Q60 54 70 62 Q76 72 76 80 Q96 74 116 80 Q128 86 128 104 L130 150 H118 L116 122 Q96 128 80 124 L78 150 H66 L64 118 Q56 110 52 100',
  },
  { d: 'M52 100 Q40 96 36 90 Q36 82 44 82 L50 84', role: 'soft' },
  {
    d: 'M46 66 q-6 4 -4 10 M50 60 q-4 -6 2 -10 M60 56 q2 -8 8 -6 M70 60 q8 -4 10 2 M76 70 q8 0 6 8 M48 96 q-6 4 -2 10 M58 104 q-2 8 4 10',
    role: 'accent',
  },
  { d: 'M128 98 Q142 96 144 82 Q148 76 144 72', role: 'soft' },
  { d: 'M118 122 L110 150 H100', role: 'soft' },
  { d: 'M96 86 l6 -3 M108 90 l6 -3 M116 100 l6 -3', role: 'ambient' },
  shadow(88, 156, 48),
]

/**
 * Addam Marbrand: the burning tree of his house, a bare tree with flames in
 * its crown, for the knight at Tywin's council in episode 10 and in Tyrion
 * VIII (chapter 63). The trunk's far side is hatched; the accent is the
 * flames.
 */
const BURNING_TREE: Stroke[] = [
  { d: 'M74 150 Q76 120 72 96 M86 150 Q84 120 88 96' },
  {
    d: 'M72 96 Q60 84 46 82 M76 92 Q72 76 64 62 M84 92 Q90 74 98 62 M88 96 Q102 86 116 84',
  },
  {
    d: 'M46 82 Q38 74 44 64 M64 62 Q60 52 66 46 M98 62 Q102 52 96 46 M116 84 Q124 76 118 66',
    role: 'soft',
  },
  {
    d: 'M40 70 q-6 -10 2 -20 q2 8 6 4 q4 10 -2 18 M60 50 q-6 -12 4 -24 q2 10 6 6 q4 12 -4 20 M94 50 q-4 -12 6 -24 q2 10 6 6 q2 12 -6 20 M114 72 q-4 -10 4 -20 q2 8 6 4 q2 10 -4 16',
    role: 'accent',
  },
  { d: 'M82 112 l4 -3 M82 126 l4 -3 M82 140 l4 -3', role: 'ambient' },
  shadow(80, 154, 26),
]

/**
 * Podrick Payne: the spear he drives through Ser Mandon Moore's head to save
 * Tyrion on the Blackwater (episode 19), his show gate, with the wine jug he
 * pours for Tyrion and Janos Slynt in episode 12, before the show names him;
 * the book has him from Tyrion VIII (chapter 63) and gives him no spear. The
 * show is the reference. The jug's far side is hatched; the accent is the
 * spear's point.
 */
const SPEAR_JUG: Stroke[] = [
  { d: 'M12 148 L75 55 L84 61 L21 155 Z' },
  { d: 'M71 51 L89 64 L95 54 L77 42 Z' },
  { d: 'M80 44 Q91 19 122 8 Q113 41 91 52 Z', role: 'accent' },
  { d: 'M86 48 L115 17 M23 132 L31 138 M29 123 L37 129', role: 'soft' },
  {
    d: 'M87 89 L81 78 Q86 70 121 77 L116 94 C122 110 150 122 123 149 Q96 158 79 146 Q57 127 84 105 Z',
  },
  { d: 'M119 88 C152 76 159 122 134 126 M122 96 C144 90 146 113 132 118' },
  {
    d: 'M80 80 L115 83 M86 92 Q99 98 116 92 M78 111 Q102 122 125 108 M72 128 Q98 142 135 126',
    role: 'soft',
  },
  { d: 'M114 146 l10 -7 M117 129 l9 -5 M113 122 l7 -5', role: 'ambient' },
  shadow(79, 162, 59),
]

/**
 * Tyrion's battle-axe on its haft, aslant, the blade's far face hatched.
 * The accent is the blade.
 */
const TYRION_AXE: Stroke[] = [
  { d: 'M27 145 L109 22 L119 30 L38 153 Z' },
  { d: 'M102 32 L119 41 L130 29 L120 19 L114 26' },
  { d: 'M98 39 Q66 47 39 21 Q20 49 23 87 Q59 65 78 71 Z', role: 'accent' },
  { d: 'M46 27 Q34 43 33 80' },
  {
    d: 'M46 135 L36 128 M51 126 L41 120 M57 117 L47 111 M64 107 L54 102 M69 98 L59 93',
    role: 'soft',
  },
  { d: 'M57 59 l19 -11 M62 65 l22 -13 M45 56 l13 -8', role: 'ambient' },
  { d: circle(92, 45, 3) },
]

/**
 * Stevron Frey: a shield with the twin towers and the bridge of House Frey,
 * for Walder's heir at the Twins in episode 9 and in Catelyn IX (chapter
 * 60). The far edge is hatched; the accent is the towers.
 */
const TOWERS_SHIELD: Stroke[] = [
  { d: 'M44 40 H116 V80 Q116 124 80 148 Q44 124 44 80 Z' },
  { d: 'M116 40 L122 44 V82 Q120 126 84 152', role: 'soft' },
  {
    d: 'M56 112 V60 H70 V112 M90 112 V60 H104 V112 M56 60 V54 H60 V60 M66 60 V54 H70 V60 M90 60 V54 H94 V60 M100 60 V54 H104 V60',
    role: 'accent',
  },
  { d: 'M70 86 H90 M70 92 H90 M74 92 V112 Q80 104 86 112 V92', role: 'soft' },
  { d: 'M118 56 l5 -3 M118 72 l5 -3 M116 90 l5 -3', role: 'ambient' },
  shadow(82, 156, 30),
]

/**
 * Edmure Tully: a longbow with a burning arrow nocked, the arrow he looses
 * at his father's funeral in episode 23; the book has him at Riverrun's
 * council in Catelyn XI (chapter 72). The show is the reference. The
 * accent is the flame.
 */
const BOW_ARROW: Stroke[] = [
  { d: 'M52 24 Q90 88 52 152' },
  { d: 'M52 24 L50 30 M52 152 L50 146', role: 'soft' },
  { d: 'M52 24 L62 88 L52 152', role: 'soft' },
  { d: 'M62 88 L122 52 M62 88 l-6 -2 l2 -5 M62 88 l-2 6 l5 2' },
  { d: 'M118 54 L124 46 L126 54', role: 'soft' },
  {
    d: 'M124 50 q-2 -10 6 -16 q0 6 4 4 q4 8 -4 14 Q126 54 124 50',
    role: 'accent',
  },
  { d: 'M66 64 l5 -3 M70 104 l5 -3', role: 'ambient' },
  shadow(70, 158, 30),
]

/**
 * Hoster Tully: the leaping trout of his house over the water, with no eye.
 * His record opens alive in the book and dead on screen at one pin (episode
 * 23, chapter 72), so the drawing says nothing of either (owner). The
 * accent is the tail.
 */
const TROUT: Stroke[] = [
  {
    d: 'M30 112 Q44 72 84 66 Q118 64 132 86 Q118 96 98 104 Q70 118 44 120 Q34 120 30 112 Z',
  },
  { d: 'M132 86 L148 72 L144 92 L150 108 L132 96', role: 'accent' },
  {
    d: 'M70 70 L78 54 L92 66 M74 116 L80 128 L90 112 M44 120 L38 132 L54 118',
    role: 'soft',
  },
  {
    d: 'M52 92 Q60 84 70 88 M62 102 q4 -3 8 0 t8 0 t8 0 M76 90 q4 -3 8 0 t8 0 t8 0',
    role: 'soft',
  },
  { d: 'M90 100 l5 -3 M102 96 l5 -3 M112 92 l5 -3', role: 'ambient' },
  {
    d: 'M20 150 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0',
    role: 'ambient',
  },
]

/** The black fish of the clasp, hatched because it is black. */
const BLACK_FISH: Stroke[] = [
  { d: 'M52 76 Q68 58 94 64 Q104 68 106 76 Q98 84 90 86 Q68 92 52 76 Z' },
  { d: 'M106 76 L116 68 L114 78 L118 86 L106 80' },
  {
    d: 'M60 76 l5 -4 M68 78 l6 -5 M76 80 l6 -6 M84 80 l6 -6 M92 78 l5 -5',
    role: 'ambient',
  },
]
/** The clasp's ring and pin, under the fish. */
const CLASP_PIN: Stroke[] = [
  { d: `${circle(80, 98, 5)} M80 86 V93`, role: 'accent' },
]
/**
 * Brynden Tully: the black fish clasp at the throat of his cloak, for the
 * Blackfish who meets Catelyn at the Bloody Gate in Catelyn VI (chapter
 * 35) and takes the bow at the funeral in episode 23. The accent is the
 * pin. His first drawing and his death share the fish and the pin.
 */
const FISH_CLASP: Stroke[] = [
  {
    d: 'M30 56 Q60 62 70 84 Q66 118 60 152 M130 56 Q100 62 90 84 Q94 118 100 152',
  },
  { d: 'M30 56 Q24 104 26 150 M130 56 Q136 104 134 150', role: 'soft' },
  ...BLACK_FISH,
  ...CLASP_PIN,
  { d: 'M44 80 Q40 116 42 148 M116 80 Q120 116 118 148', role: 'soft' },
  shadow(80, 158, 54),
]

/**
 * Hot Pie: a meat pie on a board, its crust crimped and steam rising, for
 * the baker's boy among Yoren's recruits in episode 10 and in A Clash of
 * Kings (chapter 75). The accent is the steam.
 */
const PIE: Stroke[] = [
  { d: ellipse(80, 106, 46, 14) },
  { d: 'M34 106 V118 Q34 132 80 132 Q126 132 126 118 V106' },
  {
    d: 'M36 104 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0',
    role: 'soft',
  },
  { d: 'M70 100 l8 -4 M84 104 l8 -4 M62 108 l8 -4', role: 'soft' },
  {
    d: 'M74 90 q-4 -8 0 -16 t0 -14 M88 92 q-4 -8 0 -16 t0 -12',
    role: 'accent',
  },
  {
    d: 'M14 140 L30 128 H146 L130 140 Z M14 140 V146 H130 V140 M130 146 L146 134 V128',
    role: 'soft',
  },
  { d: 'M112 118 l6 -3 M104 124 l6 -3', role: 'ambient' },
  shadow(80, 154, 64),
]

/**
 * Lommy: a dye vat with a stirring stick and a cloth over its rim, for the
 * dyer's apprentice with green hands among Yoren's recruits, on screen from
 * episode 10 and named only in episode 31, his show gate, and in A Clash of
 * Kings (chapter 75). The accent is the dye.
 */
const DYE_VAT: Stroke[] = [
  { d: ellipse(80, 82, 44, 12) },
  { d: 'M36 82 L42 140 Q80 150 118 140 L124 82' },
  { d: ellipse(80, 84, 38, 9), role: 'accent' },
  { d: 'M40 100 Q80 110 120 100 M42 124 Q80 134 118 124', role: 'soft' },
  { d: 'M96 84 L124 30 M100 86 L128 32' },
  { d: 'M36 82 Q26 100 32 118 Q38 112 42 116', role: 'soft' },
  { d: 'M112 98 l6 -3 M112 112 l6 -3 M110 126 l6 -3', role: 'ambient' },
  shadow(80, 154, 46),
]

/**
 * The vat on its side and the dye run out across the ground (the accent),
 * with nothing of how: Lommy's death, in both media.
 */
const SPILLED_VAT: Stroke[] = [
  ...moved(DYE_VAT.slice(0, 2), 'rotate(-90 80 110)'),
  ...moved(DYE_VAT.slice(3, 4), 'rotate(-90 80 110)'),
  {
    d: 'M48 120 Q36 134 40 146 Q26 150 14 152 Q10 158 30 158 Q56 158 52 148 Q50 136 54 126',
    role: 'accent',
  },
  { d: 'M10 158 H150', role: 'ambient', dashed: true },
]

/** The box of the cage on Yoren's wagon, seen from the front. */
const CAGE_BOX: Stroke = {
  d: 'M30 40 H130 V150 H30 Z M30 40 L40 30 H140 L130 40 M130 150 L140 140 V30',
}
/** The cage's crossbar. */
const CAGE_RAIL: Stroke = { d: 'M30 96 H130', role: 'soft' }
/**
 * Jaqen H'ghar: the tankard of water he asks Arya to fill for him, in
 * front of the cage on Yoren's wagon, in episode 12 and in A Clash of
 * Kings (chapter 79). The tankard's far side is hatched; the accent is
 * the water.
 */
const TANKARD_CAGE: Stroke[] = [
  ...moved(
    [
      CAGE_BOX,
      { d: 'M50 40 V150 M70 40 V150 M90 40 V150 M110 40 V150', role: 'soft' },
      CAGE_RAIL,
    ],
    'translate(59 1) scale(0.65)',
  ),
  { d: ellipse(45, 88, 26, 10) },
  { d: 'M22 92 Q45 77 68 92 Q45 104 22 92 Z', role: 'accent' },
  { d: 'M19 88 L14 143 Q44 160 76 143 L71 88' },
  { d: 'M73 108 C116 93 118 141 76 140 M74 116 C103 105 103 134 75 132' },
  {
    d: 'M18 105 Q46 119 72 105 M15 133 Q47 148 75 133 M31 111 L29 137 M55 112 L57 137',
    role: 'soft',
  },
  { d: 'M62 122 l7 -4 M62 131 l8 -4', role: 'ambient' },
  shadow(57, 161, 49),
]
/**
 * Rorge: the cage on its wagon side on, wheels and shaft, for the noseless
 * prisoner Jaqen introduces in A Clash of Kings (chapter 79), the record the
 * books' alone. The accent is the shaft.
 */
const CAGE_WAGON: Stroke[] = [
  { d: 'M24 112 H136 V120 H24 Z' },
  {
    d: 'M30 112 V54 H130 V112 M30 54 L40 46 H140 L130 54 M130 112 L140 104 V46',
  },
  {
    d: 'M46 54 V112 M62 54 V112 M78 54 V112 M94 54 V112 M110 54 V112',
    role: 'soft',
  },
  { d: `${circle(48, 132, 14)} ${circle(112, 132, 14)}` },
  {
    d: `${circle(48, 132, 3)} ${circle(112, 132, 3)} M48 118 V146 M34 132 H62 M112 118 V146 M98 132 H126`,
    role: 'soft',
  },
  { d: 'M136 116 L152 124', role: 'accent' },
  { d: 'M132 70 l6 -4 M132 90 l6 -4', role: 'ambient' },
  shadow(80, 152, 60),
]
/**
 * Biter: a corner of the cage seen from below, chains hanging inside it,
 * for the mute prisoner chained there in A Clash of Kings (chapter 79), the
 * record the books' alone. The accent is the chains.
 */
const CAGE_CORNER: Stroke[] = [
  {
    d: 'M60 30 L120 46 V150 M60 30 L24 50 V146 M120 46 L84 66 V156 M24 50 L84 66',
  },
  {
    d: 'M36 54 V148 M48 57 V151 M60 61 V153 M72 63 V155 M96 60 V153 M108 53 V151',
    role: 'soft',
  },
  {
    d: `M90 70 v10 M90 84 V100 ${ellipse(90, 104, 3, 4.5)} ${ellipse(90, 114, 4.5, 3)} ${ellipse(90, 124, 3, 4.5)}`,
    role: 'accent',
  },
  {
    d: `${ellipse(70, 92, 3, 4.5)} ${ellipse(70, 102, 4.5, 3)}`,
    role: 'accent',
  },
  { d: 'M112 70 l5 -3 M112 90 l5 -3 M112 110 l5 -3', role: 'ambient' },
  shadow(72, 158, 54),
]

/** One fallen leaf, drawn from its stem. */
const LEAVES = 'q4 -6 10 -4 q-2 6 -10 4 z'
/**
 * Stiv: a dagger left standing in the leaves of the wolfswood, for the
 * deserter who holds a knife to Bran in the ambush, in episode 6 and in
 * Bran V (chapter 38). He dies in the scene his record opens in: a change
 * in the episode the record opens in belongs in the first drawing, so it is
 * drawn here, with no stage. The accent is the grip.
 */
const DAGGER_LEAVES: Stroke[] = [
  { d: 'M76 150 L88 74 L94 76 L82 150 Z' },
  { d: 'M78 74 L104 80' },
  { d: 'M92 77 L98 52 M96 78 L102 53 M99 52 l3 -4 l2 5', role: 'accent' },
  { d: 'M84 120 L88 96', role: 'soft' },
  {
    d: `M30 146 ${LEAVES} M50 152 ${LEAVES} M110 148 ${LEAVES} M124 154 ${LEAVES} M60 140 ${LEAVES}`,
    role: 'soft',
  },
  { d: 'M10 156 H150', role: 'ambient', dashed: true },
]

/**
 * Wallen: a deserter's black cloak laid on the path, its hem torn, hatched
 * because it is black, for the gaunt man of the same ambush in episode 6
 * and in Bran V (chapter 38). He too dies in the scene his record opens
 * in, so his death is the first drawing, with no stage. The accent is the
 * torn hem.
 */
const TORN_CLOAK: Stroke[] = [
  { d: 'M68 52 L72 38 Q80 30 88 38 L92 52 Z' },
  {
    d: 'M68 52 Q44 60 32 144 L44 138 L50 148 L62 140 L72 150 L84 140 L96 150 L108 140 L118 148 L128 144 Q116 60 92 52',
  },
  { d: 'M128 144 L118 148 L108 140 L96 150', role: 'accent' },
  {
    d: 'M70 60 Q62 100 58 140 M80 56 V146 M90 60 Q98 100 102 142',
    role: 'soft',
  },
  {
    d: 'M44 110 l6 -4 M42 124 l6 -4 M62 96 l6 -4 M62 116 l6 -4 M92 96 l6 -4 M94 116 l6 -4 M110 108 l6 -4 M112 124 l6 -4',
    role: 'ambient',
  },
  { d: 'M10 158 H150', role: 'ambient', dashed: true },
]

/**
 * Robb's terms, rolled and tied with a cord, lying on the ground: the near
 * end shows the roll, the underside is hatched, and the accent is the seal
 * hanging from the cord.
 */
const TERMS: Stroke[] = [
  { d: `${ellipse(36, 130, 5, 13)} M36 117 H122 M36 143 H122` },
  { d: 'M122 117 A5 13 0 0 1 122 143' },
  { d: 'M36 125 Q33 130 36 135 Q38 130 36 127', role: 'soft' },
  { d: 'M76 117 Q73 130 76 143 M83 117 Q80 130 83 143', role: 'soft' },
  { d: 'M77 143 L70 154 M82 143 L90 153', role: 'soft' },
  { d: circle(79.5, 148, 5.5), role: 'accent' },
  {
    d: 'M50 137 l4 4 M62 137 l4 4 M98 137 l4 4 M110 137 l4 4',
    role: 'ambient',
  },
]
/** A pair of iron cuffs standing on their rims, the chain between them. */
const MANACLES: Stroke[] = [
  { d: `${ellipse(38, 96, 11, 14)} ${ellipse(122, 92, 11, 14)}` },
  { d: `${ellipse(38, 96, 6, 9)} ${ellipse(122, 92, 6, 9)}`, role: 'soft' },
  {
    d: `${ellipse(55, 98, 5, 2.5)} ${ellipse(64, 99, 2.5, 4.5)} ${ellipse(73, 100, 5, 2.5)} ${ellipse(82, 100, 2.5, 4.5)} ${ellipse(91, 99, 5, 2.5)} ${ellipse(100, 97, 2.5, 4.5)} ${ellipse(108, 95, 5, 2.5)}`,
    role: 'soft',
  },
  {
    d: 'M45 86 l4 -3 M47 96 l4 -3 M129 82 l4 -3 M131 92 l4 -3',
    role: 'ambient',
  },
]
/**
 * Alton Lannister: Robb's peace terms, which Robb sends him to King's
 * Landing with in "The North Remembers" (episode 11), lying before the
 * manacles of Robb's prisoner. The show's alone; its Robb has no crown, so
 * the seal is drawn plain.
 */
const TERMS_MANACLES: Stroke[] = [...MANACLES, ...TERMS, shadow(80, 160, 56)]

/**
 * Cleos Frey: the peace banner on its staff, which Robb's envoy rides under
 * to King's Landing and back, told in Tyrion V of A Clash of Kings
 * (chapter 94). The book's alone. The banner is the accent; its far folds
 * are hatched.
 */
const PEACE_BANNER: Stroke[] = [
  { d: 'M54 34 L57 20 L60 34 Z' },
  { d: 'M54 34 V150 M60 34 V150' },
  {
    d: 'M60 40 Q90 32 124 42 Q118 58 126 72 Q120 86 128 100 Q94 90 60 100',
    role: 'accent',
  },
  { d: 'M84 38 Q80 66 86 94 M104 38 Q98 64 106 96', role: 'soft' },
  {
    d: 'M110 48 l5 -3 M110 62 l5 -3 M112 76 l5 -3 M112 90 l5 -3',
    role: 'ambient',
  },
  { d: 'M60 44 l4 -3 M60 58 l4 -3', role: 'ambient' },
  shadow(58, 154, 22),
]

/**
 * A surgeon's saw, the blade narrowing from the grip to the tip, its teeth
 * in the accent, and the grip with its hand hole and two rivets, the grip's
 * far side hatched.
 */
const BONE_SAW: Stroke[] = [
  { d: 'M54 66 L136 82 V96 L54 104' },
  {
    d: 'M54 104 L56.9 107.7 L59.9 103.4 L62.8 107.1 L65.7 102.9 L68.6 106.6 L71.6 102.3 L74.5 106 L77.4 101.7 L80.4 105.4 L83.3 101.1 L86.2 104.9 L89.1 100.6 L92.1 104.3 L95 100 L97.9 103.7 L100.9 99.4 L103.8 103.1 L106.7 98.9 L109.6 102.6 L112.6 98.3 L115.5 102 L118.4 97.7 L121.4 101.4 L124.3 97.1 L127.2 100.9 L130.1 96.6 L133.1 100.3 L136 96',
    role: 'accent',
  },
  { d: 'M54 62 Q34 58 28 76 Q22 98 36 108 L54 108 Z' },
  { d: 'M38 74 Q34 88 42 96 Q48 86 46 76 Z', role: 'soft' },
  {
    d: `M58 70 V100 ${dots([
      [50, 72],
      [50, 98],
    ])}`,
    role: 'soft',
  },
  { d: 'M32 96 l4 -3 M30 86 l4 -3', role: 'ambient' },
]
/** A roll of linen bandage on its side, a loose end run out. */
const BANDAGE: Stroke[] = [
  {
    d: `${ellipse(98, 138, 7, 12)} M98 126 H122 M98 150 H122 A7 12 0 0 0 122 126`,
  },
  { d: ellipse(98, 138, 2.5, 4.5), role: 'soft' },
  { d: 'M112 144 l4 4 M117 140 l4 4', role: 'ambient' },
]
/**
 * Talisa Maegyr: the saw she takes a wounded Lannister soldier's leg off
 * with after Oxcross, in "Garden of Bones" (episode 14), lying with a roll
 * of bandage. The show's alone.
 */
const SAW_BANDAGE: Stroke[] = [
  ...moved(BONE_SAW, 'translate(0 22)'),
  ...BANDAGE,
  { d: 'M122 150 Q134 153 144 148', role: 'soft' },
  shadow(82, 156, 58),
]

/** A heater shield in 3/4, its edge seen on the right and hatched. */
const HEATER_SHIELD: Stroke[] = [
  { d: 'M42 42 H110 V86 Q110 126 76 146 Q42 126 42 86 Z' },
  { d: 'M110 42 L118 46 V88 Q118 130 82 150 L76 146' },
  {
    d: 'M113 56 l3 -2 M113 72 l3 -2 M113 88 l3 -2 M111 104 l3 -2 M106 120 l3 -2',
    role: 'ambient',
  },
]
/** The heater shield's face laid flat on its back on the ground. */
const HEATER_FLAT = 'translate(0 150) scale(1 0.4) translate(0 -140)'
/** The rim of a heater shield laid flat, its edge hatched, and the ground. */
const HEATER_FLAT_RIM: Stroke[] = [
  { d: 'M42 128 V132 Q50 146 76 156 Q102 146 110 132 V128' },
  { d: 'M100 146 l5 -3 M90 152 l5 -3', role: 'ambient' },
  { d: 'M8 160 H152', role: 'ambient', dashed: true },
]
/**
 * The manticore of House Lorch walking on a shield, no face: a lion's body
 * and mane, a bat's wing folded on its back and the scorpion's tail curled
 * over it, which is the accent.
 */
const MANTICORE: Stroke[] = [
  {
    d: 'M60 96 Q76 90 92 96 Q100 99 100 108 Q100 116 92 116 H66 Q58 114 56 106',
  },
  {
    d: 'M56 106 Q48 104 48 96 Q48 84 58 82 Q66 82 68 92 Q66 98 60 96 M48 90 q-6 2 -6 8 M52 83 q-2 -7 4 -9 M62 82 q4 -6 10 -3 M48 100 q-4 6 0 10',
    role: 'soft',
  },
  { d: 'M66 116 V132 M73 116 V132 M88 116 V132 M95 114 V130', role: 'soft' },
  { d: 'M72 94 Q76 80 88 78 Q86 86 90 92', role: 'soft' },
  {
    d: 'M100 106 Q116 98 112 74 Q108 56 92 56 Q84 58 86 66 L80 62 M86 66 L84 72',
    role: 'accent',
  },
]
/**
 * Amory Lorch: his shield with the manticore on it, which he rides behind
 * to the holdfast in Arya IV of A Clash of Kings (chapter 88). The show
 * gives him no arms of his own; the shield is the book's.
 */
const MANTICORE_SHIELD: Stroke[] = [
  ...HEATER_SHIELD,
  ...MANTICORE,
  shadow(80, 156, 38),
]
/**
 * The same shield fallen flat on its back, the manticore still on it, with
 * nothing of how: Amory Lorch's death, in both media.
 */
const FALLEN_MANTICORE: Stroke[] = [
  ...moved([...HEATER_SHIELD.slice(0, 1), ...MANTICORE], HEATER_FLAT),
  ...HEATER_FLAT_RIM,
]

/** A man-at-arms' sword belt, the buckle in front and the holes along it. */
const SWORD_BELT: Stroke[] = [
  { d: 'M10 70 Q80 92 150 70 M10 84 Q80 106 150 84' },
  { d: 'M62 82 H80 V102 H62 Z M68 92 H80', role: 'soft' },
  {
    d: dots([
      [94, 94],
      [108, 92],
      [122, 89],
    ]),
    role: 'soft',
  },
  { d: 'M20 76 l5 -4 M136 84 l5 -4', role: 'ambient' },
]
/** His own sword's scabbard, hanging from a frog on the belt's left. */
const SCABBARD: Stroke[] = [
  { d: 'M30 82 L26 100 M40 86 L36 102 M24 100 H40 L34 150 Q32 156 28 150 Z' },
  { d: 'M30 106 L30 144', role: 'soft' },
]
/**
 * Polliver: his sword belt with Needle thrust through it beside his own
 * scabbard. He takes it from Arya in "What Is Dead May Never Die" (episode
 * 13) and in Arya V of A Clash of Kings (chapter 93), and wears it there in
 * "Garden of Bones" (episode 14). Needle's blade is the accent.
 */
const BELT_NEEDLE: Stroke[] = [
  ...SWORD_BELT,
  ...SCABBARD,
  ...moved(NEEDLE_SWORD, 'translate(18 -10) rotate(28 84 100)'),
]

/** A wooden bucket with two iron bands, its far side hatched. */
const BUCKET: Stroke[] = [
  { d: `${ellipse(84, 70, 22, 6)} M62 70 L50 140 M106 70 L118 140` },
  { d: 'M50 140 Q84 152 118 140' },
  { d: 'M58 94 Q84 102 110 94 M54 120 Q84 130 114 120', role: 'soft' },
  { d: 'M74 76 L70 146 M94 76 L98 146', role: 'soft' },
  {
    d: 'M106 84 l4 -2 M110 104 l4 -2 M112 124 l4 -2 M115 136 l3 -2',
    role: 'ambient',
  },
  { d: 'M50 112 Q36 108 40 96', role: 'soft' },
]
/**
 * The Tickler: the bucket turned over a prisoner's chest with a rat under
 * it, its tail showing under the rim in the accent, and the torch held to
 * the wood, as he questions the prisoners at Harrenhal in "Garden of
 * Bones" (episode 14). The book gives him no bucket; the show is the
 * reference.
 */
const BUCKET_RAT: Stroke[] = [
  ...BUCKET,
  { d: 'M110 146 Q120 154 128 148 Q136 142 142 150', role: 'accent' },
  { d: 'M18 150 L40 104 M22 152 L44 106' },
  { d: 'M42 104 q-8 -10 0 -24 q2 8 6 4 q6 10 -2 20', role: 'soft' },
  shadow(84, 156, 48),
]

/**
 * Chiswyck: a shield with the three dogs of House Clegane, whose men he
 * rides with, passant and with no face, as the Mountain's men take Arya in
 * Arya V of A Clash of Kings (chapter 93). The book's alone. The dogs are
 * the accent.
 */
const DOGS_SHIELD: Stroke[] = [
  ...HEATER_SHIELD,
  {
    d: 'M88 62 Q88 70 84 72 H68 L64 66 H58 L56 69 L62 71 L66 77 H82 M63 66 L65 62 M68 72 L67 81 M72 77 L73 81 M80 77 L79 81 M84 72 L85 81 M88 90 Q88 98 84 100 H68 L64 94 H58 L56 97 L62 99 L66 105 H82 M63 94 L65 90 M68 100 L67 109 M72 105 L73 109 M80 105 L79 109 M84 100 L85 109 M86 116 Q86 124 82 126 H70 L66 120 H60 L58 123 L64 125 L68 131 H80 M65 120 L67 116 M70 126 L69 134 M74 131 L75 134 M78 131 L77 134 M82 126 L83 134',
    role: 'accent',
  },
  { d: 'M46 46 H106 V86 Q106 122 76 140 Q46 122 46 86 Z', role: 'soft' },
  shadow(80, 156, 38),
]

/**
 * Weese: his spotted bitch sitting side on, no face, a collar round her
 * neck, the bitch he threatens to feed Arya's tongue to in Arya VII of A
 * Clash of Kings (chapter 104). The book's alone. The spots are the accent.
 */
const SPOTTED_BITCH: Stroke[] = [
  {
    d: 'M34 74 Q34 66 44 64 Q52 56 62 56 Q72 56 76 66 Q82 80 84 94 Q106 102 112 124 Q116 142 106 150 H66',
  },
  { d: 'M34 74 Q38 80 48 80 Q60 82 64 94 L64 146 Q64 150 70 150' },
  { d: 'M60 58 Q72 60 70 76 Q62 78 60 68', role: 'soft' },
  { d: 'M76 100 V146 M106 150 Q100 128 88 126', role: 'soft' },
  { d: 'M110 142 Q126 144 134 150', role: 'soft' },
  { d: 'M58 86 Q70 92 80 84', role: 'soft' },
  {
    d: `${circle(94, 114, 4)} ${circle(100, 132, 3)} ${circle(86, 136, 3)} ${circle(72, 112, 3)}`,
    role: 'accent',
  },
  { d: 'M102 106 l5 -3 M106 118 l5 -3 M108 130 l5 -3', role: 'ambient' },
  shadow(88, 154, 40),
]

/** A helm shaped like a goat's head, side on, its back hatched. */
const GOAT_HELM: Stroke[] = [
  {
    d: 'M56 106 V78 Q56 52 80 50 Q100 52 104 74 L118 96 Q120 104 112 106 L104 108 V118 H56 Z',
  },
  { d: 'M64 78 Q50 52 26 50 Q40 58 44 72 Q46 80 56 84', role: 'accent' },
  { d: 'M90 54 Q104 40 122 40 Q110 48 104 62', role: 'soft' },
  { d: 'M84 76 H102 M112 106 Q112 118 104 124', role: 'soft' },
  { d: 'M60 112 l5 -3 M70 112 l5 -3 M60 100 l5 -3', role: 'ambient' },
]
/** The chain of linked coins from every land he has fought in. */
const COIN_CHAIN: Stroke[] = [
  {
    d: `M44 124 Q80 150 116 124 ${circle(52, 132, 4)} ${circle(64, 138, 4)} ${circle(80, 140, 4)} ${circle(96, 138, 4)} ${circle(108, 132, 4)}`,
    role: 'soft',
  },
]
/**
 * Vargo Hoat: his goat's-head helm, the horns in the accent, over the
 * chain of coins he wears, as Arya sees him come to Harrenhal in Arya VII
 * of A Clash of Kings (chapter 104). The book's alone.
 */
const GOAT_COINS: Stroke[] = [...GOAT_HELM, ...COIN_CHAIN, shadow(80, 154, 44)]

/** The point a shell's hinge sits at, its centre at x and y. */
function hinge(x: number, y: number): string {
  return `M${String(x)} ${String(y + 7)}`
}
/** A scallop shell of House Westerling, hinge down, centred on x and y. */
function shell(x: number, y: number): string {
  return `${hinge(x, y)} l-7 -8 q0 -7 7 -7 q7 0 7 7 z m-3 0 h6`
}
/** The ribs of the shell `shell` draws at the same x and y. */
function shellRibs(x: number, y: number): string {
  return `${hinge(x, y)} l-3.5 -14 m3.5 14 v-15 m0 15 l3.5 -14`
}
/** Six shells set three, two and one, as the Westerling arms carry them. */
function sixShells(x: number, y: number): Stroke[] {
  const at: [number, number][] = [
    [x - 18, y],
    [x, y],
    [x + 18, y],
    [x - 9, y + 21],
    [x + 9, y + 21],
    [x, y + 42],
  ]

  return [
    { d: at.map(([sx, sy]) => shell(sx, sy)).join(' '), role: 'accent' },
    { d: at.map(([sx, sy]) => shellRibs(sx, sy)).join(' '), role: 'soft' },
  ]
}

/**
 * Jeyne Westerling: the standard of her house, six white seashells set
 * three, two and one on a banner hung from its crossbar, for the young
 * wife Robb brings to Riverrun in Catelyn II of A Storm of Swords (chapter
 * 158). The books' alone. No page gives her an object of her own, so the
 * house's shells stand in; they are the accent.
 */
const SHELL_STANDARD: Stroke[] = [
  { d: `${circle(80, 16, 4)} M80 20 V30 M80 112 V150` },
  { d: 'M40 30 H120' },
  { d: 'M48 30 V122 L80 106 L112 122 V30' },
  ...sixShells(80, 50),
  { d: 'M54 34 Q52 76 55 114', role: 'soft' },
  { d: 'M108 46 l4 -3 M108 66 l4 -3 M108 86 l4 -3', role: 'ambient' },
  shadow(80, 156, 22),
]

/** The Westerling shells on a heater shield, as Raynald bears them. */
const SHELLS_ON_SHIELD = sixShells(76, 62)
/**
 * Raynald Westerling: a heater shield with the six seashells of his house,
 * for Jeyne's brother, who comes to Riverrun with Robb in Catelyn II of A
 * Storm of Swords (chapter 158). The books' alone. No page gives him an
 * object of his own, so the house's arms stand in. The edge is hatched;
 * the accent is the shells.
 */
const SHELL_SHIELD: Stroke[] = [
  ...HEATER_SHIELD,
  ...SHELLS_ON_SHIELD,
  shadow(80, 156, 38),
]

/**
 * A shield of the Spicer shape, rounded at its foot, seen in 3/4: the
 * field's stripes broken by the bend, and the three pepperpots on the bend.
 */
const SPICER_FIELD: Stroke[] = [
  { d: 'M44 40 H116 V100 Q116 140 80 148 Q44 140 44 100 Z' },
  { d: 'M116 40 L122 44 V102 Q120 142 86 152', role: 'soft' },
  {
    d: 'M56 40 V56.7 M56 80.8 V138 M68 40 V67.3 M68 91.6 V146 M92 40 V88.7 M92 113.2 V145 M104 40 V99.3 M104 124 V138',
    role: 'soft',
  },
  {
    d: 'M56 78.3 V71.3 Q56 66.3 60 66.3 Q64 66.3 64 71.3 V78.3 Z M74 94.4 V87.4 Q74 82.4 78 82.4 Q82 82.4 82 87.4 V94.4 Z M92 110.5 V103.5 Q92 98.5 96 98.5 Q100 98.5 100 103.5 V110.5 Z M60 66.3 V63.3 M78 82.4 V79.4 M96 98.5 V95.5',
  },
  { d: 'M118 58 l5 -3 M118 76 l5 -3 M118 96 l5 -3', role: 'ambient' },
]
/** The saffron bend of House Spicer, its two edges. */
const SPICER_BEND: Stroke = {
  d: 'M44 46 L116 110 M44 70 L104 124',
  role: 'accent',
}
/**
 * Rolph Spicer: a shield with the arms of his house, three pepperpots on a
 * bend across a striped field, for Lady Sybell's brother, whom Grey Wind
 * growls at in Catelyn II of A Storm of Swords (chapter 158). The books'
 * alone. The edge is hatched; the accent is the bend.
 */
const PEPPERPOT_SHIELD: Stroke[] = [
  ...SPICER_FIELD,
  SPICER_BEND,
  shadow(82, 158, 32),
]

/**
 * The lion of House Lannister drawn for a shield or a pennon (#1667):
 * walking, as Kevan's does, but its mane one scalloped mass round the head,
 * a short muzzle with no face, and the tail raised with its tuft, so that
 * it still reads as a lion when scaled down to a badge. The accent is the
 * mane. Centred on Kevan's lion, so the same transforms place it.
 */
const SMALL_LION: Stroke[] = [
  {
    d: 'M78 78 Q98 74 118 80 Q130 86 128 104 L130 150 H116 L114 124 Q96 130 80 126 L78 150 H64 L62 102',
  },
  {
    d: 'M58 60 A6.5 6.5 0 0 1 69.9 63.5 A6.5 6.5 0 0 1 78 72.9 A6.5 6.5 0 0 1 79.8 85.1 A6.5 6.5 0 0 1 74.6 96.4 A6.5 6.5 0 0 1 64.2 103.1 A6.5 6.5 0 0 1 51.8 103.1 A6.5 6.5 0 0 1 41.4 96.4 A6.5 6.5 0 0 1 36.2 85.1 A6.5 6.5 0 0 1 38 72.9 A6.5 6.5 0 0 1 46.1 63.5 A6.5 6.5 0 0 1 58 60 Z',
    role: 'accent',
  },
  { d: 'M42 76 Q30 76 30 84 Q32 90 42 90' },
  { d: 'M128 98 Q144 94 146 76 M146 76 q-6 -8 2 -10 q6 4 -2 10' },
]
/** A round shield in 3/4, its far rim seen on the right and hatched. */
const ROUNDEL: Stroke[] = [
  { d: ellipse(76, 96, 38, 50) },
  { d: 'M76 46 Q122 48 124 96 Q122 144 76 146' },
  {
    d: 'M114 62 l6 -4 M118 82 l6 -4 M118 102 l6 -4 M114 122 l6 -4',
    role: 'ambient',
  },
]
/**
 * Willem Lannister: a squire's round shield with the lion of his house,
 * for the boy Edmure holds at Riverrun as a hostage in "Walk of
 * Punishment" (episode 23). The books open on his body, in Catelyn III of
 * A Storm of Swords (chapter 164). No page gives him an object of his own,
 * so the house's lion stands in; its mane is the accent.
 */
const LION_ROUNDEL: Stroke[] = [
  ...ROUNDEL,
  { d: ellipse(76, 96, 32, 44), role: 'soft' },
  ...moved(SMALL_LION, 'translate(76 98) scale(0.45) translate(-90 -102)'),
  shadow(84, 156, 40),
]

/** A lance with its head, standing, that a pennon flies from. */
const LANCE: Stroke = { d: 'M37 30 L40 12 L43 30 Z M40 30 V150' }
/**
 * Martyn Lannister: a swallow-tailed pennon with the lion of his house,
 * flying from a lance, for the boy held at Riverrun with his brother
 * Willem, whose hand Talisa tends in "Walk of Punishment" (episode 23).
 * The show's alone. No page gives him an object of his own, so the house's
 * lion stands in; its mane is the accent.
 */
const LION_PENNON: Stroke[] = [
  LANCE,
  {
    d: 'M43 34 Q70 26 98 36 Q118 42 144 38 L120 60 L144 82 Q118 86 98 80 Q70 70 43 86',
  },
  { d: 'M104 40 Q100 60 104 80', role: 'soft' },
  { d: 'M124 46 l4 -3 M126 70 l4 -3', role: 'ambient' },
  ...moved(SMALL_LION, 'translate(74 58) scale(0.38) translate(-90 -102)'),
  shadow(40, 156, 18),
]

/** The twin towers and the bridge of House Frey, from Stevron's shield. */
const FREY_TOWERS = TOWERS_SHIELD.slice(2, 4)
/** A square banner of House Frey flying from its staff. */
const FREY_BANNER_CLOTH: Stroke = {
  d: 'M44 30 Q66 24 88 30 Q108 36 128 30 V98 Q108 104 88 98 Q66 92 44 98',
}
/**
 * Lothar Frey: the banner of his house, the twin towers and the bridge,
 * flying from its staff, for the son who brings Lord Walder's terms to
 * Riverrun in Catelyn IV of A Storm of Swords (chapter 179) and in "The
 * Climb" (episode 26). No page gives him an object of his own, so the
 * house's arms stand in. The far folds are hatched; the towers are the
 * accent.
 */
const TOWERS_BANNER: Stroke[] = [
  { d: `${circle(40, 16, 4)} M40 20 V150` },
  FREY_BANNER_CLOTH,
  { d: 'M108 35 Q104 66 108 101', role: 'soft' },
  { d: 'M116 46 l5 -3 M116 66 l5 -3 M116 86 l5 -3', role: 'ambient' },
  ...moved(FREY_TOWERS, 'translate(84 64) scale(0.8) translate(-80 -83)'),
  shadow(40, 156, 18),
]

/** The castle of House Frey under the bend sinister, on the heater shield. */
const BASTARD_ARMS: Stroke[] = [
  ...moved(softened(FREY_TOWERS), 'translate(-4 2)'),
  { d: 'M110 50 L46 108.4 M110 74 L54 125', role: 'accent' },
]
/**
 * Walder Rivers: his own shield, the castle of House Frey with its colours
 * reversed under a bend sinister, the arms of Lord Walder's eldest bastard,
 * who rides to Riverrun with Lothar in Catelyn IV of A Storm of Swords
 * (chapter 179). The show gives him no arms; the books are the reference.
 * The edge is hatched; the bend, red in the books, is the accent.
 */
const BEND_SINISTER_SHIELD: Stroke[] = [
  ...HEATER_SHIELD,
  ...BASTARD_ARMS,
  shadow(80, 156, 38),
]

/** A tall pewter flagon with its lid, its far side hatched. */
const FLAGON: Stroke[] = [
  { d: 'M40 150 Q34 122 42 102 L46 74 H66 L70 102 Q78 122 72 150 Z' },
  { d: 'M44 74 Q56 64 68 74 M66 70 L72 63' },
  { d: 'M72 88 Q90 92 86 114 Q84 124 74 126', role: 'soft' },
  { d: 'M62 104 l4 -3 M64 118 l4 -3 M64 132 l4 -3', role: 'ambient' },
]
/** A stemmed wine cup: its bowl, stem and foot. */
const WINE_CUP: Stroke[] = [
  { d: 'M96 96 Q96 122 112 126 Q128 122 128 96' },
  { d: `M112 126 V144 ${ellipse(112, 147, 12, 3)}` },
]
/** The cup's rim. */
const CUP_RIM = ellipse(112, 96, 16, 4)
/**
 * Ryman Frey: a flagon and a cup of wine, for Lord Walder's heir, who
 * sweats over his wine beside Catelyn at the wedding feast in Catelyn VII
 * of A Storm of Swords (chapter 195). The books' alone. The accent is the
 * wine in the cup.
 */
const FLAGON_CUP: Stroke[] = [
  ...FLAGON,
  ...WINE_CUP,
  { d: CUP_RIM },
  { d: ellipse(112, 101, 13, 3), role: 'accent' },
  shadow(84, 156, 56),
]

/**
 * Roslin Frey: her bridal veil, hung from a thin circlet and lifted back
 * over it, as her father lifts it to show her to Edmure in "The Rains of
 * Castamere" (episode 29). The books have her wed at the Twins in Catelyn
 * VII of A Storm of Swords (chapter 195). The accent is the veil's hem.
 */
const BRIDAL_VEIL: Stroke[] = [
  { d: ellipse(80, 40, 18, 5) },
  { d: 'M62 41 Q58 96 34 142 M98 41 Q104 96 126 142' },
  {
    d: 'M34 142 q5 5 10 3 t10 3 t10 2 t10 1 t10 0 t10 -1 t10 -2 t10 -3 t12 -3',
    role: 'accent',
  },
  { d: 'M62 40 Q80 16 98 40 M63 36 Q48 62 52 100 M97 36 Q112 62 108 100' },
  { d: 'M52 100 Q60 96 66 102 M108 100 Q100 96 94 102', role: 'soft' },
  { d: 'M74 48 Q72 100 62 148 M88 48 Q92 100 100 149', role: 'soft' },
  { d: 'M110 110 l5 -3 M114 124 l5 -3 M118 136 l5 -3', role: 'ambient' },
  shadow(80, 158, 46),
]

/** A fool's crown of cloth points, each tipped with a small brass bell. */
const BELL_CROWN: Stroke[] = [
  { d: 'M50 120 V106 Q80 116 110 106 V120 Q80 130 50 120 Z' },
  { d: 'M50 106 L46 72 L64 96 L80 64 L96 96 L114 72 L110 106' },
  {
    d: `${circle(46, 67, 5)} ${circle(80, 59, 5)} ${circle(114, 67, 5)} M44 69 H48 M78 61 H82 M112 69 H116`,
    role: 'accent',
  },
  { d: 'M56 114 Q80 122 104 114', role: 'soft' },
]
/**
 * Aegon Frey: his fool's crown and his collar of brass bells, the crown
 * tipped over on the floor, for the lackwit grandson Lord Walder keeps at
 * the Twins. The record opens with his death, in Catelyn VII of A Storm of
 * Swords (chapter 195), so the drawing is what he left. The books' alone.
 * The accent is the crown's bells.
 */
const FALLEN_BELL_CROWN: Stroke[] = [
  ...moved(BELL_CROWN, 'translate(6 4) rotate(-75 80 120)'),
  {
    d: `${ellipse(128, 150, 20, 5)} ${circle(113, 154, 3)} ${circle(128, 156, 3)} ${circle(143, 154, 3)}`,
    role: 'soft',
  },
  { d: 'M8 158 H152', role: 'ambient', dashed: true },
]

/** The wall peg Qyburn's robe hangs from, empty once it has fallen. */
const ROBE_PEG: Stroke = { d: `${circle(80, 24, 4)} M80 28 V34`, role: 'soft' }

/**
 * Qyburn: a grey robe hung from a peg, frayed at the hem, with nothing at
 * its collar: the healer at Harrenhal whose maester's chain the Citadel
 * took. "You're no maester. Where's your chain?", Jaime asks him in "Kissed
 * by Fire" (episode 25); the books have Roose Bolton set him to clean
 * Jaime's stump in Jaime IV (chapter 175). The accent is the bare collar,
 * where the chain would lie.
 */
const BARE_ROBE: Stroke[] = [
  ROBE_PEG,
  { d: 'M66 42 Q80 34 94 42' },
  {
    d: 'M66 42 Q56 46 48 56 Q36 80 32 112 L46 116 Q50 96 54 82 Q50 116 46 150 L52 146 L58 152 L64 146 L70 152 L76 146 L82 152 L88 146 L94 152 L100 146 L106 152 L114 148 Q110 116 106 82 Q110 96 114 116 L128 112 Q124 80 112 56 Q104 46 94 42',
  },
  { d: 'M66 42 Q80 56 94 42', role: 'accent' },
  {
    d: 'M66 58 Q64 100 60 140 M94 58 Q96 100 100 140 M80 56 V146',
    role: 'soft',
  },
  { d: 'M32 112 Q39 108 46 116 M114 116 Q121 108 128 112', role: 'soft' },
  {
    d: 'M104 66 l5 -3 M106 82 l5 -3 M108 122 l5 -3 M110 136 l5 -3 M118 90 l5 -3',
    role: 'ambient',
  },
  shadow(80, 160, 40),
]

/** The ridge down the shin of a steel greave. */
const GREAVE_RIDGE = 'M15 8 Q19 52 15 98'

/**
 * One steel greave, its knee cop at the origin and its foot at y 100; its
 * ridge is drawn apart, so that one greave can carry the accent.
 */
const GREAVE: Stroke[] = [
  { d: 'M0 0 Q14 -16 28 0 Q14 8 0 0 Z' },
  { d: 'M28 -2 Q38 0 36 10 Q30 8 26 4' },
  {
    d: 'M2 8 Q-6 34 0 56 Q4 76 2 92 L4 100 H26 L28 92 Q26 76 30 56 Q36 34 26 8',
  },
  { d: 'M2 92 Q14 98 28 92 M-2 28 H-6 M0 70 H-4', role: 'soft' },
  { d: 'M21 24 l6 -3 M22 40 l6 -3 M22 56 l6 -3 M21 72 l6 -3', role: 'ambient' },
]
/**
 * Steelshanks Walton: a pair of steel greaves stood side by side, each with
 * its knee cop and its wing, the ridge down the shin and the strap stubs,
 * the far side hatched. A Wiki of Ice and Fire gives the steel greaves he
 * wears over his long legs as the reason for his name; he leads Jaime's
 * escort out of Harrenhal in Jaime VI (chapter 188). The books' alone. The
 * accent is the ridge of the nearer greave.
 */
const STEEL_GREAVES: Stroke[] = [
  ...moved([...GREAVE, { d: GREAVE_RIDGE, role: 'soft' }], 'translate(36 46)'),
  ...moved(
    [...GREAVE, { d: GREAVE_RIDGE, role: 'accent' }],
    'translate(90 50)',
  ),
  shadow(80, 154, 52),
]

/**
 * Hyle Hunt: the arms his white surcoat bears, a brown deer slung on a pole
 * in the hunter's carry, on a heater shield in 3/4. The deer hangs side on
 * below the pole: its four slender legs bound up to it, each with a knee
 * or a hock; its barrel slung beneath, with the rump and a short tail at
 * the hind end; at the front its long neck hangs down to the head, seen in
 * profile, the face long to the nose and one ear laid back, no eye. No
 * antlers: the arms give "a brown deer". He wears the surcoat at the gates
 * of Maidenpool in Brienne III (chapter 240), where he opens, and A Wiki of
 * Ice and Fire gives the arms of House Hunt from the same chapter. The
 * books' alone. Drawn bare, the slung deer read as a boot at tile size, so
 * the arms go on a shield, as the owner chose for that case (#1874). The
 * head is the accent, as the mark that names a deer; the shield's edge is
 * hatched. The white field is not drawn.
 */
const SLUNG_DEER: Stroke[] = [
  ...HEATER_SHIELD,
  { d: 'M48 54 H104' },
  {
    d: 'M66 78 L64 66 L68 54 M72 78 L72 66 L66 54 M90 78 L94 66 L90 54 M96 80 L92 66 L96 54',
    role: 'soft',
  },
  {
    d: 'M64 80 Q80 74 96 80 Q104 84 102 90 Q98 96 88 94 Q78 96 70 92 Q66 100 66 110 M64 80 Q58 84 58 110',
  },
  { d: 'M102 84 q5 -1 6 -6', role: 'soft' },
  {
    d: 'M58 110 Q56 114 58 118 L64 132 Q67 136 70 132 L70 116 Q70 110 66 110 Z M60 114 Q50 112 46 118 Q52 120 59 118',
    role: 'accent',
  },
  shadow(80, 156, 38),
]

/**
 * Nimble Dick: his faded doublet, its hem torn ragged, with the patch where
 * some lord's badge was ripped off in the accent. A Wiki of Ice and Fire
 * gives him the doublet in Brienne III (chapter 240), where he opens at the
 * Stinking Goose. The books' alone. The front's buttons are a seam, and the
 * side that turns away is hatched.
 */
const TORN_DOUBLET: Stroke[] = [
  {
    d: 'M54 60 Q80 52 106 60 L136 96 L124 106 L106 86 L108 140 L100 146 L92 140 L84 147 L76 140 L68 146 L60 140 L52 146 L54 86 L36 108 L24 98 Z',
  },
  { d: 'M68 58 Q80 68 92 58', role: 'soft' },
  { d: 'M80 64 V142', role: 'soft' },
  {
    d: 'M88 74 L94 72 L100 75 L99 81 L101 87 L94 86 L88 88 L89 81 Z',
    role: 'accent',
  },
  { d: 'M94 86 l-1 5 M99 75 l3 -3 M89 81 l-3 1', role: 'soft' },
  { d: 'M120 92 l4 -5 M126 98 l4 -5', role: 'soft' },
  { d: 'M96 100 l5 -3 M96 112 l5 -3 M96 124 l5 -3', role: 'ambient' },
  shadow(80, 156, 52),
]

/**
 * Emmon Frey: the king's decree that makes him Lord of Riverrun, an open
 * sheet with both ends rolled and the royal seal hung from it on two
 * ribbons, the seal halved for the stag and the lion. He holds it up to
 * Jaime in Jaime V (chapter 259), where he opens: "I have the decree", with
 * "the royal seal, the stag and lion" (A Wiki of Ice and Fire, Genna
 * Lannister, quotes, citing Chapter 33). The books' alone. The seal is the
 * accent; the lines on the sheet are its writing, with no letters, and its
 * far edge is hatched.
 */
const DECREE: Stroke[] = [
  { d: 'M40 70 L118 62 L124 120 L46 128 Z' },
  { d: 'M40 70 Q34 64 38 58 Q44 56 46 62 L118 54 Q124 52 124 58 L118 62' },
  { d: 'M46 128 Q40 134 44 138 Q50 140 52 134 L124 126 Q128 124 124 120' },
  { d: 'M58 84 L104 79 M60 96 L106 91 M62 108 L92 105', role: 'soft' },
  { d: 'M84 130 L78 146 M92 129 L98 146', role: 'soft' },
  { d: `${circle(88, 150, 9)} M88 141 V159`, role: 'accent' },
  { d: 'M112 72 l5 -2 M114 88 l5 -2 M116 104 l5 -2', role: 'ambient' },
  shadow(84, 168, 46),
]

/**
 * Genna Lannister: the standard of her house, its lion on a banner hung
 * from the crossbar, for the aunt who comes to Jaime's tent before
 * Riverrun with her husband in Jaime V (chapter 259), where she opens. The
 * books' alone. No page gives her an object of her own, so the house's
 * lion stands in, as for Willem and Martyn. The accent is the mane.
 */
const LION_STANDARD: Stroke[] = [
  ...HANGING_BANNER,
  ...moved(SMALL_LION, 'translate(80 74) scale(0.45) translate(-90 -102)'),
  shadow(80, 154, 20),
]

/**
 * Daven Lannister: his gilded ringmail, a long-sleeved hauberk with a split
 * skirt, laid out on his fox-fur cloak, the fur in tufts along the cloak's
 * near edge. A Wiki of Ice and Fire gives him the gilded ringmail, a helm
 * and the fox-fur cloak in Jaime V (chapter 259), where he opens in the
 * camps before Riverrun. The books' alone. The helm is left out: a plain
 * helm says nobody. The rings are drawn as rows of large links across the
 * body and the sleeves; the hem band and the cuffs are the accent, for the
 * gilt.
 */
const MAIL_ON_FUR: Stroke[] = [
  { d: 'M10 150 Q16 132 36 130 H124 Q144 132 150 150 Z' },
  {
    d: 'M12 154 q2 -6 6 -4 M22 155 q2 -6 6 -4 M32 156 q2 -6 6 -4 M42 156 q2 -6 6 -4 M110 156 q2 -6 6 -4 M120 156 q2 -6 6 -4 M130 155 q2 -6 6 -4 M140 154 q2 -6 6 -4',
    role: 'soft',
  },
  { d: 'M136 138 l5 -3', role: 'ambient' },
  {
    d: 'M64 62 Q80 56 96 62 L136 82 L130 98 L104 86 L106 140 L82 144 L82 130 L78 130 L78 144 L54 140 L56 86 L30 98 L24 82 Z',
  },
  { d: 'M68 62 Q80 72 92 62', role: 'soft' },
  {
    d: 'M56 94 a6 6 0 0 0 12 0 a6 6 0 0 0 12 0 a6 6 0 0 0 12 0 a6 6 0 0 0 12 0 M62 109 a6 6 0 0 0 12 0 a6 6 0 0 0 12 0 a6 6 0 0 0 12 0 a6 6 0 0 0 12 0 M56 124 a6 6 0 0 0 12 0 a6 6 0 0 0 12 0 a6 6 0 0 0 12 0 a6 6 0 0 0 12 0 M30 90 a6 6 0 0 0 12 0 M118 90 a6 6 0 0 0 12 0',
    role: 'ambient',
  },
  {
    d: 'M55 132 L78 135.5 M82 135.5 L105.5 132 M29.4 79.6 L35.4 95.5 M130.6 79.6 L124.6 95.5',
    role: 'accent',
  },
  shadow(80, 162, 70),
]

/**
 * The iron pot on its three feet, its lugs and the far side hatched, as
 * both of Sally's drawings keep it.
 */
const STEW_POT: Stroke[] = [
  { d: 'M46 92 Q44 128 64 138 H96 Q116 128 114 92' },
  { d: 'M58 136 l-4 10 M102 136 l4 10 M80 139 V148' },
  { d: 'M104 102 l4 -4 M106 114 l4 -4 M102 126 l4 -4', role: 'ambient' },
  {
    d: 'M46 94 Q40 92 40 98 Q40 104 47 104 M114 94 Q120 92 120 98 Q120 104 113 104',
    role: 'soft',
  },
]

/**
 * Sally: a pot of rabbit stew, steaming, a ladle in it. Her father says
 * "Sally here makes rabbit stew just like her mum used to do" to Arya and
 * the Hound at their farm in "Breaker of Chains" (episode 33), where the
 * record opens (Game of Thrones Wiki, Sally, quote). The stew is her one
 * detail in the show; the pot, its feet and the ladle are drawn by eye; no
 * frame viewed. The show's alone. The pot's far side is hatched; the
 * accent is the stew.
 */
const RABBIT_STEW: Stroke[] = [
  ...STEW_POT,
  { d: ellipse(80, 92, 34, 9) },
  { d: 'M50 95 Q80 103 110 95', role: 'accent' },
  { d: 'M92 96 L114 52 M112 56 l4 2', role: 'soft' },
  {
    d: 'M66 82 q-6 -8 0 -16 q6 -8 0 -16 M80 80 q-6 -8 0 -16 q6 -8 0 -16',
    role: 'soft',
  },
  shadow(80, 152, 44),
]

/** The first season's Riverlands and kingsroad cast (#1057), keyed by record id. */
export const RIVERLANDS_DRAWINGS = {
  'jason-mallister': EAGLE_HELM,
  'masha-heddle': MASHA,
  'kevan-lannister': LION,
  'addam-marbrand': BURNING_TREE,
  'podrick-payne': SPEAR_JUG,
  'stevron-frey': TOWERS_SHIELD,
  'edmure-tully': BOW_ARROW,
  'hoster-tully': TROUT,
  'brynden-tully': FISH_CLASP,
  'hot-pie': PIE,
  'lommy': DYE_VAT,
  'jaqen-hghar': TANKARD_CAGE,
  'rorge': CAGE_WAGON,
  'biter': CAGE_CORNER,
  'stiv': DAGGER_LEAVES,
  'wallen': TORN_CLOAK,
  // The second season's Riverlands, Harrenhal and Robb's war cast (#1472).
  'alton-lannister': TERMS_MANACLES,
  'cleos-frey': PEACE_BANNER,
  'talisa-maegyr': SAW_BANDAGE,
  'amory-lorch': MANTICORE_SHIELD,
  'polliver': BELT_NEEDLE,
  'tickler': BUCKET_RAT,
  'chiswyck': DOGS_SHIELD,
  'weese': SPOTTED_BITCH,
  'vargo-hoat': GOAT_COINS,
  // The third season's Robb's war and Riverlands cast (#1643).
  'jeyne-westerling': SHELL_STANDARD,
  'rolph-spicer': PEPPERPOT_SHIELD,
  'raynald-westerling': SHELL_SHIELD,
  'willem-lannister': LION_ROUNDEL,
  'martyn-lannister': LION_PENNON,
  'lothar-frey': TOWERS_BANNER,
  'walder-rivers': BEND_SINISTER_SHIELD,
  'roslin-frey': BRIDAL_VEIL,
  'ryman-frey': FLAGON_CUP,
  'aegon-frey': FALLEN_BELL_CROWN,
  // The third season's Jaime, Brienne and Harrenhal cast (#1645).
  'qyburn': BARE_ROBE,
  'steelshanks-walton': STEEL_GREAVES,
  // The fifth stage's Riverlands cast (#1849, #1857): Brienne's road and
  // Jaime at Riverrun.
  'hyle-hunt': SLUNG_DEER,
  'nimble-dick': TORN_DOUBLET,
  'genna-lannister': LION_STANDARD,
  'emmon-frey': DECREE,
  'daven-lannister': MAIL_ON_FUR,
  // The seventh stage's named corpse filed at her season-4 naming (#2601,
  // drawn by #2568).
  'sally': RABBIT_STEW,
} satisfies Drawings

/** The Riverlands cast drawn again later in the story. */
export const riverlandsRedrawn: Redrawings = {
  'sally': [
    // The same pot, cold and empty, its rim crusted with snow and snow
    // falling around it: the Brotherhood, riding north with the Hound,
    // shelter at the farmhouse and find her and her father long dead
    // inside, and the Hound and Thoros bury them in the snow, in
    // "Dragonstone" (episode 61; Game of Thrones Wiki, Sally, and the
    // episode's "In the Riverlands"). The show's alone: the books have no
    // Sally, so chapter 344, their last, orders it. How she dies is not
    // drawn. The accent moves to the empty rim.
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [
        ...STEW_POT,
        { d: ellipse(80, 92, 34, 9), role: 'accent' },
        { d: 'M50 94 Q80 101 110 94', role: 'soft' },
        { d: 'M48 88 Q56 82 64 85 M96 84 Q106 82 112 88', role: 'soft' },
        {
          d: dots([
            [40, 50],
            [62, 40],
            [96, 46],
            [122, 56],
            [52, 66],
            [110, 70],
            [30, 82],
            [134, 84],
            [84, 30],
          ]),
          role: 'ambient',
        },
        {
          d: 'M20 148 Q40 142 60 146 Q80 150 100 145 Q120 141 140 147',
          role: 'ambient',
          dashed: true,
        },
      ],
    },
  ],
  'lommy': [
    // The show's: Polliver kills him in "What Is Dead May Never Die"
    // (episode 13), before the show names him at episode 31 ("What the
    // fuck's a Lommy?"), so a viewer meets him dead, and the stage sits at
    // his gate (#1683, #1779). Chapter 93, the books' death, orders it.
    { episode: 31, chapter: 93, source: 'episode', value: SPILLED_VAT },
    // The books': Raff the Sweetling kills him in Arya V of A Clash of
    // Kings (chapter 93).
    { episode: 31, chapter: 93, source: 'chapter', value: SPILLED_VAT },
  ],
  'stevron-frey': [
    // The shield dropped, leaning on its point, a crack across it: he dies of a wound after Oxcross,
    // told in Bran V of A Clash of Kings (chapter 109). The book's alone;
    // episode 14, the morning after Oxcross, orders it.
    {
      episode: 14,
      chapter: 109,
      source: 'chapter',
      value: [
        ...moved(
          TOWERS_SHIELD.slice(0, 4),
          'rotate(-32 80 148) translate(6 4)',
        ),
        {
          d: 'M108 52 L100 66 L106 74 L96 90',
          role: 'soft',
          transform: 'rotate(-32 80 148) translate(6 4)',
        },
        { d: 'M10 156 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'hoster-tully': [
    // The trout belly up on the water: he dies at Riverrun, in Catelyn IV of
    // A Storm of Swords (chapter 179). The show's death is his status when
    // his record opens, so this stage is the book's alone; episode 23 orders
    // it.
    {
      episode: 23,
      chapter: 179,
      source: 'chapter',
      value: [
        ...moved(TROUT.slice(0, 5), 'translate(0 214) scale(1 -1)'),
        ...TROUT.slice(5),
      ],
    },
  ],
  'rorge': [
    // The wagon overturned, wheels up: he is killed in Brienne VII of A Feast
    // for Crows (chapter 263, Brienne). The record is the book's alone
    // (#1457), so episode 37, where Arya kills him, only orders it.
    {
      episode: 37,
      chapter: 263,
      source: 'chapter',
      value: [
        ...moved(CAGE_WAGON.slice(0, 6), 'translate(0 196) scale(1 -1)'),
        { d: 'M10 152 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'biter': [
    // The cage empty, its chains fallen to the floor: his death is told in
    // Brienne VIII of A Feast for Crows (chapter 268, Gendry's spear). The
    // record is the book's alone (#1457), so episode 37, where the Hound
    // kills him, only orders it.
    {
      episode: 37,
      chapter: 268,
      source: 'chapter',
      value: [
        ...CAGE_CORNER.slice(0, 2),
        {
          d: `M90 70 v6 M70 76 v4 M44 150 Q60 144 72 150 ${ellipse(76, 151, 4.5, 3)} ${ellipse(86, 152, 3, 4.5)} ${ellipse(96, 153, 4.5, 3)}`,
          role: 'accent',
        },
        ...CAGE_CORNER.slice(4),
      ],
    },
  ],
  'kevan-lannister': [
    // The lion lying on its side, its mane spread on the ground and its legs
    // folded: he is killed in episode 60 (the wildfire under the Great Sept)
    // and in the epilogue of A Dance with Dragons (chapter 344, a crossbow
    // bolt).
    {
      episode: 60,
      chapter: 344,
      value: [
        { d: 'M56 128 Q70 112 96 114 Q122 114 132 132 Q136 144 128 150 H62' },
        { d: 'M56 128 Q44 126 36 134 Q30 142 36 150 H62' },
        {
          d: 'M40 130 q-8 -2 -10 4 M48 126 q-2 -8 4 -10 M58 124 q4 -8 10 -6 M34 140 q-8 0 -10 6 M64 132 q8 2 8 10 M30 150 q-6 -4 -12 0',
          role: 'accent',
        },
        { d: 'M72 150 Q70 140 78 138 Q88 140 88 150', role: 'soft' },
        { d: 'M116 126 Q102 128 102 140 Q102 148 92 150', role: 'soft' },
        { d: 'M132 140 Q144 150 152 148 Q155 145 151 142', role: 'soft' },
        { d: 'M90 120 l6 -3 M104 120 l6 -3 M116 124 l6 -3', role: 'ambient' },
        { d: 'M10 154 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'podrick-payne': [
    // Tyrion's axe, which Bronn brings him from Tyrion when he rides out with
    // Brienne in "Oathkeeper" (episode 34). The show's alone: the book's Pod
    // has had an axe since A Game of Thrones and joins Brienne without this
    // gift, in Brienne II of A Feast for Crows (chapter 235), which orders it.
    {
      episode: 34,
      chapter: 235,
      source: 'episode',
      value: [...TYRION_AXE, shadow(80, 158, 46)],
    },
  ],
  'brynden-tully': [
    // The black fish clasp fallen on the ground beside his slumped cloak, its
    // pin come away: he dies fighting at Riverrun in "No One" (episode 58).
    // The show's alone: the book's Blackfish escapes the siege alive, and
    // Jaime VI of A Feast for Crows (chapter 264), the siege, orders it.
    {
      episode: 58,
      chapter: 264,
      source: 'episode',
      value: [
        { d: 'M8 158 Q10 138 22 128 Q34 118 44 124 Q54 134 54 158' },
        { d: 'M22 128 Q28 140 24 156 M36 121 Q40 138 38 154', role: 'soft' },
        { d: 'M45 134 l4 -3 M48 146 l4 -3', role: 'ambient' },
        ...moved(BLACK_FISH, 'translate(6 66)'),
        ...moved(CLASP_PIN, 'translate(56 58) rotate(90 80 95)'),
        { d: 'M8 158 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'jaqen-hghar': [
    // The cage empty, its door swung open, and the iron coin he gives Arya,
    // its rim marked: he says "valar morghulis" and changes his face in
    // "Valar Morghulis" (episode 20) and in Arya IX of A Clash of Kings
    // (chapter 121).
    {
      episode: 20,
      chapter: 121,
      value: [
        CAGE_BOX,
        { d: 'M50 40 V101 M110 40 V150 M70 40 V96 M90 40 V96', role: 'soft' },
        CAGE_RAIL,
        { d: 'M70 96 L19 110 V167 L70 150 M21 119 L69 105 M21 154 L69 140' },
        { d: 'M36 116 V150 M53 111 V146', role: 'soft' },
        { d: circle(90, 124, 17), role: 'accent' },
        { d: circle(90, 124, 11), role: 'soft' },
        {
          d: 'M132 60 l6 -4 M132 80 l6 -4 M132 100 l6 -4 M132 120 l6 -4',
          role: 'ambient',
        },
        shadow(84, 156, 58),
      ],
    },
  ],
  'masha-heddle': [
    // The jug on its side and the mugs knocked down, the ale run out: Tywin's
    // men hang her, told in Tyrion VII (chapter 57). The book's alone;
    // episode 8 orders it.
    {
      episode: 8,
      chapter: 57,
      source: 'chapter',
      value: [
        ...moved(ALE_JUG, 'translate(-6 46) rotate(-86 64 110)'),
        ...moved(MUG, 'translate(110 152) rotate(-90)'),
        ...moved(MUG, 'translate(118 138) rotate(20)'),
        {
          d: 'M22 154 Q40 146 62 152 Q72 158 56 160 Q36 162 22 154 Z',
          role: 'accent',
        },
        { d: 'M10 158 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'alton-lannister': [
    // The terms knocked askew and the cuffs fallen flat, empty, the chain
    // slack between them: Jaime kills him in their cell in "A Man Without
    // Honor" (episode 17). The show's alone; chapter 113, where the books'
    // Jaime tries to escape, only orders it.
    {
      episode: 17,
      chapter: 113,
      source: 'episode',
      value: [
        ...moved(TERMS, 'translate(0 -22) rotate(-6 80 130)'),
        { d: `${ellipse(28, 150, 14, 5)} ${ellipse(132, 150, 14, 5)}` },
        {
          d: `${ellipse(28, 150, 8, 2.5)} ${ellipse(132, 150, 8, 2.5)} M42 151 Q62 157 80 154 Q100 151 118 152`,
          role: 'soft',
        },
        { d: 'M8 158 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'cleos-frey': [
    // The staff down on the ground and the banner fallen across it: outlaws
    // ambush him on the road to King's Landing and he dies, in Jaime III of
    // A Storm of Swords (chapter 165). The record is the book's alone;
    // episode 22, where the show's Jaime and Brienne are taken on the same
    // road, only orders it.
    {
      episode: 22,
      chapter: 165,
      source: 'chapter',
      value: [
        { d: 'M12 146 L134 128 M13 152 L135 134' },
        { d: 'M134 128 L148 128 L135 134 Z' },
        {
          d: 'M66 139 Q80 150 64 158 Q100 164 140 156 Q124 146 128 130',
          role: 'accent',
        },
        { d: 'M84 136 Q92 148 84 159 M104 133 Q112 146 106 161', role: 'soft' },
        { d: 'M118 142 l5 -3 M122 152 l5 -3', role: 'ambient' },
        { d: 'M8 158 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'talisa-maegyr': [
    // The saw dropped flat and the bandage run out across the ground: she
    // is killed at the Red Wedding in "The Rains of Castamere" (episode 29).
    // The show's alone; Catelyn VII of A Storm of Swords (chapter 195), the
    // books' wedding, only orders it.
    {
      episode: 29,
      chapter: 195,
      source: 'episode',
      value: [
        ...moved(BONE_SAW, 'translate(0 36) rotate(-8 80 90)'),
        {
          d: `${ellipse(130, 148, 5, 8)} M130 140 H140 M130 156 H140 A5 8 0 0 0 140 140`,
        },
        {
          d: 'M126 152 Q96 158 66 152 Q42 147 16 152 M16 152 V157 M126 157 Q96 163 66 157 Q42 152 16 157',
          role: 'soft',
        },
        { d: 'M8 162 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'amory-lorch': [
    // The shield fallen flat on its back, the manticore still on it. The
    // show's: Jaqen kills him with a poisoned dart in "The Old Gods and the
    // New" (episode 16), the episode that names him, so the stage sits at
    // his gate (#1683, #1779), ordered by the books' death.
    { episode: 16, chapter: 121, source: 'episode', value: FALLEN_MANTICORE },
    // The books': he is thrown to the bear in Harrenhal's pit after the
    // castle falls, in Arya IX of A Clash of Kings (chapter 121).
    { episode: 16, chapter: 121, source: 'chapter', value: FALLEN_MANTICORE },
  ],
  'polliver': [
    // The belt fallen on the ground with his own scabbard still on it, and
    // Needle gone from it: he dies at the inn at the crossroads, where Arya
    // takes Needle back, in "Two Swords" (episode 31) and in Arya XIII of A
    // Storm of Swords (chapter 218). The buckle takes the accent.
    {
      episode: 31,
      chapter: 218,
      value: [
        {
          d: 'M10 140 Q50 130 90 136 Q130 142 150 134 M10 148 Q50 138 90 144 Q130 150 150 142',
        },
        { d: 'M40 131 H58 V147 H40 Z M46 139 H58', role: 'accent' },
        {
          d: dots([
            [76, 140],
            [96, 142],
            [116, 144],
          ]),
          role: 'soft',
        },
        ...moved(SCABBARD, 'translate(50 4) rotate(-84 32 119)'),
        { d: 'M24 142 l5 -3 M132 144 l5 -3', role: 'ambient' },
        { d: 'M6 158 H154', role: 'ambient', dashed: true },
      ],
    },
  ],
  'tickler': [
    // The bucket on its side, empty, its mouth to the viewer in the accent,
    // and the torch out on the ground: Arya kills him at the inn at the
    // crossroads, in Arya XIII of A Storm of Swords (chapter 218). The show
    // kills him in the episode that names him, so his show record opens
    // dead and this stage is the book's; episode 31, the show's inn, only
    // orders it.
    {
      episode: 31,
      chapter: 218,
      source: 'chapter',
      value: [
        ...moved(
          [
            ...BUCKET.slice(0, 1),
            ...BUCKET.slice(2, 5),
            { d: ellipse(84, 140, 34, 8), role: 'accent' },
          ],
          'translate(8 10) rotate(-90 84 105)',
        ),
        {
          d: 'M10 152 L52 146 M10 157 L52 151 M52 146 Q58 148 52 151',
          role: 'soft',
        },
        { d: 'M6 160 H154', role: 'ambient', dashed: true },
      ],
    },
  ],
  'chiswyck': [
    // The shield fallen flat on its back, the dogs still on it: Arya gives
    // Jaqen his name, and three days later he falls from the wallwalk, in
    // Arya VII of A Clash of Kings (chapter 104). The record is the book's
    // alone; episode 15 only orders it.
    {
      episode: 15,
      chapter: 104,
      source: 'chapter',
      value: [
        ...moved(
          [...HEATER_SHIELD.slice(0, 1), ...DOGS_SHIELD.slice(3, 5)],
          HEATER_FLAT,
        ),
        ...HEATER_FLAT_RIM,
      ],
    },
  ],
  'weese': [
    // The spotted bitch standing alone, alive, her tail up and the spots
    // still the accent: Arya gives Jaqen his name, and Weese is found dead
    // with his own bitch on his chest, in Arya VIII of A Clash of Kings
    // (chapter 112). The record is the book's alone; episode 16 only orders
    // it. How he dies is not drawn.
    {
      episode: 16,
      chapter: 112,
      source: 'chapter',
      value: [
        {
          d: 'M30 84 Q30 76 40 74 Q48 66 58 66 Q68 66 72 76 L76 92 Q100 88 120 94 Q132 98 132 112 L130 150',
        },
        {
          d: 'M30 84 Q34 90 44 90 Q56 92 60 100 V150 M70 150 V122 Q92 128 114 122 L118 150',
        },
        { d: 'M56 68 Q68 70 66 86 Q58 88 56 78', role: 'soft' },
        { d: 'M78 124 V148 M124 124 L126 148', role: 'soft' },
        { d: 'M54 96 Q66 102 76 94', role: 'soft' },
        { d: 'M131 102 Q144 94 148 80', role: 'soft' },
        {
          d: `${circle(92, 106, 4)} ${circle(108, 112, 3)} ${circle(80, 112, 3)} ${circle(118, 102, 3)}`,
          role: 'accent',
        },
        { d: 'M122 108 l5 -3 M122 120 l5 -3', role: 'ambient' },
        shadow(84, 154, 48),
      ],
    },
  ],
  'vargo-hoat': [
    // The goat's-head helm down on its side and the chain of coins slack
    // beside it: Gregor Clegane takes Harrenhal back and kills him slowly,
    // as Raff and Shitmouth tell Jaime in Jaime III of A Feast for Crows
    // (chapter 253). The record is the book's alone; episode 38, the
    // show's duel Gregor leaves Harrenhal for, only orders it. How he dies
    // is not drawn.
    {
      episode: 38,
      chapter: 253,
      source: 'chapter',
      value: [
        ...moved(GOAT_HELM, 'translate(-12 8) rotate(90 80 100)'),
        {
          d: `M10 154 Q30 148 52 154 ${circle(18, 152, 3.5)} ${circle(31, 150, 3.5)} ${circle(44, 151, 3.5)}`,
          role: 'soft',
        },
        { d: 'M8 160 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  // The third season's Robb's war and Riverlands cast (#1643).
  'rolph-spicer': [
    // His shield set down beside the Lannister banner, the accent moved to
    // the lion: Jaime tells Lady Sybell that her brother has been named
    // Lord of Castamere, a reward for the Westerlings' part in the Red
    // Wedding, in Jaime VII of A Feast for Crows (chapter 270). The record
    // is the books' alone; episode 58, where the show's Jaime takes
    // Riverrun, only orders it.
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        ...moved(
          softened(PEPPERPOT_SHIELD.slice(0, 6)),
          'translate(-6 28) scale(0.78)',
        ),
        { d: `${circle(128, 18, 4)} M128 22 V28 M128 80 V150` },
        { d: 'M108 28 H148 M110 28 V84 L128 76 L146 84 V28' },
        ...moved(
          SMALL_LION,
          'translate(128 54) scale(0.3) translate(-90 -102)',
        ),
        shadow(84, 158, 52),
      ],
    },
  ],
  'raynald-westerling': [
    // The shield fallen flat on its back, the shells still on it: Edwyn
    // Frey tells Jaime that he loosed Grey Wind at the Twins and was not
    // found after, in Jaime VII of A Feast for Crows (chapter 270), so he is
    // presumed dead. The record is the books' alone; episode 58 only orders
    // it. How he died is not drawn.
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        ...moved(
          [...HEATER_SHIELD.slice(0, 1), ...SHELLS_ON_SHIELD],
          HEATER_FLAT,
        ),
        ...HEATER_FLAT_RIM,
      ],
    },
  ],
  'willem-lannister': [
    // The shield fallen flat on its back, the lion still on it: Rickard
    // Karstark's men kill him in his cell in "Kissed by Fire" (episode 25).
    // The books open on his body, in Catelyn III (chapter 164), so the
    // stage is the show's; the chapter only orders it.
    {
      episode: 25,
      chapter: 164,
      source: 'episode',
      value: [
        ...moved(
          [...ROUNDEL.slice(0, 1), ...LION_ROUNDEL.slice(3, 8)],
          'translate(0 150) scale(1 0.35) translate(0 -146)',
        ),
        { d: 'M38 132.5 V137 A38 17.5 0 0 0 114 137 V132.5' },
        { d: 'M100 148 l5 -3 M86 151 l5 -3', role: 'ambient' },
        { d: 'M8 158 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'martyn-lannister': [
    // The lance down on the ground and the pennon crumpled beside it: he is
    // killed with his brother in "Kissed by Fire" (episode 25). The record
    // is the show's alone. How he dies is not drawn.
    {
      episode: 25,
      chapter: 164,
      value: [
        { d: 'M12 140 L132 136 M132 133 L148 135 L132 139 Z' },
        {
          d: 'M84 139 L126 137 Q130 150 124 163 L108 155 L94 165 Q82 152 84 139 Z',
          role: 'accent',
        },
        { d: 'M104 139 Q100 152 104 160', role: 'soft' },
        { d: 'M118 146 l4 -3 M118 156 l4 -3', role: 'ambient' },
        { d: 'M8 170 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'lothar-frey': [
    // The staff down on the ground and the banner fallen across it: Arya
    // kills him at the Twins in "The Winds of Winter" (episode 60), the
    // episode that first names him, so the show reader meets this drawing.
    // The books leave him alive; chapter 344, their last, only orders it.
    // How he dies is not drawn.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        { d: `M10 140 L128 134 ${circle(132, 134, 4)}` },
        {
          d: 'M70 138 L122 135 Q127 150 121 166 Q96 171 72 166 Q66 152 70 138 Z',
        },
        ...moved(
          FREY_TOWERS,
          'translate(96 152) scale(0.55 0.3) translate(-80 -83)',
        ),
        { d: 'M112 142 l4 -3 M114 154 l4 -3', role: 'ambient' },
        { d: 'M8 174 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'walder-rivers': [
    // The shield fallen flat on its back, the bend still across it: Arya
    // kills him with Lothar in "The Winds of Winter" (episode 60), the
    // episode that first names him. The books leave him alive; chapter 344
    // only orders it. How he dies is not drawn.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved([...HEATER_SHIELD.slice(0, 1), ...BASTARD_ARMS], HEATER_FLAT),
        ...HEATER_FLAT_RIM,
      ],
    },
  ],
  'ryman-frey': [
    // The flagon and the cup both on their sides, the cup empty, its rim
    // the accent: outlaws hang him near Fairmarket on his way back to the
    // Twins, as Edwyn tells Jaime in Jaime VII of A Feast for Crows
    // (chapter 270). The record is the books' alone; episode 58 only
    // orders it. How he dies is not drawn.
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        ...moved(FLAGON, 'translate(30 22) scale(0.8) rotate(-90 56 150)'),
        ...moved(
          [...WINE_CUP, { d: CUP_RIM, role: 'accent' }],
          'translate(40 -8) rotate(-90 112 150)',
        ),
        { d: 'M6 160 H154', role: 'ambient', dashed: true },
      ],
    },
  ],
  'qyburn': [
    // The peg empty and the robe fallen in a heap on the floor, its frayed
    // hem out to one side, a sleeve to the other, the bare collar still the
    // accent: he dies in the fall of King's Landing in "The Bells" (episode
    // 72). The show's alone (the books leave him alive); chapter 344, their
    // last, only orders it. How he dies is not drawn.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        ROBE_PEG,
        {
          d: 'M20 150 L24 142 L30 148 L34 140 L40 146 Q48 116 72 118 Q86 108 100 120 Q118 118 126 134 Q140 138 142 150 Z',
        },
        {
          d: 'M48 128 Q54 138 52 150 M72 118 Q80 132 76 150 M100 120 Q98 136 104 150',
          role: 'soft',
        },
        {
          d: 'M126 134 Q138 124 148 128 L146 136 Q138 134 134 140',
          role: 'soft',
        },
        { d: 'M60 126 Q72 136 86 124', role: 'accent' },
        { d: 'M110 132 l5 -3 M116 142 l5 -3 M126 146 l5 -3', role: 'ambient' },
        { d: 'M8 152 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'nimble-dick': [
    // A grave mound beneath a weirwood, two gold dragons on the earth:
    // Shagwell kills him at the Whispers, and Brienne has Shagwell dig his
    // grave beneath a weirwood and tosses two gold dragons into it, the
    // reward she promised, in Brienne IV (chapter 246; A Wiki of Ice and
    // Fire, Dick Crabb, citing Chapter 20). Episode 43 only orders it, as
    // it orders his status. How he dies is not drawn. The coins are the
    // accent; the weirwood's pale bark is not hatched.
    {
      episode: 43,
      chapter: 246,
      value: [
        { d: 'M18 150 Q34 124 72 122 Q108 124 122 150' },
        {
          d: 'M34 140 Q52 132 72 132 M88 134 l6 -3 M100 140 l6 -3',
          role: 'ambient',
        },
        { d: 'M126 150 Q122 104 128 46 M144 150 Q138 104 142 48' },
        {
          d: 'M130 74 Q104 58 70 58 M134 56 Q118 38 100 32 M142 58 Q150 44 152 36',
          role: 'soft',
        },
        {
          d: 'M70 58 q-4 -7 -10 -6 q2 6 10 6 M70 58 q2 -8 -2 -12 q-4 5 2 12 M84 61 q-4 -7 -10 -6 q2 6 10 6 M84 61 q2 -8 -2 -12 q-4 5 2 12 M100 32 q-4 -7 -10 -6 q2 6 10 6 M100 32 q2 -8 -2 -12 q-4 5 2 12 M116 62 q-4 -7 -10 -6 q2 6 10 6 M116 62 q2 -8 -2 -12 q-4 5 2 12 M152 36 q-4 -7 -10 -6 q2 6 10 6 M152 36 q2 -8 -2 -12 q-4 5 2 12',
          role: 'soft',
        },
        {
          d: `${ellipse(64, 121, 8, 3.5)} M76 122 a7 7 0 1 1 0.1 0`,
          role: 'accent',
        },
        { d: 'M10 150 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
}
