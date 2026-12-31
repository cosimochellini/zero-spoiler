import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, ellipse, SEA, shadow } from '~/lib/svg/primitives'

import { DRAGON_SIGIL } from './essos'

/**
 * A riding saddle in 3/4, its seat, pommel and flap, the stirrup hanging
 * from it. The far side of the flap is hatched; the accent is the stirrup.
 * Hullen's first drawing and his death share it.
 */
const SADDLE: Stroke[] = [
  {
    d: 'M38 82 Q42 72 52 76 Q70 90 96 84 Q108 80 112 66 L120 68 Q120 90 104 100 H50 Q38 96 38 82 Z',
  },
  { d: 'M56 100 Q54 114 62 124 H92 Q98 112 96 100' },
  { d: 'M60 104 Q60 114 66 120 M90 104 Q92 112 88 120', role: 'soft' },
  { d: 'M78 124 V138 M70 138 H86 L84 148 H72 Z', role: 'accent' },
  { d: 'M88 108 l5 -3 M86 116 l5 -3', role: 'ambient' },
]
/**
 * Hullen: the saddle on its rack in the stables, for the master of horse
 * who rides in Lord Eddard's party in Bran I (chapter 2). The show never
 * casts him, so the drawing is the book's.
 */
const HULLEN: Stroke[] = [
  ...SADDLE,
  {
    d: 'M26 100 H130 M32 100 L22 150 M40 100 L50 150 M116 100 L106 150 M124 100 L134 150',
    role: 'soft',
  },
  shadow(78, 154, 54),
]

/**
 * A folded length of linen, its hem half stitched, with its hatching and
 * shadow. Jeyne's shears lie on it, and the wedding cloak after them.
 */
const HEM_STITCHES: Stroke = {
  d: 'M34 134 h4 M44 134 h4 M54 134 h4 M64 134 h4 M74 134 h4',
  role: 'soft',
}
const LINEN: Stroke[] = [
  {
    d: 'M24 130 L46 112 H134 L112 130 Z M24 130 V140 H112 V130 M112 140 L134 122 V112',
  },
  { d: 'M30 136 H106 M48 118 H128', role: 'soft' },
  HEM_STITCHES,
]
const LINEN_SHADE: Stroke[] = [
  { d: 'M116 126 l6 -4 M122 120 l6 -4', role: 'ambient' },
  shadow(80, 146, 56),
]
/**
 * Jeyne Poole: a pair of sewing shears lying open on the linen, for the
 * steward's daughter who sews beside Sansa at the needlework lesson in
 * Arya I (chapter 8). The book's alone. The accent is the shears' handles.
 */
const SHEARS: Stroke[] = [
  ...LINEN,
  { d: `${circle(52, 92, 8)} ${circle(56, 112, 8)}`, role: 'accent' },
  { d: 'M59 96 L80 100 M63 109 L80 100' },
  { d: 'M80 100 L128 80 L124 88 Z M80 100 L130 104 L124 108 Z' },
  ...LINEN_SHADE,
]

/**
 * Mikken: the anvil on its stump with a hammer laid across its face and
 * the tongs against the stump, for the smith of Winterfell who forges
 * Arya's sword, in episode 2 and in Bran VI (chapter 54). The iron's far
 * side is hatched; the accent is the hammer's head.
 */
const ANVIL: Stroke[] = [
  {
    d: 'M40 74 H110 Q128 74 138 66 Q130 84 112 86 V92 H98 L102 108 H48 L52 92 H40 Z',
  },
  { d: 'M40 74 L50 66 H116 Q126 66 138 66', role: 'soft' },
  { d: 'M54 108 V146 M96 108 V146 M48 146 Q75 154 102 146', role: 'soft' },
  { d: 'M64 66 L112 60' },
  { d: 'M50 60 L64 58 L66 70 L52 72 Z', role: 'accent' },
  { d: 'M108 118 L124 150 M114 116 L126 148', role: 'soft' },
  { d: 'M90 96 l5 -3 M90 120 l5 -3 M90 134 l5 -3', role: 'ambient' },
  shadow(76, 154, 44),
]

/**
 * Hallis Mollen: a kite shield stood on its point, its rim and plain boss,
 * for the captain of Winterfell's guard after Jory goes south, from
 * Catelyn III (chapter 15). The book's alone. The far edge is hatched; the
 * accent is the boss.
 */
const KITE_SHIELD: Stroke[] = [
  { d: 'M50 40 Q80 30 110 40 Q112 92 80 150 Q48 92 50 40 Z' },
  { d: 'M110 40 L116 44 Q118 94 84 152', role: 'soft' },
  { d: 'M56 46 Q80 38 104 46 Q106 92 80 140 Q54 92 56 46 Z', role: 'soft' },
  { d: circle(80, 72, 8), role: 'accent' },
  { d: circle(80, 72, 3), role: 'soft' },
  {
    d: 'M112 60 l5 -3 M112 76 l5 -3 M110 92 l5 -3 M104 110 l5 -3',
    role: 'ambient',
  },
  shadow(82, 156, 30),
]

/**
 * A steward's ring of three keys. The accent is the ring. Vayon Poole's
 * first drawing and his death share it.
 */
const KEYS: Stroke[] = [
  { d: circle(80, 48, 11), role: 'accent' },
  { d: `${circle(72, 62, 3)} M71 65 L64 102 M64 102 l6 1 M65 96 l5 1` },
  { d: `${circle(80, 63, 3)} M80 66 V108 M80 108 h6 M80 102 h5` },
  { d: `${circle(88, 62, 3)} M89 65 L96 102 M96 102 l-6 1 M95 96 l-5 1` },
]
/**
 * Vayon Poole: the steward's keys hanging from a hook over the household
 * ledger, for the man who runs Eddard Stark's household, from Eddard III
 * (chapter 17) and in the show's purge of it in episode 8.
 */
const VAYON: Stroke[] = [
  { d: 'M80 22 V30 Q80 36 86 36', role: 'soft' },
  ...KEYS,
  {
    d: 'M30 140 L46 126 H130 L114 140 Z M30 140 V150 H114 V140 M114 150 L130 136 V126',
  },
  { d: 'M36 145 H110 M52 131 H124', role: 'soft' },
  { d: 'M118 144 l6 -4', role: 'ambient' },
  shadow(80, 156, 54),
]

/**
 * Tomard: a folded letter with a plain seal tucked behind a guard's sword
 * belt, the letter for Stannis Eddard hands him in episode 7; the book has
 * him among Eddard's guards from Arya II (chapter 23). The accent is the
 * seal.
 */
const BELT_LETTER: Stroke[] = [
  { d: 'M56 96 L62 56 L104 60 L98 100' },
  { d: 'M62 56 L82 74 L104 60', role: 'soft' },
  { d: circle(82, 80, 5), role: 'accent' },
  {
    d: 'M28 112 Q28 92 80 92 Q132 92 132 112 Q132 132 80 132 Q28 132 28 112 Z',
  },
  {
    d: 'M36 112 Q36 100 80 100 Q124 100 124 112 Q124 124 80 124 Q36 124 36 112 Z',
    role: 'soft',
  },
  { d: 'M70 124 H90 V138 H70 Z M80 124 V138', role: 'soft' },
  { d: 'M120 112 l6 -3 M114 122 l6 -3', role: 'ambient' },
  shadow(80, 148, 56),
]

/**
 * Harwin: a tourney lance leaning on its vamplate with a shield at its
 * foot, for the guard who rides in the Hand's tourney in Eddard VII; he
 * opens in Bran I (chapter 2). The book's alone. The shield's far side is
 * hatched; the accent is the vamplate.
 */
const LANCE: Stroke[] = [
  { d: 'M98 22 L106 24 L78 128 L70 126 Z' },
  { d: 'M66 112 L50 128 Q66 148 96 140 L84 118', role: 'accent' },
  { d: 'M76 132 L72 150 M80 134 L78 150', role: 'soft' },
  {
    d: 'M94 38 L102 40 M90 54 L98 56 M86 70 L94 72 M82 86 L90 88',
    role: 'soft',
  },
  { d: 'M30 150 V104 Q42 98 58 104 V150 Q44 158 30 150 Z' },
  { d: 'M44 102 V154', role: 'soft' },
  { d: 'M50 112 l5 -3 M50 126 l5 -3 M50 140 l5 -3', role: 'ambient' },
  shadow(70, 156, 44),
]

/** The running direwolf of House Stark, with no eye, as its banner shows it. */
export const DIREWOLF =
  'M58 70 L64 66 L66 58 L71 64 Q84 60 98 66 Q106 66 114 60 Q112 70 104 72 L110 86 H104 L96 76 Q86 78 78 76 L72 88 H66 L70 76 Q62 74 58 70 Z'

/**
 * Alyn: the direwolf standard of House Stark on its staff, the wolf
 * running with no eye, which he carries at the head of the Stark men in
 * Eddard XI; he opens in Eddard II (chapter 13). The book's alone. The
 * cloth's far fold is hatched; the accent is the wolf.
 */
const STANDARD: Stroke[] = [
  { d: `${circle(40, 18, 4)} M40 22 V150` },
  { d: 'M40 30 H120' },
  { d: 'M50 30 V112 L84 100 L118 112 V30' },
  { d: DIREWOLF, role: 'accent' },
  { d: 'M58 36 Q56 72 60 104 M110 36 Q112 72 108 104', role: 'soft' },
  { d: 'M112 44 l5 -3 M112 58 l5 -3 M112 86 l5 -3', role: 'ambient' },
  shadow(40, 153, 14),
]

/**
 * Greatjon Umber: an iron ring with two chains hanging from it, their last
 * links snapped, the broken chains of the Umber giant, for the head of the
 * house at Robb's war council in episode 8 and in Bran VI (chapter 54).
 * The accent is the snapped links.
 */
const CHAINS: Stroke[] = [
  { d: `${circle(80, 40, 14)} ${circle(80, 40, 9)}` },
  {
    d: `${ellipse(68, 62, 4, 7)} ${ellipse(60, 80, 7, 4)} ${ellipse(54, 98, 4, 7)} ${ellipse(92, 62, 4, 7)} ${ellipse(100, 80, 7, 4)} ${ellipse(106, 98, 4, 7)}`,
  },
  {
    d: 'M48 112 Q42 118 46 126 M52 128 Q58 124 56 116 M112 112 Q118 118 114 126 M108 128 Q102 124 104 116',
    role: 'accent',
  },
  { d: 'M66 72 l-2 3 M94 72 l2 3 M58 90 l-2 3 M102 90 l2 3', role: 'soft' },
  { d: 'M88 32 l5 -3 M90 44 l5 -3', role: 'ambient' },
  {
    d: 'M40 140 l-4 6 M48 136 l2 8 M112 136 l-2 8 M120 140 l4 6',
    role: 'soft',
  },
  shadow(80, 154, 36),
]

