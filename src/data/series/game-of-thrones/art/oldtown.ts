import type { Drawings, Redrawings, Stroke } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * What both of Xhondo's drawings share: the hook, the collar with its
 * clasp, the cloak's shoulders falling to an opening down the front, its
 * drape, a row of feather tips across it and the far side hatched.
 */
const FEATHER_CAPE: Stroke[] = [
  { d: 'M80 24 V34 Q80 38 84 36', role: 'ambient' },
  { d: 'M66 46 Q80 40 94 46 L96 40 Q80 34 64 40 Z' },
  { d: circle(80, 43, 3), role: 'soft' },
  {
    d: 'M66 46 Q50 52 44 70 Q36 110 32 148 M94 46 Q110 52 116 70 Q124 110 128 148 M77 47 Q75 100 74 148 M83 47 Q85 100 86 148',
  },
  {
    d: 'M36 112 q1.3 10 4.5 12 q3.1 -2 4.5 -12 M45 112 q1.3 10 4.5 12 q3.1 -2 4.5 -12 M54 112 q1.3 10 4.5 12 q3.1 -2 4.5 -12 M63 112 q1.3 10 4.5 12 q3.1 -2 4.5 -12 M88 112 q1.3 10 4.5 12 q3.1 -2 4.5 -12 M97 112 q1.3 10 4.5 12 q3.1 -2 4.5 -12 M106 112 q1.3 10 4.5 12 q3.1 -2 4.5 -12 M115 112 q1.3 10 4.5 12 q3.1 -2 4.5 -12',
    role: 'soft',
  },
  { d: 'M54 60 Q48 90 46 106 M106 60 Q112 90 114 106', role: 'soft' },
  { d: 'M118 80 l5 -3 M121 100 l5 -3 M123 124 l5 -3', role: 'ambient' },
]
/**
 * Xhondo: his feather cloak hung by its collar from a hook, open down the
 * front, its lower half long feathers ending in a hem of feather tips. In
 * Samwell III (chapter 252), where the record opens, he wears a feather
 * cloak of black and scarlet, and dives into the canal in it to pull Sam
 * out (A Wiki of Ice and Fire, Xhondo Dhoru, citing Chapter 26). The
 * hook, the clasp, the cut and the feathers' shapes are drawn by eye. The
 * accent is the hem. The record is the books'; the ruined cloak is a
 * stage.
 */
const FEATHER_CLOAK: Stroke[] = [
  ...FEATHER_CAPE,
  {
    d: 'M32 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M42.5 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M53 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M63.5 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M86 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M96.5 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M107 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M117.5 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16',
    role: 'accent',
  },
  {
    d: 'M37.2 124 V160 M47.8 124 V160 M58.2 124 V160 M68.8 124 V160 M91.2 124 V160 M101.8 124 V160 M112.2 124 V160 M122.8 124 V160',
    role: 'soft',
  },
]

/** One long feather lying loose, its tip at the origin. */
const LOOSE_FEATHER: Stroke = {
  d: 'M0 0 Q-6 22 0 40 Q6 22 0 0 M0 4 V36',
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
 * The fifth stage's people of Sam's road to Oldtown (#1845), all the
 * books': the Summer Islander who pulls him from a canal in Braavos, and
 * the Citadel's novice, archmaester and acolyte (#1853), keyed by record
 * id.
 */
export const OLDTOWN_DRAWINGS = {
  xhondo: FEATHER_CLOAK,
  pate: DROPPED_PURSE,
  marwyn: GLASS_CANDLE,
  alleras: GOLDENHEART_BOW,
} satisfies Drawings

/** Sam's road to Oldtown drawn again later in the story. */
export const oldtownRedrawn: Redrawings = {
  xhondo: [
    // The same cloak ruined: two of its long feathers gone from the hem and
    // lying fallen under it. A Wiki of Ice and Fire's Xhondo Dhoru page
    // cites Samwell IV (chapter 261) for the feather cloak ruined when he
    // dove into the canal, and for Sam giving him his sword and scabbard to
    // make up for it. The record is the books'; episode 47,
    // which adapts the same chapter for Aemon's death, orders it. Which
    // feathers are lost, and how, is drawn by eye.
    {
      episode: 47,
      chapter: 261,
      value: [
        ...FEATHER_CAPE,
        {
          d: 'M32 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M53 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M63.5 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M86 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M96.5 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16 M117.5 148 q1.6 14 5.2 16 q3.7 -2 5.2 -16',
          role: 'accent',
        },
        {
          d: 'M37.2 124 V160 M58.2 124 V160 M68.8 124 V160 M91.2 124 V160 M101.8 124 V160 M122.8 124 V160',
          role: 'soft',
        },
        { ...LOOSE_FEATHER, transform: 'translate(36 168) rotate(-76)' },
        { ...LOOSE_FEATHER, transform: 'translate(98 170) rotate(-100)' },
        { d: 'M14 170 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
}
