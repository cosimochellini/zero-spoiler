import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

import { THRONE_BLADES } from './seasons'

/**
 * A small gold lion sitting side on, facing right, as the crown carries it on
 * its band: a scalloped mane, back, forelegs and tail, with no face.
 */
const CROWN_LION =
  'M48 138 Q47 130 52 128 L56 127 q-3 -3 0 -6 q0 -4 4 -3 q3 -3 6 0 q4 1 2 5 q2 4 -2 5 q-1 3 -4 3 L63 138 M58 132 V138 M48 134 Q42 132 44 125 q1 -2 2 0'

/** The band of Cersei Lannister's crown: its two sides and its lower rim. */
const CROWN_BAND: Stroke = { d: 'M34 112 V134 Q80 150 126 134 V112' }

/**
 * Cersei Lannister: a slim gold queen's crown in 3/4, its three points
 * tipped with beads and two small lions facing each other on the band, for
 * the queen who comes north with the court in episode 1 and in Eddard I
 * (chapter 5); the owner's pick (#1286). The far side of the band is
 * hatched; the accent is the left lion, and its mirror is soft.
 */
const CROWN: Stroke[] = [
  CROWN_BAND,
  { d: 'M34 112 Q80 119 126 112' },
  {
    d: 'M47 108 L56 106 M66 105 L74 104 M86 104 L94 105 M104 106 L113 108',
    role: 'soft',
  },
  {
    d: 'M34 112 L30 79 Q49 120 57 77 Q70 117 80 54 Q90 117 103 77 Q111 120 130 79 L126 112',
  },
  {
    d: 'M42 110 Q53 115 58 98 Q65 114 72 109 M88 109 Q95 114 102 98 Q107 115 118 110',
    role: 'soft',
  },
  { d: 'M80 87 L86 103 L80 114 L74 103 Z' },
  { d: 'M38 93 L45 71 L50 98 M110 98 L115 71 L122 93', role: 'soft' },
  { d: `${circle(80, 50, 4)} ${circle(57, 74, 3)} ${circle(103, 74, 3)}` },
  { d: CROWN_LION, role: 'accent' },
  { d: CROWN_LION, role: 'soft', transform: 'translate(160 0) scale(-1 1)' },
  { d: ellipse(80, 131, 5, 7), role: 'soft' },
  { d: 'M116 119 l6 -3 M116 127 l6 -3 M115 135 l6 -3', role: 'ambient' },
]

/** The crown on the table: Cersei Lannister's first drawing. */
const STANDING_CROWN: Stroke[] = [
  ...moved(CROWN, 'translate(-26 -38) scale(1.32)'),
  shadow(80, 159, 61),
]

/** The legs of the bench Jaime Lannister's cloak lies on. */
const BENCH_LEGS: Stroke = { d: 'M30 110 V150 M116 110 V150 M130 101 V140' }

/** The hatching on the far end of that bench. */
const BENCH_HATCH: Stroke = {
  d: 'M122 104 l6 -3 M122 111 l6 -3 M122 118 l6 -3',
  role: 'ambient',
}

/**
 * Jaime Lannister: the white cloak of the Kingsguard thrown over a bench,
 * the sworn brother's cloak he wears from episode 1 and Eddard I (chapter
 * 5). White, so nothing on it is hatched; the bench's far end is. The
 * accent is the plain clasp at its shoulder.
 */
const WHITE_CLOAK: Stroke[] = [
  { d: 'M47 88 H44 L22 102 H43 M110 102 H116 L138 88 H106' },
  { d: 'M22 102 V110 H40 M113 110 H116 L138 96 V88' },
  { d: 'M30 110 V150 M116 110 V121 M130 101 V136' },
  {
    d: 'M47 88 Q46 69 61 54 L88 37 Q100 39 110 51 L106 88 Q114 125 130 140 Q116 154 99 147 Q85 161 66 150 Q54 153 38 144 Q49 124 43 102 Z',
  },
  {
    d: 'M50 71 Q74 86 110 51 M48 83 Q76 99 108 66 M51 98 Q84 111 106 83 M80 49 L91 43',
    role: 'soft',
  },
  {
    d: 'M59 102 Q63 124 51 142 M75 106 Q76 128 66 150 M87 103 Q92 139 99 147 M101 98 Q104 123 119 141',
    role: 'soft',
  },
  {
    d: `${circle(72, 59, 10)} ${circle(72, 59, 5)} M82 59 L101 45`,
    role: 'accent',
  },
  BENCH_HATCH,
  shadow(80, 159, 55),
]

/** The rim of Tywin Lannister's tankard. */
const TANKARD_RIM = ellipse(70, 45, 37, 13)

/**
 * Tywin Lannister: a pewter tankard of ale on a plank table, the owner's
 * pick (#1051). The book has him drink ale with Kevan in Tyrion VII (chapter
 * 57); the show is not confirmed. The far side is hatched; the accent is the
 * ale.
 */
const TANKARD: Stroke[] = [
  { d: TANKARD_RIM },
  { d: 'M38 49 Q69 31 102 49 Q71 65 38 49 Z', role: 'accent' },
  { d: 'M33 45 L28 119 C28 141 112 141 112 119 L107 45' },
  {
    d: 'M33 58 C44 74 97 74 108 58 M30 108 C42 124 98 124 111 108 M29 116 C43 132 95 132 112 116',
    role: 'soft',
  },
  { d: 'M108 60 C159 40 158 111 112 114' },
  { d: 'M109 72 C143 56 141 97 111 103', role: 'soft' },
  {
    d: 'M85 78 l16 -8 M87 88 l15 -8 M88 98 l15 -8 M88 108 l16 -8',
    role: 'ambient',
  },
  { d: 'M14 136 H146 V150 H14 Z' },
  { d: 'M52 136 V150 M112 136 V150', role: 'soft' },
  shadow(80, 158, 60),
]

/**
 * Joffrey Baratheon: a stag, the animal of the house he is the heir of,
 * side on with no eye or mouth. Nothing of his own reads at his threshold
 * in both media, so the animal stands in. The accent is the antlers.
 * Mandon Moore's banner in `court.ts` carries it.
 */
export const STAG: Stroke[] = [
  {
    d: 'M66 56 Q59 52 51 54 L46 65 L26 72 L29 82 Q42 85 53 78 L52 94 L47 105 L54 103 Q57 116 71 119 Q85 120 95 114 Q112 111 120 120',
  },
  {
    d: 'M66 56 C76 72 70 91 96 89 Q114 85 126 91 Q136 97 130 116 L139 130 L134 151 H126 L131 133 L115 120 Q106 111 111 101',
  },
  {
    d: 'M68 118 L62 133 L64 151 H56 L54 130 L59 114 M78 120 L86 139 L84 151 H77 L78 141 L69 129 L69 119 M108 115 L102 132 L107 151 H99 L94 132 L97 115',
  },
  {
    d: 'M51 54 Q24 40 22 17 M33 40 L16 36 L11 28 M27 32 L34 16 M66 56 Q99 40 104 12 M86 42 Q106 43 118 28 M96 31 L89 14 M77 48 L76 29 M42 47 L45 33',
    role: 'accent',
  },
  { d: 'M66 59 Q80 52 87 57 Q78 68 70 66' },
  { d: 'M126 91 L141 83 Q141 95 133 99' },
  { d: 'M62 75 Q64 95 79 102 M65 99 Q78 104 73 115', role: 'soft' },
  { d: 'M85 99 l10 -5 M90 105 l12 -6 M100 107 l7 -4', role: 'ambient' },
  shadow(93, 157, 49),
]

/**
 * Myrcella Baratheon: a silk hair ribbon tied in a bow, for the girl who
 * comes to Winterfell with the court in episode 1 and in Jon I (chapter 6).
 * The far side of each loop is hatched; the accent is the gold thread that
 * runs through the silk.
 */
const RIBBON: Stroke[] = [
  { d: 'M72 80 Q48 50 28 62 Q18 82 32 100 Q54 106 72 92' },
  { d: 'M88 80 Q112 50 132 62 Q142 82 128 100 Q106 106 88 92' },
  { d: 'M72 78 Q80 74 88 78 Q92 86 88 94 Q80 98 72 94 Q68 86 72 78' },
  { d: 'M74 96 Q66 122 44 146 L58 144 L64 154 Q82 126 82 97' },
  { d: 'M86 96 Q98 122 118 142 L104 142 L100 152 Q84 126 82 97', role: 'soft' },
  { d: 'M34 82 Q52 74 70 86 M126 82 Q108 74 90 86', role: 'accent' },
  { d: 'M40 66 Q36 82 42 98 M120 66 Q124 82 118 98', role: 'soft' },
  { d: 'M52 64 l6 -3 M58 74 l6 -3 M102 62 l6 3 M96 72 l6 3', role: 'ambient' },
  shadow(80, 158, 40),
]

/** The dome of Tommen Baratheon's applecake. */
const APPLECAKE_TOP: Stroke = {
  d: 'M23 119 Q16 61 63 58 Q105 58 100 120 Q63 137 23 119',
}

/**
 * Tommen Baratheon: an applecake on a plate with an apple beside it, for the plump boy who comes
 * north with the court in episode 1 and in Jon I (chapter 6). The book
 * gives him his sweet tooth later; the owner rules the cake his first
 * drawing in both media (#1051). The accent is the glaze.
 */
const APPLECAKE: Stroke[] = [
  { d: 'M23 108 Q-10 120 31 135 Q85 152 139 133 Q163 122 139 112' },
  { d: 'M12 124 Q22 155 79 154 Q138 154 149 124' },
  APPLECAKE_TOP,
  {
    d: 'M23 90 Q31 105 39 97 C46 121 56 98 61 104 Q73 119 80 99 Q94 110 99 89',
    role: 'accent',
  },
  { d: 'M38 81 Q59 58 82 77 M38 109 L40 123 M90 110 L89 123', role: 'soft' },
  {
    d: 'M109 116 C94 93 105 77 124 86 C153 72 153 113 133 123 Q117 128 109 116 Z',
  },
  {
    d: 'M124 86 Q119 73 127 61 M124 75 Q136 57 147 68 Q139 79 124 75',
    role: 'soft',
  },
  { d: 'M129 114 l10 -7 M134 100 l7 -5 M80 88 l10 -6', role: 'ambient' },
  { d: 'M31 132 Q84 146 136 129', role: 'soft' },
  shadow(80, 164, 58),
]

/**
 * A great horn, its mouth up and its tip curling down. The accent is the
 * band under the rim. Robert Baratheon's first drawing and his death share
 * it.
 */
const HORN: Stroke[] = [
  { d: ellipse(101, 38, 34, 13) },
  { d: ellipse(101, 38, 27, 7), role: 'soft' },
  { d: 'M67 38 C72 96 29 122 13 107 Q8 122 29 127 Q120 135 135 38' },
  { d: 'M68 52 Q99 75 133 52 L131 63 Q98 85 67 63 Z', role: 'accent' },
  {
    d: 'M63 81 Q83 102 118 92 M52 99 Q66 117 94 114 M34 111 Q39 125 52 126',
    role: 'soft',
  },
  { d: 'M107 81 l16 -9 M103 89 l15 -8 M89 107 l15 -9', role: 'ambient' },
]

/**
 * Robert Baratheon: a drinking horn on its iron stand, for the king who
 * drinks at the feast in episode 1 and in Jon I (chapter 6).
 */