/**
 * Smalljon Umber: a greatsword laid across a fur, for the Umber fighter in
 * Robb's guard in Catelyn X (chapter 64); the show brings him in episode
 * 53. Laid flat, so it is not Eddard's Ice, which stands on its point. The
 * accent is the grip's wrap. Retinted from `red`: nothing on it is red.
 */
const GREATSWORD_FUR: Stroke[] = [
  {
    d: 'M14 132 Q20 116 40 118 Q60 108 82 116 Q106 108 126 118 Q146 118 146 134 Q130 146 110 140 Q90 150 70 142 Q46 150 28 142 Q14 142 14 132 Z',
  },
  {
    d: 'M26 126 l4 -4 M44 120 l3 -5 M70 120 l3 -5 M98 118 l3 -5 M120 122 l3 -5 M34 140 l3 3 M60 144 l3 3 M100 142 l3 3',
    role: 'soft',
  },
  { d: `${circle(24, 112, 5)} M29 110 L60 104 L61 110 L30 116` },
  { d: 'M36 110 l2 6 M44 108 l2 6 M52 106 l2 6', role: 'accent' },
  { d: 'M58 94 L64 122' },
  { d: 'M62 104 L140 92 L146 96 L140 100 L63 112' },
  { d: 'M64 108 L138 96', role: 'soft' },
  { d: 'M80 104 l3 4 M100 101 l3 4 M120 98 l3 4', role: 'ambient' },
  shadow(80, 154, 64),
]

/**
 * Rickard Karstark: a round shield with the white sunburst of his house,
 * the field hatched because it is black, for the lord of Karhold in Bran VI
 * (chapter 54) and in episode 17. The accent is the sun.
 */
const SUNBURST: Stroke[] = [
  { d: circle(80, 92, 48) },
  { d: circle(80, 92, 43), role: 'soft' },
  { d: circle(80, 92, 12), role: 'accent' },
  {
    d: 'M80 76 V56 M80 108 V128 M64 92 H44 M96 92 H116 M69 81 L55 67 M91 103 L105 117 M91 81 L105 67 M69 103 L55 117',
    role: 'accent',
  },
  {
    d: 'M74 77 L70 64 M86 107 L90 120 M65 86 L52 82 M95 98 L108 102 M86 77 L90 64 M74 107 L70 120 M95 86 L108 82 M65 98 L52 102',
    role: 'soft',
  },
  {
    d: 'M104 60 l6 -3 M114 76 l6 -3 M116 92 l6 -3 M112 110 l6 -3',
    role: 'ambient',
  },
  shadow(80, 150, 40),
]
/**
 * The flayed man of House Bolton bound upside down on his X-shaped cross,
 * as the show's banner has him: a silhouette with no face, his feet tied
 * at the top ends, his hands at the bottom, his head between them. The
 * accent is the ropes. Every stage of Roose's drawing keeps it.
 */
const FLAYED_MAN: Stroke[] = [
  { d: 'M46 45 L17 23 L29 12 L53 38 M114 45 L143 23 L131 12 L107 38' },
  { d: 'M41 121 L15 145 L26 154 L51 133 M119 121 L145 145 L134 154 L109 133' },
  {
    d: 'M80 66 L50 34 L41 42 L61 72 L64 87 L43 121 L51 132 L76 102 H84 L109 132 L117 121 L96 87 L99 72 L119 42 L110 34 Z',
  },
  { d: circle(80, 114, 12) },
  { d: 'M68 79 H92 M68 88 H92 M68 96 L58 113 M92 96 L102 113', role: 'soft' },
  {
    d: 'M30 33 L41 22 M37 39 L48 28 M130 33 L119 22 M123 39 L112 28 M28 135 L37 145 M35 128 L44 138 M132 135 L123 145 M125 128 L116 138',
    role: 'accent',
  },
]
/**
 * Roose Bolton: the flayed man on the X-cross of the Bolton banner, for
 * the lord of the Dreadfort in Bran VI (chapter 54) and in episode 14
 * (owner, #1288).
 */
const X_CROSS: Stroke[] = [
  ...FLAYED_MAN,
  { d: 'M77 95 l11 -5 M72 86 l11 -5', role: 'ambient' },
  shadow(80, 160, 48),
]

/**
 * Galbart Glover: the mailed fist of House Glover seen from the front, the
 * thumb across the curled fingers, on a cuff of mail, for the lord of
 * Deepwood Motte at Robb's war council in episode 8 and in Catelyn VIII
 * (chapter 56). The accent is the knuckle plate.
 */
const MAILED_FIST: Stroke[] = [
  { d: 'M66 112 V150 M94 112 V150' },
  {
    d: 'M66 124 q4 -4 7 0 t7 0 t7 0 t7 0 M66 136 q4 -4 7 0 t7 0 t7 0 t7 0 M66 148 q4 -4 7 0 t7 0 t7 0 t7 0',
    role: 'soft',
  },
  {
    d: 'M52 104 V80 Q52 64 68 64 H92 Q108 64 108 80 V104 Q108 112 98 112 H62 Q52 112 52 104 Z',
  },
  { d: 'M52 78 Q80 68 108 78', role: 'accent' },
  { d: 'M66 66 V88 M80 64 V88 M94 66 V88 M52 88 H108', role: 'soft' },
  { d: 'M52 98 H86 Q94 98 94 93 Q94 88 86 88' },
  {
    d: 'M100 92 l5 -3 M100 104 l5 -3 M88 128 l5 -3 M88 140 l5 -3',
    role: 'ambient',
  },
  shadow(80, 155, 30),
]

/**
 * Robett Glover: Deepwood Motte, the timber keep on its hill behind a
 * palisade, the house he asks men from for Robb in Bran VI (chapter 54)
 * and where the show finds him in episode 57. The accent is the keep's
 * door.
 */
const DEEPWOOD: Stroke[] = [
  { d: 'M14 150 Q40 104 80 100 Q120 104 146 150' },
  {
    d: 'M40 112 V96 M48 106 V90 M56 102 V86 M104 102 V86 M112 106 V90 M120 112 V96',
    role: 'soft',
  },
  { d: 'M40 96 l4 -6 l4 6 M104 86 l4 -6 l4 6', role: 'soft' },
  { d: 'M64 100 V54 H96 V100 M60 54 L80 40 L100 54' },
  { d: 'M74 100 V84 Q80 78 86 84 V100', role: 'accent' },
  { d: 'M64 66 H96 M64 78 H96', role: 'soft' },
  { d: 'M90 58 l5 -3 M90 70 l5 -3 M90 88 l5 -3', role: 'ambient' },
  { d: 'M10 156 Q80 150 150 156', role: 'ambient', dashed: true },
]

/**
 * Maege Mormont: the bear of her house on all fours, side on with no face,
 * for the lady of Bear Island who brings her fighters in episode 8 and in
 * Bran VI (chapter 54). Jeor's bear rears; hers walks. The bear is black,
 * so its back is hatched; the accent is the claws.
 */
const BEAR_WALKING: Stroke[] = [
  {
    d: 'M24 98 Q28 86 40 84 Q46 72 54 76 Q58 70 62 76 Q86 62 112 74 Q130 84 128 112 L132 150 H118 L116 126 Q96 130 76 126 L74 150 H60 L58 118 Q48 112 44 104 Q34 106 26 104 Z',
  },
  { d: 'M44 104 Q38 112 42 118 L44 150 H58', role: 'soft' },
  { d: 'M118 124 L110 150 H98', role: 'soft' },
  { d: 'M60 150 l-4 3 M66 150 v4 M72 150 l4 3', role: 'accent' },
  { d: 'M56 78 Q58 76 60 79', role: 'soft' },
  {
    d: 'M90 78 l6 -3 M104 82 l6 -3 M114 94 l6 -3 M116 108 l6 -3',
    role: 'ambient',
  },
  shadow(80, 156, 52),
]

/**
 * Dacey Mormont: the morningstar she carries in Robb's guard at the
 * Whispering Wood in Catelyn X (chapter 64). The book's alone. The head's
 * far side is hatched; the accent is the spikes.
 */
const MORNINGSTAR: Stroke[] = [
  { d: 'M44 150 L94 72 M50 152 L99 76' },
  { d: 'M46 140 L52 144 M50 134 L56 138 M54 128 L60 132', role: 'soft' },
  { d: circle(104, 60, 16) },
  {
    d: 'M104 44 V34 M104 76 V86 M88 60 H78 M120 60 H130 M93 49 L86 42 M115 71 L122 78 M115 49 L122 42 M93 71 L86 78',
    role: 'accent',
  },
  { d: 'M110 52 l4 -3 M112 62 l4 -3', role: 'ambient' },
  { d: 'M40 152 H56', role: 'soft' },
  shadow(70, 156, 34),
]

/**
 * Wendel Manderly: the trident of House Manderly's merman standing in the
 * sea off White Harbor, for the knight who rides with Catelyn in Catelyn
 * VIII (chapter 56); the show brings him to the Twins in episode 29. The
 * accent is the prongs.
 */
const TRIDENT: Stroke[] = [
  { d: 'M78 152 V64 M82 152 V64' },
  { d: 'M58 64 H102 M58 64 V40 L54 30 M80 64 V30 M102 64 V40 L106 30' },
  {
    d: 'M58 30 L58 42 M80 22 L76 34 M80 22 L84 34 M102 30 L102 42 M54 30 L62 34 M106 30 L98 34',
    role: 'accent',
  },
  { d: 'M74 70 H86 V78 H74 Z', role: 'soft' },
  { d: 'M84 90 l3 -2 M84 110 l3 -2', role: 'ambient' },
  ...SEA,
]

/**
 * Farlen: a hound sitting side on with no face, its ears hanging, its
 * collar in the accent and the leash trailing from it, for the
 * kennelmaster whose red bitch begs for bones at the harvest feast in Bran
 * III (chapter 95); he opens in Theon IV (chapter 124). The book's alone.
 * The far side of its haunch is hatched.
 */
const HOUND: Stroke[] = [
  {
    d: 'M28 74 L48 64 Q56 60 62 62 Q70 66 70 76 Q76 92 88 100 Q110 100 118 116 Q124 132 118 150 H106',
  },
  {
    d: 'M28 74 Q28 80 36 80 L56 82 Q60 94 66 102 Q66 122 62 150 H72 Q74 128 78 110',
  },
  { d: 'M58 64 Q66 70 64 86 Q58 80 54 66', role: 'soft' },
  { d: 'M90 112 Q92 132 88 150 H98 Q100 130 102 116', role: 'soft' },
  { d: 'M118 140 Q134 136 142 118', role: 'soft' },
  { d: 'M62 88 Q72 94 78 88 L76 98 Q70 102 64 98 Z', role: 'accent' },
  { d: 'M78 92 Q100 98 122 92 L130 90', role: 'soft' },
  { d: 'M102 108 l6 -4 M108 120 l6 -4 M110 132 l6 -4', role: 'ambient' },
  shadow(88, 154, 40),
]

