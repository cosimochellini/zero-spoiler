import {
  type Drawings,
  moved,
  type Redrawings,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dot, ellipse, shadow } from '~/lib/svg/primitives'

/** A peg rail with its hook, for a thing hung up to be looked at. */
const PEG_RAIL: Stroke[] = [
  { d: 'M50 22 H110', role: 'ambient' },
  { d: 'M80 22 V30 Q80 34 84 33' },
]

/**
 * The outline of the red wolf's hide hung by its head: the ears up and the
 * long muzzle hanging down over the hide, the forelegs hanging at the
 * sides, the hind legs and the bushy tail hanging below.
 */
const WOLF_HIDE_OUTLINE =
  'M64 50 Q62 40 64 32 L66 22 L74 31 Q80 29 86 31 L94 22 L96 32 Q98 40 96 50 Q92 58 88 66 L86 80 Q80 88 74 80 L72 66 Q68 58 64 50 Z M64 50 Q54 54 52 62 L40 72 L38 104 L46 106 L48 82 Q50 110 56 138 L40 160 L50 164 L64 148 Q70 152 75 150 Q70 170 75 186 Q80 194 85 186 Q90 170 85 150 Q90 152 96 148 L110 164 L120 160 L104 138 Q110 110 112 82 L114 106 L122 104 L120 72 L108 62 Q106 54 96 50'
/**
 * What both of Griff's drawings share around the hide: the peg rail and its
 * hook, a soft line down the spine, the claws, the tip of the
 * tail, and the far flank hatched.
 */
const WOLF_HIDE_DETAIL: Stroke[] = [
  ...PEG_RAIL,
  { d: 'M80 92 V146', role: 'soft' },
  {
    d: 'M40 106 l-1 4 M44 107 l0 4 M42 162 l-2 3 M47 163 l-1 4 M118 107 l0 4 M122 106 l1 4 M113 163 l1 4 M118 162 l2 3',
    role: 'soft',
  },
  { d: 'M76 168 Q80 180 84 168', role: 'soft' },
  {
    d: 'M98 96 l5 -3 M100 110 l5 -3 M100 124 l5 -3 M96 138 l5 -3',
    role: 'ambient',
  },
]

/**
 * Griff: the hide of a red wolf, head and all, hung up by its head from a hook,
 * its legs hanging, the cloak that the sellsword who leads the party on the Shy
 * Maid wears when Tyrion meets him in Tyrion III of A Dance with Dragons
 * (chapter 280; A Wiki of Ice and Fire, Jon Connington, citing Chapter 8: a
 * cloak of the hide and head of a red wolf of the Rhoyne). The hook and the
 * hang of the hide are drawn by eye. The hide is red in the books, so the
 * record takes `red`; the accent is the hide. The record is the books'; who he
 * is comes as a stage.
 */
const WOLF_HIDE: Stroke[] = [
  { d: WOLF_HIDE_OUTLINE, role: 'accent' },
  ...WOLF_HIDE_DETAIL,
  shadow(80, 194, 40),
]

/** A heater shield with its far edge turned away and hatched. */
const HEATER_SHIELD: Stroke[] = [
  { d: 'M84 46 H148 V80 Q148 120 116 140 Q84 120 84 80 Z' },
  { d: 'M148 46 L152 50 V82 Q151 122 119 143', role: 'soft' },
  {
    d: 'M149 62 l3 -2 M149 80 l3 -2 M147 98 l3 -2 M141 114 l3 -2 M132 127 l3 -2',
    role: 'ambient',
  },
]

/**
 * A griffin rampant, facing left, with no eye: the hooked beak, the wing
 * raised behind, a taloned foreleg out, the lion's hind legs and tail.
 */
const GRIFFIN =
  'M96 70 Q98 60 108 58 Q115 58 117 65 Q118 72 121 77 L124 56 L129 65 L134 50 L137 63 L143 53 L141 72 Q139 82 131 87 Q136 96 131 104 L135 122 L128 122 L124 108 Q118 111 112 107 L113 122 L106 122 L105 104 Q101 96 105 88 L95 91 L97 86 L90 86 L95 81 L105 79 Q103 74 103 71 Q100 73 96 70 Z'

/**
 * Griff found out: the same red wolf's hide, moved aside, and a heater
 * shield hung beside it with a griffin, the arms of House Connington
 * (Ice and Fire Wiki, House Connington: two griffins on a red and white
 * field; one is drawn). In Tyrion V of A Dance with Dragons (chapter 290)
 * Tyrion works out that Griff is Jon Connington, Rhaegar's friend and the
 * former Hand of the King (A Wiki of Ice and Fire, Chapter 18). The shield
 * is a composition: the house's arms stand for the name. The accent moves
 * to the griffin.
 */
