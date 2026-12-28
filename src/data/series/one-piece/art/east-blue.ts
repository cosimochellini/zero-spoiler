import {
  type Drawings,
  moved,
  type Redrawings,
  softened,
  type Stroke,
} from '~/data/art/stroke'
import {
  BLADE,
  circle,
  dot,
  dots,
  ellipse,
  house,
  SEA,
  shadow,
} from '~/lib/svg/primitives'

/**
 * Chew's vest, open down the front: two horizontally striped panels, the dark
 * trim down the V and round the armholes, and the inside of the back hatched
 * where the V shows it. Both his drawings hold it, so the only thing that
 * changes is what lies beside it.
 */
const CHEW_VEST: Stroke[] = [
  { d: 'M56 32 L42 36 C44 58 40 70 30 76 L31 150 L68 152 L68 98 Z' },
  { d: 'M84 32 L98 36 C96 58 100 70 110 76 L109 150 L72 152 L72 98 Z' },
  { d: 'M56 32 Q70 40 84 32' },
  {
    d: 'M59.8 46 L80.2 40 M61.6 56 L78.4 50 M63.5 66 L76.5 60 M65.3 76 L74.7 70 M67.1 86 L72.9 80',
    role: 'ambient',
  },
  {
    d: 'M50 34 L62 98 V151 M90 34 L78 98 V151 M47 36 C49 58 46 72 35 79 M93 36 C91 58 94 72 105 79',
    role: 'soft',
  },
  {
    d: 'M47.5 64 Q51.5 66 55.6 64 M84.4 64 Q88.5 66 92.5 64 M40 76 Q49 79 57.9 76 M82.1 76 Q91 79 100 76 M33 88 Q46.6 91 60.1 88 M79.9 88 Q93.4 91 107 88 M33 100 Q47.5 103 62 100 M78 100 Q92.5 103 107 100 M33 112 Q47.5 115 62 112 M78 112 Q92.5 115 107 112 M33 124 Q47.5 127 62 124 M78 124 Q92.5 127 107 124 M33 136 Q47.5 139 62 136 M78 136 Q92.5 139 107 136',
    role: 'soft',
  },
]

/** His string of beads, laid in a loop beside the vest. */
const CHEW_BEADS = (
  [
    [148, 170],
    [145.6, 173.5],
    [139, 176.3],
    [129.3, 177.8],
    [118.7, 177.8],
    [109, 176.3],
    [102.4, 173.5],
    [100, 170],
    [102.4, 166.5],
    [109, 163.7],
    [118.7, 162.2],
    [129.3, 162.2],
    [139, 163.7],
    [145.6, 166.5],
  ] as const
)
  .map(([x, y]) => circle(x, y, 2.2))
  .join(' ')

/**
 * One of Rika's rice balls: the front in her colour, its side, the shade on
 * the side, the strip of seaweed round its base. The second is the same,
 * smaller, beside it (`SECOND_RICE_BALL`).
 */
const RICE_BALL: Stroke[] = [
  {
    d: 'M30 150 Q22 150 26 141 L52 98 Q58 88 64 98 L90 141 Q94 150 86 150 Z',
    role: 'accent',
  },
  { d: 'M61 93 Q67 86 74 94 L100 136 Q104 145 96 147 L86 150' },
  { d: 'M78 112 l6 -3 M84 122 l6 -3 M90 132 l6 -3', role: 'ambient' },
  {
    d: 'M42 150 V124 H74 V150 M74 124 L80.6 121 L91.4 138.6 M93.6 147.8 L95.6 147.2',
  },
]
const SECOND_RICE_BALL = 'translate(86 42) scale(0.72)'

/**
 * Luffy's straw hat in its parts, so a costume can sit on, over or under it
 * while the hat stays the same hat: the brim with its rim and inner ring, the
 * crown with its rings of straw and far side hatched, and the band.
 */
const LUFFY_BRIM: Stroke[] = [
  { d: 'M47 104.9 A66 22 0 1 0 113 104.9' },
  { d: 'M14 124 V129 A66 22 0 0 0 146 129 V124', role: 'soft' },
  { d: 'M34 124 A46 15 0 0 0 126 124', role: 'soft' },
]
const LUFFY_CROWN: Stroke[] = [
  { d: 'M47 108 C44 58 116 58 113 108' },
  { d: 'M56.3 79.7 Q80 88 103.7 79.7 M69.8 72 Q80 76 90.2 72', role: 'soft' },
  {
    d: 'M102.6 79.4 l-3.4 5 M106.8 84 l-3.6 5.4 M109.8 89.4 l-3.4 5',
    role: 'ambient',
  },
]
const LUFFY_BAND: Stroke = {
  d: 'M47 108 Q80 122 113 108 L113.4 95 Q80 109 46.6 95 Z',
  role: 'accent',
}

/** The band's lower edge, all of it that shows under a hat worn over it. */
const LUFFY_BAND_EDGE: Stroke = {
  d: 'M47 108 Q80 122 113 108 L113.2 102 Q80 116 46.8 102 Z',
  role: 'accent',
}
const LUFFY_HAT_ALONE: Stroke[] = [...LUFFY_BRIM, ...LUFFY_CROWN, LUFFY_BAND]
const LUFFY_HAT: Stroke[] = [...LUFFY_HAT_ALONE, shadow(80, 172, 56)]

/** The drawings of the records filed in the east blue stretch of the route. */
// Buggy's cannon at Orange Town (ch. 10, ep. 5). The stepped muzzle
// sits between the two wheels, behind the Buggy Ball.
const BUGGY_CANNON: Stroke[] = [
  { d: 'M49 105 A53 53 0 1 1 111 105' },
  { d: 'M36 49 A46 46 0 0 1 75 16 M94 18 A46 46 0 0 1 121 41', role: 'soft' },
  { d: 'M42 99 L35 157 H45.5 M118 99 L125 157 H114.5' },
  { d: `${ellipse(16, 136, 9, 29)} ${ellipse(144, 136, 9, 29)}` },
  {
    d: 'M16 107 H24 C37 107 37 165 24 165 H16 M144 107 H136 C123 107 123 165 136 165 H144',
  },
  {
    d: `${ellipse(16, 136, 3, 7)} ${ellipse(144, 136, 3, 7)} M34 136 H38 M126 136 H122`,
    role: 'soft',
  },
  { d: 'M43 62 A37 37 0 0 1 117 62' },
  { d: 'M48 54 A33 33 0 0 1 106 42', role: 'soft' },
  {
    d: 'M58 38 L70 50 M69 31 L88 50 M82 29 L109 56 M100 36 L116 52',
    role: 'ambient',
  },
  { d: 'M44 130 Q45 123 49 117', role: 'soft' },
  {
    d: 'M119 143 l-4 -4 M116 151 l-4 -4 M100 167 l-4 -4 M90 172 l-4 -4',
    role: 'ambient',
  },
  shadow(80, 185, 68),
]

/** Jango's heart-shaped lens, drawn once and set down twice. */
const HEART =
  'M0 11 C-13 3 -16 -6 -11 -10.5 C-6.5 -14 -1.5 -11.5 0 -6.5 C1.5 -11.5 6.5 -14 11 -10.5 C16 -6 13 3 0 11 Z'

/**
 * A toy wooden sword, tip up with the guard at y -40 and the grip ending at
 * the origin: the blade's thickness on one side, hatched, the guard as a
 * block, the grip and the grain. The blade itself is drawn per sword.
 */
const WOODEN_BLADE = 'M-8 -40 V-76 Q-8 -88 0 -92 Q8 -88 8 -76 V-40'
const WOODEN_SWORD: Stroke[] = [
  { d: 'M8 -42 L11 -44 V-77 Q11 -86 4 -90.5' },
  { d: 'M10 -50 l-2 -3 M10 -60 l-2 -3 M10 -70 l-2 -3', role: 'ambient' },
  { d: 'M-16 -40 H16 V-33 H-16 Z M16 -40 L19 -42 V-35 L16 -33' },
  { d: 'M-4.5 -33 V-6 Q0 -2 4.5 -6 V-33' },
  { d: 'M-2 -46 C-4 -58 1 -68 -2 -82 M3 -48 C2 -56 5 -64 2 -74', role: 'soft' },
]
const SWORD_RAISED = 'translate(62 136) rotate(32) scale(1.2)'
const SWORD_LAID = 'translate(24 162) rotate(84)'

/** The outline of Bell-mère's mandarin, the accent until her cigarette is. */
const BELL_MERE_MANDARIN =
  'M22 118 C22 92 44 80 72 80 C100 80 122 92 122 118 C122 142 100 156 72 156 C44 156 22 142 22 118 Z'

/**
 * The plate of rice Sanji brings Gin outside at 21 (a pilaf in the manga, a
 * risotto in the show), heaped in his colour with its far side hatched, a
 * spoon standing in it and the steam still rising, its last stroke.
 */
const GIN_RICE: Stroke[] = [
  { d: ellipse(80, 140, 62, 18) },
  {
    d: 'M18 140 Q19 147 24 150 M142 140 Q141 147 136 150 M24 150 Q80 170 136 150',
  },
  { d: ellipse(80, 141, 44, 12), role: 'soft' },
  {
    d: 'M44 141 C46 116 66 104 82 104 C98 104 114 116 116 141',
    role: 'accent',
  },
  {
    d: dots([
      [62, 126],
      [74, 116],
      [86, 112],
      [68, 136],
      [92, 128],
      [56, 138],
    ]),
    role: 'soft',
  },
  { d: 'M104 116 l6 6 M108 110 l6 6 M110 124 l5 5', role: 'ambient' },
  { d: 'M92 116 L124 80 Q128 74 133 79 Q135 84 131 87 L98 122' },
  {
    d: 'M64 96 c-6 -10 4 -14 -2 -26 M84 94 c-6 -10 4 -14 -2 -26',
    role: 'ambient',
  },
]

/** Gin's plate of rice, set back on the table to make room in front of it. */
const GIN_RICE_SET_BACK: Stroke[] = GIN_RICE.map((stroke) => ({
  ...stroke,
  transform: 'translate(0 -26)',
}))

/**
 * Gin's pair of tonfa laid side by side, the near one over the far: each a
 * long bar with a short handle across its end and an iron ball weighting the
 * other, the balls hatched dark.
 */
const GIN_TONFA: Stroke[] = [
  {
    d: 'M135.3 150 L29.7 159.3 C27 159.5 25.8 160.7 26 163 C26.2 165.3 27.6 166.3 30.3 166 L135.9 156.8 M37.7 158.6 L36.6 147 C36.5 145 37.4 143.9 39.4 143.8 C41.4 143.6 42.4 144.5 42.6 146.5 L43.6 158',
  },
  {
    d: 'M157.5 151.5 C158 157.5 153.6 162.9 147.5 163.4 C141.4 163.9 136.1 159.5 135.6 153.4 C135.1 147.4 139.5 142 145.6 141.5 C151.6 141 157 145.4 157.5 151.5',
  },
  {
    d: 'M113.3 174 L7.7 183.3 C5 183.5 3.8 184.7 4 187 C4.2 189.3 5.6 190.3 8.3 190 L113.9 180.8 M15.7 182.6 L14.6 171 C14.5 169 15.4 167.9 17.4 167.8 C19.4 167.6 20.4 168.5 20.6 170.5 L21.6 182',
  },
  {
    d: 'M135.5 175.5 C136 181.5 131.6 186.9 125.5 187.4 C119.4 187.9 114.1 183.5 113.6 177.4 C113.1 171.4 117.5 166 123.6 165.5 C129.6 165 135 169.4 135.5 175.5',
  },
  { d: 'M133.2 149 L134 158.2 M111.2 173 L112 182.2', role: 'soft' },
  {
    d: 'M141.3 161.9 L145.4 156.6 M147 163.5 L152 157 M152.8 161.4 L156 157.1 M119.3 185.9 L123.4 180.6 M125 187.5 L130 181 M130.8 185.4 L134 181.1',
    role: 'ambient',
  },
]

/**
 * Arlong's ushanka in 3/4: the crown with its seams, the fur front flap
 * turned up as the accent, an ear flap folded up at each side, the far flap
 * and the far side of the crown hatched.
 */
const ARLONG_USHANKA: Stroke[] = [
  { d: 'M50 102 C46 72 62 54 84 54 C106 54 120 70 116 102' },
  {
    d: 'M84 54 C78 68 76 84 78 96 M104 60 C110 72 112 86 110 98',
    role: 'soft',
  },
  {
    d: 'M40 112 q0 -9 9 -10 q2 -9 11 -9 q4 -8 12 -6 q6 -6 13 -2 q7 -4 13 1 q7 -1 10 6 q7 1 8 8 q8 4 6 12 q6 6 0 14 Q80 150 42 140 q-6 -4 -4 -12 q-6 -6 2 -16 Z',
    role: 'accent',
  },
  {
    d: 'M52 116 l3 7 M64 112 l2 7 M78 110 l1 7 M92 110 v7 M106 112 l-1 7 M58 128 l2 6 M72 126 l1 6 M86 126 v6 M100 126 l-1 6',
    role: 'soft',
  },
  { d: 'M42 116 q-8 -2 -12 4 q-8 4 -6 12 q-6 8 0 14 q4 8 14 6 l6 -6' },
  { d: 'M30 132 l5 1 M30 142 l5 0', role: 'soft' },
  { d: 'M122 108 q8 0 10 8 q6 6 2 14 q2 8 -6 12' },
  { d: 'M124 116 l7 -3 M125 126 l7 -3 M125 136 l5 -2', role: 'ambient' },
  { d: 'M108 66 l7 -4 M112 78 l7 -4 M114 90 l6 -3', role: 'ambient' },
]

/** Hatchan's six swords held out, one for each hand. */
const HATCHAN_SWORDS: Stroke[] = [
  {
    d: 'M48.2 39.4 C82.5 33.6 108.8 24.1 130.8 11 C108.3 21.1 81.5 28.1 47.3 34.3 M42.2 64.7 C78.4 61.1 106.5 53.3 130.4 41.2 C106.2 50.3 77.8 55.5 41.6 59.5 M38.1 90 C76.1 88.8 105.9 83 131.5 72.1 C105.8 80 75.9 83.2 37.9 84.8 M37.9 115.2 C75.9 116.8 106 113 132.4 103.9 C106.1 110 76.1 111.2 38.1 110 M41.6 140.5 C77.8 144.5 107 142.7 132.8 135.8 C107.3 139.7 78.4 138.9 42.2 135.3 M47.3 165.7 C81.5 171.9 109.5 172 134.7 167.2 C110 169 82.5 166.4 48.2 160.6',
  },
  {
    d: 'M55.6 35.3 C81.9 30.4 105 23.3 124 15 M49.8 61.1 C78.1 57.9 102.6 52.3 123 44.9 M46 86.9 C76 85.6 101.8 81.7 123.6 75.4 M46 112.7 C76 113.6 102.1 111.5 124.3 106.6 M49.9 138.5 C78.1 141.3 103.3 140.9 124.8 137.9 M55.6 164.3 C82.1 168.8 106.1 170 126.9 168.7',
    role: 'soft',
  },
  {
    d: 'M45.2 39.8 L31.4 42.2 L30.6 37.5 L44.4 35 M39.2 64.8 L25.2 66.3 L24.7 61.5 L38.7 60 M35.1 89.9 L21.1 90.4 L20.9 85.6 L34.9 85.1 M34.9 114.9 L20.9 114.4 L21.1 109.6 L35.1 110.1 M38.7 140 L24.7 138.5 L25.2 133.7 L39.2 135.2 M44.4 165 L30.6 162.5 L31.4 157.8 L45.2 160.2',
  },
  {
    d: 'M41.2 40.5 L36.5 36.4 M36.3 41.3 L31.6 37.3 M35.2 65.2 L30.7 60.9 M30.2 65.8 L25.7 61.4 M31.1 90 L26.9 85.4 M26.1 90.2 L21.9 85.5 M30.9 114.8 L27.1 109.8 M25.9 114.6 L22.1 109.7 M34.7 139.5 L31.2 134.3 M29.7 139 L26.2 133.8 M40.4 164.3 L37.3 158.9 M35.5 163.4 L32.4 158',
    role: 'soft',
  },
  {
    d: 'M47.3 46.1 A9 3.6 80 1 0 44.2 28.4 A9 3.6 80 1 0 47.3 46.1 M40.9 71.3 A9 3.6 84 1 0 39 53.4 A9 3.6 84 1 0 40.9 71.3 M36.3 96.4 A9 3.6 88 1 0 35.7 78.4 A9 3.6 88 1 0 36.3 96.4 M35.7 121.6 A9 3.6 92 1 0 36.3 103.6 A9 3.6 92 1 0 35.7 121.6 M39 146.6 A9 3.6 96 1 0 40.9 128.7 A9 3.6 96 1 0 39 146.6 M44.2 171.6 A9 3.6 100 1 0 47.3 153.9 A9 3.6 100 1 0 44.2 171.6',
    role: 'accent',
  },
  shadow(84, 186, 48),
]

/** His six hilts alone: the grips, their wrapping and the round guards. */
const HATCHAN_HILTS = HATCHAN_SWORDS.slice(2, 5)

/**
 * The Buggy Pirates' Jolly Roger as the flag draws it, centred on the
 * origin: the comic skull with its crossbones' ends showing behind it, black
 * crosses over the sockets, and the big round nose in his colour.
 */
const BUGGY_JOLLY_ROGER: Stroke[] = [
  {
    d: `M-8 9 C-15 6 -17 -1 -17 -6 C-17 -17 -9 -22 0 -22 C9 -22 17 -17 17 -6 C17 -1 15 6 8 9 L8 14 Q0 17 -8 14 Z M-16 -11.6 L-19.8 -14.8 ${circle(-19.3, -17.3, 2.4)} ${circle(-22.1, -13.9, 2.4)} M16 -11.6 L19.8 -14.8 ${circle(22.1, -13.9, 2.4)} ${circle(19.3, -17.3, 2.4)} M-8.7 9.4 L-19.8 18.8 ${circle(-22.1, 17.9, 2.4)} ${circle(-19.3, 21.3, 2.4)} M8.7 9.4 L19.8 18.8 ${circle(19.3, 21.3, 2.4)} ${circle(22.1, 17.9, 2.4)}`,
  },
  {
    d: 'M-10.5 -10.5 l7 7 M-3.5 -10.5 l-7 7 M3.5 -10.5 l7 7 M10.5 -10.5 l-7 7',
    role: 'soft',
  },
  { d: circle(0, 2, 4.6), role: 'accent' },
]

// The same street frames the pub before and after the blast.
const ORANGE_TOWN_STREET: Stroke[] = [
  {
    d: 'M7 155 V126 H26 V155 M4 126 L17 108 L29 126 M134 155 V113 H153 V155 M131 113 L144 95 L156 113 M17 140 V155 M144 126 v8',
  },
  { d: 'M4 155 H156 M24 169 H53 M76 169 H135', role: 'ambient' },
]

// Keep the clown nose large enough to read on the narrow arc tiles.
const PUB_FLAG: Stroke[] = [
  { d: 'M0 0 Q23 -8 48 0 T94 0 Q84 28 94 63 Q71 71 48 63 T0 63 Z' },
  {
    d: 'M34 41 C17 28 29 10 46 10 C63 10 75 28 58 41 V52 H34 Z M34 19 l5 5 M58 19 l-5 5 M16 14 l10 7 M67 41 l10 8 M16 48 l10 -8 M67 22 l10 -8',
  },
  { d: circle(46, 34, 8), role: 'accent' },
]

// The hull side on, bow to the left: the keel line rising to the raised
// stern, the near gunwale, the far one seen over it, and the cabin aft.
const MERRY_HULL: Stroke[] = [
  { d: 'M28 114 C30 138 50 154 82 156 C112 156 134 148 140 124 L142 102' },
  { d: 'M28 114 Q70 122 112 120 V104 H142' },
  { d: 'M32 110 Q70 116 112 114 M118 119 v-9 h7 v9', role: 'soft' },
  {
    d: 'M50 146 l6 -6 M66 152 l6 -6 M84 154 l6 -6 M102 152 l6 -6 M120 146 l6 -6',
    role: 'ambient',
  },
]
const MERRY_PLANKS: Stroke = {
  d: 'M34 128 Q80 138 138 128 M44 142 Q84 150 130 142',
  role: 'soft',
}
// The sheep's head on its neck at the prow, and its curled horn.
const MERRY_HEAD: Stroke[] = [
  {
    d: 'M28 114 C24 106 20 102 14 99 C6 97 2 90 6 84 C10 76 18 72 26 72 C36 72 40 82 38 92 C37 100 36 106 38 111',
  },
  { d: 'M20 76 C32 70 40 82 34 90 C30 95 22 92 23 86 C24 81 30 81 30 86' },
]
const MERRY_MAIN_MAST: Stroke = {
  d: 'M72 119 V98 M72 42 V22 M64 28 H80 L78 36 H66 Z M72 22 l14 4 l-14 4',
}
const MERRY_MAIN_SAIL: Stroke = {
  d: 'M46 42 H98 M50 42 C46 62 46 80 50 98 H94 C98 80 98 62 94 42',
}
/**
 * The Straw Hat Jolly Roger as the flag draws it: the hat on the skull, the
 * sockets, the bones crossed under it. The Fish-Man Island arc puts it on the
 * Sunny's sail.
 */
export const MERRY_JOLLY_ROGER: Stroke[] = [
  {
    d: `M60 64 H84 M64 64 C64 54 80 54 80 64 M64.4 60.5 H79.6 M65 64 C62 74 66 80 72 80 C78 80 82 74 79 64 ${circle(68.5, 70, 2)} ${circle(75.5, 70, 2)} M60 78 L84 92 M84 78 L60 92`,
    role: 'accent',
  },
]
// The mizzen on the cabin roof, its triangular sail striped, its pennant.
const MERRY_STERN_RIG: Stroke[] = [
  { d: 'M124 104 V32 l10 3 l-10 3 M124 40 L150 96 H124' },
  { d: 'M131 56 V96 M137 70 V96 M143 83 V96', role: 'soft' },
]

// The main mast with its sail and flag, the one rig her refits keep.
const MERRY_MAIN_RIG: Stroke[] = [
  MERRY_MAIN_MAST,
  MERRY_MAIN_SAIL,
  ...MERRY_JOLLY_ROGER,
]
/**
 * The caravel side on, bow to the left: the round hull with its deck seen
 * over the near gunwale and the underside hatched, the cabin aft, the sheep's
 * head with its curled horn at the prow, the main mast with its crow's
 * nest and square sail, the striped triangular sail on the mizzen, a pennant
 * on each. The Straw Hat Jolly Roger on the main sail is the accent. Luffy's
 * crew sails from Syrup Village in her in 18 (ch. 42); she is this again
 * from 167 (ch. 254), when the Flying Model is taken off.
 */
const GOING_MERRY: Stroke[] = [
  ...MERRY_HULL,
  MERRY_PLANKS,
  ...MERRY_HEAD,
  ...MERRY_MAIN_RIG,
  ...MERRY_STERN_RIG,
  ...SEA.slice(1),
]