/**
 * Meera Reed: a strung longbow stood on its tip, the string in the accent,
 * with a quiver of arrows leaning on it. The show arms her with a bow from
 * "Dark Wings, Dark Words" (episode 22); the book's frog spear and net, in
 * Bran III (chapter 95), are the book's alone, so the show's bow is drawn.
 */
const BOW: Stroke[] = [
  { d: 'M60 24 Q92 40 92 88 Q92 136 60 152' },
  { d: 'M60 24 L58 152', role: 'accent' },
  { d: 'M90 82 h6 M90 92 h6', role: 'soft' },
  { d: 'M96 120 L110 152 H128 L122 116 Z' },
  { d: 'M100 116 L94 72 M106 116 L104 70 M114 116 L116 72' },
  {
    d: 'M90 68 l4 6 l4 -6 M100 66 l4 6 l4 -6 M112 68 l4 6 l4 -6',
    role: 'soft',
  },
  { d: 'M114 130 l5 -3 M116 142 l5 -3', role: 'ambient' },
  shadow(88, 156, 40),
]

/**
 * Jojen Reed: the lizard-lion of House Reed curled in a ring to bite its
 * own tail, as its sigil has it, with no eye; it is black, so its flanks
 * are hatched, and the crest of spines down its back is the accent. Jojen
 * carries nothing of his own: in Bran III (chapter 95) he comes unarmed,
 * dressed in green, and the show's Jojen of "Dark Wings, Dark Words"
 * (episode 22) brings only his dreams.
 */
const LIZARD_LION: Stroke[] = [
  {
    d: 'M74 50 Q112 42 122 70 Q130 100 110 122 Q90 136 66 128 Q40 118 38 92 Q38 76 44 64 Q42 50 54 44 L102 30 Q107 31 104 36 L66 50 L100 60 Q104 64 99 66 L60 66 Q56 72 55 86 Q56 112 82 116 Q106 114 108 90 Q108 66 92 58 Q84 54 74 53',
  },
  {
    d: 'M72 48 l3 3 l2 -4 l3 3 l2 -4 l3 3 l2 -4 l3 3 l2 -4 l3 3 l2 -4 M70 52 l3 -2 l2 4 l3 -3 l2 4 l3 -3 l2 4 l3 -3 l2 4',
    role: 'soft',
  },
  {
    d: 'M104 44 l6 -5 l2 8 M114 51 l7 -3 l-1 8 M120 64 l7 -1 l-3 8 M124 80 l7 1 l-4 7 M123 96 l7 3 l-5 6',
    role: 'accent',
  },
  { d: 'M108 104 l6 6 M96 114 l2 8 M58 108 l-6 6 M50 90 l-8 2', role: 'soft' },
  {
    d: 'M106 56 l5 -3 M112 70 l5 -2 M114 88 l5 0 M108 108 l5 2 M70 124 l2 5 M48 106 l-4 3',
    role: 'ambient',
  },
  shadow(80, 154, 40),
]

/** The chopping block the knife stands in, its top in 3/4 with a ring. */
const KNIFE_BLOCK: Stroke[] = [
  { d: 'M66 96 C-8 101 4 131 80 131 C152 131 168 103 94 96' },
  { d: 'M16 113 L13 141 Q73 169 147 141 L144 113' },
  {
    d: 'M60 104 Q17 111 53 119 Q108 132 127 112 Q125 106 86 104',
    role: 'soft',
  },
  {
    d: 'M31 126 L28 147 M56 132 L60 146 M98 132 L101 151 M130 125 L132 143',
    role: 'soft',
  },
  { d: 'M109 140 l13 -7 M110 147 l14 -7', role: 'ambient' },
]

/**
 * A flaying knife, its short blade curved in the belly, the edge in the
 * accent, a plain guard and a riveted grip hatched on its far side.
 */
const FLAYING_KNIFE: Stroke[] = [
  { d: 'M66 70 Q74 94 55 113 Q101 126 109 69 Z' },
  { d: 'M55 113 Q89 109 94 70', role: 'accent' },
  { d: 'M59 70 L60 61 H113 L114 70 Z' },
  { d: 'M71 61 L62 24 Q67 10 87 15 L98 61' },
  { d: circle(77, 28, 4) },
  { d: circle(83, 48, 4) },
  { d: 'M87 36 l5 -3 M91 46 l4 -3 M91 55 l5 -3', role: 'ambient' },
]

/**
 * Myranda: the bed in Theon's prison cell, seen in 3/4, its headboard at the
 * far end, the frame's end rail hatched where it turns away, and the
 * blanket thrown back over its foot, its edge in the accent. In "The Bear
 * and the Maiden Fair" (episode 27) she and Violet free Theon from the cross
 * and lay him on a bed; the show gives her nothing of her own in the
 * season, so the bed of her one scene stands in. The show's alone.
 */
const PRISON_BED: Stroke[] = [
  { d: 'M22 130 V78 M46 108 V60' },
  { d: 'M22 86 L46 68 M22 100 L46 82', role: 'soft' },
  { d: 'M22 120 H116 L140 100 M22 130 H116 L140 110 V100 M116 120 V130' },
  { d: 'M22 130 V150 M116 130 V150 M140 110 V138' },
  { d: 'M120 128 l5 -4 M128 122 l5 -4 M134 116 l4 -3', role: 'ambient' },
  { d: 'M24 120 Q22 112 30 110 H112 L136 92 Q142 94 140 100' },
  { d: 'M46 100 L50 96 H136', role: 'soft' },
  {
    d: 'M74 110 Q80 102 90 106 Q98 96 108 100 L124 88 Q132 90 136 92',
    role: 'accent',
  },
  { d: 'M74 110 Q70 126 78 138 Q88 132 96 140 Q104 132 112 136 L116 128' },
  { d: 'M86 114 Q84 126 88 134 M100 112 Q100 124 104 134', role: 'soft' },
  shadow(80, 154, 60),
]

/**
 * Myranda's hunting bow stood on its lower tip, its belly with a second
 * line for its thickness and the grip bound: she hunts with it at Ramsay's
 * side from "The Lion and the Rose" (episode 32) and corners Sansa with it
 * in "Mother's Mercy" (episode 50). Its stage and her death share it.
 */
const HUNTING_BOW_LIMBS: Stroke[] = [
  { d: 'M66 30 Q104 46 104 92 Q104 138 66 154' },
  { d: 'M66 30 Q98 48 98 92 Q98 136 66 154', role: 'soft' },
]
const HUNTING_BOW_GRIP: Stroke = {
  d: 'M98 84 h8 M98 100 h8 M99 88 h6 M99 92 h6 M99 96 h6',
  role: 'soft',
}
const HUNTING_BOW: Stroke[] = [
  ...HUNTING_BOW_LIMBS,
  { d: 'M66 30 L66 154', role: 'soft' },
  HUNTING_BOW_GRIP,
]

/** The arrow on the bow's string, its head in the accent and its fletching soft. */
const HUNTING_ARROW: Stroke[] = [
  { d: 'M60 92 H140' },
  { d: 'M140 92 L130 86 V98 Z', role: 'accent' },
  { d: 'M60 92 l-8 -6 M60 92 l-8 6 M66 92 l-8 -6 M66 92 l-8 6', role: 'soft' },
]

/**
 * Big and Little Walder Frey's helm, the same silver plate for the two
 * cousins: a closed helm with its eye slit, a rib down the crown, the
 * breaths at the face and the far side hatched. Each takes his own crest
 * on top, as Bran sees them ride at the harvest feast in Bran II (chapter
 * 90).
 */
const WALDER_HELM: Stroke[] = [
  { d: 'M50 142 L46 92 Q46 58 80 54 Q114 58 114 92 L110 142 Z' },
  { d: 'M50 96 H74 M86 96 H110', role: 'soft' },
  { d: 'M48 100 H76 M84 100 H112' },
  { d: 'M80 56 V100 M48 118 Q80 126 112 118', role: 'soft' },
  {
    d: dots([
      [62, 128],
      [70, 130],
      [90, 130],
      [98, 128],
    ]),
    role: 'soft',
  },
  {
    d: 'M98 66 l8 -5 M104 80 l8 -5 M104 112 l8 -5 M104 126 l8 -5',
    role: 'ambient',
  },
]

/** Big Walder's crest, shaped like a castle (Bran II, chapter 90). */
const CASTLE_CREST: Stroke = {
  d: 'M66 54 V30 H72 V36 H78 V30 H84 V36 H90 V30 H96 V54 M76 54 V46 Q80 42 84 46 V54',
  role: 'accent',
}

/** Little Walder's crest of silk streamers (Bran II, chapter 90). */
const STREAMERS: Stroke = {
  d: 'M80 54 Q84 34 96 28 M80 54 Q98 40 118 44 Q126 48 130 60 M80 54 Q100 50 112 64 Q118 74 116 86',
  role: 'accent',
}

/**
 * Wyman Manderly: the litter he is carried in, too fat to sit a horse, as
 * he comes to Winterfell for the harvest feast in Bran II (chapter 90): its
 * roof, the window with its curtains drawn back in the accent, its feet
 * and the two long poles. The show brings him in "The Winds of Winter"
 * (episode 60) with nothing of his own, so the book's litter is drawn.
 */
const LITTER: Stroke[] = [
  { d: 'M44 64 L80 50 L116 64 M40 66 H120' },
  { d: 'M46 66 V128 H114 V66' },
  { d: 'M60 76 Q58 98 62 116 H98 Q102 98 100 76 Z' },
  { d: 'M60 76 Q70 92 66 116 M100 76 Q90 92 94 116', role: 'accent' },
  { d: 'M14 112 H146 M14 120 H146' },
  { d: 'M54 128 L50 150 M106 128 L110 150', role: 'soft' },
  { d: 'M104 72 l6 -4 M106 92 l6 -4 M106 108 l6 -4', role: 'ambient' },
  shadow(80, 154, 46),
]

/**
 * Donella Hornwood: a shield with the moose's head of House Hornwood, seen
 * from the front as the arms have it, hatched because it is black, its
 * broad antlers in the accent. She comes to Winterfell a widow for the
 * harvest feast in Bran II (chapter 90) and carries nothing of her own, so
 * the arms of her house stand in. The book's alone. The shield and its
 * arms, without the shadow, are its first six strokes, which her death
 * lays down.
 */
const MOOSE_SHIELD: Stroke[] = [
  { d: 'M36 36 H124 V80 Q124 126 80 150 Q36 126 36 80 Z' },
  { d: 'M42 42 H118 V80 Q118 120 80 142', role: 'soft' },
  { d: 'M74 76 Q80 72 86 76 L88 102 Q86 116 80 120 Q74 116 72 102 Z' },
  {
    d: 'M74 78 Q60 80 54 70 L48 72 L50 62 L44 60 L52 52 L58 58 L62 50 L66 60 Q70 70 76 72 M86 78 Q100 80 106 70 L112 72 L110 62 L116 60 L108 52 L102 58 L98 50 L94 60 Q90 70 84 72',
    role: 'accent',
  },
  { d: 'M76 92 l6 -3 M76 102 l6 -3 M77 110 l5 -3', role: 'ambient' },
  { d: 'M112 96 l6 -4 M106 116 l6 -4', role: 'ambient' },
  shadow(80, 156, 30),
]