const STANDING_HORN: Stroke[] = [
  ...HORN,
  {
    d: 'M62 125 L46 150 H125 L99 109 M67 122 L64 141 H107 L93 113',
    role: 'soft',
  },
  shadow(82, 154, 40),
]

/**
 * A pale wooden hilt, the guard and the wrap of the grip, stood in a block
 * with the blade above it. The accent is the wrap. Syrio Forel's first
 * drawing and his stage share it.
 */
const PRACTICE_HILT: Stroke[] = [
  { d: 'M50 150 V136 L60 128 H100 L110 136 V150 Z M50 136 H110' },
  { d: 'M75 128 V106 H85 V128' },
  { d: 'M75 112 L85 116 M75 119 L85 123', role: 'accent' },
  { d: 'M60 106 H100 V100 H60 Z' },
  { d: 'M96 142 l6 -3 M88 146 l6 -3', role: 'ambient' },
]

/**
 * Syrio Forel: one wooden sword held point up in a block, the blade Arya
 * learns on from episode 3 and Arya II (chapter 23). The soft line down
 * the blade is the grain.
 */
const PRACTICE_SWORD: Stroke[] = [
  ...PRACTICE_HILT,
  { d: 'M74 100 V30 L80 20 L86 30 V100' },
  { d: 'M80 28 V96', role: 'soft' },
  shadow(80, 153, 38),
]

/**
 * A leather glove, palm down, its little finger in the accent: Petyr
 * Baelish's, for the name he goes by in both media. His every drawing
 * keeps it.
 */
export const GLOVE: Stroke[] = [
  { d: 'M50 98 Q46 80 45 70 Q45 61 51 61 Q57 61 58 69 L61 92', role: 'accent' },
  { d: 'M61 92 L61 52 Q62 44 68 44 Q74 44 75 52 L77 88' },
  { d: 'M77 88 V40 Q78 32 84 32 Q90 32 91 40 L92 88' },
  { d: 'M92 88 L95 50 Q96 42 102 43 Q108 44 107 52 L104 98' },
  { d: 'M104 98 L120 86 Q126 82 130 87 Q133 92 128 97 L106 122' },
  { d: 'M50 98 Q52 116 58 126' },
  { d: 'M58 126 Q80 134 106 122 L112 146 Q82 156 50 148 Z' },
  { d: 'M60 132 Q82 140 106 130', role: 'soft' },
  {
    d: 'M61 92 L66 104 M77 88 V104 M92 88 L88 104 M65 70 H72 M81 63 H87 M98 71 H104',
    role: 'soft',
  },
  { d: 'M61 110 Q77 121 97 108 M65 118 Q79 126 91 119', role: 'soft' },
  { d: 'M96 136 l8 -4 M98 144 l8 -4', role: 'ambient' },
]

/**
 * The catspaw's dagger stood on its point: a round pommel, the grip, a
 * curved guard and the blade of Valyrian steel with its ripple. The grip's
 * wrap is left to each drawing, which says whether it carries the accent.
 */
const DAGGER: Stroke[] = [
  { d: circle(130, 66, 4) },
  { d: 'M127 70 H133 V88 H127 Z' },
  { d: 'M119 88 Q130 85 141 88 V92 Q130 89 119 92 Z' },
  { d: 'M124 92 Q119 125 130 150 Q138 133 136 92 Z' },
  { d: 'M130 95 q-2 5 0 10 t0 10 t0 10 t0 10', role: 'soft' },
]

/** The dagger's wrapped grip. */
const DAGGER_WRAP = 'M127 75 L133 78 M127 81 L133 84'

/**
 * Petyr Baelish: the glove, and the dagger beside it, the one he looks
 * over and claims as his own when Catelyn shows it to him in "Lord Snow"
 * (episode 3) and in Catelyn IV (chapter 19), the scenes he is first named
 * in. The owner keeps the glove and adds the dagger (#1287).
 */
const GLOVE_DAGGER: Stroke[] = [
  ...moved(GLOVE, 'translate(-26 0)'),
  ...moved(
    [...DAGGER, { d: DAGGER_WRAP, role: 'soft' }],
    'translate(133 150) rotate(-9) scale(1.36) translate(-130 -150)',
  ),
  shadow(80, 155, 50),
]

/**
 * Renly Baratheon: a silk cloak falling from its round clasp to the floor,
 * for the king's youngest brother, who rides into the story richly dressed
 * in episode 3 and in Sansa I (chapter 16). The accent is the clasp.
 */
const FOLDED_CLOAK: Stroke[] = [
  {
    d: 'M64 46 Q32 42 27 81 Q36 109 10 140 Q29 157 55 146 Q87 163 112 146 Q135 151 151 133 Q122 118 119 83 Q116 43 94 46',
  },
  { d: `${circle(79, 50, 14)} ${circle(79, 50, 7)}`, role: 'accent' },
  { d: 'M35 58 Q42 80 71 59 M88 59 Q109 83 114 63' },
  { d: 'M28 75 Q49 97 70 68 M90 67 Q107 96 119 82', role: 'soft' },
  {
    d: 'M43 90 Q42 124 25 139 M67 80 Q50 118 55 146 M79 65 Q92 109 79 149 M96 90 Q110 123 112 146',
    role: 'soft',
  },
  { d: 'M40 35 H119 M54 35 L63 47 M102 35 L95 46' },
  { d: 'M108 102 l9 -5 M113 113 l7 -4 M118 125 l9 -5', role: 'ambient' },
  shadow(80, 161, 58),
]

/**
 * Renly's crown at the origin, a gold band in 3/4 with its far rim
 * lighter and golden antlers rising from it, as both media give it.
 */
const ANTLER_CROWN: Stroke[] = [
  { d: 'M-18 -4 Q0 2 18 -4 V2 Q0 8 -18 2 Z' },
  { d: 'M-18 -4 Q0 -10 18 -4', role: 'soft' },
  {
    d: 'M-10 -6 Q-14 -14 -12 -24 M-12 -16 L-18 -20 M-13 -21 L-8 -26 M10 -6 Q14 -14 12 -24 M12 -16 L18 -20 M13 -21 L8 -26',
  },
  { d: 'M0 -7 V-14', role: 'soft' },
]

/**
 * Lysa Arryn: a falcon, the animal of her house, perched side on with its
 * wings folded and no eye. Nothing of her own reads at her threshold in
 * both media, so the animal stands in. The accent is one wing feather.
 */
const FALCON: Stroke[] = [
  {
    d: 'M60 42 Q68 30 82 34 Q92 40 92 54 Q108 76 112 102 Q114 116 128 140 L110 138 L104 122',
  },
  {
    d: 'M60 42 Q48 44 46 56 Q52 50 60 52 Q56 72 60 92 Q66 112 86 118 L104 122',
  },
  { d: 'M78 58 Q98 76 104 116 Q84 104 76 84 Q72 72 78 58', role: 'soft' },
  { d: 'M84 72 Q96 88 99 106', role: 'accent' },
  {
    d: 'M72 116 Q70 124 64 128 M72 116 Q74 124 72 130 M86 118 Q86 126 82 130 M86 118 Q90 126 90 130',
    role: 'soft',
  },
  { d: 'M34 150 L46 134 L70 130 H94 L108 150', role: 'soft' },
  { d: 'M100 64 l6 -3 M106 76 l6 -3 M110 90 l6 -3', role: 'ambient' },
  shadow(72, 153, 42),
]

/**
 * Robin Arryn: a cloth doll sitting slumped, blank where a face would be,
 * the doll he grasps in Catelyn VI (chapter 35). The show does not confirm
 * it; the owner rules it his drawing (#1051). The accent is the sash.
 */
const DOLL: Stroke[] = [
  { d: circle(80, 46, 19) },
  {
    d: 'M64 36 Q80 24 96 36 M62 46 Q60 38 66 32 M98 46 Q100 38 94 32',
    role: 'soft',
  },
  { d: 'M68 64 Q60 86 62 112 H98 Q100 86 92 64' },
  { d: 'M66 72 Q46 82 38 104 Q36 112 44 112 Q50 110 52 102 Q58 92 64 88' },
  {
    d: 'M94 72 Q114 82 122 104 Q124 112 116 112 Q110 110 108 102 Q102 92 96 88',
  },
  { d: 'M64 112 Q48 124 40 142 Q38 150 48 150 Q58 146 62 136 L72 122' },
  { d: 'M96 112 Q112 124 120 142 Q122 150 112 150 Q102 146 98 136 L88 122' },
  { d: 'M66 70 L96 104 M60 90 L92 66', role: 'accent' },
  { d: 'M72 112 V118 M88 112 V118', role: 'soft' },
  shadow(80, 154, 46),
]

/**
 * A longsword below its pommel: the wrapped grip (the accent), a plain guard
 * and a bare blade.
 */
const SWORD_BELOW_POMMEL: Stroke[] = [
  { d: 'M73 27 H87 L86 53 H74 Z' },
  { d: 'M74 30 L86 37 L74 44 L86 51 M74 38 L86 45', role: 'accent' },
  { d: 'M43 46 L64 53 H96 L117 46 L114 57 L93 63 H67 L46 57 Z' },
  { d: 'M67 63 L71 128 L80 150 L89 128 L93 63' },
  { d: 'M80 63 L76 77 L80 136 L84 77 Z', role: 'soft' },
  {
    d: 'M85 84 l6 -5 M85 96 l5 -4 M85 108 l5 -4 M84 121 l5 -4',
    role: 'ambient',
  },
]

/**
 * A longsword, the wrapped grip, a plain guard and a bare blade.
 */
const LONGSWORD: Stroke[] = [{ d: circle(80, 20, 7) }, ...SWORD_BELOW_POMMEL]

/** Bronn's planted sword's ground and shadow, the same in every stage. */
const SWORD_GROUND: Stroke[] = [
  {
    d: 'M25 151 H135 M76 150 L57 140 L51 146 M84 150 L99 142 L112 146',
    role: 'soft',
  },
  shadow(84, 158, 34),
]

/** The slant Bronn's sword stands at, pivoted on its point. */
const PLANTED = 'rotate(24 80 150)'

/**
 * Bronn: a bare longsword planted point down in the ground at a slant, for
 * the sellsword who joins Catelyn's party in episode 4 and in Tyrion IV
 * (chapter 32). No whetstone: the show never gives him one (owner, #1286).
 * The accent is the leather of the grip.
 */
const PLANTED_SWORD: Stroke[] = [...moved(LONGSWORD, PLANTED), ...SWORD_GROUND]

/**
 * A plain sword's hilt, the grip wrapped in white leather: the accent.
 * Barristan Selmy's sword in its scabbard and his broken blade share it.
 */
const WHITE_HILT: Stroke[] = [
  { d: 'M70 24 L76 14 H84 L90 24 L85 31 H75 Z' },
  { d: 'M74 31 H86 V53 H74 Z' },
  { d: 'M74 33 L86 40 L74 46 L86 52', role: 'accent' },
  { d: 'M47 49 Q80 58 113 49 L108 60 Q80 65 52 60 Z' },
  { d: circle(80, 23, 4), role: 'soft' },
]

/**
 * The same sword in its scabbard. Barristan Selmy's first drawing and his
 * stage share it, and so does Arstan Whitebeard's stage in `essos.ts`.
 */