// Tin plates nailed round the foot of the mast and the figurehead's neck.
const MERRY_PLATES: Stroke = {
  d: `M68 102 h8 v12 h-8 Z M23 100 h12 v9 h-12 Z ${dots([
    [70, 104],
    [74, 104],
    [70, 112],
    [74, 112],
    [25, 102],
    [33, 102],
    [25, 107],
    [33, 107],
  ])}`,
  role: 'soft',
}
// The hull side stove in amidships, the planks broken round the hole.
const MERRY_SPLIT: Stroke[] = [
  {
    d: 'M84 121 l-3 6 l4 5 l-4 6 l3 6 l-2 6 L90 152 l2 -6 l-3 -6 l4 -6 l-3 -6 l4 -5 l-2 -6 Z',
  },
  {
    d: 'M34 128 Q56 133 80 133 M96 133 Q118 133 138 128 M44 142 Q62 146 80 146 M96 146 Q112 146 130 142 M80 126 l-4 -2 M96 138 l4 -2 M80 140 l-4 1',
    role: 'soft',
  },
]
const MERRY_DAMAGED: Stroke[] = [
  ...MERRY_HULL,
  ...MERRY_SPLIT,
  ...MERRY_HEAD,
  MERRY_PLATES,
  ...MERRY_STERN_RIG,
  ...SEA.slice(1),
]
// The split braced with two boards nailed across it.
const MERRY_BRACE: Stroke = {
  d: `M78 124 h20 v6 h-20 Z M78 138 h20 v6 h-20 Z ${dots([
    [80, 126],
    [96, 126],
    [80, 128],
    [96, 128],
    [80, 140],
    [96, 140],
    [80, 142],
    [96, 142],
  ])}`,
}
// The Flying Model's cracked eggshell and rooster's comb on the sheep's head.
const MERRY_COWL: Stroke = {
  d: 'M10 70 C8 56 22 48 30 52 C36 55 39 62 38 68 l-4 -3 l-3 5 l-5 -5 l-4 4 l-5 -5 l-3 5 L10 70 M17 54 q-5 -10 3 -12 q1 -8 9 -5 q6 -3 8 4 q2 5 -3 9',
  role: 'soft',
  transform: 'translate(0 4)',
}

/** The Flying Model's feathered wing along her side, until it breaks off. */
const MERRY_WING: Stroke = {
  d: 'M92 126 C112 114 136 110 156 116 q-2 9 -12 9 q0 9 -16 9 q-2 9 -18 7 q-6 7 -16 1 Q96 140 92 126',
}

/** The Flying Model's rooster tail, two feathers rising at the stern. */
const MERRY_TAIL: Stroke = {
  d: 'M142 104 C152 100 158 92 156 80 c-1 -5 -6 -4 -5 0 M143 107 C154 106 160 98 159 88',
}

// The sweeping eaves and saw shark stay together when the tower falls.
const ARLONG_TOWER_TOP: Stroke[] = [
  {
    d: 'M34 47 Q64 43 80 13 Q96 43 126 47 Q116 56 80 56 Q44 56 34 47 Z M80 13 V5',
  },
  { d: 'M45 52 V104 H115 V52 M36 99 Q45 105 53 104 M107 104 Q115 105 124 99' },
  {
    d: 'M55 77 L76 76 Q82 65 93 71 L105 65 L101 78 L106 90 L93 85 L85 94 L83 85 L74 83 M62 77 l-2 6 M70 77 l-2 6 M81 71 l4 -8',
    role: 'accent',
  },
]

const ARLONG_PARK_SHORE: Stroke[] = [
  {
    d: 'M10 154 V124 H50 V114 H110 V124 H150 V154 M10 124 v-10 h13 v10 M137 124 v-10 h13 v10',
  },
  { d: 'M62 154 V144 a18 18 0 0 1 36 0 V154 M26 138 h9 M125 138 h9' },
  { d: 'M4 154 H156', role: 'ambient' },
  ...SEA.slice(1),
]

/**
 * Loguetown's square seen from the quay: a house either side, the scaffold's
 * base, the quay's edge and the sea, standing or under the wreck.
 */
const LOGUETOWN_SQUARE: Stroke[] = [
  { d: `${house(2, 24, 112, 98)} ${house(134, 24, 116, 102)}`, role: 'soft' },
  { d: 'M44 150 V144 H112 V150' },
  { d: 'M-4 150 H164', role: 'ambient' },
  ...SEA,
]

/** The scaffold's deck in 3/4, its rail round it: where Roger died. */
const LOGUETOWN_DECK: Stroke[] = [
  {
    d: 'M56 64 H98 L110 56 H68 Z M56 64 V58 M98 64 V58 M110 56 V50 M56 58 H98 L110 50 M68 56 V50 H110',
    role: 'accent',
  },
]

// Three pendants on the left ear. Leave the jaw open for Wado.
const ZORO_JAW: Stroke[] = [
  {
    d: 'M39 78Q23 64 28 87L37 98L45 99L48 105M114 81Q136 62 131 85L123 98L109 100L105 106',
  },
  { d: 'M34 83L39 89M122 82L116 91', role: 'soft' },
  {
    d: 'M112 100L110 113Q103 131 110 133Q117 131 110 113M123 98L122 112Q115 130 122 132Q129 130 122 112M133 94L135 108Q129 126 136 128Q143 125 135 108',
    role: 'accent',
  },
  { d: 'M51 121L67 135L81 137L96 124' },
  { d: 'M45 79L59 86M103 77L84 86M73 87L68 95', role: 'soft' },
]

// Short jagged crop, cropped close at the temples.
const ZORO_CROP: Stroke[] = [
  {
    d: 'M35 76L27 54L34 55L24 36L40 40L33 24L52 29L50 15L66 22L74 10L84 21L99 12L98 26L118 19L114 34L132 31L121 49L131 49L117 80L108 54L98 61L94 48L84 57L77 47L66 59L59 48L48 63L42 55Z',
    role: 'accent',
  },
  { d: 'M48 38L53 43M69 30L73 37M104 35L99 41', role: 'soft' },
  ...softened(ZORO_JAW),
]

// The fighting bandana, tied behind the right temple.
const ZORO_BANDANA: Stroke[] = [
  { d: 'M36 81L32 55C31 5 105 0 119 47L122 72Q78 58 36 81Z' },
  { d: 'M34 65Q74 42 119 56M49 47Q67 27 94 32' },
  { d: 'M38 52L57 43M96 45L116 51', role: 'soft' },
  { d: 'M62 49L73 40M75 47L84 39', role: 'ambient' },
  {
    d: 'M32 55L22 48L14 56L21 66L33 65M20 50Q1 37 10 8Q16 25 36 27L29 44M17 60Q2 65 6 93L23 73',
  },
  ...ZORO_JAW,
]

// White handle across the jaw, with the blade projecting past the left ear.
const ZORO_WADO: Stroke[] = [
  { d: 'M7 95L83 107L81 121L5 109Z' },
  { d: 'M17 97L25 112L39 101L48 115L60 104L69 118L79 107' },
  {
    d: 'M84 101Q88 98 92 103L88 128Q83 131 79 127ZM92 108L105 110L103 122L90 121M142 116L158 118L142 124',
  },
  { d: 'M12 97L10 109', role: 'soft' },
]

// Bandages across the chest after the duel at Baratie.
const ZORO_SHOULDERS: Stroke[] = [
  { d: 'M54 126L51 143L16 154L7 177M96 124L101 143L142 155L153 177' },
  {
    d: 'M45 146Q74 179 110 146M37 149Q74 191 119 149M30 154L18 174H35L52 163M40 172L51 177L60 168',
  },
  { d: 'M60 139L69 149M93 138L86 148', role: 'soft' },
]

// A second katana drawn across the chest from the left.
const ZORO_LEFT_BLADE: Stroke[] = [
  { d: 'M5 122Q19 147 49 159L54 153Q29 140 5 122Z' },
  { d: 'M43 168L60 145L67 149L49 173Z' },
  { d: 'M59 161L77 184L68 192L52 169ZM61 165L60 178L71 176' },
]

// The opposite blade and its wrapped hilt, with room for the guard.
const ZORO_RIGHT_BLADE: Stroke[] = [
  { d: 'M156 127Q135 141 110 150L116 157Q145 145 156 127Z' },
  { d: 'M98 156L80 179L89 187L105 164ZM94 162L97 174L86 172' },
]

// The plain guard of the first three-sword stance.
const ZORO_HILT: Stroke[] = [{ d: 'M93 144L101 141L119 163L113 169Z' }]

// The lobes around Shusui’s guard.
const ZORO_SHUSUI: Stroke[] = [
  {
    d: 'M94 150C82 142 96 132 102 142Q114 135 114 149Q130 148 121 159Q126 172 112 168Q103 177 100 164Q86 165 94 150Z',
  },
]

// Enma’s trefoil guard and two trailing cords.
const ZORO_ENMA: Stroke[] = [
  {
    d: 'M94 154C70 142 100 125 105 145C120 128 137 158 113 158C128 182 92 179 94 154Z',
  },
  { d: 'M98 167Q71 174 89 214M93 169Q78 176 98 197', role: 'soft' },
]

// The left eye scar on his return to Sabaody.
const ZORO_SCAR: Stroke[] = [...ZORO_JAW, { d: 'M97 48L94 71L93 84L90 98' }]

// The swept crop, close at the sides, after two years away.
const ZORO_RETURN: Stroke[] = [
  {
    d: 'M34 79L27 48L34 51L16 27L42 37L33 13L60 27L57 5L79 21L92 4L94 26L123 12L116 34L143 26L126 47L135 45L117 81L111 54L103 62L100 44L85 59L81 43L65 60L64 44L48 62L45 51Z',
    role: 'accent',
  },
  { d: 'M44 43L50 48M61 32L71 38M82 34L89 26M113 37L108 43', role: 'soft' },
  ...softened(ZORO_SCAR),
]

// The high chonmage and shaved temples at the start of Wano.
const ZOROJURO: Stroke[] = [
  {
    d: 'M33 78L23 57L32 58L23 40L42 45L46 31L65 37L79 30L97 37L113 29L113 43L137 35L124 55L137 51L117 80L107 58L99 65L97 48L84 60L75 46L58 61L56 49L43 65Z',
  },
  { d: 'M63 34L62 23L87 18L96 35M65 23Q29 19 36 6Q65 1 82 18' },
  { d: 'M45 45L55 50M105 44L112 38M72 23L74 30', role: 'soft' },
  ...ZORO_SCAR,
]

// Open lapels and the diagonal chest scar.
const ZORO_COAT: Stroke[] = [
  { d: 'M65 112L63 133L55 140L79 187L109 135L103 115M65 128L82 166L103 128' },
  {
    d: 'M56 147L53 157L61 161L54 169L70 185M110 135L133 146L122 153L132 160L92 184M132 145L149 153L156 179',
  },
  { d: 'M98 130L75 150M91 130L96 137M82 138L87 145', role: 'soft' },
]

// Overlapping lapels of the yukata.
const ZORO_KIMONO: Stroke[] = [
  {
    d: 'M64 114L60 135L86 160L110 134L105 111M63 131L53 144L79 177L121 141L111 133',
  },
  { d: 'M77 155L57 177M92 166L85 186M120 140L151 151L156 178M135 148L121 177' },
  { d: 'M65 145L59 151M104 158L100 152', role: 'soft' },
]

// The two hilts rise at different angles beside his shoulder.
const ZORO_SHORT_HILT: Stroke[] = [
  { d: 'M33 152L30 109L41 108L45 151ZM31 118L42 125L32 132L43 139L33 146' },
  { d: 'M27 153L49 150L50 157L28 160ZM34 160L36 186L47 185L45 158' },
]

// The second hilt, beside the ear, clears the blade of Wado.
const ZORO_UPRIGHT: Stroke[] = [
  { d: 'M11 127L4 79L15 77L23 124ZM6 89L17 94L9 102L20 109L11 118' },
  { d: 'M14 139L20 177L28 176L23 137' },
]

// The same knot, sword and collar throughout the early Wano stages.
const ZORO_WANO: Stroke[] = [
  ...moved([...ZOROJURO, ...ZORO_WADO], 'translate(25 4) scale(0.82)'),
  ...ZORO_KIMONO,
  ...ZORO_SHORT_HILT,
]

// The same coat on Sabaody and at the start of the raid.
const ZORO_OPEN_COAT: Stroke[] = [
  ...moved([...ZORO_RETURN, ...ZORO_WADO], 'translate(25 4) scale(0.82)'),
  ...ZORO_COAT,
  ...ZORO_SHORT_HILT,
]

const ZORO_SIDE_GUARD = 'translate(-50 31) scale(0.65)'
const SHUSUI_AT_SIDE = [...ZORO_UPRIGHT, ...moved(ZORO_SHUSUI, ZORO_SIDE_GUARD)]
const ENMA_AT_SIDE = [...ZORO_UPRIGHT, ...moved(ZORO_ENMA, ZORO_SIDE_GUARD)]

const NAMI_BOB: Stroke[] = [
  {
    d: 'M83 23C67 14 35 25 26 55Q19 81 27 102Q29 115 15 125L28 123L21 136Q41 131 46 115L44 133L58 115',
  },
  {
    d: 'M82 23Q116 15 129 56Q131 83 145 99L131 92Q135 115 145 119Q134 120 125 112L133 131L107 120',
  },
  {
    d: 'M30 92Q39 85 51 49Q47 67 46 83Q63 70 68 42Q69 57 62 72Q76 64 79 36Q88 54 79 71Q97 61 92 42Q100 56 98 70Q106 61 102 49Q117 66 119 95',
    role: 'accent',
  },
  {
    d: 'M32 72Q34 42 57 32M55 47L66 31M96 35Q120 44 124 78M116 47Q127 58 128 79',
    role: 'soft',
  },
  { d: 'M45 85Q31 75 38 96L48 102Q55 119 86 132Q94 133 111 110L116 88' },
  {
    d: 'M43 89L47 97M89 87L95 99L90 100M62 80Q68 76 74 79M99 77L108 76',
    role: 'soft',
  },
  { d: 'M64 121Q66 136 50 140L30 146M98 126L102 137L126 145' },
  { d: 'M41 101L32 118M48 109Q56 123 48 134M118 90Q115 112 123 118' },
  { d: 'M108 119l-6 10M113 120l-6 11M118 125l-5 8', role: 'ambient' },
]

const NAMI_CHART: Stroke[] = [
  {
    d: 'M36 149H111C126 149 126 165 117 165H49C35 165 35 151 44 154Q51 157 45 162M36 149Q27 151 29 163L35 180H130L122 161',
  },
  { d: 'M51 174L66 169L82 175L93 170M110 154Q117 157 112 164', role: 'soft' },
]

const NAMI_LONG: Stroke[] = [
  {
    d: 'M82 22C49 13 25 43 23 72C22 105 3 109 14 140Q22 157 13 164Q35 162 25 132Q23 118 36 107',
  },
  {
    d: 'M80 22Q117 10 131 55C137 81 150 100 141 120Q134 133 149 140Q123 143 129 120Q134 110 126 86',
  },
  {
    d: 'M37 83Q51 76 68 41Q67 64 58 74Q83 56 81 33Q101 48 109 73L108 53Q124 74 119 101',
    role: 'accent',
  },
  { d: 'M32 78Q32 47 59 33M49 53L39 74M94 30Q121 39 130 80', role: 'soft' },
  { d: 'M45 85Q31 75 38 96L48 102Q55 119 86 132Q94 133 111 110L116 88' },
  {
    d: 'M43 89L47 97M89 87L95 99L90 100M62 80Q68 76 74 79M99 77L108 76',
    role: 'soft',
  },
  { d: 'M64 121Q66 136 50 140L32 152M98 126L102 137L126 149' },
  {
    d: 'M37 99Q43 109 34 125Q30 135 36 141M47 102C42 121 66 119 53 154M117 95Q109 111 119 126L122 142',
  },
  { d: 'M108 116Q106 128 113 133M38 150L42 160M104 145L108 156', role: 'soft' },
  { d: circle(42, 101, 3) },
]

const CLIMA_POLES: Stroke[] = [
  { d: 'M18 178L140 162L141 171L19 187ZM58 173L59 182M99 168L100 177' },
  { d: 'M23 179L24 185M135 164L136 171', role: 'soft' },
]

const GROW_STAFF: Stroke[] = [
  ...NAMI_LONG,
  { d: 'M34 176L122 165L123 175L35 186Z' },
  { d: `${circle(24, 182, 10)} ${circle(134, 169, 11)}` },
  { d: 'M62 173L69 181L75 171L83 180L89 169L96 177', role: 'soft' },
]

const ZEUS_STAFF: Stroke[] = [
  ...NAMI_LONG,
  { d: 'M24 176L100 167L101 177L25 186Z' },
  {
    d: `${circle(16, 182, 8)} M102 174C91 169 94 155 108 155C109 141 131 138 134 152C154 146 159 173 141 175Q122 185 102 174Z`,
  },
  { d: 'M116 158Q127 164 138 157', role: 'soft' },
]

const SANJI_FRINGE: Stroke[] = [
  {
    d: 'M35 105C7 44 61 12 96 30C129 27 143 67 120 118L114 95L103 122L99 97L82 114Q105 67 87 49Q77 68 42 79L48 62Q35 75 35 105Z',
  },
  {
    d: 'M76 37Q48 38 38 62M98 42Q117 66 108 95M111 45Q127 65 121 84',
    role: 'soft',
  },
  { d: 'M71 91Q36 72 46 94C50 103 61 97 55 91', role: 'accent' },
  { d: 'M35 103Q21 92 32 114L44 121L45 128M50 137L77 154L98 141L110 122' },
]

const SANJI_SMOKE: Stroke[] = [
  { d: 'M62 125L17 135L19 142L64 130Z' },
  { d: 'M27 133L29 139M14 128C1 115 24 107 12 92', role: 'soft' },
]

const SANJI_LATER: Stroke[] = [
  ...moved(SANJI_FRINGE, 'translate(160 0) scale(-1 1)'),
  { d: 'M101 127L140 137L139 143L99 133Z' },
  { d: 'M130 135L129 140M143 131C156 113 132 108 148 89', role: 'soft' },
  { d: 'M73 144L71 155M80 146L80 158M87 145L89 155' },
]

const IFRIT: Stroke[] = [
  {
    d: 'M42 183C26 173 34 161 38 154Q39 168 54 168L51 157Q73 180 92 161L89 172Q116 171 119 151Q136 173 113 184Z',
  },
  { d: 'M59 181Q71 171 80 181L101 176', role: 'soft' },
]

const USOPP: Stroke[] = [
  { d: 'M48 77Q54 24 108 36Q135 40 139 77L101 85L91 74Z' },
  {
    d: 'M60 59Q96 51 130 66M74 43l6 8M97 42l8 11M115 49l7 10M64 67l6 6M87 62l7 8',
    role: 'soft',
  },
  { d: 'M137 72Q156 45 154 86L141 81Q161 97 146 112L137 86' },
  {
    d: 'M52 76L49 94L9 99Q1 104 9 110L48 109L52 126Q54 142 83 137L98 125',
    role: 'accent',
  },
  {
    d: 'M98 88Q114 76 112 94Q109 106 98 105M120 82Q149 90 132 111Q144 131 119 130Q114 149 98 131',
  },
  { d: 'M122 95Q133 103 121 108M112 115Q122 117 114 126', role: 'soft' },
]

const USOPP_FORK: Stroke[] = [
  {
    d: 'M20 154L56 163L87 149L91 155L63 170L87 188L80 193L54 173L19 163ZM88 157L84 185',
  },
]

const KABUTO_FORK: Stroke[] = [
  {
    d: 'M16 167H99L125 144M99 167L138 157M99 167L139 177M99 167L124 191M99 167H118',
  },
  {
    d: 'M126 145L138 157L139 177L124 191M28 161V173M40 161V173M52 161V173',
    role: 'soft',
  },
]

const SOGEKING_PLATE: Stroke[] = [
  {
    d: 'M59 55L74 10L78 50Q98 52 105 70L148 45L108 92Q98 127 77 138Q51 132 40 96L8 62L42 73Q47 61 59 55Z',
    role: 'accent',
  },
  { d: 'M42 79L102 77M44 91L103 89M72 86L15 108L73 98' },
  { d: 'M54 68Q78 48 94 71M62 113L77 127L91 108', role: 'soft' },
  { d: 'M95 95l5 4M91 102l5 4M86 109l5 4', role: 'ambient' },
]

const USOPP_WATER: Stroke[] = [
  {
    d: 'M8 152q12-9 24 0t24 0t24 0t24 0t24 0t24 0M11 174q12-8 24 0t24 0t24 0t24 0t24 0t24 0',
    role: 'soft',
  },
]

const SHANKS: Stroke[] = [
  {
    d: 'M83 25C55 3 21 29 20 64Q18 89 9 99L24 96L19 112L36 100M82 25C106 4 142 30 134 79Q132 101 148 109L132 105L139 121L113 110',
  },
  {
    d: 'M79 33Q63 43 37 93L43 68L24 87Q32 46 65 30M80 33Q89 51 115 66L105 48Q134 63 120 108L112 89',
  },
  {
    d: 'M35 48Q49 21 71 28M91 30Q120 17 128 57M93 37L109 49M58 48Q41 78 56 101M46 46L34 68',
    role: 'soft',
  },
  { d: 'M38 91L43 113L68 139L80 140L105 122L113 97Q126 91 119 80L111 87' },
  { d: 'M54 76L65 78M78 77L101 70' },
  { d: 'M69 81L61 101L70 104M110 110L105 115', role: 'soft' },
  {
    d: 'M85 47L84 66L79 97M95 53L93 71L87 105M105 59L101 82L97 96',
    role: 'accent',
  },
  {
    d: 'M49 109l3 9M55 113l4 10M62 118l4 10M70 125l2 9M78 124v10M85 121l-1 10M93 115l-2 10M101 110l-2 9',
    role: 'ambient',
  },
  {
    d: 'M45 118L21 136L9 154L37 143L47 151L51 125M104 125L108 144L125 132L148 135L117 115',
  },
  { d: 'M40 130L33 137M119 124L132 130', role: 'soft' },
]

const SHANKS_SWORD: Stroke[] = [
  {
    d: 'M13 172L51 164L54 174L16 181ZM51 156L58 181M56 163Q106 155 150 142Q141 162 57 174Z',
  },
  { d: 'M23 170L29 177L34 168L41 175L45 166M67 168L119 156', role: 'soft' },
]

const SMOKER_HEAD: Stroke[] = [
  {
    d: 'M28 77L19 51L25 53L17 39L25 39Q14 29 24 20L40 27L36 16L53 24Q52 10 69 14L67 21Q84 7 97 14L90 19Q108 14 112 26L107 27L118 34L113 43L121 48L115 76L106 73L100 50L87 53L82 45L74 51L65 44L57 51L51 45L39 49L34 76Z',
  },
  {
    d: 'M29 30L36 42M45 25L54 40M63 21L68 37M84 21Q76 26 79 38M100 25L90 39M109 35L99 43',
    role: 'soft',
  },
  { d: 'M105 55l9-5M107 61l7-4M108 68l6-4', role: 'ambient' },
  {
    d: 'M29 76Q10 55 18 86L31 98L38 116L49 126L81 133L98 120M108 101L111 92Q125 83 117 70',
  },
  { d: 'M37 62L63 75L59 76L42 70M76 74L100 61L95 68L81 76' },
  {
    d: 'M68 76L71 98L62 99M47 86L41 95L44 105M87 85L96 93L95 100',
    role: 'soft',
  },
  {
    d: 'M71 103L146 95L148 106L73 110ZM71 115L145 114L144 126L71 121Z',
    role: 'accent',
  },
  {
    d: 'M121 98L123 108M127 98L129 107M119 115V124M125 115V124M139 96L141 106M137 115V125',
    role: 'soft',
  },
  {
    d: 'M26 96L14 93L17 104L5 110L14 118L4 131L19 132L13 147L30 142L35 157L45 146L63 156L42 123M103 126L83 155L103 149L113 157L121 144L141 148L135 135L151 132',
  },
  { d: 'M23 113L30 131L36 127M110 139L117 133L128 139', role: 'soft' },
]

const SMOKE_PLUME: Stroke[] = [
  {
    d: 'M137 91Q126 80 136 62Q143 49 129 40L121 28L120 16Q124 9 131 14Q135 5 141 12Q148 7 150 16Q157 13 157 21V34L148 45Q160 62 149 77Q142 84 152 92M131 14V22M141 12V21M150 16V22M156 24H136Q130 30 142 33H148',
  },
]

const JITTE_ROD: Stroke[] = [
  { d: 'M14 174H145V183H14ZM51 174V160H88V166H59V174' },
  { d: 'M22 175l6 7M32 175l6 7M42 175l6 7', role: 'soft' },
]