/**
 * Coldhands: the great elk he rides, side on, its antlers the accent, its
 * far legs `soft` and its belly hatched. In Bran IV (chapter 200), where
 * the record opens, Gilly tells Bran's party that he saved her and Sam
 * from the dead men with his ravens and brought them there on his elk (A
 * Wiki of Ice and Fire, Coldhands, citing Chapter 56). The animal alone
 * is drawn: nothing of the rider, and nothing of what he is. The record is
 * the books'.
 */
const GREAT_ELK: Stroke[] = [
  {
    d: 'M30 86 Q34 74 52 74 Q76 70 96 66 Q106 62 116 66 L130 70 Q138 72 144 84 L148 94 Q146 98 140 96 L132 92 Q126 98 122 106 L120 120 L122 150 H112 L110 120 Q90 124 62 120 L56 150 H46 L46 116 Q32 108 30 86 Z',
  },
  { d: 'M66 120 L68 150 H60 M104 122 L100 150 H92', role: 'soft' },
  { d: 'M124 68 L127 58 L132 69', role: 'soft' },
  {
    d: 'M126 66 Q112 56 102 52 Q96 44 100 32 M110 55 L104 40 M118 60 L114 44 M131 67 Q136 52 146 46 Q154 42 156 32 M140 52 L144 38 M148 46 L158 42',
    role: 'accent',
  },
  { d: 'M134 94 Q136 104 128 108', role: 'soft' },
  {
    d: 'M58 116 l6 -4 M74 118 l6 -4 M90 118 l6 -4 M40 100 l6 -4',
    role: 'ambient',
  },
  shadow(84, 154, 50),
]

/** The cave's roof over the throne, its earth hatched. */
const ROOT_ROOF: Stroke[] = [
  { d: 'M6 16 Q80 6 154 16' },
  { d: 'M14 10 l6 -6 M36 8 l6 -6 M118 8 l6 -6 M140 10 l6 -6', role: 'ambient' },
]

/** The throne's seat, its arms and the roots it forks into the ground on. */
const ROOT_SEAT_FRAME: Stroke[] = [
  { d: 'M58 92 L36 106 L36 122 L104 130 L104 114 L118 96' },
  { d: 'M36 106 L104 114', role: 'soft' },
  {
    d: 'M36 106 Q30 92 42 86 Q50 82 58 84 M36 106 Q28 104 30 98 M104 114 Q100 100 110 92 Q116 88 120 90 M104 114 Q96 112 98 106',
  },
  {
    d: 'M36 122 Q36 140 22 148 Q16 150 10 148 M36 134 Q42 144 48 150 M104 130 Q102 142 112 150 M118 96 V118 Q118 136 138 146 Q144 148 150 146 M118 122 Q126 132 124 140',
    role: 'soft',
  },
  {
    d: 'M44 128 l6 -4 M58 130 l8 -5 M74 132 l8 -5 M90 133 l7 -4',
    role: 'ambient',
  },
]

/** The throne of roots without its pale root, under the first drawing. */
const ROOT_THRONE: Stroke[] = [
  ...ROOT_ROOF,
  {
    d: 'M50 12 Q62 28 54 44 Q48 62 58 76 Q62 84 58 92 M128 14 Q114 28 122 46 Q128 64 118 78 Q114 86 118 96',
  },
  { d: 'M56 46 Q74 36 90 44 Q106 50 121 46', role: 'soft' },
  ...ROOT_SEAT_FRAME,
]

/** The far root's hatching and the cave's floor, under both stages. */
const ROOT_FLOOR: Stroke[] = [
  { d: 'M110 58 l5 -3 M110 72 l5 -3 M114 104 l4 -3', role: 'ambient' },
  { d: 'M4 152 H156', role: 'ambient', dashed: true },
]

/**
 * The three-eyed crow: a throne of weirwood roots in 3/4, its back, two
 * arms and the front edge of its seat, the roots coming down into it
 * from the cave's roof (its earth hatched) and forking into the ground,
 * the shadow under the seat hatched and one pale root winding down through
 * it the accent (#1779). Bran finds the old
 * man among the roots in "The Children" (episode 40); the books bring Bran
 * to him in the cave under the weirwoods in Bran II of A Dance with
 * Dragons (chapter 285), and the record opens where he teaches Bran, Bran
 * III (chapter 306). The seat is drawn empty, without the old man or any
 * bird: the media name him differently, and the roots tell nothing of who
 * he is.
 */
const ROOT_SEAT: Stroke[] = [
  ...ROOT_THRONE,
  {
    d: 'M88 12 Q80 30 90 50 Q98 68 86 84 Q74 98 84 110 Q92 120 76 125',
    role: 'accent',
  },
  ...ROOT_FLOOR,
]

/**
 * The Night King: his crystal falx stood on its point in the snow, the
 * blade curving forward from a plain guard, its crystal faceted, the back
 * face hatched; the accent is the edge. In "The Door" (episode 55), the
 * episode that first names him, he leads the dead to the cave and carries
 * the falx into it (Game of Thrones Wiki, Night King: a crystal falx in
 * season 6, its blade curving forward unlike his lieutenants' straight
 * ones). The hilt, the facets and the pose are by eye. The record is the
 * show's alone.
 */
const CRYSTAL_FALX: Stroke[] = [
  { d: 'M57 9 L70 21 L57 32 L44 21 Z M57 9 V32' },
  { d: 'M49 28 L52 59 H66 L65 26' },
  { d: 'M50 35 L65 43 M51 44 L66 52 M52 52 L63 58', role: 'soft' },
  { d: 'M21 57 L51 54 L70 50 L98 55 L81 66 L47 74 Z' },
  { d: 'M47 74 L24 91 L31 121 L58 146 L127 156' },
  { d: 'M81 66 C73 103 97 138 127 156', role: 'accent' },
  { d: 'M65 70 L58 98 L66 120 L90 141 L127 156' },
  {
    d: 'M24 91 L58 98 L47 74 M58 98 L83 89 M31 121 L66 120 L91 113 M58 146 L66 120 M90 141 L103 134',
    role: 'soft',
  },
  { d: 'M40 106 l13 -5 M43 115 l12 -6 M68 135 l8 -4', role: 'ambient' },
  {
    d: 'M9 150 Q32 144 62 151 M115 156 l-5 8 M132 151 l9 -9 M134 158 l17 -3',
    role: 'ambient',
  },
  shadow(80, 169, 46),
]

/**
 * Walda Frey: a merchant's balance, the pan heaped with silver coins sunk
 * low and the empty pan raised, for the bride Lord Walder offered Roose
 * Bolton with her weight in silver as a dowry: Roose tells Catelyn so in
 * "The Rains of Castamere" (episode 29), and Walda tells Ser Wendel so at
 * the wedding feast in Catelyn VII of A Storm of Swords (chapter 195). The
 * balance stands for the weighing; neither medium shows one. The post's
 * far side is hatched; the accent is the silver.
 */
const SILVER_BALANCE: Stroke[] = [
  { d: ellipse(80, 146, 24, 6) },
  { d: 'M76 144 V62 M84 144 V62' },
  {
    d: 'M84 80 l4 -3 M84 96 l4 -3 M84 112 l4 -3 M84 128 l4 -3',
    role: 'ambient',
  },
  { d: 'M30 72 L130 46' },
  { d: circle(80, 59, 4), role: 'soft' },
  { d: 'M80 55 V44' },
  { d: 'M34 71 L18 100 M34 71 L50 100', role: 'soft' },
  { d: ellipse(34, 100, 16, 4) },
  { d: 'M18 100 Q34 118 50 100' },
  {
    d: `${ellipse(26, 98, 6, 2)} ${ellipse(38, 98, 6, 2)} ${ellipse(32, 94, 6, 2)} ${ellipse(28, 90, 5, 1.8)} ${ellipse(38, 91, 5, 1.8)} ${ellipse(33, 86, 5, 1.8)}`,
    role: 'accent',
  },
  { d: 'M128 46 L114 78 M128 46 L142 78', role: 'soft' },
  { d: ellipse(128, 78, 15, 3.6) },
  { d: 'M113 78 Q128 94 143 78' },
  { d: 'M10 152 H150', role: 'ambient', dashed: true },
]

/**
 * Wolkan: a raven's letter lying open, its ends curling, its lines of
 * writing soft and its seal in the accent, inside a loop of a maester's
 * chain. He is the Boltons' maester at Winterfell, who asks Ramsay what to
 * do with Myranda's body in "The Red Woman" (episode 51) and whom Ramsay
 * sets to send ravens to the northern houses in "Home" (episode 52). The
 * show's alone. The sheet's far edge is hatched.
 */
const RAVEN_LETTER: Stroke[] = [
  {
    d: `${ellipse(32, 120, 6, 3.5)} ${ellipse(48, 132, 6, 3.5)} ${ellipse(68, 138, 6, 3.5)} ${ellipse(92, 138, 6, 3.5)} ${ellipse(112, 132, 6, 3.5)} ${ellipse(128, 120, 6, 3.5)}`,
  },
  {
    d: 'M36 125 l7 4 M53 135 l9 2 M74 138.5 h12 M98 137 l9 -2 M117 129 l7 -4',
    role: 'soft',
  },
  { d: 'M44 92 L108 80 L116 104 L52 116 Z' },
  {
    d: 'M44 92 Q36 98 42 104 Q48 106 48 100 M108 80 Q114 72 120 78 Q122 84 114 86',
    role: 'soft',
  },
  { d: 'M56 96 L100 88 M58 103 L96 96', role: 'soft' },
  { d: circle(88, 108, 6), role: 'accent' },
  { d: 'M104 100 l5 -3 M106 94 l5 -3', role: 'ambient' },
  shadow(80, 146, 56),
]

/**
 * The Karstark banner hanging from its crossbar on a staff: the white
 * sunburst, in the accent, on a field hatched because it is black, as
 * Rickard's shield has it. Harald's first drawing and his end share it.
 */
const KARSTARK_BANNER: Stroke[] = [
  { d: 'M46 34 H114 V116 L80 132 L46 116 Z' },
  { d: 'M51 39 H109 V113 L80 126 L51 113 Z', role: 'soft' },
  {
    d: `${circle(80, 74, 9)} M80 61 V52 M80 87 V96 M67 74 H58 M93 74 H102 M71 65 L65 59 M89 83 L95 89 M89 65 L95 59 M71 83 L65 89`,
    role: 'accent',
  },
  { d: 'M40 34 H120 M80 34 V20' },
  { d: circle(80, 16, 4), role: 'soft' },
  {
    d: 'M100 46 l6 -3 M100 60 l6 -3 M100 92 l6 -3 M100 106 l6 -3 M56 100 l6 -3',
    role: 'ambient',
  },
  { d: 'M77 131 V152 M83 131 V152' },
]

