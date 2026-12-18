import { accented, type Drawings, moved, softened } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

import {
  BENJAMIN_PALM,
  CAMILLA_CAT,
  CAT_DROP,
  FUGETSU_DOOR,
  FUGETSU_HARP,
  HALKENBURG_BOW,
  KACHO_HEADPHONES,
  LAPLACE_DEVIL,
} from './kakin-phase-1'
import { BESIDE_THE_BEAST, COMBO_MASTER, MOONLIGHT_ACT } from './kakin-phase-2'
import { STINGER_BALL } from './kakin-phase-3'
import {
  KAKIN_PHASE_4_DRAWINGS,
  LSDF_PUPPET,
  SWEET_HOME,
} from './kakin-phase-4'
import {
  BILL_GLASS,
  CONTAGION,
  HINRIGH_BIOHAZARD,
  MORENA_CROWN,
  MUSSE_OWL,
  SHIKAKU_HAND,
  SHIKAKU_TILT,
} from './kakin-phase-5'
import { BANDITS_SECRET, CHAIN_LINKS, CHAIN_RING } from './yorknew-abilities'
import { YORKNEW_CITY_DRAWINGS } from './yorknew-city'

/**
 * Mizaistom's warning card held up at a slant, its edge seen below and a
 * border inside it. Nothing is written on it. His Cross Game stage and the
 * ability's drawing keep it.
 */
export const MIZAISTOM_CARD: Stroke[] = [
  { d: 'M86 52 L136 44 L148 120 L98 128 Z' },
  { d: 'M98 128 L100 132 L150 124 L148 120', role: 'soft' },
  { d: 'M94 62 L132 56 L142 114 L104 120 Z', role: 'soft' },
]

/**
 * Saiyu's long staff lying at a slant, the near end seen as an ellipse and
 * its underside hatched. His stage and the ability's drawing keep it.
 */
export const SAIYU_STAFF: Stroke[] = [
  {
    d: 'M31.6 172.7 L137.6 32.7 A4.5 2 37.1 0 0 130.4 27.3 L24.4 167.3 A4.5 2 37.1 0 0 31.6 172.7 Z',
  },
  { d: 'M24.4 167.3 A4.5 2 37.1 0 1 31.6 172.7', role: 'soft' },
  {
    d: 'M50 152 l6 4 M68 128 l6 4 M86 104 l6 4 M104 80 l6 4 M122 56 l6 4',
    role: 'ambient',
  },
]

/**
 * Hanzo's Kakin look in three-quarter view, from the collar down: the black
 * suit's shoulders and notched lapels, the shirt collar, and the tie in the
 * record's tint, the far side of the suit hatched. No bandana: the wiki
 * gives the bodyguard's look as the suit and tie alone. His stages and the
 * drawing of Hanzo Skill 4 keep it.
 */
export const HANZO_SUIT: Stroke[] = [
  {
    d: 'M58 30 C38 36 20 46 14 62 L6 192 M86 30 C104 34 124 42 132 58 L140 192',
  },
  { d: 'M60 36 L42 100 L56 106 L72 168 L90 104 L102 98 L84 36' },
  { d: 'M58 30 L64 56 L72 46 L80 56 L86 30', role: 'soft' },
  {
    d: 'M66 50 L78 50 L76 62 L68 62 Z M68 62 L63 126 L72 138 L81 125 L76 62',
    role: 'accent',
  },
  { d: 'M42 100 L48 84 M102 98 L98 84', role: 'soft' },
  {
    d: 'M116 70 l10 -6 M118 90 l12 -7 M120 110 l12 -7 M122 130 l12 -7 M124 150 l12 -7 M96 118 l6 -6 M92 138 l6 -6',
    role: 'ambient',
  },
  { d: 'M22 70 L18 192', role: 'soft' },
]

/**
 * A hand held up, fingers spread a little and the thumb out to the left,
 * cut at the wrist, the wrist at the origin.
 */
