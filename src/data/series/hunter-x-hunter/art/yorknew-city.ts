import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import { circle, dots, ellipse, shadow } from '~/lib/svg/primitives'

import { NEN_NEEDLE } from './arena-abilities'

/**
 * Baise's lipstick standing open: both her drawings keep it, and so does
 * Instant Lover's.
 */
const LIPSTICK: Stroke[] = [
  { d: 'M62 150 V96 M98 96 V150' },
  { d: ellipse(80, 150, 18, 5) },
  { d: ellipse(80, 96, 18, 5) },
  { d: `M68 96 V80 H92 V96 ${ellipse(80, 80, 12, 3.5)}`, role: 'soft' },
  { d: 'M70 80 V60 L90 48 V80', role: 'accent' },
  { d: 'M90 108 l6 -4 M90 122 l6 -4 M90 136 l6 -4', role: 'ambient' },
]

/** The lipstick's cap lying on its side. */
const LIPSTICK_CAP: Stroke[] = [
  {
    d: 'M112 152 L136 144 M115 162 L139 154 M136 144 C141 143 142 153 139 154',
    role: 'soft',
  },
  {
    d: 'M112 152 C107 153 110 163 115 162 C120 161 117 151 112 152',
    role: 'soft',
  },
]

/**
 * A pair of lips in tint, the sign of Baise's kiss: drawn as a symbol, never
 * as part of a face (owner, 2026-11-16). Instant Lover draws it.
 */
const KISS: Stroke[] = [
  {
    d: 'M98 98 C102 93 106 88 110 88 C113 88 115 90 116 91 C117 90 119 88 122 88 C126 88 130 93 134 98 C128 106 122 110 116 110 C110 110 104 106 98 98 Z',
    role: 'accent',
  },
  { d: 'M98 98 C108 100 124 100 134 98', role: 'soft' },
]

/**
 * The head of one of Squala's dogs, side on, in silhouette with no muzzle
 * line: the drop ear is the accent. The dogs the wiki names (a Dalmatian, a
 * Golden Retriever, a Bloodhound, chapter 109) all have drop ears.
 */
const DOG_HEAD: Stroke[] = [
  {
    d: 'M60 80 C50 76 34 74 30 68 C28 62 40 58 52 56 C58 48 64 44 72 46 C84 48 90 58 92 72',
  },
  {
    d: 'M68 48 C60 50 56 60 58 72 C62 76 68 72 70 64 C72 58 74 52 74 48',
    role: 'accent',
  },
]

/** The same dog sitting, its haunch and tail on the ground. */
const DOG: Stroke[] = [
  ...DOG_HEAD,
  { d: 'M92 72 C102 82 116 94 121 112 C126 128 123 144 110 150 H88' },
  { d: 'M60 80 C58 100 62 122 64 150 H78 L78 112', role: 'soft' },
  { d: 'M88 150 C88 132 96 120 110 120', role: 'soft' },
  { d: 'M110 150 C124 151 136 150 146 146' },
  { d: 'M108 104 l7 -5 M112 116 l7 -5 M114 130 l7 -5', role: 'ambient' },
]

/**
 * The outline of one of Tocino's figures in black: the hood up with its
 * opening dark and empty, the robe's collar, body and sleeves. Eleven Black
 * Children draws the figures behind with it.
 */
const TOCINO_ROBE_OUTLINE: Stroke[] = [
  { d: 'M67 40 C62 26 68 10 80 8 C92 10 98 26 93 40' },
  { d: 'M72 39 C70 28 74 18 80 17 C86 18 90 28 88 39', role: 'soft' },
  { d: 'M73 33 L85 22 M74 38 L88 26 M81 39 L88 33', role: 'ambient' },
  { d: ellipse(80, 40, 13, 4) },
  {
    d: 'M67 40 L46 50 L32 112 M47 117 L54 82 L44 172 H116 L106 82 L113 117 M128 112 L114 50 L93 40',
  },
]

/**
 * One of Tocino's figures in black: an empty hooded robe, its far half
 * hatched.
 */
const TOCINO_ROBE: Stroke[] = [
  ...TOCINO_ROBE_OUTLINE,
  { d: 'M32 112 A8 3.5 12 1 0 47 117 A8 3.5 12 1 0 32 112', role: 'soft' },
  { d: 'M128 112 A8 3.5 -12 1 1 113 117 A8 3.5 -12 1 1 128 112', role: 'soft' },
  { d: 'M80 44 V172 M62 100 Q58 136 56 170', role: 'soft' },
  {
    d: 'M88 64 l12 -9 M88 86 l14 -10 M88 108 l15 -11 M88 130 l16 -11 M88 152 l17 -12 M90 170 l14 -10',
    role: 'ambient',
  },
]

/** The figure's sword, the guard in tint. */
const TOCINO_SWORD: Stroke[] = [
  { d: 'M117 104 L148 30 L152 34 L124 106' },
  { d: 'M110 100 L130 110', role: 'accent' },
  { d: 'M118 108 L114 118 M124 110 L120 120', role: 'soft' },
]

/** Dalzollene's screen on its stand, the frame in tint and its side hatched. */
const DALZOLLENE_SCREEN: Stroke[] = [
  { d: 'M24 44 L118 32 L122 118 L28 126 Z', role: 'accent' },
  { d: 'M32 52 L110 42 L114 110 L36 117 Z', role: 'soft' },
  { d: 'M118 32 L130 40 L134 120 L122 118' },
  {
    d: 'M126 56 l4 -3 M126 76 l4 -3 M127 96 l4 -3 M128 114 l4 -3',
    role: 'ambient',
  },
  { d: 'M72 122 L68 148 M86 121 L90 148', role: 'soft' },
  { d: ellipse(79, 152, 28, 6) },
]

/**
 * Ivlenkov's black suit jacket in 3/4, buttoned over a round front, the far
 * sleeve turning away and hatched, the tie in tint.
 */
const IVLENKOV_JACKET: Stroke[] = [
  {
    d: 'M66 38 L38 50 L24 124 M38 128 L46 86 C34 118 38 150 52 170 H102 C110 150 112 120 106 86 L108 120 M118 118 L110 46 L92 38',
  },
  { d: 'M24 124 A7 3 12 1 0 38 128 A7 3 12 1 0 24 124', role: 'soft' },
  { d: 'M118 118 A5 2.5 -12 1 1 108 120 A5 2.5 -12 1 1 118 118', role: 'soft' },
  { d: 'M66 38 L76 88 L92 38 M66 38 Q79 46 92 38', role: 'soft' },
  {
    d: 'M75 46 H81 L83 52 L80 80 L78 84 L76 80 L73 52 Z M73 52 H83',
    role: 'accent',
  },
  {
    d: `M76 88 C90 108 94 140 84 170 ${dots([
      [88, 108],
      [91, 130],
    ])}`,
    role: 'soft',
  },
  {
    d: 'M96 92 l8 -6 M98 112 l8 -6 M98 134 l8 -6 M96 156 l8 -6 M110 70 l4 -3 M112 90 l4 -3 M113 108 l4 -3',
    role: 'ambient',
  },
]

/** What both of the Cemetery Building's drawings keep. */
const CEMETERY_BUILDING: Stroke[] = [
  { d: 'M6 150 V120 H20 V150' },
  { d: 'M6 120 L11 117 H25 V147 L20 150 M20 120 L25 117', role: 'soft' },
  { d: 'M26 150 L26 128 L34.5 128' },
  { d: 'M26 128 L31 125 L34.5 125', role: 'soft' },
  { d: 'M128 150 V124 H144 V150' },
  { d: 'M128 124 L133 121 H149 V147 L144 150 M144 124 L149 121', role: 'soft' },
  { d: 'M34 150 L34 18 L70 10 L70 104.5' },
  { d: 'M90 104.5 L90 10 L126 18 L126 150' },
  {
    d: 'M41 26 L41 140 M48 25 L48 140 M55 23 L55 113.2 M62 22 L62 104 M98 22 L98 104 M105 23 L105 113.2 M112 25 L112 140 M119 26 L119 140',
    role: 'soft',
  },
  { d: 'M76 34 V104 M80 20 V104 M84 34 V104', role: 'accent' },
  { d: 'M54 150 V116 L62 104 H98 L106 116 V150 M50 116 H110' },
  { d: 'M68 150 V126 H92 V150 M80 126 V150' },
  { d: 'M60 124 V150 M100 124 V150', role: 'soft' },
  { d: 'M-2 150 H162', role: 'ambient' },
]

/**
 * Uvogin's bearskin vest in 3/4, open at the front: shaggy fur at the collar
 * and armholes, the fur edging in tint, the far panel turning away hatched.
 */
const UVOGIN_VEST: Stroke[] = [
  { d: 'M62 32 L34 42 C44 54 44 72 36 82 L32 152 H76 L78 66 Z' },
  { d: 'M96 32 L114 40 C106 52 106 70 112 80 L116 150 L92 152 L90 66 Z' },
  { d: 'M62 32 Q79 40 96 32 M76 148 C80 146 88 146 92 148', role: 'soft' },
  {
    d: 'M62 32 L67.6 34.5 L66 40.5 L71.6 43 L70 49 L75.6 51.5 L74 57.5 L79.6 60 L78 66 M32 152 L35.4 157.2 L39.3 152.3 L42.8 157.5 L46.7 152.7 L50.1 157.8 L54 153 L57.4 158.2 L61.3 153.3 L64.8 158.5 L68.7 153.7 L72.1 158.8 L76 154 M96 32 L91.3 35.6 L94.5 40.5 L89.8 44.1 L93 49 L88.3 52.6 L91.5 57.5 L86.8 61.1 L90 66 M92 152 L95.4 156.7 L98 151.5 L101.4 156.2 L104 151 L107.4 155.7 L110 150.5 L113.4 155.2 L116 150',
    role: 'accent',
  },
  {
    d: 'M34 42 l-4 -4 M39.6 51.9 l-5 -1 M41.8 62.8 l-5 0 M40.5 73.2 l-5 1 M114 40 l4 -4 M109.5 49.9 l5 -1 M107.8 60.8 l5 0 M108.7 71.2 l5 1 M68 30 l-1 -5 M79 36 v-5 M90 30 l1 -5',
    role: 'soft',
  },
  { d: 'M46 98 l5 4 M42 120 l5 4 M48 140 l5 4 M58 86 l5 4', role: 'soft' },
  {
    d: 'M95 88 l9 -6 M95 108 l10 -7 M96 128 l10 -7 M97 146 l9 -6',
    role: 'ambient',
  },
]

// Uvogin’s mane spreads past the fur shoulders.
const UVOGIN: Stroke[] = [
  {
    d: 'M49 102 L12 109 L33 87 L7 92 L32 65 L9 59 L35 53 L15 27 L47 39 L37 12 L64 28 L71 4 L88 25 L105 6 L106 33 L139 14 L122 43 L153 36 L129 61 L154 74 L129 77 L148 102 L111 95',
  },
  {
    d: 'M49 90 L40 61 L56 68 L48 47 L72 57 L81 41 L94 56 L117 46 L106 70 L119 65 L108 92',
  },
  {
    d: 'M55 71 L66 85 L79 88 L94 84 L102 71 M25 76 L37 71 M118 38 L110 44 M82 32 L76 23',
    role: 'soft',
  },
  ...moved(UVOGIN_VEST, 'translate(28 69) scale(0.66)'),
]

/**
 * Rabid Dog's long-sleeved shirt in 3/4, its high neck a tube seen from a
 * little above, in tint, the far sleeve turning away and the far side
 * hatched.
 */
const RABID_DOG_SHIRT: Stroke[] = [
  {
    d: `${ellipse(80, 28, 14, 4.5)} M66 28 V46 C70 52 90 52 94 46 V28`,
    role: 'accent',
  },
  { d: 'M66 36 C70 41 90 41 94 36', role: 'soft' },
  {
    d: 'M66 46 L40 56 L28 130 M42 134 L50 90 L50 172 H106 L106 90 L110 126 M120 124 L112 56 L94 46',
  },
  { d: 'M28 130 A7 3 12 1 0 42 134 A7 3 12 1 0 28 130', role: 'soft' },
  { d: 'M120 124 A5 2.5 -12 1 1 110 126 A5 2.5 -12 1 1 120 124', role: 'soft' },
  { d: 'M94 52 V172 M38 82 l5 10 M68 120 Q70 146 66 168', role: 'soft' },
  {
    d: 'M96 92 l8 -6 M96 114 l8 -6 M96 136 l8 -6 M96 158 l8 -6 M112 72 l4 -3 M113 90 l4 -3 M114 108 l4 -3',
    role: 'ambient',
  },
]