/**
 * Lyanna Mormont: her letter to Stannis, one sheet lying open at a slight
 * angle and curled only along its top edge, its two short lines of writing
 * in the accent and its seal broken below them. Stannis reads it out to Jon
 * in "The House of Black and White" (episode 42), and the record opens on
 * Bear Island in "The Broken Man" (episode 57). The show's alone. Laid flat
 * by the #1981 audit: rolled at both ends, it read as something else at
 * tile size; flat, it stays apart from Arnolf's folded packet and Wolkan's
 * letter. The shade under the curl is hatched.
 */
const SHORT_REPLY: Stroke[] = [
  { d: 'M40 80 L44 146 L132 138 L124 72' },
  {
    d: 'M40 80 Q32 70 40 64 L120 56 Q128 56 124 72 M40 64 Q46 64 46 76 M120 56 Q114 58 116 70',
    role: 'soft',
  },
  { d: 'M44 78 L124 70' },
  { d: 'M56 96 L112 91 M57 108 L100 104', role: 'accent' },
  {
    d: 'M84 124 a6 6 0 0 1 6 -7 l-1 6 l3 4 a6 6 0 0 1 -8 -3 Z M94 117 a6 6 0 0 1 4 9 l-3 -4 Z',
    role: 'soft',
  },
  { d: 'M50 72 l6 -4 M60 71 l6 -4 M70 70 l6 -4', role: 'ambient' },
  shadow(86, 154, 52),
]

/**
 * Wylla Manderly: her braid alone, long and lying in a loose S, tied at its
 * end with the loose hair below the tie. It is dyed green, as Davos sees it
 * in the Merman's Court in Davos III of A Dance with Dragons (chapter 291),
 * and the record opens in Davos IV (chapter 301). The books' alone. Drawn
 * as an object by the #1981 audit, which ruled that a figure seen from
 * behind may not stand for a character. The tie is drawn by eye; it is the
 * accent.
 */
const GREEN_BRAID: Stroke[] = [
  {
    d: 'M41.9 28.7 Q47.8 33.4 55.2 32.4 Q60.3 37.5 67.4 37.5 Q70.8 43.1 76.6 44.4 Q76.3 49.5 80.1 53.0 Q76.9 57.8 78.1 64.3 Q73.1 69.4 72.7 76.9 Q67.0 82.1 66.0 90.1 Q60.3 96.1 59.9 104.9 Q55.6 113.2 58.5 123.1 Q60.2 133.6 68.6 139.3 Q74.7 146.4 83.3 147.8 Q90.0 152.7 98.1 152.5 M46.1 11.3 Q54.4 10.3 60.9 15.7 Q69.6 15.9 75.8 22.4 Q84.9 24.9 89.6 33.7 Q97.3 41.3 96.6 52.2 Q98.5 62.0 93.3 69.8 Q92.7 78.4 86.7 84.1 Q85.6 91.9 79.7 97.0 Q79.1 104.3 74.2 109.4 Q75.4 115.5 72.9 120.3 Q76.6 123.2 77.9 128.5 Q84.1 129.9 88.7 135.0 Q95.7 135.1 101.6 139.4',
  },
  {
    d: 'M41.9 28.7 Q47.8 25.2 51.7 22.0 M46.1 11.3 Q49.9 17.3 51.7 22.0 M55.2 32.4 Q61.4 29.5 65.7 27.0 M60.9 15.7 Q64.4 22.2 65.7 27.0 M67.4 37.5 Q73.8 35.9 78.4 34.4 M75.8 22.4 Q78.2 29.5 78.4 34.4 M76.6 44.4 Q82.6 45.1 87.1 46.1 M89.6 33.7 Q89.3 41.7 87.1 46.1 M80.1 53.0 Q84.4 57.2 87.6 60.6 M96.6 52.2 Q91.8 58.2 87.6 60.6 M78.1 64.3 Q80.5 70.4 82.6 74.6 M93.3 69.8 Q87.2 73.3 82.6 74.6 M72.7 76.9 Q74.2 83.4 75.9 87.7 M86.7 84.1 Q80.4 86.7 75.9 87.7 M66.0 90.1 Q67.5 96.7 69.4 100.9 M79.7 97.0 Q73.8 99.6 69.4 100.9 M59.9 104.9 Q62.5 111.5 65.4 115.0 M74.2 109.4 Q69.1 112.7 65.4 115.0 M58.5 123.1 Q64.4 128.0 68.8 129.1 M72.9 120.3 Q70.3 125.1 68.8 129.1 M68.6 139.3 Q75.7 139.7 80.0 138.5 M77.9 128.5 Q79.1 134.3 80.0 138.5 M83.3 147.8 Q89.8 146.2 93.5 144.1 M88.7 135.0 Q91.8 140.3 93.5 144.1',
    role: 'soft',
  },
  {
    d: 'M96.8 154.2 L101.2 137.3 L108.7 140.3 L104.8 155.3 Z M100.8 154.7 L105.0 138.8',
    role: 'accent',
  },
  {
    d: 'M105.3 153.3 Q113.0 159.5 119.7 165.4 M106.8 147.8 Q116.3 150.8 125.9 153.8 M108.2 142.2 Q117.7 141.6 125.5 139.5',
  },
  {
    d: 'M41.9 28.7 Q35.8 28.3 31.5 29.3 M46.1 11.3 Q40.5 8.9 37.1 6.0',
    role: 'soft',
  },
  shadow(80, 170, 56),
]

/**
 * Barbrey Dustin: her banner flying from its staff, with the two crossed
 * longaxes of House Dustin and the spiked crown between their points in the
 * accent. Theon sees it over Barrow Hall in Reek III of A Dance with
 * Dragons (chapter 304), where the record opens. Her banner quarters these
 * arms with her father's horse's head, which is left off so the arms read
 * at tile size. The books' alone. The far fold is hatched.
 */
const DUSTIN_BANNER: Stroke[] = [
  { d: 'M28 22 V152 M33 22 V152' },
  { d: circle(30.5, 17, 4), role: 'soft' },
  {
    d: 'M33 28 Q58 20 86 28 Q112 36 138 28 L134 64 L140 100 Q112 108 86 100 Q58 92 33 100',
  },
  { d: 'M60 96 L110 34 M110 96 L60 34' },
  { d: 'M112 31 L101 45 Q126 52 129 28 Z M68 44 L78 56 Q58 74 48 56 Z' },
  { d: 'M75 48 V36 L80 42 L85 32 L90 42 L95 36 V48 Z', role: 'accent' },
  { d: 'M110 34 Q108 70 112 104', role: 'soft' },
  { d: 'M120 50 l6 -3 M120 66 l6 -3 M120 84 l6 -3', role: 'ambient' },
  shadow(31, 156, 18),
]

/**
 * Arnolf Karstark's letter to Stannis, folded and sealed with the Karstark
 * sunburst in the accent. In Jon I of A Dance with Dragons (chapter 275)
 * House Karstark alone has declared for Stannis, by answer to his demand;
 * the record opens at Ramsay's side at the Dreadfort in Reek I (chapter
 * 284). The books' alone. The packet's near edge is hatched. His first
 * drawing and his stage share it.
 */
const SUNBURST_LETTER: Stroke[] = [
  { d: 'M24 100 L100 76 L138 102 L62 128 Z' },
  { d: 'M24 100 V106 L62 134 L138 108 V102', role: 'soft' },
  { d: 'M24 100 L81 102 L138 102 M62 128 L81 102 L100 76', role: 'soft' },
  {
    d: `${ellipse(81, 102, 9, 6)} M81 94 V89 M81 108 V113 M70 102 H65 M92 102 H97 M73 97 L69 94 M89 107 L93 110 M89 97 L93 94 M73 107 L69 110`,
    role: 'accent',
  },
  { d: 'M108 112 l6 -3 M118 108 l6 -3 M96 118 l6 -3', role: 'ambient' },
]

/**
 * Ned Umber: a shield in 3/4 with the show's Umber sigil, four manacles
 * chained to one ring, and below it the sword he draws as he kneels to Jon
 * and swears fealty to the Starks again in "Dragonstone" (episode 61). The
 * show's alone. The sigil is the show's, not the books' giant in chains,
 * and it is not Greatjon's hanging chains: the shield carries it. The sword's
 * size and shape are drawn by eye. The side that turns away is hatched;
 * the accent is the ring, enlarged to read at 56 px.
 */
const UMBER_OATH: Stroke[] = [
  { d: 'M40 30 Q80 22 116 30 V84 Q114 114 78 138 Q42 114 40 84 Z' },
  {
    d: 'M46 36 Q80 29 110 36 V83 Q108 108 78 130 Q48 108 46 83 Z',
    role: 'soft',
  },
  { d: 'M116 30 L124 35 V87 Q121 118 84 142 L78 138' },
  {
    d: 'M118 46 l4 -4 M118 62 l4 -4 M118 78 l4 -4 M116 96 l4 -4 M110 112 l4 -4 M100 126 l4 -4',
    role: 'ambient',
  },
  { d: circle(78, 74, 9), role: 'accent' },
  {
    d: `${circle(69, 65, 2.5)} ${circle(64, 60, 2.5)} ${circle(87, 65, 2.5)} ${circle(92, 60, 2.5)} ${circle(69, 83, 2.5)} ${circle(64, 88, 2.5)} ${circle(87, 83, 2.5)} ${circle(92, 88, 2.5)}`,
  },
  {
    d: 'M62 58 a6 6 0 1 0 -8 -8 M94 58 a6 6 0 1 1 8 -8 M62 90 a6 6 0 1 1 -8 8 M94 90 a6 6 0 1 0 8 8',
  },
  { d: `${circle(30, 152, 4)} M34 150 H44 M34 154 H44` },
  { d: 'M45 145 V159' },
  { d: 'M46 149 H120 L130 152 L120 155 H46', role: 'soft' },
  { d: 'M48 152 H118' },
  shadow(80, 162, 54),
]

/**
 * Lyanna Stark: the crown of winter roses, "blue with frost", that Rhaegar
 * lays in her lap at Harrenhal, as Littlefinger tells Sansa beside her
 * statue in "Sons of the Harpy" (episode 44). The record opens in "The
 * Dragon and the Wolf" (episode 67), already dead, so the drawing is what
 * she left. The show's alone. The wreath lies in 3/4, five roses (two at
 * the back, three in front) with a pair of leaves between each two; eight
 * smaller ones closed into a ring of beads at 56 px (#2575). The rose
 * count is drawn by eye. Its far side is hatched; the accent is the curl
 * at each rose's heart.
 */
