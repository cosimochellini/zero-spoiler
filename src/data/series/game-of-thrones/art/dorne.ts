import type { Drawings, Redrawings, Stroke } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/** The ground every Dornish drawing here stands on. */
const GROUND: Stroke = { d: 'M4 150 H156', role: 'ambient', dashed: true }

/**
 * Doran Martell: his wheeled chair, side on with the seat in 3/4, for the
 * prince whose gout keeps him from walking. The show keeps him to a
 * wheelchair at the Water Gardens, where he first appears in "The House of
 * Black and White" (episode 42), before his name is said; in the books his
 * wheeled chair carries him in The Captain of Guards (chapter 228). The
 * far wheel shows behind the near one and the far side of the backrest is
 * hatched; the accent is the near wheel's rim.
 */
const WHEELED_CHAIR: Stroke[] = [
  { d: 'M40 100 H100 L112 92 H52 Z' },
  { d: 'M100 100 L108 40 Q110 34 116 34 L120 34 L112 92' },
  { d: 'M104 92 L110 44 M108 92 L113 46', role: 'soft' },
  { d: 'M44 100 V136 M44 126 L28 130 L30 134 L44 132' },
  { d: circle(44, 143, 7) },
  { d: 'M50 76 H104 M54 76 V100' },
  { d: circle(92, 120, 30), role: 'accent' },
  {
    d: `${circle(92, 120, 4)} M92 94 V116 M92 124 V146 M66 120 H88 M96 120 H118`,
    role: 'soft',
  },
  { d: circle(92, 120, 25), role: 'soft' },
  { d: 'M118 98 A30 30 0 0 1 128 140', role: 'ambient' },
  { d: 'M114 52 l4 -2 M113 62 l4 -2 M112 72 l4 -2', role: 'ambient' },
  GROUND,
  shadow(84, 156, 54),
]

/**
 * What both of Areo Hotah's drawings share: the long ash shaft standing on
 * its butt, its grain, the ground and the shadow.
 */
const AXE_FOOT: Stroke[] = [
  { d: 'M80 96 V140', role: 'soft' },
  { d: 'M36 150 H124', role: 'ambient', dashed: true },
  shadow(80, 156, 30),
]

/**
 * Areo Hotah, as the books draw him: his longaxe stood upright on the butt
 * of its shaft of mountain ash, as he brings it down on the marble floor
 * before Tyene in The Captain of Guards (chapter 228), its head the
 * double-headed one of a Norvoshi longaxe, a crescent blade either side of
 * the shaft. The show's weapon is another shape, drawn from its own gate
 * below. The lower halves of the head are hatched; the accent is the two
 * edges.
 */
const LONGAXE: Stroke[] = [
  { d: 'M78 150 V30 Q80 26 82 30 V150 Z' },
  {
    d: 'M82 44 Q94 44 104 32 M82 76 Q94 76 104 88 M78 44 Q66 44 56 32 M78 76 Q66 76 56 88',
  },
  { d: 'M104 32 Q132 60 104 88 M56 32 Q28 60 56 88', role: 'accent' },
  { d: 'M100 42 Q120 60 100 78 M60 42 Q40 60 60 78', role: 'soft' },
  { d: 'M76 40 H84 M76 80 H84', role: 'soft' },
  {
    d: 'M108 74 l6 -5 M102 80 l8 -6 M52 74 l-6 -5 M58 80 l-8 -6',
    role: 'ambient',
  },
  ...AXE_FOOT,
]

/**
 * Areo Hotah, as the show draws him: the same shaft under a single long
 * blade, curved on its edge and straight at its back, closer to a glaive
 * than an axe, which the show's captain carries when Prince Doran asks him
 * in "Unbowed, Unbent, Unbroken" (episode 46) whether he still knows how to
 * use it, and puts to Jaime's neck in the Water Gardens. The far side of
 * the blade is hatched; the accent is its edge.
 */
const SHOW_LONGAXE: Stroke[] = [
  { d: 'M78 150 V60 H82 V150 Z' },
  { d: 'M76 60 H84 V50 H76 Z' },
  { d: 'M78 54 H82', role: 'soft' },
  { d: 'M77 50 V6' },
  { d: 'M77 6 Q114 18 104 40 Q96 50 83 50', role: 'accent' },
  { d: 'M81 46 V14 Q104 24 98 40', role: 'soft' },
  { d: 'M98 44 l4 -3 M92 47 l4 -3', role: 'ambient' },
  ...AXE_FOOT,
]

/** How Obara's spear leans where it stands in the ground. */
const TILT = 'rotate(32 60 150)'