/** The mound Worm comes up through, on its ground line. */
const WORM_MOUND: Stroke[] = [
  { d: 'M10 150 C26 118 54 102 80 102 C106 102 134 118 150 150' },
  { d: 'M4 150 H156', role: 'ambient' },
  {
    d: dots([
      [34, 138],
      [126, 140],
      [50, 124],
      [112, 122],
      [140, 146],
    ]),
    role: 'soft',
  },
  { d: 'M112 112 l6 -3 M124 122 l6 -3 M134 134 l6 -3', role: 'ambient' },
]

/**
 * Pakunoda's long suit jacket in 3/4, cut low, the lapels in tint, the far
 * sleeve turning away and the far side hatched.
 */
const PAKUNODA_JACKET: Stroke[] = [
  {
    d: 'M66 36 L40 46 L28 128 M42 132 L48 86 C44 120 46 150 50 172 H108 C110 150 110 120 106 86 L108 120 M118 118 L112 46 L94 36',
  },
  {
    d: 'M66 36 L78 100 L94 36 M66 36 L72 70 L78 100 M94 36 L86 70 L78 100',
    role: 'accent',
  },
  { d: 'M28 128 A7 3 12 1 0 42 132 A7 3 12 1 0 28 128', role: 'soft' },
  { d: 'M118 118 A5 2.5 -12 1 1 108 120 A5 2.5 -12 1 1 118 118', role: 'soft' },
  {
    d: `M78 100 C82 126 84 150 82 172 ${dots([
      [76, 118],
      [77, 138],
    ])}`,
    role: 'soft',
  },
  { d: 'M38 78 l5 9 M62 130 Q64 150 60 170', role: 'soft' },
  {
    d: 'M94 104 l8 -6 M96 126 l8 -6 M97 148 l8 -6 M109 64 l4 -3 M110 82 l4 -3 M111 100 l4 -3',
    role: 'ambient',
  },
]

// Pakunoda’s side-parted bob, cut short at the nape.
const PAKUNODA: Stroke[] = [
  {
    d: 'M48 71 Q30 16 69 14 Q108 3 112 43 L119 66 L103 62 L100 73 Q96 46 72 26 Q66 52 48 71 Z',
  },
  {
    d: 'M51 53 Q51 27 67 21 M79 20 Q103 25 105 53 M58 55 L64 64 L78 70 L95 57',
    role: 'soft',
  },
  ...moved(PAKUNODA_JACKET, 'translate(17 42) scale(0.8)'),
]

/**
 * Open rings of aura round the jacket's near cuff, where her hand reads a
 * memory by touch: her first Hatsu has no object of its own, so it is
 * drawn as open lines, never the accent.
 */
const PAKUNODA_READING: Stroke = {
  transform: 'translate(17 42) scale(0.8)',
  d: 'M24 140 A12 12 0 0 0 46 140 M18 144 A18 18 0 0 0 52 144 M12 148 A24 24 0 0 0 58 148',
  role: 'ambient',
}

/**
 * Pakunoda's six-shot revolver from the side in 3/4, the cylinder's face
 * turned to the reader with its chambers and the grip's far side hatched:
 * Memory Bomb and both her later stages draw it.
 */
const PAKUNODA_REVOLVER: Stroke[] = [
  {
    d: 'M64 80 H52 L46 84 L40 78 L36 80 L42 90 L48 100 H64 M48 100 L36 146 Q35 152 41 152 H52 Q57 152 58 147 L64 104',
  },
  { d: 'M64 80 H90 V104 H64 Z M95 86 H126 V95 H95 M120 86 V82 H124 V86' },
  { d: 'M64 88 H90 M64 96 H90', role: 'soft' },
  {
    d: `${ellipse(91, 92, 5, 12)} ${dots([
      [91, 84],
      [93.5, 88],
      [93.5, 96],
      [91, 100],
      [88.5, 96],
      [88.5, 88],
    ])} ${ellipse(126, 90.5, 2, 4.5)}`,
    role: 'soft',
  },
  {
    d: 'M64 104 C64 118 82 118 84 104 M70 104 C70 110 72 112 74 112',
    role: 'soft',
  },
  { d: 'M44 116 l8 -4 M42 128 l8 -4 M40 140 l8 -4', role: 'ambient' },
]

/** A conjured Memory Bomb in tint, leaving the revolver's muzzle. */
const MEMORY_BOMB_SHOT: Stroke[] = [
  {
    d: 'M132 86 H144 C150 86 154 90.5 154 90.5 C154 90.5 150 95 144 95 H132 Z',
    role: 'accent',
  },
  { d: 'M130 80 l4 -4 M130 101 l4 4', role: 'ambient' },
]

/**
 * The open mouth of Kortopi's vase seen from above and the round of its
 * foot: the vase's depth, kept apart so a copy in tint stays one stroke.
 */
const VASE_DEPTH: Stroke = {
  d: `${ellipse(48, 66.6, 6.5, 1.7)} M38 150 C42 154 54 154 58 150`,
  role: 'soft',
}

/**
 * The long spear Bonolenov conjures with Battle Cantabile: Prologue,
 * standing upright, its blade and shaft in tint. His Battle Cantabile
 * stages and the ability's drawing keep it.
 */
export const BONOLENOV_SPEAR: Stroke[] = [
  {
    d: 'M101 46 L106 178 M100 46 C93 38 93 20 101 6 C109 20 109 38 102 46 Z',
    role: 'accent',
  },
  { d: 'M101 12 V40 M97 52 H105 M97 57 H106', role: 'soft' },
]

/**
 * One of Bonolenov's boxing gloves lying on its side, its thumb and cuff:
 * his first drawing and his Battle Cantabile stage keep it.
 */
export const BONOLENOV_GLOVE: Stroke[] = [
  {
    d: 'M18 154 C18 144 28 140 40 140 C54 140 60 150 60 160 C60 170 54 176 40 176 C28 176 18 172 18 166 Z M18 152 H6 V170 H18',
    role: 'soft',
  },
  { d: 'M30 166 C26 158 32 152 40 154', role: 'soft' },
]

/** The canister of Blinky, the vacuum cleaner Shizuku conjures, in 3/4. */
const BLINKY_CANISTER: Stroke[] = [
  { d: 'M28 152 V112 C28 92 44 84 64 84 C84 84 100 92 100 112 V152 Z' },
  { d: 'M56 85 C62 77 70 74 78 74 C98 74 114 82 114 102 V142 L100 152' },
  { d: 'M100 112 L114 102', role: 'soft' },
]

/**
 * Blinky's side hatched, its hose curling to the nozzle on the floor and
 * the air drawn in by it. Blinky's own drawing puts a face on the canister;
 * Shizuku's stage leaves it out.
 */
const BLINKY_HOSE: Stroke[] = [
  { d: 'M104 140 l7 -6 M104 126 l7 -6 M104 112 l7 -6', role: 'ambient' },
  {
    d: 'M92 76 C100 48 138 40 144 68 C148 88 140 116 140 140 M100 80 C106 60 132 54 136 72 C140 90 132 116 132 140',
  },
  { d: 'M124 140 H148 L154 154 H120 Z' },
  { d: 'M104 156 h10 M108 150 h8 M106 162 h10', role: 'ambient' },
]

/**
 * Shizuku's black-framed glasses folded and standing in 3/4, the frames in
 * tint, the folded arms crossing behind the clear lenses.
 */
const SHIZUKU_GLASSES: Stroke[] = [
  // Shizuku’s layered bob, high neck and cross pendant.
  {
    d: 'M35 124 L12 132 L23 119 L11 121 Q23 110 18 78 C12 28 40 14 75 20 C112 8 145 38 137 79 Q132 108 149 119 L132 116 L143 129 L114 121',
  },
  {
    d: 'M26 88 L38 57 L43 80 L55 49 L59 76 L73 43 L79 81 L93 55 L105 77 L109 56 L127 85 M48 121 L58 132 L80 139 L104 119',
  },
  {
    d: 'M29 70 Q26 33 64 28 M83 27 Q120 20 130 60 M22 111 L29 102 M126 104 L134 112',
    role: 'soft',
  },
  {
    d: 'M49 129 L46 146 L21 155 L10 172 M108 122 L112 144 L139 152 L150 171 M47 143 Q79 161 112 142',
  },
  { d: 'M41 148 L80 164 L119 146 M80 163 V181 M73 170 H87' },

  {
    d: 'M34 96 Q34 86 44 86 H66 Q74 86 74 96 V108 Q74 118 64 118 H44 Q34 118 34 108 Z M88 92 Q88 84 95 84 H112 Q118 84 118 92 V104 Q118 112 111 112 H95 Q88 112 88 104 Z',
    role: 'accent',
  },
  { d: 'M74 96 Q81 89 88 93' },
  { d: 'M34 94 L24 86 M118 90 L131 82', role: 'soft' },
  { d: 'M40 112 l10 -10 M94 108 l8 -8', role: 'ambient' },
]

/** One of the vases Kortopi copies, standing, its mouth seen from above. */
export const KORTOPI_VASE: Stroke[] = [
  {
    d: `${ellipse(48, 66, 10, 3)} M38 66 H58 M40 66 C40 80 28 90 28 112 C28 134 34 146 38 150 H58 C62 146 68 134 68 112 C68 90 56 80 56 66`,
  },
]

/** Basho's writing brush, its tip in tint and the handle's shade hatched. */
const BASHO_BRUSH: Stroke[] = [
  { d: 'M34 58 L42 50 L100 108 L92 116 Z' },
  { d: 'M92 116 L100 108 L107 115 L99 123 Z', role: 'soft' },
  {
    d: 'M99 123 C102 132 110 138 120 138 C119 129 113 121 107 115',
    role: 'accent',
  },
  { d: 'M48 68 l4 -4 M60 80 l4 -4 M72 92 l4 -4', role: 'ambient' },
]

/**
 * Owl's cloth knotted into a bundle, seen in 3/4 a little from above: the
 * knot on top with its two ends lying over in tint, the folds gathered up
 * into it and the far side hatched. His drawing and Fun Fun Cloth's keep it.
 */
const OWL_BUNDLE: Stroke[] = [
  {
    d: 'M24 146 C14 118 36 92 66 88 M94 88 C124 92 146 118 136 146 C120 158 40 158 24 146',
  },
  { d: ellipse(80, 86, 14, 7) },
  {
    d: 'M68 82 C58 74 44 74 34 84 C44 86 56 90 67 90 M92 82 C104 72 120 74 128 86 C118 88 104 90 93 90',
    role: 'accent',
  },
  {
    d: 'M70 92 C56 106 46 124 44 148 M80 93 V154 M90 92 C104 106 114 124 116 150 M66 90 C50 98 36 112 30 128',
    role: 'soft',
  },
  {
    d: 'M118 110 l8 -6 M122 124 l9 -7 M124 138 l9 -7 M110 98 l6 -5',
    role: 'ambient',
  },
]

/**
 * The same cloth lying open and flat on the ground, the knot undone and
 * its two ends loose in tint: Owl's presumed death for a chapter reader.
 */
const OWL_CLOTH_OPEN: Stroke[] = [
  {
    d: 'M12 164 C26 146 52 140 74 144 C96 138 130 142 150 158 C134 174 98 178 76 174 C50 178 26 174 12 164 Z',
  },
  {
    d: 'M74 144 C70 132 60 126 46 128 C54 134 62 140 70 146 M98 141 C106 128 120 124 134 128 C124 134 114 140 106 143',
    role: 'accent',
  },
  {
    d: 'M34 166 C50 158 64 160 80 166 M94 156 C110 162 124 162 138 158 M60 152 C72 156 84 154 94 150',
    role: 'soft',
  },
  { d: 'M110 170 l8 -5 M124 168 l8 -5 M136 164 l7 -5', role: 'ambient' },
]

/**
 * The Yorknew City records (#900), each at its named scene: first-pass
 * drawings, graded and redrawn in #901.
 */
/** Neon's stack of blank sheets in 3/4, its edge hatched. */
export const NEON_SHEETS: Stroke[] = [
  { d: 'M22 130 L98 110 L140 138 L64 160 Z' },
  { d: 'M22 130 V138 L64 168 L140 146 V138' },
  { d: 'M22 134 L64 164 L140 142', role: 'soft' },
  { d: 'M30 126 L96 108 M100 112 L134 134', role: 'soft' },
  {
    d: 'M78 164 l3 -5 M96 159 l3 -5 M114 153 l3 -5 M130 148 l3 -5',
    role: 'ambient',
  },
]