const WOLF_HIDE_GRIFFIN: Stroke[] = [
  ...moved(
    [{ d: WOLF_HIDE_OUTLINE }, ...WOLF_HIDE_DETAIL],
    'translate(-6 30) scale(0.72)',
  ),
  ...HEATER_SHIELD,
  { d: GRIFFIN, role: 'accent' },
  { d: 'M131 104 Q144 108 143 94 M143 94 l3 -5 M143 94 l-2 -5', role: 'soft' },
  shadow(80, 166, 58),
]

/**
 * Haldon: a rack of a healer's things, two shelves on their uprights, with
 * a round stoppered flask, a tall bottle and a lidded pot on the upper
 * shelf, a bundle of herbs hung under it and rolled scrolls on the lower.
 * His cabin on the Shy Maid has racks of ointments, herbs and potions and
 * bins of parchments and scrolls (A Wiki of Ice and Fire, Haldon, citing
 * Tyrion IV, Chapter 14, site 286); he is the halfmaester Tyrion meets in
 * Tyrion III (chapter 280). The shapes are drawn by eye. The accent is the
 * round flask.
 */
const HEALER_RACK: Stroke[] = [
  { d: 'M30 34 V150 M130 34 V150' },
  { d: 'M30 88 H130 M30 148 H130' },
  { d: 'M30 92 H130 M30 152 H130', role: 'soft' },
  {
    d: 'M48 88 Q34 86 34 72 Q34 58 48 56 Q62 58 62 72 Q62 86 48 88 M44 56 V48 H52 V56',
    role: 'accent',
  },
  { d: 'M70 88 V58 Q70 50 76 46 V38 H84 V46 Q90 50 90 58 V88' },
  { d: 'M74 60 H86', role: 'soft' },
  { d: 'M100 88 V64 H124 V88 M98 64 Q112 56 126 64' },
  { d: circle(112, 58, 3), role: 'soft' },
  {
    d: 'M46 92 V100 M42 100 H50 M43 100 Q36 110 36 122 M46 100 V124 M49 100 Q56 110 56 122 M38 112 l-4 2 M54 112 l4 2 M46 114 l-3 3',
    role: 'soft',
  },
  {
    d: `${ellipse(62, 138, 6, 9)} M62 129 H112 M62 147 H112 ${ellipse(112, 138, 6, 9)}`,
  },
  { d: 'M88 132 H120 M88 144 H120 M120 132 Q126 138 120 144', role: 'soft' },
  { d: 'M126 66 l4 -3 M126 78 l4 -3 M126 112 l4 -3', role: 'ambient' },
  shadow(80, 162, 54),
]

/**
 * Duck: a longsword stood on its point with a smith's hammer leaning on it.
 * In Tyrion III of A Dance with Dragons (chapter 280) he tells Tyrion how
 * his father, a smith, made him a longsword that a lord's son took from him,
 * saying he was fit only for a hammer, and how he broke the boy's arms with
 * one (A Wiki of Ice and Fire, Rolly Duckfield, citing Chapter 8). The
 * sword's hilt and the hammer's head are drawn by eye. The accent is the
 * hammer's head.
 */
const SWORD_HAMMER: Stroke[] = [
  { d: circle(64, 28, 5) },
  { d: 'M60 33 H68 V58 H60 Z' },
  { d: 'M60 39 L68 44 M60 46 L68 51', role: 'soft' },
  { d: 'M42 58 H86 V64 H42 Z' },
  { d: 'M57 64 V134 L64 150 L71 134 V64' },
  { d: 'M64 66 V146', role: 'soft' },
  {
    d: 'M68 72 l4 -3 M68 88 l4 -3 M68 104 l4 -3 M68 120 l4 -3',
    role: 'ambient',
  },
  { d: 'M84 150 L112 74 M89 150 L116 76' },
  { d: 'M96 70 L128 82 L124 92 L92 80 Z', role: 'accent' },
  { d: 'M128 82 L132 84 L128 94 L124 92', role: 'soft' },
  { d: 'M24 150 H136', role: 'ambient', dashed: true },
  shadow(80, 156, 48),
]