export const SCABBARDED_SWORD: Stroke[] = [
  ...WHITE_HILT,
  { d: 'M68 62 L70 143 L80 152 L90 143 L92 62' },
  {
    d: 'M68 72 H92 M68 78 H92 M70 132 H90 M70 138 H90 M77 81 V129',
    role: 'soft',
  },
  {
    d: 'M82 91 l8 -5 M82 102 l8 -5 M82 113 l8 -5 M82 124 l8 -5',
    role: 'ambient',
  },
]

/**
 * Barristan Selmy: his sword laid across a low rack, for the old Lord
 * Commander of the Kingsguard, who rides in with the king in episode 3 and
 * in Sansa I (chapter 16).
 */
const RACKED_SWORD: Stroke[] = [
  ...moved(SCABBARDED_SWORD, 'translate(0 -7) rotate(-90 80 85)'),
  {
    d: 'M65 90 V107 M65 117 V135 L52 150 H85 L75 135 V117 M75 107 V90 M117 89 V107 M117 117 V135 L105 150 H138 L127 135 V117 M127 107 V89',
  },
  { d: 'M61 107 H131 V117 H61 Z' },
  { d: 'M60 97 Q70 107 80 97 M112 97 Q122 107 132 97', role: 'soft' },
  { d: 'M120 126 l6 -4 M120 133 l6 -4', role: 'ambient' },
  shadow(92, 159, 57),
]

/**
 * Shae: a tent's flap tied back with a lamp hanging inside, the tent she
 * comes to at the Lannister camp in episode 9 and in Tyrion VIII (chapter
 * 63). The dark inside is hatched; the accent is the cord on the flap.
 */
const TENT: Stroke[] = [
  { d: 'M80 25 Q59 71 10 107 L18 150 H142 L150 107 Q103 72 80 25 V13' },
  { d: 'M80 25 Q62 83 40 95 Q52 123 34 150' },
  { d: 'M80 25 Q94 85 119 92 Q111 119 126 150' },
  {
    d: 'M110 83 Q117 98 134 90 L133 99 Q111 105 108 92 Z M117 100 L104 122 M122 102 L131 122',
    role: 'accent',
  },
  { d: 'M80 43 V74', role: 'soft' },
  { d: 'M66 82 L80 74 L94 82 L90 106 H70 Z M67 84 H93 M80 90 V100' },
  {
    d: 'M50 114 l11 -6 M50 126 l14 -7 M49 138 l16 -8 M85 130 l16 -9 M85 141 l19 -9',
    role: 'ambient',
  },
  {
    d: 'M10 107 L44 103 M121 103 L150 107 M23 114 L26 140 M138 115 L135 142',
    role: 'soft',
  },
  shadow(80, 159, 60),
]

/**
 * Walder Frey: an old man's walking stick left against a chair, for the
 * lord of the Crossing, old and bent, in episode 9 and in Catelyn IX
 * (chapter 60). The accent is the stick's crook.
 */
const WALKING_STICK: Stroke[] = [
  {
    d: 'M47 96 L70 78 H140 L116 96 Z M47 96 V107 H116 L140 88 V78 M116 96 V107',
  },
  {
    d: 'M50 107 V150 H60 L62 107 M102 107 L106 150 H116 V107 M133 92 V135 H141 V88',
  },
  { d: 'M70 78 V29 Q106 12 140 29 V78' },
  { d: 'M70 43 Q106 25 140 43 M78 75 V40 M132 75 V40' },
  {
    d: 'M91 36 V78 M119 36 V78 M105 33 L97 55 L105 77 L113 55 Z',
    role: 'soft',
  },
  { d: 'M61 123 H104 V131 H61 M65 90 H113 L125 83', role: 'soft' },
  { d: 'M18 150 L33 66 M26 150 L41 68 M18 150 H26' },
  {
    d: 'M33 66 C39 35 71 41 61 64 Q53 78 45 63 Q56 65 52 54 Q44 51 41 68',
    role: 'accent',
  },
  { d: 'M123 53 l7 -5 M123 64 l7 -5 M123 74 l7 -5', role: 'ambient' },
  shadow(80, 160, 63),
]

/** The little bird's folded wing, which carries Martha's accent. */
const LITTLE_WING: Stroke = { d: 'M65 64 C70 40 96 70 113 88 Q78 89 65 64 Z' }

/**
 * A songbird side on, with no eye: one of Varys's little birds. His
 * drawings, Ros's stage and Martha's drawing share it.
 */
const LITTLE_BIRD: Stroke[] = [
  {
    d: 'M39 54 C42 28 76 19 88 47 Q96 64 115 78 L140 101 L112 94 Q90 105 67 95 Q41 84 44 62 Z',
  },
  { d: 'M39 54 L18 55 L44 62' },
  { d: 'M112 94 L137 113 L133 101' },
  LITTLE_WING,
  { d: 'M73 63 Q84 76 102 80 M71 72 Q76 82 92 87', role: 'soft' },
  {
    d: 'M68 96 L65 106 L59 110 M65 106 L72 110 M87 99 L84 106 L91 110 M84 106 L79 110',
  },
  { d: 'M49 68 l8 -4 M53 77 l8 -4 M60 85 l7 -4', role: 'ambient' },
]

/**
 * The canopy bed's frame and its rumpled sheet, without the curtains. Ros's
 * first drawing, her stage and her death share it.
 */
const BED_FRAME: Stroke[] = [
  { d: 'M24 46 H108 L134 30 H50 Z' },
  { d: 'M24 46 V150 M108 46 V150 M134 30 V130' },
  { d: 'M24 112 H108 L134 94 H50 L24 112' },
  { d: 'M24 128 H108 L134 110', role: 'soft' },
  { d: 'M50 94 V30', role: 'soft' },
  {
    d: 'M42 106 Q56 96 72 106 Q84 112 92 100 M58 110 Q70 100 84 98',
    role: 'soft',
  },
  { d: 'M112 106 l8 -5 M114 118 l8 -5', role: 'ambient' },
  shadow(78, 154, 56),
]

/**
 * Ros: a bed with its curtains tied back and its sheet rumpled, in the
 * brothel where the show keeps her, named in episode 4. The record is the
 * show's alone. The accent is the curtain.
 */
const CURTAINED_BED: Stroke[] = [
  ...BED_FRAME,
  { d: 'M30 46 Q36 76 28 96 M62 46 Q58 76 30 96', role: 'accent' },
  { d: 'M102 46 Q96 76 104 96 M74 46 Q78 74 102 96', role: 'soft' },
]

/**
 * Ilyn Payne: a mail hauberk on a stand, rusted and left open at the neck,
 * for the King's Justice, who rides in with the court in episode 2 and in
 * Sansa I (chapter 16). No sword, which would tell what he does in episode
 * 9. The rings are hatched; the accent is the leather strap at the shoulder.
 */
const HAUBERK: Stroke[] = [
  {
    d: 'M64 46 Q44 50 30 66 L22 118 L40 122 L50 84 V136 q5 5 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 V84 L120 122 L138 118 L130 66 Q116 50 96 46',
  },
  { d: 'M64 46 Q80 58 96 46' },
  { d: 'M80 52 V30 M72 30 H88', role: 'soft' },
  { d: 'M64 46 Q70 70 104 96', role: 'accent' },
  {
    d: 'M56 96 q4 4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 M56 110 q4 4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 M56 124 q4 4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0',
    role: 'ambient',
  },
  {
    d: 'M36 72 q3 3 6 0 M32 88 q3 3 6 0 M28 104 q3 3 6 0 M118 72 q3 3 6 0 M122 88 q3 3 6 0 M126 104 q3 3 6 0',
    role: 'ambient',
  },
  { d: 'M80 141 V150 M58 150 H102' },
  shadow(80, 154, 34),
]

/** The perch's crossbar and the ring on its post, the accent. */
const PERCH_BAR: Stroke[] = [
  { d: 'M36 110 H114 M36 106 V114 M114 106 V114' },
  { d: ellipse(80, 126, 9, 3.5), role: 'accent' },
]

/**
 * Varys: a songbird on a perch, one of the little birds he speaks of from
 * episode 3 and Catelyn IV (chapter 19). No eye. The accent is the ring on
 * the post.
 */
const SONGBIRD: Stroke[] = [
  ...LITTLE_BIRD,
  ...PERCH_BAR,
  { d: 'M78 112 V146 M82 112 V146' },
  { d: ellipse(80, 149, 24, 6) },
  shadow(80, 158, 26),
]

/**
 * The perch's post carved with a disc of the three-headed dragon, the sigil
 * of House Targaryen, under the songbird, the rim in the accent: Varys's stage once he says whom he
 * serves, in each medium.
 */
const TARGARYEN_PERCH: Stroke[] = [
  ...moved(LITTLE_BIRD, 'translate(6 -7) scale(0.9)'),
  { d: 'M30 92 H110 M30 87 V97 M110 87 V97' },
  { d: 'M75 93 V105 M85 93 V105 M75 148 V156 M85 148 V156' },
  { d: circle(80, 127, 22), role: 'accent' },
  { d: 'M78 140 Q65 137 68 123 L63 120 L69 117 L74 121 Q69 130 77 133' },
  { d: 'M80 134 Q84 123 76 116 L73 114 L81 110 Q90 115 86 130' },
  { d: 'M86 134 Q95 129 90 121 L96 117 L98 125 L96 124 Q97 137 82 141' },
  { d: ellipse(80, 159, 30, 5), role: 'soft' },
  shadow(80, 169, 32),
]

/**
 * Martha (#2651): Varys's songbird, smaller and turned the other way,
 * perched on a bare winter branch with snow lying along it and falling.
 * She is one of his little birds, a girl from Winterfell who works in the
 * kitchens and reports to him on Dragonstone in "The Bells" (episode 72),
 * where the record opens (Game of Thrones Wiki, Martha). The story gives
 * her no object of her own, so the bird stands in, as it does on Ros's
 * bed, and the winter branch for the North she comes from. The branch,
 * its twigs and the snow are drawn by eye; no frame viewed. The show's
 * alone. The accent is the bird's wing.
 */
const WINTER_BRANCH: Stroke[] = [
  ...moved(
    LITTLE_BIRD.map((stroke) => {
      return stroke === LITTLE_WING ? { ...stroke, role: 'accent' } : stroke
    }),
    'translate(136 44) scale(-0.66 0.66)',
  ),
  {
    d: 'M8 104 L48 110.7 M55 111.8 L80 116 Q112 122 146 140 M8 112 Q42 118 78 124 Q108 130 142 146 L146 140',
  },
  { d: 'M8 104 Q4 108 8 112', role: 'soft' },
  {
    d: 'M40 109 Q32 92 20 86 M112 124 Q122 112 136 110 M120 128 Q124 136 118 146',
    role: 'soft',
  },
  {
    d: 'M22 105 q7 -6 14 -1 M96 118 q7 -5 14 0 M124 130 q5 -4 10 0',
    role: 'ambient',
  },
  {
    d: dots([
      [30, 40],
      [130, 26],
      [146, 72],
      [22, 70],
      [40, 146],
      [80, 158],
      [104, 150],
    ]),
    role: 'ambient',
  },
]

/**
 * Pycelle: the Grand Maester's heavy chain, two rows of links hung on a
 * stand, for the old man who sits on the small council from episode 3 and
 * Eddard IV (chapter 21). Wider than Luwin's, and hung rather than laid.
 * The accent is one link.
 */