/** The pen her power guides, the nib in tint. */
export const NEON_PEN: Stroke[] = [
  { d: 'M44 48 L52 42 L114 112 L106 118 Z' },
  { d: 'M44 48 C40 44 46 38 52 42', role: 'soft' },
  { d: 'M58 62 L66 56 M62 66 L96 104', role: 'soft' },
  { d: 'M106 118 L118 132 L114 112', role: 'accent' },
  { d: 'M70 76 l4 -4 M80 88 l4 -4 M90 100 l4 -4', role: 'ambient' },
]

/**
 * One of Franklin's hands from the little finger's side, pointing to the
 * right with its four fingers spread and cut at the last joint, each tip
 * hanging below its finger on a short chain, in tint, and a streak of aura
 * flying on from each. Drawn about the origin. Franklin's drawing and
 * Double Machine Gun's keep it.
 */
const MACHINE_GUN_HAND: Stroke[] = [
  { d: 'M12.4 -16.3 C2 -20 -12 -14 -50 -10 M13.5 15.4 C2 20 -12 18 -50 16' },
  {
    d: 'M12.4 -16.3 L40 -39.4 M18.2 -9.4 L45.8 -32.5 M18.3 -9.2 L57.1 -18.9 M20.5 -0.5 L59.3 -10.1 M20.5 -0.6 L57.8 6.6 M18.8 8.2 L56.1 15.5 M18.8 8.1 L43.1 25.7 M13.5 15.4 L37.8 33',
  },
  {
    d: 'M40 -39.4 A4.5 2.2 50 1 0 45.8 -32.5 A4.5 2.2 50 1 0 40 -39.4 M57.1 -18.9 A4.5 2.2 76 1 0 59.3 -10.1 A4.5 2.2 76 1 0 57.1 -18.9 M57.8 6.6 A4.5 2.2 101 1 0 56.1 15.5 A4.5 2.2 101 1 0 57.8 6.6 M43.1 25.7 A4.5 2.2 126 1 0 37.8 33 A4.5 2.2 126 1 0 43.1 25.7',
    role: 'soft',
  },
  {
    d: 'M23.2 -25.3 L28.9 -18.4 M31.9 -12.6 L34.1 -3.9 M34.2 2.1 L32.5 10.9 M30.2 16.3 L24.9 23.6 M-6 -6 C0 -2 2 6 -2 12',
    role: 'soft',
  },
  {
    d: 'M42.9 -32.5 V-27.5 M39.9 -27.5 H45.9 V-23.5 C45.9 -20.5 39.9 -20.5 39.9 -23.5 Z M58.2 -10.1 V-5.1 M55.2 -5.1 H61.2 V-1.1 C61.2 1.9 55.2 1.9 55.2 -1.1 Z M56.9 15.5 V20.5 M53.9 20.5 H59.9 V24.5 C59.9 27.5 53.9 27.5 53.9 24.5 Z M40.5 33 V38 M37.5 38 H43.5 V42 C43.5 45 37.5 45 37.5 42 Z',
    role: 'accent',
  },
  {
    d: 'M49 -41.1 L62.8 -52.7 M66 -16.5 L83.4 -20.8 M64.8 12.6 L82.5 16 M46.9 34.1 L61.5 44.7',
    role: 'ambient',
  },
]

/**
 * Uvogin's right fist driven down into the ground, the knuckles in tint,
 * and the crater it blasts open: Big Bang Impact's drawing and Uvogin's
 * stage keep it.
 */
const BIG_BANG_IMPACT: Stroke[] = [
  { d: 'M68 6 L70 64 M104 6 L102 66' },
  { d: 'M58 100 C56 88 58 74 64 66 C68 60 102 60 106 68 L110 98 L106 122' },
  { d: 'M70 104 V124 M82 104 V124 M94 104 V124', role: 'soft' },
  {
    d: 'M58 100 C70 94 90 94 100 98 C107 101 106 109 99 110 C88 112 72 109 59 106',
  },
  { d: 'M94 100 C97 100 99 102 99 105', role: 'soft' },
  {
    d: 'M58 106 V124 C58 132 70 132 70 124 C70 132 82 132 82 124 C82 132 94 132 94 124 C94 132 106 132 106 122',
    role: 'accent',
  },
  {
    d: 'M54 132 C30 132 10 138 8 146 C8 156 40 164 80 164 C120 164 152 156 152 146 C150 138 130 132 112 132',
  },
  { d: 'M26 146 C40 160 120 160 134 146', role: 'soft' },
  {
    d: 'M20 142 l8 -6 M34 140 l8 -6 M118 140 l8 -6 M132 142 l8 -6',
    role: 'ambient',
  },
  {
    d: 'M12 128 l-8 -6 M28 120 l-6 -8 M132 120 l6 -8 M148 128 l8 -6 M10 168 l-6 6 M150 168 l6 6',
    role: 'ambient',
  },
]

/**
 * Shalnark's demon-shaped phone standing in 3/4: a horned head on top with
 * a bat's wings spread in tint, the blank screen and keys on the front and
 * the side hatched. Black Voice's drawing and his own stage keep it.
 */
const SHALNARK_PHONE: Stroke[] = [
  {
    d: 'M56 78 H86 Q90 78 90 82 V150 Q90 154 86 154 H56 Q52 154 52 150 V82 Q52 78 56 78 Z',
  },
  { d: 'M56 78 L62 72 H92 Q96 72 96 76 V146 L90 152 M90 82 L95 75' },
  { d: 'M58 86 H84 V114 H58 Z', role: 'soft' },
  {
    d: 'M60 124 h6 M69 124 h6 M78 124 h6 M60 133 h6 M69 133 h6 M78 133 h6 M60 142 h6 M69 142 h6 M78 142 h6',
    role: 'soft',
  },
  { d: 'M70 72 C68 62 86 62 84 72 M71 66 L66 56 L74 63 M83 66 L88 56 L80 63' },
  {
    d: 'M70 68 C62 58 48 54 36 58 C40 62 40 66 37 70 C43 69 47 71 49 75 C54 71 60 71 64 73 M84 68 C92 58 106 54 118 58 C114 62 114 66 117 70 C111 69 107 71 105 75 C100 71 94 71 90 73',
    role: 'accent',
  },
  {
    d: 'M91 96 l5 -4 M91 112 l5 -4 M91 128 l5 -4 M91 144 l4 -3',
    role: 'ambient',
  },
]

/** The open arcs of Black Voice's control, going out from the phone. */
const BLACK_VOICE_ARCS: Stroke = {
  d: 'M104 98 Q112 106 104 114 M112 90 Q124 106 112 122 M120 82 Q136 106 120 130',
  role: 'ambient',
}

/** The base of Shalnark's laptop in 3/4, its rows of keys. */
const LAPTOP_BASE: Stroke[] = [
  { d: 'M24 140 L96 156 L140 128 L70 114 Z' },
  { d: 'M24 140 V146 L96 162 L140 134 V128', role: 'soft' },
  {
    d: 'M45.5 135.7 L52.7 137.2 M55.8 137.9 L63 139.5 M66.1 140.1 L73.3 141.7 M76.4 142.4 L83.6 143.9 M86.7 144.6 L93.9 146.2 M54.7 130.4 L61.8 131.9 M64.9 132.6 L72.1 134.1 M75.1 134.8 L82.3 136.3 M85.4 136.9 L92.5 138.5 M95.6 139.1 L102.8 140.6 M63.8 125.2 L70.9 126.6 M74 127.3 L81.1 128.8 M84.2 129.4 L91.3 130.9 M94.3 131.5 L101.5 133 M104.5 133.6 L111.6 135.1',
    role: 'soft',
  },
]

/** The same laptop open, the lid's frame in tint and the screen blank. */
const LAPTOP: Stroke[] = [
  ...LAPTOP_BASE,
  { d: 'M70 114 L80 44 L148 60 L140 128', role: 'accent' },
  { d: 'M77 108 L85 52 L141 65 L134 121 Z', role: 'soft' },
  { d: 'M92 106 l10 -40 M104 110 l8 -32', role: 'ambient' },
]

// Shalnark’s rounded crop, notched fringe and high vest collar.
const SHALNARK_HEAD: Stroke[] = [
  {
    d: 'M38 76 C18 43 40 12 70 15 L62 8 L82 14 C118 12 137 46 119 78 L109 48 L102 62 L97 41 L84 67 L82 39 L70 58 L66 44 L52 64 L51 46 Z',
  },
  {
    d: 'M43 65 L52 81 L73 93 H84 L109 78 L116 63 M53 83 L40 87 L46 108 L62 100 L78 112 L96 99 L113 106 L119 86 L104 82',
  },
  {
    d: 'M41 45 Q50 21 75 21 M90 22 Q108 24 116 44 M54 85 L62 100 M103 85 L96 99',
    role: 'soft',
  },
]

/**
 * Shalnark's laptop made smaller, its frame softened, and his phone with
 * Black Voice's arcs standing beside it on the same floor: his two stages
 * keep them.
 */
const SHALNARK_GEAR: Stroke[] = [
  ...moved(SHALNARK_HEAD, 'translate(72 5) scale(0.62)'),

  ...moved(softened(LAPTOP), 'translate(4 80) scale(0.55)'),
  ...moved(
    [...SHALNARK_PHONE, BLACK_VOICE_ARCS],
    'translate(62 58) scale(0.7)',
  ),
]

/**
 * Melody's brimmed hat in 3/4, the band in tint, the crown's far side
 * hatched.
 */
const MELODY_HAT: Stroke[] = [
  // Melody’s rounded ears and long hair tucked under the brim.
  {
    d: 'M42 98 Q18 93 23 115 Q27 129 42 124 L29 154 L46 145 L41 164 L60 146 L58 130 M118 98 Q142 93 137 115 Q133 129 118 124 L131 154 L114 145 L119 164 L100 146 L102 130',
  },
  {
    d: 'M43 104 Q44 134 80 139 Q116 134 117 104 M59 142 Q80 153 101 142 M47 159 Q64 168 80 173 Q96 168 113 159',
  },
  {
    d: 'M31 112 Q29 103 38 107 M129 112 Q131 103 122 107 M48 120 L48 137 M112 120 L112 137',
    role: 'soft',
  },
  ...moved(
    [
      { d: ellipse(80, 130, 58, 16) },
      { d: 'M22 130 V134 C40 150 120 150 138 134 V130', role: 'soft' },
      { d: 'M44 128 C40 96 50 66 80 64 C110 66 120 96 116 128' },
      { d: 'M44 128 C58 138 102 138 116 128' },
      {
        d: 'M45 116 C60 126 100 126 115 116 M44 106 C60 116 100 116 116 106',
        role: 'accent',
      },
      { d: 'M66 68 C72 76 88 76 94 68', role: 'soft' },
      { d: 'M104 78 l6 -4 M108 90 l6 -4 M110 100 l5 -3', role: 'ambient' },
    ],
    'translate(-4 -51) scale(1.05)',
  ),
]

/**
 * Feitan's bandana in 3/4, worn over the lower face and tied behind, its
 * underside hatched and the skull crest on it in tint, as a symbol.
 */
const FEITAN_BANDANA: Stroke[] = [
  // Feitan’s uneven fringe hangs over the skull scarf.
  {
    d: 'M37 81 L26 51 L34 55 L31 33 L42 39 Q46 19 70 17 L66 10 Q109 13 117 44 L125 38 L117 77 L104 54 L100 70 L87 40 L79 66 L73 51 L61 69 L63 45 L48 66 L46 53 Z',
  },
  {
    d: 'M43 48 Q48 30 63 26 M78 20 Q101 28 107 49 M70 27 L68 39',
    role: 'soft',
  },

  {
    d: 'M118 80 C96 74 64 70 46 76 C40 80 34 88 36 94 C38 104 40 116 44 126 C58 134 74 136 88 130 C100 120 110 104 118 98 Z',
  },
  {
    d: 'M42 110 C56 112 74 114 92 112 M46 122 C60 126 76 126 90 122',
    role: 'soft',
  },
  {
    d: `M66 92 C66 82 82 82 82 92 C82 96 80 98 78 99 V103 H70 V99 C68 98 66 96 66 92 Z ${circle(71, 92, 1.8)} ${circle(77, 92, 1.8)}`,
    role: 'accent',
  },
  {
    d: 'M118 82 C126 78 132 84 128 90 C124 96 118 94 118 88 M126 92 L146 122 L138 126 L122 96 M128 86 L152 100 L148 108 L124 92',
    role: 'soft',
  },
  {
    d: 'M56 130 l5 -6 M68 132 l5 -6 M80 130 l5 -6 M92 124 l5 -6',
    role: 'ambient',
  },
]

/**
 * Phinks's pharaoh headdress in 3/4: the cloth falling to its lappets over
 * the broad collar of his necklace, the far side hatched, the golden cobra
 * raised at its brow in tint.
 */