const JITTE_BREAK: Stroke[] = [
  {
    d: 'M14 174H95L89 179L95 183H14ZM51 174V160H88V166H59V174M111 177L105 182L111 187L149 177L147 168Z',
  },
  { d: 'M22 175l6 7M32 175l6 7M42 175l6 7', role: 'soft' },
]

const SMOKER_POWER: Stroke[] = [...SMOKER_HEAD, ...SMOKE_PLUME, ...JITTE_ROD]

const SMOKER_SNAPPED: Stroke[] = [
  ...SMOKER_HEAD,
  ...SMOKE_PLUME,
  ...JITTE_BREAK,
]

const KOBY_GLASSES: Stroke[] = [
  {
    d: `${circle(54, 91, 23)} ${circle(106, 91, 23)} M77 90Q80 87 83 90M31 87L21 80M129 87L139 80`,
  },
  { d: 'M37 89Q38 79 48 76M89 89Q90 79 100 76', role: 'soft' },
]

const KOBY_BANDANNA: Stroke[] = [
  ...moved(KOBY_GLASSES, 'translate(12 -27) scale(.8)'),
  {
    d: 'M25 67Q22 27 61 20Q80 15 98 21L92 9L111 21L129 17L121 27Q139 36 137 69L146 80L132 78L141 92L123 87',
  },
  {
    d: 'M25 50L36 45M51 28Q76 21 98 28M116 44L133 51M24 68Q78 62 134 72M26 54L22 77L40 67M115 69L120 56L133 62',
    role: 'accent',
  },
  { d: 'M43 32l4 5M72 31l5 4M82 34l4-5M31 58l6 2M124 66l-4 1', role: 'soft' },
  {
    d: 'M34 67L40 82L44 70L55 74L66 66M94 69L103 81L107 71L116 86M37 76L36 103L44 123L60 137L79 139L111 117L118 98C135 98 136 68 119 83',
  },
  { d: 'M45 78L61 83M76 83L99 74M65 85L59 102L66 104' },
  { d: 'M121 90L126 84M103 118L99 133', role: 'soft' },
  { d: 'M34 108L14 119L31 148L48 132M111 111L144 119L126 143L97 149L110 124' },
  { d: 'M23 121L32 134M132 123L118 134', role: 'soft' },
]

