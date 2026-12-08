import type { Drawings, Stroke } from '~/data/art/stroke'
import { circle, ellipse, shadow } from '~/lib/svg/primitives'

/** The ground every Dornish drawing here stands on. */
const GROUND: Stroke = { d: 'M4 150 H156', role: 'ambient', dashed: true }

/**
 * Doran Martell: his wheeled chair, side on with the seat in 3/4, for the
 * prince whose gout keeps him from walking. The show keeps him to a
 * wheelchair at the Water Gardens, where he first appears in "The House of
 * Black and White" (episode 42), before his name is said; in the books his
 * wheeled chair carries him in The Captain of Guards (chapter 228). The
 * far wheel shows behind
 * the near one and the far side of the backrest is hatched; the accent is
 * the near wheel's rim.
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
 * Areo Hotah: his longaxe stood upright on the butt of its long ash shaft,
 * as he brings it down on the floor before Tyene in The Captain of Guards
 * (chapter 228); the show's captain carries it at Prince Doran's side from
 * "The House of Black and White" (episode 42) and is asked in "Unbowed,
 * Unbent, Unbroken" (episode 46) whether he still knows how to use it. The
 * lower half of the head is hatched; the accent is the blade's edge.
 */
const LONGAXE: Stroke[] = [
  { d: 'M78 150 V30 Q80 26 82 30 V150 Z' },
  { d: 'M82 44 Q94 44 104 32 M82 76 Q94 76 104 88' },
  { d: 'M104 32 Q132 60 104 88', role: 'accent' },
  { d: 'M100 42 Q120 60 100 78', role: 'soft' },
  { d: 'M76 40 H84 M76 80 H84', role: 'soft' },
  { d: 'M80 92 V140', role: 'soft' },
  { d: 'M108 74 l6 -5 M102 80 l8 -6 M94 80 l6 -4', role: 'ambient' },
  { d: 'M36 150 H124', role: 'ambient', dashed: true },
  shadow(80, 156, 30),
]

/** How Obara's spear leans where it stands in the ground. */
const TILT = 'rotate(32 60 150)'

/**
 * Obara Sand: a spear stuck in the ground at a slant, its point in the
 * dust. Both media tell her choice of it at her gate: Oberyn tossed his
 * spear at her feet and she took it over her mother's tears, as she tells
 * it in "Sons of the Harpy" (episode 44) and as The Captain of Guards
 * (chapter 228) tells it, where she rides in with a spear too. Oberyn's
 * own spear stands straight up; this one leans. The far edge of the shaft
 * and of the blade is hatched; the accent is the blade.
 */
const TOSSED_SPEAR: Stroke[] = [
  {
    d: 'M57.5 150 Q51 132 60 106 Q69 132 62.5 150',
    role: 'accent',
    transform: TILT,
  },
  { d: 'M60 146 V114', role: 'soft', transform: TILT },
  { d: 'M58 108 H62 V98 H58 Z', transform: TILT },
  { d: 'M58 103 H62', role: 'soft', transform: TILT },
  { d: 'M59 98 V14 Q60 10 61 14 V98', transform: TILT },
  { d: 'M61.5 30 V90', role: 'ambient', transform: TILT },
  { d: 'M64 136 l5 -3 M64 126 l5 -3', role: 'ambient', transform: TILT },
  { d: 'M44 147 l-6 -3 M50 145 l-3 -5 M72 148 l6 -3', role: 'ambient' },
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
 * Nymeria Sand: a dagger thrust point first into her silk cape, dropped in
 * a heap with its copper hem in waves, for the Lady Nym who rides out to
 * meet Prince Doran on the road to Sunspear in The Captain of Guards
 * (chapter 228), in a silk cape of cream and copper, deft with the blades
 * she keeps hidden. The books' alone, as her record is. The far side of
 * the heap is hatched; the accent is the blade.
 */
const HIDDEN_BLADE: Stroke[] = [
  {
    d: 'M6 147 Q14 126 46 122 Q80 120 98 145 Q90 151 80 147 Q70 153 58 148 Q46 153 34 148 Q20 152 6 147 Z',
  },
  {
    d: 'M12 143 Q22 147 34 143 Q46 148 58 143 Q70 148 80 142 Q88 146 94 142',
    role: 'soft',
  },
  {
    d: 'M26 128 Q32 136 28 145 M50 122 Q44 132 50 145 M74 124 Q80 134 74 144',
    role: 'soft',
  },
  { d: 'M66 128 L106 92 M70 133 L111 96 M106 92 L111 96', role: 'accent' },
  { d: 'M102.3 83.6 L115.7 98.4' },
  {
    d: 'M110.7 92.9 L128.5 76.8 M107.3 89.1 L125.1 73 M114 84 l3 3 M120 78 l3 3',
    role: 'soft',
  },
  { d: circle(130.8, 71.3, 4.5) },
  { d: 'M84 134 l6 -3 M88 140 l5 -2', role: 'ambient' },
  GROUND,
  shadow(70, 156, 60),
]

/**
 * Tyene Sand: a square of embroidery lying with a corner turned up, one
 * border of it worked, and the needle on its thread. Prince Doran finds
 * her at her needlework in the throne room of Sunspear, in The Captain of
 * Guards (chapter 228), and his maester looks him over after she leaves in
 * case one of her needles has pricked him. The books' alone, as her record
 * is. The cloth's far side is hatched; the accent is the needle.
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
  { d: 'M118 116 l6 4 M110 112 l6 4 M124 124 l5 3', role: 'ambient' },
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
 * the front of the band. She wears it when she greets her father at the
 * Old Palace of Sunspear, in The Captain of Guards (chapter 228). The
 * books' alone, as her record is. The inside of the band's back is
 * hatched; the accent is the middle sun.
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
 * Princess Arianne at Shandystone and draws it to tell her how a war is
 * really started, in The Queenmaker (chapter 247). The books' alone, as
 * his record is. The stone's near side is hatched; the accent is the
 * oilstone's top.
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