const PHINKS_NEMES: Stroke[] = [
  // Phinks’s square jaw, broad shoulders and flared collar.
  {
    d: 'M65 80 L69 104 L76 111 H87 L94 103 L95 80 M44 117 L18 130 L7 162 M113 113 L144 130 L155 161',
  },
  {
    d: 'M30 126 Q44 162 80 163 Q119 162 132 126 M24 130 Q44 174 80 174 Q120 173 138 130',
  },
  {
    d: 'M40 143 L35 151 M53 154 L49 162 M68 162 L66 170 M91 161 L93 171 M105 155 L111 164 M118 144 L125 151 M54 51 Q60 40 69 40 M91 40 Q102 42 104 52',
    role: 'soft',
  },

  {
    d: 'M50 52 C52 30 102 28 108 48 L116 104 L106 114 L100 108 L96 68 H64 L60 110 L52 120 L38 108 Z',
  },
  { d: 'M54 62 C66 56 92 56 104 60', role: 'soft' },
  { d: 'M52 118 L54 136 H64 L62 110 M100 108 L100 132 H107 L107 114' },
  {
    d: 'M80 56 C74 50 73 38 80 32 C87 38 86 50 80 56 Z M75 60 C70 64 76 70 82 66 C88 62 86 58 82 57',
    role: 'accent',
  },
  {
    d: 'M34 122 C50 146 106 146 122 122 M44 126 C58 140 98 140 112 126',
    role: 'soft',
  },
  { d: 'M100 80 l8 -5 M101 94 l8 -5 M103 106 l6 -4', role: 'ambient' },
]

/**
 * Phinks's fist from the front, its knuckles and folded thumb soft, and
 * the forearm under it: his Ripper Cyclotron stage and the ability's
 * drawing keep it.
 */
const PHINKS_FIST: Stroke[] = [
  {
    d: 'M94 112 C94 104 106 104 106 112 C106 104 118 104 118 112 C118 104 130 104 130 112 C130 104 142 104 142 112 V134 C142 144 132 148 118 148 C104 148 94 144 94 134 Z',
  },
  {
    d: 'M106 112 V122 M118 112 V122 M130 112 V122 M94 128 C104 124 114 126 120 132',
    role: 'soft',
  },
  { d: 'M104 147 L100 176 M132 147 L136 176' },
]

/**
 * One of Shalnark's antennas, tip down at the origin, a demon's head with
 * spread wings at its top: his Autopilot stage and the ability's drawing
 * keep it.
 */
const SHALNARK_ANTENNA: Stroke[] = [
  { d: 'M0 0 L-2 -40 H2 Z' },
  {
    d: 'M-5 -40 C-6 -48 6 -48 5 -40 M-4 -46 L-7 -52 L-2 -48 M4 -46 L7 -52 L2 -48 M-4 -44 C-10 -50 -18 -50 -22 -46 C-18 -44 -16 -42 -16 -40 C-12 -42 -8 -42 -5 -41 M4 -44 C10 -50 18 -50 22 -46 C18 -44 16 -42 16 -40 C12 -42 8 -42 5 -41',
    role: 'soft',
  },
]

const CHROLLO_COAT: Stroke[] = [
  {
    d: 'M58 44 L36 54 L26 134 M42 138 L48 86 L46 178 H110 L110 86 L114 132 M126 128 L118 54 L100 44',
  },
  {
    d: 'M58 44 C58 36 70 33 79 34 C88 33 100 36 100 44 C92 50 66 50 58 44 Z M60 47 q3 3 6 1 q3 3 6 1 q3 3 6 1 q3 3 6 1 q3 3 6 1 q3 2 6 0',
    role: 'soft',
  },
  {
    d: 'M26 134 C24 142 40 145 42 138 M126 128 C126 136 114 137 114 132',
    role: 'soft',
  },
  {
    d: 'M76 64 H80 V92 H90 V96 H80 V110 H76 V96 H66 V92 H76 Z M76 64 C68 64 62 58 62 50 C66 56 72 58 77 59 M80 64 C88 64 94 58 94 50 C90 56 84 58 79 59',
    role: 'accent',
  },
  { d: 'M78 120 V178 M36 78 l5 10 M58 130 Q60 154 56 176', role: 'soft' },
  {
    d: 'M98 74 l8 -6 M100 98 l8 -6 M100 122 l8 -6 M100 146 l8 -6 M100 168 l8 -6',
    role: 'ambient',
  },
]