/**
 * Lemore: a septa's white robe hung from a hook, cinched at the waist with a
 * woven belt in seven bands, and the septa's crystal hung on its cord over
 * the breast. In Tyrion VI of A Dance with Dragons (chapter 294), where the
 * record opens, Haldon tells her he preferred her in her septa's robes (A
 * Wiki of Ice and Fire, Lemore, citing Chapter 22); the same page, citing
 * Tyrion IV (chapter 286), gives her white septa's robes, a seven-coloured
 * woven belt and a crystal pendant. The hook, the cut and the crystal's
 * facets are drawn by eye. The accent is the crystal. The robe is hung, not
 * worn, so her merchant's daughter's dress at Selhorys (294) and her septa's
 * robes again in the stormlands (333) change nothing drawn.
 */
const SEPTA_ROBE: Stroke[] = [
  ...PEG_RAIL,
  {
    d: 'M70 38 Q80 34 90 38 L108 46 Q114 50 114 60 L122 150 H38 L46 60 Q46 50 52 46 Z',
  },
  {
    d: 'M52 46 Q38 60 34 102 H48 Q48 80 52 66 M108 46 Q122 60 126 102 H112 Q112 80 108 66',
  },
  { d: 'M70 38 Q80 50 90 38', role: 'soft' },
  { d: 'M45 88 Q80 94 115 88 M45 95 Q80 101 115 95', role: 'soft' },
  {
    d: 'M55 90 V97 M65 91 V98 M75 92 V99 M85 92 V99 M95 91 V98 M105 90 V97',
    role: 'ambient',
  },
  { d: 'M74 99 L70 128 M82 99 L84 130', role: 'soft' },
  { d: 'M74 40 L80 52 L86 40', role: 'soft' },
  { d: 'M80 52 L91 64 L80 82 L69 64 Z M69 64 H91 M80 52 V82', role: 'accent' },
  { d: 'M58 104 Q56 126 54 146 M102 104 Q104 126 106 146', role: 'soft' },
  {
    d: 'M114 70 l5 -3 M116 90 l5 -3 M117 112 l5 -3 M118 132 l5 -3',
    role: 'ambient',
  },
  shadow(80, 172, 48),
]

/**
 * Young Griff: a heater shield with the three-headed dragon of House
 * Targaryen. In The Lost Lord of A Dance with Dragons (chapter 296), where
 * the record opens, Griff presents him to the Golden Company's officers as
 * Prince Aegon Targaryen, Rhaegar's son (A Wiki of Ice and Fire, Chapter
 * 24). Nothing he carries is told there, so the arms of the house he is
 * presented as stand in, on a shield rather than Viserys's banner. The
 * shield is drawn by eye. The accent is the dragon.
 */
const DRAGON_SHIELD: Stroke[] = [
  { d: 'M36 34 H124 V78 Q124 128 80 152 Q36 128 36 78 Z' },
  { d: 'M124 34 L130 39 V80 Q128 132 85 156', role: 'soft' },
  {
    d: 'M78 88 Q66 80 64 66 L57 65 L63 59 M80 86 V60 L75 55 L83 53 M82 88 Q94 80 96 66 L103 65 L97 59 M76 92 Q64 76 42 64 Q47 74 42 82 Q51 82 53 88 Q46 94 49 101 Q60 96 66 102 Q70 96 77 98 M84 92 Q96 76 118 64 Q113 74 118 82 Q109 82 107 88 Q114 94 111 101 Q100 96 94 102 Q90 96 83 98 M77 98 Q74 110 80 118 Q86 110 83 98 M80 118 Q90 126 82 134 Q74 140 84 146',
    role: 'accent',
  },
  {
    d: 'M125 54 l5 -3 M125 74 l5 -3 M124 96 l5 -3 M118 118 l5 -3 M106 138 l5 -3',
    role: 'ambient',
  },
  shadow(82, 166, 40),
]

/**
 * The widow of the waterfront: an open fan of jade leaves lying on her
 * table, with a silver goblet standing beside it. In Tyrion VII of A Dance
 * with Dragons (chapter 299), the one scene she is in, the gifts she has
 * had that morning at the Merchant's House include a silver goblet and an
 * ornate fan of thin jade leaves (A Wiki of Ice and Fire, Widow of the
 * waterfront, citing Chapter 27). The fan's leaves and the goblet's shape
 * are drawn by eye. The accent is the fan's edge of leaves.
 */