export const eastBlueArt = {
  // The drifting barrel (episode 1, chapter 2), caught in a breaking swell.
  'romance-dawn': [
    ...moved(
      [
        { d: ellipse(80, 54, 39, 14) },
        { d: 'M55 54 Q74 44 103 53', role: 'ambient' },
        { d: 'M41 54 Q29 97 41 129 M119 54 Q131 98 119 141' },
        { d: 'M58 66 Q51 103 59 132 M80 68 V141 M102 66 Q109 106 101 142' },
        {
          d: 'M37 78 Q80 106 123 78 M36 89 Q80 118 124 89 M37 116 Q80 145 123 116 M39 127 Q80 155 121 127',
          role: 'accent',
        },
      ],
      'rotate(-17 80 100)',
    ),
    {
      d: 'M7 138 Q26 121 48 137 Q74 158 115 136 Q134 126 153 137 M18 108 l8 7 M136 100 l7 -10 M142 114 l10 -3',
      role: 'ambient',
    },
    {
      d: 'M4 159 C28 140 46 169 73 161 S116 142 142 158 M26 173 Q39 169 56 176 T99 173 M118 170 h17',
      role: 'ambient',
    },
  ],

  // The straw hat in 3/4: the brim with the thickness of its rim along the
  // front, the domed crown, the band in the captain's red, rings of straw on
  // the brim and the crown, and the crown's far side hatched. On his head from
  // episode 1, and drawn again whenever he puts something on, over or under
  // it, in `eastBlueRedrawn`.
  'monkey-d-luffy': LUFFY_HAT,

  // Alvida’s ship (episode 1). Round glasses under a pink fringe.
  'koby': [
    { d: 'M29 105Q17 96 24 85' },
    {
      d: 'M29 105C16 58 41 22 72 26Q57 39 61 63L53 50L50 60L41 54L36 68M72 26C121 11 143 66 129 111L116 86L112 52L104 62L101 46L93 57Q97 40 72 26Z',
      role: 'accent',
    },
    {
      d: 'M47 42L43 53M56 35L51 48M103 35L111 48M117 53Q124 66 124 86',
      role: 'soft',
    },
    { d: 'M66 27Q54 9 44 17Q58 16 63 29M73 24Q80 8 91 14L82 23' },
    ...moved(KOBY_GLASSES, 'translate(11 -2) scale(.8 .9)'),
    {
      d: 'M26 70L28 104Q18 120 31 130Q67 157 105 137L117 125Q131 128 133 114Q131 103 120 112L114 96L111 86',
    },
    { d: 'M114 72L127 107M109 80L121 110' },
    {
      d: 'M63 91L57 101L66 102M40 107L34 111M95 105L103 109M124 114L121 120M62 64L68 58M73 59L80 64',
      role: 'soft',
    },
    { d: 'M61 145L60 155L21 171L12 184M96 141L97 152L137 167L149 183' },
    {
      d: 'M60 155L72 181L97 152M18 178L54 162L71 189L102 159L141 175M72 181V193',
    },
  ],

  // Her iron mace on its side: the long grip with the ring at its end, the
  // head swelling into a studded barrel with its collar and end seen round,
  // spikes along both edges and off the end, the studs facing the reader as
  // small rings, the underside hatched. She swings it in episode 1.
  'alvida': [
    { d: 'M20.4 47.4 L67.8 79.3 M15.1 55.1 L62.6 87.1' },
    {
      d: 'M70.4 75.5 L141.8 111 C151.2 117.4 152 129.3 146.2 137.9 C140.4 146.5 129.1 150.2 119.7 143.8 L59.9 91 Q61.7 80.9 70.4 75.5',
    },
    {
      d: 'M70.4 75.5 Q70.4 86.7 59.9 91 M141.8 111 Q137.6 132.1 119.7 143.8',
      role: 'soft',
    },
    {
      d: 'M85.4 82.9 L95 76.2 L92.9 86.7 M104.2 92.3 L113.8 85.6 L111.7 96.1 M123 101.7 L132.6 94.9 L130.5 105.4 M147.7 133.9 L154.8 143.7 L143 140.8',
      role: 'accent',
    },
    {
      d: 'M72.5 102.1 L69.8 113.5 L78.8 107.7 M88.2 116 L85.6 127.4 L94.5 121.6 M103.9 129.9 L101.3 141.3 L110.2 135.5',
      role: 'accent',
    },
    {
      d: 'M93.4 97.2 C92.4 98.6 90.9 99.3 89.9 98.6 C89 98 89 96.3 89.9 94.9 C90.9 93.5 92.4 92.8 93.4 93.5 C94.3 94.1 94.3 95.8 93.4 97.2 Z M103.1 116.3 C102.1 117.7 100.6 118.4 99.6 117.7 C98.7 117.1 98.7 115.4 99.6 114 C100.6 112.6 102.1 111.9 103.1 112.6 C104 113.2 104 114.9 103.1 116.3 Z M125.6 116.4 C124.6 117.9 123.1 118.5 122.1 117.9 C121.2 117.2 121.2 115.5 122.1 114.1 C123.1 112.7 124.6 112 125.6 112.7 C126.5 113.3 126.5 115 125.6 116.4 Z M126.1 134.3 C125.1 135.7 123.5 136.4 122.6 135.7 C121.6 135.1 121.6 133.4 122.6 132 C123.6 130.6 125.1 129.9 126.1 130.6 C127 131.2 127 132.9 126.1 134.3 Z',
      role: 'soft',
    },
    {
      d: 'M70.2 98 L76.9 95.6 M79.7 106.4 L86.3 104 M89.1 114.7 L95.8 112.3 M98.5 123 L105.2 120.6 M108 131.4 L114.6 129 M117.4 139.7 L124 137.3',
      role: 'ambient',
    },
    {
      d: 'M14.3 48.9 C11.6 53 7.8 55.2 5.9 53.9 C4 52.6 4.7 48.3 7.4 44.3 C10.1 40.2 13.9 38 15.8 39.3 C17.7 40.5 17 44.9 14.3 48.9 Z M12.4 47.6 C11 49.8 9.1 51 8.2 50.5 C7.4 49.9 7.9 47.7 9.3 45.5 C10.8 43.4 12.6 42.1 13.5 42.7 C14.3 43.3 13.9 45.5 12.4 47.6 Z M14.3 48.9 L17.8 51.2',
    },
    shadow(104, 178, 44),
  ],
  // Loguetown scaffold, episode 1. Tousled hair, sweeping moustache and the
  // execution blades.
  'gold-roger': [
    {
      d: 'M34 97L12 87L23 73L9 55L34 53L27 29L49 37L60 13L78 25L95 10L105 33L130 26L126 48L149 52L137 74L151 91L126 98L113 69L104 83L88 59L67 79L59 61L42 84L36 72Z',
    },
    { d: 'M32 64L46 47M75 41L84 33M112 44L119 55', role: 'soft' },
    {
      d: 'M80 110C57 84 19 143 8 100C4 158 63 126 80 119C97 126 156 158 152 100C141 143 103 84 80 110Z',
      role: 'accent',
    },
    { d: 'M48 132L71 146H89L112 132' },
    { d: 'M60 130l4 5M73 130l3 8M86 130l-2 8M99 130l-4 5', role: 'ambient' },
    {
      d: 'M17 139L109 185L104 192L27 151ZM143 139L86 173M133 151L95 178M82 181L55 193L51 187L73 176',
    },
  ],

  // Three-sword style at Shells Town (episode 3).
  'roronoa-zoro': [
    ...ZORO_CROP,
    ...ZORO_WADO,
    ...ZORO_LEFT_BLADE,
    ...ZORO_RIGHT_BLADE,
    ...ZORO_HILT,
  ],

  // A Marine base: a crenellated tower with its pennant, and the post in the
  // yard that a pirate hunter was tied to.
  'shells-town': [
    { d: 'M56 150 V66 H104 V150' },
    { d: 'M52 66 h56 M56 66 v-8 h8 v8 M76 66 v-8 h8 v8 M96 66 v-8 h8 v8' },
    { d: 'M72 84 h16 v10 h-16z M72 106 h16 v10 h-16z' },
    { d: 'M74 150 V132 a6 6 0 0 1 12 0 V150' },
    { d: 'M80 58 V22' },
    { d: 'M80 22 l26 8 l-26 8z', role: 'accent' },
    { d: 'M12 150 V130 H48' },
    { d: 'M130 150 V96 M120 108 h20', role: 'accent' },
    { d: 'M126 118 h8 M126 124 h8' },
    { d: 'M4 150 H156', role: 'ambient' },
    ...SEA.slice(1),
  ],

  // His white lace-up shoe side on, the heel grinding a rice ball into the
  // ground: the toe cap, the laces, the collar seen from above with its inside
  // hatched, the sole and heel in yellow, the rice squeezed out either side
  // with its seaweed and the grains thrown off. He stamps on Rika's rice balls
  // in episode 2. The kukri replace the shoe from 314, in `eastBlueRedrawn`.
  'helmeppo': [
    {
      d: 'M8.5 144.7 C-1.2 131.1 9.6 119.3 36.3 112.5 C53.4 108.5 65 101.6 76 91 M125.2 82 C129.8 95.2 132.1 110 131.6 122.7',
    },
    {
      d: 'M125.2 82 C125.7 85.1 115 89.3 101.4 91.4 C87.7 93.6 76.3 92.9 75.8 89.8 C75.3 86.7 86 82.5 99.6 80.3 C113.2 78.2 124.7 78.9 125.2 82 Z',
    },
    {
      d: 'M83.4 89.9 L86.3 84.3 M93.6 90.2 L96 81.5 M104.8 89 L107.2 80.4 M115.8 86.6 L118.6 80.5',
      role: 'ambient',
    },
    {
      d: 'M8.5 144.7 Q12 150.5 21.9 149 L103.4 136.1 L105.1 147.2 L134.7 142.5 L131.6 122.7',
      role: 'accent',
    },
    { d: 'M16 143.6 L130.8 125.4', role: 'soft' },
    { d: 'M33.9 112.9 Q28.8 128.9 33.2 140.8', role: 'soft' },
    {
      d: 'M51 108.9 L62 114.8 M57.8 104 L68.8 109.9 M64.6 99.2 L75.5 103.8 M49.5 115.5 L71.6 95.5',
      role: 'soft',
    },
    { d: 'M90 156 C86 148 94 143 104 147 M135 142.5 C149 136 159 145 155 156' },
    { d: 'M139 145 l-3 9 M145 143 l-3 11 M151 145 l-2.5 9', role: 'ambient' },
    {
      d: dots([
        [88, 144],
        [84, 151],
        [96, 138],
        [158, 140],
        [150, 132],
        [158, 150],
      ]),
      role: 'soft',
    },
    { d: 'M4 156 H156', role: 'ambient' },
    shadow(76, 170, 56),
  ],
  // His axe-hand: the broad blade in his colour with the thickness of its
  // edge hatched, the spike behind the haft, the rivets, and the steel cuff
  // where his right hand should be, open below with its inside hatched. He
  // carries it from episode 2.
  'morgan': [
    { d: 'M75 30 V116 M85 30 V116 M75 30 Q80 25 85 30' },
    {
      d: 'M85 46 C100 42 116 34 130 22 C146 46 150 84 138 116 C124 102 104 92 85 88',
      role: 'accent',
    },
    { d: 'M130 22 L134 26 C148 50 152 86 141 118 L138 116' },
    {
      d: 'M137 34 l4 -1 M141 48 l4 -1 M143 62 l4 -1 M144 76 l4 -1 M144 90 l4 -1 M142 104 l4 -1',
      role: 'ambient',
    },
    { d: 'M126 30 C138 50 142 80 134 106', role: 'soft' },
    { d: 'M75 48 L58 56 L75 64' },
    {
      d: dots([
        [92, 54],
        [92, 66],
        [92, 78],
      ]),
      role: 'soft',
    },
    { d: 'M68 116 Q80 111 92 116 L98 156 M68 116 L62 156' },
    { d: ellipse(80, 156, 18, 5.5) },
    { d: 'M70 154.6 l4 4 M78 152.6 l6 6 M86 152.8 l5.4 5.4', role: 'ambient' },
    { d: 'M66 128 Q80 133 94 128 M64 142 Q80 147.6 96 142', role: 'soft' },
    {
      d: dots([
        [70, 136],
        [80, 138.2],
        [90, 136],
      ]),
      role: 'soft',
    },
    {
      d: 'M93.6 121 l3 -1.6 M94.8 132 l3 -1.6 M96 143 l3 -1.6',
      role: 'ambient',
    },
    shadow(80, 176, 34),
  ],

  // Her two rice balls in 3/4, each with its strip of seaweed and its side
  // in shade, a few grains fallen beside them. She made them with sugar for the
  // pirate hunter in episode 2.
  'rika': [
    ...RICE_BALL,
    ...RICE_BALL.map((stroke) => ({ ...stroke, transform: SECOND_RICE_BALL })),
    {
      d: dots([
        [30, 160],
        [40, 166],
        [18, 164],
        [110, 168],
        [150, 166],
      ]),
      role: 'soft',
    },
    { d: 'M-4 156 H164', role: 'ambient', dashed: true },
  ],
  // Foosha, episode 4. Loose centre part and three scars above his sword.
  'shanks': [...SHANKS, ...SHANKS_SWORD],

  // A windmill on a hill, a house beside it, a fence along the road.
  'foosha-village': [
    { d: 'M-4 150 C40 118 100 118 164 150' },
    { d: 'M62 140 L68 88 M92 88 L98 140 M68 88 H92' },
    { d: 'M66 88 Q80 70 94 88' },
    { d: BLADE, role: 'accent' },
    { d: BLADE, role: 'accent', transform: 'rotate(90 80 80)' },
    { d: BLADE, role: 'accent', transform: 'rotate(180 80 80)' },
    { d: BLADE, role: 'accent', transform: 'rotate(270 80 80)' },
    { d: circle(80, 80, 3), role: 'accent' },
    { d: house(110, 28, 126, 110) },
    { d: 'M14 146 V136 M26 148 V138 M38 150 V140 M14 141 L38 145' },
    ...SEA.slice(1),
  ],

  // A green bottle tipped over a tavern mug, pouring: the bottle's base seen
  // round, its blank label and its underside hatched, the stream, and the head
  // of foam rising over the mug's rim. She pours for the Red Hair crew in
  // episode 4.
  'makino': [
    {
      d: 'M153 54.5 L119 82.5 Q113.9 84.1 108.4 82.2 L97.8 91.4 M139 37.5 L105 65.5 Q102.4 70.2 103.3 76 L92.2 84.6',
      role: 'accent',
    },
    {
      d: 'M153 54.5 A11 4.2 50.6 1 0 139 37.5 A11 4.2 50.6 1 0 153 54.5',
      role: 'accent',
    },
    { d: 'M97.8 91.4 A4.4 1.8 50.6 1 0 92.2 84.6 A4.4 1.8 50.6 1 0 97.8 91.4' },
    { d: 'M143.7 62.1 L129.7 45.1 M132.9 71 L118.9 54', role: 'soft' },
    {
      d: 'M146.8 59.6 L142.3 58.1 M140.6 64.7 L136.2 63.2 M134.5 69.8 L130 68.3 M128.3 74.8 L123.8 73.3',
      role: 'ambient',
    },
    { d: 'M95 88 C89 94 72 92 66 100' },
    { d: 'M40 106 L42 152 A20 5.5 0 0 0 82 152 L84 106' },
    { d: ellipse(62, 106, 22, 6) },
    {
      d: 'M40 106 C36 96 46 90 52 95 C56 87 70 87 74 94 C80 90 90 96 84 106',
      role: 'soft',
    },
    { d: 'M40.5 116 C24 116 24 142 41.6 142 M41 122 C33 122 33 136 41.4 136' },
    { d: 'M54 113 V157 M70 113 V157', role: 'soft' },
    { d: 'M-4 160 H164', role: 'ambient', dashed: true },
  ],
  // His flintlock rifle laid down: the barrel in his colour with its muzzle
  // seen round, the lock and the hammer, the grain of the stock and its
  // underside hatched; in front, a cigarette still smoking. He clubs the
  // bandits with the rifle and stubs a cigarette out on one in episode 4.
  'benn-beckman': [
    { d: 'M62 106 L146 88 M63 112 L147 94', role: 'accent' },
    { d: 'M146 88 A3.4 1.6 78 1 1 147 94 A3.4 1.6 78 1 1 146 88' },
    { d: 'M63 112 L64 117 L124 104.2 L123 99', role: 'soft' },
    {
      d: 'M62 106 C48 108 30 111 14 113 Q8 124 16 136 C30 132 46 126 60 122 L64 117',
    },
    {
      d: 'M22 124 C34 121 46 117 56 113.6 M106 103.4 l1.2 5 M118 100.8 l1.2 5',
      role: 'soft',
    },
    {
      d: 'M58 110 L72 107 L73 112 L59 115 Z M60 109 C56 102 60 96 66 98',
      role: 'soft',
    },
    { d: 'M66 120 C66 128 76 128 78 116', role: 'soft' },
    {
      d: 'M20 134 l1.6 -4 M28 131.6 l1.6 -4 M36 129 l1.6 -4 M44 126.4 l1.6 -4 M52 123.6 l1.6 -4',
      role: 'ambient',
    },
    shadow(80, 146, 64),
    { d: 'M98 162 L124 158 M98.6 166 L124.6 162 M98 162 Q96 164 98.6 166' },
    { d: 'M124 158 Q126.6 160 124.6 162', role: 'soft' },
    { d: dot(125.6, 160), role: 'soft' },
    {
      d: 'M128 157 C134 150 126 146 132 138 C136 132 132 128 136 122',
      role: 'ambient',
    },
  ],
  // A joint of meat with a bite taken out of it, the bone knuckled at both
  // ends and the underside hatched. He is chewing one in the tavern in
  // episode 4.
  'lucky-roux': [
    {
      d: 'M30 122 C26 92 50 68 82 66 C88 66 94 67 98 68 Q103 78 108 74 Q112 84 118 80 Q120 89 127 88 C132 96 134 104 132 112 C128 136 100 150 70 148 C48 146 32 138 30 122 Z',
      role: 'accent',
    },
    { d: 'M98 68 Q104 86 127 88', role: 'soft' },
    { d: 'M104 75 Q108 82 114 82 M110 84 Q116 87 120 87', role: 'soft' },
    {
      d: 'M50 140 l4 -4 M60 144 l4 -4.4 M71 146.6 l4 -4.4 M83 147 l4 -4.4 M95 145 l4 -4.2 M106 141 l4 -4',
      role: 'ambient',
    },
    { d: 'M32 124 L20 132 M36 130 L24 138' },
    { d: 'M20 132 C12 124 2 134 10 140 C6 148 18 150 24 138' },
    { d: 'M128 98 L140 90 M131 104 L143 96' },
    { d: 'M140 90 C136 80 150 76 152 86 C160 84 160 98 143 96' },
    shadow(84, 166, 52),
  ],
  // A flintlock pistol side on, the smoke of its shot in his colour at the
  // muzzle, the hammer cocked, the barrel's underside hatched, the ball on the
  // ground. Luffy remembers the marksman who never missed in episode 9. The
  // musket takes its place from 151, in `eastBlueRedrawn`.
  'yasopp': [
    { d: 'M54 92 L120 85 M55 100 L121 93' },
    { d: 'M120 85 A4.2 1.8 84 1 1 121 93 A4.2 1.8 84 1 1 120 85' },
    { d: 'M55 100 L56 104 L104 99 L103 95', role: 'soft' },
    {
      d: 'M54 92 C44 94 38 96 36 104 C32 120 22 130 18 142 Q22 152 34 148 C40 134 52 122 58 108 L56 104',
    },
    { d: 'M18 142 Q26 140 34 148 M40 108 C36 120 30 130 24 140', role: 'soft' },
    { d: 'M59 91.6 C53 82 60 74 67 80 M70 91 l2 -9 l5 1', role: 'soft' },
    { d: 'M60 105 C60 117 76 117 78 103 M68 105 q2 6 -1 9' },
    {
      d: 'M68 100.6 l-1.4 4 M80 99.4 l-1.4 4 M92 98 l-1.4 4 M104 96.6 l-1.4 4 M116 95.4 l-1.4 4',
      role: 'ambient',
    },
    {
      d: 'M128 86 C124 76 134 70 140 76 C142 66 154 68 152 78 C156 84 150 92 142 88 C138 94 128 92 128 86 Z',
      role: 'accent',
    },
    { d: circle(98, 156, 3.6) },
    shadow(68, 164, 52),
  ],
  // His sabre, its knuckle-bow guard in his colour, and the bottle he smashed
  // lying on its side: its neck broken off, its underside hatched, the drink
  // spreading over the floor and two shards of glass. He smashes it in the
  // tavern in episode 4.
  'higuma': [
    { d: 'M58 116 C86 92 114 64 138 22 C134 60 104 98 66 124 Z' },
    { d: 'M64 116 C92 94 116 66 134 34', role: 'soft' },
    { d: 'M50 110 L74 130', role: 'accent' },
    { d: 'M72 129 C76 146 62 160 42 152 L38 148', role: 'accent' },
    {
      d: 'M58 120 L40 140 M64 126 L46 146 M40 140 L46 146 M38 140 Q34 148 40 150',
    },
    { d: 'M53 126 l6 6 M48 132 l6 6', role: 'soft' },
    {
      d: 'M148 146 L114 146 Q104 146 100 152 L92 152.5 M148 166 L114 166 Q104 166 100 160 L92 159.5',
    },
    { d: ellipse(148, 156, 4, 10) },
    {
      d: 'M92 152.5 L89 154.6 L92.4 156.2 L88.4 157.8 L92 159.5',
      role: 'soft',
    },
    {
      d: 'M116 162 l4 4 M124 162 l4 4 M132 162 l4 4 M140 162 l4 4',
      role: 'ambient',
    },
    {
      d: 'M88 162 C80 162 70 166 62 168 C52 170 52 177 62 177.4 C78 178 98 176 110 171',
      role: 'soft',
    },
    { d: 'M70 158 l3 -6 l4 2 l-2 4 z M80 150 l6 -1 l-2 4 z', role: 'soft' },
    { d: 'M-4 172 H52 M112 172 H164', role: 'ambient', dashed: true },
  ],
  // The flag over the Drinker Pub (episode 5, chapter 9).
  'orange-town-arc': [
    ...ORANGE_TOWN_STREET,
    { d: 'M36 155 V99 H124 V155 M32 99 V89 H128 V99 H32 M47 89 V12' },
    {
      d: 'M67 155 V132 a13 13 0 0 1 26 0 V155 M48 113 h9 v15 h-9 Z M103 113 h9 v15 h-9 Z',
    },
    ...moved(PUB_FLAG, 'translate(47 17)'),
  ],
  // The Buggy Ball carries his crew's Jolly Roger (ch. 10, ep. 5).
  'buggy': [
    ...BUGGY_CANNON,
    { d: 'M43 62 A37 37 0 0 0 63 94.9 M117 62 A37 37 0 0 1 97 94.9' },
    {
      d: 'M70 50 L105 85 M88 50 L113 75 M109 56 L116 63 M51 46 L94 89 M44 54 L80 90 M44 69 L66 91',
      role: 'ambient',
    },
    { d: circle(80, 133, 42) },
    ...moved(BUGGY_JOLLY_ROGER, 'translate(80 133) scale(1.15)'),
  ],

  // Orange Town (episode 5). A windswept bob above the rolled edge of the
  // stolen chart.
  'nami': [...NAMI_BOB, ...NAMI_CHART],

  // A row of house fronts by the sea, the middle roof broken open by a Buggy
  // Ball, the end house turning its side away, and the Buggy Pirates' Jolly
  // Roger flying from a pole over the roofs. The town is chapter 8, episode 5;
  // the ball levels a row of houses in chapter 10, the same episode.
  'orange-town': [
    { d: house(10, 34, 104, 82) },
    {
      d: 'M54 150 V100 M90 150 V100 M50 100 L58 92 L64 98 L70 86 L76 96 L82 90 L94 100',
    },
    { d: 'M58 108 l8 -8 M68 108 l8 -8 M78 106 l8 -8', role: 'ambient' },
    { d: house(102, 32, 108, 86) },
    { d: 'M118 86 L130 80 L150 102 L138 108 M134 108 L146 102 V144 L134 150' },
    { d: 'M138 118 l6 -3 M138 128 l6 -3 M138 138 l6 -3', role: 'ambient' },
    {
      d: 'M23 92 h8 v8 h-8z M66 150 V124 h10 V150 M114 96 h8 v8 h-8z',
      role: 'soft',
    },
    { d: 'M118 86 V18' },
    { d: 'M118 20 Q102 16 90 20 T62 20 V54 Q76 50 90 54 T118 54' },
    ...moved(BUGGY_JOLLY_ROGER, 'translate(90 37) scale(0.6)'),
    { d: 'M0 150 H160', role: 'ambient' },
    ...SEA.slice(2),
  ],

  // Mohji's hair in Orange Town, from behind so no face shows: a round mop
  // shaped like a teddy bear's head with the two round ears on top, its fur
  // edge, strands falling from the crown, the far side hatched, and his nape and
  // shoulders below. Episode 6 (chapter 12).
  'mohji': [
    {
      d: 'M111.2 75.9 A8.9 8.9 0 0 1 119 88.5 A8.9 8.9 0 0 1 122 103 A8.9 8.9 0 0 1 119.7 117.6 A8.9 8.9 0 0 1 112.5 130.6 A8.9 8.9 0 0 1 101.3 140.2 A8.9 8.9 0 0 1 87.4 145.3 A8.9 8.9 0 0 1 72.6 145.3 A8.9 8.9 0 0 1 58.7 140.2 A8.9 8.9 0 0 1 47.5 130.6 A8.9 8.9 0 0 1 40.3 117.6 A8.9 8.9 0 0 1 38 103 A8.9 8.9 0 0 1 41 88.5 A8.9 8.9 0 0 1 48.8 75.9',
    },
    {
      d: 'M65.6 64.5 A5.9 5.9 0 0 1 75.1 62.3 A5.9 5.9 0 0 1 84.9 62.3 A5.9 5.9 0 0 1 94.4 64.5',
    },
    {
      d: 'M48.8 75.9 A14 14 0 1 1 65.6 64.5 M94.4 64.5 A14 14 0 1 1 111.2 75.9',
      role: 'accent',
    },
    {
      d: 'M48.8 75.9 A42 42 0 0 1 65.6 64.5 M94.4 64.5 A42 42 0 0 1 111.2 75.9',
      role: 'soft',
    },
    { d: 'M74 70 Q60 86 57 108', role: 'soft' },
    { d: 'M66 84 Q52 100 52 122', role: 'soft' },
    { d: 'M84 74 Q74 100 78 134', role: 'soft' },
    { d: 'M95 82 Q92 100 96 120', role: 'soft' },
    {
      d: 'M108 92 l7 -5 M110 106 l8 -6 M108 120 l8 -7 M100 134 l8 -7',
      role: 'ambient',
    },
    {
      d: 'M68 144 V154 M92 144 V154 M38 168 Q48 154 68 154 M92 154 Q112 154 122 168',
      role: 'soft',
    },
  ],

  // The pet-food shop he guards, shut and still standing: the long plank sign
  // across the front with nothing written on it, the arched double door, a
  // window either side, the hanging sign on its bracket, the side wall in shade
  // and the step. He sits in front of it in episode 6 (chapter 12). Burnt from
  // 7, in `eastBlueRedrawn`.
  'chouchou': [
    { d: 'M28 150 V64 M112 150 V64 M28 150 H112' },
    { d: 'M112 150 L134 138 V58 L124 58' },
    {
      d: 'M114.1 81 L121.2 68.6 M114 93.1 L131.3 63.2 M114.1 105 L132 74 M114 117.1 L131.9 86.1 M114.1 128.9 L132 98 M114.1 141 L131.9 110.1 M119.7 143.2 L132 121.9 M129.9 137.5 L131.9 134',
      role: 'ambient',
    },
    { d: 'M20 64 H120 V38 H20 Z', role: 'accent' },
    { d: 'M20 38 L28 32 H128 V58 L120 64 M120 38 L128 32', role: 'accent' },
    { d: 'M20 47 H120 M20 55.5 H120', role: 'soft' },
    { d: 'M56 150 V110 A14 14 0 0 1 84 110 V150' },
    { d: `M70 96 V150 ${dot(75, 128)}`, role: 'soft' },
    { d: 'M34 102 H50 V130 H34 Z M90 102 H106 V130 H90 Z' },
    { d: 'M42 102 V130 M34 116 H50 M98 102 V130 M90 116 H106', role: 'soft' },
    { d: 'M28 78 H12 M14 78 v4 M24 78 v4 M10 82 H28 V96 H10 Z' },
    { d: 'M50 150 L46 156 H94 L90 150', role: 'soft' },
    { d: 'M2 156 H42 M98 156 H158', role: 'ambient', dashed: true },
  ],

  // The iron cage his bite broke open: the box seen from a corner, the far
  // edges showing through the bars, the side hatched, and the two middle bars
  // of the front bitten through and splayed, in his colour. He breaks it
  // attacking Luffy in episode 6.
  'richie': [
    { d: 'M30 58 H114 L140 40 H56 Z' },
    { d: 'M30 160 H114 L140 142' },
    { d: 'M30 58 V160 M114 58 V160 M140 40 V142' },
    { d: 'M122.7 52 V154 M131.3 46 V148', role: 'soft' },
    {
      d: 'M118 72 l18 -12.4 M118 92 l18 -12.4 M118 112 l18 -12.4 M118 132 l18 -12.4',
      role: 'ambient',
    },
    { d: 'M47 58 V160 M97 58 V160' },
    {
      d: 'M64 58 V76 L52 92 M80 58 V76 L92 92 M64 160 V140 L53 126 M80 160 V140 L91 126',
      role: 'accent',
    },
    { d: 'M56 40 V142 H140 M30 160 L56 142', role: 'soft' },
    shadow(84, 176, 58),
  ],
  // A unicycle and a sabre: the wheel turned a little, with the tyre's
  // thickness on its far side, the spokes, the hub and the cranks, the saddle
  // with its underside in shade, and the curved sabre leant behind it. He
  // fights Zoro on it in episode 7 (chapter 16).
  'cabaji': [
    { d: 'M124 66 C121 106 112 142 98 176 C118 150 134 110 136 68' },
    { d: 'M130 72 C128 106 120 138 106 164', role: 'soft' },
    { d: 'M116 64 C118 58 140 60 142 67 C140 72 118 70 116 64 Z' },
    { d: 'M126 62 L128 42 M134 63 L135 43 M128 42 C129 37 134 38 135 43' },
    { d: 'M127.4 48 l7.4 0.8 M127 54 l7.6 0.8', role: 'soft' },
    { d: ellipse(66, 130, 27, 38), role: 'accent' },
    { d: 'M69 92 C104 93 104 167 69 168' },
    { d: ellipse(66, 130, 21.5, 31) },
    {
      d: 'M70.5 130 L87.5 130 M69.2 134.2 L81.2 151.9 M66 136 L66 161 M62.8 134.2 L50.8 151.9 M61.5 130 L44.5 130 M62.8 125.8 L50.8 108.1 M66 124 L66 99 M69.2 125.8 L81.2 108.1',
      role: 'soft',
    },
    { d: ellipse(66, 130, 4.5, 6) },
    { d: 'M60 130 L57 84 M72 130 L69 84 M55 84 H71 M62 84 V68' },
    {
      d: 'M46 64 C46 56 60 54 70 58 L86 62 C90 64 88 68 84 68 L64 69 C52 71 46 69 46 64 Z',
    },
    { d: 'M47.4 67.6 C50 72.6 58 73.4 64 72.6 L84 71', role: 'soft' },
    { d: 'M51 71 l1.2 2.4 M57 72.4 l0.8 2.4', role: 'ambient' },
    { d: 'M66 130 L80 148 M76 149 h10 M66 130 L53 114 M49 113 h8' },
    shadow(80, 176, 44),
  ],

  // The leather armour he puts on to face the pirates alone: the chestplate
  // standing empty, its neck open and dark inside, toggles down the front,
  // the stitched band, the side that turns away in shade, and his spear laid
  // in front of it. He faces Buggy in it in chapter 15 (episodes 6 and 7).
  'boodle': [
    {
      d: 'M54 63 L34 76 C46 82 48 94 40 104 C37 122 37 138 42 150 C62 160 94 160 112 150 C115 134 115 116 111 100 C104 92 104 80 109 72 L90 63',
      role: 'accent',
    },
    { d: ellipse(72, 64, 18, 6) },
    {
      d: 'M82.4 60.2 L83.7 62.4 M76.7 59.2 L78.5 62.5 M71.4 59.1 L73.4 62.5 M66.4 59.4 L68.1 62.4 M61.7 60.3 L63 62.5',
      role: 'ambient',
    },
    { d: 'M99 69 C101 100 101 130 99 156', role: 'soft' },
    {
      d: 'M101.4 91 L105.1 84.5 M101.3 103.1 L108.7 90.3 M101.3 115.2 L109.8 100.4 M101.3 127 L110.7 110.8 M101.3 139.1 L110.7 122.9 M103.4 147.5 L110.7 134.8',
      role: 'ambient',
    },
    { d: 'M64 70 V156 M55.5 68 L39 78.6 M89 68.4 L104.6 74.6', role: 'soft' },
    { d: 'M58 86 h12 M58 100 h12 M58 114 h12', role: 'soft' },
    { d: 'M38.5 128 C58 137 92 137 113.5 128', role: 'soft' },
    { d: 'M34 171 L118 161 M34 178 L118 168 M34 171 Q30 174.5 34 178' },
    { d: 'M118 159 V170 M123 158.6 V169.6' },
    {
      d: 'M123 160 C134 155 146 158 154 163 C146 168 134 170 123 168',
      role: 'soft',
    },
    { d: 'M123 164 L152 163', role: 'soft' },
    shadow(80, 188, 62),
  ],
  // A sail approaching the wooded headlands (episode 9, chapter 22).
  'syrup-village-arc': [
    {
      d: 'M7 117 Q7 98 20 94 Q15 75 32 70 Q37 46 54 57 Q69 55 69 75 M75 91 Q76 71 91 67 Q86 49 103 46 Q115 20 131 44 Q146 47 141 69 Q157 77 151 100 M83 112 Q90 94 105 99 Q113 79 127 92 Q143 87 154 106',
      role: 'accent',
    },
    {
      d: 'M82 124 Q119 114 154 117 L141 142 H99 M107 133 l6 -11 M126 132 l6 -13 M5 130 H18',
      role: 'ambient',
    },
    {
      d: 'M46 76 V149 M46 79 l18 6 -18 5 M45 94 Q65 108 78 137 Q62 132 46 138 M35 107 L18 138 L35 135 Z',
    },
    { d: 'M11 149 Q48 155 89 146 L75 163 H24 Z' },
    {
      d: 'M98 157 h31 M12 180 Q28 172 46 178 T83 178 T122 177',
      role: 'ambient',
    },
  ],
  // Syrup Village. Long nose in profile, patterned headscarf, curls and the
  // fork of his slingshot.
  'usopp': [...USOPP, ...USOPP_FORK],

  // A mansion on a hill, its gate at the foot, a path down to the shore.
  'syrup-village': [
    { d: 'M-4 156 C50 112 110 112 164 156' },
    { d: 'M50 116 V80 H110 V116 M46 80 L80 60 L114 80' },
    {
      d: 'M34 116 V92 H50 M110 92 H126 V116 M30 92 L42 82 L54 92 M106 92 L118 82 L130 92',
    },
    { d: 'M60 90 h10 v12 h-10z M90 90 h10 v12 h-10z M76 116 V100 h8 V116' },
    { d: 'M96 68 V56 h8 V72' },
    { d: 'M62 150 V128 M98 150 V128 M62 128 Q80 112 98 128', role: 'accent' },
    { d: 'M70 150 V132 M80 150 V126 M90 150 V132', role: 'accent' },
    { d: 'M80 150 q-16 12 -40 14', role: 'ambient', dashed: true },
    ...SEA.slice(2),
  ],

  // Her window in the mansion, open: the wall turned a little, the depth of
  // the jamb in shade, both casements swung out and the curtain drawn back to
  // one side as the episode 9 frames show them, the sill, and the branch
  // outside where Usopp sits to tell her his stories (chapter 24, episode 9).
  'kaya': [
    { d: 'M48 56 L104 64 V132 L48 138 Z' },
    { d: 'M48 56 L56 62 V132 M56 62 L104 68', role: 'soft' },
    {
      d: 'M48 70 l8 -4 M48 84 l8 -4 M48 98 l8 -4 M48 112 l8 -4 M48 126 l8 -4',
      role: 'ambient',
    },
    { d: 'M48 56 L28 46 V146 L48 138' },
    { d: 'M38 51 V142 M28 96 L48 97', role: 'soft' },
    { d: 'M104 64 L120 58 V138 L104 132' },
    { d: 'M112 61 V135 M104 98 L120 98', role: 'soft' },
    {
      d: 'M58 64 C76 68 92 70 102 70 C92 76 82 90 78 108 C76 116 72 120 66 120 C70 126 68 130 62 132',
      role: 'accent',
    },
    {
      d: 'M66 68 C70 86 66 104 70 118 M76 69 C80 84 78 100 76 112',
      role: 'soft',
    },
    { d: 'M40 138 L112 132 L118 136 L44 143 Z' },
    { d: 'M44 143 V148 L118 141 V136', role: 'soft' },
    {
      d: 'M160 156 C146 155 132 159 118 170 M146 156.4 C148 148 150 144 154 140',
      role: 'ambient',
    },
    {
      d: 'M134 160.6 C128 154 129 146 135 142 C138 149 138 155 134 160.6 Z M154 140 C148 136 148 128 152 122 C156 128 156 134 154 140 Z',
      role: 'ambient',
    },
  ],
  // The Cat Claws: one black glove, its far half in shade, the fingers bent
  // over the knuckles, a full-length blade from the tip of each finger and
  // the thumb, and the cuff open below. He takes them out of a bag to cut
  // Merry down in episode 12 (chapter 28).
  'kuro': [
    {
      d: 'M45.3 115.7 Q22.8 99.7 3.7 87.8 Q20.2 104.2 42.7 120.3 M58.3 96.8 Q42.1 60.5 27.5 31.6 Q37.5 63 53.7 99.2 M72.6 91.5 Q68.3 52.1 63.4 20.1 Q63.2 53 67.4 92.5 M88.6 92.4 Q96.8 53.5 102 21.5 Q91.6 52.8 83.4 91.6 M102.3 99.1 Q122.1 64.7 137 35.9 Q117.4 62.5 97.7 96.9',
      role: 'accent',
    },
    {
      d: 'M50 104 C50 96 62 92 64 98 M64 98 C64 88 76 86 78 94 M78 94 C80 86 92 88 92 96 M92 96 C96 90 106 94 104 102',
    },
    { d: 'M50 104 C48 118 50 136 58 148 H100 C106 134 108 118 104 102' },
    { d: 'M50 116 C42 114 38 118 40 124 C42 128 48 128 51 126', role: 'soft' },
    {
      d: 'M79.6 112.7 L84.1 104.9 M79.5 126.9 L92.1 105 M79.6 140.7 L100.2 105 M86.4 142.9 L100.3 118.9 M94.4 143 L98.2 136.5',
      role: 'ambient',
    },
    {
      d: 'M64 98 C66 104 66 112 64 120 M78 94 V118 M92 96 C90 104 90 112 92 120',
      role: 'soft',
    },
    { d: 'M57 148 C64 153 94 153 101 148 M57 148 L56 166 M101 148 L102 166' },
    { d: 'M56 166 C56 162 102 162 102 166 C102 171 56 171 56 166 Z' },
    shadow(80, 182, 40),
  ],
  // His ring mid-swing on its string, the edge of its thickness showing and its
  // path trailing behind it, over his heart-shaped glasses folded on the ground
  // with the dark lenses hatched. He swings it at Luffy on the cliff in episode
  // 10 (chapter 26). The Marine cap joins them from 128, in `eastBlueRedrawn`.
  'jango': [
    { d: 'M40 4 C52 28 72 46 90.1 65' },
    {
      d: ellipse(104, 82, 22, 15),
      role: 'accent',
      transform: 'rotate(50.8 104 82)',
    },
    {
      d: ellipse(104, 82, 13, 7.5),
      role: 'accent',
      transform: 'rotate(50.8 104 82)',
    },
    { d: 'M121 72 C129 82 130 96 121 102', role: 'soft' },
    {
      d: 'M79 83.9 A88.9 88.9 0 0 1 52.4 92 M91.3 104.6 A112.9 112.9 0 0 1 63.5 114.4',
      role: 'ambient',
    },
    { d: HEART, transform: 'translate(55 140) scale(1.4 1.15)' },
    { d: HEART, transform: 'translate(101 138) scale(1.2 1.05)' },
    { d: 'M71 133 Q78 128 86 131' },
    {
      d: 'M48 140 l8 -8 M54 146 l10 -10 M95 139 l7 -7 M100 144 l8 -8',
      role: 'ambient',
    },
    { d: 'M38 130 L116 125 M38 130 l-4 4 M116 125 l4 4', role: 'soft' },
    shadow(78, 168, 56),
  ],
  // The slim glasses case he collects for Klahadore, opened, with the lid
  // swung up and the new glasses folded inside: Kaya's present for his third
  // year in the house. He holds it out in episode 12 (chapter 28).
  'merry': [
    { d: 'M38 108 H122 A11 11 0 0 1 122 130 H38 A11 11 0 0 1 38 108 Z' },
    { d: 'M27 119 C27 138 38 145 54 145 H106 C122 145 133 138 133 119' },
    { d: 'M38 108 C29 104 28 82 40 76 H120 C132 82 131 104 122 108' },
    { d: 'M40 76 C48 69 112 69 120 76', role: 'soft' },
    {
      d: 'M44 102 C40 95 40 87 47 83 H113 C120 87 120 95 116 102',
      role: 'soft',
    },
    {
      d: `${ellipse(63, 120, 13, 7.5)} ${ellipse(97, 120, 13, 7.5)} M76 119 Q80 115 84 119 M50 120 L43 116 M110 120 L117 116`,
      role: 'accent',
    },
    { d: 'M46 115 H114', role: 'soft' },
    { d: 'M31 126 l6 -6 M38 130 l6 -6 M121 130 l6 -6', role: 'ambient' },
    shadow(80, 158, 56),
  ],

  // Their wooden swords, toys: a broad blade with a blunt rounded tip and
  // its thickness hatched, a block guard, a plain grip and the grain. One is
  // raised and the other lies on the ground. Ninjin and Piiman carry them in
  // chapter 23 (episode 9).
  'ninjin-piiman-and-tamanegi': [
    { d: WOODEN_BLADE, role: 'accent', transform: SWORD_RAISED },
    ...WOODEN_SWORD.map((stroke) => ({ ...stroke, transform: SWORD_RAISED })),
    { d: WOODEN_BLADE, transform: SWORD_LAID },
    ...WOODEN_SWORD.map((stroke) => ({ ...stroke, transform: SWORD_LAID })),
    shadow(80, 176, 58),
  ],

  // The collar he wears, in 3/4 from above with the inside of the band
  // hatched, and the big round cat's bell hanging from it in his colour: its
  // band, the slot and the hole at its foot, the side away from us hatched. He
  // wears it from his first panel in chapter 31, and fights Zoro in it in
  // episode 13.
  'buchi': [
    { d: ellipse(80, 62, 40, 14) },
    { d: 'M40 62 V71 A40 14 0 0 0 120 71 V62' },
    { d: 'M40.8 70 A40 14 0 0 1 119.2 70', role: 'soft' },
    {
      d: 'M50 66 l6 -6 M62 63 l6 -6 M92 63 l6 -6 M104 66 l6 -6',
      role: 'ambient',
    },
    { d: ellipse(80, 88, 5, 4.5) },
    { d: circle(80, 116, 24), role: 'accent' },
    {
      d: 'M56.5 110 Q80 119 103.5 110 M56.1 117 Q80 126 103.9 117',
      role: 'soft',
    },
    { d: `M80 140 V130 ${circle(80, 127.6, 2.4)}`, role: 'soft' },
    { d: 'M66 102 Q69 97 75 95', role: 'soft' },
    {
      d: 'M92 98 l6 -5 M97 108 l6 -5 M98 128 l6 -5 M93 137 l5 -4',
      role: 'ambient',
    },
    shadow(80, 172, 30),
  ],

  // One of his long clawed gloves: the forearm rising from its open cuff and
  // the paw bent over at the wrist the way he holds it up, four fingers
  // hanging and the long hooked claws in his colour, the dark leather hatched.
  // He goes at Zoro with them in episode 13.
  'sham': [
    { d: ellipse(36, 172, 12, 4.6), transform: 'rotate(30.5 36 172)' },
    { d: 'M26 166 L50 114 C46 84 70 56 100 56 C124 56 140 74 140 96 L140 104' },
    { d: 'M46 178 L80 132 C86 124 90 118 92 112' },
    {
      d: 'M92 112 C90 124 92 136 98 138 C104 140 106 132 104 120 M104 120 C104 134 108 142 114 142 C120 142 120 132 118 120 M118 120 C120 132 124 138 130 136 C136 134 134 124 132 114 M132 114 C134 122 140 124 142 118 C144 112 142 106 140 104',
    },
    {
      d: 'M98 138 Q98 154 86 158 M114 142 Q116 158 104 164 M130 136 Q134 152 122 158 M142 118 Q150 132 142 142',
      role: 'accent',
    },
    {
      d: 'M104 120 C104 110 102 102 98 96 M118 120 C118 108 116 100 112 94 M132 114 C132 104 130 96 126 90',
      role: 'soft',
    },
    {
      d: 'M30 156 l12 4 M37 143 l12 4 M44 131 l12 4 M52 117 l12 4',
      role: 'ambient',
    },
    {
      d: 'M112 60 l6 -5 M126 66 l6 -4 M135 78 l6 -3 M139 92 l6 -2',
      role: 'ambient',
    },
    shadow(84, 188, 44),
  ],
  // The caravel side on, bow to the left: the round hull with its deck seen
  // over the near gunwale and the underside hatched, the cabin aft, the sheep's
  // head with its curled horn at the prow, the main mast with its crow's
  // nest and square sail, the striped triangular sail on the mizzen, a pennant
  // on each. The Straw Hat Jolly Roger on the main sail is the accent. Luffy's
  // crew sails from Syrup Village in her in 18 (ch. 42); she is this again
  // from 167 (ch. 254), when the Flying Model is taken off. Patched, split,
  // refitted and burned in `eastBlueRedrawn`.
  'going-merry': GOING_MERRY,

  // The treasure chest he has been stuck in for twenty years, closed, in
  // 3/4: the curved lid and the iron bands over it, the planks, the far side
  // hatched, and the lock plate in his colour, lock and bands as the show
  // draws them. He keeps guard over the island of rare animals in it in
  // episode 18.
  'gaimon': [
    { d: 'M30 112 V170 H110 V112' },
    { d: 'M110 170 L136 156 V98' },
    { d: 'M30 112 C28 92 38 80 52 78 L126 78 C134 80 138 88 136 98' },
    { d: 'M30 112 H110 C108 92 116 80 126 78' },
    {
      d: 'M46 112 V170 M94 112 V170 M46 112 C45 94 52 82 66 79 M94 112 C93 94 100 82 114 79',
    },
    {
      d: 'M30 132 H46 M30 152 H46 M94 132 H110 M94 152 H110 M46 132 H62 M78 132 H94 M46 152 H94 M110 132 L136 118 M110 152 L136 138 M34 96 C40 88 46 84 54 82',
      role: 'soft',
    },
    {
      d: `M62 104 H78 V126 H62 Z ${circle(70, 112, 2.6)} M70 114.6 V120`,
      role: 'accent',
    },
    {
      d: 'M114 120 l16 -9 M114 134 l18 -10 M114 148 l18 -10 M116 162 l14 -8 M116 100 l12 -8',
      role: 'ambient',
    },
    shadow(84, 178, 58),
  ],
  // Her bamboo practice sword laid along the dojo's wooden step, its tip
  // capped, tied and strung, and her white-sheathed katana leaning against
  // the step: Wado Ichimonji, its oval guard and wrapped hilt above the edge,
  // the step's front hatched. Both are hers in Zoro's memory of episode 19.
  'kuina': [
    { d: 'M4 112 H129 M140 112 H156 M4 140 H122 M133 140 H156' },
    { d: 'M4 140 V160 M156 140 V160 M4 160 H117 M128 160 H156' },
    {
      d: 'M12 144 l8 12 M30 144 l8 12 M48 144 l8 12 M66 144 l8 12 M84 144 l8 12 M102 144 l8 12 M138 144 l8 12',
      role: 'ambient',
    },
    {
      d: 'M13.8 122.6 L94.2 117 M14.2 129.4 L94.7 123.7 M97.5 116.4 L124.3 114.5 Q128.8 118 124.9 122 L98.1 123.9 Z',
    },
    {
      d: 'M13.8 122.6 Q10.6 126.2 14.2 129.4 M28.8 121.6 L29.3 128.3 M35.6 121.1 L36 127.8 M17.4 125.8 L92.8 120.5',
      role: 'soft',
    },
    {
      d: 'M98.2 120.1 C98.5 123.8 97.7 126.9 96.6 127 C95.4 127 94.3 124.1 94 120.4 C93.8 116.7 94.5 113.6 95.7 113.6 C96.8 113.5 98 116.4 98.2 120.1 Z',
    },
    { d: 'M17.1 122 Q55.4 115.5 92.5 116.7', role: 'soft' },
    {
      d: 'M111.6 184.9 Q123.7 130.2 138.7 76.2 L147.5 78.4 Q135.4 133.1 120.4 187.1 Q115 189.9 111.6 184.9',
      role: 'accent',
    },
    { d: 'M113.3 177.1 L122.6 179.4 M137.3 82.1 L146 84.2', role: 'soft' },
    {
      d: 'M144.4 72 C149.5 73.3 153.4 75.4 153 76.7 C152.7 78.1 148.3 78.1 143.2 76.8 C138.1 75.6 134.3 73.5 134.6 72.1 C134.9 70.8 139.3 70.7 144.4 72 Z',
      role: 'accent',
    },
    { d: 'M140.9 70.6 L150.5 31.8 Q155.2 28.8 157.9 33.6 L148.2 72.4' },
    {
      d: 'M142.3 65.8 L150.2 63.6 L144.2 58 L152.2 55.9 L146.1 50.3 L154.1 48.1 L148.1 42.5 L156 40.4 L150 34.7',
      role: 'soft',
    },
    shadow(118, 188, 14),
  ],
  // One of the two Nakiri swords, laid on the diagonal: the broad blade
  // widening to its squared tip, the spine side hatched, the bevel along the
  // edge, the round guard in his colour seen in 3/4, the wrapped grip and its
  // cap. It has no sheath. He storms the ship with it in episode 19.
  'johnny': [
    {
      d: 'M58.4 116.7 L137.1 68.9 Q144 64.9 148.5 72.7 L155.7 87.1 L63.9 126.2 Z',
    },
    { d: 'M64.9 119.9 L150.1 83.4', role: 'soft' },
    {
      d: 'M69.1 111.1 L75.7 112.5 M84.4 101.7 L91.3 103.5 M99.8 92.2 L106.8 94.5 M115.1 82.8 L122.4 85.5 M130.4 73.4 L138 76.5',
      role: 'ambient',
    },
    {
      d: 'M54.5 124.8 A3.5 14 -30 1 0 60.5 121.3 A3.5 14 -30 1 0 54.5 124.8',
      role: 'accent',
    },
    { d: 'M54.5 124.8 Q47.6 114.9 48.8 111.9', role: 'accent' },
    { d: 'M52.9 121 L20.8 139.5 M56.9 128 L24.8 146.5' },
    { d: 'M18.9 145.3 A2.5 5 -30 1 0 23.3 142.8 A2.5 5 -30 1 0 18.9 145.3' },
    {
      d: 'M50.3 122.5 L49.1 132.5 L39.9 128.5 L38.7 138.5 L29.5 134.5 L28.3 144.5',
      role: 'soft',
    },
    shadow(82, 172, 54),
  ],
  // The barrel of limes the crew cures his scurvy with: the barrel in 3/4
  // with its staves and hoops and its far side hatched, the limes heaped over
  // its rim, a loose one on the deck, and a squeezed half in his colour, still
  // dripping. The barrel is the one in the episode 20 frame of the cure.
  'yosaku': [
    { d: ellipse(70, 98, 32, 9) },
    {
      d: 'M38 98 C33 118 33 142 40 162 Q70 174 100 162 C107 142 107 118 102 98',
    },
    { d: 'M37 114 Q70 126 103 114 M36 148 Q70 160 104 148' },
    {
      d: 'M56 107 C54 126 54 146 56 168 M84 107 C86 126 86 146 84 168',
      role: 'soft',
    },
    {
      d: 'M41 97 C41 87 59 87 59 97 M59 93 C59 83 77 83 77 93 M77 96 C77 86 95 86 95 96 M51 85 C51 75 67 75 67 85 M69 83 C69 73 85 73 85 83 M77 73 l1 -3',
    },
    { d: 'M95 124 l8 -5 M96 136 l8 -5 M96 158 l6 -4', role: 'ambient' },
    { d: 'M114 166 C114 180 142 180 142 166' },
    {
      d: `${ellipse(128, 166, 14, 5)} M128 166 L117 164.5 M128 166 L128 161 M128 166 L139 164.5 M128 166 L120 169.5 M128 166 L136 169.5`,
      role: 'accent',
    },
    {
      d: 'M128 144 q-3 6 0 7 q3 -1 0 -7 M122 152 q-2 4 0 5 q2 -1 0 -5',
      role: 'soft',
    },
    { d: 'M12 172 C12 165 28 165 28 172 C28 179 12 179 12 172 M28 172 l3 0' },
    shadow(76, 182, 56),
  ],
  // The restaurant ship with its fish figurehead and striped sails (episode 20).
  'baratie-arc': [
    { d: 'M43 37 V18 l17 6 -17 6 M116 30 V11 l17 6 -17 6' },
    {
      d: 'M12 37 H74 M18 37 Q9 53 17 67 H68 Q60 53 68 37 M85 30 H147 M91 30 Q82 46 90 60 H141 Q133 46 141 30',
    },
    {
      d: 'M34 37 Q26 52 33 67 M51 37 Q43 52 50 67 M107 30 Q99 45 106 60 M124 30 Q116 45 123 60',
      role: 'soft',
    },
    {
      d: 'M43 67 V79 L60 83 M116 60 V74 M54 111 V93 H139 V110 M48 93 L70 74 H123 L145 93 Z M70 93 L84 74',
    },
    { d: 'M72 111 v-7 M91 111 v-7 M110 111 v-7 M129 111 v-7' },
    {
      d: 'M59 120 Q110 123 154 110 L141 148 Q112 158 54 156 M67 144 Q113 145 146 132',
    },
    {
      d: 'M6 121 C26 97 64 109 64 137 Q64 164 30 162 Q14 161 6 148 Q26 150 32 136 Q14 135 6 121 Z M48 126 Q40 143 53 155',
      role: 'accent',
    },
    { d: circle(30, 122, 5) },
    ...SEA.slice(1),
  ],
  // Baratie, episode 20. Side-swept fringe, spiral brow and cigarette.
  'sanji': [
    ...SANJI_FRINGE,
    ...SANJI_SMOKE,
    { d: 'M42 150L65 174L78 163L91 174L114 145M69 171L75 182H84L89 172' },
  ],

  // A restaurant that is also a ship: a hull with portholes, the dining
  // deck and its chimney, and a fish's head for a prow.
  'baratie': [
    { d: 'M14 126 Q80 122 146 126 L136 154 H24z' },
    { d: `${circle(60, 140, 3)} ${circle(80, 140, 3)} ${circle(100, 140, 3)}` },
    { d: 'M50 126 V96 H120 V126 M46 96 H124' },
    { d: 'M58 104 h10 v10 h-10z M76 104 h10 v10 h-10z M94 104 h10 v10 h-10z' },
    { d: 'M104 96 V78 h8 V96' },
    { d: 'M108 74 q-6 -8 0 -16 q6 -8 0 -16', role: 'ambient', dashed: true },
    { d: 'M40 126 C10 126 -2 104 10 88 C20 76 40 78 46 90', role: 'accent' },
    { d: circle(26, 94, 3), role: 'accent' },
    { d: 'M10 100 L28 104 M12 106 l4 4 l4 -4 l4 4 l4 -4', role: 'accent' },
    {
      d: 'M144 126 l14 -16 l-2 16 l2 16z M76 96 L86 78 L96 96',
      role: 'accent',
    },
    ...SEA,
  ],

  // His toque, nearly as tall as he is: the pleated puff on top, the tall
  // crown with its folds, the band, the far side hatched, and the crossed
  // stitches the show draws down its front, in his colour. He kicks Luffy
  // into service in it in episode 20.
  'zeff': [
    { d: 'M52 152 C50 120 48 92 46 68 M108 152 C110 120 112 92 114 68' },
    {
      d: 'M46 68 C34 64 32 46 46 40 C50 26 110 26 114 40 C128 46 126 64 114 68 C96 74 64 74 46 68',
    },
    {
      d: 'M58 66 C54 54 56 42 64 34 M80 70 V30 M102 66 C106 54 104 42 96 34',
      role: 'soft',
    },
    {
      d: 'M52 152 V166 M108 152 V166 M52 152 Q80 162 108 152 M52 166 Q80 176 108 166',
    },
    {
      d: 'M64 146 C62 122 60 98 58 76 M96 146 C98 122 100 98 102 76',
      role: 'soft',
    },
    { d: 'M80 78 V150', role: 'soft' },
    {
      d: 'M74 86 l12 10 M86 86 l-12 10 M74 102 l12 10 M86 102 l-12 10',
      role: 'accent',
    },
    {
      d: 'M104 90 l8 -6 M105 108 l8 -6 M106 126 l7 -5 M107 144 l6 -4 M116 54 l6 -4',
      role: 'ambient',
    },
    shadow(80, 184, 40),
  ],
  // The plate of rice Sanji brings him outside at 21, set back on the table,
  // and in front of it his pair of tonfa laid side by side: each a long bar
  // with a short handle across its end and an iron ball weighting the other,
  // the balls hatched dark, the near one over the far. He breaks Pearl's
  // iron shield with them in 27 (ch. 59), in the same arc. The plate goes
  // cold at 29 and steams again at 1150, in `eastBlueRedrawn`.
  'gin': [...GIN_RICE_SET_BACK, ...GIN_TONFA, shadow(80, 194, 62)],

  // His iron knuckle in his colour, four rings on a curved grip with a bolt
  // over each, its far end hatched; behind it, the soup he drops a fly into to
  // blame Sanji. Both are at his table at the Baratie in episode 20. A second
  // knuckle replaces the soup from 128, in `eastBlueRedrawn`.
  'fullbody': [
    { d: ellipse(54, 90, 40, 11) },
    { d: 'M14 90 Q16 96 22 98 M94 90 Q92 96 86 98 M22 98 Q54 110 86 98' },
    { d: ellipse(54, 91, 26, 6), role: 'soft' },
    { d: 'M58 90 h0.01 M58 90 q-7 -7 -10 -1 M58 90 q3 -9 9 -6', role: 'soft' },
    {
      d: `${ellipse(62, 138, 11, 12)} ${ellipse(84, 134, 11, 12)} ${ellipse(106, 131, 11, 12)} ${ellipse(127, 129, 10, 12)}`,
      role: 'accent',
    },
    {
      d: `${ellipse(62, 139, 6, 7)} ${ellipse(84, 135, 6, 7)} ${ellipse(106, 132, 6, 7)} ${ellipse(127, 130, 5, 7)}`,
    },
    {
      d: 'M52 146 C54 164 70 170 92 166 C116 162 132 154 136 138 M60 150 C66 160 80 160 92 158 C110 154 124 148 130 140',
    },
    { d: 'M62 126 l-1 -7 M84 122 v-7 M106 119 l1 -7 M127 117 l1 -7' },
    { d: 'M137 124 l5 -3 M138 134 l4 -3', role: 'ambient' },
    shadow(94, 180, 50),
  ],

  // A Baratie cook's cap, short and pleated with its far side hatched, and
  // his dark glasses folded on the counter beside it in his colour, the lenses
  // hatched: the one thing the show gives him that the other cooks lack. He
  // wears them to warn the kitchen about Krieg in episode 21.
  'carne': [
    { d: 'M36 136 V148 M96 136 V148 M36 148 A30 8 0 0 0 96 148' },
    { d: 'M36 136 A30 8 0 0 0 96 136' },
    { d: 'M36 136 C35 120 33 104 32 90 M96 136 C97 120 99 104 100 90' },
    {
      d: 'M32 90 C18 86 18 68 34 64 C40 52 92 52 98 64 C114 68 114 86 100 90 Q66 98 32 90',
    },
    {
      d: 'M48 140 C46 124 45 108 44 96 M66 142 V98 M84 140 C86 124 87 108 88 96',
      role: 'soft',
    },
    { d: 'M48 92 C44 82 46 70 52 64 M84 92 C88 82 86 70 80 64', role: 'soft' },
    { d: 'M90 108 l8 -6 M91 122 l7 -5 M103 76 l7 -5', role: 'ambient' },
    {
      d: `${ellipse(112, 166, 10, 7.5)} ${ellipse(138, 166, 10, 7.5)} M122 165 Q125 161 128 165`,
      role: 'accent',
    },
    { d: 'M102 164 L98 158 L132 154 M148 164 L150 158 L118 154', role: 'soft' },
    {
      d: 'M106 168 l7 -7 M111 171 l7 -7 M132 168 l7 -7 M137 171 l7 -7',
      role: 'ambient',
    },
    shadow(70, 180, 40),
    shadow(125, 180, 22),
  ],

  // The chair he breaks with one blow while Gin is still sitting in it: the
  // seat split in two and sagging, the break in his colour, the backrest
  // leaning off one half, the legs splayed and splinters flying. Episode 21.
  'patty': [
    { d: 'M30 124 L54 108 L84 120 L64 138 Z' },
    { d: 'M30 124 V130 L64 144 V138' },
    { d: 'M54 108 L48 52 M68 114 L64 58 M48 52 Q56 48 64 58' },
    { d: 'M50 70 L65 74 M51 84 L66 88', role: 'soft' },
    { d: 'M92 122 L124 108 L132 122 L100 140 Z' },
    { d: 'M100 140 V146 L132 128 V122' },
    {
      d: 'M84 120 L80 124 L83 127 L77 131 L80 134 L64 138 M92 122 L96 126 L92 130 L98 134 L94 137 L100 140',
      role: 'accent',
    },
    {
      d: 'M33 130 L22 174 M62 144 L66 178 M128 128 L140 172 M106 142 L104 178 M120 112 L124 150',
    },
    {
      d: 'M86 112 l-4 -8 M90 112 l3 -9 M88 140 l-3 8 M94 142 l4 6',
      role: 'soft',
    },
    { d: 'M106 144 l-1 30 M135 132 l10 36', role: 'ambient' },
    shadow(82, 184, 64),
  ],
  // One shoulder plate of his gilded armour in his colour, turned so its face
  // is away from us: the rivets along its ridge, the fur along its rim, its far
  // side hatched, and the two gun barrels that slide out beneath it, smoking.
  // He opens fire on the cooks with them in episode 22. The Daisenso the plates
  // lock into at 28 (ch. 64) breaks in the same fight, so it is no stage (#2324).
  'don-krieg': [
    { d: 'M20 112 C14 66 56 34 104 38 C138 42 152 74 146 102', role: 'accent' },
    { d: 'M20 112 C40 128 118 126 146 102', role: 'accent' },
    { d: 'M30 82 C40 62 62 50 84 46', role: 'soft' },
    { d: 'M34 104 C40 78 72 60 108 62 C124 64 136 72 140 84', role: 'soft' },
    {
      d: dots([
        [42, 90],
        [58, 74],
        [78, 66],
        [100, 63],
        [120, 68],
      ]),
      role: 'soft',
    },
    {
      d: 'M24 118 q4 6 9 3 q4 6 9 3 q4 6 9 3 q4 6 9 3 q4 6 9 2 q4 6 9 1 q4 5 9 0 q4 5 9 -2 q4 4 9 -3 q4 3 9 -5 q4 2 7 -7',
      role: 'soft',
    },
    { d: 'M134 54 l10 -6 M140 70 l10 -6 M142 86 l8 -5', role: 'ambient' },
    {
      d: 'M46 134 L126 142 M46 144 L124 152 M52 150 L126 166 M50 160 L122 176',
    },
    { d: `${ellipse(126, 147, 3, 5)} ${ellipse(125, 171, 3, 5.5)}` },
    {
      d: 'M132 140 q8 -6 12 2 q6 2 2 8 M132 166 q8 -4 12 2 q4 4 -2 8',
      role: 'ambient',
    },
    shadow(84, 186, 50),
  ],
  // His iron chest plate in 3/4, with rivets round the rim and the bars of
  // its face and the rim's thickness hatched. In front of it is one of his
  // small hand shields nearly edge on, its far side hatched, the pearl set in
  // it standing off its face in his colour. Behind them licks the fire he
  // lights when he first bleeds. Episode 25.
  'pearl': [
    {
      d: 'M30 58 C18 48 16 34 24 20 C26 30 32 34 36 32 C34 20 40 8 50 2 C50 14 54 20 60 22 C62 12 70 4 78 2 C74 14 80 24 84 34',
      role: 'soft',
    },
    { d: ellipse(58, 96, 40, 47) },
    { d: 'M58 49 C86 49 106 70 106 96 C106 122 86 143 58 143' },
    { d: ellipse(58, 96, 32, 38), role: 'soft' },
    {
      d: 'M58 58 V134 M26 96 H90 M42 70 C49 73 51 80 47 85 M74 70 C67 73 65 80 69 85 M42 122 C49 119 51 112 47 107 M74 122 C67 119 65 112 69 107',
      role: 'soft',
    },
    {
      d: dots([
        [58, 52],
        [22, 96],
        [32, 66],
        [84, 66],
        [32, 126],
      ]),
    },
    {
      d: 'M110 92 C100 92 96 120 96 142 C96 164 100 186 110 186 C120 186 124 164 124 142 C124 120 120 92 110 92 Z',
    },
    {
      d: 'M110 92 C114 98 117 120 117 142 C117 164 114 182 110 186',
      role: 'soft',
    },
    {
      d: 'M99 112 l7 -4 M97 130 l7 -4 M97 148 l7 -4 M98 166 l7 -4',
      role: 'ambient',
    },
    { d: 'M124 124 C146 124 146 160 124 160', role: 'accent' },
    { d: 'M131 131 Q136 134 137 140', role: 'soft' },
    shadow(84, 192, 52),
  ],
  // Baratie, episode 24. Plumed hat, pointed sideburns and the crucifix
  // pendant.
  'dracule-mihawk': [
    { d: 'M38 68L51 27Q81 13 109 27L119 63M44 52Q80 41 117 52' },
    { d: 'M7 56Q69 88 153 48Q133 106 7 76ZM7 56V76' },
    {
      d: 'M107 64C107 18 143 2 153 14L140 19L148 23L130 28L138 30Q119 40 107 64Z',
      role: 'accent',
    },
    { d: 'M107 65Q117 26 141 17M25 72Q76 86 122 70', role: 'soft' },
    {
      d: 'M42 84L51 121L54 92M118 82L109 121L106 92M61 113L77 107M83 107L99 113M67 124L80 147L93 124L80 130Z',
    },
    { d: 'M44 116L72 152M116 116L88 152' },
    { d: 'M76 149H84V157H97V165H84V188H76V165H63V157H76Z' },
    { d: 'M55 35l5 10M64 32l5 11M73 30l5 12', role: 'ambient' },
  ],

  // Arlong Park from the sea (episode 31, chapter 69).
  'arlong-park': [
    ...ARLONG_TOWER_TOP,
    { d: 'M54 104 V114 M106 104 V114' },
    ...ARLONG_PARK_SHORE,
  ],

  // His ushanka in 3/4 with the Kiribachi laid in front of it: the long
  // black blade, six shark's teeth along one side, flat towards the grip,
  // hatched dark with their edges drawn in; a katana's grip with its wrap
  // and no guard. He wears the hat from his first scene at Arlong Park in
  // episode 31, and takes the sword out of his armoury against Luffy in 42
  // (ch. 92), in the same arc.
  'arlong': [
    ...ARLONG_USHANKA,
    { d: 'M35.8 157.3 L159.6 150.8 Q161.8 153.7 159.9 156.8 L36.1 163.3' },
    {
      d: 'M41.1 163.1 L42.3 185 Q48.8 171.5 59.1 162.1 M60.7 162 L61.8 184 Q68.3 170.4 78.7 161.1 M80.3 161 L81.4 183 Q87.9 169.4 98.2 160.1 M99.8 160 L101 182 Q107.5 168.4 117.8 159 M119.4 159 L120.6 180.9 Q127 167.4 137.4 158 M139 157.9 L140.1 179.9 Q146.6 166.3 156.9 157',
    },
    {
      d: 'M45.2 179.4 Q50.4 169.2 55.1 162.9 M64.7 178.3 Q70 168.2 74.7 161.9 M84.3 177.3 Q89.6 167.1 94.3 160.9 M103.9 176.3 Q109.2 166.1 113.8 159.8 M123.5 175.3 Q128.7 165.1 133.4 158.8 M143 174.2 Q148.3 164.1 153 157.8',
      role: 'soft',
    },
    {
      d: 'M45.3 165.8 L45.8 175.8 M64.8 164.8 L65.4 174.8 M84.4 163.8 L84.9 173.8 M104 162.8 L104.5 172.8 M123.6 161.7 L124.1 171.7 M143.1 160.7 L143.6 170.7',
      role: 'ambient',
    },
    {
      d: 'M35.7 156.3 L8.8 157.7 Q3.8 158 4 162 Q4.2 166 9.2 165.7 L36.2 164.3 Z',
    },
    {
      d: 'M10.8 157.6 L15.8 165.4 L20 157.2 L25 164.9 L29.2 156.7 L34.2 164.4 M11.2 165.6 L15.4 157.4 L20.4 165.1 L24.6 156.9 L29.6 164.7 L33.7 156.4',
      role: 'soft',
    },
    shadow(82, 190, 70),
  ],
  // His six swords, one for each hand, stacked as he holds them out: curved
  // blades with their bevels, the round guards in 3/4 as the accent, the
  // wrapped grips. He arrives at Arlong Park in episode 31 (ch. 69) and
  // bursts out of the rubble with all six against Zoro in 39 (ch. 84), in
  // the same arc. Zoro breaks them in 39 (ch. 85), in `eastBlueRedrawn`.
  'hatchan': HATCHAN_SWORDS,
  // His karate gi laid out front on: short sleeves with their cuffs, the
  // lapels crossed, the far side hatched, and the black belt round the waist
  // as the accent, hatched as dark cloth, knotted with both ends hanging. He
  // wears it from his first scene in 31; Arlong calls him by name in 36.
  'kuroobi': [
    {
      d: 'M58 40 L28 50 L12 92 L34 100 L42 78 L44 156 H116 L118 78 L126 100 L148 92 L132 50 L102 40',
    },
    { d: 'M12 92 C16 88 32 94 34 100 M148 92 C144 88 128 94 126 100' },
    { d: 'M58 40 Q80 48 102 40 M58 40 L96 112 M102 40 L74 92' },
    { d: 'M66 42 L100 108 M80 124 L77 156', role: 'soft' },
    {
      d: 'M43 110 C60 115 100 115 117 110 V122 C100 127 60 127 43 122 Z',
      role: 'accent',
    },
    {
      d: 'M72 108 C76 104 86 104 90 108 L92 126 C86 130 74 130 70 126 Z M74 128 L64 168 L75 170 L80 130 M86 128 L98 166 L87 168 L82 130',
      role: 'accent',
    },
    {
      d: 'M48 122 l7 -10 M56 124 l7 -11 M62 125 l6 -10 M96 125 l6 -11 M104 124 l6 -11 M110 123 l6 -10 M72 122 l10 -12 M79 125 l9 -11 M67 158 l8 -4 M70 146 l7 -4 M89 148 l7 3 M93 160 l6 3',
      role: 'ambient',
    },
    {
      d: 'M126 60 l8 -5 M130 72 l8 -5 M110 140 l6 -6 M108 150 l6 -6',
      role: 'ambient',
    },
    shadow(80, 184, 48),
  ],
  // His striped vest, open down the front, and beside it the string of beads
  // that he wears with it. He brings Usopp to Arlong Park in it
  // in 33 (ch. 73), where Arlong first calls him by name. The water he spits
  // is drawn from 34, in `eastBlueRedrawn`.
  'chew': [
    ...CHEW_VEST,
    { d: CHEW_BEADS, role: 'accent' },
    shadow(124, 186, 30),
  ],
  // Her house among the mandarin trees in 3/4, the far wall and roof
  // hatched, the fruit as the accent. Usopp wakes up in it in 32 (ch. 70): "I
  // grow tangerines here."
  'nojiko': [
    { d: 'M50 152 V108 H102 V152 M102 108 L122 96 V142 L102 152' },
    { d: 'M44 110 L76 82 L108 110 M76 82 L96 70 L128 96 L122 100' },
    {
      d: 'M106 116 l12 -7 M106 128 l12 -7 M106 140 l12 -7 M100 78 l10 -6 M110 84 l8 -5',
      role: 'ambient',
    },
    {
      d: 'M70 152 V128 H84 V152 M56 116 h10 v10 h-10 z M88 116 h10 v10 h-10 z',
      role: 'soft',
    },
    {
      d: `${circle(24, 112, 20)} ${circle(142, 124, 16)} M24 132 V154 M142 140 V154`,
    },
    {
      d: `${circle(16, 108, 3.5)} ${circle(32, 118, 3.5)} ${circle(26, 98, 3.5)} ${circle(136, 120, 3.5)} ${circle(148, 130, 3.5)}`,
      role: 'accent',
    },
    { d: 'M38 116 l5 -3 M36 126 l5 -3 M152 128 l4 -3', role: 'ambient' },
    { d: 'M2 154 H158', role: 'ambient' },
  ],
  // His peaked police cap, turned 3/4: the wide flat crown, the band with its
  // pattern, the black peak jutting forward and hatched, and the pinwheel stuck
  // in the top on its stick. He wears it from his first scene in 32 (ch. 71).
  // The pinwheel comes off the cap at 44, in `eastBlueRedrawn`.
  'genzo': [
    {
      d: 'M16 80 C26 64 112 60 144 72 C150 76 144 84 124 86 C92 90 38 90 16 80 Z',
    },
    { d: 'M18 84 C20 92 34 98 46 100 M142 78 C142 90 130 98 120 100' },
    { d: 'M46 100 C66 104 104 104 120 100 V118 C104 124 66 124 46 120 Z' },
    { d: 'M52 111 q5 -4 10 0 t10 0 t10 0 t10 0 t10 0', role: 'soft' },
    { d: 'M46 120 C32 124 16 134 14 142 C34 148 66 140 84 124' },
    {
      d: 'M22 142 l7 -7 M32 143 l9 -9 M44 141 l9 -9 M56 137 l9 -9 M68 132 l6 -6',
      role: 'ambient',
    },
    { d: 'M128 88 l8 -5 M124 98 l8 -5', role: 'ambient' },
    { d: 'M82 72 V40', role: 'soft' },
    {
      d: 'M83.9 36.7 L104.6 44.2 L92.6 51.4 L81.1 38.3 M81.3 37.9 L73.8 58.6 L66.6 46.6 L79.7 35.1 M80.1 35.3 L59.4 27.8 L71.4 20.6 L82.9 33.7 M82.7 34.1 L90.2 13.4 L97.4 25.4 L84.3 36.9',
      role: 'accent',
    },
    { d: circle(82, 36, 2.5), role: 'accent' },
    shadow(80, 158, 56),
  ],
  // A mandarin from her grove in 3/4, its leaf and stem, the far side
  // hatched, the fruit itself as the accent. Episode 34 gives only her name,
  // and 32 the mandarin house the girls grew up in. Her cigarette joins it
  // from 35, in `eastBlueRedrawn`.
  'bell-mere': [
    { d: BELL_MERE_MANDARIN, role: 'accent' },
    { d: 'M72 80 V70 M66 82 q6 3 12 0', role: 'soft' },
    {
      d: 'M72 70 C82 56 100 54 112 60 C100 72 86 74 72 70 Z M76 69 C88 66 98 63 106 61',
      role: 'soft',
    },
    { d: 'M36 104 Q40 94 50 90', role: 'soft' },
    {
      d: 'M104 112 l10 -6 M102 126 l14 -8 M96 140 l14 -8 M88 150 l10 -6',
      role: 'ambient',
    },
    shadow(72, 166, 50),
  ],
  // His Marine cap with the mouse ears it was cut into, in 3/4 with its back
  // hatched, sitting on two banded bundles of notes, the kind Arlong pays him
  // with in episode 31.
  'nezumi': [
    { d: 'M108 114.3 C111 91.2 92 76.5 74 76.5 C58 76.5 48 89.1 50 112.2' },
    {
      d: 'M108 114.3 C94 122.7 62 122.7 50 112.2 M109 105.9 C94 114.3 62 114.3 50 103.8',
      role: 'soft',
    },
    {
      d: 'M108 114.3 C116 120.6 120 126.9 114 130.1 C102 132.2 84 128 74 121.7',
    },
    {
      d: 'M100 82.1 A9.7 9.7 0 1 0 84.4 77.1 M69.6 77.1 A8.2 8.2 0 1 0 56.8 83.2',
      role: 'accent',
    },
    {
      d: 'M56 89.1 L51 86 M53 96.5 L49 93.3 M52 103.8 L49 101.7',
      role: 'ambient',
    },
    {
      d: 'M22 146 h96 v14 h-96 Z M118 146 l18 -14 v14 l-18 14 M22 146 l14 -10 M118 146 l4 -3',
    },
    {
      d: 'M36 132 h76 v14 M36 132 v14 M36 132 l16 -12 h10 M124 120 h4 l-16 12 M128 120 v14 l-16 12',
    },
    { d: 'M60 146 v14 M74 146 v14 M66 132 v14 M80 132 v14', role: 'soft' },
    { d: 'M26 153 H57 M77 153 H114 M40 139 H63 M83 139 H108', role: 'soft' },
    {
      d: 'M118 156 l12 -9.3 M118 151.5 l12 -9.3 M112 142 l10 -7.8 M112 137.5 l10 -7.8',
      role: 'ambient',
    },
    shadow(80, 174, 64),
  ],

  // The top of his head breaking the sea, his two horns curving up in his
  // colour, and the tow line running taut to the small boat he is made to
  // pull to Arlong Park once Luffy and Sanji have beaten him (ep. 33).
  'momoo': [
    { d: 'M72 158 C72 136 86 124 102 124 C118 124 132 136 132 158' },
    { d: 'M82 132 C70 128 62 116 62 98 C68 110 76 118 88 126', role: 'accent' },
    {
      d: 'M122 132 C134 128 142 116 142 98 C136 110 128 118 116 126',
      role: 'accent',
    },
    { d: 'M60 158 q6 -8 14 -4 M130 154 q8 -4 14 4', role: 'ambient' },
    { d: 'M76 150 L36 140' },
    { d: 'M8 146 H40 L34 158 H14 Z' },
    { d: 'M22 146 V112 M22 114 h14 v26 h-14', role: 'soft' },
    ...SEA,
  ],
  // The scaffold close, from the quay: its legs and cross-bracing, the far
  // face hatched, and the deck with its rail on top, in the accent, between
  // a house on either side of the square. Luffy goes to see it in episode 48
  // (ch. 96); Roger died on it.
  'loguetown': [
    { d: 'M54 144 L62 64 M98 144 L92 64 M110 138 L104 58' },
    {
      d: 'M56.6 117 L94.4 91 M96 117 L59.2 91 M59.2 91 L92.6 64 M94.4 91 L62 64 M56.6 117 H96 M59.2 91 H94.4',
      role: 'soft',
    },
    {
      d: 'M100 132 l8 -6 M99 114 l7 -6 M97 96 l7 -6 M96 78 l7 -6',
      role: 'ambient',
    },
    ...LOGUETOWN_DECK,
    ...LOGUETOWN_SQUARE,
  ],
  // Mandarin trees at the edge of the village, their round crowns hatched on
  // the far side and the fruit in the accent, and the small house behind
  // them where Nami grew up (32, ch. 71).
  'cocoyasi-village': [
    { d: 'M0 150 H160', role: 'ambient' },
    { d: house(112, 34, 118, 102) },
    { d: 'M115 124 h7 v7 h-7 z', role: 'soft' },
    {
      d: 'M14 110 C8 94 20 80 34 82 C40 70 60 72 62 86 C72 92 68 112 56 116 C48 122 22 120 14 110 Z',
    },
    {
      d: 'M36 150 V118 M44 150 V118 M40 128 l-8 -8 M41 126 l7 -7',
      role: 'soft',
    },
    {
      d: 'M72 116 C68 104 76 94 86 96 C92 88 106 90 106 100 C112 106 108 118 100 120 C94 124 78 124 72 116 Z',
    },
    { d: 'M86 150 V122 M92 150 V122', role: 'soft' },
    {
      d: 'M58 92 l5 -3 M60 102 l6 -3 M58 112 l5 -3 M102 104 l4 -2 M100 113 l5 -3 M146 130 l4 -3 M146 142 l4 -3',
      role: 'ambient',
    },
    {
      d: `${circle(26, 98, 2.6)} ${circle(40, 90, 2.6)} ${circle(50, 104, 2.6)} ${circle(30, 110, 2.6)} ${circle(84, 104, 2.6)} ${circle(96, 100, 2.6)} ${circle(90, 112, 2.6)}`,
      role: 'accent',
    },
    ...SEA,
  ],
  // The execution scaffold above the port (episode 1).
  'loguetown-arc': [
    { d: 'M53 127 L64 44 M107 127 L96 44', role: 'soft' },
    {
      d: 'M48 44 V32 H112 V44 Z M55 32 V20 M105 32 V20 M55 23 H105',
      role: 'accent',
    },
    { d: 'M54 125 L101 83 H59 L96 44 M64 44 L101 83 M59 83 L106 125' },
    {
      d: 'M13 68 q8 -3 13 5 q4 -10 14 -11 M118 81 q6 -5 12 1 q3 -10 14 -11',
      role: 'ambient',
    },
    {
      d: 'M9 151 V116 H43 V151 M5 116 L26 93 L47 116 M117 151 V111 H151 V151 M113 111 L134 88 L155 111 M26 132 V151 M134 126 V136',
    },
    {
      d: 'M43 151 V127 H117 V151 M55 151 v-9 a7 7 0 0 1 14 0 v9 M91 151 v-9 a7 7 0 0 1 14 0 v9',
    },
    { d: 'M4 151 H156', role: 'ambient' },
    ...SEA.slice(1),
  ],
  // Loguetown (49). Two cigars, a swept-back crop and a fleece collar.
  'smoker': [
    ...SMOKER_HEAD,
    { d: 'M145 90C157 72 123 71 139 51Q151 37 135 28', role: 'soft' },
  ],

  // Shigure in its sheath, laid on the diagonal: the wrapped grip, the
  // four-petalled guard in 3/4, the sheath's dark upper half hatched and its
  // pale lower half plain. Below it on the table lie her glasses, folded, in
  // her colour. She collects the sword from the arms shop in episode 49.
  'tashigi': [
    {
      d: 'M14 54 L38.1 69.1 M19.4 45.4 L43.5 60.5 M14 54 A5.1 2.5 122.1 0 1 19.4 45.4',
    },
    {
      d: 'M16 55.2 L24.3 48.5 M21.4 46.6 L18.9 57.1 M19.9 57.7 L28.2 50.9 M25.3 49.1 L22.8 59.5 M23.8 60.1 L32.1 53.4 M29.2 51.5 L26.7 62 M27.7 62.5 L36 55.8 M33 54 L30.6 64.4 M31.5 65 L39.9 58.2 M36.9 56.4 L34.5 66.8 M35.4 67.4 L43.8 60.7 M40.8 58.8 L38.4 69.3',
      role: 'soft',
    },
    {
      d: 'M37.3 69.1 C29.1 74.4 41.8 82.3 43 72.7 C44.2 81.1 57 60.8 48.9 63.4 C57 58 44.4 50.1 43.1 59.7 C41.9 51.3 29.2 71.7 37.3 69.1 Z',
    },
    {
      d: 'M42 73.2 A6.5 2.6 122.1 0 0 48.9 62.2 M42 73.2 L144.5 137.5 M48.9 62.2 L151.5 126.5 M144.5 137.5 A6.5 3.9 122.1 0 0 151.5 126.5',
    },
    {
      d: 'M88.3 102.2 A6.5 2.6 122.1 0 0 95.2 91.2 M135.2 131.6 A6.5 2.6 122.1 0 0 142.1 120.6',
      role: 'soft',
    },
    {
      d: 'M46.4 75.2 L56.4 67.7 M51.9 78.6 L61.8 71.1 M57.3 82.1 L67.3 74.5 M62.8 85.5 L72.7 77.9 M68.2 88.9 L78.2 81.3 M73.7 92.3 L83.6 84.8 M79.1 95.7 L89.1 88.2 M84.6 99.2 L94.6 91.6',
      role: 'ambient',
    },
    {
      d: 'M26.7 152.8 L51.1 146.4 L53.8 160 L30.5 165 Z M63.6 145.1 L88 138.8 L90.8 153.6 L66.2 158.7 Z M51.7 151.4 Q57.3 145.8 64 148.9',
      role: 'accent',
    },
    { d: 'M26.8 154 L60.3 137.9 M88.2 140 L54.9 134.7', role: 'soft' },
    shadow(84, 176, 60),
  ],
  // His storm-tossed hood framing the diamond pattern of his tattoo (53).
  'monkey-d-dragon': [
    {
      d: 'M17 121 Q31 104 33 72 C37 22 65 34 85 12 C115 22 125 61 119 95 L150 124 Q119 124 90 145 L77 171 Q53 143 17 121 Z',
    },
    { d: 'M37 111 Q48 50 91 39 Q115 63 108 109 L78 146 Z' },
    {
      d: 'M41 77 Q51 42 79 35 M92 21 Q109 33 110 51 M25 121 Q55 123 78 146 Q107 116 135 118',
      role: 'soft',
    },
    {
      d: 'M96 56 L72 76 L96 96 L72 116 M72 56 L96 76 L72 96 L96 116 M84 62 l5 4 -5 4 -5 -4 Z M84 82 l5 4 -5 4 -5 -4 Z M84 102 l5 4 -5 4 -5 -4 Z',
      role: 'accent',
    },
    {
      d: 'M45 102 l9 -9 M49 89 l10 -10 M52 76 l11 -11 M110 107 l7 -7 M117 110 l5 -5',
      role: 'ambient',
    },
    {
      d: 'M7 147 C39 134 88 189 142 150 C161 136 141 125 134 139 Q131 146 140 144 M37 163 Q74 187 113 174',
      role: 'soft',
    },
    {
      d: 'M18 48 l-7 18 M36 20 l-6 15 M145 49 l-8 20 M134 85 l-6 15 M18 86 l-8 19',
      role: 'ambient',
    },
    shadow(80, 190, 46),
  ],

  // Its back arching out of the sea, the striped fin running along the ridge
  // and the far side hatched, a second fin standing off to the right, and the
  // bandit's rowboat tipping beside it. It eats the boat whole in episode 4;
  // it is only named in episode 504, where Luffy knocks it out.
  'lord-of-the-coast': [
    { d: 'M42 156 C44 110 66 80 94 80 C118 80 132 110 133 156' },
    { d: 'M62 156 C63 122 76 100 94 100 C110 100 120 124 121 156' },
    {
      d: 'M44 137.7 L32.2 135.6 C34.1 130 38.6 111.8 43.9 102.5 C49.2 93.1 56.2 84.9 64 79.5 C71.8 74.1 82.3 70.4 90.9 70.1 C99.4 69.8 108.8 72.9 115.4 77.8 C122.1 82.6 127 90.4 130.9 99 C134.8 107.6 137.5 124.2 138.8 129.2 L130.9 130.4',
      role: 'accent',
    },
    {
      d: 'M45.9 123.2 L40.1 113.5 M51.9 108.5 L47.8 98.7 M59.6 96.4 L57.6 86.6 M68.9 87.2 L69.4 77.7 M79.6 81.2 L82.7 72.5 M91.4 78.6 L96.8 71.6 M102.1 79.7 L109 75.2 M111.2 84.4 L119.1 82.9 M118.8 92.4 L126.8 93.6 M125 103.3 L132.4 106.8 M129.6 116.8 L136.3 122.2',
      role: 'soft',
    },
    {
      d: 'M101.9 100.4 L102.3 93.5 M107.8 105 L110.6 98.6 M112.7 111.8 L116.9 106.2 M116.6 120.6 L121.6 115.5 M119.6 131 L125.1 126.3 M121.5 142.9 L127.5 138.4',
      role: 'ambient',
    },
    {
      d: 'M138 156 C140 140 146 124 156 112 C155 128 154 142 156 156',
      role: 'accent',
    },
    { d: 'M142 146 L153 140 M145 136 L154 128', role: 'soft' },
    {
      d: 'M5.4 143.2 Q20 143.7 39 149.9 Q25.1 153.8 5.4 143.2 Z M5.4 143.2 L5.8 151.7 Q19.4 158.2 30.8 155.6 L39 149.9 M23.4 145.9 L22.6 155',
    },
    ...SEA,
  ],
} satisfies Drawings