export const YORKNEW_CITY_DRAWINGS = {
  // Noko's two braids, in tint, over a long-sleeved shirt: the wiki's
  // Appearance section gives both. Seen from behind so there is no face; the
  // view and the parting are the composition, not a scene. She is in the
  // crowd and at the docks in chapter 1; Gon names her to Killua in chapter
  // 64.
  'noko': [
    {
      d: 'M56 66 Q56 32 80 32 Q104 32 104 66 Q104 80 96 86 M56 66 Q56 80 64 86',
    },
    { d: 'M80 32 V80 M70 36 Q62 54 66 82 M90 36 Q98 54 94 82', role: 'soft' },
    { d: 'M94 50 l5 -3 M96 62 l5 -3', role: 'ambient' },
    {
      d: 'M66 82 Q54.8 84.4 63.7 94 M65.6 88 Q76.8 90.4 66.5 100 M65.3 94 Q54.1 96.4 63 106 M64.9 100 Q76.1 102.4 65.8 112 M64.6 106 Q53.4 108.4 62.2 118 M64.2 112 Q75.4 114.4 65.1 124 M63.8 118 Q52.6 120.4 61.5 130 M63.5 124 Q74.7 126.4 64.4 136 M63.1 130 Q51.9 132.4 60.8 142 M62.8 136 Q74 138.4 63.6 148 M59 146 l-2 9 M62 148 v10 M65 146 l2 9 M94 82 Q82.8 84.4 93.1 94 M94.4 88 Q105.6 90.4 96.7 100 M94.7 94 Q83.5 96.4 93.8 106 M95.1 100 Q106.3 102.4 97.4 112 M95.4 106 Q84.2 108.4 94.6 118 M95.8 112 Q107 114.4 98.1 124 M96.2 118 Q85 120.4 95.3 130 M96.5 124 Q107.7 126.4 98.8 136 M96.9 130 Q85.7 132.4 96 142 M97.2 136 Q108.4 138.4 99.6 148 M95 146 l-2 9 M98 148 v10 M101 146 l2 9',
      role: 'accent',
    },
    { d: 'M62 90 Q38 94 32 120 L28 152 M98 90 Q122 94 128 120 L132 152' },
    { d: 'M44 112 Q46 132 44 152 M116 112 Q114 132 116 152', role: 'soft' },
    { d: 'M120 122 l6 -4 M122 136 l6 -4', role: 'ambient' },
    shadow(80, 158, 56),
  ],
  // Melody's brimmed hat in 3/4, the band in tint and the crown's far side
  // hatched: she wears a hat in public, and is one of the six applicants
  // in the mansion's test, episode 40 / chapter 68. No flute, which she
  // plays later.
  'melody': [...MELODY_HAT, shadow(80, 182, 50)],
  // A writing brush across a stack of blank paper, the brush's tip in tint,
  // the far edge of the stack hatched: Basho carries a brush and paper and
  // writes the haiku that come true in the mansion's test, episode 40 /
  // chapter 68. No words on the sheets.
  'basho': [
    // Pompadour, hooked forelock and moustache above the brush.
    {
      d: 'M37 50 C23 22 46 3 79 12 C115 1 136 21 121 51 L108 39 Q96 54 82 48 Q82 58 92 62 Q75 65 71 49 Q59 50 48 40 Z',
    },
    {
      d: 'M40 37 Q36 15 68 18 M50 26 C67 10 80 47 103 29 M85 19 Q116 10 118 36 M55 34 Q66 47 88 41',
      role: 'soft',
    },
    {
      d: 'M37 50 L44 76 L51 82 L50 51 M121 51 L116 76 L109 82 L109 50 M41 64 Q26 57 40 79 L47 81 L63 103 L77 109 L94 104 L111 82 Q128 78 121 62',
    },
    {
      d: 'M46 86 Q69 73 79 79 Q94 72 113 86 Q93 82 79 87 Q65 83 46 86 Z M78 96 V102',
    },
    { d: 'M49 88 L20 104 L7 142 M110 86 L140 103 L154 143' },
    {
      d: 'M42 35 l12 -10 M47 39 l10 -8 M55 40 l7 -6 M98 40 l11 -10 M105 40 l9 -7',
      role: 'ambient',
    },
    ...moved(
      [
        { d: 'M24 124 L100 104 L140 128 L64 150 Z' },
        { d: 'M24 124 V132 L64 158 L140 136 V128' },
        { d: 'M24 128 L64 154 L140 132', role: 'soft' },
        {
          d: 'M78 155 l3 -5 M96 150 l3 -5 M114 144 l3 -5 M130 140 l3 -5',
          role: 'ambient',
        },
        ...BASHO_BRUSH,
      ],
      'translate(30 74) scale(0.64)',
    ),
    shadow(82, 176, 58),
  ],
  // Baise's lipstick standing open, its cap lying on its side beside it,
  // and her kiss drawn as a symbol in tint, a pair of lips with no face:
  // the kiss makes Squala her servant in the mansion's test, episode 40 /
  // chapter 68 (owner, 2026-11-16). The wiki gives her pink lipstick.
  'baise': [
    ...softened(LIPSTICK),
    ...LIPSTICK_CAP,
    ...moved(KISS, 'translate(2 -36)'),
    shadow(86, 174, 52),
  ],
  // One of Squala's dogs sitting side on, in silhouette, its drop ear
  // in tint: he places dogs round the mansion that all follow his orders,
  // episode 40 / chapter 68 (episode 39 shows him among them). No face, no
  // collar and no leash, which neither medium shows.
  'squala': [
    { d: 'M36 53 Q34 10 73 10 Q111 10 112 56 L101 66 L96 48 L47 47 L42 58 Z' },
    {
      d: 'M46 37 Q49 21 71 16 M56 39 Q69 17 90 22 M73 39 Q86 24 99 34',
      role: 'soft',
    },
    {
      d: 'M39 55 L40 76 L60 100 Q67 107 82 100 L101 82 Q116 82 111 62 Q109 57 101 66 M60 57 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0',
    },
    {
      d: 'M109 51 Q129 49 127 66 Q144 65 138 83 Q152 85 147 99 Q158 109 146 132 L129 115 Q116 111 120 98 Q106 99 108 81',
    },
    {
      d: 'M46 84 L22 103 L27 105 L14 119 L20 121 L6 150 M87 100 L102 92 L120 110',
    },
    {
      d: 'M114 66 l9 -6 M115 76 l13 -9 M116 86 l17 -12 M120 92 l16 -11 M124 99 l18 -12',
      role: 'ambient',
    },
    ...moved(DOG, 'translate(29 86) scale(0.61)'),
    shadow(80, 187, 52),
  ],
  // One of Tocino's figures in black: an empty robe standing with its hood
  // up, the hood's opening dark and no face in it, its far half hatched, a
  // sword raised in its sleeve with the guard in tint. His hooded figures
  // ambush the applicants with guns and swords, episode 39 / chapter 67,
  // and he owns them in episode 40 / chapter 68.
  'shachmono-tocino': [...TOCINO_ROBE, ...TOCINO_SWORD, shadow(80, 186, 56)],
  // A large screen on its stand, blank but for the glare, the frame in tint
  // and its side hatched: Dalzollene sets the applicants their test from a
  // screen, and hires the four who pass, episode 41 / chapter 70. No face
  // on the screen.
  'dalzollene': [
    ...DALZOLLENE_SCREEN,
    { d: 'M46 106 L70 60 M60 110 L82 66', role: 'ambient' },
    shadow(80, 176, 56),
  ],
  // A pen over a stack of blank sheets, the nib in tint and the stack's
  // edge hatched: Neon writes her fortunes with a hand her power guides,
  // episode 41 / chapter 71. No words on the sheets.
  'neon-nostrade': [
    // Neon’s ribbon and long straight side locks above the fortune.
    {
      d: 'M70 29 L42 23 L29 6 L53 12 L63 7 L76 21 H88 L103 6 L112 13 L137 7 L122 24 L90 30 M76 21 L70 34 H92 L87 21',
    },
    {
      d: 'M24 136 Q34 60 59 39 Q82 26 106 40 Q130 63 142 134 L123 120 L104 60 L103 99 L91 71 L80 88 L75 62 L61 81 L57 56 L41 122 Z',
    },
    {
      d: 'M57 56 L52 88 L48 118 M104 60 L109 83 L115 109 M66 38 Q34 33 13 66 Q33 47 51 49 M101 39 Q130 30 151 70 Q127 48 114 50 M68 45 L65 63 M83 42 L91 56',
      role: 'soft',
    },
    ...moved([...NEON_SHEETS, ...NEON_PEN], 'translate(34 82) scale(0.56)'),
    shadow(80, 185, 48),
  ],
  // Ivlenkov's black suit jacket in 3/4, buttoned over a round front, the
  // far sleeve turning away and the far side hatched, the tie in tint: the
  // plump bodyguard Dalzollene sends to bid at the Underground Auction,
  // episode 42 / chapter 72. No number and no face.
  'ivlenkov': [...IVLENKOV_JACKET, shadow(78, 186, 50)],
  // Linssen's Chinese jacket in 3/4, its standing collar seen from a
  // little above, the opening running across to the far side and down,
  // the frog fastenings along it in tint and the far side hatched: the
  // bodyguard Dalzollene posts at the back entrance, episode 42 / chapter
  // 72. No face.
  'linssen': [
    { d: ellipse(78, 34, 12, 4) },
    { d: 'M66 34 V42 C70 47 86 47 90 42 V34' },
    {
      d: 'M66 42 L40 52 L26 126 M40 130 L48 84 L48 172 H104 L104 84 L108 122 M118 120 L110 52 L90 42',
    },
    { d: 'M26 126 A7 3 12 1 0 40 130 A7 3 12 1 0 26 126', role: 'soft' },
    {
      d: 'M118 120 A5 2.5 -12 1 1 108 122 A5 2.5 -12 1 1 118 120',
      role: 'soft',
    },
    { d: 'M67 46 C72 56 82 58 92 54 L92 172', role: 'soft' },
    { d: 'M86 66 H98 M86 84 H98 M86 102 H98 M86 120 H98', role: 'accent' },
    { d: 'M36 76 l6 10 M60 140 Q62 156 60 170', role: 'soft' },
    {
      d: 'M95 140 l6 -5 M95 156 l6 -5 M95 170 l6 -5 M110 76 l4 -3 M111 92 l4 -3 M112 108 l4 -3',
      role: 'ambient',
    },
    shadow(76, 186, 46),
  ],
  // Uvogin's bearskin vest in 3/4, open down the middle, shaggy fur at the
  // collar and armholes, the fur edging in tint and the far panel hatched:
  // the Troupe member named on the phone as they flee the auction, episode
  // 43 / chapter 74. The wiki gives bearskin clothing and seldom a shirt.
  'uvogin': [...UVOGIN, shadow(76, 182, 56)],
  // Feitan's dark bandana in 3/4, worn over the lower face and tied
  // behind, its underside hatched, its skull crest in tint as a symbol: he
  // wears it over his mouth, named after the attack on the auction, episode
  // 43 / chapter 74. No face.
  'feitan': [...FEITAN_BANDANA, shadow(80, 160, 54)],
  // Franklin's hand from the side, pointing ahead with its fingers spread,
  // the tips separated at the last joint and hanging below on small chains
  // in tint, bullets of aura streaking on from the cut ends, and his long
  // earlobes and hoops above it: the Double Machine Gun he massacres the
  // auction hall with, episode 43 / chapter 73, the night before he is
  // named. No face.
  'franklin': [
    {
      d: 'M45 54 L38 35 L41 18 L57 21 L61 10 L75 16 L90 10 L96 17 L117 13 L119 39 L112 59 L106 34 L89 29 L83 36 L56 29 Z',
    },
    {
      d: 'M44 47 L48 73 L64 88 L100 87 L110 68 L112 48 M45 56 Q24 40 34 66 L28 100 Q33 109 40 100 L46 69 M112 52 Q132 38 124 69 L130 100 Q125 109 119 100 L111 68',
    },
    {
      d: 'M57 39 L102 45 M63 35 L62 42 M74 38 L73 44 M87 39 L85 47 M97 42 L96 49 M48 66 L62 62 L67 68 M99 62 L108 69',
    },
    {
      d: 'M44 85 L16 94 L10 117 M108 82 L138 91 L148 110 M48 86 L63 103 H99 L110 86 M58 26 L61 19 M69 25 L73 19 M98 26 L103 21',
      role: 'soft',
    },
    { d: `${circle(34, 108, 8)} ${circle(125, 108, 8)}` },
    ...moved(MACHINE_GUN_HAND, 'translate(70 151) scale(0.76)'),
    shadow(80, 192, 50),
  ],
  // Nobunaga's sheathed sword lying across the frame in 3/4, the round
  // guard seen at an angle and the grip's wrapping in tint, the underside
  // of the scabbard hatched: it almost never leaves his side, as when a
  // Shadow Beast's cloth traps him, episode 45 / chapter 77.
  'nobunaga': [
    // Nobunaga’s high tied sprig, narrow beard and crossed robe.
    {
      d: 'M63 42 Q61 34 66 29 H77 L80 42 M66 29 C56 10 42 17 38 25 Q36 4 63 16 Q74 1 98 15 Q82 13 77 29 M72 24 Q91 8 108 33 Q92 22 80 34',
    },
    {
      d: 'M39 89 Q22 48 63 41 Q105 33 104 77 L98 93 L91 62 Q80 42 54 57 L46 78 L45 93 Z',
    },
    {
      d: 'M47 89 Q55 100 59 100 L61 90 L69 87 L79 91 L83 101 L91 90 L85 105 L70 118 L57 108 Z',
    },
    {
      d: 'M44 62 Q54 45 74 47 M82 46 Q96 51 98 68 M66 99 L70 110 L76 99',
      role: 'soft',
    },
    {
      d: 'M43 94 L18 109 L10 146 M29 104 L59 130 M41 101 L66 123 M95 94 L78 113',
    },
    ...moved(
      [
        { d: 'M14 152 L96 84 L102 92 L22 160 C16 162 12 158 14 152 Z' },
        { d: 'M22 160 L28 166 L106 100 L102 92', role: 'soft' },
        { d: ellipse(102, 88, 7, 12), role: 'soft' },
        { d: 'M104 84 L132 60 L138 68 L110 92 Z', role: 'accent' },
        {
          d: 'M110 80 l6 6 M116 74 l6 6 M122 70 l6 6 M128 64 l5 5',
          role: 'soft',
        },
        { d: 'M132 60 C138 56 144 62 138 68', role: 'soft' },
        { d: 'M36 146 l6 6 M54 131 l6 6 M72 116 l6 6', role: 'ambient' },
      ],
      'translate(21 44) scale(0.82)',
    ),
    shadow(80, 190, 60),
  ],
  // Phinks's pharaoh headdress (nemes) in 3/4, its cloth falling to two
  // lappets over the broad collar of his necklace, the far side hatched,
  // the golden cobra raised at its brow in tint: the look he is introduced
  // in, as the Troupe frees Uvogin, episode 45 / chapter 78 (owner, #901).
  // No face, no stripes, which the wiki does not give, and no tracksuit,
  // which is later.
  'phinks': [...PHINKS_NEMES, shadow(80, 188, 62)],
  // A laptop open in 3/4, the lid's frame in tint, the screen blank but for
  // the glare and the rows of keys on the base: Shalnark uses the computer
  // to look up the Nostrade family on the Hunter website, episode 46 /
  // chapter 79. The computer's shape is not checked against a frame.
  'shalnark': [
    ...moved(SHALNARK_HEAD, 'translate(8 0) scale(0.8)'),
    ...moved(LAPTOP, 'translate(19 66) scale(0.66)'),
    shadow(84, 188, 54),
  ],
  // A mobile phone standing in 3/4 and seen a little from above, its top
  // and its side turned away, the side hatched, its blank screen in tint
  // with the glare across it, the keys below: Light speaks to his
  // daughter's bodyguards by phone, episode 46 / chapter 79. The wiki gives
  // the phone no shape, so it has no antenna or hinge, and it is not
  // checked against a frame.
  'light-nostrade': [
    {
      d: 'M54 50 H98 Q104 50 104 56 V160 Q104 166 98 166 H54 Q48 166 48 160 V56 Q48 50 54 50 Z',
    },
    { d: 'M50 52 L64 40 H110 Q116 40 116 46 V152 L102 164 M102 52 L114 42' },
    { d: 'M56 62 H96 V104 H56 Z', role: 'accent' },
    { d: 'M62 98 L90 68 M72 100 L94 77', role: 'ambient' },
    {
      d: dots([
        [64, 120],
        [76, 120],
        [88, 120],
        [64, 132],
        [76, 132],
        [88, 132],
        [64, 144],
        [76, 144],
        [88, 144],
      ]),
    },
    {
      d: 'M107 68 l6 -5 M107 88 l6 -5 M107 108 l6 -5 M107 128 l6 -5 M107 148 l6 -5',
      role: 'ambient',
    },
    shadow(84, 180, 44),
  ],
  // A large cloth knotted into a bundle in 3/4, the two ends of its knot
  // lying over in tint, its folds gathered into the knot and the far side
  // hatched: Owl's Fun Fun Cloth wraps the Troupe's car, and he holds the
  // tiny cloth with Nobunaga shrunk inside, episode 45 / chapter 77.
  'owl': [...OWL_BUNDLE, shadow(80, 162, 58)],
  // A mound of earth with the open mouth of a burrow, its rim in tint and
  // the inside hatched: Worm tunnels out of the ground and introduces
  // himself, episode 43 / chapter 75.
  'worm': [
    ...WORM_MOUND,
    { d: ellipse(80, 118, 22, 8), role: 'accent' },
    { d: 'M62 122 C66 130 94 130 98 122', role: 'soft' },
    { d: 'M64 118 l4 4 M72 116 l4 5 M82 116 l3 6', role: 'ambient' },
    shadow(80, 158, 70),
  ],
  // Rabid Dog's long-sleeved shirt in 3/4, its high neck a tube seen from
  // a little above, in tint, the far sleeve turning away and the far side
  // hatched: one of the Shadow Beasts sent after the Troupe, episode 43 /
  // chapter 75. No face, so not his filed teeth.
  'rabid-dog': [...RABID_DOG_SHIRT, shadow(78, 186, 48)],
  // A round mass in 3/4 bristling with needles, the near row long and in
  // tint, the far row shorter behind it, the far side hatched: Porcupine's
  // body hair turns into needles that catch Uvogin's fist, episode 44 /
  // chapter 76. No face and no fist.
  'porcupine': [
    { d: 'M26 150 C26 112 50 90 80 90 C110 90 134 112 134 150' },
    { d: 'M26 150 C40 160 120 160 134 150', role: 'soft' },
    {
      d: 'M32 132 L12 124 M38 116 L18 100 M48 104 L34 80 M62 95 L54 66 M80 90 V58 M98 95 L106 66 M112 104 L126 80 M122 116 L142 100 M128 132 L148 124',
      role: 'accent',
    },
    {
      d: 'M42 110 L32 92 M56 99 L48 78 M71 93 L67 70 M89 93 L93 70 M104 99 L112 78 M118 110 L128 92 M48 138 L42 126 M64 132 L60 118 M80 130 V116 M96 132 L100 118 M112 138 L118 126',
      role: 'soft',
    },
    {
      d: 'M104 120 l7 -5 M110 132 l7 -5 M116 144 l7 -5 M98 108 l6 -4',
      role: 'ambient',
    },
    shadow(80, 166, 60),
  ],
  // One spotted leech on the ground, arched as it moves, its broad sucker
  // at one end and the narrow head at the other, its rings soft, its spots
  // in tint and its underside hatched: Leech fills Uvogin with his Spotted
  // Leeches, episode 44 / chapter 76. No face, so not Leech himself.
  'leech': [
    {
      d: 'M18 146 C16 102 46 72 74 72 C102 72 116 100 124 124 C128 136 136 144 148 146 M40 146 C40 116 56 94 74 94 C92 94 104 112 110 128 C114 138 122 146 134 148',
    },
    {
      d: `${ellipse(29, 146, 11, 4)} ${ellipse(141, 147, 7, 2.4)}`,
      role: 'soft',
    },
    {
      d: 'M20 122 L41 128 M32 94 L50 108 M54 77 L62 96 M80 72 L79 94 M102 84 L94 102 M116 104 L106 118 M124 126 L113 133',
      role: 'soft',
    },
    {
      d: `${circle(30, 106, 2.4)} ${circle(44, 86, 2.4)} ${circle(66, 75, 2.4)} ${circle(92, 77, 2.2)} ${circle(110, 94, 2)} ${circle(122, 116, 1.8)} ${circle(134, 138, 1.6)}`,
      role: 'accent',
    },
    {
      d: 'M42 128 l6 -3 M48 108 l6 -2 M62 92 l6 -1 M90 92 l5 2 M100 106 l5 3 M108 124 l5 3',
      role: 'ambient',
    },
    shadow(82, 154, 64),
  ],
  // A round-bellied vase with a narrow neck seen a little from above, its
  // mouth open, its foot ring, the band round its shoulder in tint and the
  // far side hatched: the strange vase Zepile outbids Gon and Killua for,
  // episode 48 / chapter 86. No aura.
  'zepile': [
    // Short fringe and long pointed sideburns over the vase.
    {
      d: 'M37 57 L32 38 L37 39 L32 29 Q47 7 80 11 Q126 9 126 43 L120 62 L123 93 L109 76 L109 41 L100 31 L99 36 L90 29 L88 34 L80 28 L74 36 L69 29 L60 35 L61 30 L50 40 L48 75 L36 95 Z',
    },
    {
      d: 'M38 55 Q24 44 31 66 L41 74 M120 53 Q136 44 128 67 L119 74 M48 69 Q57 103 78 103 Q102 104 110 70',
    },
    {
      d: 'M50 50 Q55 62 73 60 L73 64 Q53 64 50 50 M108 50 Q103 62 85 60 L85 64 Q105 64 108 50',
    },
    {
      d: 'M51 83 L21 111 L6 150 M108 84 L139 111 L154 150 M46 94 L37 123 L54 112 M112 94 L121 123 L105 112',
    },
    {
      d: 'M39 32 l13 -11 M46 32 l16 -13 M56 28 l14 -12 M69 25 l11 -10 M79 24 l9 -8 M90 25 l9 -8',
      role: 'ambient',
    },
    ...moved(
      [
        { d: ellipse(80, 40, 15, 4) },
        {
          d: 'M65 40 C66 58 60 66 48 80 C30 100 30 140 54 158 H106 C130 140 130 100 112 80 C100 66 94 58 95 40',
        },
        {
          d: 'M48 82 C68 92 92 92 112 82 M44 92 C66 102 94 102 116 92',
          role: 'accent',
        },
        {
          d: 'M54 158 C70 164 90 164 106 158 M58 158 V164 C72 168 88 168 102 164 V158',
          role: 'soft',
        },
        { d: 'M58 110 C56 124 60 136 66 144', role: 'soft' },
        { d: 'M104 110 l8 -6 M108 126 l8 -6 M104 142 l8 -6', role: 'ambient' },
      ],
      'translate(31 74) scale(0.62)',
    ),
    shadow(80, 176, 44),
  ],
  // Pakunoda's long dark suit jacket in 3/4, cut low, its lapels in tint,
  // the far sleeve turning away and the far side hatched: she corners Gon
  // and Killua with Phinks, episode 49 / chapter 90. No gun and no aura,
  // which come later.
  'pakunoda': [...PAKUNODA, shadow(78, 186, 48)],
  // Zenji's small round sunglasses in 3/4, standing open on a table, the
  // far lens foreshortened, the lenses in tint and hatched dark, both arms
  // reaching back: he wears them at the assassins' meeting, episode 51 /
  // chapter 95. Round and dark, unlike Shizuku's folded black frames. No
  // face behind them.
  'zenji': [
    {
      d: `${ellipse(56, 104, 18, 17)} ${ellipse(108, 98, 11, 15)}`,
      role: 'accent',
    },
    { d: 'M74 102 C82 94 90 94 97 98' },
    { d: 'M38 100 L84 74 Q90 71 92 77 M119 96 L146 80 Q151 77 152 83' },
    {
      d: 'M44 114 l20 -20 M50 120 l16 -16 M46 102 l10 -10 M101 108 l12 -14 M104 113 l9 -10',
      role: 'ambient',
    },
    shadow(82, 132, 52),
  ],
  // Two identical porcelain vases standing side by side, their mouths
  // open and seen from above, the round of each foot and the far side of
  // each hatched, the second, the copy, in tint: Kortopi makes exact
  // copies of the auction items, a porcelain vase among them, episode 53 /
  // chapter 100. The vase is Gallery Fake's own.
  'kortopi': [
    // Kortopi’s tangled curtain of hair above the two identical vases.
    {
      d: 'M22 133 Q38 110 30 81 C15 1 98 0 116 29 Q133 45 131 86 Q124 114 143 135 L124 129 L125 138 L110 106 L103 116 L101 97 L90 110 L84 85 L73 104 L67 96 L54 115 L55 89 L40 127 L35 116 Z',
    },
    {
      d: 'M78 15 C40 23 62 75 39 100 M91 18 Q59 37 77 85 M103 24 C116 45 89 68 100 89 M114 41 Q128 63 116 96',
    },
    {
      d: 'M43 40 Q33 63 41 83 M59 37 Q56 73 59 90 M87 41 Q80 56 88 78 M118 95 L127 121',
      role: 'soft',
    },
    ...moved(
      [
        ...KORTOPI_VASE,
        ...moved(
          KORTOPI_VASE.map((stroke) => ({
            ...stroke,
            role: 'accent' as const,
          })),
          'translate(64 0)',
        ),
        VASE_DEPTH,
        { ...VASE_DEPTH, transform: 'translate(64 0)' },
        {
          d: 'M30 100 C42 106 54 106 66 100 M94 100 C106 106 118 106 130 100',
          role: 'soft',
        },
        {
          d: 'M56 86 l6 -4 M60 104 l6 -4 M60 120 l7 -5 M59 136 l6 -4 M120 86 l6 -4 M124 104 l6 -4 M124 120 l7 -5 M123 136 l6 -4',
          role: 'ambient',
        },
      ],
      'translate(27 80) scale(0.66)',
    ),
    shadow(80, 186, 58),
  ],
  // A roll of bandage lying on its side in 3/4, its turns drawn round the
  // core on the near face, the loose end in tint unwinding down onto the
  // floor, the underside hatched, and one of his boxing gloves beside it:
  // Bonolenov, covered in bandages, named when the Troupe splits into
  // groups, episode 55 / chapter 108.
  'bonolenov': [
    // Bonolenov’s layered wrappings continue down his neck and shoulders.
    {
      d: 'M42 52 Q42 12 77 13 Q118 11 117 54 L110 77 L98 92 L99 101 Q124 104 138 123 L143 151 M42 52 L49 77 L64 92 L63 101 Q30 104 21 128 L17 151',
    },
    {
      d: 'M43 42 Q81 52 115 39 M45 33 Q84 34 111 27 M44 58 L114 47 M46 65 Q76 73 114 61 M52 80 L108 71 M64 92 L99 83 M64 94 L99 101',
    },
    {
      d: 'M49 29 L96 17 M63 15 L106 29 M53 48 L80 52 M65 78 L94 84 M70 103 L34 120 M99 101 L130 120 M112 116 L137 130 M22 136 L42 125',
      role: 'soft',
    },
    ...moved(
      [
        { d: ellipse(56, 104, 22, 30) },
        { d: ellipse(56, 104, 15.5, 21), role: 'soft' },
        { d: ellipse(56, 104, 7, 10) },
        {
          d: 'M56 74 L96 66 C106 66 116 80 116 96 C116 112 106 126 96 126 L56 134',
        },
        {
          d: 'M98 125 C106 136 106 148 98 156 C94 162 108 166 142 160 L144 168 C104 176 82 168 90 152 C96 144 96 134 92 127',
          role: 'accent',
        },
        {
          d: 'M68 129 l6 -5 M80 127 l6 -5 M92 124 l6 -5 M106 116 l6 -5',
          role: 'ambient',
        },
        ...BONOLENOV_GLOVE,
      ],
      'translate(23 61) scale(0.68)',
    ),
    shadow(82, 188, 66),
  ],
  // Eliza's dark kimono in 3/4, its near sleeve hanging long and the far
  // one swinging back, the collar crossed wearer's left over right, the
  // obi round the waist in tint, the far side hatched: she always wears
  // one, and is named in Squala's memories, episode 56 / chapter 112. No
  // face, and no bow on the obi, which the wiki does not give.
  'eliza': [
    {
      d: 'M64 34 L40 44 L14 52 V122 Q14 130 22 130 H42 L46 174 H108 L110 128 L122 126 Q132 122 133 112 L134 56 L114 44 L94 34',
    },
    { d: 'M94 34 L64 110 M64 34 L77 70', role: 'soft' },
    { d: 'M64 34 Q79 40 94 34', role: 'soft' },
    {
      d: 'M44 106 C64 111 92 110 110 104 V126 C92 132 64 133 44 128 Z',
      role: 'accent',
    },
    { d: 'M42 130 V80 M110 104 V82 M20 62 V118', role: 'soft' },
    {
      d: 'M96 140 l8 -6 M98 156 l8 -6 M98 170 l8 -6 M100 60 l8 -6 M102 80 l8 -6 M118 70 l8 -6 M120 88 l8 -6 M120 106 l8 -6',
      role: 'ambient',
    },
    shadow(78, 186, 50),
  ],
  // Chrollo's long coat seen from the back in 3/4, its white fur collar
  // and cuffs soft, the far side hatched, and on its back the St. Peter's
  // Cross with two horns in tint, as a symbol: the leader of the Troupe at
  // its gathering, episode 54 / chapter 71. The wiki gives the cross on
  // the back; which scene first shows the back is not frame-checked.
  'chrollo': [
    {
      d: 'M37 50 Q26 34 32 21 L41 25 L42 12 L55 16 Q68 3 82 10 L100 6 L99 14 L119 11 L116 21 L130 19 L123 50 Q108 22 80 35 Q52 22 37 50 Z',
    },
    {
      d: 'M53 22 L64 29 M72 15 L77 27 M95 16 L88 27 M108 21 L99 29',
      role: 'ambient',
    },
    { d: 'M77 40 H83 V47 H93 V53 H83 V66 L80 70 L77 66 V53 H67 V47 H77 Z' },
    { d: `M37 50 V61 M123 50 V61 ${circle(37, 68, 7)} ${circle(123, 68, 7)}` },
    ...moved(CHROLLO_COAT, 'translate(24 50) scale(0.72)'),
    shadow(78, 190, 50),
  ],
  // The auction house from the street: two wings of glass storeys meeting at
  // an angle over a low entrance hall, its doors in tint, with a tree and a
  // palm before it: Gon and Killua come here for the auction, episode 48 /
  // chapter 85.
  'southernpiece-auction-house': [
    { d: 'M84 44 L118 24 L150 40 L150 150 M118 24 L118 118.8' },
    {
      d: 'M84 50.4 L118 36 L150 46.8 M84 61.2 L118 48 L150 57.7 M84 72 L118 60 L150 68.6 M84 82.8 L118 72 L150 79.5 M84 93.6 L118 84 L150 90.4 M84 104.4 L118 96 L150 101.4 M84 115.2 L118 108 L150 112.3 M122.4 120.4 L150 123.2',
      role: 'soft',
    },
    {
      d: 'M22 150 L22 140.2 M22 91.8 L22 54 L72 42 L84 50 L84 118.1 M72 42 L72 118.8',
    },
    {
      d: 'M22 59.2 L72 53 L84 60 M22 70 L72 65 L84 72 M22 80.8 L72 77 L84 84 M22 91.6 L72 89 L84 96 M36.8 102 L72 101 L84 108 M44 113.1 L72 113 L81 118.3',
      role: 'soft',
    },
    {
      d: 'M42 150 L42 127.6 M44.2 119.9 L112 116 L128 122 L128 150 M112 116 L112 150 M43 125.9 L112 122 L128 127',
    },
    { d: 'M58 150 V132 H98 V150 M71 132 V150 M85 132 V150', role: 'accent' },
    {
      d: 'M42 116 C48 118 43.3 132.1 37.3 130.1 C40.5 135.1 28.7 142.7 25.5 137.7 C24.4 143.4 10.9 140.8 12 135.1 C7.1 138.8 -1.7 127.2 3.2 123.5 C-3.2 123.5 -3.2 108.5 3.2 108.5 C-1.7 104.8 7.1 93.2 12 96.9 C10.9 91.2 24.4 88.6 25.5 94.3 C28.7 89.3 40.5 96.9 37.3 101.9 C43.3 99.9 48 114 42 116',
    },
    { d: 'M19 141 V151 M26 141 V151' },
    { d: 'M22 136 V118 M22 128 L14 120 M22 124 L30 116', role: 'soft' },
    {
      d: 'M140 150 V122 M140 122 Q132 112 124 118 M140 122 Q136 108 128 106 M140 122 Q146 108 154 107 M140 122 Q150 113 158 121',
    },
    { d: 'M-2 150 H162', role: 'ambient' },
    shadow(80, 159, 66),
  ],
  // The hotel in 3/4: tiers of eaves stepping in over the floors of rooms, to
  // the lit dome at the top, in tint, its far face hatched: Neon and her
  // bodyguards stay here, episode 57 / chapter 112.
  'hotel-beitacle': [
    { d: 'M50 134.5 L50 73.5 M112 73.5 L112 150 M94 73.5 L94 134.5' },
    {
      d: 'M56 82 H63 M69 82 H76 M82 82 H88 M99 82 H107 M56 92 H63 M69 92 H76 M82 92 H88 M99 92 H107 M56 102 H63 M69 102 H76 M82 102 H88 M99 102 H107 M56 112 H63 M69 112 H76 M82 112 H88 M99 112 H107 M56 122 H63 M69 122 H76 M82 122 H88 M99 122 H107',
      role: 'soft',
    },
    {
      d: 'M99 86 L107 82 M99 96 L107 92 M99 106 L107 102 M99 116 L107 112 M99 130 L107 126 M99.5 141.8 L107 138',
      role: 'ambient',
    },
    {
      d: 'M46 150 V136 H98 V150 M42 136 H102 M64 150 V142 H80 V150 M72 142 V150',
    },
    {
      d: 'M38 70 L45 62 L47.7 62 M112.3 62 L115 62 L122 70 L118 74 L42 74 L38 70',
    },
    {
      d: 'M44 59 L51 51 L53.7 51 M106.3 51 L109 51 L116 59 L112 63 L48 63 L44 59',
    },
    {
      d: 'M50 48 L57 40 L59.7 40 M100.3 40 L103 40 L110 48 L106 52 L54 52 L50 48',
    },
    { d: 'M56 37 L63 29 H97 L104 37 L100 41 H60 Z' },
    {
      d: 'M63 29 C63 16 71 10 80 10 C89 10 97 16 97 29 Z M72 29 C72 20 75 13 80 10 C85 13 88 20 88 29',
      role: 'accent',
    },
    { d: 'M80 10 V-2' },
    { d: 'M-2 150 H162', role: 'ambient' },
    shadow(80, 159, 54),
  ],
  // Machi's fingerless glove from the back, the finger ends open, with the
  // pincushion on it in tint and three needles stuck in it, and one more
  // drawn out above, Nen Stitches' own needle, its thread running off in a
  // loose curve: the Troupe member named on the way to the gathering,
  // episode 41 / chapter 71, whose threads are filed from the same pair.
  // The wiki gives the pincushion on her gloves.
  'machi': [
    // Machi’s high ponytail fans out above the glove and needle.
    {
      d: 'M72 34 Q45 28 32 11 L56 18 L54 6 L76 21 Q87 3 114 10 L99 19 L132 21 Q113 23 106 40',
    },
    {
      d: 'M42 90 L40 68 L24 77 L37 55 L19 57 Q45 29 78 33 Q114 24 135 59 L118 52 L132 78 L114 67 L110 93 L99 65 L95 75 L75 50 L82 72 L61 56 L64 75 L55 67 Z',
    },
    {
      d: 'M45 51 Q59 39 76 41 Q98 37 114 52 M50 82 Q63 98 77 103 L95 93',
      role: 'soft',
    },
    ...moved(
      [
        {
          d: 'M52 166 L52 126 C46 114 46 100 52 90 L52 70 H64 L65 84 M74 82 L74 60 H86 L86 82 M95 84 L96 68 H108 L108 92 C114 104 112 118 106 128 L106 166 C94 172 64 172 52 166',
        },
        { d: 'M65 84 L64 66 H74 M86 64 H96 L95 84', role: 'soft' },
        {
          d: `${ellipse(58, 70, 6, 2)} ${ellipse(80, 60, 6, 2)} ${ellipse(102, 68, 6, 2)}`,
          role: 'soft',
        },
        { d: 'M48 112 L34 96 L40 90 L50 98', role: 'soft' },
        { d: 'M52 156 C64 162 94 162 106 156', role: 'soft' },
        { d: 'M62 122 C62 98 98 98 98 122', role: 'accent' },
        { d: ellipse(80, 122, 18, 5) },
        { d: 'M70 106 L62 84 M80 102 V78 M90 106 L98 86' },
        {
          d: dots([
            [62, 84],
            [80, 78],
            [98, 86],
          ]),
        },
        ...moved(
          [{ ...NEN_NEEDLE, role: 'soft' }],
          'translate(56 4) scale(0.62)',
        ),
        {
          d: 'M122 40 C112 50 116 62 128 68 C142 76 150 92 140 108 C134 118 138 128 148 134',
          role: 'soft',
        },
        { d: 'M96 136 l8 -6 M96 150 l8 -6 M96 166 l8 -6', role: 'ambient' },
      ],
      'translate(44 79) scale(0.56)',
    ),
    shadow(80, 186, 40),
  ],
  // Shizuku’s black-framed glasses below her fringe in 3/4,
  // the far lens foreshortened, the frames in tint, the arms seen
  // at the temples and a glint on each lens: she wears them when she
  // takes on Gon at arm wrestling, episode 42 / chapter 72. No vacuum
  // cleaner, which she conjures later.
  'shizuku': [...SHIZUKU_GLASSES, shadow(78, 190, 58)],
  // The city's skyline round its tallest stepped tower, and before it the
  // fountain of the crowded square, its water in tint: Gon and Killua walk the
  // city as the auction opens, episode 41 / chapter 70.
  'yorknew-city': [
    { d: 'M40 144.6 L40 62 L60 62 L60 99.1 M98.5 50 L118 50 L118 144.1' },
    {
      d: 'M40 62 L46 58.4 L62.5 58.4 M60 62 L62.5 60.5 M14 98 H26 M14 108 H26 M14 118 H26 M14 128 H26',
      role: 'soft',
    },
    {
      d: 'M46 72 V100 M54 72 V100 M104 60 V100 M112 60 V100 M8 88 L16 83.2 H40 V141.2 L32 146 M32 88 L40 83.2',
      role: 'soft',
    },
    {
      d: 'M98.5 49.7 L105 45.8 L125 45.8 L125 80 M124.5 142.1 L120.2 144.7 M118 50 L125 45.8',
      role: 'soft',
    },
    {
      d: 'M62 97 L62 34 L90 34 L90 92.7 M68 34 L68 20 L84 20 L84 34 M76 20 L76 4',
    },
    {
      d: 'M90 34 L99 29 L99 98 M84 20 L89 17 L89 29 L99 29 M68 20 L73 17 L89 17',
      role: 'soft',
    },
    {
      d: 'M69 44 V90 M76 44 V90 M83 44 V90 M73 150 L75.8 127.4 M87 150 L84.2 127.4',
      role: 'soft',
    },
    {
      d: 'M93 46 L97 43 M93 59 L97 56 M93 72 L97 69 M93 85 L97 82 M2 146 L36.4 146 M123.6 146 L158 146',
      role: 'ambient',
    },
    {
      d: 'M8 146 V88 H32 V146 M124 146 V80 H148 V146 M34 148 V158 C34 170 126 170 126 158 V148',
    },
    {
      d: 'M124 80 L131 75.8 H155 V141.8 L148 146 M148 80 L155 75.8',
      role: 'soft',
    },
    {
      d: 'M130 90 H142 M130 100 H142 M130 110 H142 M130 120 H142',
      role: 'soft',
    },
    {
      d: 'M34 148 C34 143.3 51.9 139.6 74.9 139.1 M85.1 139.1 C108.1 139.6 126 143.3 126 148 C126 153 105.4 157 80 157 C54.6 157 34 153 34 148',
    },
    {
      d: 'M63 124 C63 121.8 70.6 120 80 120 C89.4 120 97 121.8 97 124 C97 126.2 89.4 128 80 128 C70.6 128 63 126.2 63 124 Z',
    },
    {
      d: 'M80 120 V98 M80 120 C78 98 56 98 53 141 M80 120 C82 98 104 98 107 141',
      role: 'accent',
    },
    shadow(80, 176, 52),
  ],
  // The airship coming in over the runway, its envelope in tint, with the
  // low lit terminal beside the runway and its lights: episode 41 / chapter 71.
  'lingon-airport': [
    { d: 'M126.6 36.6 L152 20 L149 46 M149 66 L151 90 L124.5 77.3' },
    { d: 'M138.3 50 L158 47 L158 64 L138.4 62' },
    {
      d: 'M10 62 C16 34 52 20 90 24 C122 28 140 42 140 56 C140 71.2 120.1 84.9 91.1 88.9 M51.4 88.5 C27.5 85.1 11.5 75.9 10 62',
      role: 'accent',
    },
    {
      d: 'M10 62 C36 48 104 42 140 56 M10 62 C38 72 104 74 138 62 M52 27 C40 42 40 74 54 88 M94 24 C106 40 106 76 94 88',
      role: 'soft',
    },
    {
      d: 'M104 80 l7 -6 M112 77 l7 -6 M120 74 l7 -6 M128 71 l7 -6',
      role: 'ambient',
    },
    { d: 'M50 89 L55 104 H86 L92 89 M60 95 H84' },
    {
      d: 'M2 142 V120 L8 114 H50 L56 120 V142 M2 120 H56 M14 114 V108 H40 V114',
    },
    { d: 'M8 127 H50 M8 134 H50', role: 'soft' },
    { d: 'M74 142 L42 188 M98 142 L144 188' },
    { d: 'M86 146 V152 M88 158 V166 M91 172 V184', role: 'soft' },
    {
      d: 'M66 150 h0.01 M58 162 h0.01 M49 175 h0.01 M110 150 h0.01 M122 162 h0.01 M136 175 h0.01 M112 142 H160 M56 142 H72',
      role: 'ambient',
    },
  ],
  // The building at night, from the front: two tall slabs either side of a gap
  // lit from below, the light in tint, over the guarded entrance and the
  // city's lower blocks: the Underground Auction is held here, episode 42 /
  // chapter 72.
  'cemetery-building': [...CEMETERY_BUILDING, shadow(80, 159, 60)],
} satisfies Drawings