const WINTER_ROSES: Stroke[] = [
  {
    d: 'M120.8 109.1 A48 21 0 0 1 92.9 118.2 M67.1 118.2 A48 21 0 0 1 39.2 109.1 M32.1 99.6 A48 21 0 0 1 44.8 83.7 M59.9 78.9 A48 21 0 0 1 100.1 78.9 M115.2 83.7 A48 21 0 0 1 127.9 99.6',
  },
  { d: 'M48.1 94.6 A34 10 0 0 1 111.9 94.6', role: 'soft' },
  {
    d: 'M80 108.8 Q89.4 107.9 91.3 115.8 Q95.2 123.2 87 127.3 Q80 132.8 73 127.3 Q64.8 123.2 68.7 115.8 Q70.6 107.9 80 108.8 Z M34.3 95.5 Q42.6 94.7 44.3 101.7 Q47.7 108.2 40.5 111.8 Q34.3 116.6 28.2 111.8 Q21 108.2 24.4 101.7 Q26.1 94.7 34.3 95.5 Z M125.7 95.5 Q133.9 94.7 135.6 101.7 Q139 108.2 131.8 111.8 Q125.7 116.6 119.5 111.8 Q112.3 108.2 115.7 101.7 Q117.4 94.7 125.7 95.5 Z M51.8 73.6 Q58.6 73 59.9 78.7 Q62.7 84.1 56.8 87 Q51.8 90.9 46.8 87 Q40.8 84.1 43.7 78.7 Q45 73 51.8 73.6 Z M108.2 73.6 Q115 73 116.3 78.7 Q119.2 84.1 113.2 87 Q108.2 90.9 103.2 87 Q97.3 84.1 100.1 78.7 Q101.4 73 108.2 73.6 Z',
  },
  {
    d: 'M72.2 119.6 Q80 128.8 87.8 119.6 M27.5 105 Q34.3 113.1 41.2 105 M118.8 105 Q125.7 113.1 132.5 105 M46.2 81.5 Q51.8 88 57.4 81.5 M102.6 81.5 Q108.2 88 113.8 81.5',
    role: 'soft',
  },
  {
    d: 'M74.8 118.4 a5.2 4.2 0 1 1 5.2 4.2 a2.6 2.1 0 1 1 2.6 -2.1 M29.7 103.9 a4.6 3.7 0 1 1 4.6 3.7 a2.3 1.9 0 1 1 2.3 -1.9 M121 103.9 a4.6 3.7 0 1 1 4.6 3.7 a2.3 1.9 0 1 1 2.3 -1.9 M48 80.6 a3.8 3.1 0 1 1 3.8 3.1 a1.9 1.5 0 1 1 1.9 -1.5 M104.4 80.6 a3.8 3.1 0 1 1 3.8 3.1 a1.9 1.5 0 1 1 1.9 -1.5',
    role: 'accent',
  },
  {
    d: 'M108.2 115 Q102.3 117.8 102.5 124.4 Q108.5 121.6 108.2 115 M108.2 115 Q111.8 120.5 118.3 119.4 Q114.7 113.9 108.2 115 M51.8 115 Q45.3 113.9 41.7 119.4 Q48.2 120.5 51.8 115 M51.8 115 Q51.5 121.6 57.5 124.4 Q57.7 117.8 51.8 115 M34.3 91.5 Q37.5 85.7 33.4 80.5 Q30.3 86.3 34.3 91.5 M34.3 91.5 Q28.2 89.1 23.6 93.8 Q29.7 96.2 34.3 91.5 M80 77 Q86.5 76.1 88.3 69.7 Q81.8 70.7 80 77 M80 77 Q78.2 70.7 71.7 69.7 Q73.5 76.1 80 77 M125.7 91.5 Q130.3 96.2 136.4 93.8 Q131.8 89.1 125.7 91.5 M125.7 91.5 Q129.7 86.3 126.6 80.5 Q122.5 85.7 125.7 91.5',
    role: 'soft',
  },
  { d: 'M62 85 l4 -4 M76 83 l4 -4 M90 83 l4 -4', role: 'ambient' },
]

/**
 * Rhaegar Targaryen: a portrait with no face, the long silver hair parted
 * at the middle and falling past his shoulders, a high collar and the dragon
 * of his house on his tunic, as he is seen marrying Lyanna in Bran's
 * vision in "The Dragon and the Wolf" (episode 67), his first sight.
 * Littlefinger recalls "that silver hair" in "Sons of the Harpy" (episode
 * 44). The wiki's note on episode 67 says his costume appears to reuse
 * Viserys's, sigil included; it is barely visible on screen and shown in
 * publicity photos. The collar and the centre parting are drawn by eye.
 * The show's alone. The dark tunic's sides are
 * hatched; the accent is the dragon, at 0.6 of Viserys's banner's so its
 * heads and wings separate at 56 px (#2575).
 */
const SILVER_HAIR: Stroke[] = [
  {
    d: 'M67 44 Q68 32 80 30 Q92 32 93 44 V58 Q92 72 80 78 Q68 72 67 58 Z',
    role: 'soft',
  },
  {
    d: 'M57 46 Q58 22 80 21 Q102 22 103 46 Q105 80 110 112 L104 107 L100 115 L96 104 M57 46 Q55 80 50 112 L56 107 L60 115 L64 104',
  },
  {
    d: 'M80 21 V28 M80 28 Q68 30 65 44 Q63 76 64 104 M80 28 Q92 30 95 44 Q97 76 96 104 M61 40 Q59 74 57 106 M99 40 Q101 74 103 106',
    role: 'soft',
  },
  { d: 'M70 80 L69 92 Q80 97 91 92 L90 80' },
  { d: 'M52 102 Q38 106 34 124 L31 150 M108 102 Q122 106 126 124 L129 150' },
  {
    d: 'M37 132 l6 -6 M35 144 l6 -6 M123 132 l-6 -6 M125 144 l-6 -6',
    role: 'ambient',
  },
  ...moved(DRAGON_SIGIL, 'translate(80 122) scale(0.6) translate(-80 -92)'),
  { d: 'M24 150 H136', role: 'ambient' },
]

/**
 * The first season's northern household and bannermen (#1054), the second
 * stage's Winterfell and northern cast (#1473), the third stage's Myranda
 * (#1649), the fourth stage's Coldhands and three-eyed crow, Bran's road
 * beyond the Wall (#1760), the fifth stage's Walda Frey (#1846, drawn by
 * #1854), the sixth stage's Winterfell and North cast (#1949, drawn by
 * #1950) and its Night King (#1951, drawn by #1952), and the seventh
 * stage's Winterfell and North cast (#2561, drawn by #2562), keyed by record
 * id.
 */
export const NORTH_DRAWINGS = {
  'hullen': HULLEN,
  'jeyne-poole': SHEARS,
  'mikken': ANVIL,
  'hallis-mollen': KITE_SHIELD,
  'vayon-poole': VAYON,
  'tomard': BELT_LETTER,
  'harwin': LANCE,
  'alyn': STANDARD,
  'greatjon-umber': CHAINS,
  'smalljon-umber': GREATSWORD_FUR,
  'rickard-karstark': SUNBURST,
  'roose-bolton': X_CROSS,
  'galbart-glover': MAILED_FIST,
  'robett-glover': DEEPWOOD,
  'maege-mormont': BEAR_WALKING,
  'dacey-mormont': MORNINGSTAR,
  'wendel-manderly': TRIDENT,
  'farlen': HOUND,
  'meera-reed': BOW,
  'jojen-reed': LIZARD_LION,
  // Ramsay Snow: the flaying knife stood point down in a chopping block,
  // for the Bastard of Bolton of "Mhysa" (episode 30, #1641), the boy who
  // comes at Theon with a knife through season 3, and of Theon VI (chapter
  // 140), whose house flays its enemies. The blade's edge is the accent.
  'ramsay-snow': [...KNIFE_BLOCK, ...FLAYING_KNIFE, shadow(80, 156, 40)],
  'big-walder-frey': [...WALDER_HELM, CASTLE_CREST, shadow(80, 146, 40)],
  'little-walder-frey': [...WALDER_HELM, STREAMERS, shadow(80, 146, 40)],
  'wyman-manderly': LITTER,
  'donella-hornwood': MOOSE_SHIELD,
  'myranda': PRISON_BED,
  'coldhands': GREAT_ELK,
  'three-eyed-crow': ROOT_SEAT,
  'walda-frey': SILVER_BALANCE,
  'night-king': CRYSTAL_FALX,
  'wolkan': RAVEN_LETTER,
  'harald-karstark': [...KARSTARK_BANNER, shadow(80, 156, 26)],
  'lyanna-mormont': SHORT_REPLY,
  'wylla-manderly': GREEN_BRAID,
  'barbrey-dustin': DUSTIN_BANNER,
  'arnolf-karstark': [...SUNBURST_LETTER, shadow(80, 146, 58)],
  'ned-umber': UMBER_OATH,
  'lyanna-stark': [
    ...moved(
      WINTER_ROSES,
      'translate(80 104) scale(1.18 1.3) translate(-80 -100)',
    ),
    shadow(80, 146, 62),
  ],
  'rhaegar-targaryen': SILVER_HAIR,
} satisfies Drawings