/** Buggy's crown, drawn upright and tipped onto the cannonball as one piece. */
const CROWN_TILT = 'translate(6 5) rotate(-7 70 91.5)'

/** Luffy's hat, smaller, hung by its string from the haft of the Elbaf axe. */
const LUFFY_HUNG = 'translate(72 92) scale(0.46) rotate(-8 80 110)'

/** Loguetown's houses, arcade, quay and sea, under the scaffold or its wreck. */
const LOGUETOWN_TOWN: Stroke[] = eastBlueArt['loguetown-arc'].slice(4)

/** The drops of blood he coughs up on the Baratie's deck, and where they land. */
const GIN_BLOOD: Stroke[] = [
  {
    d: 'M14 86 q-3.4 6.1 0 7.5 q3.4 -1.4 0 -7.5 M10 104 q-3.4 6.1 0 7.5 q3.4 -1.4 0 -7.5 M15 120 q-3 5.4 0 6.6 q3 -1.2 0 -6.6',
  },
  { d: 'M2 140 q4 -5 10 -3 q5 -5 10 -1 q5 3 0 5 q-8 3 -16 1 q-6 0 -4 -2 Z' },
]

/** Genzo's peaked cap, and the pinwheel it wears until 44. */
const GENZO_CAP: Stroke[] = eastBlueArt.genzo.slice(0, 7)
const GENZO_PINWHEEL: Stroke[] = eastBlueArt.genzo.slice(8, 10)