const JADE_FAN: Stroke[] = [
  { d: 'M10 134 H150 M10 134 L6 142 H154 L150 134', role: 'soft' },
  {
    d: 'M22 120 Q18 104 22 90 Q24 78 32 70 Q38 60 48 54 Q58 48 70 46 Q82 46 92 50 Q102 56 108 64',
    role: 'accent',
  },
  {
    d: 'M62 126 L22 120 M62 126 L22 90 M62 126 L32 70 M62 126 L48 54 M62 126 L70 46 M62 126 L92 50 M62 126 L108 64',
    role: 'soft',
  },
  { d: 'M40 116 Q38 98 48 86 Q58 76 74 74 Q88 76 96 84' },
  { d: circle(62, 126, 3) },
  { d: ellipse(124, 78, 16, 5) },
  { d: 'M108 78 Q110 100 124 104 Q138 100 140 78' },
  {
    d: 'M124 104 V124 M114 128 Q124 122 134 128 Q124 132 114 128',
    role: 'soft',
  },
  { d: 'M134 86 l4 -3 M133 96 l4 -3', role: 'ambient' },
  shadow(84, 150, 62),
]

/** A wide robe hung from the hook, its sleeves hanging and its neck open. */
const WIDE_ROBE: Stroke[] = [
  ...PEG_RAIL,
  {
    d: 'M70 38 Q80 34 90 38 L112 46 Q120 50 120 62 L124 150 H36 L40 62 Q40 50 48 46 Z',
  },
  {
    d: 'M48 46 Q34 58 28 100 H42 Q44 80 46 66 M112 46 Q126 58 132 100 H118 Q116 80 114 66',
  },
  { d: 'M70 38 Q80 52 90 38', role: 'soft' },
  { d: 'M60 66 Q56 110 54 140 M100 66 Q104 110 106 140', role: 'soft' },
]
/** Moqorro's iron staff stood upright, topped with a dragon's head. */
const IRON_STAFF: Stroke[] = [
  { d: 'M139 150 V40 M145 150 V40' },
  {
    d: 'M146 40 Q150 30 144 24 Q138 20 130 22 L114 25 L110 29 L122 31 L111 35 L114 39 L128 38 Q136 42 139 40 Z',
  },
  { d: 'M142 22 L154 14 M137 21 L146 9', role: 'soft' },
  shadow(88, 166, 60),
]

/**
 * Moqorro: his scarlet robe hung from a hook, cut wide, with flames
 * embroidered round its hem and its cuffs, and his iron staff stood beside
 * it, topped with a dragon's head with no eye and its jaws open. In Tyrion
 * VIII of A Dance with Dragons (chapter 305), where the record opens, the
 * red priest aboard the cog is as wide as two men, wears scarlet robes with
 * orange satin flames at the sleeves, collar and hems, and carries an iron
 * staff as tall as he is with a dragon's head at its top (A Wiki of Ice and
 * Fire, Moqorro, citing Chapter 33). The record takes `orange`, the satin
 * flames, which take the accent: his later robe has no red, so red, which
 * needs a red mark at every stage, stays off him. The hook, the cut, the
 * flames and the head's shape are drawn by eye.
 */
const DRAGON_STAFF: Stroke[] = [
  ...WIDE_ROBE,
  {
    d: 'M40 146 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 M30 96 q2 -6 4 0 q2 -6 4 0 q2 -6 4 0 M120 96 q2 -6 4 0 q2 -6 4 0 q2 -6 4 0',
    role: 'accent',
  },
  {
    d: 'M112 72 l5 -3 M114 92 l5 -3 M116 112 l5 -3 M118 132 l5 -3',
    role: 'ambient',
  },
  ...IRON_STAFF,
]

/**
 * Moqorro's new robe: the same cut hung on the same hook, without the
 * flames, its cloth hatched across for the black, with a band at the breast
 * and one at the hem for the gold, the accent moved to the bands; the staff
 * stands beside it as before. His red garb was ruined in the sea, and
 * Victarion has Tom Tidewood make him new robes from the black and gold of
 * the Greyjoy sails (A Wiki of Ice and Fire, Moqorro, citing Chapter 63,
 * site 335, at the end of the paragraph). The page dates the new robes no
 * later than 335, so the pin is the latest it supports; the exact chapter
 * is an owner check. Where the gold lies on the cloth is drawn by eye.
 */
