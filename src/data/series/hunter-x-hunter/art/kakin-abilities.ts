import { accented, type Drawings, moved, softened } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'
import type { Stroke } from '~/lib/view/records'

import { MUSSE_OWL } from './kakin-phase-5'
import { BANDITS_SECRET, CHAIN_LINKS, CHAIN_RING } from './yorknew-abilities'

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

/** The abilities first shown in Kakin chapters 340–370 (#2097). */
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
    {
      d: 'M31.6 172.7 L137.6 32.7 A4.5 2 37.1 0 0 130.4 27.3 L24.4 167.3 A4.5 2 37.1 0 0 31.6 172.7 Z',
      role: 'accent',
    },
    { d: 'M24.4 167.3 A4.5 2 37.1 0 1 31.6 172.7', role: 'soft' },
    {
      d: 'M50 152 l6 4 M68 128 l6 4 M86 104 l6 4 M104 80 l6 4 M122 56 l6 4',
      role: 'ambient',
    },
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
} satisfies Drawings
