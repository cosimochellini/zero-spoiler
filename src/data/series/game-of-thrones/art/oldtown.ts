import type { Drawings, Redrawings, Stroke } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * What both of Xhondo's drawings share: the peg rail and its hook, the
 * collar with its clasp, the cloak's squared shoulders falling straight to
 * the hem, a fold down each side and the feathers hatched across it.
 */
const FEATHER_CAPE: Stroke[] = [
  { d: 'M50 22 H110', role: 'ambient' },
  { d: 'M80 22 V32 Q80 38 86 36' },
  { d: 'M68 46 Q80 40 92 46 L93 40 Q80 34 67 40 Z' },
  { d: circle(80, 43, 3), role: 'soft' },
  {
    d: 'M68 46 L42 54 Q34 58 35 70 L32 150 M92 46 L118 54 Q126 58 125 70 L128 150',
  },
  { d: 'M50 64 Q46 100 44 140 M110 64 Q114 100 116 140', role: 'soft' },
  {
    d: 'M38 76 l3 5 l3 -5 M54 80 l3 5 l3 -5 M62 96 l3 5 l3 -5 M40 100 l3 5 l3 -5 M52 112 l3 5 l3 -5 M94 96 l3 5 l3 -5 M100 80 l3 5 l3 -5 M114 76 l3 5 l3 -5 M106 110 l3 5 l3 -5 M116 100 l3 5 l3 -5',
    role: 'ambient',
  },
]
/** The right half of the cloak's hem, a run of feather tips. */
const RIGHT_HEM =
  'M90 150 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12'
/**
 * Xhondo: his feather cloak hung by its collar from a hook on a peg rail,
 * open down the front, its feathers hatched across it and its hem a run of
 * feather tips. In Samwell III (chapter 252), where the record opens, he
 * wears a feather cloak of black and scarlet, and dives into the canal in
 * it to pull Sam out (A Wiki of Ice and Fire, Xhondo Dhoru, citing Chapter
 * 26). The rail, the hook, the clasp, the cut and the feathers' shapes are
 * drawn by eye. The accent is the hem. The record is the books'; the
 * ruined cloak is a stage.
 */
const FEATHER_CLOAK: Stroke[] = [
  ...FEATHER_CAPE,
  { d: 'M78 47 L70 150 M82 47 L90 150' },
  {
    d: `M32 150 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 l3.8 12 l3.8 -12 ${RIGHT_HEM}`,
    role: 'accent',
  },
  shadow(80, 172, 46),
]

/** One long feather lying loose, its tip at the origin. */
const LOOSE_FEATHER: Stroke = {
  d: 'M0 0 Q-6 18 0 34 Q6 18 0 0 M0 4 V30',
  role: 'soft',
}

/**
 * Pate: a drawstring purse fallen on the ground, tied shut, with the gold
 * dragon lying beside it. In the prologue (chapter 226), where the record
 * opens, he steals Archmaester Walgrave's key and a bag of silver stags,
 * trades the key in an alley for a gold dragon he bites, and falls dead
 * (A Wiki of Ice and Fire, Pate (novice), citing the prologue). He is dead
 * from his gate, so the drawing is what he left: the bag and the coin. The
 * purse's shape, and the two lying side by side, are drawn by eye. The
 * accent is the gold dragon. The record is the books'.
 */
const DROPPED_PURSE: Stroke[] = [
  { d: 'M66 94 Q40 104 40 128 Q40 148 76 148 Q112 148 112 128 Q112 104 88 94' },
  { d: 'M66 94 Q60 82 64 74 Q70 80 76 72 Q82 80 90 74 Q94 82 88 94' },
  { d: 'M66 94 Q77 99 88 94 M86 96 Q100 100 104 112', role: 'soft' },
  { d: 'M70 100 Q62 118 60 140 M84 100 Q92 118 94 140', role: 'soft' },
  { d: 'M104 112 l4 -3 M108 124 l4 -3 M106 138 l4 -3', role: 'ambient' },
  {
    d: `${ellipse(132, 143, 10, 4)} M122 143 v3 a10 4 0 0 0 20 0 v-3`,
    role: 'accent',
  },
  { d: 'M20 150 H148', role: 'ambient', dashed: true },
  shadow(84, 158, 58),
]