/**
 * Obara Sand: a spear stuck in the ground at a slant, its point buried and
 * the rest of the head, the socket and the shaft above it. Both media tell
 * her choice of it at her gate: Oberyn tossed his spear at her feet and she
 * took it over her mother's tears, as she tells it in "Sons of the Harpy"
 * (episode 44) and as The Captain of Guards (chapter 228) tells it, where
 * she carries a spear too. Oberyn's own spear stands straight up; this one
 * leans. The far edge of the shaft is hatched; the accent is the head.
 */
const TOSSED_SPEAR: Stroke[] = [
  {
    d: 'M58 150 L50 126 L58 110 M62 150 L70 126 L62 110',
    role: 'accent',
    transform: TILT,
  },
  { d: 'M60 146 V114', role: 'soft', transform: TILT },
  { d: 'M58 110 H62 V98 H58 Z', transform: TILT },
  { d: 'M58 104 H62', role: 'soft', transform: TILT },
  { d: 'M59 98 V14 Q60 10 61 14 V98', transform: TILT },
  { d: 'M61.5 30 V90', role: 'ambient', transform: TILT },
  { d: 'M42 148 l-6 -3 M50 146 l-3 -5 M74 148 l6 -3', role: 'ambient' },
  GROUND,
  shadow(80, 156, 50),
]

/**
 * Trystane Martell: his sword in its scabbard, stood upright with the belt
 * buckled round it and its free end on the ground, for the prince who
 * reaches for it when Jaime and Bronn come for Myrcella in the Water
 * Gardens, in "Unbowed, Unbent, Unbroken" (episode 46). The show's alone,
 * as his record is. The far side of the scabbard is hatched; the accent is
 * the hilt.
 */
const SWORD_BELT: Stroke[] = [
  { d: 'M74 150 V66 H86 V150 Q80 154 74 150 Z' },
  { d: 'M80 72 V144', role: 'soft' },
  { d: `M64 66 H96 M78 66 V42 H82 V66 ${circle(80, 38, 4)}`, role: 'accent' },
  { d: 'M72 84 Q80 90 88 84 M72 92 Q80 98 88 92' },
  {
    d: 'M88 88 Q100 96 98 120 Q96 146 110 150 H146 M88 92 Q94 98 92 120 Q90 140 100 150',
  },
  { d: 'M134 146 h10 v8 h-10 Z M136 150 h6', role: 'soft' },
  {
    d: 'M84 108 l2 -2 M84 118 l2 -2 M84 128 l2 -2 M84 138 l2 -2',
    role: 'ambient',
  },
  GROUND,
  shadow(90, 156, 40),
]

/**
 * Nymeria Sand: her silk cape hung by its clasp from a peg, falling in
 * folds to a hem worked as a band, and the hilt of a dagger showing from a
 * fold where the blade is hidden, for the Lady Nym who rides out to meet
 * Prince Doran on the road to Sunspear in The Captain of Guards (chapter
 * 228), in a silk cape of cream and copper, deft with the blades she keeps
 * hidden. The books' alone, as her record is. The far side of the cape is
 * hatched; the accent is the dagger's hilt.
 */
const HIDDEN_BLADE: Stroke[] = [
  { d: 'M72 18 H88', role: 'soft' },
  { d: `${ellipse(80, 32, 12, 4)} M80 22 V28` },
  { d: circle(80, 40, 3.5) },
  {
    d: 'M68 32 Q54 36 50 52 Q42 100 32 140 Q45 146 57 140 Q69 147 81 140 Q93 147 105 140 Q117 146 128 140 Q118 100 110 52 Q106 36 92 32',
  },
  {
    d: 'M35 131 Q46 136 57 131 Q69 137 81 131 Q93 137 105 131 Q117 136 125 131',
    role: 'soft',
  },
  { d: 'M70 44 Q62 90 54 132 M90 44 Q98 90 104 132', role: 'soft' },
  {
    d: `M92 102 L100 118 M96 110 L120 98 M97 114 L121 102 ${circle(125, 98, 4.5)}`,
    role: 'accent',
  },
  { d: 'M114 112 l6 -3 M118 122 l6 -3 M110 70 l4 -2', role: 'ambient' },
  shadow(80, 156, 40),
]

/**
 * Tyene Sand: a square of embroidery lying with a corner turned up, one
 * border of it worked, and the needle on its thread. Prince Doran finds
 * her at her needlework in the throne room of Sunspear, in The Captain of
 * Guards (chapter 228), and his maester looks him over after she leaves in
 * case one of her needles has pricked him. The books' alone, as her record
 * is. The accent is the needle.
 */