const SAILCLOTH_ROBE: Stroke[] = [
  ...WIDE_ROBE,
  {
    d: 'M45 74 Q80 80 115 74 M45 80 Q80 86 115 80 M37 136 Q80 142 123 136 M37 142 Q80 148 123 142',
    role: 'accent',
  },
  {
    d: 'M46 96 l8 -8 M48 112 l10 -10 M64 124 l12 -12 M86 120 l12 -12 M98 104 l10 -10 M104 122 l10 -10 M44 128 l8 -8',
    role: 'ambient',
  },
  ...IRON_STAFF,
]

/**
 * The gilded collar's band seen from above, with its clasp in front; the
 * first drawing tilts it.
 */
const COLLAR_BAND: Stroke[] = [
  { d: ellipse(80, 80, 44, 16), role: 'accent' },
  { d: 'M36 80 V90 A44 16 0 0 0 124 90 V80' },
  { d: ellipse(80, 80, 36, 11), role: 'soft' },
  { d: 'M76 94 H84 V104 H76 Z', role: 'soft' },
  { d: 'M110 98 l3 -4 M116 94 l3 -4', role: 'ambient' },
]
/** The collar's two little bells, hung from its sides. */
const COLLAR_BELLS =
  'M46 106 V110 M42 122 Q42 112 46 110 Q50 112 50 122 L52 124 H40 Z M119 85 V89 M115 101 Q115 91 119 89 Q123 91 123 101 L125 103 H113 Z'

/**
 * Yezzan zo Qaggaz: one of the gilded iron collars his slaves wear, closed
 * on its clasp, with a little bell hung from each side. In Tyrion X of A
 * Dance with Dragons (chapter 319), where the record opens, he buys Tyrion
 * and Penny, and the slaves of his collection wear gilded collars with a
 * pair of tiny bells, so they tinkle with every step (A Wiki of Ice and
 * Fire, Yezzan zo Qaggaz, citing Chapter 47). His name is incised on the
 * collars; there is no lettering here. The band and the bells' shapes are
 * drawn by eye. The accent is the gilded band.
 */
const GILDED_COLLAR: Stroke[] = [
  ...moved(COLLAR_BAND, 'rotate(-16 80 86)'),
  { d: COLLAR_BELLS },
  { d: `${dot(46, 126)} ${dot(119, 105)}`, role: 'soft' },
  shadow(80, 146, 44),
]

/**
 * The same collar lying open on the ground, its clasp undone and fallen out
 * in front, one bell lying beside it and the other rolled away. The accent
 * stays on the band.
 */
const OPEN_COLLAR: Stroke[] = [
  { d: 'M68.6 125.5 A44 16 0 1 1 91.4 125.5', role: 'accent' },
  {
    d: 'M36 110 V120 A44 16 0 0 0 68.6 135.5 V125.5 M124 110 V120 A44 16 0 0 1 91.4 135.5 V125.5',
  },
  { d: 'M47 110 A36 11 0 0 1 113 110', role: 'soft' },
  { d: 'M76 146 L86 144 L88 150 L78 152 Z', role: 'soft' },
  {
    d: 'M24 134 Q30 126 38 128 Q40 132 36 140 L36 143 L22 138 Z M132 146 Q128 138 134 134 Q140 134 144 142 L146 144 L132 148 Z',
  },
  { d: 'M108 128 l3 -4 M114 124 l3 -4', role: 'ambient' },
  { d: 'M12 150 H148', role: 'ambient', dashed: true },
  shadow(80, 156, 58),
]

/**
 * Ben Plumm: a cyvasse board seen from a corner, its squares drawn in, with
 * the dragon piece stood in the middle among a few plain pieces and a
 * mountain. In Tyrion X of A Dance with Dragons (chapter 319) Tyrion beats
 * him at cyvasse at Yezzan's feast, and in Tyrion XI (chapter 329), where
 * the record opens, he talks Ben into letting him join the company and
 * offers him a game, after telling him he may have more Targaryen blood
 * than he thinks (A Wiki of Ice and Fire, Chapters 47 and 57). The dragon
 * is the game's strongest piece (A Wiki of Ice and Fire, Cyvasse). The
 * pieces' carving is drawn by eye. The accent is the dragon.
 */