/**
 * Marwyn: the glass candle burning in his chambers, with a sheet of paper
 * on the floor by it. In Samwell V (chapter 271), where the record opens,
 * Sam finds it there: a black obsidian candle about a yard high, thin as a
 * blade, ridged and spiralled, its pale flame steady even when Marwyn's
 * slammed door sends papers flying from a table (A Wiki of Ice and Fire,
 * Glass candle, citing Chapter 45). Where the sheet lands is drawn by eye.
 * The black glass is hatched; the ridges twist up it. The flame stands
 * straight; it is the accent. The record is the books'.
 */
const GLASS_CANDLE: Stroke[] = [
  { d: 'M70 150 L78 44 Q80 40 82 44 L90 150 Z' },
  { d: 'M80 150 Q73 128 79 108 Q85 88 79 68 Q77 54 80 44', role: 'soft' },
  {
    d: 'M72 132 L88 120 M73 112 L87 100 M75 92 L85 82 M76 72 L84 64',
    role: 'soft',
  },
  {
    d: 'M86 136 l3 -2 M85 116 l3 -2 M84 96 l3 -2 M83 76 l2 -2',
    role: 'ambient',
  },
  { d: 'M80 38 Q72 28 80 12 Q88 28 80 38 Z', role: 'accent' },
  { d: 'M80 34 Q77 28 80 22', role: 'soft' },
  { d: 'M100 150 L126 143 L140 150 L114 157 Z M134 147 q3 -4 6 -1' },
  { d: 'M20 150 H98', role: 'ambient', dashed: true },
  shadow(80, 156, 26),
]

/**
 * Alleras: his longbow strung and standing on its lower tip, with an arrow
 * on the ground beside it. In the prologue (chapter 226) he shoots the
 * apples Mollander throws over the Honeywine with his goldenheart longbow
 * from the Summer Isles (A Wiki of Ice and Fire, Alleras, citing the
 * prologue); he is named to
 * Sam in Samwell V (chapter 271), where the record opens. The bow's curve,
 * its grip and the arrow are drawn by eye. The accent is the bow's back,
 * the goldenheart wood. The record is the books'.
 */
const GOLDENHEART_BOW: Stroke[] = [
  { d: 'M52 18 Q98 84 52 150', role: 'accent' },
  { d: 'M55 23 Q94 84 55 145', role: 'soft' },
  { d: 'M52 18 L52 150', role: 'soft' },
  { d: 'M73 76 L79 78 M73 92 L79 90 M75 76 V92', role: 'soft' },
  { d: 'M78 147 H144 M144 147 l-6 -3 M144 147 l-6 3' },
  {
    d: 'M78 147 l-4 -4 M78 147 l-4 4 M83 147 l-4 -4 M83 147 l-4 4',
    role: 'soft',
  },
  { d: 'M24 150 H140', role: 'ambient', dashed: true },
  shadow(90, 156, 50),
]

/**
 * Randyll Tarly: Heartsbane, his house's Valyrian steel greatsword, as the
 * show has it, sheathed and laid on two antler rests on a mantel at Horn
 * Hill. In "Blood of My Blood" (episode 56) he points it out at dinner and
 * says it will never go to Samwell. Its look is the show's alone, the
 * reference game-of-thrones.md names: the Game of Thrones Wiki's
 * Heartsbane page shows it above the hearth there, says it is kept on a
 * mantel in an antler sword stand, gives the hilt as a bow and arrow (the
 * crossguard the bow's limbs, the pommel the arrow's fletching) and the
 * wooden scabbard a large gnarl at its centre. The books give no picture
 * of it: A Wiki of Ice and Fire only lists it among the objects of Catelyn
 * II of A Clash of Kings (chapter 96), his book gate, and they say he
 * wields it in battle (the wiki's Randyll Tarly page). No page says it
 * rests in its scabbard there; the rests, the mantel, the grip's wrap and
 * the grain are drawn by eye. The scabbard's underside and the shade under
 * the mantel are hatched; the accent is the crossguard's bow.
 */