const HAND: Stroke[] = [
  {
    d: 'M-16 0 C-18 -14 -22 -28 -22 -40 L-34 -60 C-37 -66 -31 -71 -27 -66 L-20 -56 V-88 C-20 -94 -10 -94 -10 -88 V-60 M-10 -60 V-93 C-10 -99 0 -99 0 -93 V-60 M0 -60 V-89 C0 -95 10 -95 10 -89 V-60 M10 -60 V-79 C10 -85 19 -85 19 -79 V-46 C19 -28 17 -14 16 0',
  },
  { d: 'M-18 -62 Q-15 -58 -12 -62 M-8 -62 Q-5 -58 -2 -62', role: 'soft' },
]

/** Two hands held up seen from the front, backs to us: thumbs out. */
const BACKS: Stroke[] = [
  ...moved(HAND, 'translate(40 172)'),
  ...moved(HAND, 'translate(120 172) scale(-1 1)'),
]

/** Two hands held up seen from the front, palms to us: thumbs in. */
const PALMS: Stroke[] = [
  ...moved(HAND, 'translate(40 172) scale(-1 1)'),
  ...moved(HAND, 'translate(120 172)'),
]

/** The abilities first shown in Kakin chapters 340–383 (#2097, #2162). */
export const KAKIN_ABILITY_DRAWINGS = {
  // Mizaistom's warning card held up at a slant, in tint, with open lines
  // round it: he shows it to Kanzai at the meeting, episode 138 / chapter
  // 321, before the manga names Cross Game. Nothing is written on the card,
  // and nothing is shown restrained.
  'cross-game': [
    ...accented(
      moved(MIZAISTOM_CARD, 'translate(80 92) scale(1.3) translate(-117 -88)'),
    ),
    {
      d: 'M26 52 l-10 -6 M22 84 h-12 M26 116 l-10 6 M134 22 l6 -8 M144 34 l10 -4',
      role: 'ambient',
    },
    shadow(80, 184, 40),
  ],
  // Saiyu's long staff lying at a slant, its outline in tint, the near end
  // seen as an ellipse and its underside hatched: it stops Kanzai at the
  // meeting, episode 138 / chapter 321. Nothing is drawn on it.
  'priest-staff': [
    ...accented(SAIYU_STAFF),
    { d: 'M142 22 l8 -6 M148 36 l10 -2', role: 'ambient' },
    { d: 'M4 178 H156', role: 'ambient', dashed: true },
    shadow(80, 186, 56),
  ],
  // The backs of Chrollo's two hands held up to us, thumbs out, a sun with
  // a plus on his left hand (the viewer's right) and a moon with a minus
  // on his right, the sun and moon in tint: The Sun and Moon, which he
  // shows Hisoka, chapter 351. No book.
  'the-sun-and-moon': [
    ...BACKS,
    {
      d: `M44 125.7 A11 11 0 1 0 44 146.3 A8.5 8.5 0 1 1 44 125.7 Z ${circle(120, 136, 10)}`,
      role: 'accent',
    },
    {
      d: 'M120 122 V118 M120 150 V154 M106 136 H102 M134 136 H138 M110 126 l-3 -3 M130 126 l3 -3 M110 146 l-3 3 M130 146 l3 3',
      role: 'soft',
    },
    { d: 'M114 136 H126 M120 130 V142 M33 136 H40', role: 'soft' },
  ],
  // Bandit's Secret standing half open, its spine now soft, and a bookmark
  // rising out of its pages in tint: Double Face, which keeps an ability
  // in use with the book closed, chapter 351. What the bookmark looks like
  // is a frame check; nothing is drawn on it.
  'double-face': [
    ...softened(moved(BANDITS_SECRET, 'translate(0 12)')),
    { d: 'M90 62 L98 10 L110 12 L102 64', role: 'accent' },
    { d: 'M98 10 L100 6 L112 8 L110 12', role: 'soft' },
    shadow(80, 188, 50),
  ],
  // A hand stamp in 3/4, a round knob on a neck over a square block, the
  // block in tint and its far side hatched: Order Stamp, which Chrollo
  // conjures to command a copy of a dead man, chapter 352. The character
  // on its face is lettering and is left off; its shape is a frame check.
  'order-stamp': [
    { d: circle(80, 50, 14) },
    { d: 'M72 61 L70 96 M88 61 L90 96', role: 'soft' },
    {
      d: 'M40 108 L80 94 L120 108 V128 L80 142 L40 128 Z M40 108 L80 122 L120 108 M80 122 V142',
      role: 'accent',
    },
    { d: ellipse(80, 98, 12, 4), role: 'soft' },
    { d: 'M90 132 l6 -8 M102 128 l6 -8 M112 124 l5 -7', role: 'ambient' },
    { d: 'M4 156 H156', role: 'ambient', dashed: true },
    shadow(80, 162, 50),
  ],
  // Chrollo's two palms held up to us, thumbs in: on his right hand (the
  // viewer's left) an arrow up in an empty ring, on his left an open white
  // arrow down in a ring hatched dark, since a drawing has no fills; both
  // rings in tint: Convert Hands, chapter 352.
  'convert-hands': [
    ...PALMS,
    { d: `${circle(38, 136, 11)} ${circle(122, 136, 11)}`, role: 'accent' },
    { d: 'M38 144 V130 M33 134 L38 128 L43 134' },
    { d: 'M120 128 V136 H116 L122 144 L128 136 H124 V128 Z' },
    {
      d: 'M113 131 l5 -5 M112 138 l6 -6 M112 144 l4 -4 M117 147 l2 -2 M126 130 l3 -3 M126 136 l5 -5 M127 142 l4 -4 M124 147 l5 -5',
      role: 'ambient',
    },
  ],
  // Kurapika's chain hanging from its ring, a syringe at its end in tint
  // with a small cross on the barrel and the needle down: Steal Chain,
  // which drains Sayird's aura and takes his ability, chapter 361.
  'steal-chain': [
    ...CHAIN_RING,
    ...CHAIN_LINKS,
    { d: 'M95 136 V142 M86 142 H104', role: 'soft' },
    { d: 'M89 142 H101 V176 H89 Z', role: 'accent' },
    { d: 'M92 176 L95 182 L98 176 M95 182 V194' },
    {
      d: 'M89 150 h4 M89 158 h4 M89 166 h4 M97 154 v8 M94 158 h6',
      role: 'soft',
    },
    { d: 'M101 148 l5 -4 M101 162 l5 -4', role: 'ambient' },
  ],
  // A small dolphin of aura side on, a cross on its back in tint and a
  // tiny syringe at the end of its fin, with no eye and no mouth: Stealth
  // Dolphin, which Kurapika calls up with Emperor Time to hold Sayird's
  // ability, chapter 361.
  'stealth-dolphin': [
    {
      d: 'M154 99 C150 97 144 96 139 95 C137 85 129 79 114 80 C94 80 64 86 44 98 L26 106 L8 92 L18 108 L8 124 L26 110 C52 118 104 120 132 108 C140 104 148 102 154 101 Z',
    },
    { d: 'M88 82 C88 74 86 68 80 64 C80 70 78 78 74 85' },
    { d: 'M110 84 V68 M103 74 H117', role: 'accent' },
    { d: 'M104 106 C100 116 92 124 84 128 C90 118 92 112 92 108' },
    { d: 'M84 128 L78 136 M80 131 L76 129 M78 136 L75 140', role: 'soft' },
    { d: 'M56 106 C80 110 110 108 128 100', role: 'soft' },
    { d: 'M60 112 l6 -5 M76 114 l6 -5 M92 114 l6 -5', role: 'ambient' },
    shadow(80, 166, 48),
  ],
  // An owl-shaped bird of aura, its wings folded and its outline in tint,
  // perched on a shoulder, with open lines of sound coming to it from a
  // door: Secret Window, with which Musse overhears Camilla, chapter 366.
  // No eyes and no beak.
  'secret-window': [
    ...moved(MUSSE_OWL, 'translate(92 88) scale(1.3) translate(-115 -98)'),
    { d: 'M30 152 C60 144 110 140 154 150' },
    { d: 'M8 16 V184 M18 16 V184 M8 16 H18', role: 'soft' },
    {
      d: 'M26 78 q6 8 0 16 M34 72 q10 14 0 28 M42 66 q14 20 0 40',
      role: 'ambient',
    },
  ],
  // A small insect seen from above, its round abdomen in tint, a head
  // with two short antennae and six legs from its middle, with open lines
  // of the ball of aura that catches it: Little Eye, Sayird's ability,
  // which Kurapika takes from him in chapter 361. Bill says only that it
  // takes an insect, so no kind is drawn.
  'little-eye': [
    { d: ellipse(80, 122, 18, 26), role: 'accent' },
    { d: `${ellipse(80, 86, 12, 10)} ${circle(80, 66, 8)}` },
    { d: 'M66 116 H94 M64 128 H96 M68 140 H92', role: 'soft' },
    { d: 'M76 59 C72 50 66 44 58 42 M84 59 C88 50 94 44 102 42', role: 'soft' },
    {
      d: 'M69 82 L54 74 L46 62 M68 88 L50 92 L40 86 M70 94 L56 108 L50 124 M91 82 L106 74 L114 62 M92 88 L110 92 L120 86 M90 94 L104 108 L110 124',
    },
    {
      d: 'M30 60 q-8 12 -4 26 M130 60 q8 12 4 26 M48 166 q14 10 32 8 M112 166 q-14 10 -32 8',
      role: 'ambient',
    },
  ],
  // Kakin, chapters 371–383 (#2162).

  // A bed in 3/4, its pillow and blanket soft, and an open hand in tint
  // rising over it with open lines round it: The Touch, the double a
  // bodyguard sends out while he lies in bed, which smothers Momoze in
  // chapter 368. Nothing is drawn of who lies there.
  'the-touch': [
    { d: 'M20 132 L96 112 L146 126 L70 148 Z' },
    { d: 'M20 132 V144 L70 162 V148 M70 162 L146 140 V126' },
    {
      d: 'M30 132 C26 124 40 118 52 121 C62 124 60 132 52 134 C44 136 34 138 30 132 Z M64 136 C84 128 104 134 128 126',
      role: 'soft',
    },
    { d: 'M24 146 V170 M68 162 V186 M142 142 V164' },
    ...accented(moved(HAND, 'translate(86 106) scale(0.8)')),
    {
      d: 'M44 44 l-10 -4 M40 66 h-12 M124 40 l10 -6 M126 64 h12',
      role: 'ambient',
    },
    shadow(82, 190, 64),
  ],
  // Hanzo's suit floating clear of the ground, its outline in tint and the
  // tie soft, with open lines where it flickers: Hanzo Skill 4, the double
  // of himself he sends out through walls while his body sleeps, chapter
  // 372.
  'hanzo-skill-4': [
    ...moved(
      accented(softened(HANZO_SUIT)),
      'translate(80 88) scale(0.74) translate(-73 -111)',
    ),
    { d: 'M14 52 l-6 -6 M10 96 h-8 M146 52 l6 -6 M150 96 h8', role: 'ambient' },
    shadow(80, 186, 36),
  ],
  // Benjamin's right palm held up to us, the three stars below its fingers
  // in tint and open lines round the two that hold an inherited ability:
  // Benjamin Baton, chapter 373. Which fingers the stars sit under is a
  // frame check.
  'benjamin-baton': moved(
    BENJAMIN_PALM,
    'translate(80 100) scale(1.5) translate(-83 -66)',
  ),
  // The huge cat side on, its tail tip turned white and the drop of life
  // falling from it in tint: Cat's Name, which crushes Musse and brings
  // Camilla back, chapter 373. Its pose is a frame check. No face.
  'cats-name': [
    ...moved(
      CAMILLA_CAT.map((stroke) =>
        stroke.d === CAT_DROP ? { ...stroke, role: 'accent' as const } : stroke,
      ),
      'translate(80 94) scale(1.25) translate(-90 -63)',
    ),
    shadow(80, 166, 58),
  ],
  // A left palm held out to us in tint, with open lines pushing out from
  // it: Air Blow, which Vincent readies in his left palm against Bill,
  // chapter 364, named when Benjamin inherits it, chapter 373. What it
  // does is not shown.
  'air-blow': [
    ...accented(moved(HAND, 'translate(90 178) scale(1.3)')),
    {
      d: 'M28 64 C16 88 16 120 28 144 M138 64 C150 88 150 120 138 144',
      role: 'ambient',
    },
    { d: 'M40 40 C60 26 100 26 120 40', role: 'ambient' },
  ],
  // The small rounded door of the playground tunnel set in a wall, its
  // outline in tint and the handle on the left: Magical Worm, the door of
  // Fugetsu's Guardian Spirit Beast, which first appears to her in chapter
  // 374 (named in 383).
  'magical-worm': [
    ...accented(
      moved(
        FUGETSU_DOOR.slice(0, 3),
        'translate(80 112) scale(1.5) translate(-80 -67)',
      ),
    ),
    {
      d: 'M116 70 l9 -6 M116 94 l9 -6 M116 118 l9 -6 M116 142 l9 -6',
      role: 'ambient',
    },
    { d: 'M4 174 H156', role: 'ambient' },
  ],
  // Morena's crown of thorns made small, in tint, before two rows of plain
  // figures, with the open lines of Contagion round them: she kisses each
  // of her twenty-two followers to pass on her ability, chapter 378. No
  // faces.
  'contagion': [
    ...moved(MORENA_CROWN, 'translate(80 152) scale(0.6) translate(-80 -110)'),
    {
      d: `${circle(26, 52, 6)} ${circle(44, 52, 6)} ${circle(62, 52, 6)} ${circle(80, 52, 6)} ${circle(98, 52, 6)} ${circle(116, 52, 6)} ${circle(134, 52, 6)}`,
      role: 'soft',
    },
    {
      d: 'M17 74 Q26 60 35 74 M35 74 Q44 60 53 74 M53 74 Q62 60 71 74 M71 74 Q80 60 89 74 M89 74 Q98 60 107 74 M107 74 Q116 60 125 74 M125 74 Q134 60 143 74',
      role: 'soft',
    },
    {
      d: `${circle(35, 90, 7)} ${circle(57, 90, 7)} ${circle(80, 90, 7)} ${circle(103, 90, 7)} ${circle(125, 90, 7)}`,
    },
    {
      d: 'M24 116 Q35 98 46 116 M46 116 Q57 98 68 116 M69 116 Q80 98 91 116 M92 116 Q103 98 114 116 M114 116 Q125 98 136 116',
    },
    CONTAGION,
    shadow(80, 182, 44),
  ],
  // Two hands held up facing each other, in tint, the aura focused between
  // them drawn as open lines: Predator, which Rihan breathes out to swallow
  // Salé-salé's Guardian Spirit Beast, chapter 381. The Predator's shape
  // is a frame check, so it is not drawn.
  'predator': moved(
    [
      {
        d: 'M44 112 C38 92 38 66 44 46 Q48 36 56 40 C60 56 60 70 58 80 C64 76 72 78 70 86 C68 94 60 98 58 104 L58 112 M116 112 C122 92 122 66 116 46 Q112 36 104 40 C100 56 100 70 102 80 C96 76 88 78 90 86 C92 94 100 98 102 104 L102 112',
        role: 'accent',
      },
      {
        d: 'M46 58 Q52 56 58 60 M44 72 Q50 70 58 74 M114 58 Q108 56 102 60 M116 72 Q110 70 102 74',
        role: 'soft',
      },
      {
        d: 'M68 62 C74 52 86 52 92 62 M64 78 C72 68 88 68 96 78 M68 94 C74 86 86 86 92 94 M80 50 C76 40 84 32 80 20',
        role: 'ambient',
      },
      { d: 'M42 112 H60 M100 112 H118', role: 'soft' },
    ],
    'translate(80 104) scale(1.4) translate(-80 -70)',
  ),
  // A Stinger Ball made large: the orb in tint, its four wings and the
  // needle under it, with open lines for the buzz only Nen users hear:
  // Stand by Me, which Yushohi starts by attaching one to Fugetsu, chapter
  // 381 (named in 414).
  'stand-by-me': [
    ...moved(STINGER_BALL, 'translate(80 86) scale(3.4) translate(-128 -60)'),
    {
      d: 'M20 132 q-6 -8 0 -16 M12 138 q-10 -14 0 -28 M140 132 q6 -8 0 -16 M148 138 q10 -14 0 -28',
      role: 'ambient',
    },
    shadow(80, 180, 26),
  ],
  // Shikaku's two hands made small framing a larger card of aura, the
  // card in tint and hatched both ways as it darkens: Culdcept, which he
  // forms against Halkenburg's arrow, chapter 382.
  'culdcept': moved(
    [
      ...moved(SHIKAKU_HAND, 'matrix(0.7 0 0 0.7 9 48.5)'),
      ...moved(SHIKAKU_HAND, 'matrix(-0.7 0 0 -0.7 151 127.5)'),
      { d: 'M44 40 H116 V136 H44 Z', role: 'accent' },
      {
        d: 'M48 64 l20 -20 M48 92 l48 -48 M48 120 l64 -64 M64 132 l48 -48 M92 132 l20 -20',
        role: 'ambient',
      },
      {
        d: 'M52 44 l20 20 M80 44 l32 32 M48 68 l44 44 M48 104 l28 28',
        role: 'ambient',
      },
    ],
    SHIKAKU_TILT,
  ),
  // The bow of Halkenburg's aura drawn, in tint, the arrow of his guards'
  // aura on its string and open lines round it: Grimmel the Dissonance,
  // first shot at Shikaku, chapter 382 (named in 403).
  'grimmel-the-dissonance': accented(
    moved(HALKENBURG_BOW, 'translate(80 100) scale(1.2) translate(-70 -61)'),
  ),
  // Kacho's headphones, their band in tint, above Fugetsu's glass harp made
  // small, with open lines round the headphones: Without You, by which
  // Kacho's Guardian Spirit Beast takes her form when she dies and stays by
  // her sister, chapter 383. No face.
  'without-you': [
    ...moved(softened(FUGETSU_HARP), BESIDE_THE_BEAST),
    ...moved(
      KACHO_HEADPHONES,
      'translate(80 80) scale(0.72) translate(-80 -104)',
    ),
    {
      d: 'M22 56 l-8 -4 M20 86 h-10 M138 56 l8 -4 M140 86 h10',
      role: 'ambient',
    },
  ],
  // The two positions of the prince’s jar, chapter 385.
  'laplace-devil': LAPLACE_DEVIL,
  // Bill’s sprouting seed, chapter 388.
  'erigeron': BILL_GLASS,
  // The blood bags above a trail of drops, chapter 390.
  'bloody-mary': [
    ...moved(
      softened(KAKIN_PHASE_4_DRAWINGS['zakuro-custard']),
      'translate(0 6) scale(0.7)',
    ),
    {
      d: 'M78 158 Q60 178 80 182 Q98 180 78 158 Z M108 132 Q92 152 108 154 Q124 152 108 132 Z M134 100 Q122 116 134 118 Q146 116 134 100 Z',
      role: 'accent',
    },
    { d: 'M74 172 l2 -4 M105 145 l2 -4', role: 'soft' },
    { d: 'M86 142 l8 -10 M112 120 l8 -12 M136 88 l4 -10', role: 'ambient' },
  ],
  // Lynch’s fist and the voice her punch draws out, chapter 390.
  'body-and-soul': [
    {
      d: 'M12 128 L48 108 L64 80 Q68 72 76 74 L110 84 Q118 88 114 98 L108 108 Q106 114 100 114 L94 124 Q92 128 84 128 Q80 140 58 140 L24 158',
      role: 'accent',
    },
    {
      d: 'M48 108 Q60 116 58 140 M100 114 L84 110 M96 102 L104 84 M84 98 L92 80 M72 94 L80 76',
      role: 'soft',
    },
    { d: 'M62 112 L76 96 L96 102 Q102 104 96 110 L84 110 L78 120' },
    { d: 'M32 146 l10 -10 M44 142 l8 -8 M66 134 l6 -6', role: 'ambient' },
    {
      d: 'M108 62 Q118 48 110 34 M122 70 Q140 48 126 26 M136 78 Q156 54 144 32',
      role: 'ambient',
    },
    shadow(74, 174, 50),
  ],
  // The handgun becoming a snake, chapter 390.
  'biohazard': HINRIGH_BIOHAZARD,
  // The hammer at the end of Padaille’s sleeve, chapter 391.
  'fistful-of-weapons': KAKIN_PHASE_4_DRAWINGS.padaille,
  // Misha’s jacket above Padaille’s hammer hand, chapter 392.
  'la-vie-en-rose': [
    ...moved(
      KAKIN_PHASE_4_DRAWINGS['misha-hao'],
      'translate(28 0) scale(0.65)',
    ),
    ...moved(
      softened(KAKIN_PHASE_4_DRAWINGS.padaille),
      'translate(16 72) scale(0.68)',
    ),
  ],
  // A blade transferred to the can, chapter 399.
  'sweet-home': accented(moved(SWEET_HOME, 'translate(-38 12) scale(1.3)')),
  // Two of the guards closing in on the intruders, chapter 399.
  'lsdf': [
    ...accented(moved(LSDF_PUPPET, 'translate(-10 16) scale(1.3)')),
    ...moved(LSDF_PUPPET, 'matrix(-1.3 0 0 1.3 170 16)'),
    shadow(80, 182, 62),
  ],
  // Longhi’s contract and pen, chapter 401.
  'moonlight-act': accented(moved(MOONLIGHT_ACT, 'translate(0 36)')),
  // Hisoka’s card over Bonolenov’s bandages, chapter 405.
  'metamorphosen': [
    ...moved(
      softened(YORKNEW_CITY_DRAWINGS.bonolenov),
      'translate(4 76) scale(0.62)',
    ),
    { d: 'M66 22 L138 46 L108 134 L36 110 Z' },
    {
      d: 'M70 30 L130 50 L104 126 L44 106 Z M138 46 L142 50 L112 138 L36 114 L36 110',
      role: 'soft',
    },
    {
      d: 'M92 54 C84 68 64 66 66 82 Q68 92 82 86 L74 98 L88 102 L86 88 Q98 104 106 88 C110 78 94 68 92 54 Z',
      role: 'accent',
    },
  ],
  // Chrollo’s open book and the phone it produces, chapter 406.
  'love-dial-6700': [
    ...moved(softened(BANDITS_SECRET), 'translate(0 2) scale(0.62)'),
    {
      d: 'M92 62 L134 54 Q140 54 140 60 L152 148 Q152 154 146 156 L104 164 Q98 164 98 158 L86 70 Q86 64 92 62 Z',
      role: 'accent',
    },
    { d: 'M94 76 L134 68 L140 108 L100 116 Z M106 68 L122 65' },
    {
      d: 'M106 126 l6 -1 M118 124 l6 -1 M130 122 l6 -1 M108 136 l6 -1 M120 134 l6 -1 M132 132 l6 -1 M110 146 l6 -1 M122 144 l6 -1 M134 142 l6 -1',
      role: 'soft',
    },
    { d: 'M108 96 l12 -16 M116 100 l8 -10', role: 'ambient' },
    shadow(92, 178, 54),
  ],
  // The tree on the laptop lid, chapter 415.
  'combo-master': moved(COMBO_MASTER, 'translate(-16 24) scale(1.2)'),
} satisfies Drawings