/** Jango's ring on its string, and his heart-shaped glasses. */
const JANGO_RING: Stroke[] = eastBlueArt.jango.slice(0, 5)
const JANGO_GLASSES: Stroke[] = eastBlueArt.jango.slice(5, 10)

/** Fullbody's iron knuckle and its shadow, without the soup. */
const FULLBODY_KNUCKLE: Stroke[] = eastBlueArt.fullbody.slice(4)

/** A knuckle stroke as the left hand's: mirrored, smaller, set back, plain. */
function leftHand(stroke: Stroke): Stroke {
  return { d: stroke.d, transform: 'translate(150 -46) scale(-0.85 0.85)' }
}

/** The left hand's knuckle, behind the right's. */
const LEFT_KNUCKLE: Stroke[] = FULLBODY_KNUCKLE.slice(0, 4).map((stroke) =>
  leftHand(stroke),
)

/** Yasopp's smoke, his ball on the ground and their shadow, from the pistol. */
const YASOPP_SMOKE: Stroke[] = eastBlueArt.yasopp.slice(8, 9)
const YASOPP_BALL: Stroke[] = eastBlueArt.yasopp.slice(9)

/**
 * Lucy's gold Viking helmet and red cape: Luffy wears them over the hat at
 * the Corrida Colosseum, then hands them on to Sabo.
 */