/** The northern household drawn again later in the story. */
export const northRedrawn: Redrawings = {
  'tomard': [
    // The belt fallen whole on the floor, the letter tipped over beside it,
    // its foot drawn now the belt no longer hides it: he is cut down in the
    // throne room in Eddard XIV (chapter 50). The book's alone; episode 7,
    // where the show leaves him, orders it.
    {
      episode: 7,
      chapter: 50,
      source: 'chapter',
      value: [
        ...moved(
          BELT_LETTER.slice(3, 7),
          'translate(-12 156) scale(0.82 0.6) translate(0 -138)',
        ),
        ...moved(
          [{ d: 'M98 100 L56 96' }, ...BELT_LETTER.slice(0, 3)],
          'translate(124 138) rotate(16) scale(0.75) translate(-80 -78)',
        ),
        { d: 'M10 158 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'hullen': [
    // The saddle off its rack and tipped on the straw: he is killed in the
    // Red Keep's stables in Arya IV (chapter 51), where Arya finds him. The
    // record is the book's; episode 8 orders it.
    {
      episode: 8,
      chapter: 51,
      value: [
        ...moved(SADDLE, 'translate(0 16) rotate(-34 78 140)'),
        {
          d: 'M16 156 l6 -8 M24 156 l2 -9 M34 156 l-4 -8 M120 156 l6 -8 M130 156 l2 -9 M140 156 l-4 -8 M60 158 l6 -6 M96 158 l-6 -6',
          role: 'soft',
        },
        { d: 'M10 158 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'vayon-poole': [
    // The chest he was packing left open and his keys dropped on the floor:
    // killed in the purge of Eddard's household, told in Sansa IV (chapter
    // 52). The show kills him in "The Pointy End" (episode 8), the episode
    // he opens in, where no stage can sit, so the stage is the book's
    // (owner, #1054).
    {
      episode: 8,
      chapter: 52,
      source: 'chapter',
      value: [
        {
          d: 'M24 150 V112 H84 V150 Z M84 150 L102 136 V100 L84 112 M24 112 L42 100 H102',
        },
        { d: 'M24 112 L16 78 H76 L84 112', role: 'soft' },
        { d: 'M30 118 Q50 108 76 118 M34 112 q10 -6 20 0', role: 'soft' },
        { d: 'M90 130 l6 -4 M90 142 l6 -4', role: 'ambient' },
        ...moved(
          KEYS,
          'translate(124 146) rotate(-80) scale(0.6) translate(-80 -78)',
        ),
        { d: 'M10 156 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'jeyne-poole': [
    // The shears gone and a maiden's cloak spread on the linen, fur at its
    // collar, the Stark direwolf on it and its clasp at the top: she is
    // passed off as Arya Stark to wed Ramsay Bolton. The book's alone;
    // episode 29 orders it. Cersei tells the council of the "steward's
    // whelp" in Cersei IV of A Feast for Crows (chapter 17, site 243).
    {
      episode: 29,
      chapter: 243,
      value: [
        {
          d: 'M24 130 L30 125 M128 112 H134 L112 130 H24 V140 H112 V130 M112 140 L134 122 V112',
        },
        { d: 'M30 136 H106', role: 'soft' },
        HEM_STITCHES,
        {
          d: 'M64 38 Q54 50 46 74 Q36 102 26 124 Q36 130 46 126 Q56 132 68 128 Q80 134 92 128 Q104 132 114 126 Q124 130 134 124 Q124 102 114 74 Q106 50 96 38',
        },
        { d: 'M58 40 q4 -6 9 -3 t9 -3 t9 0 t9 3 t9 3 M60 42 Q80 54 100 42' },
        { d: 'M66 50 Q56 90 46 126 M94 50 Q104 90 114 126', role: 'soft' },
        {
          d: DIREWOLF,
          transform: 'translate(80 90) scale(0.8) translate(-86 -73)',
        },
        { d: `${circle(80, 33, 4)} M72 35 H76 M84 35 H88`, role: 'accent' },
        { d: 'M114 80 l5 -3 M118 96 l5 -3', role: 'ambient' },
        ...LINEN_SHADE,
      ],
    },
  ],
  'mikken': [
    // The anvil tipped over on the ground, the hammer and tongs dropped
    // beside it: an ironborn kills him when Theon takes Winterfell. The
    // book's alone; episode 16, where the show takes the castle and leaves
    // him out, orders it.
    {
      episode: 16,
      chapter: 120,
      source: 'chapter',
      value: [
        ...moved(
          ANVIL.slice(0, 2),
          'translate(36 154) rotate(-14) translate(-48 -108)',
        ),
        ...moved(
          ANVIL.slice(3, 5),
          'translate(150 150) scale(-1 1) translate(-50 -72)',
        ),
        ...moved(ANVIL.slice(5, 6), 'translate(-96 0)'),
        { d: 'M120 104 l5 -3 M112 122 l5 -3', role: 'ambient' },
        { d: 'M8 154 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'alyn': [
    // The standard fallen whole on the ground, the cloth draped beside its
    // staff: he is dead by Arya VI of A Storm of Swords (chapter 178), where
    // Tom of Sevenstreams names him among the dead laid at the Hound's feet
    // (A Wiki of Ice and Fire, Alyn, #1628). The book's alone; episode 21
    // orders it.
    {
      episode: 21,
      chapter: 178,
      value: [
        { d: `M14 150 H140 ${circle(144, 150, 4)}` },
        {
          d: 'M42 154 Q44 136 56 126 Q64 118 76 122 Q92 114 108 118 L136 116 L118 132 L134 150',
        },
        { d: 'M60 128 Q56 140 60 152 M104 120 Q100 136 106 150', role: 'soft' },
        {
          d: DIREWOLF,
          role: 'accent',
          transform:
            'translate(84 136) rotate(-4) scale(0.6) translate(-86 -73)',
        },
        { d: 'M118 138 l5 -3', role: 'ambient' },
        { d: 'M8 154 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'greatjon-umber': [
    // The ring down on the ground and the chains slack beside it: Smalljon
    // tells Ramsay his father is dead in "Oathbreaker" (episode 53). The
    // show's alone; in the books he is alive, a prisoner of the Freys, so
    // the last chapter orders it.
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        { d: `${ellipse(80, 136, 16, 12)} ${ellipse(80, 136, 10, 7)}` },
        {
          d: `${ellipse(58, 144, 7, 4)} ${ellipse(46, 148, 4, 6)} ${ellipse(34, 150, 7, 4)} ${ellipse(102, 144, 7, 4)} ${ellipse(114, 148, 4, 6)} ${ellipse(126, 150, 7, 4)}`,
        },
        {
          d: 'M24 150 Q18 148 18 142 M22 156 Q16 156 14 152 M136 150 Q142 148 142 142 M138 156 Q144 156 146 152',
          role: 'accent',
        },
        { d: 'M88 128 l5 -3 M90 140 l5 -3', role: 'ambient' },
        { d: 'M8 156 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'smalljon-umber': [
    // The greatsword slid off the fur, its hilt still on it and its point
    // down on the ground: Tormund kills him in "Battle of the Bastards"
    // (episode 59), and the Bolton men kill him at the Red Wedding in
    // Catelyn VII of A Storm of Swords (chapter 195).
    {
      episode: 59,
      chapter: 195,
      value: [
        ...moved(
          GREATSWORD_FUR.slice(0, 2),
          'translate(6 135) scale(0.66) translate(-14 -116)',
        ),
        ...moved(
          GREATSWORD_FUR.slice(2, 8),
          'translate(8 12) rotate(22 24 112)',
        ),
        { d: 'M8 158 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'rickard-karstark': [
    // The shield fallen flat on its back on the ground, the sun still on
    // it: Robb has him beheaded in "Kissed by Fire" (episode 25) and in
    // Catelyn III of A Storm of Swords (chapter 164).
    {
      episode: 25,
      chapter: 164,
      value: [
        ...moved(
          [...SUNBURST.slice(0, 1), ...SUNBURST.slice(2, 5)],
          'translate(0 150) scale(1 0.4) translate(0 -140)',
        ),
        { d: 'M32 130.8 V135 A48 19.2 0 0 0 128 135 V130.8' },
        { d: 'M116 142 l6 -3 M104 148 l6 -3', role: 'ambient' },
        { d: 'M10 157 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'roose-bolton': [
    // The flayed man with a dagger stood before him, the mail Roose wears
    // under his sleeve at its grip: at the Red Wedding he stabs Robb, in
    // "The Rains of Castamere" (episode 29) and in Catelyn VII of A Storm
    // of Swords (chapter 195), and shows he is the Lannisters' man.
    {
      episode: 29,
      chapter: 195,
      value: [
        ...moved(softened(FLAYED_MAN), 'translate(-12 0)'),
        { d: `${circle(140, 66, 4)} M136 70 V92 M144 70 V92` },
        {
          d: 'M134 76 q3 -3 6 0 t6 0 M134 82 q3 -3 6 0 t6 0 M134 88 q3 -3 6 0 t6 0',
          role: 'accent',
        },
        { d: 'M128 94 H152 V98 H128 Z M135 98 V142 L140 152 L145 142 V98' },
        { d: 'M140 102 V142', role: 'soft' },
        { d: 'M104 134 l5 -3 M110 142 l5 -3', role: 'ambient' },
        shadow(80, 156, 60),
      ],
    },
    // The flayed man's cross fallen flat on the ground: Ramsay stabs his father in
    // "Home" (episode 52). The show's alone; in the books Roose is alive,
    // so the last chapter orders it.
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          FLAYED_MAN,
          'translate(80 110) rotate(-12) scale(0.94 0.54) translate(-80 -85)',
        ),
        { d: 'M10 156 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'galbart-glover': [
    // The mailed fist down on its side on the ground: Robett speaks of him
    // as gone in "The Broken Man" (episode 57), so he is left for dead. The
    // show's alone; the books never tell his fate, so the last chapter
    // orders it.
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(MAILED_FIST.slice(0, 6), 'translate(0 15) rotate(90 80 107)'),
        { d: 'M84 104 l5 -3 M100 104 l5 -3', role: 'ambient' },
        { d: 'M10 152 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'maege-mormont': [
    // The bear on its back, legs up, as Kevan's lion lies: Lyanna says
    // her mother died fighting for Robb in "The Broken Man" (episode 57).
    // The show's alone; the books never tell her fate, so the last chapter
    // orders it.
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(BEAR_WALKING.slice(0, 6), 'translate(0 214) scale(1 -1)'),
        { d: 'M8 156 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'dacey-mormont': [
    // The morningstar fallen on the ground, its head resting on a spike:
    // Ryman Frey kills her at the Red Wedding, in Catelyn VII of A Storm of
    // Swords (chapter 195). The book's alone; episode 29 orders it.
    {
      episode: 29,
      chapter: 195,
      value: [
        ...moved(
          MORNINGSTAR.slice(0, 5),
          'translate(124 124) rotate(42.3) translate(-104 -60)',
        ),
        { d: 'M8 154 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'wendel-manderly': [
    // The trident fallen across the waves: he is killed at the Red Wedding,
    // in Catelyn VII of A Storm of Swords (chapter 195). The record is the
    // books' alone (#1628), so the stage is too; episode 29 orders it.
    {
      episode: 29,
      chapter: 195,
      source: 'chapter',
      value: [
        ...moved(TRIDENT.slice(0, 5), 'translate(0 52) rotate(-80 80 90)'),
        ...SEA,
      ],
    },
  ],
  'farlen': [
    // The hound gone and its collar lying empty on the ground, the leash
    // still tied to the kennel post: Theon beheads him in Theon V (chapter
    // 130). The book's alone; episode 18 only orders it. How he dies is not
    // drawn.
    {
      episode: 18,
      chapter: 130,
      value: [
        { d: 'M118 150 V70 M124 150 V72' },
        { d: circle(121, 80, 4), role: 'soft' },
        { d: 'M121 84 Q112 120 96 134 Q86 140 78 138' },
        {
          d: `${ellipse(56, 140, 22, 7)} ${ellipse(56, 136, 22, 7)}`,
          role: 'accent',
        },
        {
          d: dots([
            [42, 136],
            [56, 133],
            [70, 136],
          ]),
          role: 'soft',
        },
        { d: 'M120 100 l4 -3 M120 116 l4 -3 M120 132 l4 -3', role: 'ambient' },
        { d: 'M10 154 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'jojen-reed': [
    // The lizard-lion uncurled and lying long on the ground: he dies at the
    // mouth of the Three-Eyed Raven's cave in "The Children" (episode 40).
    // The books leave him alive, so the stage is the show's alone and
    // chapter 344 only orders it. How he dies is not drawn.
    {
      episode: 40,
      chapter: 344,
      source: 'episode',
      value: [
        { d: 'M8 139 L40 132 Q46 127 54 130 Q90 124 120 132 Q138 138 150 150' },
        {
          d: 'M8 139 Q14 143 30 144 Q40 147 54 146 Q80 150 124 146 Q138 146 150 150',
        },
        {
          d: 'M12 139 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3',
          role: 'soft',
        },
        {
          d: 'M60 132 l4 -6 l4 6 M76 129 l5 -6 l3 7 M92 128 l5 -6 l3 7 M108 129 l5 -6 l2 7',
          role: 'accent',
        },
        {
          d: 'M48 146 l-4 8 M70 148 l-2 8 M98 148 l2 8 M118 146 l4 8',
          role: 'soft',
        },
        { d: 'M66 138 l4 -2 M84 136 l4 -2 M102 137 l4 -2', role: 'ambient' },
        { d: 'M8 158 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'ramsay-snow': [
    // The knife out of its block and lying on the ground: he dies at
    // Winterfell after the battle, in "Battle of the Bastards" (episode
    // 59). The books leave him alive, so the stage is the show's alone and
    // chapter 344 only orders it. How he dies is not drawn.
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          FLAYING_KNIFE,
          'translate(80 110) rotate(68) translate(-84 -68)',
        ),
        { d: 'M8 158 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'little-walder-frey': [
    // The helm on its side in the snow: his frozen
    // body is found in a snowbank at Winterfell in Theon I of A Dance with
    // Dragons (chapter 323). The book's alone; episode 50, where the
    // show's Winterfell reaches the same days, only orders it. How he dies
    // is not drawn.
    {
      episode: 50,
      chapter: 323,
      value: [
        ...moved(
          [...WALDER_HELM, STREAMERS],
          'translate(0 18) rotate(-90 80 98)',
        ),
        {
          d: 'M8 150 Q40 142 80 148 Q120 154 152 146',
          role: 'ambient',
          dashed: true,
        },
        {
          d: dots([
            [24, 40],
            [130, 30],
            [140, 80],
            [30, 96],
            [100, 20],
          ]),
          role: 'ambient',
        },
      ],
    },
  ],
  'donella-hornwood': [
    // The shield fallen flat on the ground: Ser Rodrik comes back with a
    // prisoner held for her murder, in Bran V (chapter 109). The book's alone; episode 15 only orders it. How she
    // dies is not drawn.
    {
      episode: 15,
      chapter: 109,
      value: [
        ...moved(
          MOOSE_SHIELD.slice(0, 6),
          'translate(0 150) scale(1 0.34) translate(0 -150)',
        ),
        { d: 'M10 156 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  'myranda': [
    // The hunting bow with an arrow on its string: she hunts a girl through
    // the forest with Ramsay and his hounds and shoots her in "The Lion and
    // the Rose" (episode 32). The record is the
    // show's alone; Reek I of A Dance with Dragons (chapter 284), where the
    // books' Ramsay hunts a girl with his dogs, orders it.
    {
      episode: 32,
      chapter: 284,
      value: [...HUNTING_BOW, ...HUNTING_ARROW, shadow(84, 158, 34)],
    },
    // The bow fallen at an angle on the ground in 3/4, its string slack, and
    // the arrow lying apart from it (#1667):
    // she dies at Winterfell in "Mother's Mercy" (episode 50). Theon I of A
    // Dance with Dragons (chapter 323), where Theon escapes the castle,
    // orders it. How she dies is not drawn.
    {
      episode: 50,
      chapter: 323,
      value: [
        ...moved(
          [
            ...HUNTING_BOW_LIMBS,
            HUNTING_BOW_GRIP,
            { d: 'M66 30 Q82 92 66 154', role: 'soft' },
          ],
          'translate(0 150) scale(1 0.62) translate(0 -150) translate(-6 32) rotate(-62 85 92)',
        ),
        ...moved(HUNTING_ARROW, 'translate(-14 56) rotate(16 100 92)'),
        { d: 'M8 166 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'three-eyed-crow': [
    // The throne's roots broken off at the height of the seat, their stumps
    // hatched, the ends left hanging from the roof, and the pale root lying
    // cut in a long curve across the floor in front of the empty seat: he
    // is killed in the cave in "The Door" (episode 55). In the books he
    // lives, so the stage is the show's alone and chapter 344 only orders
    // it. How he dies is not drawn. Redrawn by the #1981 audit, so that it
    // can be told from the first drawing at tile size; the accent is the
    // fallen root.
    {
      episode: 55,
      chapter: 344,
      source: 'episode',
      value: [
        ...ROOT_ROOF,
        {
          d: 'M50 12 Q62 28 54 44 L58 50 L52 52 L55 58 M128 14 Q114 28 122 46 L117 52 L123 55 L119 61',
        },
        {
          d: 'M54 92 Q50 82 54 74 L57 78 L59 72 L62 77 L64 73 Q67 84 64 92 M114 98 Q110 88 114 80 L117 84 L119 78 L122 83 L124 79 Q126 90 122 98',
        },
        {
          d: 'M55 88 l7 -4 M56 82 l6 -4 M115 94 l7 -4 M116 88 l6 -4',
          role: 'ambient',
        },
        ...ROOT_SEAT_FRAME,
        {
          d: 'M10 166 Q34 152 62 160 Q92 170 120 160 Q138 154 152 162 M120 160 l6 -8',
          role: 'accent',
        },
        { d: 'M4 152 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'walda-frey': [
    // The balance knocked over on the ground, its beam still tilted up with
    // one pan hanging, the other pan tipped and the silver spilled from it: Ramsay has her and her newborn son killed in "Home" (episode
    // 52). The show's alone; in the books she is alive, so the last chapter
    // orders it. How she dies is not drawn.
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        { d: ellipse(132, 130, 6, 20) },
        { d: 'M128 126 H50 V134 H128' },
        { d: 'M66 134 l3 -4 M86 134 l3 -4 M106 134 l3 -4', role: 'ambient' },
        { d: circle(58, 130, 4), role: 'soft' },
        { d: 'M24 147 L100 93 M27 150 L102 96' },
        { d: 'M101 94 L89 112 M101 94 L113 112', role: 'soft' },
        { d: `${ellipse(101, 112, 12, 3)} M89 112 Q101 122 113 112` },
        { d: `${ellipse(30, 143, 5, 13)} M30 130 Q10 143 30 156` },
        {
          d: `${ellipse(40, 151, 5, 1.8)} ${ellipse(52, 154, 6, 2)} ${ellipse(44, 145, 4, 1.6)} ${ellipse(66, 154, 6, 2)} ${ellipse(80, 155, 5, 1.8)}`,
          role: 'accent',
        },
        { d: 'M8 158 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'harald-karstark': [
    // The banner fallen on its side on the ground, the sunburst still on
    // it: he falls in the battle for Winterfell in "Battle of the Bastards"
    // (episode 59). The record is the show's alone, so the last chapter
    // orders it. How he dies is not drawn.
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        ...moved(
          KARSTARK_BANNER,
          'translate(0 150) scale(1 0.62) translate(0 -150) translate(0 56) rotate(-82 80 80)',
        ),
        { d: 'M8 156 H152', role: 'ambient', dashed: true },
      ],
    },
  ],
  'arnolf-karstark': [
    // A second letter tucked under the first, closed with a plain seal: in
    // Reek III of A Dance with Dragons (chapter 304) Roose tells Ramsay that
    // the Karstarks baited Stannis's trap and that Arnolf will turn on him
    // at Winterfell. The books' Bolton arms, the flayed man, are too fine to
    // read on a seal at tile size, so the seal carries no device. The
    // record is the books' alone; 55, at the same point of the stage,
    // orders it.
    {
      episode: 55,
      chapter: 304,
      source: 'chapter',
      value: [
        { d: 'M70 128 L128 110 L150 126 L92 144 Z' },
        {
          d: `${ellipse(124, 126, 8, 5)} ${ellipse(124, 126, 4, 2.5)}`,
          role: 'soft',
        },
        ...SUNBURST_LETTER,
        shadow(84, 152, 64),
      ],
    },
  ],
  'night-king': [
    // The falx broken off short below its guard, three crystal shards fallen
    // on the snow beneath it, the stub's break and two shards' edges in the
    // accent: Arya drives her Valyrian steel dagger into him in Winterfell's
    // godswood and he shatters into shards of ice, in "The Long Night"
    // (episode 70). The snow line breaks where the left shard stands on it.
    // The stub and the shards are drawn by eye; no frame viewed. The show's
    // alone; chapter 344 only orders it.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        ...CRYSTAL_FALX.slice(0, 4),
        { d: 'M47 74 L30 88 L44 96 L65 70' },
        { d: 'M65 70 L74 84 L44 96' },
        { d: 'M60 146 L74 128 L86 148 Z M74 128 L76 146' },
        { d: 'M96 150 L114 136 L120 154 Z' },
        { d: 'M30 152 L40 140 L50 152 Z' },
        {
          d: 'M81 66 L74 84 M114 136 L120 154 M74 128 L86 148',
          role: 'accent',
        },
        {
          d: 'M9 150 Q20 147.1 32.7 147.2 M46.3 148.2 Q53.9 149.1 62 151 M132 151 l9 -9 M134 158 l17 -3',
          role: 'ambient',
        },
        shadow(80, 162, 50),
      ],
    },
  ],
  'lyanna-mormont': [
    // Her letter torn across, the lower half fallen apart from the upper,
    // one line of writing left on each: a wight giant crushes her in
    // Winterfell's courtyard as she drives dragonglass into its eye, in "The
    // Long Night" (episode 70). The tear stands for her death; neither the
    // letter nor a tear is in the scene. The tear's line is drawn by eye. The
    // show's alone; chapter 344 only orders it.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        {
          d: 'M40 80 L42 112 L60 108 L70 114 L84 104 L96 110 L126 102 L124 72',
        },
        ...SHORT_REPLY.slice(1, 3),
        {
          d: 'M48 124 L60 120 L70 126 L84 116 L96 122 L128 114 L134 146 L50 154 Z',
        },
        { d: 'M56 96 L112 91 M60 136 L100 132', role: 'accent' },
        ...SHORT_REPLY.slice(5, 6),
        shadow(86, 162, 56),
      ],
    },
  ],
  'ned-umber': [
    // The same shield, its manacles and their ring gone, and in their place
    // the Night King's spiral of six arms around a small ring: Edd, Tormund
    // and Beric find his corpse pinned to a wall of Last Hearth's hall inside
    // a spiral of severed limbs, the Night King's warning, in "Winterfell"
    // (episode 68). The sword he swore on is gone with him. The spiral's arms
    // are drawn by eye; no frame viewed. The accent stays the ring at the
    // centre. The show's alone; chapter 344 only orders it.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        ...UMBER_OATH.slice(0, 4),
        { d: circle(78, 74, 7), role: 'accent' },
        {
          d: 'M78 62 Q91 51.5 107 66.2 M88.4 68 Q104 74 99.2 95.2 M88.4 80 Q91 96.5 70.2 103 M78 86 Q65 96.5 49 81.8 M67.6 80 Q52 74 56.8 52.8 M67.6 68 Q65 51.5 85.8 45',
        },
        shadow(80, 152, 54),
      ],
    },
  ],
}