const EMBROIDERY: Stroke[] = [
  { d: 'M20 140 L52 108 H136 L116 140 H40 Q30 132 20 140 Z' },
  { d: 'M40 140 Q34 130 28 134', role: 'soft' },
  {
    d: 'M48 134 l6 -5 M48 129 l6 5 M62 134 l6 -5 M62 129 l6 5 M76 134 l6 -5 M76 129 l6 5 M90 134 l6 -5 M90 129 l6 5',
    role: 'soft',
  },
  { d: 'M98 132 Q122 104 104 92 Q90 84 96 72' },
  { d: 'M96 72 L120 40', role: 'accent' },
  { d: 'M118 44 m-1.5 -1 a2 3 36 1 0 3 2', role: 'soft' },
  GROUND,
  shadow(78, 156, 56),
]

/** A small sun on Arianne's headband: a disc and four short rays. */
function sun(x: number, y: number, r: number): string {
  const reach = r + 2
  const rays = [
    [x, y - reach, 'v-3'],
    [x, y + reach, 'v3'],
    [x - reach, y, 'h-3'],
    [x + reach, y, 'h3'],
  ] as const

  return [
    circle(x, y, r),
    ...rays.map(([rx, ry, ray]) => `M${String(rx)} ${String(ry)} ${ray}`),
  ].join(' ')
}

/**
 * Arianne Martell: her headband of copper suns, in 3/4, five suns along
 * the front of the band, which The Captain of Guards (chapter 228) gives
 * her, the chapter where she greets her father at the Old Palace of
 * Sunspear. The books' alone, as her record is. The inside of the band's
 * back is hatched; the accent is the middle sun.
 */
const SUN_HEADBAND: Stroke[] = [
  { d: ellipse(80, 100, 54, 18) },
  { d: 'M26 100 V110 A54 18 0 0 0 134 110 V100' },
  { d: 'M32 96 A48 13 0 0 1 128 96', role: 'ambient' },
  {
    d: `${sun(40, 110, 4.5)} ${sun(59, 117, 4.5)} ${sun(101, 117, 4.5)} ${sun(120, 110, 4.5)}`,
    role: 'soft',
  },
  { d: sun(80, 119.5, 5.5), role: 'accent' },
  {
    d: 'M44 90 l4 -3 M56 87 l4 -3 M100 87 l4 -3 M112 90 l4 -3',
    role: 'ambient',
  },
  { d: 'M34 112 l-3 3 M126 112 l3 3', role: 'soft' },
  shadow(80, 134, 58),
]

/**
 * Gerold Dayne: his bare longsword lying on the ground with the oilstone
 * he hones it with resting on the blade, for the Darkstar who waits with
 * Princess Arianne at Shandystone and unsheathes it as he tells her that
 * her plan will not go as she hopes, in The Queenmaker (chapter 247). The
 * books' alone, as his record is. The stone's near side is hatched; the
 * accent is the oilstone's top.
 */
const OILSTONE_SWORD: Stroke[] = [
  { d: 'M16 142 L22 136 H112 V142 H22 Z' },
  { d: 'M22 139 H108', role: 'soft' },
  { d: 'M112 124 V154 M112 124 h4 v30 h-4' },
  { d: `M116 136 H140 V142 H116 ${circle(143, 139, 3)}` },
  { d: 'M120 136 l4 6 M128 136 l4 6', role: 'soft' },
  { d: 'M54 129 L74 126 L81 130 L61 133 Z', role: 'accent' },
  { d: 'M54 129 V134 L61 138 L81 135 V130 M61 133 V138' },
  { d: 'M64 137 l4 -3 M72 136 l4 -3', role: 'ambient' },
  GROUND,
  shadow(80, 156, 64),
]

/** The fifth stage's Dorne cast (#1843), drawn by #1851. */
export const DORNE_DRAWINGS = {
  'doran-martell': WHEELED_CHAIR,
  'areo-hotah': LONGAXE,
  'trystane-martell': SWORD_BELT,
  'obara-sand': TOSSED_SPEAR,
  'nymeria-sand': HIDDEN_BLADE,
  'tyene-sand': EMBROIDERY,
  'arianne-martell': SUN_HEADBAND,
  'gerold-dayne': OILSTONE_SWORD,
} satisfies Drawings

/** The Dorne cast drawn again in another medium (#1851). */
export const dorneRedrawn: Redrawings = {
  'areo-hotah': [
    // The show's glaive-like blade in place of the books' double head, from
    // the show's gate, "Unbowed, Unbent, Unbroken" (episode 46): a show
    // viewer meets only this drawing, a book reader never does. Chapter
    // 228, the books' gate, only orders it (#1683).
    { episode: 46, chapter: 228, source: 'episode', value: SHOW_LONGAXE },
  ],
}