const GRAND_CHAIN: Stroke[] = [
  { d: 'M42 42 Q80 30 118 42 M80 36 V24' },
  { d: 'M80 36 V62 M80 118 V146' },
  {
    d: `${ellipse(46, 50, 5, 4)} ${ellipse(44, 62, 5, 4)} ${ellipse(45, 74, 5, 4)} ${ellipse(50, 86, 5, 4)} ${ellipse(58, 97, 5, 4)} ${ellipse(68, 105, 5, 4)} ${ellipse(92, 105, 5, 4)} ${ellipse(102, 97, 5, 4)} ${ellipse(110, 86, 5, 4)} ${ellipse(115, 74, 5, 4)} ${ellipse(116, 62, 5, 4)} ${ellipse(114, 50, 5, 4)}`,
  },
  { d: ellipse(80, 108, 7, 5), role: 'accent' },
  {
    d: `${ellipse(60, 50, 4, 3)} ${ellipse(59, 60, 4, 3)} ${ellipse(62, 70, 4, 3)} ${ellipse(70, 78, 4, 3)} ${ellipse(90, 78, 4, 3)} ${ellipse(98, 70, 4, 3)} ${ellipse(101, 60, 4, 3)} ${ellipse(100, 50, 4, 3)}`,
    role: 'soft',
  },
  { d: ellipse(80, 82, 5, 3.5), role: 'soft' },
  { d: 'M112 88 l5 -3 M104 100 l5 -3', role: 'ambient' },
  { d: ellipse(80, 149, 26, 6) },
  shadow(80, 158, 28),
]

/**
 * The Hound's dog's-head helm side on, with no eye or teeth. The steel's
 * far side is hatched; the accent is the snout.
 */
export const HOUND_HELM: Stroke[] = [
  {
    d: 'M48 68 L56 53 Q65 44 80 41 L75 21 L98 39 L123 26 L119 51 Q145 75 126 121',
  },
  {
    d: 'M40 104 L57 108 L64 130 Q102 136 126 121 L134 143 Q106 161 55 149 L64 130',
  },
  {
    d: 'M48 68 L17 77 L12 90 L20 100 L40 104 L60 96 L72 78 L56 77 Z',
    role: 'accent',
  },
  {
    d: 'M17 77 L30 81 L26 91 L13 90 M57 108 L75 95 L95 98 L84 112 L96 115 L81 128',
  },
  { d: 'M98 39 L88 58 L110 49 L123 26 M56 53 L80 60 L69 69 L52 65' },
  {
    d: 'M108 57 L102 73 L119 89 L108 108 L121 105 M61 138 Q97 145 129 131',
    role: 'soft',
  },
  { d: circle(86, 83, 7), role: 'soft' },
  {
    d: 'M118 64 l6 -3 M120 74 l7 -4 M125 83 l5 -3 M122 96 l7 -4 M37 87 l5 -3 M43 93 l6 -4',
    role: 'ambient',
  },
]

/**
 * Sandor Clegane: his helm standing, the one he wears at the tourney in
 * episode 4 and rides in with in Eddard I (chapter 5).
 */
const DOG_HELM: Stroke[] = [...HOUND_HELM, shadow(92, 161, 48)]

/**
 * A bare tree, its trunk forked and its branches leafless, on a dashed
 * ground: where Arya leaves the Hound after the fight with Brienne.
 */
const BARE_TREE: Stroke[] = [
  { d: 'M126 152 Q132 112 126 76 M138 152 Q136 116 140 92' },
  {
    d: 'M126 76 Q120 58 108 50 M126 76 Q130 56 126 38 M140 92 Q148 74 150 56 M128 96 Q118 92 110 96',
    role: 'soft',
  },
  { d: 'M134 120 l4 -2 M134 132 l4 -2', role: 'ambient' },
  { d: 'M14 152 H150', role: 'ambient', dashed: true },
]

/** The dog's-head helm fallen on its side, the snout turned up. */
const FALLEN_HOUND_HELM = moved(
  HOUND_HELM,
  'translate(61 105) scale(0.68) rotate(60) translate(-80 -100)',
)

/** A spear's leaf-shaped head, its far edge hatched. */
const SPEARHEAD: Stroke[] = [
  { d: 'M80 20 L90 46 L80 56 L70 46 Z' },
  { d: 'M80 26 V52', role: 'soft' },
  { d: 'M84 32 l3 -2 M84 40 l4 -2', role: 'ambient' },
]

/** The iron socket that holds the head on the shaft. */
const SPEAR_SOCKET = 'M76 56 H84 V64 H76 Z'

/**
 * The shaft with a cloak knotted round it, the knot in the accent and the
 * folds of the near tail; the tails are left to each drawing.
 */
const KNOTTED_SHAFT: Stroke[] = [
  { d: 'M78 64 V86 M82 64 V86 M78 104 V150 M82 104 V150' },
  {
    d: 'M68 90 Q80 84 92 90 Q96 96 92 102 Q80 108 68 102 Q64 96 68 90',
    role: 'accent',
  },
  { d: 'M60 118 Q56 130 54 146 M66 116 Q64 130 62 148', role: 'soft' },
]

/** The cloak's two tails, falling from the knot. */
const CLOAK_TAILS = [
  'M68 102 Q50 120 42 146 Q56 154 70 146 Q72 124 76 106',
  'M92 102 Q106 116 112 132 Q102 138 92 132 Q90 118 86 106',
] as const

/**
 * Janos Slynt: a spear of the City Watch with a gold cloak knotted round
 * the shaft, for the Commander of the Watch in episode 4 and in Eddard VI
 * (chapter 28). The accent is the cloak.
 */
const WATCH_SPEAR: Stroke[] = [
  ...SPEARHEAD,
  { d: SPEAR_SOCKET },
  ...KNOTTED_SHAFT,
  { d: CLOAK_TAILS[0], role: 'accent' },
  { d: CLOAK_TAILS[1], role: 'accent' },
  shadow(80, 154, 40),
]

/** The bull's-head helm alone, side on, with no eye or muzzle. */
const BULL_HELM_SHELL: Stroke[] = [
  {
    d: 'M36 116 Q31 67 72 59 Q110 51 119 92 L144 105 Q150 121 136 128 L114 124 L106 135 Q62 143 37 130 Z',
  },
  {
    d: 'M61 63 Q24 64 12 20 Q12 73 41 83 Z M81 59 Q121 53 130 14 Q141 49 106 74 Z',
    role: 'accent',
  },
  { d: 'M38 105 Q64 112 96 88 L79 72 Q64 64 54 70' },
  { d: 'M37 118 Q78 124 98 98 L114 124 M119 92 L101 89 L114 106 L140 110' },
  { d: 'M47 125 Q70 133 98 118 M112 113 L133 120', role: 'soft' },
  { d: circle(54, 91, 5), role: 'soft' },
  { d: 'M69 90 l8 -5 M67 82 l7 -4 M79 101 l7 -5', role: 'ambient' },
]

/**
 * Gendry: the bull's-head helm he made, on its stand, as it stands in the
 * armourer's shop in episode 4 and in Eddard VI (chapter 28). The accent is
 * the two great horns.
 */
const BULL_HELM: Stroke[] = [
  ...BULL_HELM_SHELL,
  { d: 'M54 134 L42 152 H116 L105 135' },
  shadow(84, 153, 42),
]

/**
 * Gregor Clegane: a jousting lance broken at the point, the one that kills
 * Hugh of the Vale at the tourney in episode 4 and in Sansa II (chapter
 * 30). The vamplate is the cone over the grip; the accent is the
 * splintered end.
 */
const BROKEN_LANCE: Stroke[] = [
  ...moved(
    [
      { d: 'M70 111 L74 50 M90 111 L86 44 M74 50 L76 54 M86 44 L84 48' },
      {
        d: 'M74 50 L64 22 L77 37 L80 9 L84 34 L96 17 L86 44 M76 54 L78 72 M84 48 L83 61',
        role: 'accent',
      },
      { d: 'M70 111 L39 130 Q80 153 121 130 L90 111 Z' },
      { d: 'M49 125 Q80 144 111 125 M62 118 Q80 129 98 118', role: 'soft' },
      { d: 'M73 141 V158 H87 V141' },
      {
        d: 'M80 62 V109 M75 80 L86 73 M74 92 L87 85 M73 104 L88 97',
        role: 'soft',
      },
      { d: 'M90 123 l7 -4 M96 129 l9 -5', role: 'ambient' },
    ],
    'translate(-22 0) rotate(31 80 150)',
  ),
  { d: 'M106 149 L133 126 L129 138 L145 134 L125 153 Z', role: 'soft' },
  shadow(80, 158, 44),
]

/**
 * The lance down on the ground in two pieces, the point gone: the butt with
 * its vamplate, snapped short, and a length of shaft splintered at both
 * ends. The accent is the splintered shaft; the butt's snapped end is soft.
 */
const FALLEN_LANCE: Stroke[] = [
  ...moved(
    [
      { d: 'M70 111 L74 84 M90 111 L86 84' },
      { d: 'M74 84 L75 66 L80 86 L88 72 L86 84', role: 'soft' },
      { d: 'M70 111 L39 130 Q80 153 121 130 L90 111 Z' },
      { d: 'M49 125 Q80 144 111 125 M62 118 Q80 129 98 118', role: 'soft' },
      { d: 'M73 141 V158 H87 V141' },
      { d: 'M90 123 l7 -4 M96 129 l9 -5', role: 'ambient' },
    ],
    'translate(54 111) rotate(90) translate(-80 -120)',
  ),
  { d: 'M86 132 L129 106 M93 144 L136 118' },
  {
    d: 'M86 132 L77 143 L90 138 L83 149 L93 144 M129 106 L143 92 L137 108 L151 106 L136 118',
    role: 'accent',
  },
  { d: 'M97 132 L128 113', role: 'soft' },
  { d: 'M14 160 H146', role: 'ambient', dashed: true },
]

/**
 * A white Kingsguard great helm, flat-topped and closed, seen in 3/4. It is
 * white, so nothing is hatched; the accent is the eye slit, with no eyes
 * drawn in it.
 */
const WHITE_GREAT_HELM: Stroke[] = [
  { d: 'M31 41 Q76 12 125 35 L133 122 L98 144 L31 129 Z' },
  { d: 'M31 41 L94 54 L125 35 M94 54 L98 144' },
  {
    d: 'M38 69 L88 78 V90 L38 81 Z M101 77 L121 63 L122 74 L102 89 Z',
    role: 'accent',
  },
  {
    d: 'M39 48 L40 61 M87 59 V68 M103 56 L117 46 M31 118 L97 134 L132 112',
    role: 'soft',
  },
  {
    d: 'M45 95 V108 M55 97 V111 M65 99 V114 M75 101 V117 M107 98 V117 M117 93 V110 M126 87 V103',
  },
  { d: 'M46 39 L93 47 L109 37', role: 'soft' },
  {
    d: dots([
      [48, 58],
      [67, 62],
      [109, 63],
      [85, 122],
      [39, 113],
    ]),
  },
]

/**
 * Loras Tyrell: a long-stemmed rose, the flower he gives Sansa at the
 * tourney in episode 5 and in Sansa II (chapter 30). The book's is red and
 * the show's colour is not confirmed, so the bloom is left bare: the accent
 * is the stem and its leaves, green in both.
 */
