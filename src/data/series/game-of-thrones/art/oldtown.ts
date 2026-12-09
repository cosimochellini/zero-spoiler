import type { Drawings, Stroke } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/**
 * Xhondo: his feather cloak hung by its collar from a peg, the feathers
 * lying in overlapping rows down to a hem of feather tips. In Samwell III
 * (chapter 252), where the record opens, he wears a feather cloak of black
 * and scarlet, and dives into the canal in it to pull Sam out (A Wiki of
 * Ice and Fire, Xhondo Dhoru, citing Chapter 26). The peg, the collar's
 * clasp and the cut of the cloak are drawn by eye. The far side is
 * hatched; the accent is the hem. The record is the books'.
 */
const FEATHER_CLOAK: Stroke[] = [
  { d: 'M80 24 V34 Q80 38 84 36', role: 'ambient' },
  { d: 'M64 46 Q80 40 96 46 L98 40 Q80 32 62 40 Z' },
  { d: 'M34 146 Q40 72 64 46 M96 46 Q120 72 126 146' },
  {
    d: 'M51.6 72 q4.7 7 9.5 0 q4.7 7 9.5 0 q4.7 7 9.5 0 q4.7 7 9.5 0 q4.7 7 9.5 0 q4.7 7 9.5 0 M43.9 98 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 M39.6 122 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0 q4.5 7 9.0 0',
    role: 'soft',
  },
  { d: 'M80 46 Q76 100 84 146', role: 'soft' },
  {
    d: 'M34 146 q5.1 7 10.2 0 q5.1 7 10.2 0 q5.1 7 10.2 0 q5.1 7 10.2 0 q5.1 7 10.2 0 q5.1 7 10.2 0 q5.1 7 10.2 0 q5.1 7 10.2 0 q5.1 7 10.2 0',
    role: 'accent',
  },
  { d: 'M108 84 l5 -3 M112 106 l5 -3 M114 130 l5 -3', role: 'ambient' },
  { d: circle(80, 43, 3), role: 'soft' },
]

/**
 * Pate: a drawstring purse slumped on the cobbles, with silver coins spilt
 * beside it and a gold dragon lying apart. In the prologue (chapter
 * 226), where the record opens, he steals Archmaester Walgrave's key and a
 * bag of silver stags, trades the key in an alley for the gold dragon he
 * bites, and falls dead in the street (A Wiki of Ice and Fire, Pate
 * (novice), citing the prologue). He is dead from his gate, so the drawing
 * is what he left. The purse's shape and where the coins lie are drawn by
 * eye. The accent is the gold dragon. The record is the books'.
 */
const DROPPED_PURSE: Stroke[] = [
  { d: 'M66 94 Q40 104 40 128 Q40 148 76 148 Q112 148 112 128 Q112 104 88 94' },
  { d: 'M66 94 Q60 82 64 74 Q70 80 76 72 Q82 80 90 74 Q94 82 88 94' },
  { d: 'M66 94 Q77 99 88 94 M86 96 Q100 100 104 112', role: 'soft' },
  { d: 'M70 100 Q62 118 60 140 M84 100 Q92 118 94 140', role: 'soft' },
  { d: 'M104 112 l4 -3 M108 124 l4 -3 M106 138 l4 -3', role: 'ambient' },
  { d: `${ellipse(118, 149, 5, 2)} ${ellipse(124, 143, 5, 2)}` },
  {
    d: `${ellipse(136, 141, 10, 4)} M126 141 v3 a10 4 0 0 0 20 0 v-3`,
    role: 'accent',
  },
  {
    d: 'M14 154 q10 -5 20 0 q10 -5 20 0 q10 -5 20 0 q10 -5 20 0 q10 -5 20 0 q10 -5 20 0 q8 -4 16 0',
    role: 'ambient',
  },
  shadow(84, 160, 60),
]

/**
 * Marwyn: the glass candle burning in his chambers, with a sheet of paper
 * fallen at its foot. In Samwell V (chapter 271), where the record opens,
 * Sam finds it there: three feet tall, slender as a sword, ridged and
 * twisted, glittering black, with a pale flame that does not flicker even
 * when Marwyn shuts the door so hard that papers blow off a table (A Wiki
 * of Ice and Fire, Glass candle, citing Chapter 45). The black glass is
 * hatched; the ridges twist up it. The flame stands straight; it is the
 * accent. The record is the books'.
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
 * Alleras: his longbow strung and standing on its lower tip, with an apple
 * and an arrow on the ground beside it. In the prologue (chapter 226) he
 * shoots the apples Mollander throws over the Honeywine with his
 * goldenheart longbow from the Summer Isles, and lets the last one fall
 * (A Wiki of Ice and Fire, Alleras, citing the prologue); he is named to
 * Sam in Samwell V (chapter 271), where the record opens. The bow's curve,
 * its grip and the arrow are drawn by eye. The accent is the bow's back,
 * the goldenheart wood. The record is the books'.
 */
const GOLDENHEART_BOW: Stroke[] = [
  { d: 'M52 18 Q98 84 52 150', role: 'accent' },
  { d: 'M55 23 Q94 84 55 145', role: 'soft' },
  { d: 'M52 18 L52 150', role: 'soft' },
  { d: 'M73 76 L79 78 M73 92 L79 90 M75 76 V92', role: 'soft' },
  { d: circle(112, 130, 13) },
  {
    d: 'M112 117 Q110 110 114 106 M114 110 Q122 104 126 110 Q120 114 114 110',
    role: 'soft',
  },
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