const CYVASSE_BOARD: Stroke[] = [
  { d: 'M16 112 L80 88 L144 112 L80 136 Z' },
  { d: 'M16 112 V118 L80 142 L144 118 V112', role: 'soft' },
  {
    d: 'M32 106 L96 130 M48 100 L112 124 M64 94 L128 118 M32 118 L96 94 M48 124 L112 100 M64 130 L128 106',
    role: 'ambient',
  },
  {
    d: 'M72 104 Q70 92 76 86 Q72 78 70 70 L61 70 L63 66 L58 64 L68 60 Q76 60 79 68 Q82 76 84 84 Q92 74 104 68 Q101 76 104 82 Q97 82 96 88 Q92 86 86 90 Q90 98 88 104',
    role: 'accent',
  },
  {
    d: `${ellipse(80, 104, 11, 3.5)} M69 104 V109 A11 3.5 0 0 0 91 109 V104`,
    role: 'soft',
  },
  {
    d: `M40 112 V104 ${circle(40, 101, 3)} M108 120 V112 ${circle(108, 109, 3)}`,
  },
  { d: 'M110 104 L118 92 L126 104 M114 98 L118 102', role: 'soft' },
  shadow(80, 150, 62),
]

/**
 * Harry Strickland: an elephant, side on and with no eye, its trunk curled
 * down and a tusk out. In The Lost Lord of A Dance with Dragons (chapter
 * 296), where Griff brings the prince to the Golden Company's camp, its
 * captain-general is fond of elephants (A Wiki of Ice and Fire, Harry
 * Strickland, citing Chapter 24); he is named in The Griffin Reborn
 * (chapter 333), where the record opens. The beast's shape is drawn by eye.
 * The accent is the ear, the mark that still reads at tile size.
 */
const ELEPHANT: Stroke[] = [
  {
    d: 'M124 80 Q122 52 92 50 Q70 48 60 58 Q46 54 38 66 Q32 78 36 92 Q34 106 30 118 Q28 130 36 130 Q40 126 40 116 Q44 102 50 98 Q54 102 56 108 V148 H68 V118 Q90 124 104 118 V148 H116 V112 Q126 100 124 80 Z',
  },
  { d: 'M60 60 Q78 58 80 78 Q78 96 62 94 Q56 80 60 60', role: 'accent' },
  { d: 'M48 96 Q44 108 30 106' },
  { d: 'M76 120 V146 M96 120 V146', role: 'soft' },
  { d: 'M124 84 Q132 96 128 110 M126 110 l2 6 l2 -6', role: 'soft' },
  { d: 'M74 112 l4 -3 M86 114 l4 -3 M98 112 l4 -3', role: 'ambient' },
  { d: 'M20 148 H140', role: 'ambient', dashed: true },
  shadow(80, 154, 50),
]

/**
 * The sixth stage's cast on Tyrion's road and the Golden Company (#1957),
 * drawn by #1958, keyed by record id. All ten are the books' alone.
 */
export const ROAD_DRAWINGS = {
  'griff': WOLF_HIDE,
  'haldon': HEALER_RACK,
  'duck': SWORD_HAMMER,
  'lemore': SEPTA_ROBE,
  'young-griff': DRAGON_SHIELD,
  'widow-of-the-waterfront': JADE_FAN,
  'moqorro': DRAGON_STAFF,
  'yezzan-zo-qaggaz': GILDED_COLLAR,
  'ben-plumm': CYVASSE_BOARD,
  'harry-strickland': ELEPHANT,
} satisfies Drawings

/** The cast on Tyrion's road drawn again later in the story. */
export const roadRedrawn: Redrawings = {
  'griff': [
    // The red wolf's hide moved aside and a shield with a griffin of House
    // Connington hung beside it: Tyrion works out who he is in Tyrion V of
    // A Dance with Dragons (chapter 290), the books' alone, as his role
    // step says. Episode 53, the step's, only orders it.
    { episode: 53, chapter: 290, source: 'chapter', value: WOLF_HIDE_GRIFFIN },
  ],
  'moqorro': [
    // The robe made new from the Greyjoy sails, black and gold, the flames
    // gone: his red garb was ruined in the sea (no later than Chapter 63, site 335), the
    // books' alone. Episode 59, the season-6 episode at the same point of
    // the stage, only orders it.
    { episode: 59, chapter: 335, source: 'chapter', value: SAILCLOTH_ROBE },
  ],
  'yezzan-zo-qaggaz': [
    // The collar lying open on the ground, its clasp undone and its bells
    // loose: his death, filed at The Spurned Suitor (chapter 332), the
    // books' alone, as his status is. That status cites the Game of Thrones
    // Wiki's Yezzan page ("In the books") and the German Ice and Fire wiki's
    // synopsis, where the Tattered Prince tells Quentyn he is dead. Episode
    // 59 only orders it.
    { episode: 59, chapter: 332, source: 'chapter', value: OPEN_COLLAR },
  ],
}