export const LUCY_HELMET: Stroke[] = [
  { d: 'M50 112 C46 50 114 50 110 112 Q80 124 50 112 Z' },
  { d: 'M62 58 Q58 84 60 116', role: 'soft' },
  { d: 'M50 100 Q80 112 110 100', role: 'soft' },
  {
    d: dots([
      [58, 104],
      [70, 108],
      [84, 109],
      [98, 107],
    ]),
    role: 'soft',
  },
  { d: 'M60 116 L58 138 L66 120' },
  {
    d: 'M54 88 C27 77 18 44 32 20 Q35 57 66 71 Z M106 88 C133 77 142 44 128 20 Q125 57 94 71 Z M43 81 L54 65 M117 81 L106 65',
  },
  {
    d: 'M51 113 Q31 120 17 179 Q32 174 47 184 Q80 176 113 184 Q128 174 143 179 Q129 120 109 113 M47 184 Q43 165 55 142 M113 184 Q117 165 105 142',
    role: 'accent',
  },
  { d: 'M60 130 Q56 156 52 184 M100 130 Q104 156 108 184', role: 'soft' },
  { d: 'M100 64 l-4 6 M106 76 l-4 6 M108 88 l-4 6', role: 'ambient' },
]

/** The records of this stretch drawn again, from the episode the story changes them. */
export const eastBlueRedrawn: Redrawings = {
  'going-merry': [
    // Tin plates riveted round the foot of the mast Luffy tore off and over the
    // figurehead's broken neck, after Laboon, in 62 (ch. 103).
    { episode: 62, chapter: 103, value: [...GOING_MERRY, MERRY_PLATES] },
    // The hull side split open amidships, its planks broken round the hole,
    // when Bellamy's crew wrecks her in Mock Town in 150 (ch. 231).
    {
      episode: 150,
      chapter: 231,
      value: [...MERRY_DAMAGED, ...MERRY_MAIN_RIG],
    },
    // The Flying Model: the split braced with boards, a feathered wing on her
    // side, a rooster's tail at the stern, and the cracked eggshell and comb
    // over the sheep's head; the Jolly Roger stays the accent. Jaya's monkeys
    // refit her for the Knock Up Stream in 152 (ch. 235).
    {
      episode: 152,
      chapter: 235,
      value: [
        ...MERRY_DAMAGED,
        ...MERRY_MAIN_RIG,
        MERRY_COWL,
        MERRY_BRACE,
        MERRY_WING,
        MERRY_TAIL,
      ],
    },
    // The wings gone, the tail, cowl and brace still on: they break off as
    // she lands on the White Sea, in 153 (ch. 237).
    {
      episode: 153,
      chapter: 237,
      value: [
        ...MERRY_DAMAGED,
        ...MERRY_MAIN_RIG,
        MERRY_COWL,
        MERRY_BRACE,
        MERRY_TAIL,
      ],
    },
    // The main mast a burning stump with smoke over it, the sail and its
    // Jolly Roger gone, so the comb and eggshell take the accent; the tail
    // stays. Shura sets the mast alight and Chopper breaks it off in 162
    // (ch. 248).
    {
      episode: 162,
      chapter: 248,
      value: [
        ...MERRY_DAMAGED,
        { ...MERRY_COWL, role: 'accent' },
        MERRY_BRACE,
        MERRY_TAIL,
        { d: 'M72 119 V90 l-2 -6 l3 3 l1 -7 l2 6 l2 -4 l-1 8' },
        { d: 'M68 84 q-6 -10 2 -18 q0 8 6 8 q2 -8 6 -12 q6 12 -2 22' },
        { d: 'M74 60 q-10 -10 0 -20 q8 -8 0 -18', role: 'ambient' },
      ],
    },
    // The first drawing again: repaired overnight and restored to her
    // non-flying mode before the crew leaves Skypiea, in 167 (ch. 254).
    { episode: 167, chapter: 254, value: GOING_MERRY },
    // The bow half alone, snapped off amidships and tipped up as it sinks: the
    // sheep's head is the accent now that the sail has burned, the mast is a
    // charred stub, fire runs along the deck and smoke rises. She breaks apart
    // after carrying the crew out of Enies Lobby and Luffy sets her alight, in
    // 312 (ch. 430).
    {
      episode: 312,
      chapter: 430,
      value: [
        ...moved(
          [
            {
              d: 'M28 114 C30 138 50 154 76 156 L71 146 L79 136 L72 126 L78 120',
            },
            { d: 'M28 114 Q50 119 78 120' },
            {
              d: 'M32 110 Q52 114 74 115 M34 128 Q54 133 74 134',
              role: 'soft',
            },
            { d: 'M62 119 V72 l3 -6 l2 5' },
            ...MERRY_HEAD.map((stroke): Stroke => ({
              ...stroke,
              role: 'accent',
            })),
          ],
          'translate(22 10) rotate(-12 76 156)',
        ),
        {
          d: 'M54 112 q-8 -14 0 -26 q2 10 8 10 q-4 -16 8 -30 q2 16 10 18 q4 -8 0 -16 q14 14 6 40',
        },
        { d: 'M92 104 q-6 -10 2 -18 q0 8 6 8 q2 -8 6 -12 q6 12 -2 22' },
        { d: 'M72 50 q-10 -10 0 -20 q8 -8 0 -18', role: 'ambient' },
        { d: 'M96 60 q-8 -10 2 -18 q8 -8 0 -16', role: 'ambient' },
        ...SEA,
      ],
    },
  ],
  'orange-town-arc': [
    // The pub after Luffy sends a Buggy Ball back into it: the roof gone, the
    // walls broken off, rubble and smoke, and the flag torn down and lying in
    // front of the rubble. Chapter 15, episode 7.
    {
      episode: 7,
      chapter: 15,
      value: [
        ...ORANGE_TOWN_STREET,
        { d: 'M39 103 V78 l12 9 8 -17 13 10 M92 78 l12 -11 9 12 10 -14 V94' },
        {
          d: 'M76 78 C52 68 64 48 76 48 C57 43 63 21 81 25 C95 6 120 27 109 41 Q121 59 92 62 Q80 63 85 73',
          role: 'ambient',
        },
        ...moved(PUB_FLAG, 'translate(37 93) rotate(-5) scale(0.9)'),
      ],
    },
  ],
  'arlong-park': [
    // Luffy brings Arlong down through all five floors in episode 43
    // (ch. 93): the tower snapped, its top with the Jolly Roger toppled onto the
    // stump above the gate.
    {
      episode: 43,
      chapter: 93,
      value: [
        ...moved(ARLONG_TOWER_TOP, 'translate(12 -7) rotate(25 80 104)'),
        { d: 'M44 124 V90 l8 -7 8 9 8 -6 M103 115 l16 -5' },
        ...ARLONG_PARK_SHORE,
      ],
    },
  ],
  'loguetown-arc': [
    // The scaffold struck by lightning and thrown down in episode 52 (ch. 99):
    // its legs snapped, the platform and a beam fallen, the town below standing.
    {
      episode: 52,
      chapter: 99,
      value: [
        { d: 'M93 9 L61 55 H81 L71 84 L109 39 H88 Z' },
        { d: 'M107 127 L103 115 l-9 8', role: 'soft' },
        ...moved(
          eastBlueArt['loguetown-arc'].slice(1, 2),
          'translate(1 71) rotate(-14 80 44)',
        ),
        ...LOGUETOWN_TOWN,
      ],
    },
    // The first drawing again: the platform rebuilt over the two years, as
    // it stands when the town is next seen, in 777 (ch. 823 p. 6).
    { episode: 777, chapter: 823, value: eastBlueArt['loguetown-arc'] },
  ],
  'loguetown': [
    // The scaffold struck by lightning in episode 52 (ch. 99): its legs
    // snapped at the stumps and charred, the deck fallen on the square, the
    // bolt above.
    {
      episode: 52,
      chapter: 99,
      value: [
        {
          d: 'M54 144 L57 112 l3 5 l2 -8 l2 6 M98 144 L96 104 l-3 6 l-2 -7 M110 138 L108 118 l-3 4',
        },
        { d: 'M56.6 117 L76 103 M96 117 L84 109 M56.6 117 H96', role: 'soft' },
        ...moved(LOGUETOWN_DECK, 'translate(-14 80) rotate(-8 83 57)'),
        { d: 'M100 132 l8 -6 M99 114 l7 -6', role: 'ambient' },
        { d: 'M118 140 L150 126 M122 146 L148 134', role: 'soft' },
        { d: 'M92 2 L78 36 H90 L74 70 L104 30 H92 L106 2 Z' },
        ...LOGUETOWN_SQUARE,
      ],
    },
    // The first drawing again: the scaffold rebuilt over the two years, as
    // the town is next seen in 777 (ch. 823 p. 6).
    { episode: 777, chapter: 823, value: eastBlueArt.loguetown },
  ],
  'koby': [
    // The glasses sit on his bandanna.
    { episode: 314, chapter: 432, value: KOBY_BANDANNA },
    // The iron ball and chain.
    {
      episode: 1113,
      chapter: 1080,
      value: [
        ...KOBY_BANDANNA,
        {
          d: `${circle(45, 170, 21)} ${ellipse(73, 170, 7, 5)} ${ellipse(98, 170, 8, 6)} M77 170H92M106 170L120 170Q121 151 141 160M120 170Q122 190 144 178`,
        },
        { d: 'M29 168l19 19M33 161l22 24M42 157l18 19', role: 'ambient' },
      ],
    },
    // Free of the chain.
    { episode: 1121, chapter: 1087, value: KOBY_BANDANNA },
  ],

  'roronoa-zoro': [
    // Only Wado remains after the duel at Baratie.
    {
      episode: 24,
      chapter: 51,
      value: [...ZORO_BANDANA, ...ZORO_WADO, ...ZORO_SHOULDERS],
    },
    // Three again at Loguetown.
    { episode: 49, chapter: 97, value: eastBlueArt['roronoa-zoro'] },
    // Yubashiri rusts away at Enies Lobby.
    {
      episode: 309,
      chapter: 426,
      value: [...ZORO_BANDANA, ...ZORO_WADO, ...ZORO_LEFT_BLADE],
    },
    // Shusui joins the pair on Thriller Bark.
    {
      episode: 362,
      chapter: 467,
      value: [
        ...ZORO_BANDANA,
        ...ZORO_WADO,
        ...ZORO_LEFT_BLADE,
        ...ZORO_RIGHT_BLADE,
        ...ZORO_SHUSUI,
      ],
    },
    // Back on Sabaody, stepping off the wrong ship.
    {
      episode: 518,
      chapter: 599,
      value: [...ZORO_OPEN_COAT, ...SHUSUI_AT_SIDE],
    },
    // The ronin in Wano.
    { episode: 892, chapter: 909, value: [...ZORO_WANO, ...SHUSUI_AT_SIDE] },
    // Shusui is taken.
    { episode: 932, chapter: 936, value: ZORO_WANO },
    // Enma replaces Shusui.
    { episode: 956, chapter: 955, value: [...ZORO_WANO, ...ENMA_AT_SIDE] },
    // The topknot is gone when the crew sails for Onigashima.
    { episode: 978, chapter: 975, value: [...ZORO_OPEN_COAT, ...ENMA_AT_SIDE] },
  ],

  // The crown tips over the ball, hiding part of the bore.
  // The world names him one of the new Four Emperors in 1080 (ch. 1053).
  'buggy': [
    {
      episode: 1080,
      chapter: 1053,
      value: [
        ...BUGGY_CANNON,
        { d: 'M43 62 A37 37 0 0 0 52.2 86.4 M117 62 A37 37 0 0 1 97 94.9' },
        {
          d: 'M109 56 L116 63 M102 64 L113 75 M98 78 L105 85',
          role: 'ambient',
        },
        { d: 'M55.7 99 A42 42 0 1 0 96.3 94.3', role: 'accent' },
        {
          d: 'M49.5 91.5 Q70 97 90.5 91.5 V81.5 Q70 87 49.5 81.5 Z',
          transform: CROWN_TILT,
        },
        {
          d: 'M49.5 81.5 L46 64 L54.5 77 L58 59 L64.5 78 L70 54 L75.5 78 L82 59 L85.5 77 L94 64 L90.5 81.5',
          transform: CROWN_TILT,
        },
        {
          d: `${circle(46, 61, 2.5)} ${circle(58, 56, 2.5)} ${circle(70, 51, 2.5)} ${circle(82, 56, 2.5)} ${circle(94, 61, 2.5)}`,
          role: 'soft',
          transform: CROWN_TILT,
        },
        {
          d: 'M78 85.8 l-4 7.6 M83 84.8 l-4 7.6 M88 83.2 l-3.4 6.8',
          role: 'ambient',
          transform: CROWN_TILT,
        },
      ],
    },
  ],
  'nami': [
    // The sawfish mark replaces the chart.
    {
      episode: 31,
      chapter: 69,
      value: [
        ...NAMI_BOB,
        {
          d: 'M27 169L44 160L39 151L57 156Q77 143 93 158L107 158L111 151L116 158L124 152L128 159L144 164L93 168Q76 187 56 172L44 180L45 170ZM66 175L61 186L77 178',
        },
        { d: 'M72 159L78 163M84 167L89 164', role: 'soft' },
      ],
    },
    // The crew mark is gone.
    { episode: 44, chapter: 95, value: eastBlueArt.nami },
    // Three sections of the first Clima-Tact.
    { episode: 117, chapter: 190, value: [...NAMI_BOB, ...CLIMA_POLES] },
    // The three dial balls.
    {
      episode: 258,
      chapter: 368,
      value: [
        ...NAMI_BOB,
        {
          d: 'M16 178L48 174M17 186L49 182M67 172L88 169M68 180L89 177M107 167L129 164M108 175L130 172',
        },
        {
          d: `${circle(58, 177, 9)} ${circle(98, 173, 9)} ${circle(139, 167, 10)}`,
        },
      ],
    },
    // Long hair and the Sorcery Clima-Tact.
    { episode: 517, chapter: 598, value: [...NAMI_LONG, ...CLIMA_POLES] },
    // The extendable staff.
    { episode: 776, chapter: 822, value: GROW_STAFF },
    // Zeus joins her.
    { episode: 878, chapter: 903, value: ZEUS_STAFF },
    // Zeus leaves.
    { episode: 993, chapter: 985, value: GROW_STAFF },
    // Zeus settles in the staff.
    { episode: 1037, chapter: 1015, value: ZEUS_STAFF },
  ],

  'usopp': [
    // Thrown into the sea.
    {
      episode: 33,
      chapter: 74,
      value: [
        ...moved(USOPP, 'rotate(-24 80 95) translate(0 6)'),
        ...USOPP_WATER,
      ],
    },
    // Soaked on his return.
    {
      episode: 34,
      chapter: 76,
      value: [
        ...USOPP,
        ...USOPP_FORK,
        {
          d: 'M29 122q-9 15 0 15t0-15M139 136q-10 18 0 18t0-18M110 165q-9 16 0 16t0-16',
          role: 'soft',
        },
      ],
    },
    // Dry again.
    { episode: 38, chapter: 83, value: eastBlueArt.usopp },
    // Sogeking on the train.
    { episode: 258, chapter: 368, value: [...SOGEKING_PLATE, ...USOPP_FORK] },
    // Kabuto on the tower.
    { episode: 274, chapter: 390, value: [...SOGEKING_PLATE, ...KABUTO_FORK] },
    // The mask comes off.
    { episode: 313, chapter: 431, value: [...USOPP, ...KABUTO_FORK] },
    // Kuro Kabuto sprouts leaves.
    {
      episode: 517,
      chapter: 598,
      value: [
        ...USOPP,
        ...KABUTO_FORK,
        {
          d: 'M70 166Q43 165 44 141Q66 145 70 166Q76 145 98 147Q94 162 70 166Z',
        },
      ],
    },
  ],

  'sanji': [
    // Diable Jambe.
    {
      episode: 298,
      chapter: 415,
      value: [
        ...SANJI_FRINGE,
        ...SANJI_SMOKE,
        {
          d: 'M46 183Q28 179 36 157Q47 173 64 169L60 160Q93 180 116 156Q125 175 106 183Z',
        },
      ],
    },
    // The high cape collar of the Raid Suit.
    {
      episode: 925,
      chapter: 931,
      value: [
        ...SANJI_LATER,
        {
          d: 'M15 111L7 80L22 89M134 83L154 76L152 94M21 136L33 158L16 168L68 184L45 148M136 151L143 163L98 183L115 151',
        },
        { d: 'M37 166L54 176M115 171L130 162', role: 'soft' },
      ],
    },
    // Ifrit Jambe.
    { episode: 1061, chapter: 1034, value: [...SANJI_LATER, ...IFRIT] },
    // Elbaf katana under the flames.
    {
      episode: 1157,
      chapter: 1127,
      value: [
        ...SANJI_LATER,
        ...IFRIT,
        {
          d: 'M9 188H43V196H9ZM43 184V199M44 188Q114 192 151 182Q141 197 44 196Z',
        },
        { d: 'M15 189L23 195L30 189L37 195', role: 'soft' },
      ],
    },
  ],

  'hatchan': [
    // The same six hilts with every blade snapped off short at a ragged
    // break, and the pieces on the ground beneath them, the longest still
    // with its tip. Zoro's Oni Giri breaks all six in chapter 85, which
    // episode 39 adapts.
    {
      episode: 39,
      chapter: 85,
      value: [
        {
          d: 'M70.2 35.4 C76 34.4 81.6 33.3 87 32.1 L93.6 29.6 L82.6 31 L91.2 28 L84.1 28.6 L85.8 27.1 C80.5 28.2 75 29.3 69.3 30.3 M64.2 60.7 C73.6 59.8 82.5 58.5 90.9 57 L85.7 56.9 L96.3 54 L87.3 54.6 L94 52.4 L89.8 52.2 C81.5 53.4 72.8 54.5 63.6 55.5 M60.1 86 C64.7 85.9 69.1 85.6 73.4 85.4 L79.3 83.9 L70.3 83.5 L80.1 81.8 L72.1 81.3 L73 80.2 C68.7 80.4 64.4 80.6 59.9 80.8 M59.9 111.2 C68.3 111.6 76.2 111.6 83.9 111.5 L79.8 110.6 L90.8 109.3 L81.7 108.5 L88.7 107.3 L83.6 106.4 C76.1 106.4 68.3 106.3 60.1 106 M63.6 136.5 C69 137.1 74.3 137.6 79.4 137.9 L84.5 137.2 L75.5 135.6 L87.6 135.3 L79.6 133.7 L79.7 132.7 C74.7 132.3 69.5 131.8 64.2 131.3 M69.3 161.7 C78.9 163.4 88 164.7 96.6 165.5 L93.7 164.2 L102.8 164.1 L91.9 162.1 L99.9 161.9 L97 160.6 C88.5 159.5 79.6 158.2 70.2 156.6',
        },
        ...moved(HATCHAN_HILTS, 'translate(22 -4)'),
        {
          d: 'M66 180 C86 179.2 104 176.4 120 171.6 L117.6 176 C102 180 86 182.6 68 183.8 L71 181.8 Z M126 186 L148 177 L146.4 181 L128 188 Z M50 176 L62 172 L59 177.6 Z M100 167 L111 162 L109.4 167.4 Z M134 165 L144 163 L140 167.6 Z',
        },
        shadow(96, 186, 50),
      ],
    },
    // A paper boat of takoyaki from his stall, the Takoyaki 8: eight balls
    // in two rows, the sauce drizzled over them in a zigzag, a pick stuck in
    // the back row, the boat's far end hatched. He feeds the crew from it in
    // 390 (ch. 496), and keeps selling it from then on.
    {
      episode: 390,
      chapter: 496,
      value: [
        { d: 'M140.1 103.3 H147 L130.9 128.6 H9 L25.1 103.3 H29.7' },
        { d: 'M9 128.6 L18.2 151.6 L124 151.6 L130.9 128.6' },
        { d: 'M124 151.6 L140.1 126.3 L147 103.3' },
        { d: 'M12.2 136 H128.7', role: 'soft' },
        {
          d: 'M128.3 143.1 L133.1 127 M132.3 136.8 L137.1 120.7 M136.3 130.4 L141.1 114.3',
          role: 'ambient',
        },
        {
          d: 'M19.4 128.6 A13.8 13.8 0 1 1 40 128.6 M47 128.6 A13.8 13.8 0 1 1 67.6 128.6 M74.6 128.6 A13.8 13.8 0 1 1 95.2 128.6 M102.2 128.6 A13.8 13.8 0 1 1 122.8 128.6',
        },
        {
          d: 'M29.9 105.6 A13.8 13.8 0 0 1 57.1 105.6 M57.5 105.6 A13.8 13.8 0 0 1 84.7 105.6 M85.1 105.6 A13.8 13.8 0 0 1 112.3 105.6 M112.7 105.6 A13.8 13.8 0 0 1 139.3 108',
        },
        {
          d: 'M20.5 119.4 L34.3 98.7 L43.5 117.1 L59.6 96.4 L71.1 114.8 L87.2 94.1 L98.7 112.5 L114.8 91.8 L126.3 110.2',
          role: 'accent',
        },
        { d: 'M106.8 91.8 L128.6 59.6' },
        shadow(76, 156, 62),
      ],
    },
  ],
  // The vest and the beads again, and the shot of water he spits from his
  // mouth like a bullet, his Water Gun, flying past. He fires it first on the
  // deck of the 77th Branch's ship in 34 (ch. 75).
  'chew': [
    {
      episode: 34,
      chapter: 75,
      value: [
        ...CHEW_VEST,
        { d: CHEW_BEADS },
        shadow(124, 186, 30),
        {
          d: 'M154 22 C154 14 144 13 134 16 C124 19 112 20 100 22 C112 24 124 25 134 28 C144 31 154 30 154 22 Z',
          role: 'accent',
        },
        { d: 'M92 16 H56 M88 28 H40 M94 22 H72', role: 'accent' },
        {
          d: dots([
            [118, 9],
            [128, 35],
            [108, 32],
            [100, 10],
          ]),
          role: 'accent',
        },
      ],
    },
  ],
  // Every stage of Luffy's hat is the hat with what the story put on, over
  // or under it; a stage that is only for an arc is followed by the hat
  // alone again, from the episode the costume is gone.
  'monkey-d-luffy': [
    // A shawl wrapped over the crown against the desert sun, its ends
    // falling over the brim and round under it, the band showing at the
    // front. On from 96 (ch. 161), off by Rainbase in 106 (ch. 169).
    {
      episode: 96,
      chapter: 161,
      value: [
        ...LUFFY_BRIM,
        LUFFY_BAND,
        { d: 'M42 104 C34 40 126 40 118 104' },
        { d: 'M39 146 Q40 161 52 166 Q80 180 108 166 Q120 161 121 146' },
        {
          d: 'M46 81 Q76 69 114 78 M44 89 Q78 77 116 86 M58 62 Q68 66 66 73 M96 60 L90 73 M53 150 Q54 159 62 165 M107 150 Q106 159 98 165',
          role: 'soft',
        },
        {
          d: 'M99 62 l-4 6 M108 70 l-4 6 M114 82 l-4 6 M116 149 l-4 6',
          role: 'ambient',
        },
        shadow(80, 186, 50),
      ],
    },
    { episode: 106, chapter: 169, value: LUFFY_HAT },
    // The closed knight's helm he is dressed in on Thriller Bark, the hat
    // hidden under it, as the colour page of chapter 452 shows it: the visor
    // slit, the breathing holes, the ridge down the front, and the plume in
    // the captain's red. From 346 (ch. 452); he is out of the armor by the
    // end of 349 (ch. 455).
    {
      episode: 346,
      chapter: 452,
      value: [
        { d: 'M54 142 V76 C54 44 106 44 106 76 V142 Q80 152 54 142 Z' },
        {
          d: 'M70 54 Q65 94 70 145 M80 51 Q76 98 80 146 M55 76 Q80 84 105 76 M55 135 Q80 143 105 135',
          role: 'soft',
        },
        { d: 'M58 86 Q72 92 102 84 M58 94 Q72 100 102 92' },
        {
          d: dots([
            [84, 110],
            [92, 108],
            [100, 106],
            [84, 120],
            [92, 118],
            [100, 116],
          ]),
          role: 'soft',
        },
        { d: 'M54 128 Q72 136 106 128', role: 'soft' },
        {
          d: 'M75 50 C65 20 95 5 130 9 Q111 18 112 28 L102 26 L106 34 Q89 32 86 51',
          role: 'accent',
        },
        { d: 'M86 30 Q96 22 106 20 M84 38 Q92 32 100 30', role: 'soft' },
        {
          d: 'M100 56 l-4 6 M104 68 l-4 6 M104 104 l-4 6 M104 116 l-4 6',
          role: 'ambient',
        },
        shadow(80, 166, 40),
      ],
    },
    { episode: 349, chapter: 455, value: LUFFY_HAT },
    // The hat sat on top of a samurai kabuto Kin'emon made him: the gold
    // crescent standing up in front of the crown, the side flaps turned out
    // under the brim. From 625 (ch. 699), at the end of Punk Hazard.
    {
      episode: 625,
      chapter: 699,
      value: [
        ...LUFFY_BRIM,
        LUFFY_BAND,
        {
          d: 'M47 95 L50 81 M55 73 Q80 47 105 73 M110 81 L113 95 M61 77 Q80 82 99 77',
        },
        {
          d: 'M80 97 C53 97 38 79 38 43 Q52 85 80 85 Q108 85 122 43 C122 79 107 97 80 97 Z',
        },
        { d: 'M52 78 Q61 89 73 91 M108 78 Q99 89 87 91', role: 'soft' },
        {
          d: 'M15 133 C6 141 8 154 18 158 Q33 163 44 147 M145 133 C154 141 152 154 142 158 Q127 163 116 147',
        },
        {
          d: dots([
            [18, 147],
            [26, 151],
            [142, 147],
            [126, 151],
          ]),
          role: 'soft',
        },
        shadow(80, 176, 56),
      ],
    },
    // A black bowler over the dome to pass unknown in Dressrosa, its own
    // curled brim on the straw one and the red band's edge below it. From
    // 630 (ch. 701).
    {
      episode: 630,
      chapter: 701,
      value: [
        ...LUFFY_BRIM,
        LUFFY_BAND_EDGE,
        {
          d: 'M48 100 C42 30 118 30 112 100 M54 76 Q80 86 106 76 M51 88 Q80 98 109 88 M73 51 Q62 63 64 77 M87 51 Q98 63 96 77',
        },
        {
          d: 'M40 106 Q36 98 44 98 Q80 112 116 98 Q124 98 120 106 Q80 122 40 106 Z',
        },
        {
          d: 'M100 60 l-4 6 M106 70 l-4 6 M110 80 l-4 6 M112 90 l-4 6',
          role: 'ambient',
        },
        shadow(80, 172, 56),
      ],
    },
    // Lucy's gold Viking helmet, worn over the hat for the Corrida Colosseum
    // (the hat is under it: ch. 715-716), with the red cape, as he keeps them
    // once the rest of the armor comes off for the weigh-in (634, ch. 704).
    // In 3/4 and turned from the face guard: the ridge, a row of rivets, the
    // nose guard, the two horns of the ep 633 frame. From 633 (ch. 704) until
    // he hands the costume on in 663 (ch. 731).
    { episode: 633, chapter: 704, value: LUCY_HELMET },
    // The koi costume that follows Lucy (663 to 668) hides the hat
    // altogether, so it gets no drawing of its own: the hat stands for him.
    { episode: 663, chapter: 731, value: LUFFY_HAT },
    // The white turban wound round the crown above the band, knotted at the
    // side with its ends over the brim. From the Seducing Woods in 786 (ch. 827);
    // gone by the end of the fight with Cracker, 805 (ch. 841).
    {
      episode: 786,
      chapter: 827,
      value: [
        ...LUFFY_BRIM,
        LUFFY_BAND,
        { d: 'M50 74 Q80 44 110 74' },
        { d: 'M46 95 Q39 80 50 74 Q80 86 110 74 Q116 77 115 85' },
        {
          d: 'M53 75 Q59 88 74 99 M72 80 Q78 91 94 98 M92 79 Q96 88 109 95',
          role: 'soft',
        },
        {
          d: 'M110 86 q12 -6 14 4 q-4 8 -14 4 M118 94 q8 16 2 34 M112 96 q2 18 -6 30',
        },
        shadow(80, 172, 56),
      ],
    },
    { episode: 805, chapter: 841, value: LUFFY_HAT },
    // A black fedora fitted over the dome for the meeting with the Fire Tank
    // Pirates: the pinched crown, its band, the short brim on the straw one.
    // From 828 (ch. 858) until it goes over Katakuri's face in 871 (ch. 896).
    {
      episode: 828,
      chapter: 858,
      value: [
        ...LUFFY_BRIM,
        LUFFY_BAND_EDGE,
        { d: 'M50 100 L54 64 Q66 54 80 64 Q94 54 106 64 L110 100' },
        {
          d: 'M56 68 Q68 64 80 72 Q92 64 104 68 M80 72 V82 M97 72 L101 85 M103 74 L106 84',
          role: 'soft',
        },
        {
          d: 'M52 90 Q80 98 108 90 M51.6 96 Q80 104 108.4 96',
          role: 'ambient',
        },
        {
          d: 'M38 106 Q36 98 46 100 Q80 112 114 100 Q124 98 122 106 Q80 122 38 106 Z',
        },
        shadow(80, 172, 56),
      ],
    },
    { episode: 871, chapter: 896, value: LUFFY_HAT },
    // The samurai kabuto Hitetsu gives him for Onigashima, worn instead of
    // the hat: the bowl with its ribs, the neck guard, the gold crescent, and
    // the side flaps in the captain's red. From 959 (ch. 959) until the raid
    // sets out in 978 (ch. 975).
    {
      episode: 959,
      chapter: 959,
      value: [
        { d: 'M48 112 C46 62 114 62 112 112' },
        { d: 'M64 70 Q60 92 62 112 M96 70 Q100 92 98 112', role: 'soft' },
        { d: 'M44 112 Q80 124 116 112' },
        { d: 'M42 118 Q80 136 118 118 L124 134 Q80 156 36 134 Z' },
        { d: 'M34 144 Q80 168 126 144', role: 'soft' },
        {
          d: 'M48 106 L28 96 Q22 112 34 124 L46 118 M112 106 L132 96 Q138 112 126 124 L114 118',
          role: 'accent',
        },
        {
          d: 'M76 112 Q36 98 29 33 Q46 81 80 99 Q114 81 131 33 Q124 98 84 112 M44 126 Q80 144 116 126',
        },
        { d: 'M72 112 L80 98 L88 112', role: 'soft' },
        { d: 'M104 76 l-4 6 M108 88 l-4 6 M110 100 l-4 6', role: 'ambient' },
        shadow(80, 176, 48),
      ],
    },
    { episode: 978, chapter: 975, value: LUFFY_HAT },
    // The hat knocked over onto its brim on the cracked roof of the Skull
    // Dome, among the broken stone. Kaido's last blow drops him there, and
    // Kaido tells the island that Straw Hat Luffy is dead, in 1070 (ch. 1043
    // p. 4–10).
    {
      episode: 1070,
      chapter: 1043,
      value: [
        ...moved(LUFFY_HAT_ALONE, 'translate(6 0) rotate(-62 80 128)'),
        { d: 'M0 180 Q80 170 160 180', role: 'ambient' },
        {
          d: 'M66 174 L54 184 L58 194 M54 184 L40 190 M100 174 L110 183 L106 196 M110 183 L126 187',
          role: 'soft',
        },
        {
          d: 'M22 186 l6 -3 l3 4 Z M136 190 l5 -4 l4 3 Z M128 178 l4 -3 l3 3 Z',
        },
      ],
    },
    // The hat as it always is, over the white hair of Gear 5: five great
    // locks behind the crown, each winding into its curl. His heart beats
    // again and he gets up in 1071 (ch. 1044), back from the dead, until
    // Kaido falls in 1076 (ch. 1049).
    {
      episode: 1071,
      chapter: 1044,
      value: [
        {
          d: 'M18.5 109.4 A21 21 0 0 1 22.4 67.8 A23 23 0 0 1 55.6 36.7 A25 25 0 0 1 104.4 36.7 A23 23 0 0 1 137.6 67.8 A21 21 0 0 1 141.5 109.4',
        },
        {
          d: 'M22 98.4 L18.3 99.2 L14.7 98.9 L11.5 97.5 L9.1 95.3 L7.5 92.5 L6.9 89.5 L7.3 86.6 L8.4 84.1 L10.3 82.3 L12.5 81.1 L14.8 80.8 L16.9 81.2 L18.7 82.2 L19.9 83.6 L20.6 85.2 L20.7 86.8 L20.3 88.2 L19.5 89.3 L18.5 89.9 M37.9 65.9 L34.2 64.2 L31.3 61.5 L29.4 58.2 L28.7 54.7 L29.2 51.2 L30.6 48.2 L32.8 45.9 L35.5 44.6 L38.3 44.1 L40.9 44.6 L43.2 45.8 L44.8 47.5 L45.7 49.6 L45.8 51.6 L45.4 53.5 L44.4 54.9 L43.1 55.9 L41.7 56.3 L40.4 56.2 M69.7 49.3 L67.6 45.3 L66.8 41.1 L67.3 37 L69.1 33.4 L71.7 30.7 L74.9 29.1 L78.3 28.5 L81.6 29.1 L84.3 30.6 L86.3 32.7 L87.5 35.2 L87.7 37.8 L87.2 40.1 L86 42 L84.3 43.3 L82.5 44 L80.8 44 L79.3 43.4 L78.2 42.5 M107 54.6 L108.7 58.3 L111.4 61.2 L114.7 63.1 L118.2 63.8 L121.7 63.3 L124.7 61.9 L127 59.7 L128.3 57 L128.8 54.2 L128.3 51.6 L127.1 49.3 L125.4 47.7 L123.3 46.8 L121.3 46.7 L119.4 47.1 L118 48.1 L117 49.4 L116.6 50.8 L116.7 52.1 M133.2 81.8 L132.4 85.5 L132.7 89.1 L134.1 92.3 L136.3 94.7 L139.1 96.3 L142.1 96.9 L145 96.5 L147.5 95.4 L149.3 93.5 L150.5 91.3 L150.8 89 L150.4 86.9 L149.4 85.1 L148 83.9 L146.4 83.2 L144.8 83.1 L143.4 83.5 L142.3 84.3 L141.7 85.3',
          role: 'soft',
        },
        ...LUFFY_HAT,
      ],
    },
    { episode: 1076, chapter: 1049, value: LUFFY_HAT },
    // The Viking outfit of Elbaf laid out as a still life: the black helmet
    // with its studded gold band and great curved horns, the axe he carries
    // on his back, and the hat hung by its string from the haft. From 1157
    // (ch. 1127) until the hat is the one Gaban sees on him in 1170
    // (ch. 1140), an end inferred rather than pinned to a page.
    {
      episode: 1157,
      chapter: 1127,
      value: [
        {
          d: 'M128 180 L136 30 H142 L134 180 Z M142 39 Q152 38 158 25 Q155 46 159 71 Q151 57 141 57 M151 36 L153 60',
        },
        { d: 'M30 122 C28 80 92 80 90 122 Z' },
        { d: 'M28 114 Q60 126 92 114 M29 104 Q60 116 91 104', role: 'soft' },
        {
          d: dots([
            [36, 112],
            [48, 116],
            [60, 117],
            [72, 116],
            [84, 112],
          ]),
          role: 'soft',
        },
        {
          d: 'M32 96 C6 92 0 56 24 34 C18 54 26 72 40 82 M88 96 C114 92 120 56 96 34 C102 54 94 72 80 82',
        },
        { d: 'M76 88 l-4 6 M82 96 l-4 6 M86 106 l-4 6', role: 'ambient' },
        { d: 'M106 118 C110 96 124 86 133.6 84', role: 'soft' },
        ...LUFFY_HAT_ALONE.map((s) => ({ ...s, transform: LUFFY_HUNG })),
        shadow(70, 180, 58),
      ],
    },
    { episode: 1170, chapter: 1140, value: LUFFY_HAT },
  ],
  'shanks': [
    // Gryphon’s knuckle bow.
    {
      episode: 151,
      chapter: 234,
      value: [
        ...SHANKS,
        ...SHANKS_SWORD,
        { d: 'M14 179Q17 201 49 188Q61 183 58 175M11 170L13 185' },
      ],
    },
  ],

  'helmeppo': [
    // His pair of kukri crossed, as the reformed trainee wears them at the
    // back of his belt: each blade bent forward from the handle and swelling
    // to its point, the notch cut at the foot of the edge, the near blade in
    // yellow with its bevel, the far one hatched where it turns away, the
    // grips ringed with flared butts. He draws them on Zoro at Water 7 in 314
    // (ch. 432); the shoe and the rice ball stay with the boy he was.
    {
      episode: 314,
      chapter: 432,
      value: [
        {
          d: 'M91.4 124.5 C90.3 123.5 89.2 122.6 88.1 121.7 M72.9 112.3 C58.8 105.8 39.6 102 12.3 105 C13.6 115.1 25.4 125.1 40.4 127 C46.7 127.8 53.6 127.7 60 127.4 M79.6 125.9 C80.9 125.7 81.5 126.6 81.5 128.5 L86.6 131.5',
        },
        {
          d: 'M91.4 124.5 L112.7 139.9 L117.5 140.5 C117.5 145 115.5 148.1 111.3 149.7 L108.9 145.6 L86.6 131.5 L91.4 124.5',
        },
        {
          d: 'M62.3 109.8 L59.3 121.9 M52 106.8 L49.1 118.7 M41.7 103.8 L38.9 115.6 M31.5 100.8 L28.8 112.4',
          role: 'ambient',
        },
        { d: 'M94.9 126.9 L90.2 133.8 M105.2 134.3 L101 140.7', role: 'soft' },
        {
          d: 'M16.7 109 C22.6 117 31 122.7 40.9 123.3 C48.2 124.2 56.2 124 63.3 124',
          role: 'soft',
        },
        {
          d: 'M68.9 121 C80.1 105.8 100.3 89.8 142.3 85.5 C143 95.7 133.6 107.9 119.3 113 C106.8 117.4 90.5 118.3 82.8 120.2 Q78.5 119.1 79.5 123 L75.1 127',
          role: 'accent',
        },
        {
          d: 'M68.9 121 L51.2 140.6 L46.8 142.2 Q48.1 148.8 54.7 149.8 L56.1 145.3 L75.1 127 Z',
        },
        {
          d: 'M138.7 90.4 C134.7 99.5 127.6 106.8 118 109.4 C107.3 113.2 94.1 114.6 86 117.4',
          role: 'soft',
        },
        { d: 'M66.1 124.2 L72 130 M57.4 133.6 L62.9 138.9', role: 'soft' },
        shadow(80, 170, 56),
      ],
    },
  ],
  'gin': [
    // The same plate gone cold, its steam stopped, the tonfa where they lay,
    // and to one side the blood he coughs up falling onto the deck. Poisoned
    // by the MH5 gas, he says he may have a few hours left to live and sails
    // off with Krieg in 29 (ch. 67 p. 4).
    {
      episode: 29,
      chapter: 67,
      value: [
        ...GIN_RICE_SET_BACK.slice(0, -1),
        ...GIN_TONFA,
        ...GIN_BLOOD,
        shadow(80, 194, 62),
      ],
    },
    // The plate steaming again, the near tonfa laid where it was, and the
    // far one picked up off the table and stood on its iron ball beside it.
    // He is on Hachinosu with Krieg and Pearl when Vegapunk's broadcast
    // begins, in 1150 (ch. 1117 p. 2).
    {
      episode: 1150,
      chapter: 1117,
      value: [
        ...moved(GIN_RICE_SET_BACK, 'translate(8 0)'),
        ...moved(
          GIN_TONFA.slice(0, 2),
          'translate(-124 2) rotate(90 146.5 152.5)',
        ),
        ...GIN_TONFA.slice(2, 4),
        { d: 'M111.2 173 L112 182.2', role: 'soft' },
        {
          d: 'M119.3 185.9 L123.4 180.6 M125 187.5 L130 181 M130.8 185.4 L134 181.1',
          role: 'ambient',
        },
        shadow(80, 194, 62),
      ],
    },
  ],
  'smoker': [
    // The jitte.
    { episode: 52, chapter: 98, value: [...SMOKER_HEAD, ...JITTE_ROD] },
    // Smoke curls above the cigars.
    { episode: 53, chapter: 100, value: SMOKER_POWER },
    // The jitte breaks.
    { episode: 469, chapter: 560, value: SMOKER_SNAPPED },
    // Whole again.
    { episode: 572, chapter: 652, value: SMOKER_POWER },
    // Broken on Punk Hazard.
    { episode: 616, chapter: 690, value: SMOKER_SNAPPED },
  ],

  'genzo': [
    // The cap without its pinwheel, and the pinwheel standing on its stick
    // in a mound of earth in front of it. He leaves it at Bell-mère's grave
    // once Nami has sailed, in 44 (ch. 95).
    {
      episode: 44,
      chapter: 95,
      value: [
        ...moved(GENZO_CAP, 'translate(-6 -16)'),
        shadow(62, 142, 44),
        { d: 'M124 133 V178', role: 'soft' },
        ...moved(GENZO_PINWHEEL, 'translate(42 94)'),
        { d: 'M110 178 Q124 171 138 178', role: 'ambient' },
        { d: 'M98 180 H150', role: 'ambient', dashed: true },
      ],
    },
  ],
  // The same mandarin in plain ink, and her cigarette lying in front of it,
  // burning: the ember and the smoke as the accent. She first opens her door
  // with one in her mouth in 35 (ch. 77, pinned at her own 78, which 35 also
  // adapts).
  'bell-mere': [
    {
      episode: 35,
      chapter: 78,
      value: [
        { d: BELL_MERE_MANDARIN },
        ...eastBlueArt['bell-mere'].slice(1, -1),
        { d: 'M48 178 L126 160 L128 168 L50 186 Z' },
        { d: 'M112 163 L114 171', role: 'soft' },
        { d: 'M126 160 L128 168 M130 158 l2 -1', role: 'accent' },
        {
          d: 'M131 156 C125 140 141 130 133 114 C127 102 139 92 135 78 C133 70 139 62 137 54',
          role: 'accent',
        },
        shadow(78, 192, 60),
      ],
    },
  ],
  'jango': [
    // The ring and the glasses again, and behind them the cap he wears now
    // that he is a Marine: a soft white seaman's cap with the two stripes
    // running over its top, no lettering. He is back as one, "Jango the
    // Turncoat", in 128 (ch. 214).
    {
      episode: 128,
      chapter: 214,
      value: [
        ...moved(JANGO_RING, 'translate(12 -16)'),
        {
          d: 'M28 108 C28 98 76 98 76 108 C76 114 28 114 28 108 Z',
          transform: 'rotate(-14 52 124)',
        },
        {
          d: 'M28 108 C26 114 28 120 30 124 L32 140 Q52 147 72 140 L74 124 C76 120 78 114 76 108',
          transform: 'rotate(-14 52 124)',
        },
        {
          d: 'M31 131 Q52 138 73 131',
          role: 'soft',
          transform: 'rotate(-14 52 124)',
        },
        {
          d: 'M44 100.6 Q42 108 43 113.2 L44 129 M60 100.6 Q62 108 61 113.2 L60 129',
          role: 'soft',
          transform: 'rotate(-14 52 124)',
        },
        {
          d: 'M70 118 l5 -5 M68 128 l6 -6 M66 139 l6 -6',
          role: 'ambient',
          transform: 'rotate(-14 52 124)',
        },
        ...moved(JANGO_GLASSES, 'translate(0 22)'),
        shadow(78, 190, 56),
      ],
    },
  ],
  'chouchou': [
    // What the Buggy Pirates left of the shop: three charred posts with their
    // tops burnt ragged, a roof beam fallen across, the plank sign down in
    // front with nothing on it, and the one pack of dog food Luffy brought
    // him out of the ruins, as the accent. It burns in his first episode, 6
    // (ch. 13), so the ruins can only follow from 7 (ch. 15).
    {
      episode: 7,
      chapter: 15,
      value: [
        {
          d: 'M22 141 V68 L25 62 L27 67 L29 60 V140 M62 137 V104 L64.5 98 L66.5 103 L69 97 V136.5 M110 133 V58 L113 52 L115 57 L118 48 V133',
        },
        { d: 'M118 92 L134 84 V96 L136.5 91 L138 96 V133', role: 'soft' },
        {
          d: 'M22 84 l7 -5 M22 98 l7 -5 M22 112 l7 -5 M22 126 l7 -5 M62 118 l7 -5 M62 130 l7 -5 M110 74 l8 -6 M110 88 l8 -6 M110 102 l8 -6 M110 114 l8 -6 M110 128 l8 -6',
          role: 'ambient',
        },
        { d: 'M110 66 L70 96 M110 72 L72 100.5' },
        { d: 'M94 140.5 L8 148 L10 166 L96 158.5 L92 154 L97 150 L91.5 146 Z' },
        { d: 'M8 148 L14 142 L88 135.5 L94 140.5' },
        { d: 'M9 154 L92.5 146.7 M9.6 160 L93.8 152.7', role: 'soft' },
        {
          d: 'M98 140 H132 V182 H98 Z M98 140 L107 133 H141 L132 140',
          role: 'accent',
        },
        { d: 'M132 182 L141 175 V133' },
        { d: 'M134 151 l6 -5 M134 163 l6 -5 M134 175 l6 -5', role: 'ambient' },
        { d: 'M104 150 H126 V170 H104 Z', role: 'soft' },
        shadow(54, 170, 46),
        shadow(120, 188, 26),
      ],
    },
  ],
  'fullbody': [
    // A knuckle for each hand: the iron knuckle in his colour where it always
    // lay, and its twin for the left hand set back behind it. The soup is gone
    // with the Baratie. He is "Double Ironfist" Fullbody under Hina at
    // Arabasta in 128 (ch. 214).
    {
      episode: 128,
      chapter: 214,
      value: [...LEFT_KNUCKLE, ...FULLBODY_KNUCKLE],
    },
  ],
  'yasopp': [
    // The musket that replaces his pistol, stood upright on its butt: the
    // muzzle seen round from above with the smoke of its shot in his colour,
    // the lock with the hammer cocked, the trigger guard, the long stock
    // flaring to a curved butt and its underside hatched; the ball still on
    // the ground. He holds it in the Red Hair camp in 151 (ch. 234).
    {
      episode: 151,
      chapter: 234,
      value: [
        { d: 'M68 41 V64 M74 41 V102' },
        { d: 'M68 41 a3 1.4 0 1 0 6 0 a3 1.4 0 1 0 -6 0' },
        {
          d: 'M68 64 L64 66 V108 C64 128 54 144 48 162 Q67 167 86 162 C84 150 84 140 84 132 C80 128 77 122 76 114 L74 102',
        },
        { d: 'M64 90 H74', role: 'soft' },
        {
          d: 'M64.6 72 l3 -3 M64.6 80 l3 -3 M64.6 98 l3 -3 M64.6 106 l3 -3',
          role: 'ambient',
        },
        {
          d: 'M74.4 106 C84 102 90 110 84 116 M74.4 102 l7 -2 l-1 -5',
          role: 'soft',
        },
        { d: 'M64 110 C54 112 54 126 64.6 126' },
        { d: 'M64 114 q-5 2 -4 7', role: 'soft' },
        { d: 'M72 120 C71 136 68 150 66.6 164.4', role: 'soft' },
        {
          d: 'M60 134 l5 -3.4 M57 142 l7 -4.4 M54 150 l9 -5.4 M51.4 158 l10 -6',
          role: 'ambient',
        },
        { d: 'M49.6 156 Q67 160.4 85.4 156', role: 'soft' },
        ...moved(YASOPP_SMOKE, 'translate(-50 -52)'),
        ...YASOPP_BALL,
      ],
    },
  ],
}