const ROSE: Stroke[] = [
  {
    d: 'M45 52 C37 31 56 24 68 27 Q82 9 101 27 Q126 26 119 54 C137 74 105 96 80 92 Q44 97 34 63 Q30 50 45 52 Z',
  },
  { d: 'M45 52 Q76 50 94 83 M119 54 Q95 51 85 68 M80 76 L70 88' },
  {
    d: 'M52 50 Q67 23 93 38 Q116 43 98 60 Q68 66 70 46 Q90 36 90 49 Q89 55 82 49',
  },
  { d: 'M43 66 Q57 68 64 82 M105 78 L117 65 M68 27 L70 34', role: 'soft' },
  {
    d: 'M80 92 Q93 124 73 161 M83 121 Q45 128 29 99 Q71 96 83 121 M82 139 Q97 108 135 113 Q117 142 82 139',
    role: 'accent',
  },
  { d: 'M46 106 L73 117 M93 133 L119 119 M77 153 L70 145', role: 'soft' },
  { d: 'M107 46 l7 -5 M99 72 l8 -6', role: 'ambient' },
  shadow(78, 169, 32),
]

/**
 * The first season's southern cast (#1051), keyed by record id, with the
 * eighth stage's Martha (#2651), one of Varys's little birds, drawn beside
 * him by #2652.
 */
export const SOUTH_DRAWINGS = {
  'cersei-lannister': STANDING_CROWN,
  'jaime-lannister': WHITE_CLOAK,
  'tywin-lannister': TANKARD,
  'joffrey-baratheon': STAG,
  'myrcella-baratheon': RIBBON,
  'tommen-baratheon': APPLECAKE,
  'robert-baratheon': STANDING_HORN,
  'renly-baratheon': FOLDED_CLOAK,
  'lysa-arryn': FALCON,
  'robin-arryn': DOLL,
  'bronn': PLANTED_SWORD,
  'shae': TENT,
  'walder-frey': WALKING_STICK,
  'ros': CURTAINED_BED,
  'ilyn-payne': HAUBERK,
  'barristan-selmy': RACKED_SWORD,
  'syrio-forel': PRACTICE_SWORD,
  'petyr-baelish': GLOVE_DAGGER,
  'varys': SONGBIRD,
  'pycelle': GRAND_CHAIN,
  'sandor-clegane': DOG_HELM,
  'janos-slynt': WATCH_SPEAR,
  'gendry': BULL_HELM,
  'gregor-clegane': BROKEN_LANCE,
  'loras-tyrell': ROSE,
  // #2651: the eighth stage's road south and the fall.
  'martha': WINTER_BRANCH,
} satisfies Drawings

/** How a fallen object lies on the floor: a dashed line under it. */
const FLOOR: Stroke = { d: 'M8 156 H152', role: 'ambient', dashed: true }

/**
 * Stone blocks fallen round an object on the floor, their far faces
 * hatched: Cersei Lannister's and Jaime Lannister's deaths share them.
 */
const RUBBLE: Stroke[] = [
  {
    d: 'M4 152 L6 126 L28 122 L32 152 M6 126 L14 118 L34 115 L28 122 M34 115 L36 146 L32 152',
  },
  {
    d: 'M130 152 L132 130 L152 128 L154 152 M132 130 L138 124 L156 122 L152 128',
  },
  { d: 'M42 152 l3 -6 l6 1 l1 5 M114 152 l2 -5 l6 0 l1 5', role: 'soft' },
  {
    d: 'M30 128 l4 -3 M31 138 l4 -3 M31 147 l4 -3 M151 134 l3 -2 M152 144 l3 -2',
    role: 'ambient',
  },
  FLOOR,
]

/** How Cersei Lannister's crown lies at her death: tipped onto its side. */
const CROWN_FALLEN =
  'translate(0 6) rotate(16 80 142) translate(16 28.4) scale(0.8)'

/** The bench bare, the white cloak gone and its clasp left on the wood. */
const BARE_BENCH: Stroke[] = [
  { d: 'M22 102 L44 88 H138 L116 102 Z' },
  { d: 'M22 102 V110 H116 V102 M116 110 L138 96 V88' },
  BENCH_LEGS,
  { d: 'M40 95 H64 M93 95 H119 M38 111 V143 M109 111 V144', role: 'soft' },
  { d: `${circle(76, 95, 8)} M84 95 H91`, role: 'accent' },
  BENCH_HATCH,
  shadow(80, 155, 52),
]

/**
 * Jaime Lannister's golden hand, drawn about its wrist at the origin:
 * the fingers held together and up, the thumb out, the palm to the
 * viewer, set in the cuff that straps it to his arm, the cuff's far side
 * hatched. The hand is the accent.
 */
const GOLDEN_HAND: Stroke[] = [
  {
    d: 'M-13 -21 L-17 -53 Q-17 -61 -10 -58 L-8 -44 L-10 -66 Q-9 -74 -3 -70 L-1 -46 L-1 -75 Q4 -81 6 -74 L7 -46 L9 -67 Q16 -71 16 -62 L14 -38 L23 -49 Q32 -52 28 -43 L19 -27 L13 -21 Z',
    role: 'accent',
  },
  {
    d: 'M-8 -44 L-7 -37 M-1 -46 V-37 M7 -46 V-37 M14 -38 Q5 -33 5 -25',
    role: 'soft',
  },
  {
    d: 'M-11 -33 Q-3 -28 3 -32 M-6 -57 H-3 M1 -61 H5 M10 -54 H14',
    role: 'soft',
  },
  { d: 'M-15 -21 Q0 -16 15 -21 L18 -2 Q0 5 -18 -2 Z' },
  { d: 'M-15 -15 Q0 -10 15 -15 M-16 -8 Q0 -3 16 -8', role: 'soft' },
  { d: 'M9 -9 l5 -3 M11 -4 l4 -2', role: 'ambient' },
]

/** The golden hand stood on its cuff on the floor, right of the bench. */
const HAND_STOOD = moved(GOLDEN_HAND, 'translate(130 150) scale(0.92)')

/** A bench drawing moved left to make room for the hand. */
const BENCH_LEFT = 'translate(-10 24) scale(0.84)'

/** A small gold crown seen side on, three points over a plain band. */
const LITTLE_CROWN =
  'M48 58 L49 46 L54 52 L59 42 L64 52 L69 46 L70 58 Q59 62 48 58'

/**
 * Tommen Baratheon's crown in 3/4, seated on the dome of his applecake: a
 * plain gold band whose lower edge follows the dome's curve, its far rim
 * and three points, each with a ridge that gives it a second face. The
 * near end of the band is hatched. The points are the accent.
 */
const TOMMEN_CROWN: Stroke[] = [
  { d: 'M44 83 V92 Q64 103 84 92 V83 Q64 93 44 83' },
  { d: 'M44 83 Q64 75 84 83', role: 'soft' },
  { d: 'M44 83 L46 66 L54 86.8 L64 61 L74 86.8 L82 66 L84 83', role: 'accent' },
  { d: 'M46 66 L49 84.6 M64 61 L66 88 M82 66 L80 85.6', role: 'soft' },
  { d: 'M76 93 l4 -3 M80 91 l3 -3', role: 'ambient' },
]

/**
 * A stag lying on its side on the ground, its neck slack and its head down,
 * the antlers flat behind it.
 */
const LYING_STAG: Stroke[] = [
  {
    d: 'M35 126 Q57 118 69 96 C83 75 102 89 120 86 Q144 84 145 109 Q145 128 125 130',
  },
  { d: 'M17 139 L33 125 Q45 124 50 131 Q64 125 69 115 Q84 132 107 126' },
  { d: 'M17 139 Q12 149 26 149 L45 144 L55 132' },
  {
    d: 'M33 124 Q26 88 9 66 M24 94 Q11 88 7 77 M19 84 L24 64 M39 121 Q36 85 60 57 M44 87 L65 74 M49 76 L48 55',
  },
  { d: 'M43 120 L62 105 Q60 121 46 126' },
  {
    d: 'M70 116 L57 140 L88 148 L95 142 L69 135 L79 124 M120 101 Q93 116 110 128 L92 132 L86 137 L119 137',
  },
  {
    d: 'M137 91 Q148 86 149 78 Q152 94 143 99 M80 103 Q82 116 95 120',
    role: 'soft',
  },
  {
    d: 'M97 98 l12 -6 M102 104 l14 -7 M128 111 l9 -5 M126 119 l10 -5',
    role: 'ambient',
  },
  FLOOR,
]

/** Myrcella Baratheon's gold chain, hanging round under her ribbon. */
const NECKLACE_CHAIN: Stroke = { d: 'M38 72 Q40 132 80 138 Q120 132 122 72' }

/** Bronn's rose on its pommel, the Tyrell rose of Highgarden. */
const POMMEL_ROSE: Stroke[] = [
  { d: circle(80, 20, 7), role: 'accent' },
  { d: 'M80 20 q3 -1 2 3 q-3 3 -5 -1 q0 -5 5 -5', role: 'soft' },
]

/**
 * The Stokeworth banner hung from a pole beside Bronn's sword: a white lamb
 * holding a golden goblet. The accent is the lamb.
 */
const STOKEWORTH_BANNER: Stroke[] = [
  { d: 'M28 152 V22 M28 30 H66' },
  { d: 'M31 30 V90 L47 82 L63 90 V30' },
  {
    d: 'M36 64 Q34 58 40 57 Q42 52 48 54 Q53 51 56 56 Q61 57 59 63 Q60 68 54 69 H40 Q35 69 36 64 M56 56 Q60 52 63 55 Q63 59 59 59 M41 69 V75 M53 69 V75',
    role: 'accent',
  },
  { d: 'M58 60 H63 L62 64 H59 Z', role: 'soft' },
  { d: 'M55 38 l5 -3 M55 46 l5 -3', role: 'ambient' },
]

/** Walder Frey's chair and stick, smaller and lower, under two banners. */
const UNDER_BANNERS = 'translate(0 42) scale(0.73)'

/** Walder Frey's stick fallen flat on the floor in front of the chair. */
const STICK_FALLEN =
  'translate(139 144) rotate(-99) scale(0.99) translate(-18 -150)'