const HEARTSBANE: Stroke[] = [
  { d: 'M14 124 H146 L140 118 H20 Z' },
  { d: 'M14 124 V130 H146 V124' },
  {
    d: 'M30 136 l6 -4 M54 136 l6 -4 M78 136 l6 -4 M102 136 l6 -4 M124 136 l6 -4',
    role: 'ambient',
  },
  {
    d: 'M66 118 Q62 104 64 94 Q60 84 54 78 M64 94 Q70 86 72 78 M64 106 Q58 102 54 104',
  },
  {
    d: 'M120 118 Q124 104 122 94 Q126 84 132 78 M122 94 Q116 86 114 78 M122 106 Q128 102 132 104',
  },
  { d: 'M12 62 L26 70 L12 78 M18 63 L26 70 L18 77' },
  { d: 'M26 66 H44 M26 74 H44' },
  { d: 'M31 66 l4 8 M37 66 l4 8', role: 'soft' },
  {
    d: 'M45 42 Q40 38 46 37 Q56 54 48 70 Q56 86 46 103 Q40 102 45 98',
    role: 'accent',
  },
  { d: 'M50 62 H128 Q146 64 152 70 Q146 76 128 78 H50 Z' },
  { d: 'M50 62 V78', role: 'soft' },
  { d: ellipse(92, 70, 8, 3.5), role: 'soft' },
  { d: 'M58 66 Q74 64 84 68 M102 72 Q116 75 130 72', role: 'soft' },
  {
    d: 'M60 78 l4 -3 M74 78 l4 -3 M110 78 l4 -3 M124 78 l4 -3',
    role: 'ambient',
  },
]

/**
 * The fifth stage's people of Sam's road to Oldtown (#1845), all the
 * books': the Summer Islander who pulls him from a canal in Braavos, and
 * the Citadel's novice, archmaester and acolyte (#1853); and the sixth
 * stage's Randyll Tarly (#1961), his father at Horn Hill on the road
 * (#1962). Keyed by record id.
 */
export const OLDTOWN_DRAWINGS = {
  'xhondo': FEATHER_CLOAK,
  'pate': DROPPED_PURSE,
  'marwyn': GLASS_CANDLE,
  'alleras': GOLDENHEART_BOW,
  'randyll-tarly': HEARTSBANE,
} satisfies Drawings

/** Sam's road to Oldtown drawn again later in the story. */
export const oldtownRedrawn: Redrawings = {
  xhondo: [
    // The same cloak ruined, a whole run of the hem's feathers gone on the
    // left and fallen in a heap under it, and Sam's sword in its scabbard
    // hung by its belt from the same hook. A Wiki of Ice and Fire's Xhondo
    // Dhoru page cites Samwell IV (chapter 261) for the feather cloak ruined
    // when he dove into the canal, and for Sam giving him his sword and
    // scabbard to make up for it. The record is the books'; episode 47,
    // which adapts the same chapter for Aemon's death, orders it. Which
    // feathers are lost, and how the sword hangs, is drawn by eye. The
    // accent moves to the scabbard.
    {
      episode: 47,
      chapter: 261,
      value: [
        ...FEATHER_CAPE,
        { d: 'M78 47 L71.6 128 M82 47 L90 150' },
        {
          d: `M32 150 l3.8 12 l3.8 -12 L42 128 l4 6 l3 -7 l4 5 l3 -6 l4 6 l3 -7 l4 4 L71.6 128 ${RIGHT_HEM}`,
          role: 'soft',
        },
        { d: 'M80 36 L70 92 M84 36 L92 92 M70 92 Q81 98 92 92', role: 'soft' },
        { d: `${circle(81, 58, 4)} M78 62 H84 V78 H78 Z M68 78 H94 V83 H68 Z` },
        { d: 'M76 83 V150 Q81 160 86 150 V83', role: 'accent' },
        { ...LOOSE_FEATHER, transform: 'translate(30 168) rotate(-84)' },
        { ...LOOSE_FEATHER, transform: 'translate(36 162) rotate(-104)' },
        { ...LOOSE_FEATHER, transform: 'translate(46 168) rotate(-66)' },
        { d: 'M14 170 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
}