/**
 * The Yorknew City drawings that change with the story: each Hatsu as it is
 * first shown, and the deaths, each pinned with its status entry. Shalnark's
 * chapter 357 stage lives here with his first one.
 */
export const yorknewCityRedrawn: Redrawings = {
  'melody': [
    // The same portrait made smaller, with her flute below the
    // brim in tint, keys on it, and open lines for the music: she plays it
    // to calm Kurapika and the other bodyguards before Uvogin is taken,
    // episode 44 / chapter 77. Her flute is the medium of her power.
    {
      episode: 44,
      chapter: 77,
      value: [
        ...moved(softened(MELODY_HAT), 'translate(4 8) scale(0.78)'),
        {
          d: 'M18 160 L140 134 C143.5 133.3 145.5 139.3 142 140 L20 166 C16.5 166.7 14.5 160.7 18 160 Z',
          role: 'accent',
        },
        {
          d: dots([
            [40, 158],
            [84, 149],
            [96, 146.4],
            [108, 143.9],
            [120, 141.3],
          ]),
          role: 'soft',
        },
        {
          d: 'M116 106 q8 -8 16 0 M120 87 q10 -10 20 0 M123 66 q12 -12 24 0',
          role: 'ambient',
        },
        shadow(80, 182, 56),
      ],
    },
  ],
  'shalnark': [
    // The same laptop made smaller, its frame softened, and standing beside
    // it his demon-shaped phone with its wings in tint and the open arcs of
    // Black Voice: he controls a Mafia man and the auctioneer with it,
    // episode 53 / chapter 98. The antenna stays out: its shape is cited
    // only from chapter 227.
    {
      episode: 53,
      chapter: 98,
      value: [...SHALNARK_GEAR, shadow(86, 178, 66)],
    },
    // The same laptop and phone, and above them one of his antennas, tip
    // down, a demon's head with spread wings at its top, soft, with open
    // lines of aura bursting round it: he stabs it into his own leg and
    // turns Autopilot on, his second Hatsu, against Pell, episode 96 /
    // chapter 227. No body is drawn.
    {
      episode: 96,
      chapter: 227,
      value: [
        ...SHALNARK_GEAR,
        ...moved(SHALNARK_ANTENNA, 'translate(44 96) scale(1.3)'),
        {
          d: 'M18 34 l-8 -6 M70 34 l8 -6 M14 62 h-10 M74 62 h10 M24 86 l-8 6 M64 86 l8 6 M44 14 v-10',
          role: 'ambient',
        },
        shadow(86, 178, 66),
      ],
    },
    // The same laptop, shut, on the ground under an empty swing: Hisoka
    // kills him and leaves him tied to a swing, chapter 357. No body is
    // drawn, and no phone: he had lent it to Chrollo (chapter 351).
    {
      episode: 148,
      chapter: 357,
      source: 'chapter',
      value: [
        ...moved(
          [
            ...LAPTOP_BASE,
            { d: 'M24 136 L96 152 L140 124 L70 110 Z', role: 'accent' },
            { d: 'M24 136 V140 M96 152 V156 M140 124 V128', role: 'soft' },
          ],
          'translate(82 148) scale(0.8) translate(-82 -136)',
        ),
        { d: 'M20 18 H140 M28 18 L14 172 M132 18 L146 172' },
        { d: 'M50 18 V92 M110 18 V92', role: 'soft' },
        { d: 'M44 92 H116 V100 H44 Z' },
        { d: 'M4 172 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'phinks': [
    // The same headdress made smaller, and beside it a fist with the open
    // lines of his arm's rotations wound round it: Ripper Cyclotron, his
    // Hatsu, kills a Chimera Ant in Meteor City, episode 96 / chapter 226.
    // The accent stays on the cobra.
    {
      episode: 96,
      chapter: 226,
      value: [
        ...moved(
          PHINKS_NEMES,
          'translate(43 58) scale(0.48) translate(-80 -88)',
        ),
        ...PHINKS_FIST,
        {
          d: 'M84 104 C78 80 122 66 148 86 M154 104 C160 126 154 148 144 158 M86 152 C78 142 76 132 78 120',
          role: 'ambient',
        },
      ],
    },
  ],
  'feitan': [
    // The same bandana made smaller, and above it the sun of Rising Sun in
    // open lines, no glow and no fill, with the three inverted crosses of
    // the Pain Packer suit beside it as a symbol: he burns Zazan to death,
    // episode 97 / chapter 229. Rising Sun is a form of Pain Packer, his
    // one Hatsu, so one stage.
    {
      episode: 97,
      chapter: 229,
      value: [
        ...moved(
          FEITAN_BANDANA,
          'translate(80 144) scale(0.62) translate(-85 -96)',
        ),
        {
          d: `${circle(76, 50, 16)} M76 24 V16 M76 76 V84 M50 50 H42 M102 50 H110 M58 32 l-6 -6 M94 32 l6 -6 M58 68 l-6 6 M94 68 l6 6`,
          role: 'ambient',
        },
        {
          d: 'M118 14 V48 M112 40 H124 M134 14 V48 M128 40 H140 M150 14 V48 M144 40 H156',
          role: 'soft',
        },
        shadow(80, 166, 36),
      ],
    },
  ],
  'baise': [
    // The same lipstick lying on its side on the floor, its cap rolled away:
    // Shizuku kills her outside the auction hall, episode 43 / chapter 73.
    {
      episode: 43,
      chapter: 73,
      value: [
        ...moved(
          LIPSTICK,
          'translate(72 146) rotate(-84) scale(0.74) translate(-80 -100)',
        ),
        ...moved(LIPSTICK_CAP, 'translate(8 2)'),
        { d: 'M4 166 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'shachmono-tocino': [
    // The same robe fallen in a heap, empty, and its sword lying on the
    // floor: Franklin's bullets break his figures and kill him at the
    // auction, episode 43 / chapter 73.
    {
      episode: 43,
      chapter: 73,
      value: [
        ...moved(
          TOCINO_ROBE,
          'translate(80 140) rotate(-5) scale(0.95 0.36) translate(-80 -106)',
        ),
        ...moved(
          TOCINO_SWORD,
          'translate(30 172) rotate(68) translate(-120 -108)',
        ),
        { d: 'M4 178 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'ivlenkov': [
    // The same jacket and tie laid flat on the floor, empty: Shizuku kills
    // him outside the auction hall, episode 43 / chapter 73.
    {
      episode: 43,
      chapter: 73,
      value: [
        ...moved(
          IVLENKOV_JACKET,
          'translate(80 148) rotate(-4) scale(1 0.42) translate(-80 -104)',
        ),
        { d: 'M4 177 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'rabid-dog': [
    // The same shirt laid flat on the ground, empty: Uvogin kills him in the
    // fight with the Shadow Beasts, episode 44 / chapter 76.
    {
      episode: 44,
      chapter: 76,
      value: [
        ...moved(
          RABID_DOG_SHIRT,
          'translate(80 152) rotate(5) scale(1 0.38) translate(-80 -104)',
        ),
        { d: 'M4 180 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'porcupine': [
    // The same mass sunk low on the ground, its needles fallen and lying
    // scattered round it, the fallen ones in tint: episode 45 shows the
    // Shadow Beasts killed. Chapter 76 kills him in the scene his record
    // opens with, so a chapter reader meets him alive in the drawing until
    // chapter 78 reports them all dead: the first pair both media hold.
    {
      episode: 45,
      chapter: 78,
      value: [
        { d: 'M32 160 C36 146 56 140 80 140 C104 140 124 146 128 160' },
        { d: 'M32 160 C46 168 114 168 128 160', role: 'soft' },
        {
          d: 'M10 170 l16 2 M22 182 l14 -4 M48 180 l12 5 M100 182 l14 -3 M120 176 l16 2 M134 166 l16 5 M64 186 l14 1',
          role: 'accent',
        },
        {
          d: 'M48 150 L42 156 M62 145 L58 152 M80 143 V150 M98 145 L102 152 M112 150 L118 156',
          role: 'soft',
        },
        { d: 'M106 152 l7 -5 M114 158 l7 -5', role: 'ambient' },
        { d: 'M4 190 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'worm': [
    // The same mound with the mouth of the burrow fallen in, no one in it:
    // episode 45 shows the Shadow Beasts killed. Chapter 78 reports them all
    // dead, so a chapter reader holds him presumed dead from here, a stage
    // too (owner, 2026-10-10), and chapter 89's count confirms it with the
    // drawing unchanged.
    {
      episode: 45,
      chapter: 78,
      value: [
        ...WORM_MOUND,
        {
          d: 'M58 118 C62 112 70 114 74 110 C80 116 88 112 94 116 C100 114 104 120 100 124 C90 128 70 128 58 118 Z',
          role: 'accent',
        },
        {
          d: dots([
            [66, 120],
            [80, 122],
            [92, 120],
            [74, 116],
          ]),
          role: 'soft',
        },
      ],
    },
  ],
  'shizuku': [
    // The same glasses made smaller in front, the frames still in tint, and
    // behind them Blinky, the vacuum cleaner she conjures, with its hose and
    // nozzle, shared with the ability but with no face on it: she cleans up
    // the auction hall with it, episode 43 / chapter 73.
    {
      episode: 43,
      chapter: 73,
      value: [
        ...moved(
          [...BLINKY_CANISTER, ...BLINKY_HOSE],
          'translate(44 -7) scale(0.74)',
        ),
        ...moved(SHIZUKU_GLASSES, 'translate(-1 75) scale(0.53)'),
        shadow(84, 176, 64),
      ],
    },
  ],
  'owl': [
    // The same cloth lying open and flat on the ground, the knot undone and
    // its two ends loose in tint: chapter 78 reports the Shadow Beasts all
    // dead, so a chapter reader holds him presumed dead from here, as Worm
    // (owner, 2026-10-10). Episode 45 shows him held instead, so this stage
    // and the next are the manga's alone.
    {
      episode: 148,
      chapter: 78,
      source: 'chapter',
      value: [
        ...OWL_CLOTH_OPEN,
        { d: 'M4 184 H156', role: 'ambient', dashed: true },
      ],
    },
    // His first drawing again: chapter 84 shows him alive, held at the
    // Troupe's hideout. Being held is a state, so the bundle is unchanged.
    {
      episode: 148,
      chapter: 84,
      source: 'chapter',
      value: YORKNEW_CITY_DRAWINGS.owl,
    },
  ],
  'uvogin': [
    // The same vest made smaller beside Big Bang Impact, his one Hatsu: the
    // fist driven into the ground and the crater it blasts open, the accent
    // still on the vest's fur. He uses it on Worm, episode 44 / chapter 76.
    {
      episode: 44,
      chapter: 76,
      value: [
        ...moved(UVOGIN, 'translate(4 24) scale(0.5)'),
        ...moved(softened(BIG_BANG_IMPACT), 'translate(50 50) scale(0.68)'),
      ],
    },
    // The same vest laid over a low mound of earth: Kurapika kills him and
    // buries him in a shallow grave, episode 47 / chapter 84.
    {
      episode: 47,
      chapter: 84,
      value: [
        { d: 'M8 168 C24 142 54 132 80 132 C106 132 136 142 152 168' },
        ...moved(
          UVOGIN_VEST,
          'translate(80 146) scale(0.8 0.3) translate(-80 -96)',
        ),
        {
          d: dots([
            [22, 160],
            [140, 162],
            [36, 152],
            [128, 152],
          ]),
          role: 'soft',
        },
        { d: 'M4 168 H156', role: 'ambient' },
      ],
    },
  ],
  'pakunoda': [
    // The same jacket, with open rings of aura round its near cuff: her
    // first Hatsu reads a memory by touch, and Killua works it out from her
    // arm round his shoulders, episode 50 / chapter 92. The rings are the
    // house's way to draw a power with no object.
    {
      episode: 50,
      chapter: 92,
      value: [...PAKUNODA, PAKUNODA_READING, shadow(78, 186, 48)],
    },
    // The same jacket and rings made smaller, their lapels softened, and
    // beside them her revolver with a conjured Memory Bomb in tint leaving
    // the muzzle, shared with the ability: she shoots Squala's memories
    // into Nobunaga, episode 56 / chapter 112.
    {
      episode: 56,
      chapter: 112,
      value: [
        ...moved(
          softened([...PAKUNODA, PAKUNODA_READING]),
          'translate(2 44) scale(0.6)',
        ),
        ...moved(
          [...PAKUNODA_REVOLVER, ...MEMORY_BOMB_SHOT],
          'translate(52 38) scale(0.66)',
        ),
        shadow(84, 170, 64),
      ],
    },
    // The same jacket laid flat on the floor, empty, and her revolver lying
    // beside it: she fires her memories into the others and dies of the
    // chain in her heart, episode 58 / chapter 119. A death drops the aura.
    {
      episode: 58,
      chapter: 119,
      value: [
        ...moved(
          PAKUNODA_JACKET,
          'translate(66 153) rotate(-4) scale(1 0.4) translate(-80 -104)',
        ),
        ...moved(
          PAKUNODA_REVOLVER,
          'translate(100 128) rotate(-6) scale(0.42)',
        ),
        { d: 'M4 192 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'cemetery-building': [
    // The same building shaken by a blast below its ground line: the
    // Zoldycks' blast shakes it (chapter 100) and the guests feel the
    // explosion in the basement (episode 53), episode 53 / chapter 100. The
    // ruined room is inside and not drawn. No rebuild follows, so this is
    // its last drawing in the arc.
    {
      episode: 53,
      chapter: 100,
      value: [
        ...CEMETERY_BUILDING,
        {
          d: 'M80 158 V186 M66 158 L54 182 M94 158 L106 182 M50 157 L28 174 M110 157 L132 174 M34 155 L12 162 M126 155 L148 162',
          role: 'ambient',
        },
        {
          d: 'M26 24 v16 M19 34 v16 M26 60 v16 M134 24 v16 M141 34 v16 M134 60 v16',
          role: 'soft',
        },
      ],
    },
  ],
  'dalzollene': [
    // The same screen gone dark, its glass hatched over: the Troupe kills him
    // when it frees Uvogin, episode 45 / chapter 78.
    {
      episode: 45,
      chapter: 78,
      value: [
        ...DALZOLLENE_SCREEN,
        {
          d: 'M38 110 L52 54 M50 112 L66 52 M62 112 L80 50 M74 110 L94 48 M86 110 L106 46 M98 110 L112 54',
          role: 'ambient',
        },
        { d: 'M4 166 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
  'squala': [
    // The same dog lying down alone on the ground, its head up: Nobunaga
    // kills Squala by his car, episode 56 / chapter 112. The dog rests: it
    // is not drawn dead, as neither medium shows his dogs harmed.
    {
      episode: 56,
      chapter: 112,
      value: [
        ...moved(DOG_HEAD, 'translate(0 62)'),
        { d: 'M92 134 C108 124 134 124 144 136 C150 146 144 150 132 150 H62' },
        { d: 'M60 142 V144 H28 Q22 150 30 150 H62', role: 'soft' },
        { d: 'M112 150 C112 138 120 132 132 134', role: 'soft' },
        { d: 'M144 146 C150 148 154 146 156 140' },
        { d: 'M110 134 l7 -5 M122 134 l7 -5 M132 140 l7 -5', role: 'ambient' },
        { d: 'M4 158 H156', role: 'ambient', dashed: true },
      ],
    },
  ],
}