/** The southern cast drawn again later in the story. */
export const southRedrawn: Redrawings = {
  'gendry': [
    // The helm alone, off its stand and tipped on the bare ground: he never
    // wears it again once the Lannister men take him at the holdfast, in
    // "What Is Dead May Never Die" (episode 13), where Lommy has it, and in
    // Arya V (chapter 93), where a guard snatches it (#1716).
    {
      episode: 13,
      chapter: 93,
      value: [
        ...moved(BULL_HELM_SHELL, 'translate(3 23) rotate(-9 48 130)'),
        shadow(86, 153, 48),
      ],
    },
  ],
  'cersei-lannister': [
    // The crown set down on the floor, its lions gone soft, a long lock of
    // her golden hair cut and lying before it with the shears that cut it,
    // the accent moved to the lock: the septas crop her hair before her
    // walk of atonement in "Mother's Mercy" (episode 50), where a septa
    // cuts it with shears. The books shave her head for the walk in Cersei
    // II of A Dance with Dragons (chapter 337), the pair her release step
    // keeps; the show's shears and cropped hair are drawn. Her captivity
    // from 47/269 is a state of the body and changes nothing (#1850).
    {
      episode: 50,
      chapter: 337,
      value: [
        ...moved(softened(CROWN), 'translate(50 45) scale(0.72)'),
        {
          d: 'M6 146 Q14 124 32 128 Q46 132 52 120 Q56 112 64 110',
          role: 'accent',
        },
        {
          d: 'M10 148 Q20 132 34 136 Q50 140 58 126 M16 150 Q28 140 40 142 Q54 144 62 134',
          role: 'soft',
        },
        { d: 'M6 146 Q10 150 16 150', role: 'soft' },
        {
          d: `${circle(30, 160, 4)} ${circle(44, 162, 4)} M33 157 L70 140 M47 159 L72 148`,
        },
        { d: 'M4 150 H156', role: 'ambient', dashed: true },
        shadow(108, 156, 36),
      ],
    },
    // The show alone: the crown standing whole again on the seat of the
    // Iron Throne, its fan of blades rising from the back behind it and
    // the arms either side, the back's far side hatched and the accent
    // back on the left lion. Qyburn crowns her and she sits the throne as
    // queen in "The Winds of Winter" (episode 60); the books leave her
    // awaiting her trial, so chapter 344, the epilogue the episode
    // adapts, only orders it. Crowns count (#1286, #1946).
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        {
          d: THRONE_BLADES,
          transform: 'translate(80 78) scale(1 0.85) translate(-80 -98)',
        },
        { d: 'M24 138 V78 H136 V138 M30 111 V84 H66 M94 84 H130 V111' },
        {
          d: 'M14 140 H34 V115 L24 106 L14 112 Z M126 140 H146 V112 L136 106 L126 115 Z M14 112 L25 120 L34 115 M126 115 L135 120 L146 112 M25 120 V140 M135 120 V140',
        },
        { d: 'M115 95 l9 -5 M119 102 l6 -3 M120 109 l6 -3', role: 'ambient' },
        ...moved(CROWN, 'translate(26 49) scale(0.68)'),
        shadow(80, 153, 40),
      ],
    },
    // The crown fallen on its side among stones, the lions gone out and the
    // band taking the accent: she dies under the Red Keep as it falls, in
    // "The Bells" (episode 72). The show's alone (the books leave her
    // alive); chapter 344, the last, orders it.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          [{ ...CROWN_BAND, role: 'accent' }, ...softened(CROWN.slice(1))],
          CROWN_FALLEN,
        ),
        ...RUBBLE,
      ],
    },
  ],
  'jaime-lannister': [
    // The cloak on its bench and, beside it, the golden hand stood on its
    // cuff, the accent moved to the hand: the hand he lost is a new object
    // once it is made in gold (#1645). Cersei has it made and Qyburn fits it
    // in "Two Swords" (episode 31); in the books he has an armourer forge
    // it before he leaves King's Landing, in Jaime III of A Feast for Crows
    // (chapter 253). The cut itself (episode 23, chapter 165) changes
    // nothing on the cloak, so it is not drawn.
    {
      episode: 31,
      chapter: 253,
      value: [
        ...moved(softened(WHITE_CLOAK.slice(0, 8)), BENCH_LEFT),
        ...HAND_STOOD,
        shadow(76, 155, 66),
      ],
    },
    // The bench bare, the cloak gone and the clasp left on the wood, the
    // golden hand still beside it: Tommen removes him from the Kingsguard
    // in "Blood of My Blood" (episode 56). The show's alone (in the books
    // he stays Lord Commander); chapter 344 orders it.
    {
      episode: 56,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(softened(BARE_BENCH.slice(0, 6)), BENCH_LEFT),
        ...HAND_STOOD,
        shadow(76, 155, 66),
      ],
    },
    // The bench broken under fallen stones and the white cloak on the
    // floor, the golden hand lying beside them, as Tyrion finds it in the
    // rubble: he dies with Cersei under the Red Keep in "The Bells"
    // (episode 72). The show's alone; chapter 344 orders it.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          [
            { d: 'M16 146 L120 96 L134 102 L30 152 Z' },
            { d: 'M124 104 V150 M40 152 l18 -4', role: 'soft' },
            {
              d: 'M58 130 L62 112 L84 108 L88 124 Z M94 114 L98 98 L114 96 L116 108 Z',
            },
            {
              d: 'M44 156 Q48 138 70 142 Q86 128 108 138 Q124 132 136 146 Q142 150 140 157 Q92 164 44 156',
            },
            {
              d: 'M60 155 Q68 144 80 146 M94 158 Q100 144 116 142',
              role: 'soft',
            },
            { d: `${circle(74, 148, 4)} M78 148 H84`, role: 'soft' },
            {
              d: 'M84 116 l4 -3 M84 124 l4 -3 M112 102 l4 -3',
              role: 'ambient',
            },
          ],
          'translate(-5 26) scale(0.78)',
        ),
        ...moved(GOLDEN_HAND, 'translate(108 137) rotate(84) scale(0.61)'),
        FLOOR,
      ],
    },
  ],
  'tywin-lannister': [
    // The tankard on its side on the table, the ale run out and dark, the
    // rim taking the accent: Tyrion kills him in the privy of the Tower of
    // the Hand, in "The Children" (episode 40) and in Tyrion XI of A Storm
    // of Swords (chapter 221).
    {
      episode: 40,
      chapter: 221,
      value: [
        ...moved(
          [{ d: TANKARD_RIM, role: 'accent' }, ...TANKARD.slice(2, 7)],
          'translate(80 99) rotate(-90) scale(0.88) translate(-70 -87)',
        ),
        {
          d: 'M34 136 Q30 131 18 134 Q12 136 16 137 M20 137 V146 M27 137 V142',
          role: 'ambient',
        },
        ...TANKARD.slice(7),
      ],
    },
  ],
  'joffrey-baratheon': [
    // A crown on the stag's head between its antlers, the accent moved to
    // it: he is king from Robert's death, in "You Win or You Die" (episode
    // 7) and in Eddard XIV (chapter 50). Crowns count (owner, #1286).
    {
      episode: 7,
      chapter: 50,
      value: [...softened(STAG), { d: LITTLE_CROWN, role: 'accent' }],
    },
    // The stag down on its side, its antlers out, the crown fallen off: he
    // dies at his wedding feast, in "The Lion and the Rose" (episode 32) and
    // in Tyrion VIII of A Storm of Swords (chapter 204).
    {
      episode: 32,
      chapter: 204,
      value: [
        ...LYING_STAG,
        {
          d: LITTLE_CROWN,
          role: 'accent',
          transform:
            'translate(133 142) rotate(24) scale(1.25) translate(-59 -52)',
        },
      ],
    },
  ],
  'myrcella-baratheon': [
    // Her gold necklace hanging round under a smaller ribbon, its round
    // pendant carrying the Lannister lion, the accent moved to the lion:
    // Cersei knows it as hers when Dorne sends it back in a viper's jaws, in
    // "The House of Black and White" (episode 42), the first episode to
    // show it. The show's alone; chapter 344 orders it.
    {
      episode: 42,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(softened(RIBBON.slice(0, 8)), 'translate(32 10) scale(0.6)'),
        NECKLACE_CHAIN,
        { d: circle(80, 152, 14) },
        {
          d: CROWN_LION,
          role: 'accent',
          transform: 'translate(80 152) scale(0.9) translate(-56 -130)',
        },
        shadow(80, 178, 36),
      ],
    },
    // The ribbon untied and lying flat, the chain broken beside it and the
    // pendant face down: she
    // dies on the ship home from Dorne, in "Mother's Mercy" (episode 50).
    // The show's alone (the books leave her alive); chapter 344 orders it.
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        {
          d: 'M13.8 140 Q27.8 122 41.8 136 Q55.8 150 69.8 134 Q82.4 120 96.4 134 Q103.4 142 109 138',
        },
        {
          d: 'M16.6 147 Q29.2 130 41.8 143 Q55.8 157 71.2 141 Q83.8 127 96.4 141 Q102 147 107.6 145',
        },
        { d: 'M13.8 140 L16.6 147 M109 138 L107.6 145', role: 'soft' },
        {
          d: 'M15.2 143.5 Q28.5 126 41.8 139.5 Q55.8 153.5 70.5 137.5 Q83.1 123.5 96.4 137.5',
          role: 'accent',
        },
        {
          d: 'M110 150 Q114 140 121 146 M139 147 Q146 139 152 146',
          role: 'soft',
        },
        { d: ellipse(130, 149, 10, 4), role: 'soft' },
        { d: 'M46 133 l5 -3 M82 128 l5 -3', role: 'ambient' },
        FLOOR,
      ],
    },
  ],
  'tommen-baratheon': [
    // The crown set on the applecake, the accent moved from the glaze to
    // its points: he is king after Joffrey, crowned by the High Septon in
    // "First of His Name" (episode 35). A Storm of Swords tells no crowning
    // on the page; Jaime IX (chapter 216) is the first chapter to call him
    // King Tommen, the pin of his role step (#1747). Crowns count (owner,
    // #1286).
    {
      episode: 35,
      chapter: 216,
      value: [
        ...APPLECAKE.slice(0, 3),
        ...softened(APPLECAKE.slice(3, 4)),
        ...APPLECAKE.slice(4),
        ...moved(TOMMEN_CROWN, 'translate(0 -35)'),
      ],
    },
    // The plate upside down, the cake rolled off on its side and the apple
    // away, the glaze gone out and the cake taking the accent, the crown
    // set down whole on the plate: he lays his crown down and falls from a
    // window of the Red Keep in "The Winds of Winter" (episode 60). The
    // show's alone (the books leave him alive); chapter 344 orders it.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        { d: 'M62 152 Q66 138 92 136 Q118 138 122 152 Z' },
        ...moved(softened(TOMMEN_CROWN.slice(0, 4)), 'translate(28 39)'),
        ...moved(
          [
            { ...APPLECAKE_TOP, role: 'accent' },
            ...softened(APPLECAKE.slice(3, 5)),
          ],
          'translate(45 144) rotate(-32) scale(0.76) translate(-64 -124)',
        ),
        ...moved(APPLECAKE.slice(5, 7), 'translate(8 28)'),
        { d: 'M108 146 l5 -3 M114 149 l5 -3', role: 'ambient' },
        FLOOR,
      ],
    },
  ],
  'renly-baratheon': [
    // The crown of golden antlers set on the rail above the cloak: Renly is
    // a crowned king when Catelyn finds his camp, in "What Is Dead May Never
    // Die" (episode 13) and in Catelyn II of A Clash of Kings (chapter 96),
    // where the book's crown is a ring of gold roses with a jade stag's
    // head and golden antlers at its front (a crown is a costume, owner,
    // 2026-11-15).
    {
      episode: 13,
      chapter: 96,
      value: [
        ...FOLDED_CLOAK,
        ...moved(ANTLER_CROWN, 'translate(79 29) scale(0.95)'),
      ],
    },
    // The cloak in a heap on the floor and the clasp come away, lying far
    // from it: he dies in his tent, in "The Ghost of Harrenhal" (episode 15)
    // and in Catelyn IV of A Clash of Kings (chapter 107).
    {
      episode: 15,
      chapter: 107,
      value: [
        {
          d: 'M13 144 Q9 119 31 107 Q40 66 72 79 Q95 65 109 96 Q139 102 138 123 Q115 115 102 143 Q57 160 13 144 Z',
        },
        {
          d: 'M31 107 Q52 106 64 94 Q90 86 109 96 M43 133 C52 103 104 119 111 101',
        },
        {
          d: 'M15 134 Q32 113 50 114 M63 144 Q66 123 97 122 M45 88 Q64 95 72 79',
          role: 'soft',
        },
        { d: 'M91 134 l9 -6 M80 142 l9 -6', role: 'ambient' },
        {
          d: `${ellipse(126, 141, 18, 11)} ${ellipse(126, 141, 10, 5)}`,
          role: 'accent',
        },
        FLOOR,
      ],
    },
  ],
  'lysa-arryn': [
    // The perch empty and the falcon falling past it, head down and wings
    // open: Petyr pushes her through the Moon Door, in "Mockingbird"
    // (episode 37) and in Sansa VII of A Storm of Swords (chapter 224).
    {
      episode: 37,
      chapter: 224,
      value: [
        {
          d: 'M56 144 Q48 136 50 122 Q50 104 56 88 Q62 104 62 122 Q64 136 56 144 L54 150',
        },
        {
          d: 'M52 114 Q36 104 16 76 L26 80 L22 68 L32 74 L32 60 Q46 86 54 100',
        },
        {
          d: 'M60 114 Q76 104 96 76 L86 80 L90 68 L80 74 L80 60 Q66 86 58 100',
        },
        { d: 'M38 92 Q30 82 26 74', role: 'accent' },
        { d: 'M53 90 L48 72 H64 L59 90', role: 'soft' },
        { d: 'M66 96 l5 -3 M68 104 l5 -3', role: 'ambient' },
        ...moved(
          [...FALCON.slice(5, 6), ...FALCON.slice(7)],
          'translate(40 0)',
        ),
      ],
    },
  ],
  'bronn': [
    // The Stokeworth banner, a lamb holding a goblet, on a pole beside the
    // sword, the accent moved to the lamb: he is wed to Lollys Stokeworth,
    // their son born and named, by Jaime II of A Feast for Crows (chapter
    // 242). The match is arranged earlier (Tyrion IX of A Storm of Swords,
    // chapter 210, still to check), so the pin is late, never early. The
    // book's alone (the show breaks the match); episode 41 orders it.
    {
      episode: 41,
      chapter: 242,
      source: 'chapter',
      value: [...softened(PLANTED_SWORD), ...STOKEWORTH_BANNER],
    },
    // A Tyrell rose for a pommel, the accent moved to it: he is made Lord of
    // Highgarden in "The Iron Throne" (episode 73). The show's alone;
    // chapter 344 orders it.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved([...POMMEL_ROSE, ...softened(SWORD_BELOW_POMMEL)], PLANTED),
        ...SWORD_GROUND,
      ],
    },
  ],
  'shae': [
    // The flap untied and fallen shut, the cord on the ground and the lamp
    // down beside it: Tyrion strangles her in his father's bed, in "The
    // Children" (episode 40) and in Tyrion XI of A Storm of Swords (chapter
    // 221).
    {
      episode: 40,
      chapter: 221,
      value: [
        ...TENT.slice(0, 2),
        { d: 'M80 30 Q90 97 71 150 M99 80 L112 122' },
        ...TENT.slice(4, 5),
        { d: 'M59 133 l8 -4 M55 144 l10 -5', role: 'ambient' },
        {
          d: 'M80 135 L101 120 L118 133 L96 150 Z M81 135 L83 147 L96 150 M88 130 L103 144',
          role: 'soft',
        },
        {
          d: 'M100 153 C116 138 123 170 142 148 Q150 134 137 137 Q123 142 152 157',
          role: 'accent',
        },
        ...TENT.slice(7),
      ],
    },
  ],
  'walder-frey': [
    // Two banners behind the chair, the Frey towers and the Lannister lion,
    // the accent moved to the lion: the Red Wedding shows whom he serves,
    // in "The Rains of Castamere" (episode 29) and in Catelyn VII of A
    // Storm of Swords (chapter 195).
    {
      episode: 29,
      chapter: 195,
      value: [
        ...moved(softened(WALKING_STICK), UNDER_BANNERS),
        { d: 'M100 14 H154' },
        {
          d: 'M104 14 V54 L114 47 L124 54 V14 M130 14 V54 L140 47 L150 54 V14',
        },
        {
          d: 'M107 44 V30 L109 26 L111 30 V44 M117 44 V30 L119 26 L121 30 V44 M111 38 H117',
          role: 'soft',
        },
        {
          d: CROWN_LION,
          role: 'accent',
          transform: 'translate(140 32) scale(0.75) translate(-56 -130)',
        },
      ],
    },
    // The chair empty and the stick fallen on the floor: Arya kills him at
    // the Twins in "The Winds of Winter" (episode 60). The show's alone (the
    // books leave him alive); chapter 344 orders it.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(WALKING_STICK.slice(0, 6), 'translate(29 -7) scale(0.82)'),
        ...moved(WALKING_STICK.slice(6, 8), STICK_FALLEN),
        ...moved(WALKING_STICK.slice(8, 9), 'translate(29 -7) scale(0.82)'),
        FLOOR,
      ],
    },
  ],
  'robert-baratheon': [
    // The horn on its side, the stand gone and the wine run out: the
    // episode and the chapter that tell his death, "You Win or You Die"
    // (episode 7) and Eddard XIV (chapter 50). Both media blame the wine.
    {
      episode: 7,
      chapter: 50,
      value: [
        ...moved(HORN, 'translate(4 31) rotate(38 80 90)'),
        { d: 'M26 146 Q44 138 60 146 Q50 154 30 152 Z', role: 'ambient' },
        { d: 'M18 156 H142', role: 'ambient', dashed: true },
      ],
    },
  ],
  'barristan-selmy': [
    // The rack gone and the sword on the floor where he threw it, dismissed
    // from the Kingsguard: "The Pointy End" (episode 8), Sansa V (chapter 58).
    {
      episode: 8,
      chapter: 58,
      value: [
        ...moved(SCABBARDED_SWORD, 'translate(0 36) rotate(-64 80 85)'),
        { d: 'M18 156 H142', role: 'ambient', dashed: true },
      ],
    },
    // The books alone: a plain wooden staff against a wall and no sword,
    // the old squire Arstan Whitebeard he has been at Daenerys's side,
    // until he names himself in Daenerys V (chapter 201). The show cuts the
    // disguise; episode 21 only orders the stage. The accent is the staff.
    {
      episode: 21,
      chapter: 201,
      source: 'chapter',
      value: [
        { d: 'M112 14 H150 V152 H112 Z' },
        {
          d: 'M112 42 H150 M112 70 H150 M112 98 H150 M112 126 H150 M130 14 V42 M124 42 V70 M138 70 V98 M126 98 V126 M136 126 V152',
          role: 'soft',
        },
        { d: 'M142 52 l6 -3 M142 84 l6 -3 M142 112 l6 -3', role: 'ambient' },
        {
          d: 'M30 146 L95 46 Q91 35 103 24 Q117 20 110 37 L45 152 Z',
          role: 'accent',
        },
        { d: 'M51 130 L98 51 M100 39 L108 34', role: 'soft' },
        { d: 'M14 154 H112', role: 'ambient', dashed: true },
        shadow(58, 158, 18),
      ],
    },
    // The show alone: his sword back on its rack, his first drawing again,
    // as the books' return at chapter 215 has it. The show leaves it where
    // he threw it until he enters Daenerys's service in "Walk of Punishment"
    // (episode 23), the pair of his show role step; chapter 201, where the
    // books name him, orders it (#1779).
    { episode: 23, chapter: 201, source: 'episode', value: RACKED_SWORD },
    // The books alone: the staff put away and his sword back on its rack,
    // his first drawing again. Daenerys forgives him and he swears his
    // sword to her in Daenerys VI (chapter 215), the chapter of his books
    // role step; the show has him in her service from episode 23, so
    // episode 38, the step's, only orders the stage.
    { episode: 38, chapter: 215, source: 'chapter', value: RACKED_SWORD },
    // The show alone: the sword out of its scabbard and broken in two on
    // the floor, the white grip whole. He falls to the Sons of the Harpy in
    // "Sons of the Harpy" (episode 44); the books keep him alive, so their
    // last chapter only orders the stage.
    {
      episode: 44,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          [
            ...WHITE_HILT,
            { d: 'M74 60 V98 L78 92 L81 102 L86 94 V60' },
            { d: 'M80 62 V94', role: 'soft' },
          ],
          'translate(55 108) rotate(-67) translate(-80 -60)',
        ),
        { d: 'M99 130 L137 104 L150 102 L143 114 L105 141 L108 133 Z' },
        { d: 'M112 129 L143 108', role: 'soft' },
        { d: 'M14 160 H146', role: 'ambient', dashed: true },
      ],
    },
  ],
  'syrio-forel': [
    // The same block and hilt, the blade snapped and its point on the floor:
    // he stands against Meryn Trant with a wooden sword, and neither medium
    // shows what comes after. "The Pointy End" (episode 8), Arya IV (chapter 51).
    {
      episode: 8,
      chapter: 51,
      value: [
        ...PRACTICE_HILT,
        { d: 'M74 100 V68 L79 74 L82 62 L86 70 V100' },
        { d: 'M80 96 V78', role: 'soft' },
        { d: 'M116 150 L136 124 L142 130 L124 152 Z' },
        { d: 'M124 144 L138 128', role: 'soft' },
        shadow(88, 153, 48),
      ],
    },
  ],
  'ros': [
    // One of Varys's little birds perched on the canopy: he takes her into
    // his service against Littlefinger in "Valar Morghulis" (episode 20).
    // The record is the show's alone; chapter 143 only orders it.
    {
      episode: 20,
      chapter: 143,
      value: [
        ...CURTAINED_BED,
        ...moved(LITTLE_BIRD, 'translate(61 -5.2) scale(0.32)'),
      ],
    },
    // The curtains torn down and fallen in a heap before the empty bed,
    // the bird gone: Littlefinger gives her to Joffrey, who kills her, in
    // "The Climb" (episode 26). Chapter 175 only orders it.
    {
      episode: 26,
      chapter: 175,
      value: [
        ...BED_FRAME,
        {
          d: 'M30 46 L32 56 L28 60 L33 66 M62 46 L58 54 L63 58 M102 46 L104 54 L100 58',
          role: 'soft',
        },
        {
          d: 'M26 158 Q32 144 46 148 Q56 140 66 150 Q80 142 96 156 Q60 164 26 158',
          role: 'accent',
        },
        { d: 'M44 150 Q48 154 46 158 M64 152 Q68 156 70 160', role: 'soft' },
      ],
    },
  ],
  'petyr-baelish': [
    // The glove and the dagger, and on the glove's cuff a round badge with
    // the crescent moon of House Arryn: Lord Protector of the Vale once
    // Lysa is dead, in "The Mountain and the Viper" (episode 38), when the
    // lords of the Vale take his word, and in Sansa VII (chapter 224).
    {
      episode: 38,
      chapter: 224,
      value: [
        ...GLOVE_DAGGER,
        ...moved(
          [
            { d: circle(82, 140, 8) },
            { d: 'M84 134 A6 6 0 1 0 84 146 A4.5 4.5 0 0 1 84 134' },
          ],
          'translate(-26 0)',
        ),
      ],
    },
    // The show alone: the glove flat on the ground, its accent off, and the
    // dagger lying in front of it. Arya kills him with it at his trial in
    // "The Dragon and the Wolf" (episode 67); the books keep him alive, so
    // their last chapter only orders the stage. A drawing needs one accent,
    // so it moves to the dagger's grip.
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(softened(GLOVE), 'translate(-2 75) scale(1 0.5)'),
        ...moved(
          [...DAGGER, { d: DAGGER_WRAP, role: 'accent' }],
          'translate(0 10) rotate(-90 130 150)',
        ),
        shadow(80, 166, 56),
      ],
    },
  ],
  'varys': [
    // The show alone: a three-headed dragon carved in a disc on the post,
    // the sigil of House Targaryen, whom he tells Tyrion he serves in "The
    // Wars to Come" (episode 41). Tyrion I of A Dance with Dragons (chapter
    // 273), where the book brings Tyrion to Pentos, only orders it.
    { episode: 41, chapter: 273, source: 'episode', value: TARGARYEN_PERCH },
    // The books' own (#1983), the same drawing: in A Dance with Dragons'
    // epilogue (chapter 344) he tells the dying Kevan that he works for a
    // Targaryen's return. Episode 60, which adapts the epilogue, only
    // orders it.
    { episode: 60, chapter: 344, source: 'chapter', value: TARGARYEN_PERCH },
    // The show alone: the perch empty and the bird on its back on the
    // ground. Daenerys has him burned in "The Bells" (episode 72); the books
    // keep him alive, so their last chapter only orders the stage.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        ...PERCH_BAR,
        { d: 'M78 112 V146 M82 112 V146' },
        { d: ellipse(80, 149, 24, 6) },
        ...moved(
          LITTLE_BIRD,
          'translate(127 135) scale(0.42) rotate(180) translate(-80 -70)',
        ),
        { d: 'M14 158 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'pycelle': [
    // The chain on its stand, smaller, under a banner of the Lannister
    // lion, the accent moved to the lion: he confesses that all he did, he
    // did for House Lannister, when Tyrion has him taken, in "What Is Dead
    // May Never Die" (episode 13) and in Tyrion VI (chapter 99).
    {
      episode: 13,
      chapter: 99,
      value: [
        ...moved(softened(GRAND_CHAIN), 'translate(0 62) scale(0.62)'),
        { d: 'M88 20 H154' },
        { d: 'M94 20 V104 L121 92 L148 104 V20' },
        { d: 'M142 28 V96', role: 'soft' },
        {
          d: CROWN_LION,
          role: 'accent',
          transform: 'translate(121 58) scale(1.5) translate(-56 -130)',
        },
      ],
    },
    // The stand empty and the chain down on the floor, broken, one link
    // apart. Qyburn's little birds kill him in "The Winds of Winter"
    // (episode 60), and he is found dead at his table in A Dance with
    // Dragons' epilogue (chapter 344), which the episode adapts (#1983).
    // The accent is the loose link.
    {
      episode: 60,
      chapter: 344,
      value: [
        { d: 'M42 42 Q80 30 118 42 M80 36 V24' },
        { d: 'M80 36 V144' },
        { d: ellipse(80, 147, 22, 5) },
        {
          d: `${ellipse(22, 165.9, 5, 3.5)} ${ellipse(40, 162.4, 5, 3.5)} ${ellipse(58, 160, 5, 3.5)} ${ellipse(76, 163.2, 5, 3.5)} ${ellipse(113, 163, 5, 3.5)} ${ellipse(131, 160, 5, 3.5)}`,
        },
        {
          d: `${ellipse(31, 164.6, 4, 1.5)} ${ellipse(49, 160.6, 4, 1.5)} ${ellipse(67, 161.1, 4, 1.5)} ${ellipse(85, 165.2, 4, 1.5)} ${ellipse(122, 161, 4, 1.5)} ${ellipse(140, 160.7, 4, 1.5)}`,
          role: 'soft',
        },
        { d: ellipse(99, 172, 7, 4), role: 'accent' },
        { d: 'M14 176 H146', role: 'ambient', dashed: true },
      ],
    },
  ],
  'sandor-clegane': [
    // The helm fallen on its side against a bare tree: Arya leaves him
    // dying after his fight with Brienne in "The Children" (episode 40) and
    // in Arya XIII (chapter 218). Neither medium shows him die there.
    { episode: 40, chapter: 218, value: [...FALLEN_HOUND_HELM, ...BARE_TREE] },
    // The show alone: an axe sunk in a stump where the helm stood. He is
    // back, alive, among the smallfolk in "The Broken Man" (episode 57); the
    // books leave only a rumour, so their last chapter orders the stage.
    // The accent is the axe's blade.
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        { d: 'M33 95 Q15 96 20 109 C25 134 147 126 137 103 Q132 90 80 91' },
        { d: 'M20 106 L18 143 Q79 168 141 142 L137 104' },
        {
          d: 'M34 118 Q38 137 30 147 M58 125 L57 140 L51 151 M105 123 L108 149 M123 119 L125 138',
          role: 'soft',
        },
        {
          d: 'M89 98 C141 96 126 118 79 116 Q48 115 39 110 M87 104 Q111 103 102 109 L79 111',
          role: 'soft',
        },
        { d: 'M111 132 l9 -5 M113 140 l8 -4 M114 147 l7 -4', role: 'ambient' },
        { d: 'M69 68 Q105 40 127 17 L139 26 Q100 51 79 80' },
        { d: 'M92 55 L126 28', role: 'soft' },
        { d: 'M45 58 L59 42 L91 71 L78 85' },
        { d: 'M45 58 Q32 75 32 102 Q51 111 83 105 L78 85 Z', role: 'accent' },
        { d: 'M54 68 Q43 78 43 103 M69 86 L74 99', role: 'soft' },
        shadow(80, 165, 61),
      ],
    },
    // The show alone: the helm fallen on its side, and his sword down in
    // front of it. He goes down with Gregor in "The Bells" (episode 72); the
    // books never kill him, so their last chapter only orders the stage.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        ...FALLEN_HOUND_HELM,
        ...moved(
          softened(LONGSWORD),
          'translate(84 155) rotate(-86) scale(0.75) translate(-80 -85)',
        ),
        { d: 'M14 184 H146', role: 'ambient', dashed: true },
      ],
    },
  ],
  'janos-slynt': [
    // The same spear standing bare, the gold cloak dropped in a heap at its
    // foot: Tyrion takes the City Watch from him and sends him to the
    // Night's Watch, in "The Night Lands" (episode 12) and in Tyrion II
    // (chapter 82). The heap keeps the accent.
    {
      episode: 12,
      chapter: 82,
      value: [
        ...SPEARHEAD,
        { d: SPEAR_SOCKET },
        { d: 'M78 64 V150 M82 64 V150' },
        {
          d: 'M86 150 Q88 136 100 138 Q106 126 118 130 Q130 128 136 140 Q148 142 150 152 Q144 156 138 152 Q132 158 124 153 Q116 158 108 153 Q100 158 94 153 Q88 156 86 150 Z',
          role: 'accent',
        },
        {
          d: 'M100 138 Q106 144 104 152 M118 130 Q118 142 126 150 M136 140 Q136 146 142 150',
          role: 'soft',
        },
        { d: 'M128 138 l5 -3 M140 144 l4 -2.4', role: 'ambient' },
        shadow(98, 158, 54),
      ],
    },
    // The same spear with a black cloak knotted where the gold one was: a
    // brother of the Night's Watch at Castle Black, in "Two Swords"
    // (episode 31) and in Jon IX (chapter 213). Black, so the tails are
    // hatched; the accent stays on the knot.
    {
      episode: 31,
      chapter: 213,
      value: [
        ...SPEARHEAD,
        { d: SPEAR_SOCKET },
        ...KNOTTED_SHAFT,
        { d: CLOAK_TAILS[0] },
        { d: CLOAK_TAILS[1] },
        {
          d: 'M50 140 l10 -5 M54 130 l8 -4 M58 120 l8 -4 M96 124 l6 -3 M100 130 l6 -3',
          role: 'ambient',
        },
        shadow(80, 154, 40),
      ],
    },
    // The spear down on the ground, no cloak on it: Jon has him beheaded in
    // "High Sparrow" (episode 43) and in Jon II (chapter 279). The accent
    // moves to the iron socket.
    {
      episode: 43,
      chapter: 279,
      value: [
        ...moved(
          [
            ...SPEARHEAD,
            { d: SPEAR_SOCKET, role: 'accent' },
            { d: 'M78 64 V150 M82 64 V150' },
          ],
          'translate(4 58) rotate(-100 80 85)',
        ),
        { d: 'M14 154 H146', role: 'ambient', dashed: true },
      ],
    },
  ],
  'gregor-clegane': [
    // The books alone: the lance down on the ground in two pieces. The
    // manticore venom on Oberyn's spear kills him slowly: Cersei tells the
    // small council he has died, and that his skull goes to Dorne, in
    // Cersei IV of A Feast for Crows (chapter 243).
    // The show keeps him alive after the duel; episode 38 only orders the
    // stage.
    { episode: 38, chapter: 243, source: 'chapter', value: [...FALLEN_LANCE] },
    // The show alone: the lance gone and a white Kingsguard great helm in
    // its place, the new knight Qyburn brings to Cersei in "Mother's Mercy"
    // (episode 50). The books leave it a guess; their last chapter orders it.
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        ...WHITE_GREAT_HELM,
        { d: 'M52 134 L46 153 H121 L112 136' },
        shadow(80, 156, 40),
      ],
    },
    // The show alone: the helm down on its side beside the broken lance,
    // the lance's splinters soft so the eye slit keeps the one accent. He
    // falls with Sandor in "The Bells" (episode 72); the books' last chapter
    // orders it.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(softened(FALLEN_LANCE), 'translate(1 48) scale(0.62)'),
        ...moved(
          WHITE_GREAT_HELM,
          'translate(129 137) scale(0.44) rotate(-90) translate(-80 -94)',
        ),
        { d: 'M112 160 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'loras-tyrell': [
    // The show alone: the rose wilted, its stem bent over and the bloom
    // hanging closed, one petal on the floor. He dies in the wildfire under
    // the Great Sept in "The Winds of Winter" (episode 60); the books keep
    // him alive, so their last chapter only orders the stage.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        { d: 'M85 155 C102 100 119 18 62 37' },
        { d: 'M62 37 Q34 32 21 73 Q29 98 54 101 Q93 84 78 46 Z' },
        { d: 'M33 88 Q66 81 62 37 M49 97 Q76 80 70 44 M22 65 Q37 75 49 69' },
        { d: 'M47 40 L38 27 M58 37 L57 23 M72 42 L82 36', role: 'soft' },
        { d: 'M94 118 Q61 103 30 134 Q71 140 94 118', role: 'accent' },
        {
          d: 'M101 84 Q129 83 140 108 Q113 109 98 94 M50 128 L83 119',
          role: 'soft',
        },
        { d: 'M112 151 Q117 130 137 139 Q137 155 112 151 Z' },
        { d: 'M65 80 l9 -5 M70 70 l7 -4', role: 'ambient' },
        shadow(82, 163, 56),
      ],
    },
  ],
}
