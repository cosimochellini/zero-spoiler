import type { Drawings, Stroke } from '~/data/art/stroke'
import type { FruitRedrawing } from '~/data/features'
import {
  billow,
  type Body,
  crown,
  crownY,
  grown,
  type Growth,
  halfWidth,
  hatching,
  onRim,
  outline,
  type Point,
  polyline,
  ribs,
  shine,
  sprout,
} from '~/data/series/one-piece/art/fruits/kit'
import {
  leafPath,
  shadowUnder,
  stemPath,
} from '~/data/series/one-piece/art/fruits/parts'
import { bezier } from '~/data/series/one-piece/art/fruits/shape'
import { ring } from '~/data/series/one-piece/art/fruits/swirls'
import { point } from '~/data/series/one-piece/art/fruits/units'

/**
 * Every fruit's hand-drawn composition. Fruit + power drawings use the body
 * kit, with the accent on the power acting on the fruit. Real-fruit drawings
 * show the fruit itself, without a power, from its showing in the story.
 *
 * All drawings use absolute commands, no fills, exactly one accent, and
 * stay inside the 160x200 box.
 */

/** Robin sprouts arms from Pell in episode 106, before the fruit opens at 130. */
const FLOWER_BODY: Body = { family: 'segmented', cy: 116 }

/** Whitebeard strikes the air like glass in 461/552, before the 466 opening. */
const TREMOR_BODY: Body = { family: 'oblong', cy: 116 }

/** Enel becomes lightning in 171–173, before the fruit is named in 175/266. */
const RUMBLE_BODY: Body = { family: 'round', cy: 119 }

const DEGREES = Math.PI / 180

/**
 * A stretch of an ellipse as the points along it, from one angle to another
 * in degrees, sampled for an absolute polyline.
 */
function trace(
  centre: [number, number],
  radii: [number, number],
  sweep: [from: number, to: number, steps?: number],
): string[] {
  const [cx, cy] = centre
  const [rx, ry] = radii
  const [from, to, steps = 14] = sweep

  return Array.from({ length: steps + 1 }, (_unused, at) => {
    const angle = (from + ((to - from) * at) / steps) * DEGREES

    return point(cx + rx * Math.cos(angle), cy + ry * Math.sin(angle))
  })
}

/** A dot, as the zero-length line the pen draws one with. */
function speck(x: number, y: number): string {
  return `M${point(x, y)} L${point(x, y)}`
}

/** Buggy's pieces float separately in episode 5, chapter 11. */
const CHOP_BODY: Body = { family: 'gourd', cy: 113 }

/** Law operates inside Room before the fruit's opening at episode 590/665. */
const OP_BODY: Body = { family: 'segmented', cy: 116 }

/** Two counter-wound spirals sharing one line. Flatten the pair near the rim. */
function doubleCurl([x, y]: Point, [rx, ry]: Point, degrees: number): string {
  const angle = degrees * DEGREES
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const at = (u: number, v: number): string =>
    point(x + u * rx * cos - v * ry * sin, y + u * rx * sin + v * ry * cos)

  return [
    `M${at(-1.1, 0.15)}`,
    `C${at(-1.5, 0.1)} ${at(-1.35, -0.5)} ${at(-0.9, -0.44)}`,
    `C${at(-0.15, -0.34)} ${at(-0.42, 0.98)} ${at(-1.25, 0.87)}`,
    `C${at(-2.44, 0.72)} ${at(-2.14, -1)} ${at(-1, -1)}`,
    `C${at(0.35, -1)} ${at(-0.35, 1)} ${at(1, 1)}`,
    `C${at(2.14, 1)} ${at(2.44, -0.72)} ${at(1.25, -0.87)}`,
    `C${at(0.42, -0.98)} ${at(0.15, 0.34)} ${at(0.9, 0.44)}`,
    `C${at(1.35, 0.5)} ${at(1.5, -0.1)} ${at(1.1, -0.15)}`,
  ].join(' ')
}

/** A single open spiral rising to the tip of a flame, petal or berry. */
function tipCurl(x: number, y: number, r: number): string {
  const at = (u: number, v: number): string =>
    point(x + u * r, y + v * Math.abs(r))
  return [
    `M${at(0.3, -1.48)}`,
    `C${at(0.15, -1)} ${at(-1, -0.95)} ${at(-1, 0)}`,
    `C${at(-1, 1.24)} ${at(0.94, 1.2)} ${at(0.94, 0.08)}`,
    `C${at(0.94, -0.72)} ${at(-0.44, -0.64)} ${at(-0.37, 0.04)}`,
    `C${at(-0.35, 0.27)} ${at(-0.12, 0.38)} ${at(0.1, 0.26)}`,
  ].join(' ')
}

/** One lobe of the dark fruit: a teardrop, its tip turned up and over. */
function teardrop(cx: number, cy: number, r: number): string {
  const at = (x: number, y: number): string => point(cx + x * r, cy + y * r)

  return [
    `M${at(0.3, -1.5)}`,
    `C${at(0.2, -1)} ${at(1, -0.8)} ${at(1, 0)}`,
    `C${at(1, 0.6)} ${at(0.55, 1)} ${at(0, 1)}`,
    `C${at(-0.55, 1)} ${at(-1, 0.6)} ${at(-1, 0)}`,
    `C${at(-1, -0.5)} ${at(-0.6, -0.9)} ${at(0.3, -1.5)}`,
    'Z',
  ].join(' ')
}

/** Where the inner lobes of the dark fruit sit, row by row. */
const LOBES: [number, number][] = [
  [66, 94],
  [94, 94],
  [52, 118],
  [80, 118],
  [108, 118],
  [66, 142],
  [94, 142],
]

/** Crocodile dissolves into sand in 106, before the fruit opens at 112/184. */
const SAND_BODY: Body = { family: 'pear', cy: 104 }

/** The top of the dune the fruit is sunk in, from the near side to the far. */
const DUNE: Point[] = [
  [8, 186],
  [30, 164],
  [56, 136],
  [80, 128],
  [106, 133],
  [132, 156],
  [152, 186],
]

/** Whether a point of the rim is where the far shoulder blows away. */
function blownOff(x: number, y: number): boolean {
  return x > 96 && y > 96 && y < 134
}

/** Doflamingo moves people like puppets in 207/303, before the 700 opening. */
const STRING_BODY: Body = { family: 'oblong', cy: 111 }

/** The egg the bubble fruit is shaped as: narrower at the top. */
function eggAt(angle: number, side = 1): string {
  const radians = angle * DEGREES
  const width = 42 * Math.cos(radians) * (1 + 0.1 * Math.sin(radians))

  return point(80 + side * width, 114 + 52 * Math.sin(radians))
}

/** A fishhook, the mark on the dark half of the brush fruit. */
function fishhook(x: number, y: number): string {
  return [
    `M${point(x - 2, y - 9)}`,
    `C${point(x + 4, y - 4)} ${point(x + 4, y + 5)} ${point(x - 1, y + 5)}`,
    `C${point(x - 5, y + 5)} ${point(x - 5, y - 1)} ${point(x - 1, y)}`,
  ].join(' ')
}

/** Where the dark half of the brush fruit gives way to the light. */
const DRIP_Y = 122

/** The round kit body, where most of the pilot fruits sit. */
const ROUND: Body = { family: 'round', cy: 116 }

/** Where the smoke fruit sits: high enough to sink its foot in the cloud. */
const SMOKE_BODY: Body = { family: 'segmented', cy: 100 }

/** Where the bomb fruit's blast is centred: on its right side, at the waist. */
const BLAST = { cx: 122, cy: 116, tilt: 8 }

/** A ragged star about the blast, one radius per point, inner and outer. */
function blast(reach: number[]): string {
  return polyline(
    reach.map((r, at) => {
      const angle = (BLAST.tilt + (360 * at) / reach.length) * DEGREES

      return point(
        BLAST.cx + r * Math.cos(angle),
        BLAST.cy + r * Math.sin(angle),
      )
    }),
    true,
  )
}

/**
 * One horn grown out of the shoulder: both ends of it sit on the rim, so the
 * horn comes out of the skin rather than resting on it. Out, up, and the tip
 * turned in.
 */
const HORN: Growth = {
  from: 90,
  to: 77,
  through: [
    [50, 88],
    [58, 80],
    [60, 68],
    [61, 60],
    [58, 54],
    [54, 50],
    [52, 58],
    [50, 66],
    [44, 72],
    [38, 77],
    [30, 78],
  ],
}

/** The ice fruit: a heart, standing high enough to be frozen in. */
const ICE_BODY: Body = { family: 'heart', cy: 100 }

/**
 * The top of the ice, left to right: shards pointing up at angles, with the
 * gaps between them low enough to show the fruit behind.
 */
const SHARDS: Point[] = [
  [14, 178],
  [16, 150],
  [30, 130],
  [40, 150],
  [56, 112],
  [70, 142],
  [88, 106],
  [100, 140],
  [124, 114],
  [130, 140],
  [146, 128],
  [146, 178],
]

/** How high a profile stands at a point across it: the ice, the snow. */
function heightOn(profile: Point[], x: number): number {
  const right = profile.findIndex(([at]) => at >= x)
  const [x1, y1] = profile[right] ?? [x, 178]
  const [x0, y0] = profile[right - 1] ?? [x1, y1]

  return x1 === x0 ? y1 : y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
}

/** The waist of a gourd at a height, where its two bulbs meet. */
function waist(body: Body, y: number): Stroke {
  return {
    d: [
      `M${point(...onRim(body, y, -1))}`,
      `C${point(70, y + 6)} ${point(90, y + 6)}`,
      point(...onRim(body, y, 1)),
    ].join(' '),
    role: 'soft',
  }
}

/** The spring fruit: a gourd, its stalk wound into a coil. */
const SPRING_BODY: Body = { family: 'gourd', cy: 124 }

/** The coil: turns, the height it climbs, its width and how far it leans. */
const COIL = { turns: 4.5, height: 40, rx: 8, ry: 3.5, steps: 72 }

/** The munch fruit: an oblong, a bite gone out of its shoulder. */
const MUNCH_BODY: Body = { family: 'oblong', cy: 116 }

/** The bite: where the teeth closed, and how wide the mouth was. */
const BITE = { cx: 116, cy: 84, r: 30 }

/** The stretch of the bite's edge that runs through the fruit, as points. */
function biteEdge(r: number, step: number): Point[] {
  return Array.from({ length: 360 / step + 1 }, (_unused, at): Point => {
    const angle = (at * step * Math.PI) / 180

    return [BITE.cx + r * Math.cos(angle), BITE.cy + r * Math.sin(angle)]
  }).filter(([x, y]) => Math.abs(x - 80) < halfWidth(MUNCH_BODY, y) - 1)
}

/** The falcon fruit: a pear, narrow at the shoulder. */
const FALCON_BODY: Body = { family: 'pear', cy: 118 }

/**
 * One wing out of the shoulder, both ends of it on the rim: up to the tip
 * along its leading edge, then back down in three steps, one per flight
 * feather.
 */
const WING: Growth = {
  from: 92,
  to: 112,
  through: [
    [34, 74],
    [48, 56],
    [66, 44],
    [68, 54],
    [66, 60],
    [62, 64],
    [64, 72],
    [60, 78],
    [54, 82],
    [54, 90],
    [48, 96],
    [40, 100],
    [36, 104],
    [32, 108],
  ],
}

/** The slip fruit: an oblong, glossy enough that what hits it slides off. */
const SLIP_BODY: Body = { family: 'oblong', cy: 116 }

/** The rim heights the streak runs between, and how far in from the rim. */
const GLIDE = { from: 74, to: 124, inset: 5 }

/**
 * The streak: a long polish down the near shoulder, just in from the rim,
 * flicking out past the rim at its foot where the stone came off it.
 */
function glide(): string {
  const hug = Array.from({ length: 13 }, (_unused, at) => {
    const y = GLIDE.from + ((GLIDE.to - GLIDE.from) * at) / 12
    const [x] = onRim(SLIP_BODY, y, -1)

    return [x + GLIDE.inset, y] as const
  })
  const [endX, endY] = hug.at(-1) ?? [0, 0]
  const flick = [
    point(endX - 1, endY + 10),
    point(endX - 6, endY + 18),
    point(endX - 13, endY + 25),
  ].join(' ')

  return `${polyline(hug.map(([x, y]) => point(x, y)))} C${flick}`
}

/** What every kit fruit is drawn with: its outline, crown, shine and hatching. */
function kitBody(
  body: Body,
  hatches: number[],
  keep?: (x: number, y: number) => boolean,
): Stroke[] {
  return [
    { d: outline(body, keep) },
    crown(body),
    shine(body),
    hatching(body, hatches),
  ]
}

/** The snow fruit: a heart, the snow banked up its far side. */
const SNOW_BODY: Body = { family: 'heart', cy: 108 }

/** The top of the drift, from the ground on the near side up to the shoulder. */
const DRIFT: Point[] = [
  [38, 176],
  [72, 162],
  [98, 136],
  [112, 108],
  [124, 84],
]

/** A snowflake: three short strokes crossed. */
function flake(x: number, y: number): string {
  return [0, 60, 120]
    .map((angle) => {
      const dx = 3.5 * Math.cos(angle * DEGREES)
      const dy = 3.5 * Math.sin(angle * DEGREES)

      return `M${point(x - dx, y - dy)} L${point(x + dx, y + dy)}`
    })
    .join(' ')
}

/** Vegapunk's artificial apple is eaten in episode 611, chapter 685. */
const ARTIFICIAL_APPLE: Body = { family: 'round', cy: 118 }

/** Unequal ring pairs scattered over the apple, as seen in the flashback. */
const APPLE_RINGS: [number, number, number][] = [
  [62, 101, 9],
  [96, 90, 7],
  [52, 124, 7],
  [84, 121, 14],
  [109, 112, 6],
  [65, 146, 8],
  [98, 145, 8],
]

/** The spin fruit: a heart, lifted clear of its shadow. */
const SPIN_BODY: Body = { family: 'heart', cy: 104 }

/** Where the propeller turns: the top of the stalk. */
const HUB: Point = [80, crownY(SPIN_BODY) - 16]

/** The arms fruit: a gourd, a blade out of its waist. */
const ARMS_BODY: Body = { family: 'gourd', cy: 120 }

/** The press fruit: a round, sunk low in what it was pressed into. */
const PRESS_BODY: Body = { family: 'round', cy: 126 }

/** The crater about its foot, seen a little from above. */
const CRATER = { cx: 80, cy: 158, rx: 62, ry: 14 }

/** Where the near rim of the crater runs, at a point across it. */
function nearRim(x: number): number {
  const across = (x - CRATER.cx) / CRATER.rx

  return CRATER.cy + CRATER.ry * Math.sqrt(Math.max(0, 1 - across ** 2))
}

/** A stretch of the crater's rim, set down a little when it has cracked. */
function rim(from: number, to: number, drop = 0): string {
  return polyline(
    trace(
      [CRATER.cx, CRATER.cy + drop],
      [CRATER.rx - drop, CRATER.ry],
      [from, to, Math.round((to - from) / 8)],
    ),
  )
}

/** The glare fruit: a pear, seen through. */
const GLARE_BODY: Body = { family: 'pear', cy: 118 }

/** The ring of thumb and index finger, half over the near side. */
const LENS = { cx: 54, cy: 132, r: 19 }

/** The jacket fruit: an oblong, its skin worn like a coat. */
const JACKET_BODY: Body = { family: 'oblong', cy: 116 }

/** The barrier fruit: a round, flat on the side that meets the glass. */
const BARRIER_BODY: Body = { family: 'round', cy: 114 }

/** Where the fruit meets the pane. */
const PANE_X = 114

/** The swim fruit: an oblong, half under the ground it swims in. */
const SWIM_BODY: Body = { family: 'oblong', cy: 122 }

/** The ground line the swim fruit is half under. */
const SWIM_GROUND = 128

/** How far the swimmer is tipped forward, in degrees. */
const SWIM_TIP = 22

/** A point of the swim fruit, turned forward about the middle of its body. */
function tip(x: number, y: number): string {
  const [dx, dy] = [x - 80, y - SWIM_BODY.cy]
  const [cos, sin] = [
    Math.cos(SWIM_TIP * DEGREES),
    Math.sin(SWIM_TIP * DEGREES),
  ]

  return point(80 + dx * cos - dy * sin, SWIM_BODY.cy + dx * sin + dy * cos)
}

/** How low a point of the swim fruit sits once it is tipped forward. */
function swimHeight(x: number, y: number): number {
  return (
    SWIM_BODY.cy
    + (x - 80) * Math.sin(SWIM_TIP * DEGREES)
    + (y - SWIM_BODY.cy) * Math.cos(SWIM_TIP * DEGREES)
  )
}

/**
 * A stroke with every point moved, by default the swim fruit's tip forward.
 * A fruit path is absolute points, a command letter before the first of
 * each, so it moves a point at a time.
 */
function tipped(
  stroke: Stroke,
  move: (x: number, y: number) => string = tip,
): Stroke {
  const tokens = stroke.d.split(' ')
  const turned: string[] = []
  let at = 0

  while (at < tokens.length) {
    const token = tokens[at] ?? ''
    const command = /^[A-Z]/u.test(token) ? token.charAt(0) : ''

    if (command === 'Z') {
      turned.push(command)
      at += 1
    } else {
      const x = Number(token.slice(command.length))

      turned.push(`${command}${move(x, Number(tokens[at + 1]))}`)
      at += 2
    }
  }

  return { ...stroke, d: turned.join(' ') }
}

/** The ripple fruit: a pear, a cape off its shoulder. */
const RIPPLE_BODY: Body = { family: 'pear', cy: 120 }

/**
 * The cape out of the shoulder, both ends on the rim: out along a wavy top
 * edge, down a trailing edge in waves, and back along the bottom.
 */
const CAPE: Growth = {
  from: 92,
  to: 112,
  through: [
    [26, 86],
    [38, 80],
    [48, 84],
    [56, 88],
    [64, 86],
    [72, 80],
    [74, 90],
    [66, 96],
    [70, 103],
    [74, 110],
    [64, 116],
    [72, 124],
    [60, 120],
    [52, 126],
    [42, 120],
    [34, 116],
    [26, 118],
  ],
}

/** The ton fruit: a gourd, coming down hard. */
const TON_BODY: Body = { family: 'gourd', cy: 120 }

/** The heal fruit: a pear, mending. */
const HEAL_BODY: Body = { family: 'pear', cy: 118 }

/** The gas fruit: a pear, its lower half gone to gas. */
const GAS_BODY: Body = { family: 'pear', cy: 100 }

/** Where the skin stops and the gas starts: the pear at its widest. */
const GAS_LINE = 128

/** The stitch fruit: an oblong, sewn to the ground. */
const STITCH_BODY: Body = { family: 'oblong', cy: 112 }

/** A cross stitch over the foot and the ground, at a point across it. */
function crossStitch(x: number): string {
  return `M${point(x - 5, 150)} L${point(x + 5, 170)} M${point(x + 5, 150)} L${point(x - 5, 170)}`
}

/** The art fruit: a gourd, its lower bulb pulled out of line. */
const ART_BODY: Body = { family: 'gourd', cy: 118 }

/** Where the upper bulb ends and the cut bands of the lower one begin. */
const ART_TOP = 118

/**
 * The bands of the lower bulb, each as its top and bottom, how far it has
 * slid sideways and how far it has turned, in degrees, about its middle.
 */
const ART_BANDS: [top: number, bottom: number, slide: number, turn: number][] =
  [
    [ART_TOP + 2, 130, 12, 0],
    [136, 146, -13, -12],
    [152, 164, 7, 0],
  ]

/** A point turned about a centre by an angle in degrees. */
function rotated([x, y]: Point, [cx, cy]: Point, angle: number): Point {
  const [cos, sin] = [Math.cos(angle * DEGREES), Math.sin(angle * DEGREES)]

  return [
    cx + (x - cx) * cos - (y - cy) * sin,
    cy + (x - cx) * sin + (y - cy) * cos,
  ]
}

/**
 * One band of the lower bulb, cut straight across top and bottom, slid and
 * turned, with the near edge of its cut face; `rib` is where its own
 * segment line runs, which no other band's meets.
 */
function artBand(at: number, rib: number): [band: string, line: string] {
  const [top = 0, bottom = 0, slide = 0, turn = 0] = ART_BANDS[at] ?? []
  const heights = Array.from(
    { length: (bottom - top) / 2 + 1 },
    (_unused, step) => top + step * 2,
  )
  const middle: Point = [80 + slide, (top + bottom) / 2]
  const placed = (x: number, y: number): string => {
    return point(...rotated([x + slide, y], middle, turn))
  }
  const band = [
    ...heights.map((y) => placed(onRim(ART_BODY, y, -1)[0], y)),
    ...heights.toReversed().map((y) => placed(onRim(ART_BODY, y, 1)[0], y)),
  ]

  const [left, right] = [
    onRim(ART_BODY, top, -1)[0],
    onRim(ART_BODY, top, 1)[0],
  ]

  return [
    polyline(band, true),
    [
      // The near edge of the cut face, which shows from above.
      `M${placed(left, top)} C${placed(left + 8, top + 5)}`,
      `${placed(right - 8, top + 5)} ${placed(right, top)}`,
      `M${placed(80 + rib, top + 6)} L${placed(80 + rib, bottom - 2)}`,
    ].join(' '),
  ]
}

const ART_CUTS = [artBand(0, -10), artBand(1, 8), artBand(2, -2)]

/** The hobby fruit: a heart, its near side a doll's arm. */
const HOBBY_BODY: Body = { family: 'heart', cy: 112 }

/** The doll's joint at the shoulder, and the arm swung out from it. */
const JOINT: Point = onRim(HOBBY_BODY, 92, -1)

const ARM = { from: 98, to: 130, width: 10, swing: 24 * DEGREES }

/** The pin joint at the foot, where the doll's leg hangs. */
const HIP = { cx: 80, cy: 154, r: 5 }

/** A point of the arm, swung out about the joint. */
function swung([x, y]: Point): string {
  const [dx, dy] = [x - JOINT[0], y - JOINT[1]]
  const [cos, sin] = [Math.cos(ARM.swing), Math.sin(ARM.swing)]

  return point(JOINT[0] + dx * cos - dy * sin, JOINT[1] + dx * sin + dy * cos)
}

/** One edge of the arm, as it lay along the rim before it swung. */
function armEdge(inset: number): Point[] {
  return Array.from({ length: (ARM.to - ARM.from) / 4 + 1 }, (_unused, at) => {
    const y = ARM.from + at * 4

    return [onRim(HOBBY_BODY, y, -1)[0] + inset, y]
  })
}

const ARM_OUTER = armEdge(0)

const ARM_INNER = armEdge(ARM.width)

/** The stick fruit: a gourd, pulled up out of its own mucus. */
const STICK_BODY: Body = { family: 'gourd', cy: 106 }

/** Where the strands reach the puddle. */
const PUDDLE_Y = 174

/**
 * One thick strand of mucus from the foot down to the puddle: wide where it
 * holds on at either end, sagging to a neck partway down.
 */
function strand(x: number, neck: number): string {
  const top = crownY(STICK_BODY) + 92 - Math.abs(x - 80) / 4
  const mid = top + (PUDDLE_Y - top) * neck

  return [-1, 1]
    .map((way) => {
      return [
        `M${point(x + way * 8, top)}`,
        `C${point(x + way * 2.5, mid - 6)} ${point(x + way * 2.5, mid + 4)}`,
        point(x + way * 10, PUDDLE_Y),
      ].join(' ')
    })
    .join(' ')
}

/** The stone fruit: a segmented one, its foot gone into a course of stone. */
const STONE_BODY: Body = { family: 'segmented', cy: 114 }

/** The course of stone the fruit stands in, top and bottom. */
const COURSE = { top: 148, bottom: 172 }

/** Where a rib, or the rim (`at` 1), reaches the course, either side. */
function intoCourse(at: number, way: number): number {
  return 80 + way * at * halfWidth(STONE_BODY, COURSE.top)
}

/** One stone of the course, its corners knocked off. */
function block(x0: number, x1: number): string {
  const { top, bottom } = COURSE
  const corners: Point[] = [
    [x0 + 2, top],
    [x1 - 2, top],
    [x1, top + 2],
    [x1, bottom - 2],
    [x1 - 2, bottom],
    [x0 + 2, bottom],
    [x0, bottom - 2],
    [x0, top + 2],
  ]

  return polyline(
    corners.map(([x, y]) => point(x, y)),
    true,
  )
}

/**
 * The stone arm that rises out of the course past the fruit's far side: up
 * from the bottom of the course, a rough wrist, and a hand of three blocky
 * fingers and a thumb turned towards the fruit, then back down.
 */
const STONE_ARM = {
  left: 134,
  right: 152,
  rim: [
    [134, 172],
    [134, 128],
    [133, 104],
    [134, 82],
    [128, 72],
    [122, 60],
    [125, 54],
    [131, 62],
    [131, 46],
    [136, 43],
    [138, 58],
    [139, 40],
    [144, 38],
    [146, 58],
    [147, 46],
    [152, 47],
    [153, 66],
    [151, 84],
    [152, 106],
    [152, 172],
  ] satisfies Point[],
  /** Each joint, as its heights at the near and the far edge. */
  joints: [
    [148, 148],
    [126, 125],
    [104, 106],
    [86, 84],
  ] satisfies [near: number, far: number][],
  /**
   * Where the upright joint runs in each course between two joints, so the
   * stones are laid staggered; its ends sit on the joints above and below.
   */
  bonds: [141, 146, 140],
}

/** The height of one of the stone arm's joints at an x across the arm. */
function armJoint(at: number, x: number): number {
  const [near = 0, far = near] = STONE_ARM.joints[at] ?? []

  return (
    near
    + ((far - near) * (x - STONE_ARM.left)) / (STONE_ARM.right - STONE_ARM.left)
  )
}

/** The pop fruit: a round, its shoulder swelling up. */
const POP_BODY: Body = { family: 'round', cy: 118 }

/** The stretch of the rim the swelling has, as angles in degrees. */
const SWELL = { from: 196, to: 252 }

/** The calm fruit: a heart, its sound kept in. */
const CALM_BODY: Body = { family: 'heart', cy: 114 }

/** Where the sound of the broken vase starts, beside the fruit. */
const SOUND: Point = [37, 154]

/** The mammoth fruit: a gourd, tusks out of its sides at the waist. */
const MAMMOTH_BODY: Body = { family: 'gourd', cy: 118 }

/**
 * One heavy tusk out of the side, both ends on the rim: out and down past
 * the lower bulb, curling forward and up at the tip, and back up along its
 * inside.
 */
const TUSK: Growth = {
  from: 104,
  to: 126,
  through: [
    [48, 110],
    [58, 116],
    [63, 128],
    [68, 142],
    [64, 166],
    [52, 176],
    [44, 178],
    [36, 168],
    [34, 148],
    [38, 158],
    [44, 166],
    [50, 162],
    [55, 152],
    [55, 138],
    [50, 132],
    [46, 128],
    [42, 126],
  ],
}

/** The line down the middle of a tusk, which gives it its round. */
function tuskRound(way: number): string {
  const at = (dx: number, y: number): string => point(80 + way * dx, y)

  return `M${at(52, 121)} C${at(57, 128)} ${at(60, 146)} ${at(56, 164)}`
}

/** The soul fruit: a round, its soul leaving the near shoulder. */
const SOUL_BODY: Body = { family: 'round', cy: 118 }

/** Where on the near rim the soul is drawn out: the gap, top and bottom. */
const SOUL_GAP = { top: 80, bottom: 96 }

/**
 * The soul drawn out of the gap: a wavering neck up and away from the
 * shoulder into the fist that holds it, and above the fist the plume of
 * it, a lumpy billow of smoke with one curl in it.
 */
function soul(): string {
  return [
    `M${point(...onRim(SOUL_BODY, SOUL_GAP.bottom, -1))}`,
    'C36 92 38 86 38 81',
    `M${point(...onRim(SOUL_BODY, SOUL_GAP.top, -1))}`,
    'C50 76 44 70 39 66',
    'M22 60 C14 56 14 48 18 44 C10 40 10 28 20 28 C20 18 34 14 40 22 C48 20 56 28 50 34 C56 40 52 48 46 48 C44 52 40 56 36 60',
    'M27 38 C25 32 31 30 33 34',
  ].join(' ')
}

/**
 * The hand pulling the soul out: the fist closed round it, the thumb over
 * the top, and the forearm off to the left.
 */
const SOUL_FIST = [
  'M20 62 C26 58 34 58 38 63 L40 80 C34 86 24 86 18 82 L18 62',
  'M18 64 L6 66 M18 80 L6 81',
].join(' ')

/** The book fruit: a round, held up over an open book. */
const BOOK_BODY: Body = { family: 'round', cy: 96 }

/** One page of the open book, out from the spine: its edges at a share across. */
function page(way: number, along: number): string {
  const back = 152
  const front = 180
  const y = back + (front - back) * along
  const at = (dx: number, dy: number): string => point(80 + way * dx, y + dy)

  return `M${at(0, 0)} C${at(16, -9)} ${at(44, -9)} ${at(58, 2 - along * 2)}`
}

/** The wring fruit: a gourd, wrung at its waist. */
const WRING_BODY: Body = { family: 'gourd', cy: 120 }

/** How far each bulb is turned, top one way and bottom the other. */
function wrung(x: number, y: number): string {
  return point(x + 5 * Math.tanh((116 - y) / 10), y)
}

/** The egg fruit: an oblong, cracked open like an egg. */
const EGG_BODY: Body = { family: 'oblong', cy: 118 }

/** The break, from the near shoulder down to the far foot. */
const BREAK = { from: onRim(EGG_BODY, 100, -1), to: onRim(EGG_BODY, 146, 1) }

/** How high the break runs at a point across it. */
function breakAt(x: number): number {
  const [x0, y0] = BREAK.from
  const [x1, y1] = BREAK.to

  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
}

/** The zigzag of the break, as points from end to end. */
function breakLine(): Point[] {
  const [x0] = BREAK.from
  const [x1] = BREAK.to
  const teeth = 6

  return Array.from({ length: teeth + 1 }, (_unused, at): Point => {
    const x = x0 + ((x1 - x0) * at) / teeth
    // The teeth alternate up and down; the two ends sit on the rim.
    const off = at === 0 || at === teeth ? 0 : -5 * (-1) ** at

    return [x, breakAt(x) + off]
  })
}

/** The top of the shell, lifted off the break and tipped back. */
function lifted(x: number, y: number): string {
  const [hx, hy] = BREAK.from
  const turn = -18 * DEGREES
  const [dx, dy] = [x - hx, y - hy]

  return point(
    hx + dx * Math.cos(turn) - dy * Math.sin(turn) - 2,
    hy + dx * Math.sin(turn) + dy * Math.cos(turn) - 12,
  )
}

/** The heat fruit: a pear, its near side too hot to touch. */
const HEAT_BODY: Body = { family: 'pear', cy: 118 }

/** The stretch of the near side that wavers with the heat, top and bottom. */
const HEAT = { top: 116, bottom: 152 }

/**
 * One line of heat off the near side at a height: short, wavering, out and
 * a little up, and straight at its tip, so it never curls into steam.
 */
function heatLine(y: number): string {
  const [x0] = onRim(HEAT_BODY, y, -1)

  return polyline(
    Array.from({ length: 13 }, (_unused, at) => {
      const along = at / 12

      return point(
        x0 - 6 - 20 * along,
        y - 6 * along + 1.8 * Math.sin(along * 2.5 * Math.PI),
      )
    }),
  )
}

/** The puff fruit: a heart, a plume rising out of its belly. */
const PUFF_BODY: Body = { family: 'heart', cy: 112 }

/** The cook fruit: a round, its lower half turned to meat. */
const COOK_BODY: Body = { family: 'round', cy: 116 }

/** Where the skin stops and the meat starts. */
const SEAM = 126

/** The pump fruit: a segmented one, sticks rising out of its rim. */
const PUMP_BODY: Body = { family: 'segmented', cy: 120 }

/** The sticks: the rim angle each leaves at, which way it points, how long. */
const STICKS = [
  { at: 214, way: 250, reach: 36 },
  { at: 232, way: 264, reach: 42 },
  { at: 250, way: 278, reach: 36 },
]

/** The burst over the sticks: its middle, and the angles of its rays. */
const ROUSING = {
  cx: 50,
  cy: 58,
  from: 26,
  to: 34,
  rays: [200, 235, 270, 305, 340],
}

/** The short rays of the burst, the people roused, over the sticks. */
const ROUSING_RAYS = ROUSING.rays
  .map((angle) => {
    const [dx, dy] = [Math.cos(angle * DEGREES), Math.sin(angle * DEGREES)]
    const at = (r: number): string =>
      point(ROUSING.cx + dx * r, ROUSING.cy + dy * r)

    return `M${at(ROUSING.from)} L${at(ROUSING.to)}`
  })
  .join(' ')

/** Where a stick leaves the rim. */
function stickBase(at: number): Point {
  return [
    80 + 44 * Math.cos(at * DEGREES),
    PUMP_BODY.cy + 46 * Math.sin(at * DEGREES),
  ]
}

/**
 * One stick out of the rim: a little crooked, a knot on one side, the end
 * snapped off at a slant, and a twig off it partway up.
 */
function stick({ at, way, reach }: (typeof STICKS)[number]): string {
  const [bx, by] = stickBase(at)
  const [ux, uy] = [Math.cos(way * DEGREES), Math.sin(way * DEGREES)]
  const [nx, ny] = [-uy, ux]
  const at2 = (along: number, across: number): string => {
    return point(bx + ux * along + nx * across, by + uy * along + ny * across)
  }

  return [
    `M${at2(0, -2.2)} L${at2(reach * 0.45, -1.4)} L${at2(reach * 0.5, -2.6)}`,
    `L${at2(reach * 0.56, -1.4)} L${at2(reach + 2, -1.4)} L${at2(reach - 2, 1.6)}`,
    `L${at2(reach * 0.6, 1.8)} L${at2(0, 2.2)}`,
    `M${at2(reach * 0.62, 1.8)} L${at2(reach * 0.8, 8)}`,
  ].join(' ')
}

/** The push fruit: a pear, the ground pushed up over its foot. */
const PUSH_BODY: Body = { family: 'pear', cy: 114 }

/**
 * The street rolled up into a wave, as chains of cubics: its top, from the
 * ground on the near side up to the crest curling over the foot, and its
 * face, from under the lip down to the ground.
 */
const PUSH_WAVE: Point[] = [
  [8, 176],
  [24, 160],
  [36, 136],
  [52, 126],
  [62, 120],
  [76, 122],
  [80, 132],
  [82, 140],
  [76, 146],
  [70, 142],
]
const PUSH_FACE: Point[] = [
  [72, 148],
  [78, 156],
  [86, 166],
  [90, 176],
]

/** Points along a chain of cubics, from one end to the other. */
function alongChain(line: Point[], steps: number, upTo = 1): Point[] {
  return Array.from({ length: steps + 1 }, (_unused, at) => {
    return onChain(line, (upTo * at) / steps)
  })
}

/**
 * The height of the wave across the box, its top up to the crest and then
 * its face, which is what hides the fruit's foot.
 */
const BANK: Point[] = [
  ...alongChain(PUSH_WAVE, 12, 2 / 3),
  ...alongChain(PUSH_FACE, 6).filter(([x]) => x > 80),
]

/**
 * The paving on the wave's face: two courses following its top, and the
 * joints across them, staggered from one course to the next.
 */
const PAVING = [
  ...[7, 14].map((across) => {
    return polyline(
      Array.from({ length: 13 }, (_unused, at) => {
        return point(...offChain(PUSH_WAVE, 0.1 + (0.46 * at) / 12, across))
      }),
    )
  }),
  ...[
    [0.2, 0],
    [0.36, 0],
    [0.52, 0],
    [0.28, 7],
    [0.44, 7],
  ].map(([along = 0, across = 0]) => {
    return `M${point(...offChain(PUSH_WAVE, along, across))} L${point(...offChain(PUSH_WAVE, along, across + 7))}`
  }),
].join(' ')

/** A frame turned about a centre: a point across it and down it, in the box. */
function turnedAbout(
  [cx, cy]: Point,
  degrees: number,
): (u: number, v: number) => Point {
  const [cos, sin] = [Math.cos(degrees * DEGREES), Math.sin(degrees * DEGREES)]

  return (u, v) => [cx + u * cos - v * sin, cy + u * sin + v * cos]
}

/** The turtle fruit: a round, a shell grown over its upper back. */
const TURTLE_BODY: Body = { family: 'round', cy: 122 }

/** The shell: its radii, how far its rim lips out, and how deep the rim is. */
const SHELL = { rx: 48, ry: 44, lip: 53, rim: 12 }

/** A point on the shell, in a frame tipped a little toward the near side. */
const onShell = turnedAbout([80, 110], 8)

/** Whether a point of the fruit is under the shell, above its rim. */
function underShell(x: number, y: number): boolean {
  const [u, v] = turnedAbout([0, 0], -8)(x - 80, y - 110)

  return v < SHELL.rim * Math.sqrt(Math.max(0, 1 - (u / SHELL.lip) ** 2)) + 1
}

/** A stretch of an ellipse about the middle of the shell, as points. */
function shellArc(
  [rx, ry]: [number, number],
  [from, to, steps]: [number, number, number],
  drop = 0,
): string[] {
  return Array.from({ length: steps + 1 }, (_unused, at) => {
    const angle = (from + ((to - from) * at) / steps) * DEGREES

    return point(...onShell(rx * Math.cos(angle), ry * Math.sin(angle) + drop))
  })
}

/** Points across the shell joined into one line. */
function onShellLine(points: Point[], closed = false): string {
  return polyline(
    points.map(([u, v]) => point(...onShell(u, v))),
    closed,
  )
}

/** Where the stalk comes up through the top of the shell. */
const SHELL_STALK = { baseY: 110 - SHELL.ry + 2, lean: 4, rise: 18 }

/** The castle fruit: a segmented one, a gate open in its near flank. */
const CASTLE_BODY: Body = { family: 'segmented', cy: 116 }

/** The barrels out of the gate: their top and bottom edges, and the muzzle. */
const CASTLE_BARRELS: [top: number, bottom: number, muzzle: number][] = [
  [109, 117, 16],
  [129, 137, 22],
]

/** The lick fruit: an oblong, its near flank turned to candy. */
const LICK_BODY: Body = { family: 'oblong', cy: 116 }

/**
 * The candy round the near half: its radii about the fruit's middle, the
 * angle it starts at below the far side and runs round to above it, and
 * the x of its straight edge, where those two ends meet.
 */
const CANDY = { rx: 50, ry: 53, from: 76, edge: 92 }

/** The mirror fruit: an oblong, its far half gone into a mirror. */
const MIRROR_BODY: Body = { family: 'oblong', cy: 118 }

/** The glass: its middle and radii. */
const GLASS = { cx: 116, cy: 112, rx: 28, ry: 56 }

/** The bis fruit: a heart, a biscuit breaking out of its side. */
const BIS_BODY: Body = { family: 'heart', cy: 112 }

/** A point on the biscuit, which is turned a little as it pushes out. */
const onBiscuit = turnedAbout([118, 112], -14)

/** Half the side of the biscuit, and how thick it is. */
const BISCUIT = { half: 17, thick: 7 }

/** One side of the biscuit, its edge crimped in even bumps. */
function crimp(from: Point, to: Point): string {
  const bumps = 5
  const parts: string[] = []

  for (let at = 0; at < bumps; at += 1) {
    const [ax, ay] = [
      from[0] + ((to[0] - from[0]) * at) / bumps,
      from[1] + ((to[1] - from[1]) * at) / bumps,
    ]
    const [dx, dy] = [(to[0] - from[0]) / bumps, (to[1] - from[1]) / bumps]

    parts.push(
      `C${point(ax + dy * 0.45, ay - dx * 0.45)}`,
      point(ax + dx + dy * 0.45, ay + dy - dx * 0.45),
      point(ax + dx, ay + dy),
    )
  }

  return parts.join(' ')
}

/** The memo fruit: a gourd, a strip of film drawn up out of its crown. */
const MEMO_BODY: Body = { family: 'gourd', cy: 122 }

/** The middle of the strip, as one cubic: up out of the crown and over. */
const REEL: Point[] = [
  [90, crownY(MEMO_BODY) + 4],
  [94, 28],
  [146, 16],
  [140, 74],
]

/** Where along the strip the snipped frame was, and half its width. */
const SNIP = { from: 0.62, to: 0.74, half: 7 }

/** A point on a chain of cubics, `along` the whole of it from 0 to 1. */
function onChain(line: Point[], along: number): Point {
  const cubics = (line.length - 1) / 3
  const at = Math.min(cubics - 1, Math.floor(along * cubics))

  return bezier(line.slice(at * 3, at * 3 + 4), along * cubics - at)
}

/**
 * A point `along` a chain of cubics, set off it `across` it, square to the
 * way the chain runs there.
 */
function offChain(line: Point[], along: number, across: number): Point {
  const [x, y] = onChain(line, along)
  const [x1, y1] = onChain(line, Math.min(1, along + 0.01))
  const [x0, y0] = onChain(line, Math.max(0, along - 0.01))
  const length = Math.hypot(x1 - x0, y1 - y0)

  return [x - ((y1 - y0) / length) * across, y + ((x1 - x0) / length) * across]
}

/** A point along the strip, set off its middle across it. */
function film(along: number, across: number): Point {
  return offChain(REEL, along, across)
}

/** One piece of the strip, from one cut to the other, as a closed outline. */
function filmPiece(from: number, to: number): string {
  const steps = Math.max(2, Math.round((to - from) * 40))
  const edge = (across: number): string[] => {
    return Array.from({ length: steps + 1 }, (_unused, at) => {
      return point(...film(from + ((to - from) * at) / steps, across))
    })
  }

  return polyline([...edge(SNIP.half), ...edge(-SNIP.half).toReversed()], true)
}

/** The sprocket ticks along both edges of a piece of the strip. */
function sprockets(from: number, to: number): string[] {
  const ticks: string[] = []

  for (let along = from + 0.025; along < to - 0.01; along += 0.06) {
    const tick = (way: number): string =>
      `M${point(...film(along, way * SNIP.half))} L${point(...film(along, way * (SNIP.half - 2.5)))}`
    ticks.push(tick(1), tick(-1))
  }

  return ticks
}

/** The albatross fruit: a segmented one, its wings hanging at its sides. */
const ALBATROSS_BODY: Body = { family: 'segmented', cy: 108 }

/**
 * One wing out of the side, both ends on the rim: up over the shoulder to a
 * sharp bend at the wrist, down the leading edge, the flight feathers
 * fanned out tip by tip, and back up its inside.
 */
const HANGING_WING: Growth = {
  from: 100,
  to: 126,
  through: [
    [54, 94],
    [60, 86],
    [66, 86],
    [70, 86],
    [72, 98],
    [72, 112],
    [72, 130],
    [73, 150],
    [73, 172],
    ...(
      [
        [72, 180],
        [66, 168],
        [63, 184],
        [58, 170],
        [54, 182],
        [50, 166],
        [45, 176],
        [44, 160],
        [38, 168],
      ] satisfies Point[]
    ).flatMap((at) => [at, at, at]),
    [40, 156],
    [46, 146],
    [46, 136],
    [46, 130],
    [44, 127],
  ],
}

/** The mochi fruit: an oblong, its near side drawn out in a strand. */
const MOCHI_BODY: Body = { family: 'oblong', cy: 106 }

/** Where on the near rim the strand leaves, top and bottom. */
const STRAND = { top: 108, bottom: 144 }

/** The grow fruit: a gourd, a giant book leaning into its side. */
const GROW_BODY: Body = { family: 'gourd', cy: 120 }

/** The book: how wide and tall its cover is, and how its depth shows. */
const TOME = { wide: 32, tall: 112, deep: [8, -5] }

/** Where the foot of the book's spine stands, and how far it leans. */
const SPINE = { x: 115, y: 178, lean: 16 }

/** A point on the cover, across it and up it from the foot of its spine. */
const onTome = turnedAbout([SPINE.x, SPINE.y], -SPINE.lean)

/** Whether a point of the fruit is behind the book's cover. */
function behindTome(x: number, y: number): boolean {
  const [u, v] = turnedAbout([0, 0], SPINE.lean)(x - SPINE.x, y - SPINE.y)

  return u > -1 && u < TOME.wide + 1 && v < 1 && v > -TOME.tall - 1
}

/** A corner of the book, pushed back by a share of its depth. */
function tome(u: number, v: number, back = 0): string {
  const [x, y] = onTome(u, v)
  const [dx = 0, dy = 0] = TOME.deep

  return point(x + dx * back, y + dy * back)
}

/** The arrow fruit: an oblong, a strip out of a cut in its side. */
const ARROW_BODY: Body = { family: 'oblong', cy: 116 }

/** The strip: where it leaves the cut, and how wide it runs. */
const STRIP_OUT = { x: 84, y: 124, half: 6 }

/** The thorn fruit: a heart, a briar hovering round its waist. */
const THORN_BODY: Body = { family: 'heart', cy: 108 }

/** The hoop of briar: its middle and radii, its thorns and their reach. */
const BRIAR = { cy: 114, rx: 60, ry: 14, thorns: 14, reach: 7 }

/** A point on the hoop, at an angle in degrees. */
function onBriar(degrees: number): Point {
  const angle = degrees * DEGREES

  return [
    80 + BRIAR.rx * Math.cos(angle),
    BRIAR.cy + BRIAR.ry * Math.sin(angle),
  ]
}

/** Whether a point of the hoop is on its far side, behind the fruit. */
function behindFruit(degrees: number): boolean {
  const [x, y] = onBriar(degrees)

  return (
    Math.sin(degrees * DEGREES) < 0
    && Math.abs(x - 80) < halfWidth(THORN_BODY, y) + 2
  )
}

/** One thorn standing out of the hoop, leaning a little along it. */
function thornAt(degrees: number): string {
  const [x0, y0] = onBriar(degrees - 4)
  const [x1, y1] = onBriar(degrees + 4)
  const [x, y] = onBriar(degrees)
  const angle = degrees * DEGREES
  const [nx, ny] = [Math.cos(angle) / BRIAR.rx, Math.sin(angle) / BRIAR.ry]
  const out = BRIAR.reach / Math.hypot(nx, ny)
  const spike: Point = [
    x + nx * out + (x1 - x0) * 0.4,
    y + ny * out + (y1 - y0) * 0.4,
  ]

  return `M${point(x0, y0)} L${point(...spike)} L${point(x1, y1)}`
}

/** The hoop where it shows, from behind the fruit round the front and back. */
function briar(): string {
  const shown: string[] = []
  const parts: string[] = []

  for (let degrees = 270; degrees <= 630; degrees += 4) {
    if (behindFruit(degrees)) {
      continue
    }
    shown.push(point(...onBriar(degrees)))
  }
  parts.push(polyline(shown))

  for (let at = 0; at < BRIAR.thorns; at += 1) {
    const degrees = (360 * at) / BRIAR.thorns + 10

    if (!behindFruit(degrees)) {
      parts.push(thornAt(degrees))
    }
  }

  return parts.join(' ')
}

/** The kirin fruit: a pear, one horn out of its far shoulder. */
const KIRIN_BODY: Body = { family: 'pear', cy: 118 }

/**
 * The horn, both ends on the rim: flared where it leaves the skin, then
 * straight out and back to its point.
 */
const KIRIN_HORN: Growth = {
  from: 104,
  to: 82,
  through: [
    [27, 101],
    [48, 60],
    [68, 22],
    [44, 52],
    [22, 81],
  ],
}

/** The kilo fruit: a gourd, landed hard enough to dent the ground. */
const KILO_BODY: Body = { family: 'gourd', cy: 128 }

/** The dent the fruit has driven into the ground, seen a little from above. */
const DENT = { cx: 80, cy: 160, rx: 42, ry: 7 }

/** Where the near lip of the dent runs, at a point across it. */
function dentLip(x: number): number {
  const across = (x - DENT.cx) / DENT.rx

  return DENT.cy + DENT.ry * Math.sqrt(Math.max(0, 1 - across ** 2))
}

/** The wax fruit: a heart, its foot held fast in a lump of wax. */
const WAX_BODY: Body = { family: 'heart', cy: 116 }

/** The near edge of the wax's rolled top, where it holds the fruit. */
const WAX_TOP: Point[] = [
  [40, 152],
  [54, 148],
  [66, 154],
  [80, 155],
  [94, 151],
  [108, 138],
  [120, 136],
]

/** The clone fruit: a segmented one, a hand laid on it printed with its skin. */
const CLONE_BODY: Body = { family: 'segmented', cy: 116 }

/** The flame fruit: a round, sunk to its waist in fire. */
const FIRE_BODY: Body = { family: 'round', cy: 100 }

/** The top of the fire, tip and hollow by turns, left to right. */
const FIRE_TOPS: Point[] = [
  [30, 178],
  [26, 106],
  [46, 140],
  [57, 116],
  [66, 144],
  [83, 125],
  [94, 144],
  [109, 116],
  [116, 142],
  [134, 102],
  [136, 178],
]

/** The mole fruit: a segmented one, a tunnel opened beside its foot. */
const MOLE_BODY: Body = { family: 'segmented', cy: 120 }

/** The mouth of the tunnel, seen a little from above. */
const BURROW = { cx: 114, cy: 174, rx: 30, ry: 9 }

/** The top of the heap dug out of it, from its long tail to the hole. */
const SPOIL: Point[] = [
  [38, 176],
  [48, 160],
  [58, 150],
  [70, 142],
  [78, 140],
  [86, 148],
  [90, 168],
]

/** The spike fruit: a heart, three spikes out of its far shoulder. */
const SPIKE_BODY: Body = { family: 'heart', cy: 112 }

/** The spikes: the rim height each leaves at and how long it runs. */
const SPIKES = [
  { at: 74, reach: 30 },
  { at: 96, reach: 40 },
  { at: 118, reach: 26 },
]

/** Which way every spike points: out and up, all of them parallel. */
const SPIKE_WAY = -30 * DEGREES

/** Half the width of a spike where it leaves the skin. */
const SPIKE_HALF = 7

/** A point on a spike, along it from where it leaves the rim and across it. */
function onSpike(at: number, along: number, across: number): string {
  const [bx, by] = onRim(SPIKE_BODY, at, 1)
  const [ux, uy] = [Math.cos(SPIKE_WAY), Math.sin(SPIKE_WAY)]

  return point(bx - 2 + ux * along - uy * across, by + uy * along + ux * across)
}

/** One spike: out of the rim to its point and back, as one line. */
function stab({ at, reach }: (typeof SPIKES)[number]): string {
  return polyline([
    onSpike(at, 0, -SPIKE_HALF),
    onSpike(at, reach, 0),
    onSpike(at, 0, SPIKE_HALF),
  ])
}

/** The cage fruit: a gourd, an iron cuff round its waist and a band over it. */
const CAGE_BODY: Body = { family: 'gourd', cy: 120 }

/** The cuff: how wide and deep its ring is seen from above, and how tall. */
const CUFF = { cy: 109, rx: 23, ry: 6, tall: 11, rim: 3, tilt: 10 }

/** A point on the cuff, in a frame tipped off level about the waist. */
const onCuff = turnedAbout([80, CUFF.cy], -CUFF.tilt)

/** A point of the box in the cuff's frame: across it, and down it. */
const inCuffFrame = turnedAbout([0, 0], CUFF.tilt)

/** Whether a point of the fruit is behind the near face of the cuff. */
function behindCuff(x: number, y: number): boolean {
  const [u, v] = inCuffFrame(x - 80, y - CUFF.cy)

  return Math.abs(u) < CUFF.rx + 1 && v > -2 && v < CUFF.tall + CUFF.ry + 1
}

/**
 * The band over the top and under the foot: each edge a line of longitude,
 * set at a share of the body's half-width so it follows the skin round.
 */
const BAND = { near: 0.2, far: 0.46 }

/** Whether a point of the rim is under the band where it goes over the top. */
function underBand(x: number, y: number): boolean {
  const half = halfWidth(CAGE_BODY, crownY(CAGE_BODY) + 1)

  return (
    y < crownY(CAGE_BODY) + 4
    && x > 80 + BAND.near * half - 1.5
    && x < 80 + BAND.far * half + 1.5
  )
}

/**
 * One edge of the band: down from the crown to the cuff's top edge, and on
 * from the cuff's bottom edge to the foot.
 */
function bandEdge(share: number): string {
  const runs: string[][] = [[], []]
  const top = crownY(CAGE_BODY) + 1

  for (let y = top; y <= top + 91; y += 1) {
    const x = 80 + share * halfWidth(CAGE_BODY, y)
    const [u, v] = inCuffFrame(x - 80, y - CUFF.cy)
    const front = CUFF.ry * Math.sqrt(Math.max(0, 1 - (u / CUFF.rx) ** 2))

    if (v < front) {
      runs[0]?.push(point(x, y))
    } else if (v > front + CUFF.tall) {
      runs[1]?.push(point(x, y))
    }
  }

  return runs.map((run) => polyline(run)).join(' ')
}

/** The near half of a ring of the cuff, dropped down its face. */
function cuffArc(rx: number, ry: number, drop: number): string {
  return polyline(
    Array.from({ length: 13 }, (_unused, at) => {
      const angle = (at * 15 * Math.PI) / 180

      return point(...onCuff(rx * Math.cos(angle), ry * Math.sin(angle) + drop))
    }),
  )
}

/** The human fruit: a gourd, a human hand grown out of its shoulder. */
const HUMAN_BODY: Body = { family: 'gourd', cy: 126 }

/** A point on the hand, across its palm and up it, tipped to lean out. */
const onHand = turnedAbout([46, 66], -35)

/** The digits: where each leaves the palm, which way it points, how long. */
const DIGITS = [
  { u: 9.6, v: -11, angle: -66, length: 15 },
  { u: 3.2, v: -11, angle: -82, length: 20 },
  { u: -3.2, v: -11, angle: -98, length: 22 },
  { u: -9.6, v: -11, angle: -114, length: 19 },
  { u: -12, v: 2, angle: -160, length: 15 },
]

/** Half the width of a digit. */
const DIGIT_HALF = 3.2

/** One digit, out from the palm and round its tip, as points on the hand. */
function digit({ u, v, angle, length }: (typeof DIGITS)[number]): Point[] {
  const way = angle * DEGREES
  const [dx, dy] = [Math.cos(way), Math.sin(way)]
  const [nx, ny] = [-dy * DIGIT_HALF, dx * DIGIT_HALF]
  const [tx, ty] = [u + dx * length, v + dy * length]
  const cap = Array.from({ length: 5 }, (_unused, at): Point => {
    const turn = way + Math.PI / 2 - (at * Math.PI) / 4

    return [tx + DIGIT_HALF * Math.cos(turn), ty + DIGIT_HALF * Math.sin(turn)]
  })

  return [[u + nx, v + ny], ...cap, [u - nx, v - ny]]
}

/** The curl of skin that is copied, and the copy of it on the hand. */
const PATCH = { x: 72, y: 122, r: 9 }

/** A point on the hand laid on the far shoulder, its fingers up and in. */
const onCloneHand = turnedAbout([116, 112], -64)

/** The hand's outline, from the wrist up round each digit and back down. */
const CLONE_HAND: Point[] = [
  [10, 36],
  [10, 16],
  [12, 6],
  ...DIGITS.flatMap((one) => digit(one)),
  [-11, 10],
  [-10, 16],
  [-10, 36],
].map(([u = 0, v = 0]) => onCloneHand(u, v))

/** Whether a point is under the hand, read by a ray cast to the right. */
function underHand(x: number, y: number): boolean {
  let inside = false

  for (const [at, [ax, ay]] of CLONE_HAND.entries()) {
    const [bx, by] = CLONE_HAND.at(at - 1) ?? [ax, ay]

    if (ay > y !== by > y && x < ax + ((y - ay) * (bx - ax)) / (by - ay)) {
      inside = !inside
    }
  }

  return inside
}

/**
 * The dachshund fruit: held the long way and low, on four short legs. No kit
 * body lies on its side, so the body is an ellipse of its own.
 */
const LONG_BODY = { cx: 80, cy: 128, rx: 62, ry: 28 }

/**
 * A round kit body whose crown is the top of the long one, so the dimple and
 * the stalk sit where they would on a kit fruit; nothing else of it is drawn.
 */
const DACHSHUND_BODY: Body = { family: 'round', cy: 146 }

/** Where the underside of the long body is, at a point across it. */
function underside(x: number): number {
  const across = (x - LONG_BODY.cx) / LONG_BODY.rx

  return LONG_BODY.cy + LONG_BODY.ry * Math.sqrt(Math.max(0, 1 - across ** 2))
}

/** The paws stand on this line. */
const PAWS_Y = 176

/**
 * One short leg out of the underside, both ends on the rim: down to a bend,
 * on to a paw turned forward, and back up. `bend` sets the knee forward or
 * the hock back; `down` lifts a far paw up the ground.
 */
function leg(x: number, bend: number, down = PAWS_Y): string {
  const half = 5
  const knee = (underside(x) + down) / 2

  return [
    `M${point(x - half, underside(x - half))}`,
    `C${point(x - half + bend, knee - 4)} ${point(x - half + bend, knee + 4)}`,
    point(x - half, down - 3),
    `C${point(x - half - 6, down - 2)} ${point(x - half - 8, down)}`,
    point(x - half - 6, down),
    `L${point(x + half, down)}`,
    `C${point(x + half + bend, knee + 4)} ${point(x + half + bend, knee - 4)}`,
    point(x + half, underside(x + half)),
  ].join(' ')
}

/** The dice fruit: an oblong, a blade out of its near side. */
const DICE_BODY: Body = { family: 'oblong', cy: 116 }

/** Where the blade leaves the skin, top and bottom. */
const BLADE_ROOT = { top: 96, bottom: 112 }

/** A point on the blade, along it from the skin and across it. */
const onBlade = turnedAbout([43, 104], -115)

/** Half the width of the blade. */
const BLADE_HALF = 8

/** The jackal fruit: a segmented one, a tall ear out of its near shoulder. */
const JACKAL_BODY: Body = { family: 'segmented', cy: 118 }

/**
 * The ear, both ends on the rim: wide where it leaves the shoulder, up its
 * back edge to a point, and down its front edge.
 */
const EAR: Growth = {
  from: 112,
  to: 78,
  through: [
    [62, 94],
    [54, 58],
    [40, 28],
    [30, 46],
    [22, 62],
  ],
}

/** The horse fruit: a pear, on two hoofed forelegs. */
const HORSE_BODY: Body = { family: 'pear', cy: 88 }

/** The rim height the two forelegs leave the skin at, either side. */
const FORELEGS = 120

/**
 * What a Zoan grows that is round in section, a trunk, a tail, a claw: the
 * line down its middle as a chain of cubics, and how far either edge stands
 * off that line at each point along it, 0 at the root and 1 at the end.
 * `rim` sets both edges of the root on that body's rim, on its right (1)
 * or left (-1) side, so they leave the skin there; `'free'` leaves the root
 * where the line and `half` put it, for a piece not grown from the rim.
 * With `end`, those points close the far end instead of a round cap: a
 * fist, or with none at all a square end.
 */
interface Limb {
  end?: Point[]
  half: (along: number) => number
  line: Point[]
  /** Both root edges on this body's rim, or 'free' for a piece that is not grown from it. */
  rim: 'free' | { body: Body; way: number }
}

/** A point of a limb, `along` its middle line and `across` it. */
function onLimb({ line }: Limb, along: number, across: number): Point {
  return offChain(line, along, across)
}

/**
 * A limb's outline: out along one edge, round its end, and back along the
 * other. `rough` scales the edges point by point, which is how fur bristles.
 */
function limbOutline(
  limb: Limb,
  steps = 16,
  rough: (step: number, way: number) => number = () => 1,
): string {
  const edge = (way: number): Point[] => {
    return Array.from({ length: steps + 1 }, (_unused, step) => {
      const along = step / steps
      const at = onLimb(limb, along, way * limb.half(along) * rough(step, way))

      return step === 0 && limb.rim !== 'free' ?
          onRim(limb.rim.body, at[1], limb.rim.way)
        : at
    })
  }
  const end = limb.half(1)
  const [x, y] = onChain(limb.line, 1)
  const [x0, y0] = onChain(limb.line, 0.99)
  const facing = Math.atan2(y - y0, x - x0)
  const cap = Array.from({ length: end > 0 ? 5 : 0 }, (_unused, at): Point => {
    const turn = facing + Math.PI / 2 - ((at + 1) * Math.PI) / 6

    return [x + end * Math.cos(turn), y + end * Math.sin(turn)]
  })

  return polyline(
    [...edge(1), ...(limb.end ?? cap), ...edge(-1).toReversed()].map(
      ([px, py]) => point(px, py),
    ),
  )
}

/** A line across a limb, `along` it, as far out as `reach` of its edges. */
function acrossLimb(limb: Limb, along: number, reach: number): string {
  const half = limb.half(along) * reach

  return polyline([
    point(...onLimb(limb, along, -half)),
    point(...onLimb(limb, along - 0.02, 0)),
    point(...onLimb(limb, along, half)),
  ])
}

/** The elephant fruit: a pear, a trunk out of its far shoulder. */
const ELEPHANT_BODY: Body = { family: 'pear', cy: 118 }

/**
 * The trunk: out of the far shoulder, wide where it leaves the skin, down
 * beside the fruit, narrowing to a tip curled out and up.
 */
const TRUNK: Limb = {
  line: [
    [96, 98],
    [118, 94],
    [136, 104],
    [140, 124],
    [142, 144],
    [138, 164],
    [146, 167],
    [150, 154],
  ],
  half: (along) => 3.5 + 12.5 * (1 - along) ** 2,
  rim: { body: ELEPHANT_BODY, way: 1 },
}

/** The wolf fruit: a round, a bushy tail out of its far side. */
const WOLF_BODY: Body = { family: 'round', cy: 112 }

/** Where along the tail it is fullest. */
const PLUME = 0.45

/** How a bushy tail swells and narrows: its half-width at three places. */
interface Plume {
  end: number
  full: number
  fullest: number
  root: number
}

/**
 * How wide a bushy tail is along it: `root` where it leaves the fruit,
 * swelling to `full` at `fullest`, then narrowing to `end`.
 */
function plume({ end, full, fullest, root }: Plume): (along: number) => number {
  return (along) => {
    return along < fullest ?
        root + (full - root) * Math.sin((Math.PI / 2) * (along / fullest))
      : end
          + (full - end)
            * Math.cos((Math.PI / 2) * ((along - fullest) / (1 - fullest)))
  }
}

/**
 * The tail: out of the lower side, sweeping out and down, then curling up
 * at its tip; narrow at the root, a full plume in the middle, and tapering
 * to a soft point.
 */
const TAIL: Limb = {
  line: [
    [110, 142],
    [148, 150],
    [146, 98],
    [136, 70],
    [128, 50],
    [112, 44],
    [110, 60],
  ],
  half: plume({ root: 6, full: 12, end: 3, fullest: PLUME }),
  rim: { body: WOLF_BODY, way: 1 },
}

/** The fur notches: steps along the outer edge (1) and the inner one (-1). */
const FUR = { outer: [8, 13, 18], inner: [10, 15, 20] }

/** The Okuchi-no-Makami fruit: a round, the deity's tail arched over it. */
const MAKAMI_BODY: Body = { family: 'round', cy: 120 }

/**
 * The tail: out of the far lower side, up past the shoulder and over the
 * crown in one arch, its tip hanging above the near shoulder; far larger
 * than the wolf fruit's, which stands beside its fruit.
 */
const MAKAMI_TAIL: Limb = {
  line: [
    [120, 140],
    [146, 132],
    [146, 88],
    [130, 62],
    [116, 40],
    [80, 32],
    [54, 42],
    [42, 48],
    [32, 58],
    [26, 72],
  ],
  half: plume({ root: 7, full: 11, end: 4, fullest: 0.4 }),
  rim: { body: MAKAMI_BODY, way: 1 },
}

/** Its fur notches, along the outer edge (1) and the inner one (-1). */
const MAKAMI_FUR = { outer: [9, 14, 19, 24], inner: [11, 16, 21, 26] }

/** The trail of cold air: off the near shoulder, down and away, tapering. */
const MAKAMI_COLD: Limb = {
  line: [
    [44, 96],
    [30, 100],
    [22, 112],
    [24, 124],
    [26, 136],
    [14, 146],
    [8, 156],
  ],
  half: (along) => 5 * (1 - along) + 0.8,
  rim: { body: MAKAMI_BODY, way: -1 },
}

/** The slow fruit: a segmented one, struck on the shoulder by a beam. */
const SLOW_BODY: Body = { family: 'segmented', cy: 116 }

/** The struck shoulder below the beam, drawn again a little behind itself. */
function lagging(back: number): string {
  return polyline(
    Array.from({ length: 8 }, (_unused, at) => {
      const y = 100 + at * 4

      return point(onRim(SLOW_BODY, y, -1)[0] - back, y - back * 0.6)
    }),
  )
}

/** The door fruit: an oblong, a door open in its near side. */
const DOOR_BODY: Body = { family: 'oblong', cy: 116 }

/** The leopard fruit: a heart, claws out of its lower side. */
const LEOPARD_BODY: Body = { family: 'heart', cy: 112 }

/**
 * The awakened mane: dark flame billowing out round the shoulders, broken
 * where the stalk comes out, and on down the far side to the foot.
 */
const LEOPARD_MANE = [
  billow([
    [32, 102],
    [36, 80],
    [50, 62],
    [72, 54],
  ]),
  billow([
    [110, 60],
    [126, 76],
    [132, 100],
    [128, 124],
    [114, 146],
    [96, 162],
  ]),
].join(' ')

/** The short stub the claws grow from, both edges of it on the rim. */
const STUB: Limb = {
  line: [
    [50, 134],
    [48, 135],
    [46, 136],
    [44, 137],
  ],
  half: () => 8,
  rim: { body: LEOPARD_BODY, way: -1 },
}

/** Where each claw runs, out of the end of the stub and hooked down. */
const CLAW_LINES: Point[][] = [
  [
    [38, 132],
    [26, 120],
    [12, 122],
    [10, 136],
  ],
  [
    [38, 140],
    [26, 134],
    [16, 140],
    [16, 154],
  ],
  [
    [42, 147],
    [34, 150],
    [28, 158],
    [30, 170],
  ],
]

/** One claw: thick where it leaves the stub, curved to a sharp point. */
function claw(line: Point[]): string {
  return limbOutline(
    {
      line,
      half: (along) => 3.5 * (1 - along),
      // Free: the claws grow out of the end of `STUB`, not the rim.
      rim: 'free',
    },
    10,
  )
}

/** The revive fruit: a heart, its soul coming back in at the crown. */
const REVIVE_BODY: Body = { family: 'heart', cy: 116 }

/** Where the skin stops and the bones start, round the middle. */
const REVIVE_BONES = 122

/** How far down the cage each rib curves round. */
const REVIBS = [129, 139, 148]

/**
 * The soul: nose first into the dimple at the crown, round where it goes
 * in, and an S of tail behind it up in the air, thinning to a round end.
 */
const WISP: Limb = {
  line: [
    [90, 77],
    [90, 63],
    [96, 51],
    [106, 45],
    [118, 39],
    [126, 29],
    [120, 19],
    [114, 14],
    [118, 9],
    [127, 10],
  ],
  half: (along) => {
    return along < 0.18 ?
        11 * Math.sqrt(1 - (1 - along / 0.18) ** 2)
      : 1.4 + 9.6 * Math.max(0, 1 - (along - 0.18) / 0.82) ** 1.4
  },
  // Free: the wisp dives into the crown, it is not grown from the rim.
  rim: 'free',
}

/** The hollow fruit: a round, a ghost passing out through its far side. */
const HOLLOW_BODY: Body = { family: 'round', cy: 118 }

/** The centre of the ghost's dome. */
const GHOST_AT: Point = [126, 80]

/** How the ghost leans, its dome, how long it is and how far it flares. */
const GHOST = { lean: 34, r: 16, hem: 30, flare: 5 }

/** A point of the ghost, across it and down from the centre of its dome. */
const onGhost = turnedAbout(GHOST_AT, GHOST.lean)

/** Whether a point of the box is under the ghost. */
function underGhost(x: number, y: number): boolean {
  const [dx, dy] = [x - GHOST_AT[0], y - GHOST_AT[1]]
  const turn = GHOST.lean * DEGREES
  const u = dx * Math.cos(turn) + dy * Math.sin(turn)
  const v = -dx * Math.sin(turn) + dy * Math.cos(turn)

  return v < 0 ?
      Math.hypot(u, v) < GHOST.r + 1
    : Math.abs(u) < GHOST.r + GHOST.flare + 1 && v < GHOST.hem + 7
}

/**
 * The ghost: a dome, straight sides falling a little apart, and a hem of
 * three soft scallops.
 */
function ghost(): string {
  const dome = Array.from({ length: 13 }, (_unused, at): Point => {
    const turn = Math.PI + (at * Math.PI) / 12

    return [GHOST.r * Math.cos(turn), GHOST.r * Math.sin(turn)]
  })
  const wide = GHOST.r + GHOST.flare
  const side = (way: number): Point[] => {
    return [0.3, 0.6].map((along) => [
      way * (GHOST.r + GHOST.flare * along ** 2),
      GHOST.hem * along,
    ])
  }
  const hem = Array.from({ length: 25 }, (_unused, at): Point => {
    const along = at / 24

    return [
      wide - along * wide * 2,
      GHOST.hem + 4.5 * Math.abs(Math.sin(along * 3 * Math.PI)),
    ]
  })

  return polyline(
    [...dome, ...side(1), ...hem, ...side(-1).toReversed()].map(([u, v]) =>
      point(...onGhost(u, v)),
    ),
    true,
  )
}

/** The clear fruit: a segmented one, gone from sight below its middle. */
const CLEAR_BODY: Body = { family: 'segmented', cy: 104 }

/** Where the fruit stops: the height of the clean line across it. */
const CLEAR_LINE = 112

/** One footprint on the ground: the sole, and the heel apart behind it. */
function footprint(heel: Point, toe: Point): string {
  const at = (along: number): Point => [
    heel[0] + (toe[0] - heel[0]) * along,
    heel[1] + (toe[1] - heel[1]) * along,
  ]
  const piece = (from: number, to: number, wide: number): string => {
    const line = [at(from), at(from), at(to), at(to)]
    const half = (along: number): number => {
      return wide * (0.55 + 0.45 * Math.sin(along * Math.PI) ** 0.5)
    }

    // Free: a footprint on the ground, nowhere near the fruit.
    return `${limbOutline({ line, half, rim: 'free' }, 8)} Z`
  }

  return `${piece(0.42, 0.88, 4.2)} ${piece(0, 0.26, 3.2)}`
}

/** The shadow fruit: an oblong, its shadow cut away at its foot. */
const SHADOW_BODY: Body = { family: 'oblong', cy: 100 }

/** The paw fruit: a gourd pressed inward on its near side. */
const PAW_BODY: Body = { family: 'gourd', cy: 112 }

/** The glint fruit: a pear, sunk in its own light. */
const GLINT_BODY: Body = { family: 'pear', cy: 118 }

/** Where the fruit goes into the light. */
const GLINT_SUNK = 150

/** The rays of the burst round the foot, by angle: in front and to either side. */
const GLINT_RAYS = [-20, 10, 40, 65, 90, 115, 140, 170, 200]

/** A snake's tail: thick at the root, narrowing to `end` at its point. */
function taper(root: number, end: number): (along: number) => number {
  return (along) => end + (root - end) * (1 - along)
}

/** A snake's tail, and the scale bands across it at points along it. */
function snakeTail(limb: Limb, bands: number[]): [Stroke, Stroke] {
  return [
    { d: limbOutline(limb, 28), role: 'accent' },
    {
      d: bands.map((along) => acrossLimb(limb, along, 0.85)).join(' '),
      role: 'soft',
    },
  ]
}

/** The anaconda fruit: a pear, a snake's tail wrapped round its waist. */
const ANACONDA_BODY: Body = { family: 'pear', cy: 116 }

/**
 * The tail: out of the foot on the left, round and up the near side, and
 * across the front of the waist, its tip tucked against the far rim.
 */
const COIL_TAIL: Limb = {
  line: [
    [62, 152],
    [46, 160],
    [36, 148],
    [38, 132],
    [40, 116],
    [44, 104],
    [58, 100],
    [72, 96],
    [88, 101],
    [99, 95],
  ],
  half: taper(9, 3),
  rim: { body: ANACONDA_BODY, way: -1 },
}

/** The king cobra fruit: an oblong, a snake's tail raised beside it. */
const COBRA_BODY: Body = { family: 'oblong', cy: 118 }

/**
 * The tail: out of the foot on the right, up beside the fruit in one stiff
 * S, and back over so its point is levelled at the shoulder, a stroke short
 * of it: a point that touched the rim would close the tail into a handle.
 */
const STRIKE_TAIL: Limb = {
  line: [
    [114, 140],
    [132, 150],
    [150, 142],
    [148, 122],
    [146, 106],
    [132, 100],
    [134, 84],
    [134, 64],
    [146, 50],
    [136, 46],
    [126, 46],
    [118, 64],
    [109, 77],
  ],
  half: taper(7, 0),
  rim: { body: COBRA_BODY, way: 1 },
}

/**
 * A heart, the shape of Hancock's beam, about a centre, `r` its half-width,
 * its point turned down and to the right, toward the fruit.
 */
function beamHeart(cx: number, cy: number, r: number): string {
  const [cos, sin] = [Math.cos(-45 * DEGREES), Math.sin(-45 * DEGREES)]
  const at = (x: number, y: number): string => {
    return point(cx + r * (x * cos - y * sin), cy + r * (x * sin + y * cos))
  }

  return [
    `M${at(0, -0.35)}`,
    `C${at(0.1, -0.95)} ${at(1, -0.95)} ${at(1, -0.2)}`,
    `C${at(1, 0.35)} ${at(0.4, 0.6)} ${at(0, 1)}`,
    `C${at(-0.4, 0.6)} ${at(-1, 0.35)} ${at(-1, -0.2)}`,
    `C${at(-1, -0.95)} ${at(-0.1, -0.95)} ${at(0, -0.35)}`,
    'Z',
  ].join(' ')
}

/** The love fruit: a heart, its point turned to stone. */
const LOVE_BODY: Body = { family: 'heart', cy: 112 }

/**
 * The seam where the skin stops and the stone starts: down across the fruit
 * on a steep slant from the near shoulder to the far side of the point, so
 * it never lies level under the marks on the skin.
 */
const STONE_SEAM: Point[] = [
  [40, 110],
  [56, 119],
  [61, 117],
  [74, 130],
  [81, 129],
  [99, 146],
]

/** The stone below the seam, cut in flat faces from one end of it round. */
const STONE_FACES: Point[] = [
  [40, 110],
  [44, 128],
  [54, 144],
  [68, 154],
  [80, 158],
  [90, 154],
  [99, 146],
]

/** The magma fruit: a heart, its point in a pool of magma. */
const MAGMA_BODY: Body = { family: 'heart', cy: 110 }

/** Where the point goes into the pool. */
const MAGMA_LINE = 152

/** A lump of rock: a few flat faces about a point. */
function rock(cx: number, cy: number, r: number): string {
  return polyline(
    [0, 70, 150, 215, 290].map((degrees, at) => {
      const reach = r * (at % 2 === 0 ? 1 : 0.8)

      return point(
        cx + reach * Math.cos(degrees * DEGREES),
        cy + reach * Math.sin(degrees * DEGREES),
      )
    }),
    true,
  )
}

/** The venom fruit: a gourd, breathing poison out of its shoulder. */
const VENOM_BODY: Body = { family: 'gourd', cy: 122 }

/** Where the breath leaves the near shoulder: the rim heights of the gap. */
const BREATH = { top: 86, bottom: 96 }

/** The horm fruit: a pear, a needle in its shoulder. */
const HORM_BODY: Body = { family: 'pear', cy: 118 }

/** Where the needle goes in, and which way it points. */
const NEEDLE = { at: onRim(HORM_BODY, 94, 1), lean: -38 }

/** A point on the needle: along it from the skin, and across it. */
const onNeedle = turnedAbout(NEEDLE.at, NEEDLE.lean)

/** The snip fruit: a segmented one, a segment cut free and peeled out. */
const SNIP_BODY: Body = { family: 'segmented', cy: 114 }

/** How far down the far side the segment has been cut free. */
const SNIP_HINGE = 142

/**
 * Where the cut runs: down the far rib, from the crown to the hinge, or
 * `inset` in from it, where the cut face of the skin ends.
 */
function snipCut(inset = 0): string {
  return polyline(
    Array.from({ length: 13 }, (_unused, at) => {
      const y =
        crownY(SNIP_BODY) + 8 + ((SNIP_HINGE - 8 - crownY(SNIP_BODY)) * at) / 12

      return point(80 + 0.5 * halfWidth(SNIP_BODY, y) - inset, y)
    }),
  )
}

/**
 * The peeled strip: out of the far side, where it still holds at the
 * hinge, up and away from the fruit, square at its cut end and turning over
 * once on the way, as a strip of paper does.
 */
const STRIP: Limb = {
  line: [
    [107, SNIP_HINGE],
    [107, 158],
    [142, 150],
    [148, 132],
    [147, 116],
    [149, 104],
    [144, 92],
  ],
  half: (along) => (9 - 3 * along) * Math.cos(Math.PI * along),
  end: [],
  // Free: a peeled segment hinged across the rib cut, not grown from the rim.
  rim: 'free',
}

/** The phoenix fruit: a round, flame wings out of its shoulders. */
const PHOENIX_BODY: Body = { family: 'round', cy: 122 }

/**
 * One wing out of the shoulder, both ends of it on the rim: up to the tip
 * along its leading edge, then back down in three hooked tongues of flame
 * where a wing's feathers would be.
 */
const FLAME_WING: Growth = {
  from: 88,
  to: 116,
  through: [
    [40, 70],
    [50, 40],
    [72, 30],
    [70, 42],
    [64, 50],
    [60, 56],
    [64, 66],
    [72, 72],
    [74, 62],
    [72, 74],
    [62, 76],
    [54, 78],
    [58, 88],
    [66, 94],
    [72, 86],
    [68, 96],
    [56, 98],
    [48, 98],
    [52, 106],
    [58, 112],
    [62, 106],
    [58, 114],
    [48, 116],
  ],
}

/** The sparkle fruit: a segmented one, its near half turned to diamond. */
const SPARKLE_BODY: Body = { family: 'segmented', cy: 116 }

/** The near half as a cut stone: its girdle, crown to foot, cut straight. */
const GIRDLE: Point[] = [
  [80, 70],
  [58, 76],
  [42, 92],
  [36, 114],
  [39, 136],
  [50, 152],
  [66, 160],
  [80, 162],
]

/** The flat table on the shoulder, where the facets meet. */
const TABLE: Point[] = [
  [52, 90],
  [64, 82],
  [72, 94],
  [60, 102],
]

/** The wash fruit: an oblong, its lower half gone limp as washed cloth. */
const WASH_BODY: Body = { family: 'oblong', cy: 104 }

/** Where the skin stops and the cloth starts. */
const WASH_WAIST = 108

/** The great buddha fruit: a round, a giant arm out of its shoulder. */
const DAIBUTSU_BODY: Body = { family: 'round', cy: 124 }

/** The fist, closed, as a ring of points from one side of the wrist round. */
const FIST: Point[] = [
  [149, 50],
  [151, 34],
  [147, 24],
  [143, 16],
  [137, 18],
  [133, 12],
  [127, 14],
  [123, 10],
  [117, 13],
  [113, 10],
  [107, 16],
  [107, 28],
  [111, 42],
  [119, 50],
]

/**
 * The arm: out of the far shoulder, swelling at the muscle and up beside the
 * fruit, so the fist is raised above it.
 */
const GIANT_ARM: Limb = {
  line: [
    [118, 112],
    [129, 106],
    [141, 92],
    [139, 76],
    [137, 66],
    [135, 58],
    [134, 52],
  ],
  half: (along) => 12 + 3 * Math.sin(Math.PI * along) - 2 * along,
  rim: { body: DAIBUTSU_BODY, way: 1 },
  end: FIST,
}

/** The swamp fruit's segmented body, half swallowed by its own mud. */
const SWAMP_BODY: Body = { family: 'segmented', cy: 100 }

/** Where the fruit goes into the mud, below its middle. */
const SWAMP_WAIST = 124

/** How far down the box the middle of the pool lies. */
const SWAMP_POOL = 132

/** The mark fruit, with room above its shoulder for the incoming axe. */
const MARK_BODY: Body = { family: 'round', cy: 124 }

/** The pteranodon's fruit, with its leathery wings spread out to either side. */
const PTERANODON_BODY: Body = { family: 'oblong', cy: 126 }

const LEATHER_WING: Growth = {
  from: 104,
  to: 148,
  through: [
    [44, 96],
    [58, 84],
    [72, 72],
    [56, 100],
    [48, 134],
  ],
}

/** A scroll wound round an oblong fruit, coming out of its near side. */
const SCROLL_BODY: Body = { family: 'oblong', cy: 114 }

/** The magnet fruit: a gourd, scrap compacted onto its near shoulder. */
const MAGNET_BODY: Body = { family: 'gourd', cy: 114 }

/** The woods fruit: a heart whose foot is becoming wood and spreading roots. */
const WOODS_BODY: Body = { family: 'heart', cy: 110 }

/** The sabre-toothed tiger's fruit: a segmented body above a resting forepaw. */
const SABRE_BODY: Body = { family: 'segmented', cy: 108 }

/** Where each claw comes out at the front of a toe, hooking down. */
const SABRE_CLAWS: Point[] = [
  [13, 168],
  [26, 173],
  [42, 173],
]

/** Ulti's fruit, with short forelimbs cupped down over its sides. */
const PACHY_BODY: Body = { family: 'oblong', cy: 116 }

/**
 * A bent forelimb: out from the shoulder to the elbow, down to the wrist,
 * hooked claws gripping the fruit's flank, and back up the inside of the
 * forearm to the rim.
 */
const GRIPPING_ARM: Growth = {
  from: 98,
  to: 110,
  through: [
    [52, 94],
    [62, 102],
    [62, 114],
    [62, 124],
    [58, 132],
    [50, 136],
    [44, 136],
    [34, 134],
    [26, 130],
    [32, 136],
    [38, 139],
    [42, 140],
    [36, 142],
    [28, 143],
    [22, 141],
    [30, 146],
    [38, 147],
    [43, 148],
    [38, 151],
    [32, 154],
    [26, 154],
    [34, 157],
    [44, 155],
    [48, 148],
    [52, 138],
    [50, 126],
    [44, 118],
    [42, 112],
    [40, 108],
  ],
}

/** Tama's fruit: a round, a dumpling pulled from its near flank. */
const MILLET_BODY: Body = { family: 'round', cy: 116 }

/** Where on the rim the neck of dough leaves, top and bottom. */
const MILLET_NECK = { top: 108, bottom: 132 }

/** The two finished dumplings, as centre and radius: one on the ground, one on it. */
const MILLET_DUMPLINGS: [number, number, number][] = [
  [24, 170, 11],
  [32, 150, 9],
]

/** Hawkins's fruit: a segmented body split by a bursting tuft of straw. */
const STRAW_BODY: Body = { family: 'segmented', cy: 116 }

/** The one root every stalk fans out from, inside the split near side. */
const STRAW_ROOT: Point = [50, 121]

/** The stalks, by angle and length: the long ones, and three short between. */
const STRAWS: [number, number][] = [
  [128, 34],
  [142, 38],
  [155, 36],
  [168, 38],
  [181, 36],
  [194, 38],
  [207, 36],
  [220, 38],
  [233, 34],
]
const SHORT_STRAWS: [number, number][] = [
  [148, 24],
  [175, 26],
  [201, 24],
]

/** A stalk out of the root, and the split at its tip when `split`. */
function stalk([angle, length]: [number, number], split: boolean): string {
  const [rx, ry] = STRAW_ROOT
  const end: Point = [
    rx + length * Math.cos(angle * DEGREES),
    ry + length * Math.sin(angle * DEGREES),
  ]
  // A point a short way off `from`, turned from the stalk's own angle.
  const off = (turn: number, from: Point): string => {
    const way = (angle + turn) * DEGREES

    return point(from[0] + 6 * Math.cos(way), from[1] + 6 * Math.sin(way))
  }
  const line = `M${off(0, STRAW_ROOT)} L${point(...end)}`

  return split ?
      `${line} M${off(-24, end)} L${point(...end)} L${off(24, end)}`
    : line
}

/** Shinobu's fruit: a pear whose lower skin has gone past ripe. */
const RIPE_BODY: Body = { family: 'pear', cy: 116 }

/** Where on the rim the skin starts to sag. */
const RIPE_SAG = 130

/** Drake's fruit: a gourd with a plain, stiff reptilian counterweight tail. */
const ALLOSAURUS_BODY: Body = { family: 'gourd', cy: 112 }

const ALLOSAURUS_TAIL: Limb = {
  line: [
    [104, 137],
    [124, 147],
    [140, 138],
    [150, 116],
  ],
  half: (along) => 1.5 + 11.5 * (1 - along),
  rim: { body: ALLOSAURUS_BODY, way: 1 },
}

/** The hind leg out of the foot, down to a clawed foot on the ground. */
const ALLOSAURUS_FOOT = [
  'M64 156 C62 162 62 168 64 172 L46 172 C40 172 36 176 38 179',
  'L56 178 L48 181 C44 182 43 186 47 186 L66 182 L68 184',
  'C70 187 74 186 74 183 L86 179 C92 174 100 166 96 155',
].join(' ')

/** Page One's fruit: an oblong in front of the tall spines of a dorsal sail. */
const SPINOSAURUS_BODY: Body = { family: 'oblong', cy: 122 }

/** Orochi's fruit: a segmented body below eight headless neck loops. */
const OROCHI_BODY: Body = { family: 'segmented', cy: 128 }

/** Four loops on each side, kept above the shoulders and clear of the stalk. */
const OROCHI_LOOPS = [-1, 1]
  .flatMap((way) => {
    return [0, 1, 2, 3].map((at) => {
      const dx = 68 - at * 16
      const top = 26 + at * 9
      const root = 104 + at * 4
      return [
        `M${point(...onRim(OROCHI_BODY, root, way))}`,
        `C${point(80 + way * dx, 82)} ${point(80 + way * (dx + 5), top)} ${point(80 + way * dx, top)}`,
        `C${point(80 + way * (dx - 5), top)} ${point(80 + way * (dx - 8), 82)} ${point(...onRim(OROCHI_BODY, root + 3, way))}`,
      ].join(' ')
    })
  })
  .join(' ')

/** Queen's fruit: a pear, one long neck rising from its near shoulder. */
const BRACHIOSAURUS_BODY: Body = { family: 'pear', cy: 128 }

/**
 * The neck: out of the near shoulder, thick at the root, and up in an S,
 * first away from the fruit, then back over it, then away again, high above
 * the crown and narrowing.
 */
const BRACHIOSAURUS_NECK: Limb = {
  line: [
    [64, 110],
    [48, 110],
    [34, 102],
    [34, 86],
    [34, 70],
    [50, 62],
    [50, 46],
    [50, 34],
    [46, 24],
    [40, 16],
  ],
  half: (along) => 14 - 8 * along,
  rim: { body: BRACHIOSAURUS_BODY, way: -1 },
}

/** Toki's fruit: a whole gourd, its far shoulder leaving the moment. */
const TIME_BODY: Body = { family: 'gourd', cy: 121 }

/**
 * The flakes of the far shoulder, from the foot of it up: the stretch of
 * rim each one was, how far it has drifted up and away, and how thick it
 * is, smaller the further it goes.
 */
const TIME_PIECES: [number, number, number, number, number][] = [
  [92, 106, 4, -3, 2.4],
  [85, 95, 12, -12, 2],
  [83, 89, 21, -23, 1.6],
]

/** The specks beyond them, the last of the shoulder, further and further. */
const TIME_SPECKS: Point[] = [
  [126, 54],
  [136, 44],
  [146, 34],
  [130, 72],
  [142, 64],
]

/**
 * One flake: the stretch of rim it was, moved off, and a second edge set in
 * from it and bowed, so it is a curved piece of skin and not a line.
 */
function flakeOf([
  from,
  to,
  dx,
  dy,
  thick,
]: (typeof TIME_PIECES)[number]): string {
  const steps = 6
  const [mx, my] = onRim(TIME_BODY, (from + to) / 2, 1)
  // Each flake turns as it drifts, the further the more.
  const turn = -dy * 2.4 * DEGREES
  const along = Array.from({ length: steps + 1 }, (_unused, at) => {
    const y = from + ((to - from) * at) / steps
    const [x] = onRim(TIME_BODY, y, 1)

    return [x, y, Math.sin((Math.PI * at) / steps)] as const
  })
  const placed = (x: number, y: number): string => {
    const [ux, uy] = [x - mx, y - my]

    return point(
      mx + dx + ux * Math.cos(turn) - uy * Math.sin(turn),
      my + dy + ux * Math.sin(turn) + uy * Math.cos(turn),
    )
  }

  return polyline(
    [
      ...along.map(([x, y]) => placed(x, y)),
      ...along
        .toReversed()
        .map(([x, y, bow]) => placed(x - thick * bow - 0.6, y)),
    ],
    true,
  )
}

/** Sasaki's fruit: a heart, a bony frill fanned out behind its shoulder. */
const TRICERATOPS_BODY: Body = { family: 'heart', cy: 123 }

/** The frill: a fan round a point on the far shoulder, and its knobs. */
const FRILL = { cx: 104, cy: 86, r: 44, from: -132, to: 46, knobs: 6 }

/** A point of the frill, at an angle in degrees, `r` out from its middle. */
function frillAt(angle: number, r: number): Point {
  const turn = (angle * Math.PI) / 180

  return [FRILL.cx + r * Math.cos(turn), FRILL.cy + r * Math.sin(turn)]
}

/** How far a knob stands proud of the rim, `along` it. */
function knobAt(along: number): number {
  const width = 0.045
  const from = Math.abs(((along * FRILL.knobs) % 1) - 0.5) / FRILL.knobs

  return from < width ? 3.5 * Math.cos((Math.PI / 2) * (from / width)) ** 2 : 0
}

/** The frill's rim, from the shoulder round to the side. */
function frillRim(): string[] {
  const steps = 90
  const points: string[] = []

  for (let at = 0; at <= steps; at += 1) {
    const along = at / steps
    const angle = FRILL.from + (FRILL.to - FRILL.from) * along

    const [x, y] = frillAt(angle, FRILL.r + knobAt(along))

    points.push(point(x, y))
  }

  return points
}

/** Black Maria's fruit: a round, carried by eight jointed spider legs. */
const SPIDER_BODY: Body = { family: 'round', cy: 112 }

/** Each leg: its root on the rim, its knee and its foot, on the right. */
const SPIDER_LEG_POINTS: [number, number, number, number, number][] = [
  [92, 56, 82, 64, 161],
  [106, 66, 107, 72, 167],
  [120, 68, 134, 61, 175],
  [134, 55, 155, 44, 181],
]

/** Four grounded legs each side, each a thin jointed outline. */
function spiderLegs(): string {
  const legs: string[] = []

  for (const way of [-1, 1]) {
    for (const [root, kneeX, kneeY, footX, footY] of SPIDER_LEG_POINTS) {
      legs.push(
        [
          `M${point(...onRim(SPIDER_BODY, root, way))}`,
          `L${point(80 + way * kneeX, kneeY)}`,
          `L${point(80 + way * footX, footY)}`,
          `L${point(80 + way * (footX - 4), footY)}`,
          `L${point(80 + way * (kneeX - 5), kneeY + 7)}`,
          `L${point(...onRim(SPIDER_BODY, root + 5, way))}`,
        ].join(' '),
      )
    }
  }

  return legs.join(' ')
}

/** Kaido's fruit: an oblong, a long dragon body flying up out of it. */
const AZURE_DRAGON_BODY: Body = { family: 'oblong', cy: 126 }

/**
 * The dragon's body: out of the far shoulder, up the far side and over in
 * two long waves above the crown, narrowing to the tip of its tail beyond
 * the near shoulder.
 */
const AZURE_DRAGON_LIMB: Limb = {
  line: [
    [114, 100],
    [134, 96],
    [148, 70],
    [140, 46],
    [132, 26],
    [112, 26],
    [100, 40],
    [92, 50],
    [78, 46],
    [66, 32],
    [56, 20],
    [38, 22],
    [28, 40],
  ],
  half: (along) => (along < 0.55 ? 7 : 0.8 + 6.2 * ((1 - along) / 0.45)),
  rim: { body: AZURE_DRAGON_BODY, way: 1 },
}

/**
 * The scales: small arcs in two staggered rows down the body, each bowed
 * towards the tail, as a fish's are.
 */
function dragonScales(): string {
  const scales: string[] = []

  for (let at = 1; at < 26; at += 1) {
    const along = at / 30
    const half = AZURE_DRAGON_LIMB.half(along)
    const row = at % 2 === 0 ? 0.42 : -0.42

    scales.push(
      polyline(
        [
          [0, row - 0.3],
          [0.007, row - 0.15],
          [0.009, row],
          [0.007, row + 0.15],
          [0, row + 0.3],
        ].map(([shift = 0, across = 0]) => {
          return point(
            ...onLimb(AZURE_DRAGON_LIMB, along + shift, half * across),
          )
        }),
      ),
    )
  }

  return scales.join(' ')
}

/**
 * A fishhook curl: a curl wound in at `[x, y]`, its outer end running up to
 * the calyx at `[tx, ty]`. Every curl winds out to its right-hand side,
 * which is where the hook leaves it.
 */
function hookCurl([x, y, r, tx, ty]: [
  number,
  number,
  number,
  number,
  number,
]): string {
  const at = (u: number, v: number): string => point(x + u * r, y + v * r)
  return [
    `M${point(tx, ty)} C${point(tx, ty + 10)} ${at(1, -1.6)} ${at(1, 0)}`,
    `C${at(1, 1.3)} ${at(-1, 1.2)} ${at(-1, 0)}`,
    `C${at(-1, -1)} ${at(0.5, -1)} ${at(0.4, 0)}`,
    `C${at(0.4, 0.3)} ${at(0, 0.45)} ${at(-0.2, 0.2)}`,
  ].join(' ')
}

/** The hooks hang from the calyx at two heights, all the way round. */
const MAKAMI_HOOKS: [number, number, number, number, number][] = [
  [38, 142, 5, 60, 112],
  [52, 154, 7, 67, 116],
  [68, 141, 6, 75, 117],
  [86, 155, 7, 86, 117],
  [104, 142, 6, 95, 116],
  [119, 152, 5, 101, 112],
]

/** A calyx of five rounded leaves, seen from above at `[cx, cy]`. */
function calyx(cx: number, cy: number): string {
  const at = (angle: number, r: number): string =>
    point(
      cx + r * Math.cos(angle * DEGREES),
      cy + r * 0.5 * Math.sin(angle * DEGREES),
    )
  const leaves = [-90, -18, 54, 126, 198].map(
    (mid) =>
      `C${at(mid - 30, 18)} ${at(mid - 12, 24)} ${at(mid, 22)} C${at(mid + 12, 24)} ${at(mid + 30, 18)} ${at(mid + 36, 7)}`,
  )

  return `M${at(-126, 7)} ${leaves.join(' ')} Z`
}

/**
 * The real fruit: round and flat like a persimmon, bare but for fishhook
 * curls hanging from the calyx halfway down, a stalk swirling up on the
 * left. The anime shows it in episode 1041, as Kaido and Yamato talk about
 * why Yamato ate it (chapter 1019), one episode before the fruit is named;
 * the manga first draws it in chapter 1070 (page 6), as Vegapunk explains
 * copying Zoan fruits. Both stages in `fruitRedrawn` hold it. The light sits
 * on the near shoulder and the far side is hatched.
 */
const MAKAMI_REAL: Stroke[] = [
  {
    d: 'M80 106 C106 102 132 114 134 138 C136 162 112 176 80 176 C48 176 24 162 26 138 C28 114 54 102 80 106 Z',
  },
  { d: calyx(80, 104) },
  {
    d: 'M80 102 C79 90 78 78 79 66 C90 58 102 56 114 57 M79 66 C68 60 57 61 50 56 C42 51 44 40 52 40 C59 40 61 48 56 51 C52 53 49 49 52 47',
  },
  { d: MAKAMI_HOOKS.map((hook) => hookCurl(hook)).join(' '), role: 'accent' },
  // The light on the near shoulder, and the far side turning away.
  { d: 'M45 115 C39 118 35 123 33 130', role: 'soft' },
  { d: 'M130 126 L123 119 M131 139 L125 133', role: 'ambient' },
  shadowUnder(2),
]

/** The pear leans under Kujaku's lash, which commands buildings in 1113/1080. */
const WHIP_BODY: Body = { family: 'pear', cy: 118 }

/** The skin leans with the blow; the ground stays level. */
function whipped(x: number, y: number): string {
  return point(x + (WHIP_BODY.cy - y) * 0.16, y)
}

/** Karasu's fruit: a gourd, thin soot obelisks shot up through it. */
const SOOT_BODY: Body = { family: 'gourd', cy: 112 }

/**
 * The obelisks: where each stands, its foot, its tip and half its width at
 * the foot. Four-sided, so the far face shows beside the near one.
 */
const OBELISKS = [
  { x: 32, foot: 174, peak: 74, half: 9 },
  { x: 90, foot: 176, peak: 40, half: 9 },
  { x: 136, foot: 172, peak: 100, half: 8 },
]

/** Whether a point is behind an obelisk, so the fruit's outline stops there. */
function behindObelisk(x: number, y: number): boolean {
  return OBELISKS.some((one) => {
    return y > one.peak && Math.abs(x - one.x) < one.half + 2
  })
}

/**
 * One obelisk: the shaft narrowing up to the point where its cap starts,
 * the cap to the tip, and the edge between the near face and the far one.
 * `part` picks the outline or the edge.
 */
function obelisk(
  { x, foot, peak, half }: (typeof OBELISKS)[number],
  part: 'edge' | 'outline',
): string {
  const cap = peak + half * 2.4
  const top = half * 0.6

  if (part === 'edge') {
    return [
      `M${point(x - top, cap)} L${point(x + top * 0.3, cap + 2)} L${point(x + top, cap)}`,
      `M${point(x + top * 0.3, cap + 2)} L${point(x + half * 0.3, foot)}`,
      `M${point(x + top * 0.3, cap + 2)} L${point(x, peak)}`,
    ].join(' ')
  }

  return polyline([
    point(x - half, foot),
    point(x - top, cap),
    point(x, peak),
    point(x + top, cap),
    point(x + half, foot),
  ])
}

/** Short hatches down an obelisk's far face, where the soot is darkest. */
function obeliskShade({
  x,
  foot,
  peak,
  half,
}: (typeof OBELISKS)[number]): string {
  const cap = peak + half * 2.4
  const lines: string[] = []

  for (let y = cap + 12; y < foot - 6; y += 18) {
    const along = (y - cap) / (foot - cap)
    const near = x + half * 0.3 * along + 1.5
    const far = x + half * 0.6 + half * 0.4 * along - 1.5

    lines.push(`M${point(near, y + 3)} L${point(far, y - 3)}`)
  }

  return lines.join(' ')
}

/** Devon reveals the fox's nine tails in episode 917, chapter 925. No face. */
const FOX_BODY: Body = { family: 'oblong', cy: 110 }

/** Leave room for the fan on the far flank. */
function foxSide(x: number, y: number): string {
  return point(x - 24, y)
}

/** Wolf stands in the sea in 513/595; his fruit is named in 1113/1080. */
const HUGE_BODY: Body = { family: 'oblong', cy: 110 }

/** A tall body, still within the kit's drawing box. */
function gigantic(x: number, y: number): string {
  return point(73 + (x - 80) * 0.85, 108 + (y - HUGE_BODY.cy) * 1.4)
}

/** A pear takes one step sideways: Augur warps in episode 1093/1063–1064. */
const WARP_BODY: Body = { family: 'pear', cy: 114 }

/**
 * The warp fruit set down about a centre: two equal bodies fit side by side,
 * where it stood and where it arrived; only the arrived one has a shadow.
 */
function warped(cx: number): (x: number, y: number) => string {
  return (x, y) => point(cx + (x - 80) * 0.65, y)
}

/** The points a path is drawn through, back to the first when it closes. */
function pointsOf(d: string): Point[] {
  const numbers = d.match(/-?[\d.]+/gu)?.map(Number) ?? []
  const points = Array.from(
    { length: Math.floor(numbers.length / 2) },
    (_unused, at): Point => [numbers[at * 2] ?? 0, numbers[at * 2 + 1] ?? 0],
  )

  return d.endsWith('Z') ? [...points, ...points.slice(0, 1)] : points
}

/** Points a pixel or so apart along a straight span, leaving out its end. */
function stepsAlong([x0, y0]: Point, [x1, y1]: Point): Point[] {
  const length = Math.ceil(Math.hypot(x1 - x0, y1 - y0))

  return Array.from({ length }, (_unused, step): Point => {
    const t = step / length

    return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]
  })
}

/** How long each piece of the warp trace is, and the gap after it. */
const DASH = 7
const GAP = 5

/**
 * A line broken into even pieces along its length: the trace of the body
 * where it stood. Only the points of the path are read, so a curve is drawn
 * through its control points, which is close enough for a short crown rim.
 */
function gapped(d: string): string {
  const points = pointsOf(d)
  const steps = points
    .slice(1)
    .flatMap((to, at) => stepsAlong(points[at] ?? to, to))
  const runs: Point[][] = []

  for (const [along, here] of steps.entries()) {
    if (along % (DASH + GAP) === 0) {
      runs.push([])
    }
    if (along % (DASH + GAP) < DASH) {
      runs.at(-1)?.push(here)
    }
  }

  const pieces: string[] = []

  for (const run of runs) {
    if (run.length > 1) {
      pieces.push(polyline(run.map(([x, y]) => point(x, y))))
    }
  }

  return pieces.join(' ')
}

/** The bottom of a body, as far below its middle as its crown is above. */
function bottomOf(body: Body): number {
  return 2 * body.cy - crownY(body)
}

/** The flask body, its crown open where the drink comes out in 1121/1087. */
const GABU_BODY: Body = { family: 'gourd', cy: 126 }

/** Bluegrass controls a Pacifista she rides in episode 1128, chapter 1094. */
const RIDE_BODY: Body = { family: 'segmented', cy: 100 }

/** How far the plate is tipped up, in degrees, and the fruit with it. */
const RIDE_TIP = -12.6

/** A point of the ride fruit or its plate, tipped about the fruit's foot. */
function ridden(x: number, y: number): string {
  return point(...rotated([x, y], [80, bottomOf(RIDE_BODY)], RIDE_TIP))
}

/** Bonney shifts between young and grown in episode 1133, chapter 1099. */
const AGE_BODY: Body = { family: 'segmented', cy: 113 }

/** The far half of the age fruit, shrunk in and down and puckered at its rim. */
function aged(x: number, y: number): string {
  const pucker = 1 + 0.06 * Math.sin(y / 3)

  return point(
    80 + (x - 80) * 0.7 * pucker,
    AGE_BODY.cy + (y - AGE_BODY.cy) * 0.88,
  )
}

/** Vegapunk's knowledge enlarges his brain in episode 1097, chapter 1067. */
const BRAIN_BODY: Body = { family: 'gourd', cy: 125 }

/** Widen the upper bulb while leaving the fruit's lower bulb small. */
function brainBulb(x: number, y: number): string {
  const upper = Math.max(0, Math.min(1, (BRAIN_BODY.cy - y) / 46))

  return point(80 + (x - 80) * (0.8 + upper), y)
}

/** Doc Q's contagious disease spreads among the Heart Pirates in 1093/1063. */
const SICK_BODY: Body = { family: 'gourd', cy: 122 }

/**
 * A blotch on the skin: a smooth, uneven ring about a point, never lobed
 * evenly, which would read as a flower.
 */
function blotch(cx: number, cy: number, r: number): string {
  const points = Array.from({ length: 18 }, (_unused, at) => {
    const angle = at * 20 * DEGREES
    const reach =
      r * (1 + 0.2 * Math.sin(2 * angle + cx) + 0.1 * Math.sin(3 * angle + cy))

    return point(cx + reach * Math.cos(angle), cy + reach * Math.sin(angle))
  })

  return polyline(points, true)
}

/** Burgess lifts a mountain in episode 1093, chapter 1063. */
const STRONG_BODY: Body = { family: 'heart', cy: 132 }

/** The crown presses flat beneath the load. */
function strongCrown(x: number, y: number): string {
  return point(x, Math.max(100, y))
}

/** Pizarro merges into Hachinosu in episode 1113, chapter 1080. */
const ISLAND_BODY: Body = { family: 'heart', cy: 123 }

/** Buggy's real fruit in his flashback, episode 8, chapter 19. */
const CHOP_LOBES: Point[] = [
  [76, 87],
  [51, 108],
  [101, 108],
  [76, 124],
  [49, 142],
  [103, 142],
  [76, 159],
]

/** Trebol offers the real String-String fruit in episode 723, chapter 782. */
const STRING_REAL_BODY: Body = { family: 'pear', cy: 119 }

/** The swirled volume printing of Orochi's fruit, episode 965/chapter 965. */
const OROCHI_SCALES: Point[] = [
  [61, 98],
  [91, 99],
  [48, 124],
  [77, 127],
  [106, 125],
  [61, 151],
  [91, 152],
]

/** Vegapunk's diagram shows the real Azure Dragon fruit in 1101/1070. */
const AZURE_REAL_SCALES: Point[] = [
  [60, 104],
  [84, 100],
  [107, 107],
  [49, 127],
  [73, 125],
  [98, 130],
  [64, 150],
  [89, 153],
]

/** The real Bison fruit is among Vegapunk's Zoan examples in 1101/1070. */
const BISON_REAL_CURLS: [number, number, number][] = [
  [63, 112, 7],
  [84, 121, -9],
  [105, 114, -6],
  [49, 129, -7],
  [68, 143, 8],
  [96, 147, -7],
  [80, 162, 5],
]

/** A broken ring of three arcs: one leopard rosette. */
function rosette([x, y, r, turn]: [number, number, number, number]): string {
  return [0, 125, 245]
    .map((from) =>
      polyline(trace([x, y], [r, r * 0.8], [from + turn, from + turn + 80, 4])),
    )
    .join(' ')
}

/** Rosettes scattered at odd heights, so no two of them pair up. */
const LEOPARD_SPOTS: [number, number, number, number][] = [
  [69, 107, 6, 0],
  [101, 114, 7, 40],
  [51, 130, 6, 20],
  [84, 132, 7, 70],
  [113, 141, 5, 10],
  [64, 153, 6, 50],
  [94, 158, 5, 30],
]

/** A heart `w` wide and `h` tall about `[cx, cy]`, its point at the foot. */
function heart([cx, cy]: Point, w: number, h: number): string {
  const at = (dx: number, dy: number): string => point(cx + w * dx, cy + h * dy)

  return `M${at(0, -0.3)} C${at(0, -0.62)} ${at(-0.5, -0.66)} ${at(-0.5, -0.22)} C${at(-0.5, 0.08)} ${at(-0.18, 0.3)} ${at(0, 0.5)} C${at(0.18, 0.3)} ${at(0.5, 0.08)} ${at(0.5, -0.22)} C${at(0.5, -0.66)} ${at(0, -0.62)} ${at(0, -0.3)} Z`
}

/** A circle as `[cx, cy, r]`. */
type Circle = [number, number, number]

/** The paw fruit's body and the three toes on top of it. */
const PAW_REAL_BODY: Circle = [80, 136, 40]

const PAW_REAL_TOES: Circle[] = [
  [55, 100, 13],
  [80, 91, 14],
  [105, 100, 13],
]

/**
 * The runs of a circle that no other circle covers, so that overlapping
 * circles draw as one outline. It walks round from `from` degrees, which
 * must be uncovered, so no run wraps past the start.
 */
function uncovered(circle: Circle, others: Circle[], from: number): string {
  const [cx, cy, r] = circle
  const runs: string[][] = [[]]

  for (let step = 0; step <= 96; step++) {
    const angle = (from + (360 * step) / 96) * DEGREES
    const x = cx + r * Math.cos(angle)
    const y = cy + r * Math.sin(angle)
    const covered = others.some(
      ([ox, oy, or]) => (x - ox) ** 2 + (y - oy) ** 2 < or ** 2,
    )

    if (covered) {
      runs.push([])
    } else {
      runs.at(-1)?.push(point(x, y))
    }
  }

  const paths: string[] = []

  for (const run of runs) {
    if (run.length > 1) {
      paths.push(polyline(run))
    }
  }

  return paths.join(' ')
}

/**
 * The mochi fruit without its shadow, which the awakening replaces with the
 * ground turned to mochi.
 */
const MOCHI_FRUIT: Stroke[] = [
  ...kitBody(
    MOCHI_BODY,
    [100, 112, 124],
    (x, y) => x > 60 || y < STRAND.top - 1 || y > STRAND.bottom + 1,
  ),
  { d: doubleCurl([81, 87], [11, 10], 4), role: 'soft' },
  { d: doubleCurl([63, 113], [9, 10], -36), role: 'soft' },
  { d: doubleCurl([96, 114], [8, 9], 35), role: 'soft' },
  { d: doubleCurl([81, 138], [10, 8], -11), role: 'soft' },
  ...sprout(MOCHI_BODY, 4, 'right'),
  {
    d: [
      `M${point(...onRim(MOCHI_BODY, STRAND.top, -1))}`,
      'C26 112 17 124 16 140 C15 148 14 152 12 158',
      'C7 166 8 182 19 184 C29 186 38 180 37 170',
      'C36 164 32 162 32 158',
      `C40 156 50 152 ${point(...onRim(MOCHI_BODY, STRAND.bottom, -1))}`,
    ].join(' '),
    role: 'accent',
  },
  // The fold where the strand sags, and the blob gathering at its end.
  {
    d: 'M20 132 C24 140 30 146 40 148 M14 166 C16 174 22 178 28 178',
    role: 'soft',
  },
]

/** The ground of the awakening, rolled up in mochi either side of the blob. */
const MOCHI_GROUND =
  'M44 186 C56 180 58 164 72 168 C84 171 86 184 100 182 C112 180 116 166 128 168 C140 170 142 184 152 186 M8 192 C24 190 40 192 56 190 M110 191 C124 188 136 188 146 192'

/**
 * Every devil fruit drawing, keyed by the id of the record it was drawn for,
 * in the order the story names them.
 *
 * The keys are written out one by one rather than built from a table, and
 * that is load-bearing twice over. `ArtId` is `keyof typeof DRAWINGS`, so a
 * table built with `Object.fromEntries` would widen it to `string` and every
 * record in the archive would lose the guarantee that its drawing exists. And
 * the archive gate looks for two-space-indented quoted keys when it checks
 * that no record slug reached the browser, so a built table would be skipped
 * in silence.
 *
 * Each composition is written at its key, as in the saga modules; the
 * helpers above it are shared between them.
 */
export const fruitArt = {
  /**
   * The classic: a sphere under a skin of curls, hung from a long stalk that
   * runs off sideways and winds up at the end of itself.
   *
   * Seven interlocking pairs. The fruit everybody can draw from memory is not a
   * target with a couple of rings on it — it is covered, corner to corner, in
   * spirals of every size, and the stalk is as much of the shape as the fruit.
   *
   * Drawn from the first episode, although the show only opens the Red Hair
   * Pirates' chest in episode 4: the look of the fruit Luffy ate tells a
   * reader nothing the first episode has not, and every reader knows it.
   * The light sits on the near shoulder and the far side is hatched where
   * the curls leave room, as on the other real fruits.
   */
  'gum-gum-fruit': [
    {
      d: 'M80 71 C112 66 137 92 136 122 C135 153 111 175 80 175 C47 175 23 151 24 120 C25 90 49 67 80 71 Z',
    },
    {
      d: [
        doubleCurl([64, 93], [10, 9], -22),
        doubleCurl([102, 94], [9, 8], 28),
        doubleCurl([39, 121], [9, 8], 84),
        doubleCurl([78, 121], [13, 14], 7),
        doubleCurl([120, 123], [8, 8], 96),
        doubleCurl([57, 151], [9, 8], 32),
        doubleCurl([95, 152], [10, 10], -22),
      ].join(' '),
      role: 'accent',
    },
    {
      d: 'M65 72 C73 78 90 77 96 72 M75 75 C75 64 77 53 81 45 C63 42 45 38 43 48 C42 55 51 56 52 50 C52 46 48 46 48 49 M43 54 C32 45 41 32 56 33 C77 34 94 40 112 39 C135 38 131 63 116 62 C105 61 105 48 115 48 C122 48 123 56 117 56 M111 46 C102 48 94 47 89 46 C85 55 83 65 84 76',
    },
    {
      d: 'M33 99 L37 94 M49 109 L52 106 M101 111 L104 114 M104 109 L107 112 M74 139 L77 142 M77 138 L81 142 M50 38 L63 38',
      role: 'soft',
    },
    {
      d: 'M131 115 L134 119 M130 123 L134 127 M129 130 L132 134 M127 137 L130 140 M123 142 L127 146 M119 147 L123 150 M115 152 L118 155 M111 156 L116 158 M104 161 L109 163 M98 164 L103 166 M92 167 L96 169',
      role: 'ambient',
    },
    shadowUnder(1),
  ],

  /** The upper bulb hangs over a grounded foot; the middle slice floats right. */
  'chop-chop-fruit': [
    { d: outline(CHOP_BODY, (_x, y) => y < 106 || y > 141) },
    crown(CHOP_BODY),
    shine(CHOP_BODY),
    hatching(CHOP_BODY, [91, 150, 158]),
    { d: 'M101 119 L101 127 C110 134 132 134 141 127 L141 119', role: 'soft' },
    { d: doubleCurl([80, 87], [8, 7], 0), role: 'soft' },
    { d: doubleCurl([80, 151], [6, 3], 0), role: 'soft' },
    ...sprout(CHOP_BODY, -4, 'left'),
    {
      d: 'M61 103 C61 98 99 98 99 103 C99 108 61 108 61 103 Z M101 119 C101 112 141 112 141 119 C141 126 101 126 101 119 Z M40 142 C40 134 120 134 120 142 C120 150 40 150 40 142 Z',
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit a stone has just slid off: the skin polished to a long streak
   * down the near shoulder, flicking off past the rim at its foot, and a chunk
   * of stone glancing away from the end of it. In episode 52 Buggy blows up
   * the fountain, a piece of it shoots at Alvida and slips right off her.
   * The streak stands in for the shine.
   */
  'slip-slip-fruit': [
    { d: outline(SLIP_BODY) },
    crown(SLIP_BODY),
    hatching(SLIP_BODY, [120, 132, 144]),
    { d: doubleCurl([78, 93], [10, 9], -14), role: 'soft' },
    { d: doubleCurl([64, 118], [7, 9], 57), role: 'soft' },
    { d: tipCurl(93, 117, -9), role: 'soft' },
    { d: doubleCurl([81, 143], [9, 8], 7), role: 'soft' },
    ...sprout(SLIP_BODY, 6, 'right'),
    { d: glide(), role: 'accent' },
    // The chunk of the fountain, one face of it turned to the light.
    {
      d: [
        'M8 172 L13 161 L25 157 L35 164 L34 177 L22 184 L11 181 Z',
        'M25 157 L23 170 L34 177 M23 170 L11 181',
      ].join(' '),
      role: 'ambient',
    },
    // Which way it went off the skin.
    { d: 'M45 145 L40 152 M51 153 L45 161', role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit sunk in its own smoke: a bank of cloud where the shadow would
   * be, the skin going down into it. Smoker fills the street with clouds of
   * it in episode 53, so the smoke is a cloud and not yet anything he rides.
   */
  'smoke-smoke-fruit': [
    { d: outline(SMOKE_BODY, (_x, y) => y < 140) },
    crown(SMOKE_BODY),
    shine(SMOKE_BODY),

    hatching(SMOKE_BODY, [84, 96, 108, 120]),
    { d: doubleCurl([80, 86], [13, 12], -8), role: 'soft' },
    { d: doubleCurl([61, 115], [10, 11], 25), role: 'soft' },
    { d: doubleCurl([96, 114], [9, 10], -42), role: 'soft' },
    ...sprout(SMOKE_BODY, 6, 'right'),
    {
      d: `${billow([
        [16, 172],
        [24, 152],
        [44, 140],
        [64, 146],
        [84, 136],
        [104, 146],
        [124, 138],
        [140, 150],
        [144, 172],
      ])} C110 177 50 177 16 172 Z`,
      role: 'accent',
    },
    // The near edge of the bank, a lower row of cloud in front of the first.
    {
      d: billow([
        [28, 166],
        [48, 160],
        [70, 164],
        [92, 158],
        [114, 164],
        [132, 160],
      ]),
      role: 'soft',
    },
    { d: 'M36 186 C60 189 100 189 124 186', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit going off: a blast breaks out of its right side, where the skin
   * is open, and flecks fly from it. In episode 66 Mr. 5's arm goes off like a
   * shell when it lands, and so does what he flicks from his nose.
   */
  'bomb-bomb-fruit': [
    { d: outline(ROUND, (x, y) => x < 112 || Math.abs(y - 116) > 30) },
    crown(ROUND),
    shine(ROUND),
    hatching(ROUND, [150, 158]),
    { d: doubleCurl([82, 92], [10, 9], -6), role: 'soft' },
    { d: doubleCurl([62, 120], [9, 10], 55), role: 'soft' },
    { d: tipCurl(85, 125, -7), role: 'soft' },
    { d: doubleCurl([79, 147], [8, 7], 3), role: 'soft' },
    ...sprout(ROUND, -4, 'left'),
    {
      d: [
        blast([30, 15, 22, 14, 31, 16, 19, 13, 27, 15, 24, 13, 29, 16, 20, 14]),
        speck(146, 78),
        speck(150, 150),
        speck(140, 162),
      ].join(' '),
      role: 'accent',
    },
    { d: blast([12, 6, 10, 6, 12, 6, 10, 6]), role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit landed like a dropped anvil: its heavy lower bulb pressed into a
   * dent in the ground, the outline gone where it sinks in, and short cracks
   * running out from under it either side. In episode 66 Miss Valentine floats
   * out of reach on her umbrella, explains the fruit and slams down on Miss
   * Monday at ten thousand kilos. No umbrella, which is hers and not the
   * fruit's.
   */
  'kilo-kilo-fruit': [
    ...kitBody(KILO_BODY, [140, 150], (x, y) => y < dentLip(x) - 2),
    waist(KILO_BODY, 122),
    { d: doubleCurl([81, 105], [9, 10], 6), role: 'soft' },
    { d: doubleCurl([76, 145], [9, 9], -6), role: 'soft' },
    ...sprout(KILO_BODY, -4, 'left'),
    {
      d: [
        polyline(trace([DENT.cx, DENT.cy], [DENT.rx, DENT.ry], [0, 180, 16])),
        'M38 160 L31 164 L26 162 L12 169',
        'M48 165 L44 171 L38 172 L32 179',
        'M122 160 L130 165 L136 162 L150 168',
        'M110 166 L116 172 L122 172 L128 180',
      ].join(' '),
      role: 'accent',
    },
    { d: 'M6 160 L38 160 M122 160 L154 160', role: 'ambient' },
  ],

  /**
   * The fruit held in wax: a hardened lump bound round its foot like a
   * shackle, piled higher on one side, its top edge rolled where the wax was
   * pushed up, the outline gone where the wax holds it. In episode 73 Mr. 3
   * binds Brogy's legs with a strange substance and Vivi names the fruit.
   * Two short runs down its outer face set hard before they reached the
   * ground, which is what says wax. Nothing poured, and no candle.
   */
  'wax-wax-fruit': [
    ...kitBody(
      WAX_BODY,
      [92, 104, 116],
      (x, y) => y < heightOn(WAX_TOP, x) - 2,
    ),
    { d: doubleCurl([79, 96], [10, 10], 8), role: 'soft' },
    { d: doubleCurl([62, 116], [7, 8], 55), role: 'soft' },
    { d: doubleCurl([92, 119], [8, 8], -45), role: 'soft' },
    { d: tipCurl(77, 140, 5), role: 'soft' },
    ...sprout(WAX_BODY, 4, 'right'),
    {
      d: [
        'M32 176 C24 168 30 156 42 154 C46 150 50 148 54 148',
        'C66 158 94 156 108 138 C114 130 126 132 128 142',
        'C136 150 140 166 134 176 C110 180 56 180 32 176 Z',
      ].join(' '),
      role: 'accent',
    },
    // The underside of the rolled edge, and where the wax set hard.
    {
      d: 'M58 158 C70 166 96 164 112 146 M124 154 C128 160 130 166 128 172',
      role: 'soft',
    },
    // Two runs down the outer face, set hard before they reached the ground.
    {
      d: [
        'M44 158 C43 163 43 167 46 168 C49 169 50 165 50 155',
        'M112 151 C111 158 111 163 114 164 C117 165 118 160 117 150',
      ].join(' '),
      role: 'soft',
    },
    { d: 'M14 184 C40 187 120 187 146 184', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit copied by touch: an open right hand laid flat on its far
   * shoulder, the arm coming in from the side, and the curl of skin beside it
   * printed on the back of the hand at the same size and winding. In episode
   * 92 Mr. 2 shows the crew that he can copy anyone whose face he touches
   * with his right hand. Laid on the far side, so it is never the human
   * fruit's hand grown from the near one. Never a face, and never the real
   * fruit's two joined calabashes.
   */
  'clone-clone-fruit': [
    ...kitBody(CLONE_BODY, [146, 156, 164], (x, y) => !underHand(x, y)),
    ribs(CLONE_BODY, undefined, [-1]),
    { d: tipCurl(72, 99, -6), role: 'soft' },
    { d: tipCurl(PATCH.x, PATCH.y, PATCH.r), role: 'soft' },
    { d: doubleCurl([86, 146], [7, 6], -14), role: 'soft' },
    ...sprout(CLONE_BODY, -4, 'left'),
    { d: polyline(CLONE_HAND.map(([x, y]) => point(x, y))) },
    // The knuckles, across the back of the hand.
    {
      d: polyline(
        [-9, -6, 0, 6, 9].map((u) =>
          point(...onCloneHand(u, -9 - Math.abs(u) / 6)),
        ),
      ),
      role: 'soft',
    },
    { d: tipCurl(...onCloneHand(0, 4), PATCH.r), role: 'accent' },
    shadowUnder(1),
  ],

  /**
   * The fruit with a bite gone out of it, the edge scalloped where each tooth
   * went in. In episode 79 Wapol eats a sword off its skewer and starts on the
   * Going Merry, and what he bites, he takes a bite out of.
   */
  'munch-munch-fruit': [
    {
      d: outline(
        MUNCH_BODY,
        (x, y) => Math.hypot(x - BITE.cx, y - BITE.cy) > BITE.r,
      ),
    },
    crown(MUNCH_BODY),
    shine(MUNCH_BODY),
    hatching(MUNCH_BODY, [126, 138, 150]),
    { d: doubleCurl([67, 97], [6, 7], -37), role: 'soft' },
    { d: doubleCurl([60, 121], [7, 9], 56), role: 'soft' },
    { d: tipCurl(87, 116, -8), role: 'soft' },
    { d: doubleCurl([80, 144], [9, 8], 4), role: 'soft' },
    ...sprout(MUNCH_BODY, -6, 'left'),
    { d: billow(biteEdge(BITE.r, 20).toReversed()), role: 'accent' },
    // Where the skin stops and the flesh the teeth went into starts.
    {
      d: polyline(biteEdge(BITE.r + 6, 10).map(([x, y]) => point(x, y))),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a bison's horns: two short horns out of its shoulders,
   * curving out and up as Dalton's do when he turns into the beast in episodes
   * 81 and 82. The horns and nothing else, never the head.
   */
  'ox-ox-fruit-model-bison': [
    { d: outline(ROUND) },
    crown(ROUND),
    shine(ROUND),
    hatching(ROUND, [116, 128, 140]),
    { d: doubleCurl([80, 94], [12, 10], 3), role: 'soft' },
    { d: doubleCurl([60, 120], [8, 9], 45), role: 'soft' },
    { d: doubleCurl([94, 120], [8, 9], -43), role: 'soft' },
    { d: doubleCurl([78, 145], [10, 8], -3), role: 'soft' },
    ...sprout(ROUND, 0, 'right'),
    { d: `${grown(ROUND, -1, HORN)} ${grown(ROUND, 1, HORN)}`, role: 'accent' },
    shadowUnder(1),
  ],

  /**
   * The fruit with a human hand: one big open hand grown out of its near
   * shoulder, the thumb and four fingers spread apart, both edges of the
   * wrist on the rim. In episode 83 Chopper's human form grabs Luffy's hand,
   * and in 84 Kureha tells Nami the reindeer ate the fruit and walks and
   * speaks like a human. Open, never clawed.
   */
  'human-human-fruit': [
    ...kitBody(
      HUMAN_BODY,
      [142, 152, 162],
      (x, y) => x > 70 || y < 88 || y > 104,
    ),
    waist(HUMAN_BODY, 120),
    { d: doubleCurl([83, 102], [7, 8], 5), role: 'soft' },
    { d: doubleCurl([76, 145], [10, 9], -14), role: 'soft' },
    { d: tipCurl(85, 159, -5), role: 'soft' },
    ...sprout(HUMAN_BODY, 4, 'right'),
    {
      d: polyline([
        point(...onRim(HUMAN_BODY, 88, -1)),
        ...[
          [8, 18],
          [12, 8],
          ...DIGITS.flatMap((one) => digit(one)),
          [-11, 10],
          [-8, 18],
        ].map(([u = 0, v = 0]) => point(...onHand(u, v))),
        point(...onRim(HUMAN_BODY, 104, -1)),
      ]),
      role: 'accent',
    },
    // The crease across the palm.
    {
      d: polyline([
        point(...onHand(-8, 4)),
        point(...onHand(0, -2)),
        point(...onHand(8, -2)),
      ]),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a falcon's wings: two wings out of its shoulders, spread
   * as Pell's are when he first dives out of the sky in episode 106. The wings
   * and nothing else, never the head.
   */
  'bird-bird-fruit-model-falcon': [
    { d: outline(FALCON_BODY) },
    crown(FALCON_BODY),
    shine(FALCON_BODY),
    hatching(FALCON_BODY, [130, 142, 154]),
    { d: doubleCurl([81, 103], [7, 8], 83), role: 'soft' },
    { d: doubleCurl([77, 132], [8, 8], -4), role: 'soft' },
    { d: tipCurl(80, 151, 6), role: 'soft' },
    ...sprout(FALCON_BODY, 0, 'right'),
    {
      d: `${grown(FALCON_BODY, -1, WING)} ${grown(FALCON_BODY, 1, WING)}`,
      role: 'accent',
    },
    // The coverts, where the flight feathers start.
    {
      d: [
        `M${point(80 - 30, 80)} L${point(80 - 52, 64)}`,
        `M${point(80 + 30, 80)} L${point(80 + 52, 64)}`,
      ].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a jackal's ear: one tall pointed ear grown up out of its
   * near shoulder, broad at the root, seen from the side, the hollow in front
   * of its fold hatched dark. In episode 120 Chaka names his fruit and turns
   * into a great black jackal to go at Crocodile. One ear and nothing else:
   * two ears on the rim with the crown between them read as a head.
   */
  'dog-dog-fruit-model-jackal': [
    ...kitBody(JACKAL_BODY, [110, 122, 134]),
    ribs(JACKAL_BODY),
    { d: doubleCurl([79, 98], [8, 9], -12), role: 'soft' },
    { d: doubleCurl([79, 124], [8, 9], 15), role: 'soft' },
    { d: doubleCurl([81, 147], [7, 7], -6), role: 'soft' },
    { d: tipCurl(50, 120, 5), role: 'soft' },
    ...sprout(JACKAL_BODY, 6, 'right'),
    { d: grown(JACKAL_BODY, -1, EAR), role: 'accent' },
    // The fold inside the ear, and the dark of the hollow in front of it.
    { d: 'M36 104 C31 86 31 62 39 40 C44 54 48 64 52 76', role: 'soft' },
    { d: 'M40 66 L46 60 M40 78 L48 70 M42 90 L50 82', role: 'ambient' },
    shadowUnder(1),
  ],

  /**
   * The fruit sunk in its own fire: a tall, narrow bed of flame where the
   * shadow would be, every lick curving up and rounding off at its tip, the
   * skin going down into it. In episode 94 Ace stops Smoker with a stream of
   * fire and tells Luffy he ate the fruit; in 95 he drives his boat with his
   * flames and sinks five ships with one fist of fire. The crown stays plain.
   */
  'flame-flame-fruit': [
    ...kitBody(
      FIRE_BODY,
      [76, 88, 100],
      (x, y) => y < heightOn(FIRE_TOPS, x) - 2,
    ),
    { d: tipCurl(57, 91, 8), role: 'soft' },
    { d: tipCurl(80, 81, -9), role: 'soft' },
    { d: tipCurl(101, 96, 9), role: 'soft' },
    { d: tipCurl(76, 110, 9), role: 'soft' },
    { d: tipCurl(47, 106, 5), role: 'soft' },
    {
      d: 'M24 96 C13 90 20 80 24 74 C22 84 33 86 24 96 Z M131 83 C126 73 140 70 137 58 C147 70 139 80 131 83 Z M143 97 L147 90',
      role: 'soft',
    },
    ...sprout(FIRE_BODY, 4, 'right'),
    {
      d: [
        'M80 181 C28 182 16 145 26 106 C38 114 32 132 46 140',
        'C41 126 60 124 55 109 C72 122 58 133 66 144',
        'C69 132 82 136 84 119 C98 131 83 139 94 144',
        'C93 129 111 127 107 109 C121 119 110 133 116 142',
        'C132 128 118 115 137 96 C130 121 154 137 130 163 C119 175 103 181 80 181 Z',
      ].join(' '),
      role: 'accent',
    },
    // Licks inside the fire, nearer than the rest.
    {
      d: 'M41 154 C51 170 60 166 58 151 C71 155 66 165 78 171 C72 156 82 154 80 145 C91 154 83 168 98 169 C115 170 122 157 119 151 M96 159 C95 151 107 151 105 138 C115 150 102 161 96 159 Z',
      role: 'soft',
    },
    { d: 'M24 188 C50 191 110 191 136 188', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit turned to steel along one side: a broad straight blade grown
   * out of its near flank, the cutting edge outward and leaning out past its
   * shoulder to a point, a bevel along the edge, the skin
   * open where the blade leaves it. In episode 116 Mr. 1 explains that he can
   * turn any part of his body into a blade. No banana shapes, which are the
   * real fruit's.
   */
  'dice-dice-fruit': [
    ...kitBody(
      DICE_BODY,
      [120, 132, 144],
      (x, y) => x > 70 || y < BLADE_ROOT.top - 1 || y > BLADE_ROOT.bottom + 1,
    ),
    { d: doubleCurl([81, 96], [11, 10], -16), role: 'soft' },
    { d: doubleCurl([61, 120], [8, 9], 48), role: 'soft' },
    { d: doubleCurl([94, 120], [8, 8], -44), role: 'soft' },
    { d: doubleCurl([79, 145], [9, 8], 7), role: 'soft' },
    ...sprout(DICE_BODY, 6, 'right'),
    {
      d: [
        `M${point(...onRim(DICE_BODY, BLADE_ROOT.bottom, -1))}`,
        `L${point(...onBlade(6, -BLADE_HALF))} L${point(...onBlade(48, -BLADE_HALF))}`,
        `C${point(...onBlade(56, -BLADE_HALF))} ${point(...onBlade(62, 0))}`,
        point(...onBlade(66, BLADE_HALF)),
        `L${point(...onBlade(6, BLADE_HALF))}`,
        `L${point(...onRim(DICE_BODY, BLADE_ROOT.top, -1))}`,
      ].join(' '),
      role: 'accent',
    },
    // The bevel along the cutting edge, and up into the point.
    {
      d: [
        `M${point(...onBlade(8, -2))} L${point(...onBlade(48, -2))}`,
        `C${point(...onBlade(54, -2))} ${point(...onBlade(60, 2))}`,
        point(...onBlade(63, 4.5)),
      ].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit beside its own tunnel: a hole opened in the ground at its foot,
   * the mouth dark, and the earth dug out of it thrown to one side in a
   * lopsided heap, steep at the hole and trailing off, that hides the foot.
   * In episode 113 Chopper tells Usopp that Miss Merry Christmas ate the fruit
   * and can go underground, and her partners use her tunnels. A deliberate
   * exception to the Zoan rule: the claws, first shown in episode 114, and the
   * hybrid are not drawn, so the tunnel is the power.
   */
  'mole-mole-fruit': [
    ...kitBody(MOLE_BODY, [96, 108, 120], (x, y) => y < heightOn(SPOIL, x) - 2),
    ribs(MOLE_BODY),
    { d: doubleCurl([81, 98], [8, 9], 8), role: 'soft' },
    { d: doubleCurl([79, 124], [8, 8], -18), role: 'soft' },
    { d: tipCurl(52, 128, 5), role: 'soft' },
    ...sprout(MOLE_BODY, -4, 'left'),
    {
      d: [
        polyline(
          trace([BURROW.cx, BURROW.cy], [BURROW.rx, BURROW.ry], [0, 360, 24]),
          true,
        ),
        'M38 176 C44 164 56 148 70 142 C78 138 84 142 88 152 C90 158 90 164 90 168',
        'M26 173 L29 169 L34 170 L33 175 Z M16 176 L18 172 L22 174 Z M62 150 L65 146 L69 148 L67 152 Z',
      ].join(' '),
      role: 'accent',
    },
    // The dark of the tunnel.
    {
      d: 'M92 177 L98 170 M100 180 L110 167 M110 182 L122 166 M122 182 L132 168 M132 179 L138 172',
      role: 'ambient',
    },
    // Clods of the heap.
    {
      d: 'M50 170 L52 170 M58 164 L60 164 M68 156 L70 156 M78 150 L80 150 M64 174 L66 174',
      role: 'soft',
    },
    { d: 'M8 178 L38 178 M144 174 L152 174', role: 'ambient' },
  ],

  /**
   * The fruit stabbing out: three long straight spikes driven out of its far
   * shoulder, parallel and of three lengths, the skin open where each leaves.
   * In episode 117 Miss Doublefinger explains her fruit and stabs Nami with
   * spikes grown out of her body. Parallel, so they never read as a blast.
   */
  'spike-spike-fruit': [
    ...kitBody(SPIKE_BODY, [120, 132, 144], (x, y) => {
      for (const { at } of SPIKES) {
        const [bx, by] = onRim(SPIKE_BODY, at, 1)

        if (Math.hypot(x - bx, y - by) < SPIKE_HALF + 1) {
          return false
        }
      }

      return true
    }),
    { d: doubleCurl([75, 95], [10, 10], -10), role: 'soft' },
    { d: doubleCurl([64, 121], [8, 9], 56), role: 'soft' },
    { d: tipCurl(90, 116, -8), role: 'soft' },
    { d: tipCurl(82, 141, 5), role: 'soft' },
    ...sprout(SPIKE_BODY, -4, 'left'),
    { d: SPIKES.map((one) => stab(one)).join(' '), role: 'accent' },
    // The near face of each spike, where it turns from the light.
    {
      d: SPIKES.map(({ at, reach }) => {
        return `M${onSpike(at, 2, SPIKE_HALF * 0.4)} L${onSpike(at, reach * 0.7, 0.6)}`
      }).join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit sunk in its own sand: a dune where the shadow would be, the
   * skin going down into it, and the far shoulder blowing off in streaks and
   * grains. Crocodile turns to sand in episode 106 and the fruit is named in
   * 112.
   */
  'sand-sand-fruit': [
    ...kitBody(
      SAND_BODY,
      [80, 88],
      (x, y) => y < heightOn(DUNE, x) - 2 && !blownOff(x, y),
    ),
    { d: doubleCurl([78, 86], [6, 7], 90), role: 'soft' },
    { d: doubleCurl([79, 109], [7, 8], -12), role: 'soft' },
    { d: tipCurl(67, 124, 5), role: 'soft' },
    ...sprout(SAND_BODY, 4, 'right'),
    {
      d: [
        'M8 186 C22 170 38 144 60 133 C72 128 88 126 100 130 C120 136 138 160 152 186',
        'M112 97 C120 94 130 94 140 88',
        'M114 108 C124 106 136 108 148 102',
        'M112 120 C122 119 130 122 142 120',
        speck(148, 88),
        speck(152, 114),
        speck(136, 128),
      ].join(' '),
      role: 'accent',
    },
    // Ripples the wind left on the dune.
    {
      d: 'M28 178 C40 168 52 160 64 156 M98 154 C112 158 124 168 132 178',
      role: 'soft',
    },
    { d: 'M8 190 C40 193 120 193 152 190', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit on a dachshund's legs: held the long way and low, on four short
   * splayed legs grown out of its underside, the near pair whole and the far
   * pair behind them, the paws planted and turned forward. In episode 113
   * Lassoo, Mr. 4's gun, walks and barks as a dog, and the fruit is named. The
   * long, low body is the breed. Never a head or a tail.
   */
  'dog-dog-fruit-model-dachshund': [
    {
      d: polyline(
        trace(
          [LONG_BODY.cx, LONG_BODY.cy],
          [LONG_BODY.rx, LONG_BODY.ry],
          [0, 360, 48],
        ),
        true,
      ),
    },
    crown(DACHSHUND_BODY),
    // The light along the near end, and the far end turning away.
    { d: polyline(trace([80, 128], [55, 21], [196, 236, 6])), role: 'soft' },
    {
      d: 'M137 124 L131 118 M135 136 L129 130 M124 146 L118 140',
      role: 'ambient',
    },
    { d: doubleCurl([55, 129], [8, 8], -12), role: 'soft' },
    { d: doubleCurl([85, 120], [7, 7], 8), role: 'soft' },
    { d: doubleCurl([102, 140], [9, 8], -12), role: 'soft' },
    { d: tipCurl(71, 143, 6), role: 'soft' },
    ...sprout(DACHSHUND_BODY, 4, 'left'),
    {
      d: [leg(46, -4), leg(110, 5), leg(56, -4, 172), leg(120, 5, 172)].join(
        ' ',
      ),
      role: 'accent',
    },
    { d: 'M20 180 C48 183 112 183 140 180', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit caught in iron: a cuff closed round the gourd's waist, tipped
   * off level, its near face thick with the edge of its top showing, and a
   * second band crossing it over the crown and down to the foot, following
   * the skin round. In episode 130 Hina lets a pirate pass through her and
   * leaves him bound in iron.
   */
  'cage-cage-fruit': [
    { d: outline(CAGE_BODY, (x, y) => !behindCuff(x, y) && !underBand(x, y)) },
    crown(CAGE_BODY, [82, 92]),
    shine(CAGE_BODY),
    hatching(CAGE_BODY, [140, 152, 162]),
    { d: doubleCurl([72, 97], [6, 8], 73), role: 'soft' },
    { d: doubleCurl([71, 144], [6, 7], 54), role: 'soft' },
    ...sprout(CAGE_BODY, -4, 'left'),
    {
      d: [
        cuffArc(CUFF.rx, CUFF.ry, 0),
        cuffArc(CUFF.rx, CUFF.ry, CUFF.tall),
        `M${point(...onCuff(CUFF.rx, 0))} L${point(...onCuff(CUFF.rx, CUFF.tall))}`,
        `M${point(...onCuff(-CUFF.rx, 0))} L${point(...onCuff(-CUFF.rx, CUFF.tall))}`,
        bandEdge(BAND.near),
        bandEdge(BAND.far),
      ].join(' '),
      role: 'accent',
    },
    // The top of the ring, its inner edge seen from above.
    { d: cuffArc(CUFF.rx - CUFF.rim, CUFF.ry - 1.5, -0.5), role: 'soft' },
    // The iron turning away on the far side of the cuff's face, and down the
    // far edge of the band.
    {
      d: [
        ...[12, 17, 22].map((u) => {
          const v = CUFF.ry * Math.sqrt(1 - (u / CUFF.rx) ** 2)

          return `M${point(...onCuff(u, v + 3))} L${point(...onCuff(u - 3, v + CUFF.tall - 2))}`
        }),
        ...[84, 94, 136, 148].map((y) => {
          const half = halfWidth(CAGE_BODY, y)

          return `M${point(80 + (BAND.far - 0.04) * half, y)} L${point(80 + (BAND.near + 0.08) * half, y + 4)}`
        }),
      ].join(' '),
      role: 'ambient',
    },
    shadowUnder(1),
  ],

  /** Two open hands grow from the left waist; the ribs stay on the far side. */
  'flower-flower-fruit': [
    ...kitBody(
      FLOWER_BODY,
      [98, 118, 139],
      (x, y) => x > 80 || y < 111 || y > 132,
    ),
    ribs(FLOWER_BODY, 154, [1]),
    { d: tipCurl(81, 96, 10), role: 'soft' },
    { d: tipCurl(62, 116, -8), role: 'soft' },
    { d: tipCurl(89, 121, 10), role: 'soft' },
    { d: tipCurl(70, 141, 9), role: 'soft' },
    { d: tipCurl(88, 146, -6), role: 'soft' },
    {
      d: 'M25 67 C12 47 31 44 31 55 C41 48 44 64 25 67 Z M121 66 C124 48 142 44 137 57 C149 60 135 70 121 66 Z M125 150 C143 148 149 165 137 161 C137 174 124 166 125 150 Z M44 172 C30 181 22 169 30 166 C28 157 40 159 44 172 Z M23 103 L34 117 M23 135 L34 127',
      role: 'soft',
    },
    ...sprout(FLOWER_BODY, 4, 'right'),
    {
      d: 'M39 112 L27 96 L22 82 L17 74 L14 76 L18 87 L12 79 L9 82 L15 92 L8 87 L6 90 L14 100 L23 104 L36 122 M36 122 L24 133 L14 135 L7 140 L8 144 L18 141 L9 148 L11 152 L22 146 L16 155 L20 157 L30 146 L33 137 L39 131',
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The stalk wound into a spring, as Bellamy's legs are when he bounds off a
   * roof and across Mock Town in episode 151. The coil is seen a little from
   * above, so every turn is an ellipse and the near half of each crosses the
   * far one.
   */
  'spring-spring-fruit': [
    { d: outline(SPRING_BODY) },
    crown(SPRING_BODY),
    shine(SPRING_BODY),
    hatching(SPRING_BODY, [140, 152, 162]),
    waist(SPRING_BODY, 118),
    { d: doubleCurl([80, 104], [9, 9], -8), role: 'soft' },
    { d: doubleCurl([77, 141], [9, 8], 10), role: 'soft' },
    { d: tipCurl(76, 158, 5), role: 'soft' },
    {
      d: polyline(
        Array.from({ length: COIL.steps + 1 }, (_unused, at) => {
          const along = at / COIL.steps
          const angle = along * COIL.turns * 2 * Math.PI

          return point(
            80 + COIL.rx * Math.sin(angle),
            crownY(SPRING_BODY)
              + 6
              - along * COIL.height
              + COIL.ry * Math.cos(angle),
          )
        }),
      ),
      role: 'accent',
    },
    {
      // The leaf, still on the end of the coil.
      d: leafPath(
        'right',
        { baseY: crownY(SPRING_BODY) + 18 - COIL.height, lean: 0, rise: 20 },
        4,
      ),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit on a horse's forelegs, mid-step: the foot of the fruit parts
   * into two legs, one planted with its hoof flat and toe forward, the other
   * raised, its knee bent forward and its hoof tucked back clear of the
   * ground. In episode 153 Gan Fall shows the crew that Pierre ate the fruit
   * and can turn into a Pegasus, and they find it ordinary. A pair of legs is
   * a horse; one was a boot. No wings, which are the falcon's, no mane, never
   * a head.
   */
  'horse-horse-fruit': [
    ...kitBody(HORSE_BODY, [92, 102, 112], (_x, y) => y < FORELEGS + 0.5),
    { d: doubleCurl([78, 76], [6, 8], 87), role: 'soft' },
    { d: doubleCurl([78, 102], [8, 8], 8), role: 'soft' },
    ...sprout(HORSE_BODY, 4, 'left'),
    {
      // The raised leg first, its knee bent forward and its hoof clear of the
      // ground; then the chest between the legs; then the planted leg.
      d: [
        `M${point(...onRim(HORSE_BODY, FORELEGS, -1))}`,
        'C52 128 46 134 44 140 C43 144 44 147 47 149',
        'L57 156 C59 157 60 158 61 160',
        'L63 167 L71 162 L67 155',
        'C64 154 61 152 58 150 L55 147',
        'C54 143 58 136 70 132',
        'C74 130 82 130 86 132',
        'C86 140 87 146 88 150 C87 154 89 156 89 160',
        'C89 163 87 166 84 168',
        'L80 177 L99 177 L97 168',
        `C98 165 97 162 96 160 C96 156 97 152 98 150 C99 144 101 132 ${point(...onRim(HORSE_BODY, FORELEGS, 1))}`,
      ].join(' '),
      role: 'accent',
    },
    // The coronets, where the hooves start.
    {
      d: 'M61 160 C63 159 65 157 67 155 M84 168 C88 169 93 169 97 168',
      role: 'soft',
    },
    // The horn of the hooves.
    { d: 'M65 164 L67 159 M84 176 L88 170 M91 176 L95 170', role: 'ambient' },
    shadowUnder(1),
  ],

  /** A single bolt leaves the near shoulder, clear of the foot. */
  'rumble-rumble-fruit': [
    ...kitBody(
      RUMBLE_BODY,
      [106, 128, 147],
      (x, y) => x > 80 || y < 84 || y > 107,
    ),
    { d: doubleCurl([85, 99], [10, 10], 14), role: 'soft' },
    { d: doubleCurl([63, 125], [8, 9], 66), role: 'soft' },
    { d: doubleCurl([94, 128], [9, 10], -38), role: 'soft' },
    { d: tipCurl(84, 152, 5), role: 'soft' },
    {
      d: 'M32 118 L17 126 L28 128 L12 149 L34 129 M116 91 L139 62 L134 84 L151 78 L126 111 M124 138 L146 151 M128 135 L139 139',
      role: 'soft',
    },
    ...sprout(RUMBLE_BODY, 5, 'right'),
    {
      d: 'M57 99 L22 71 L38 68 L15 28 L61 69 L46 73 Z M33 97 L17 93 M60 51 L52 32 M115 149 L128 161 L119 161 L137 182 L104 160',
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit struck by a beam: a wide beam in from the upper left, specked
   * with the particles it carries, landing on the near shoulder with the
   * outline open where it lands, and the shoulder below it drawn twice more
   * behind itself, fading. In episode 210 Foxy fires the beam at the Barrel
   * Tiger to slow it in the race, and explains that he gives off particles
   * that slow down what they hit. No cannonball and no mirror.
   */
  'slow-slow-fruit': [
    ...kitBody(
      SLOW_BODY,
      [104, 116, 128],
      (x, y) => x > 54 || y < 80 || y > 100,
    ),
    ribs(SLOW_BODY),
    { d: doubleCurl([81, 96], [8, 9], 14), role: 'soft' },
    { d: doubleCurl([78, 121], [9, 10], -18), role: 'soft' },
    { d: doubleCurl([80, 146], [7, 7], 4), role: 'soft' },
    { d: tipCurl(50, 122, 5), role: 'soft' },
    ...sprout(SLOW_BODY, 6, 'right'),
    // The beam, both edges ending on the rim, and the particles it carries.
    {
      d: [
        'M19.9 45.4 L51 82 M8.9 61.4 L40 98',
        speck(17.6, 63.3),
        speck(31.4, 67.3),
        speck(33.9, 80.9),
        speck(44.7, 84.4),
      ].join(' '),
      role: 'accent',
    },
    // The struck shoulder, twice, lagging behind where it was.
    { d: lagging(6), role: 'ambient' },
    { d: lagging(12), role: 'ambient', dashed: true },
    shadowUnder(1),
  ],

  /**
   * The fruit frozen into the ground: a cluster of ice shards where the shadow
   * would be, broken off at angles, and the foot of the fruit locked in it. In
   * episode 227 whatever Aokiji touches freezes over, the sea and Robin with
   * it, and the frozen sea stands up in points like these.
   */
  'ice-ice-fruit': [
    { d: outline(ICE_BODY, (x, y) => y < heightOn(SHARDS, x) - 2) },
    crown(ICE_BODY),
    shine(ICE_BODY),
    hatching(ICE_BODY, [80, 92, 104]),
    { d: doubleCurl([65, 84], [9, 9], -18), role: 'soft' },
    { d: doubleCurl([96, 84], [8, 8], 35), role: 'soft' },
    { d: doubleCurl([72, 103], [6, 5], 5), role: 'soft' },
    { d: tipCurl(99, 114, -6), role: 'soft' },
    ...sprout(ICE_BODY, -4, 'left'),
    {
      d: polyline(
        SHARDS.map(([x, y]) => point(x, y)),
        true,
      ),
      role: 'accent',
    },
    // The faces of the shards, where the ice turns.
    {
      d: [
        'M30 130 L34 154 L28 176',
        'M56 112 L60 146 L52 174',
        'M88 106 L84 144 L92 174',
        'M124 114 L118 148 L124 176',
      ].join(' '),
      role: 'soft',
    },
    { d: 'M20 186 C50 189 110 189 140 186', role: 'ambient', dashed: true },
  ],

  /**
   * The real fruit, beside Kaku's in episode 271: a melon held the long way,
   * its rind in segments under a skin of curls, a tendril for a stalk, the
   * light on its near shoulder and the far side hatched.
   */
  'bubble-bubble-fruit': [
    {
      d: polyline(
        Array.from({ length: 49 }, (_unused, at) => eggAt(-90 + at * 7.5)),
        true,
      ),
    },
    {
      d: [-0.7, 0.42]
        .map((side) => {
          return polyline(
            Array.from({ length: 13 }, (_unused, at) =>
              eggAt(-90 + at * 15, side),
            ),
          )
        })
        .join(' '),
      role: 'soft',
    },
    {
      d: [
        doubleCurl([77, 89], [7, 8], 82),
        doubleCurl([74, 117], [8, 9], -7),
        doubleCurl([75, 143], [7, 8], 29),
        tipCurl(108, 116, -7),
      ].join(' '),
      role: 'accent',
    },
    { d: 'M80 62 C79 54 80 46 88 42 C96 38 104 40 104 46 C104 52 96 52 96 47' },
    // The light on the near shoulder, between the rim and the first segment.
    { d: polyline(trace([80, 114], [36, 46], [196, 228, 6])), role: 'soft' },
    // The far side turning away, between the last segment and the rim.
    {
      d: 'M118 111 L112 105 M118 128 L112 122 M112 146 L106 140',
      role: 'ambient',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a leopard's claws: three curved, hooked claws out of a
   * short stub grown from its lower side. In chapter 349 (episode 246) Lucci,
   * in his half-leopard form, names his fruit and, with sharp nails, pierces
   * Luffy.
   * Claws only, never a foreleg, a pad or a rosette, and curved, never
   * straight, so they are never the spike fruit's spikes.
   */
  'cat-cat-fruit-model-leopard': [
    ...kitBody(LEOPARD_BODY, [100, 112, 124]),
    { d: doubleCurl([62, 97], [8, 8], -27), role: 'soft' },
    { d: doubleCurl([96, 97], [8, 8], 27), role: 'soft' },
    { d: doubleCurl([80, 119], [11, 10], 12), role: 'soft' },
    { d: doubleCurl([80, 140], [7, 6], -6), role: 'soft' },
    ...sprout(LEOPARD_BODY, 4, 'right'),
    { d: limbOutline(STUB, 8) },
    { d: CLAW_LINES.map((line) => claw(line)).join(' '), role: 'accent' },
    shadowUnder(1),
  ],

  /**
   * The fruit with a wolf's tail: one large, bushy tail grown out of its lower
   * side, sweeping out and up past the far shoulder with the tip curled over,
   * three notches of fur on each edge and the fur parted down its middle. In
   * episode 286 Jabra transforms and names his fruit, and the wiki gives his
   * half-wolf form an unusually large tail. The tail and nothing else, never
   * the snout or the head.
   */
  'dog-dog-fruit-model-wolf': [
    ...kitBody(WOLF_BODY, [84, 96, 108]),
    { d: doubleCurl([80, 91], [11, 10], -7), role: 'soft' },
    { d: doubleCurl([60, 116], [8, 10], 38), role: 'soft' },
    { d: doubleCurl([93, 117], [10, 10], -35), role: 'soft' },
    { d: doubleCurl([81, 143], [11, 9], 5), role: 'soft' },
    ...sprout(WOLF_BODY, -4, 'left'),
    {
      d: limbOutline(TAIL, 32, (step, way) => {
        if (way > 0) {
          return FUR.outer.includes(step) ? 0.62 : 1
        }

        return FUR.inner.includes(step) ? 0.62 : 1
      }),
      role: 'accent',
    },
    // The fur down the middle of the plume, where it parts.
    {
      d: polyline(
        Array.from({ length: 9 }, (_unused, at) =>
          point(...onLimb(TAIL, 0.2 + at * 0.06, 2)),
        ),
      ),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a door in it: a square door cut into its near side, the
   * outline and skin open along it, the panel swung wide out on its hinge,
   * and the dark inside of the fruit showing. In episode 242 Blueno makes a
   * door in a wall into Iceburg's room and names the fruit. Square, with no
   * arch and nothing coming out of it, so it is never the castle fruit's
   * doorway.
   */
  'door-door-fruit': [
    ...kitBody(
      DOOR_BODY,
      [120, 132, 144],
      (x, y) => x > 56 || y < 97 || y > 142,
    ),
    { d: doubleCurl([80, 86], [10, 8], 0), role: 'soft' },
    { d: doubleCurl([101, 111], [8, 8], 68), role: 'soft' },
    { d: doubleCurl([83, 149], [8, 6], 4), role: 'soft' },
    ...sprout(DOOR_BODY, 6, 'right'),
    // The doorway cut in the skin.
    { d: 'M54 96 L76 96 L76 140 L54 140 Z' },
    // The panel, swung out on its hinge.
    { d: 'M54 96 L34 102 L34 146 L54 140 Z', role: 'accent' },
    // The dark inside.
    {
      d: [
        'M58 104 L64 98 M58 114 L72 100 M58 124 L74 108',
        'M58 134 L74 118 M64 138 L74 128',
      ].join(' '),
      role: 'ambient',
    },
    shadowUnder(1),
  ],

  /**
   * The real fruit, handed to Kaku in episode 271: a bunch of fingers like
   * bananas under a skin of curls, held together at the crown by its stalk,
   * the light down the near finger and the far fingers hatched.
   */
  'ox-ox-fruit-model-giraffe': [
    {
      // Four fingers, each down to its tip and back up to the notch between it
      // and the next, the last one turned out to the right.
      d: [
        'M52 74 C38 96 28 124 32 146 C35 162 52 164 56 150 C58 144 59 140 60 136',
        'C64 150 68 162 80 164 C92 166 96 152 92 140',
        'C100 152 108 158 118 156 C130 154 130 140 120 132',
        'C130 134 140 128 140 118 C140 106 124 98 112 92',
        'C100 86 86 74 76 72 C70 68 58 68 52 74 Z',
      ].join(' '),
    },
    {
      d: [
        'M60 72 C58 96 58 118 60 136',
        'M66 72 C76 96 86 120 92 140',
        'M72 72 C90 92 108 112 120 132',
      ].join(' '),
      role: 'soft',
    },
    {
      d: [
        doubleCurl([47, 128], [9, 6], 97),
        doubleCurl([69, 110], [8, 6], 78),
        doubleCurl([77, 143], [7, 7], 81),
        doubleCurl([89, 111], [7, 5], 60),
        doubleCurl([104, 138], [7, 5], 62),
        doubleCurl([118, 111], [7, 5], 42),
      ].join(' '),
      role: 'accent',
    },
    {
      d: [
        'M50 74 C56 80 76 80 80 74',
        'M64 70 C64 60 62 52 56 46 C50 40 40 42 40 50 C40 56 48 57 49 51',
      ].join(' '),
    },
    // The light down the near finger.
    { d: 'M48 88 C45 96 43 104 42 112', role: 'soft' },
    // The far fingers turning away.
    {
      d: 'M121 151 L116 146 M123 142 L118 137 M132 124 L128 120',
      role: 'ambient',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with an elephant's trunk: one thick trunk grown out of its far
   * shoulder, widest at the root, standing clear of the fruit as it hangs,
   * three creases across it and the tip curled up. In episode 285 (chapter
   * 400 p.6) Spandam calls Funkfreed, an elephant, which turns into a sword,
   * and he tells Robin the sword was given the fruit. The trunk and nothing
   * else, never ears, tusks or the head, and no blade: the trunk melding into
   * the blade is the hybrid form, which comes later.
   */
  'elephant-elephant-fruit': [
    ...kitBody(ELEPHANT_BODY, [140, 150, 160]),
    { d: doubleCurl([79, 102], [6, 8], 87), role: 'soft' },
    { d: doubleCurl([78, 128], [7, 8], -7), role: 'soft' },
    { d: tipCurl(75, 147, 6), role: 'soft' },
    ...sprout(ELEPHANT_BODY, -4, 'left'),
    { d: limbOutline(TRUNK, 24), role: 'accent' },
    // The creases across it.
    {
      d: [0.42, 0.54, 0.66]
        .map((along) => acrossLimb(TRUNK, along, 0.75))
        .join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit its soul comes back to: one soft wisp of soul diving nose first
   * into the dimple at its crown, beside the stalk, the rim of the dimple open
   * where it goes in, and below a clean line round its middle the skin is
   * gone to bare bones, a cage of curved ribs on a spine. Brook first appears
   * as a living skeleton in episode 337, and in episode 338 (chapter 443
   * p.6-7) he tells the crew he ate the fruit, and that after he died his
   * soul came back from the underworld and looked for his body. A wisp,
   * never a flame or a ghost: no point, no dome and no face, and no skull.
   */
  'revive-revive-fruit': [
    ...kitBody(REVIVE_BODY, [104, 114]).with(1, crown(REVIVE_BODY, [80, 101])),
    { d: doubleCurl([63, 96], [9, 9], -17), role: 'soft' },
    { d: doubleCurl([96, 97], [9, 9], 24), role: 'soft' },
    { d: doubleCurl([80, 115], [8, 6], 0), role: 'soft' },
    ...sprout(REVIVE_BODY, -4, 'left'),
    { d: limbOutline(WISP, 36), role: 'accent' },
    // Where the skin stops: a clean line round the middle, seen from above.
    {
      d: [
        `M${point(...onRim(REVIVE_BODY, REVIVE_BONES, -1))}`,
        `C${point(56, REVIVE_BONES + 9)} ${point(104, REVIVE_BONES + 9)}`,
        point(...onRim(REVIVE_BODY, REVIVE_BONES, 1)),
      ].join(' '),
    },
    // The ribs, out from the spine either side and curving down round the
    // shape the fruit had, and the spine down to its point.
    {
      d: REVIBS.flatMap((y) => {
        return [-1, 1].map((way) => {
          const reach = halfWidth(REVIVE_BODY, y) - 7

          return [
            `M${point(80 + way * 2, y - 2)}`,
            `C${point(80 + way * 0.7 * reach, y - 4)} ${point(80 + way * reach, y)}`,
            point(80 + way * (reach - 4), y + 10),
          ].join(' ')
        })
      }).join(' '),
    },
    { d: `M${point(80, REVIVE_BONES + 7)} L${point(80, REVIVE_BODY.cy + 44)}` },
    shadowUnder(1),
  ],

  /**
   * The fruit a ghost passes through: a plain ghost, a dome over a scalloped
   * hem, half out through its far side and its hem still inside, the outline
   * open where it crosses. In episode 342 ghosts pass through Luffy's net and
   * through Franky, Luffy and Zoro, who sink into despair; in episode 356
   * Perona explains her fruit to the crew. No eyes, no mouth and no tongue.
   */
  'hollow-hollow-fruit': [
    ...kitBody(HOLLOW_BODY, [130, 142, 152], (x, y) => !underGhost(x, y)),
    { d: doubleCurl([72, 106], [10, 10], -14), role: 'soft' },
    { d: doubleCurl([62, 134], [8, 9], 48), role: 'soft' },
    { d: doubleCurl([94, 134], [8, 9], -40), role: 'soft' },
    { d: tipCurl(81, 154, -5), role: 'soft' },
    ...sprout(HOLLOW_BODY, -4, 'left'),
    { d: ghost(), role: 'accent' },
    shadowUnder(1),
  ],

  /**
   * The fruit gone invisible below its middle: the top half whole, and below
   * a clean line across it nothing at all, only two footprints on the ground
   * where it stands. In episode 339 something unseen holds the crew on their
   * ship; in episode 359 Sanji names the fruit Absalom ate, and Absalom's
   * footsteps give him away. No shadow and no fading.
   */
  'clear-clear-fruit': [
    ...kitBody(CLEAR_BODY, [84, 96], (_x, y) => y < CLEAR_LINE),
    ribs(CLEAR_BODY, CLEAR_LINE - 2),
    { d: doubleCurl([80, 88], [7, 9], 8), role: 'soft' },
    { d: doubleCurl([80, 105], [6, 6], -6), role: 'soft' },
    ...sprout(CLEAR_BODY, 4, 'right'),
    {
      d: [
        `M${point(...onRim(CLEAR_BODY, CLEAR_LINE, -1))}`,
        `C${point(60, CLEAR_LINE + 7)}`,
        point(100, CLEAR_LINE + 7),
        point(...onRim(CLEAR_BODY, CLEAR_LINE, 1)),
        footprint([52, 180], [64, 160]),
        footprint([86, 188], [98, 168]),
      ].join(' '),
      role: 'accent',
    },
  ],

  /**
   * The fruit with its shadow cut off: its shadow on the ground, cut free at
   * the foot with a wide gap left, and the cut end curled up off the ground.
   * In episode 349 Moria picks Luffy's shadow up off the floor and cuts it
   * from his body with a giant pair of scissors, and Brook explains that the
   * fruit takes shadows and puts them into other bodies. No scissors, and no
   * second fruit.
   */
  'shadow-shadow-fruit': [
    ...kitBody(SHADOW_BODY, [86, 98, 110, 122]),
    { d: doubleCurl([79, 81], [10, 9], -14), role: 'soft' },
    { d: doubleCurl([62, 105], [9, 10], 38), role: 'soft' },
    { d: doubleCurl([94, 105], [9, 9], -44), role: 'soft' },
    { d: doubleCurl([79, 130], [10, 9], 4), role: 'soft' },
    ...sprout(SHADOW_BODY, 4, 'right'),
    {
      d: [
        'M70 164 C90 158 118 158 132 163 C144 167 144 176 132 179',
        'C116 184 88 184 72 180 C62 177 58 168 62 161',
        'C65 156 72 156 72 161 C72 164 68 165 67 162',
      ].join(' '),
      role: 'accent',
    },
    // The shadow is dark.
    {
      d: [
        'M80 179 L88 166 M92 180 L100 165 M104 180 L112 165',
        'M116 179 L124 165 M128 176 L134 167',
      ].join(' '),
      role: 'ambient',
    },
  ],

  /**
   * A paw pressed into the fruit, its four toe pads in a slanted arc beside
   * the palm pad. In episode 376, chapter 484, Kuma names the fruit and
   * repels Zoro's attacks and the air with the pads on his hands.
   */
  'paw-paw-fruit': [
    ...kitBody(PAW_BODY, [78, 88], (x, y) => x < 80 || y < 102 || y > 150),
    { d: doubleCurl([79, 94], [8, 8], 8), role: 'soft' },
    { d: doubleCurl([65, 126], [6, 7], 104), role: 'soft' },
    { d: tipCurl(76, 146, 7), role: 'soft' },
    {
      d: 'M106 89 C137 72 153 124 134 146 M120 81 C132 82 143 90 148 101 M126 151 C120 156 112 158 104 157 M48 94 L34 88 M46 102 L21 98 M38 116 L25 119',
      role: 'soft',
    },
    ...sprout(PAW_BODY, -4, 'left'),
    {
      d: [
        ring(91, 120, 5),
        ring(98, 107, 5),
        ring(112, 104, 5),
        ring(124, 113, 5),
        'M101 130 C105 124 116 123 120 129',
        'C125 135 121 145 114 145 C108 145 98 138 101 130 Z',
      ].join(' '),
      role: 'accent',
    },
    {
      d: [
        `M${point(...onRim(PAW_BODY, 102, 1))}`,
        'C89 104 80 112 80 124 C80 139 91 149',
        point(...onRim(PAW_BODY, 150, 1)),
      ].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit sunk in its own light: where its shadow would be, a burst of
   * short ruler-straight rays fans out round its foot, the outline stopping
   * where it goes in, and two streaks run off its near side back to the left.
   * In episode 400 (chapter 506) Kizaru leaps off a cannonball he rode in
   * on, in 401 he kicks at the speed of light, and in 404 (chapter 511 p.17)
   * he names his fruit a Logia and the light it makes him.
   */
  'glint-glint-fruit': [
    ...kitBody(GLINT_BODY, [124, 136], (_x, y) => y < GLINT_SUNK),
    { d: doubleCurl([80, 96], [6, 7], 85), role: 'soft' },
    { d: doubleCurl([78, 120], [6, 7], -9), role: 'soft' },
    { d: doubleCurl([78, 141], [8, 7], 5), role: 'soft' },
    ...sprout(GLINT_BODY, 4, 'right'),
    // Where the fruit goes into the light.
    {
      d: [
        `M${point(...onRim(GLINT_BODY, GLINT_SUNK, -1))}`,
        `C${point(60, GLINT_SUNK + 8)} ${point(100, GLINT_SUNK + 8)}`,
        point(...onRim(GLINT_BODY, GLINT_SUNK, 1)),
      ].join(' '),
      role: 'soft',
    },
    {
      d: [
        ...GLINT_RAYS.map((degrees) => {
          const [dx, dy] = [
            Math.cos(degrees * DEGREES),
            Math.sin(degrees * DEGREES),
          ]

          return `M${point(80 + 50 * dx, GLINT_SUNK + 6 + 13 * dy)} L${point(80 + 72 * dx, GLINT_SUNK + 6 + 22 * dy)}`
        }),
        ...[104, 120].map((y, at) => {
          const x = onRim(GLINT_BODY, y, -1)[0] - 6
          const reach = 32 - 6 * at

          return `M${point(x, y)} L${point(x - reach, y - reach * 0.28)}`
        }),
      ].join(' '),
      role: 'accent',
    },
  ],

  /**
   * The fruit standing on an allosaurus's hind foot: one thick leg grown out
   * of its foot, planted on clawed toes, and a long bare tail out of
   * its far side, held off the ground as a counterweight. Drake's allosaurus
   * is already seen in episode 402 (chapter 509), before Law names it at
   * episode 923 (chapter 929). The tail is bare: the spines along it are
   * first drawn in chapter 944, after the record opens. No head, no jaw.
   */
  'dragon-dragon-fruit-ancient-model-allosaurus': [
    ...kitBody(
      ALLOSAURUS_BODY,
      [90, 102, 118],
      (x, y) => (x < 80 || y < 124 || y > 150) && (x < 62 || x > 96 || y < 150),
    ),
    { d: doubleCurl([79, 93], [8, 8], 7), role: 'soft' },
    { d: doubleCurl([79, 117], [7, 8], -13), role: 'soft' },
    { d: tipCurl(69, 138, 7), role: 'soft' },
    ...sprout(ALLOSAURUS_BODY, -4, 'left'),
    {
      d: [limbOutline(ALLOSAURUS_TAIL, 20), ALLOSAURUS_FOOT].join(' '),
      role: 'accent',
    },
    // The scales along the underside of the tail, and the knee.
    { d: 'M112 147 C126 151 140 142 150 126', role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit struck by a heart: a heart-shaped beam flies in from above its
   * near shoulder, and below a seam slanting down across the fruit the skin
   * stops and the stone is plain and whole, cut in flat faces. In episode 410
   * (chapter 516 p.17-18) Hancock makes a heart with her hands and fires it
   * at Momonga's Marines, who turn to stone, and in 415 (chapter 521) she
   * tells Luffy how she came to eat the fruit. The heart is the beam's own
   * shape, drawn as a symbol.
   */
  'love-love-fruit': [
    { d: outline(LOVE_BODY, (x, y) => y < heightOn(STONE_SEAM, x) - 1) },
    crown(LOVE_BODY),
    shine(LOVE_BODY),
    hatching(LOVE_BODY, [112, 122, 132]),
    { d: doubleCurl([78, 98], [10, 10], -12), role: 'soft' },
    { d: tipCurl(96, 117, -7), role: 'soft' },
    { d: tipCurl(63, 110, 5), role: 'soft' },
    ...sprout(LOVE_BODY, 4, 'right'),
    { d: polyline(STONE_SEAM.map(([x, y]) => point(x, y))) },
    // The stone, cut in flat faces down to the point.
    { d: polyline(STONE_FACES.map(([x, y]) => point(x, y))) },
    {
      d: [
        beamHeart(34, 62, 13),
        'M10 28 L24 48 M20 22 L32 42 M28 34 L34 44',
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with an anaconda's tail: one thick tail grown out of its foot,
   * wrapped once round the waist, its tapering tip tucked back against the
   * far side. In episode 413 Sandersonia, in her half-snake form, catches
   * Luffy with her tail and slams him. The tail and nothing else, never a
   * head.
   */
  'snake-snake-fruit-model-anaconda': [
    ...kitBody(ANACONDA_BODY, [132, 144, 154], (x, y) =>
      x < 80 ? y < 90 || y > 108 : y < 88 || y > 102,
    ),
    { d: tipCurl(80, 84, 5), role: 'soft' },
    { d: doubleCurl([78, 126], [9, 9], -13), role: 'soft' },
    { d: tipCurl(80, 146, -7), role: 'soft' },
    ...sprout(ANACONDA_BODY, 4, 'right'),
    ...snakeTail(COIL_TAIL, [0.22, 0.42, 0.62]),
    shadowUnder(1),
  ],

  /**
   * The fruit with a king cobra's tail: a tail grown out of its foot and
   * raised beside it in one stiff S, its hard point levelled at the shoulder
   * like a spear about to stab. In episode 413 Marigold, in her half-snake
   * form, stabs at Luffy with her tail. No hood and no head.
   */
  'snake-snake-fruit-model-king-cobra': [
    ...kitBody(COBRA_BODY, [112, 124, 136]),
    { d: doubleCurl([80, 96], [10, 10], -13), role: 'soft' },
    { d: doubleCurl([62, 121], [8, 9], 58), role: 'soft' },
    { d: doubleCurl([93, 118], [8, 9], -47), role: 'soft' },
    { d: doubleCurl([79, 144], [10, 8], 8), role: 'soft' },
    ...sprout(COBRA_BODY, -4, 'left'),
    ...snakeTail(STRIKE_TAIL, [0.2, 0.36, 0.52]),
    shadowUnder(1),
  ],

  /**
   * The fruit breathing poison: a small gap open in the near shoulder of its
   * upper bulb, and out of it a plume that leaves level, wavers, and curls
   * up into a loose knot above the shoulder. No drops. In episode 425 Magellan,
   * who ate the fruit, knocks Hannyabal down with his poison breath.
   */
  'venom-venom-fruit': [
    ...kitBody(
      VENOM_BODY,
      [146, 156, 164],
      (x, y) => x > 70 || y < BREATH.top || y > BREATH.bottom,
    ),
    waist(VENOM_BODY, 122),
    { d: doubleCurl([80, 103], [9, 10], -8), role: 'soft' },
    { d: doubleCurl([75, 143], [10, 8], -20), role: 'soft' },
    { d: tipCurl(86, 157, -5), role: 'soft' },
    ...sprout(VENOM_BODY, 4, 'right'),
    {
      d: [
        `M${point(onRim(VENOM_BODY, 88, -1)[0] + 2, 88)}`,
        'C46 88 38 84 34 76 C30 66 36 58 30 48 C26 40 30 30 40 28',
        'C50 26 56 34 50 40 C46 44 40 40 42 36',
        `M${point(onRim(VENOM_BODY, 95, -1)[0] + 2, 95)}`,
        'C44 96 30 94 22 84 C14 74 22 62 16 52 C12 44 16 36 24 32',
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit being injected: a plain hollow needle driven in at a slant
   * into its shoulder, the outline cut where it enters. In episode 439
   * Ivankov injects a prisoner with hormones and turns him into a woman, and
   * in 440 he says his fruit alters a body's hormones. The needle and
   * nothing else, no finger and no hand.
   */
  'horm-horm-fruit': [
    ...kitBody(
      HORM_BODY,
      [130, 142, 154],
      (x, y) => Math.hypot(x - NEEDLE.at[0], y - NEEDLE.at[1]) > 4,
    ),
    { d: doubleCurl([79, 102], [6, 8], 84), role: 'soft' },
    { d: doubleCurl([78, 128], [8, 9], 19), role: 'soft' },
    { d: tipCurl(78, 149, 7), role: 'soft' },
    ...sprout(HORM_BODY, -4, 'left'),
    {
      d: [
        polyline(
          [
            [44, 1.4],
            [-5, 1.4],
            [-1, -1.4],
            [44, -1.4],
          ].map(([u = 0, v = 0]) => point(...onNeedle(u, v))),
        ),
        polyline(
          [
            [44, 3.5],
            [44, -3.5],
            [56, -4.5],
            [56, 4.5],
          ].map(([u = 0, v = 0]) => point(...onNeedle(u, v))),
          true,
        ),
        polyline(
          [
            [56, 7],
            [56, -7],
            [59, -7],
            [59, 7],
          ].map(([u = 0, v = 0]) => point(...onNeedle(u, v))),
          true,
        ),
      ].join(' '),
      role: 'accent',
    },
    // The skin drawn in about the point.
    {
      d: [
        polyline([onNeedle(2, 6), onNeedle(-2, 8)].map((at) => point(...at))),
        polyline([onNeedle(2, -6), onNeedle(-2, -8)].map((at) => point(...at))),
      ].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit cut like paper: two scissor blades, open, close on its far
   * shoulder, and the segment there has been cut free along the rib and
   * peeled away like a strip of paper, turning over once, the cut face of the
   * skin showing along the rib and the outline open where the strip came
   * away. In episode 442 (chapter 540) Inazuma turns his hands into scissors
   * and cuts the stone floor of Level 6 as if it were paper. The blades
   * only, no handles and no hand.
   */
  'snip-snip-fruit': [
    {
      d: outline(
        SNIP_BODY,
        (x, y) => x < 80 + 0.5 * halfWidth(SNIP_BODY, y) || y > SNIP_HINGE,
      ),
    },
    crown(SNIP_BODY),
    shine(SNIP_BODY),
    { d: snipCut() },
    { d: snipCut(5), role: 'soft' },
    ribs(SNIP_BODY, undefined, [-1]),
    { d: doubleCurl([79, 96], [6, 8], 85), role: 'soft' },
    { d: doubleCurl([78, 121], [7, 9], -16), role: 'soft' },
    { d: tipCurl(79, 143, 6), role: 'soft' },
    ...sprout(SNIP_BODY, -4, 'left'),
    { d: limbOutline(STRIP, 28) },
    {
      d: [
        'M152 40 C134 41 112 51 92 66 C112 60 130 55 147 51',
        'M146 34 C141 49 126 66 108 86 C125 75 139 62 153 47',
        ring(145, 45, 2.5),
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a phoenix's wings: two wings out of its shoulders, swept up
   * and out, their trailing edges breaking into hooked tongues of flame where
   * feathers would be. In episode 463 and chapter 554 Marco, in his phoenix
   * form and wrapped in blue flame, takes Kizaru's light with no wound left. The
   * wings and nothing else, never the head.
   */
  'bird-bird-fruit-model-phoenix': [
    ...kitBody(PHOENIX_BODY, [122, 134, 146]),
    { d: doubleCurl([79, 104], [10, 10], -5), role: 'soft' },
    { d: doubleCurl([60, 127], [8, 9], 38), role: 'soft' },
    { d: doubleCurl([94, 126], [9, 10], -28), role: 'soft' },
    { d: doubleCurl([79, 150], [8, 7], 0), role: 'soft' },
    ...sprout(PHOENIX_BODY, 0, 'right'),
    {
      d: [-1, 1].map((way) => grown(PHOENIX_BODY, way, FLAME_WING)).join(' '),
      role: 'accent',
    },
    {
      d: [
        `M${point(80 - 46, 100)} L${point(80 - 62, 52)}`,
        `M${point(80 + 46, 100)} L${point(80 + 62, 52)}`,
      ].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit turned half to diamond: on the near half the outline runs in
   * straight cuts, and the rib straightens into facet edges that meet at a
   * flat table on the shoulder. In episode 463 Jozu turns his body to diamond
   * and blocks Mihawk's slash.
   */
  'sparkle-sparkle-fruit': [
    { d: outline(SPARKLE_BODY, (x) => x >= 80) },
    crown(SPARKLE_BODY),
    hatching(SPARKLE_BODY, [104, 116, 128]),
    ribs(SPARKLE_BODY, undefined, [1]),
    { d: doubleCurl([87, 101], [6, 8], 75), role: 'soft' },
    { d: doubleCurl([89, 129], [6, 7], -32), role: 'soft' },
    { d: tipCurl(83, 149, 6), role: 'soft' },
    ...sprout(SPARKLE_BODY, 6, 'right'),
    {
      d: [
        polyline(GIRDLE.map(([x, y]) => point(x, y))),
        polyline(
          TABLE.map(([x, y]) => point(x, y)),
          true,
        ),
        'M52 90 L42 92 M64 82 L58 76 M64 82 L80 70 M72 94 L80 116',
        'M60 102 L36 114 M60 102 L80 116 L66 160 M80 116 L39 136',
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit hung out as laundry: below a crease at the waist it has gone
   * flat and limp as cloth, narrower than the skin at the crease, hanging
   * askew to an uneven hem with one corner folded over and a wrinkle across
   * it, and a clothes-line runs out either side of the crease it hangs from.
   * In episode 465 (chapter 556) Tsuru turns the pirates who attack her into
   * laundry, washed and hung out to dry. No clothes peg and no twist: the
   * wiki gives neither.
   */
  'wash-wash-fruit': [
    { d: outline(WASH_BODY, (_x, y) => y < WASH_WAIST) },
    crown(WASH_BODY),
    shine(WASH_BODY),
    { d: doubleCurl([80, 88], [11, 10], -6), role: 'soft' },
    { d: tipCurl(64, 104, 6), role: 'soft' },
    { d: tipCurl(96, 105, -6), role: 'soft' },
    ...sprout(WASH_BODY, 2, 'left'),
    // The crease where the skin turns to cloth.
    {
      d: [
        `M${point(...onRim(WASH_BODY, WASH_WAIST, -1))}`,
        'C60 118 100 118',
        point(...onRim(WASH_BODY, WASH_WAIST, 1)),
      ].join(' '),
    },
    // The line it hangs from, out either side.
    {
      d: [
        `M${point(8, WASH_WAIST - 9)}`,
        `C${point(18, WASH_WAIST - 4)} ${point(27, WASH_WAIST - 1)}`,
        point(...onRim(WASH_BODY, WASH_WAIST, -1)),
        `M${point(...onRim(WASH_BODY, WASH_WAIST, 1))}`,
        `C${point(133, WASH_WAIST - 1)} ${point(142, WASH_WAIST - 4)}`,
        point(152, WASH_WAIST - 9),
      ].join(' '),
      role: 'ambient',
    },
    {
      d: [
        'M50 114 C47 130 45 146 40 160 C52 164 62 160 74 166',
        'C86 172 98 168 108 176 C114 180 120 178 124 180',
        'C118 160 114 136 110 114',
      ].join(' '),
      role: 'accent',
    },
    // The corner folded over, a wrinkle, and the fold the cloth hangs in.
    {
      d: [
        'M40 160 L52 150 L56 163',
        'M60 132 C64 129 68 135 72 132 C76 129 80 135 84 132',
        'M80 120 C84 140 90 156 96 170',
      ].join(' '),
      role: 'soft',
    },
    // The far side of the cloth, turning away.
    {
      d: 'M108 134 L102 128 M110 148 L104 142 M113 162 L107 156',
      role: 'ambient',
    },
    shadowUnder(1),
  ],

  /**
   * The real fruit, in Teach's hand in episode 325 (chapter 440 p.17): a
   * round bunch of teardrop lobes, a curl on each, and a tuft of long leaves
   * on top. The light sits on the near shoulder and the far side is hatched.
   * Its page opens a chapter later, at 441, with Teach's fruit entry.
   */
  'dark-dark-fruit': [
    {
      d: 'M80 68 C95 61 108 69 113 81 C128 83 134 99 129 111 C140 126 130 144 116 147 C113 163 92 174 80 165 C63 175 45 164 42 147 C25 143 21 125 31 111 C24 95 34 83 47 81 C52 68 67 62 80 68 Z',
    },
    { d: LOBES.map(([x, y]) => teardrop(x, y, 12)).join(' '), role: 'soft' },
    {
      d: LOBES.map(([x, y], at) => tipCurl(x, y, at % 2 === 0 ? 8 : -8)).join(
        ' ',
      ),
      role: 'accent',
    },
    {
      d: [
        'M80 66 C70 58 52 52 38 58 C52 60 66 66 80 66 Z',
        'M80 66 C92 56 110 52 124 60 C110 60 94 66 80 66 Z',
        'M80 66 C80 46 64 32 51 30 C64 42 68 54 80 66 Z',
        'M80 66 C82 46 97 30 113 29 C97 43 94 56 80 66 Z',
      ].join(' '),
    },
    // The light on the near shoulder, and the far side turning away.
    {
      d: 'M35 105 C33 95 41 86 50 86 M43 138 C47 145 50 145 52 146 M75 156 C78 154 81 154 85 156 M80 86 C80 76 72 75 69 74',
      role: 'soft',
    },
    {
      d: 'M117 89 L124 96 M118 96 L125 103 M116 100 L123 107 M123 117 L130 124 M122 123 L129 130 M119 129 L125 135 M115 134 L121 139 M110 138 L116 143 M108 144 L113 148 M105 150 L110 154 M101 154 L106 157 M96 157 L101 160',
      role: 'ambient',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit and a fist of magma: out of a pool of magma where the shadow
   * would be, a fist bigger than half the fruit rises up its far side,
   * knuckles up, the outline open behind it, and two lumps of rock flung off
   * the top. In episode 463 (chapter 554 p.8-12) Akainu turns his fist to
   * magma and melts Jozu's iceberg with it; the pool is that magma, not his
   * body. Later in the same arc his Meteor Volcano rains rock in chapter 564
   * p.16-17 (episode 473), and he is confirmed a Logia in chapter 573
   * (episode 482).
   */
  'magma-magma-fruit': [
    ...kitBody(
      MAGMA_BODY,
      [76, 86],
      (x, y) => y < MAGMA_LINE && (x < 104 || y < 92),
    ),
    { d: doubleCurl([64, 94], [8, 9], -27), role: 'soft' },
    { d: tipCurl(91, 90, -9), role: 'soft' },
    { d: doubleCurl([76, 119], [9, 10], 47), role: 'soft' },
    { d: tipCurl(77, 141, 5), role: 'soft' },
    ...sprout(MAGMA_BODY, -4, 'left'),
    {
      d: [
        'M110 166 C110 152 108 140 106 128 L106 104 C106 96 112 94 116 97',
        'C118 90 126 89 129 94 C131 88 139 88 141 93 C143 89 152 91 152 100',
        'L152 126 C150 140 148 152 148 166',
        'M8 172 C20 163 50 160 80 160 C94 160 102 161 108 162',
        'M150 163 C151 165 152 167 152 170',
        'M8 172 C28 184 132 184 152 170',
        rock(134, 64, 6),
        rock(148, 80, 4.5),
      ].join(' '),
      role: 'accent',
    },
    // The fingers curled down into the palm, and the thumb across them.
    {
      d: 'M118 96 L118 108 M129 93 L129 106 M140 93 L140 106 M106 116 C118 120 132 118 142 110',
      role: 'soft',
    },
  ],

  /** A struck pane on the far flank, with cracks ending in the air. */
  'tremor-tremor-fruit': [
    ...kitBody(
      TREMOR_BODY,
      [130, 144, 155],
      (x, y) => x < 80 || y < 88 || y > 126,
    ),
    { d: doubleCurl([69, 94], [7, 7], -24), role: 'soft' },
    { d: doubleCurl([57, 114], [6, 7], 12), role: 'soft' },
    { d: doubleCurl([81, 112], [6, 7], 88), role: 'soft' },
    { d: doubleCurl([67, 134], [7, 6], 30), role: 'soft' },
    {
      d: 'M34 84 C18 103 19 131 34 149 M21 87 C10 104 10 126 18 138 M113 64 L117 51 L126 46 M139 122 L153 131 M113 144 L125 154 L123 169 M97 92 L106 99 L114 95 M102 112 L106 116 L111 112 M134 76 L147 58',
      role: 'soft',
    },
    ...sprout(TREMOR_BODY, -4, 'left'),
    {
      d: 'M106 106 L94 92 L91 75 L84 63 M106 106 L121 94 L130 80 L143 73 M106 106 L126 109 L141 103 L153 105 M106 106 L120 123 L136 132 M106 106 L95 120 L91 135 M96 85 L107 82 L121 89 M130 96 L133 107 L127 121 M98 124 L106 128',
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a giant's arm: one oversized arm grown out of its far
   * shoulder, the fist closed and raised, bigger than half the fruit. In
   * episode 480 Sengoku turns into a giant golden buddha and breaks the
   * scaffold with one punch. A closed fist, never an open palm, and no rays
   * of light.
   */
  'human-human-fruit-model-daibutsu': [
    ...kitBody(DAIBUTSU_BODY, [140, 150, 158]),
    { d: doubleCurl([79, 100], [11, 10], 8), role: 'soft' },
    { d: doubleCurl([60, 125], [9, 10], 35), role: 'soft' },
    { d: doubleCurl([94, 122], [9, 10], -34), role: 'soft' },
    { d: doubleCurl([79, 148], [10, 8], 5), role: 'soft' },
    ...sprout(DAIBUTSU_BODY, -6, 'left'),
    { d: limbOutline(GIANT_ARM), role: 'accent' },
    // The fingers folded into the palm.
    {
      d: [
        'M119 14 L119 24 M129 14 L129 24 M139 18 L139 26',
        'M109 30 C119 34 131 34 141 30',
      ].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit half sunk in its own swamp: where its shadow would be, a wide
   * flat pool of mud, hatched, the fruit gone into it to below its middle and
   * a ring round it where it went in. In episode 531 (chapter 612 p.4-5)
   * Caribou turns his lower body into a bottomless swamp and says the
   * mermaids he swallowed are still inside it.
   */
  'swamp-swamp-fruit': [
    ...kitBody(SWAMP_BODY, [82, 94, 106], (_x, y) => y < SWAMP_WAIST),
    ribs(SWAMP_BODY, SWAMP_WAIST - 2),
    { d: doubleCurl([79, 89], [7, 8], -7), role: 'soft' },
    { d: doubleCurl([80, 110], [9, 9], 8), role: 'soft' },
    ...sprout(SWAMP_BODY, 5, 'right'),
    {
      // The rim of the pool, never quite level, as mud lies.
      d: polyline(
        Array.from({ length: 41 }, (_unused, at) => {
          const angle = (306 + (288 * at) / 40) * DEGREES

          return point(
            80 + 72 * Math.cos(angle),
            SWAMP_POOL + 16 * Math.sin(angle) + 1.6 * Math.sin(7 * angle),
          )
        }),
      ),
      role: 'accent',
    },
    // Where the fruit went in.
    {
      d: [
        `M${point(...onRim(SWAMP_BODY, SWAMP_WAIST, -1))}`,
        `C${point(44, SWAMP_WAIST + 9)} ${point(116, SWAMP_WAIST + 9)}`,
        point(...onRim(SWAMP_BODY, SWAMP_WAIST, 1)),
      ].join(' '),
      role: 'soft',
    },
    // The mud, hatched.
    {
      d: [
        'M16 134 L22 128 M24 141 L30 135 M36 145 L42 139 M50 141 L56 135',
        'M66 143 L72 137 M88 143 L94 137 M104 141 L110 135',
        'M118 145 L124 139 M130 141 L136 135 M138 134 L144 128',
      ].join(' '),
      role: 'ambient',
    },
  ],

  /**
   * A thrown double-bladed axe biting into the fruit's left shoulder, one
   * smooth incoming arc behind it. In episode 532 (chapter 613), Decken sends
   * the axe towards his marked target. No returning or pursuing trajectory:
   * the pursuit is demonstrated in episode 534 (chapter 615).
   */
  'mark-mark-fruit': [
    ...kitBody(
      MARK_BODY,
      [128, 140, 152],
      (x, y) => x > 80 || y < 98 || y > 124,
    ),
    { d: doubleCurl([85, 102], [9, 9], -6), role: 'soft' },
    { d: doubleCurl([70, 128], [7, 8], 65), role: 'soft' },
    { d: doubleCurl([96, 127], [7, 8], -43), role: 'soft' },
    { d: doubleCurl([80, 151], [8, 7], -3), role: 'soft' },
    ...sprout(MARK_BODY, 4, 'right'),
    {
      d: [
        'M8 24 C12 38 16 48 24 62',
        'M24 62 L47 105 L43 108 L20 64 Z',
        'M38 94 C29 96 22 94 16 88 C12 102 18 115 28 120',
        'C29 110 34 106 43 108',
        'C50 105 55 110 58 119 C68 108 68 96 61 87',
        'C55 96 48 99 38 94 Z',
      ].join(' '),
      role: 'accent',
    },
    // The axe's bevel, without the rose embossed on Decken's weapon.
    {
      d: 'M17 98 C18 106 22 112 26 115 M63 98 C64 105 61 110 59 113',
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit cracked open like an egg: a zigzag break on the diagonal, the
   * top of the shell lifted off it and tipped back. In episode 820 Pedro cuts
   * Baron Tamago in half and a yolk flies out of him. The fruit is a Zoan
   * whose animal is the egg, so the shell is its attribute and the crack is
   * drawn on it; no chick and no rooster.
   */
  'egg-egg-fruit': [
    { d: outline(EGG_BODY, (x, y) => y > breakAt(x) + 1) },
    hatching(EGG_BODY, [152, 160]),
    { d: doubleCurl([71, 144], [9, 8], 28), role: 'soft' },
    ...(
      [
        { d: outline(EGG_BODY, (x, y) => y < breakAt(x) - 1) },
        crown(EGG_BODY),
        shine(EGG_BODY),
        { d: doubleCurl([83, 98], [10, 9], 12), role: 'soft' },
        ...sprout(EGG_BODY, 4, 'right'),
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, lifted)),
    {
      d: [
        polyline(breakLine().map(([x, y]) => point(x, y))),
        polyline(breakLine().map(([x, y]) => lifted(x, y))),
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a turtle's shell: a domed shell grown over its upper back,
   * its rim lipping out over both sides, the plates of it seamed, and the
   * stalk coming up through the top. In episode 572 Caribou fires at Pekoms
   * and finds him hidden inside a tortoise shell; episode 776 names the fruit.
   * The shell and nothing else, never the head.
   */
  'turtle-turtle-fruit': [
    { d: outline(TURTLE_BODY, (x, y) => !underShell(x, y)) },
    hatching(TURTLE_BODY, [136, 148]),
    { d: doubleCurl([80, 144], [11, 9], 6), role: 'soft' },
    { d: tipCurl(78, 160, 4), role: 'soft' },
    {
      d: polyline([
        ...shellArc([SHELL.lip, SHELL.rim], [0, 180, 24]),
        point(...onShell(-SHELL.rx, -3)),
        ...shellArc([SHELL.rx, SHELL.ry], [180, 360, 24]).slice(1),
        point(...onShell(SHELL.lip, 0)),
      ]),
      role: 'accent',
    },
    // The plates: a row of them down the crown of the dome, the band of edge
    // plates along the rim, and the seams between.
    {
      d: [
        onShellLine(
          [
            [-10, -39],
            [10, -39],
            [15, -27],
            [0, -22],
            [-15, -27],
          ],
          true,
        ),
        onShellLine(
          [
            [-15, -27],
            [0, -22],
            [15, -27],
            [17, -8],
            [0, -2],
            [-17, -8],
          ],
          true,
        ),
        polyline(shellArc([SHELL.rx - 2, 9], [180, 0, 20], -5).toReversed()),
        ...[-1, 1].map((way) => {
          return onShellLine([
            [way * 17, -8],
            [way * 34, -15],
            [way * 34, -30],
            [way * 15, -27],
          ])
        }),
        ...[-1, 1].map((way) => {
          return onShellLine([
            [way * 34, -15],
            [way * 44, -7],
          ])
        }),
        onShellLine([
          [0, -2],
          [0, 3],
        ]),
      ].join(' '),
      role: 'soft',
    },
    {
      d: polyline(shellArc([SHELL.rx - 7, SHELL.ry - 7], [200, 232, 6])),
      role: 'soft',
    },
    { d: stemPath('straight', SHELL_STALK) },
    { d: leafPath('right', SHELL_STALK, 4), role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit with its lower half turned to gas: the skin stops at its
   * widest, and below it the gas billows out fuller than the fruit in
   * rounded lobes that trail off to one side, smaller and smaller, so it
   * floats with no foot and no shadow. From episode 582 (chapter 658)
   * Caesar's lower body is always gas; in 594 (chapter 668) Law names him a
   * Logia.
   */
  'gas-gas-fruit': [
    ...kitBody(GAS_BODY, [108, 118], (_x, y) => y < GAS_LINE),
    { d: doubleCurl([80, 87], [7, 8], 87), role: 'soft' },
    { d: doubleCurl([76, 110], [7, 7], -6), role: 'soft' },
    { d: tipCurl(81, 125, -5), role: 'soft' },
    ...sprout(GAS_BODY, 4, 'right'),
    {
      d: [
        billow([
          onRim(GAS_BODY, GAS_LINE, 1),
          [132, 144],
          [122, 158],
          [102, 164],
          [80, 168],
          [58, 162],
          [42, 150],
          onRim(GAS_BODY, GAS_LINE, -1),
        ]),
        billow([
          [146, 180],
          [132, 176],
          [118, 174],
          [104, 166],
        ]),
      ].join(' '),
      role: 'accent',
    },
    // A last wisp, drifting off the tail.
    { d: 'M148 172 C151 168 153 164 151 160', role: 'soft' },
  ],

  /**
   * The fruit snowed in: a drift banked up its far side as high as the
   * shoulder, the lip of it hanging over, and snow still falling. In episode
   * 608 Monet comes into the Biscuit Room in a blizzard, and by 611 she dives
   * in and out of the snowfield it leaves.
   */
  'snow-snow-fruit': [
    ...kitBody(SNOW_BODY, [74, 84], (x, y) => y < heightOn(DRIFT, x) - 2),
    { d: doubleCurl([75, 90], [11, 10], -12), role: 'soft' },
    { d: doubleCurl([62, 114], [8, 9], 46), role: 'soft' },
    { d: tipCurl(84, 111, -7), role: 'soft' },
    { d: tipCurl(74, 131, 5), role: 'soft' },
    ...sprout(SNOW_BODY, -4, 'right'),
    {
      d: [
        billow(DRIFT),
        // The lip, hanging over the shoulder.
        'C122 74 110 70 100 76 L101 83',
        'M124 84 C136 86 144 98 146 118 C148 140 152 160 152 176 L38 176',
      ].join(' '),
      role: 'accent',
    },
    // The far face of the drift, turned away.
    {
      d: 'M144 118 L136 110 M148 134 L138 124 M148 150 L138 140 M148 166 L138 156',
      role: 'ambient',
    },
    {
      d: [flake(26, 56), flake(44, 30), flake(132, 36), flake(20, 96)].join(
        ' ',
      ),
      role: 'soft',
    },
    { d: 'M14 186 C40 189 120 189 146 186', role: 'ambient', dashed: true },
  ],

  /**
   * The real fruit Momonosuke eats in his flashback, in episode 611 (chapter
   * 685 p.8-11): an apple with double rings staggered across its skin, the
   * light on the near shoulder and the far side hatched. No horns.
   */
  'artificial-dragon-dragon-fruit': [
    {
      d: 'M80 77 C64 61 43 73 38 95 C27 124 42 157 65 163 C72 166 77 160 80 160 C85 160 89 166 97 163 C122 155 133 121 122 95 C116 72 96 62 80 77 Z',
    },
    crown(ARTIFICIAL_APPLE),
    shine(ARTIFICIAL_APPLE),
    hatching(ARTIFICIAL_APPLE, [103, 124, 145]),
    ...sprout(ARTIFICIAL_APPLE, 4, 'left'),
    {
      d: APPLE_RINGS.flatMap(([x, y, r]) => [
        ring(x, y, r),
        ring(x, y, r * 0.55),
      ]).join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /** Room's equator crosses the waist; the straight cut is the operation inside. */
  'op-op-fruit': [
    ...kitBody(OP_BODY, [95, 133, 146], (_x, y) => y < 112 || y > 122),
    ribs(OP_BODY, 108),
    { d: doubleCurl([80, 92], [8, 9], -5), role: 'soft' },
    { d: tipCurl(105, 98, 5), role: 'soft' },
    { d: doubleCurl([75, 144], [11, 10], 10), role: 'soft' },
    { d: tipCurl(101, 136, 5), role: 'soft' },
    {
      d: 'M19 113 C26 89 47 65 67 63 M139 113 C134 88 113 69 98 65 M23 128 C34 146 41 151 49 155 M137 128 C131 140 124 148 113 155 M10 88 L22 88 M16 82 L16 94',
      role: 'soft',
    },
    ...sprout(OP_BODY, -4, 'left'),
    {
      d: 'M18 117 C18 99 142 99 142 117 C142 135 18 135 18 117 Z M36 112 L42 117 L118 117 L124 122',
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit turning into a weapon: a heavy sickle blade breaks out of the
   * gourd's waist, deep at the root where it leaves the skin, and curves up
   * to its point, a bevel along its cutting edge and the skin open where it
   * leaves. In episode 608 (chapter 682) Baby 5 turns her hands into sickles,
   * an axe and a hand cannon to go at Doflamingo; the sickle stands for the
   * lot. No hilt: it is her hand, not a tool she holds.
   */
  'arms-arms-fruit': [
    ...kitBody(
      ARMS_BODY,
      [140, 152, 162],
      (x, y) => x < 90 || y < 106 || y > 126,
    ),
    waist(ARMS_BODY, 116),
    { d: doubleCurl([80, 99], [7, 8], -7), role: 'soft' },
    { d: doubleCurl([75, 140], [8, 9], -16), role: 'soft' },
    { d: tipCurl(79, 155, -4), role: 'soft' },
    ...sprout(ARMS_BODY, -4, 'right'),
    {
      d: [
        `M${point(...onRim(ARMS_BODY, 125, 1))}`,
        'L114 125 C142 126 154 102 150 64 C147 90 134 104 114 107',
        `L${point(...onRim(ARMS_BODY, 107, 1))}`,
      ].join(' '),
      role: 'accent',
    },
    // The bevel along the cutting edge, and the back of the blade where it
    // thickens into the root.
    {
      d: 'M118 112 C135 110 145 96 148 77 M114 120 C128 120 139 114 146 104',
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit flying on its own propeller: the two leaves at the top of the
   * stalk flattened into blades, a spin swept round them, the fruit off the
   * ground. In episode 618 Buffalo turns parts of himself into propellers and
   * flies, Baby 5 riding on him.
   */
  'spin-spin-fruit': [
    ...kitBody(SPIN_BODY, [96, 108, 120]),
    { d: doubleCurl([78, 81], [11, 10], -9), role: 'soft' },
    { d: doubleCurl([61, 104], [8, 9], 34), role: 'soft' },
    { d: doubleCurl([92, 104], [9, 9], -37), role: 'soft' },
    { d: doubleCurl([80, 127], [7, 7], -4), role: 'soft' },
    {
      d: stemPath('straight', {
        baseY: crownY(SPIN_BODY) + 6,
        lean: 0,
        rise: 22,
      }),
    },
    {
      d: [
        `M${point(...HUB)} C70 34 54 32 44 36 C52 42 70 44 ${point(...HUB)}`,
        `M${point(...HUB)} C90 36 106 38 116 44 C108 48 90 46 ${point(...HUB)}`,
        polyline(trace(HUB, [44, 9], [196, 344, 18])),
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(0),
  ],

  /**
   * The fruit pressed down into the ground, its foot sunk in a crater whose
   * rim has cracked into pieces. In episode 631 Fujitora presses a crowd of
   * Donquixote thugs into a crater. The anime draws the gravity as rings of
   * light and the manga does not, so neither does this.
   */
  'press-press-fruit': [
    ...kitBody(PRESS_BODY, [120, 132, 144], (x, y) => y < nearRim(x) - 3),
    { d: doubleCurl([78, 101], [11, 9], -3), role: 'soft' },
    { d: doubleCurl([61, 127], [8, 9], 58), role: 'soft' },
    { d: doubleCurl([95, 126], [9, 10], -37), role: 'soft' },
    { d: doubleCurl([80, 151], [10, 9], 5), role: 'soft' },
    ...sprout(PRESS_BODY, 4, 'left'),
    {
      d: [
        rim(-36, 26),
        rim(30, 76, 1.5),
        rim(80, 124),
        rim(128, 168, 1.5),
        rim(172, 216),
        'M34 178 L26 180 L20 178 L12 181',
        'M126 178 L134 180 L140 178 L148 181',
      ].join(' '),
      role: 'accent',
    },
    // The far wall of the crater, either side of the fruit.
    {
      d: 'M24 154 L30 160 M30 150 L34 156 M136 154 L130 160 M130 150 L126 156',
      role: 'ambient',
    },
  ],

  /**
   * The fruit lifted off a sticky puddle: two thick strands of mucus still
   * stretched between its foot and the ground, sagging thin in the middle,
   * and the puddle glossy, with a long shine across it. In
   * episode 629 (chapter 700) Trebol hangs off a tower by it, in 658 he
   * takes Sai with a chain of it, and in 669 (chapter 737 p.16) the fruit is
   * named.
   */
  'stick-stick-fruit': [
    ...kitBody(STICK_BODY, [126, 138]),
    waist(STICK_BODY, 102),
    { d: doubleCurl([80, 89], [8, 8], 3), role: 'soft' },
    { d: doubleCurl([76, 125], [8, 9], -18), role: 'soft' },
    { d: tipCurl(91, 138, -5), role: 'soft' },
    ...sprout(STICK_BODY, 4, 'left'),
    {
      d: [
        strand(66, 0.55),
        strand(96, 0.45),
        'M30 176 C36 170 56 172 80 172 C104 172 124 170 130 176',
        'C132 181 116 183 98 181 C84 183 66 182 52 183 C38 183 28 181 30 176 Z',
      ].join(' '),
      role: 'accent',
    },
    // The shine on the puddle.
    { d: 'M96 177 L122 176', role: 'soft' },
  ],

  /**
   * The fruit with a steel cape streaming off its shoulder, level, like a
   * flag in a breeze. In episode 668 Diamante's cape, a block of steel,
   * flutters as if it were cloth.
   */
  'ripple-ripple-fruit': [
    ...kitBody(
      RIPPLE_BODY,
      [134, 146, 156],
      (x, y) => x < 94 || y < 90 || y > 114,
    ),
    { d: doubleCurl([77, 95], [6, 7], 88), role: 'soft' },
    { d: doubleCurl([80, 120], [6, 7], 7), role: 'soft' },
    { d: doubleCurl([76, 142], [7, 6], -14), role: 'soft' },
    ...sprout(RIPPLE_BODY, -4, 'left'),
    { d: grown(RIPPLE_BODY, 1, CAPE), role: 'accent' },
    // The folds along it.
    {
      d: 'M104 98 C116 94 128 98 140 94 M104 106 C118 104 128 110 142 108',
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit gone into the stone: a course of blocks runs along the ground
   * and through its foot, the skin stops at one seam and the ribs carry on
   * down as the joints between the stones, and past its far side the course
   * rises into a rough stone arm and hand. In episode 669 (chapter 736) Pica
   * comes out of the palace wall, merged with its stone, and moves its walls;
   * he never turns to stone himself. The arm and hand are the stone body he
   * stands up in, as the giant of episode 683 (chapter 747) has them, later
   * in the same Dressrosa arc.
   */
  'stone-stone-fruit': [
    ...kitBody(STONE_BODY, [106, 118, 130], (_x, y) => y < COURSE.top),
    ribs(STONE_BODY, COURSE.top),
    { d: doubleCurl([80, 92], [8, 9], 9), role: 'soft' },
    { d: doubleCurl([79, 122], [9, 8], -9), role: 'soft' },
    { d: tipCurl(48, 118, 6), role: 'soft' },
    { d: tipCurl(108, 128, -6), role: 'soft' },
    ...sprout(STONE_BODY, -4, 'left'),
    {
      d: [
        `M${point(intoCourse(1, -1), COURSE.top)} L${point(intoCourse(1, 1), COURSE.top)}`,
        ...[-1, 1].flatMap((way) =>
          [1, 0.5].map((at) => {
            const x = intoCourse(at, way)

            return `M${point(x, COURSE.top)} L${point(x, COURSE.bottom)}`
          }),
        ),
      ].join(' '),
    },
    {
      d: [
        block(8, 24),
        block(26, intoCourse(1, -1) - 2),
        block(intoCourse(1, 1) + 2, STONE_ARM.left - 2),
        `M${point(intoCourse(1, -1), COURSE.bottom)} L${point(intoCourse(1, 1), COURSE.bottom)}`,
      ].join(' '),
      role: 'soft',
    },
    { d: polyline(STONE_ARM.rim.map(([x, y]) => point(x, y))), role: 'accent' },
    // The joints of the arm's stones, the lowest one where the course runs on.
    {
      d: [
        ...STONE_ARM.joints.map(([y0, y1]) => {
          return `M${point(STONE_ARM.left, y0)} L${point(STONE_ARM.right, y1)}`
        }),
        ...STONE_ARM.bonds.map((x, at) => {
          return `M${point(x, armJoint(at, x))} L${point(x, armJoint(at + 1, x))}`
        }),
      ].join(' '),
      role: 'soft',
    },
    { d: 'M13 154 L19 160 M68 160 L74 166 M144 112 L148 116', role: 'ambient' },
  ],

  /**
   * The fruit made a work of art: the upper bulb is still a fruit, the lower
   * one is cut into three bands that have slid apart, the middle one turned
   * sideways, and the segment line down each no longer meets the next. In
   * episodes 644 to 648 Giolla turns the Sunny, Nami's Clima-Tact and the
   * crew into abstract art that no longer works; she names her fruit in
   * episode 648 (chapter 718).
   */
  'art-art-fruit': [
    ...kitBody(ART_BODY, [84, 94], (_x, y) => y < ART_TOP),
    waist(ART_BODY, 116),
    { d: doubleCurl([79, 96], [8, 9], -12), role: 'soft' },
    ...sprout(ART_BODY, -4, 'right'),
    { d: ART_CUTS.map(([band]) => band).join(' '), role: 'accent' },
    { d: ART_CUTS.map(([, line]) => line).join(' '), role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit swimming in the ground as in water: tipped forward and half
   * under the ground line, two ripples ringing it, and the swell it rolled
   * up behind it. In episode 664 (chapter 732) Senor Pink swims through
   * solid ground and comes up behind his opponent; he names his fruit in
   * episode 667 (chapter 735).
   */
  'swim-swim-fruit': [
    ...(
      [
        ...kitBody(SWIM_BODY, [92, 104], (x, y) => {
          return swimHeight(x, y) < SWIM_GROUND
        }),
        { d: doubleCurl([67, 110], [8, 9], -18), role: 'soft' },
        { d: tipCurl(92, 103, -7), role: 'soft' },
        ...sprout(SWIM_BODY, 4, 'right'),
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke)),
    {
      d: [10, 24]
        .map((grow) => {
          return polyline(
            trace([80, SWIM_GROUND + 2], [44 + grow, grow * 0.6], [8, 172, 14]),
          )
        })
        .join(' '),
      role: 'accent',
    },
    // The ground, with the swell behind.
    {
      d: 'M8 128 C14 128 18 114 26 114 C32 114 34 124 39.6 126.4 M120.1 123.9 C122 127 126 128 132 128 L152 128',
    },
    // The ground, moving like water.
    {
      d: [
        'M18 164 C22 161 26 161 30 164 C34 167 38 167 42 164',
        'M106 170 C110 167 114 167 118 170 C122 173 126 173 130 170',
      ].join(' '),
      role: 'soft',
    },
  ],

  /**
   * The fruit come down at its full weight: the ground sags wide under its
   * foot and cracks either side of the sag, and two short drop lines are
   * left above it. In episode 667 (chapter 735) Machvise floats up over
   * Franky and drops on him; in 682 (chapter 747) Law calls him a
   * Super-Weight Human. The cracks are the ground his landings break, as
   * against Hajrudin in episode 709 (chapter 770), later in the same arc.
   */
  'ton-ton-fruit': [
    ...kitBody(TON_BODY, [140, 152]),
    waist(TON_BODY, 116),
    { d: doubleCurl([80, 98], [7, 8], -4), role: 'soft' },
    { d: doubleCurl([76, 140], [8, 9], 7), role: 'soft' },
    { d: tipCurl(82, 156, -4), role: 'soft' },
    ...sprout(TON_BODY, 0, 'left'),
    { d: 'M50 38 L50 58 M110 42 L110 60' },
    {
      d: [
        'M8 156 C26 156 34 170 80 170 C126 170 134 156 152 156',
        'M26 160 L20 168 L24 172 L18 180 M134 160 L140 168 L136 172 L142 180',
      ].join(' '),
      role: 'accent',
    },
  ],

  /**
   * The fruit seen through: a hand held up against its near side, the thumb
   * and index finger closed into a ring and the other fingers folded, and
   * inside the ring the skin is gone and the far side shows. In episode 640
   * (chapter 712) Viola makes these rings with her fingers and looks through
   * clothes and skin. The ring is left open where the fingertips meet, so it
   * is never an eye.
   */
  'glare-glare-fruit': [
    ...kitBody(
      GLARE_BODY,
      [130, 142, 154],
      (x, y) => Math.hypot(x - LENS.cx, y - LENS.cy) > LENS.r + 1,
    ),
    { d: doubleCurl([79, 96], [6, 7], 83), role: 'soft' },
    { d: doubleCurl([87, 132], [6, 8], 69), role: 'soft' },
    { d: tipCurl(75, 150, 5), role: 'soft' },
    ...sprout(GLARE_BODY, 4, 'left'),
    {
      d: polyline(trace([LENS.cx, LENS.cy], [LENS.r, LENS.r], [-50, 280, 30])),
      role: 'accent',
    },
    // The hand: the back of it from the index knuckle down to the wrist,
    // and in front the three folded fingers, knuckle under knuckle.
    {
      d: [
        'M37.6 122 C28 118 18 122 15 134 C12 146 13 162 14 178',
        'M39.5 146 C47 145 50 151 44 155 C51 156 51 163 43 165',
        'C49 167 48 173 40 174 C36 175 34 177 34 180',
      ].join(' '),
    },
    // Where the folded fingers meet the palm, and the wrist.
    { d: 'M44 155 L36 154 M43 165 L35 164 M14 178 L34 180', role: 'soft' },
    // The far side, through the skin.
    { d: polyline(trace([80, 136], [18, 26], [150, 214, 8])), role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit swelling until it bursts: the near shoulder blown up far past
   * the rim in a tight bulge, tension lines stretched across its skin, and
   * split open at the top with three short bursts. On the left, clear of the
   * daibutsu's arm. In episode 673 (chapter 740) Gladius makes his helmet and
   * the cuffs on his arms swell up and rupture.
   */
  'pop-pop-fruit': [
    ...kitBody(POP_BODY, [126, 138, 150], (x, y) => {
      const angle = (Math.atan2(y - POP_BODY.cy, x - 80) / DEGREES + 360) % 360

      return angle < SWELL.from || angle > SWELL.to
    }),
    { d: doubleCurl([80, 101], [10, 9], -8), role: 'soft' },
    { d: doubleCurl([61, 127], [8, 9], 45), role: 'soft' },
    { d: doubleCurl([94, 127], [8, 9], -39), role: 'soft' },
    { d: doubleCurl([79, 150], [9, 7], 6), role: 'soft' },
    ...sprout(POP_BODY, 6, 'right'),
    {
      d: [
        'M38 105 C20 102 10 86 11 68 C12 56 19 46 29 42 L32 44',
        'M39 40 L42 38 C54 38 64 48 68 60 C69 66 69 70 67 75',
        'M33 38 L29 27 M37 37 L39 25 M42 39 L50 30',
      ].join(' '),
      role: 'accent',
    },
    // The skin, stretched tight across the swelling.
    {
      d: 'M18 84 C20 70 26 60 34 54 M26 96 C28 84 34 74 44 66 M40 102 C42 94 48 86 56 80',
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit sewn to the ground: three cross stitches over its foot and the
   * ground line, and the thread running off them to a loose knotted end. In
   * episode 641 Leo sews Robin to the ground and unpicks her again. No
   * needle: the show first puts one in his hand in episode 647.
   */
  'stitch-stitch-fruit': [
    ...kitBody(STITCH_BODY, [116, 128, 140]),
    { d: doubleCurl([78, 94], [9, 9], -10), role: 'soft' },
    { d: doubleCurl([60, 120], [8, 9], 41), role: 'soft' },
    { d: doubleCurl([94, 118], [8, 9], -33), role: 'soft' },
    { d: tipCurl(80, 138, 6), role: 'soft' },
    ...sprout(STITCH_BODY, -4, 'left'),
    {
      d: [
        ...[67, 80, 93].map((x) => crossStitch(x)),
        'M98 170 C110 176 122 174 130 168 C134 165 138 166 137 170 C136 173 132 172 133 169',
      ].join(' '),
      role: 'accent',
    },
    { d: 'M14 162 L152 162', role: 'ambient' },
    { d: 'M24 184 C50 187 110 187 136 184', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit turned into a toy: its near side is a doll's arm, swung out at
   * a round pin joint in the shoulder, and its foot a doll's leg on another,
   * the skin open round each joint. In episode 663 (chapter 731) Kyros
   * explains that Sugar turns people into toys with a touch: soldiers,
   * dolls, marionettes. No key: that is the real fruit's stalk, and it is
   * not shown in the story.
   */
  'hobby-hobby-fruit': [
    ...kitBody(HOBBY_BODY, [100, 112, 124], (x, y) => {
      return (x > 70 || y < 86 || y > ARM.to + 4) && y < HIP.cy - HIP.r + 3
    }),
    { d: doubleCurl([85, 89], [10, 9], -7), role: 'soft' },
    { d: doubleCurl([78, 115], [9, 9], 36), role: 'soft' },
    { d: tipCurl(101, 109, -7), role: 'soft' },
    { d: tipCurl(80, 138, 5), role: 'soft' },
    ...sprout(HOBBY_BODY, 4, 'left'),
    {
      d: [
        polyline(trace(JOINT, [6, 6], [0, 360, 16]), true),
        polyline(trace([HIP.cx, HIP.cy], [HIP.r, HIP.r], [0, 360, 16]), true),
      ].join(' '),
      role: 'accent',
    },
    {
      // The arm: down its outside, round the end and back up its inside.
      d: [
        polyline(ARM_OUTER.map((at) => swung(at))),
        `C${swung([ARM_OUTER.at(-1)?.[0] ?? 0, ARM.to + 8])}`,
        swung([ARM_INNER.at(-1)?.[0] ?? 0, ARM.to + 8]),
        ...ARM_INNER.toReversed().map((at, step) => {
          return step === 0 ? swung(at) : `L${swung(at)}`
        }),
      ].join(' '),
    },
    // The body's own side, where the arm came away from it.
    {
      d: polyline(
        [...ARM_INNER, onRim(HOBBY_BODY, ARM.to + 4, -1)].map(([x, y]) =>
          point(x, y),
        ),
      ),
    },
    // The leg under the hip joint, down to a rounded foot it stands on.
    {
      d: 'M75 159 L75 178 C75 182 77 184 81 184 L94 184 C98 184 98 177 94 177 L85 177 L85 159',
    },
    { d: 'M60 186 L112 186', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit's skin opened down the front like a jacket: a collar turned
   * up at the neck, the lapels folded back, one wider than the other, a zip
   * done up below them with its pull, and the hem parting at the foot. In
   * episode 646 (chapter 716) Kelly Funk unzips into a jacket and his
   * brother Bobby puts him on.
   */
  'jacket-jacket-fruit': [
    ...kitBody(
      JACKET_BODY,
      [120, 132, 144],
      (x, y) => y < 156 || x < 74 || x > 92,
    ),
    { d: doubleCurl([60, 121], [6, 7], 70), role: 'soft' },
    { d: doubleCurl([101, 121], [6, 7], -70), role: 'soft' },
    { d: tipCurl(93, 143, -5), role: 'soft' },
    { d: tipCurl(68, 143, 5), role: 'soft' },
    ...sprout(JACKET_BODY, 6, 'right'),
    {
      d: [
        'M70 74 L68 67 C74 64 86 64 92 67 L90 74',
        'M70 74 L54 94 L61 96 L57 102 L80 126',
        'M90 74 L100 86 L95 88 L97 93 L80 126',
        'M80 126 C81 136 82 144 82 150 L76 162 M82 150 L90 160',
      ].join(' '),
      role: 'accent',
    },
    // The lining where the lapels turn, the zip's teeth and its pull.
    {
      d: [
        'M70 80 L78 116 M90 80 L82 116',
        'M78.5 132 L80.8 132 M81.4 136 L83.6 136 M79.3 140 L81.6 140 M82 144 L84.2 144',
        'M80.4 127 L85 131 L83.6 132.8 L79.6 128.8',
      ].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit pressed flat against a pane of glass standing beside it, seen a
   * little from the side so its edge shows. In episode 637 Bartolomeo puts up
   * a barrier, and Hack's punch stops dead on it.
   */
  'barrier-barrier-fruit': [
    {
      d: `${outline(BARRIER_BODY, (x) => x < PANE_X)} M${point(PANE_X, 86)} L${point(PANE_X, 145)}`,
    },
    crown(BARRIER_BODY),
    shine(BARRIER_BODY),
    hatching(BARRIER_BODY, [150, 158]),
    { d: doubleCurl([80, 94], [11, 10], -9), role: 'soft' },
    { d: doubleCurl([60, 119], [8, 9], 37), role: 'soft' },
    { d: doubleCurl([93, 119], [10, 10], -35), role: 'soft' },
    { d: doubleCurl([76, 145], [9, 8], -3), role: 'soft' },
    ...sprout(BARRIER_BODY, -4, 'left'),
    {
      d: 'M116 44 L142 58 L142 166 L116 180 Z M116 44 L120 42 L146 56 L146 164 L142 166',
      role: 'accent',
    },
    // Light on the glass.
    { d: 'M124 78 L134 68 M124 90 L130 84', role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * A large tear landing on a split in the fruit's lower half: under the
   * tear the split has shut to a line, past it it is still open. Low and off
   * to the side, so it never reads as an eye. In episode 714 (chapter 774)
   * Mansherry's tears heal whatever they touch.
   */
  'heal-heal-fruit': [
    ...kitBody(HEAL_BODY, [112, 122]),
    { d: doubleCurl([78, 95], [6, 7], 85), role: 'soft' },
    { d: doubleCurl([76, 119], [7, 7], 6), role: 'soft' },
    { d: tipCurl(67, 138, 6), role: 'soft' },
    ...sprout(HEAL_BODY, 4, 'right'),
    { d: teardrop(98, 141, 8), role: 'accent' },
    // The split: shut to a line where the tear has touched it, still open
    // past it.
    {
      d: 'M106 147 L92 151 C84 152 76 152 66 155 M92 151 C86 154 80 157 72 160',
    },
    shadowUnder(1),
  ],

  /** A lifted body leans in the pull of two taut threads pinched at its crown. */
  'string-string-fruit': [
    ...(
      [
        ...kitBody(STRING_BODY, [91, 113, 137], (_x, y) => y > 68),
        { d: doubleCurl([76, 91], [11, 10], -12), role: 'soft' },
        { d: doubleCurl([62, 116], [7, 9], 60), role: 'soft' },
        { d: doubleCurl([94, 116], [9, 9], -44), role: 'soft' },
        { d: doubleCurl([77, 140], [9, 8], 4), role: 'soft' },
        ...sprout(STRING_BODY, -4, 'left'),
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, (x, y) => point(x + (y - 111) * 0.2, y))),
    { d: 'M55 8 L71 68 L71 73 M99 8 L71 68', role: 'accent' },
    shadowUnder(1),
  ],

  /**
   * The fruit's sound stopped dead: a vase broken on the ground beside it,
   * its sound arcs going out and ending where a short stretch of a
   * soundproof field, close round the fruit, crosses them. Only that stretch
   * is drawn, so it never reads as the Room of the op-op fruit. In episode
   * 703 (chapter 764) Rosinante puts up his Silent field, and in 704
   * (chapter 765) he smashes a vase without a sound.
   */
  'calm-calm-fruit': [
    ...kitBody(CALM_BODY, [100, 112, 124]),
    { d: doubleCurl([78, 93], [11, 10], -10), role: 'soft' },
    { d: doubleCurl([62, 117], [9, 9], 39), role: 'soft' },
    { d: doubleCurl([94, 117], [9, 9], -37), role: 'soft' },
    { d: doubleCurl([80, 141], [7, 7], -4), role: 'soft' },
    ...sprout(CALM_BODY, 4, 'right'),
    { d: polyline(trace([80, 140], [70, 70], [150, 215, 13])), role: 'accent' },
    {
      d: [14, 21, 28]
        .map((r, at) =>
          polyline(trace(SOUND, [r, r], [192 + at * 2, 240 - at * 4, 4])),
        )
        .join(' '),
    },
    // The vase: its foot and belly standing, broken across, and the neck
    // and lip knocked up off them.
    {
      d: [
        'M33 180 C28 176 27 170 29 166 L33 168 L37 165 L41 168 L45 166',
        'C47 170 46 176 41 180 Z',
        'M28 160 C27 156 29 153 32 151 L31 146 L39 145 L39 150',
        'C43 151 45 154 45 158 L41 156 L37 159 L33 157 Z',
      ].join(' '),
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a mammoth's tusks: two heavy tusks out of its sides, down
   * past the lower bulb and curling forward and up, the tips well clear of
   * each other. In episode 757 (chapter 807) Jack turns into a mammoth, and
   * in 759 (chapter 810) Nekomamushi names his fruit an ancient
   * Elephant-Elephant. The tusks and nothing else, never the trunk, the head
   * or a coat of hair.
   */
  'elephant-elephant-fruit-ancient-model-mammoth': [
    ...kitBody(MAMMOTH_BODY, [140, 150, 160]),
    waist(MAMMOTH_BODY, 114),
    { d: doubleCurl([80, 98], [7, 8], 4), role: 'soft' },
    { d: doubleCurl([76, 139], [8, 8], -12), role: 'soft' },
    { d: tipCurl(82, 156, -4), role: 'soft' },
    ...sprout(MAMMOTH_BODY, 4, 'left'),
    {
      d: `${grown(MAMMOTH_BODY, -1, TUSK)} ${grown(MAMMOTH_BODY, 1, TUSK)}`,
      role: 'accent',
    },
    { d: `${tuskRound(-1)} ${tuskRound(1)}`, role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The scroll unrolled from an opening and wrapped round the fruit, its far
   * end still rolled tight. In episode 1004 (chapter 992), Raizo catches
   * Kaido's breath in a scroll, winds it round him and releases it back.
   * Paper only: the power makes scrolls, it does not turn the body into paper.
   */
  'scroll-scroll-fruit': [
    ...kitBody(SCROLL_BODY, [92, 153], (_x, y) => y < 104 || y > 144),
    { d: doubleCurl([79, 93], [11, 9], -6), role: 'soft' },
    { d: doubleCurl([79, 152], [6, 4], -3), role: 'soft' },
    ...sprout(SCROLL_BODY, -3, 'left'),
    {
      d: [
        `M${point(...onRim(SCROLL_BODY, 104, -1))}`,
        'C60 116 94 117 119 103',
        'C129 96 141 100 144 110 L144 131',
        'C142 141 131 143 126 135',
        'C102 148 61 146 42 133',
        `L${point(...onRim(SCROLL_BODY, 104, -1))}`,
        'M119 103 L119 124 C125 119 137 119 142 126',
        'M126 135 C123 127 128 123 134 126 C140 129 136 135 132 132',
      ].join(' '),
      role: 'accent',
    },
    // The fold following the curve of the fruit, without writing on the paper.
    { d: 'M49 120 C68 129 92 130 110 122', role: 'soft' },
    { d: 'M139 112 L135 108 M140 120 L135 116', role: 'ambient' },
    shadowUnder(1),
  ],

  /**
   * The fruit as a fortress: a large arched gate open in its near flank,
   * with no door in it, and two cannon barrels poking out of it, the skin
   * open where they leave. The fortress is kept inside the body, as it is
   * when Bege's crew fire from inside him in episode 401 (chapter 508); in
   * episode 763 (chapter 812) a door opens in his chest, his men run out of
   * it, and the fruit is named. Nothing castle-like beyond the gate.
   */
  'castle-castle-fruit': [
    ...kitBody(CASTLE_BODY, [96, 108, 120], (x, y) => {
      return (
        x > 44
        || CASTLE_BARRELS.every(
          ([top, bottom]) => y <= top - 2 || y >= bottom + 2,
        )
      )
    }),
    ribs(CASTLE_BODY),
    { d: doubleCurl([80, 94], [7, 9], -10), role: 'soft' },
    { d: doubleCurl([80, 120], [8, 10], 13), role: 'soft' },
    { d: doubleCurl([80, 144], [6, 7], 7), role: 'soft' },
    { d: tipCurl(111, 114, -6), role: 'soft' },
    ...sprout(CASTLE_BODY, 6, 'right'),
    {
      d: [
        // The gate: the near jamb, broken where the barrels pass, the arch,
        // the far jamb and the sill.
        'M38 146 L38 139 M38 127 L38 119 M38 107 C38 90 64 90 64 106 L64 146 L38 146',
        // Each barrel out of it: the near edge, the muzzle, the far edge.
        ...CASTLE_BARRELS.map(([top, bottom, muzzle]) => {
          const mid = (top + bottom) / 2
          const lip = muzzle + 4

          return [
            `M${point(50, top)} L${point(lip, top)}`,
            `C${point(muzzle + 1.5, top)} ${point(muzzle, mid - 2.5)} ${point(muzzle, mid)}`,
            `C${point(muzzle, mid + 2.5)} ${point(muzzle + 1.5, bottom)} ${point(lip, bottom)}`,
            `L${point(50, bottom)}`,
            `M${point(lip, top)} C${point(lip + 2, mid - 2)} ${point(lip + 2, mid + 2)} ${point(lip, bottom)}`,
          ].join(' ')
        }),
      ].join(' '),
      role: 'accent',
    },
    // The depth of the gate, inside the arch.
    { d: 'M64 146 L60 142 L60 106 C60 98 52 95 47 97', role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit with a memory pulled out of it: a strip of film drawn up out of
   * its crown beside the stalk and curling over, sprocket ticks along its
   * edges and one frame snipped out, two straight cut ends either side of the
   * gap. In episode 818 Pudding pulls a roll of film out of Reiju's head and
   * cuts out the memory of their meeting.
   */
  'memo-memo-fruit': [
    ...kitBody(MEMO_BODY, [146, 156, 164]),
    waist(MEMO_BODY, 118),
    { d: doubleCurl([80, 102], [7, 8], -8), role: 'soft' },
    { d: doubleCurl([76, 140], [8, 9], 13), role: 'soft' },
    { d: tipCurl(82, 156, -4), role: 'soft' },
    ...sprout(MEMO_BODY, -8, 'left'),
    {
      d: [
        filmPiece(0, SNIP.from),
        filmPiece(SNIP.to, 1),
        ...[0.2, 0.42, 0.88].map((along) => {
          return `M${point(...film(along, SNIP.half))} L${point(...film(along, -SNIP.half))}`
        }),
      ].join(' '),
      role: 'accent',
    },
    {
      d: [...sprockets(0, SNIP.from), ...sprockets(SNIP.to, 1)].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit losing its soul: a hand, closed round a pale, smoke-soft plume
   * of it, pulling it up out of a gap in the near shoulder. In episode 796
   * (chapter 835) Pound tells how Big Mom takes lifespan as soul and puts it
   * into things; she grabs a soul and pulls it out in 789 (chapter 829). No
   * homie and no face.
   */
  'soul-soul-fruit': [
    ...kitBody(
      SOUL_BODY,
      [116, 128, 140],
      (x, y) => x > 80 || y < SOUL_GAP.top - 1 || y > SOUL_GAP.bottom + 1,
    ),
    { d: doubleCurl([81, 96], [11, 10], -8), role: 'soft' },
    { d: doubleCurl([60, 120], [8, 9], 52), role: 'soft' },
    { d: doubleCurl([94, 120], [9, 10], -29), role: 'soft' },
    { d: doubleCurl([79, 145], [9, 8], 7), role: 'soft' },
    ...sprout(SOUL_BODY, 4, 'right'),
    { d: soul(), role: 'accent' },
    { d: SOUL_FIST },
    // The fingers round the plume, one over the next.
    { d: 'M20 68 L38.6 67 M20 74 L39.2 73 M20 79 L39.6 78', role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit half encased in clear hard candy: the candy round its near
   * side and over its crown, cut off in one clean straight edge, a shine
   * down it, and the fruit showing through. No stripe: that is Perospero's
   * cane, not his power. In episode 795 (chapter 834) Perospero threatens to
   * turn Caesar into candy; the candy holding people fast is episode 834
   * (chapter 864), when it pins the Vinsmokes, later in the same arc.
   */
  'lick-lick-fruit': [
    ...kitBody(LICK_BODY, [112, 124, 136]),
    { d: doubleCurl([69, 102], [7, 8], -27), role: 'soft' },
    { d: doubleCurl([62, 130], [7, 9], 59), role: 'soft' },
    { d: tipCurl(79, 145, -5), role: 'soft' },
    { d: doubleCurl([102, 119], [6, 7], 88), role: 'soft' },
    ...sprout(LICK_BODY, 4, 'right'),
    {
      d: `${polyline(trace([80, LICK_BODY.cy], [CANDY.rx, CANDY.ry], [CANDY.from, 360 - CANDY.from, 24]))} Z`,
      role: 'accent',
    },
    // The candy's cut face along the edge, its shine and a glint.
    {
      d: [
        `M${point(CANDY.edge - 4, 66)} L${point(CANDY.edge - 4, 166)}`,
        'M36 100 C32 112 32 128 36 140 M39 92 L41 89',
      ].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit making biscuit: a thick square biscuit pushing out of an open
   * side, its edge crimped and plain, the skin broken round it. In episode
   * 799 Cracker makes biscuits out of thin air and builds his soldiers from
   * them.
   */
  'bis-bis-fruit': [
    ...kitBody(
      BIS_BODY,
      [138, 146],
      (x, y) => Math.hypot(x - 116, y - 112) > 22,
    ),
    { d: doubleCurl([74, 93], [10, 9], -17), role: 'soft' },
    { d: doubleCurl([63, 117], [8, 9], 44), role: 'soft' },
    { d: tipCurl(87, 136, -8), role: 'soft' },
    ...sprout(BIS_BODY, -4, 'left'),
    {
      d: [
        `M${point(...onBiscuit(-BISCUIT.half, -BISCUIT.half))}`,
        ...[
          [-1, -1, 1, -1],
          [1, -1, 1, 1],
          [1, 1, -1, 1],
          [-1, 1, -1, -1],
        ].map(([u0 = 0, v0 = 0, u1 = 0, v1 = 0]) => {
          return crimp(
            onBiscuit(u0 * BISCUIT.half, v0 * BISCUIT.half),
            onBiscuit(u1 * BISCUIT.half, v1 * BISCUIT.half),
          )
        }),
        // Its thickness, along the top and the far side.
        polyline(
          [
            [3 - BISCUIT.half, -3 - BISCUIT.half],
            [7 - BISCUIT.half, -BISCUIT.thick - BISCUIT.half],
            [BISCUIT.half + 6, -BISCUIT.thick - BISCUIT.half],
            [BISCUIT.half + 6, BISCUIT.half - 4],
            [BISCUIT.half + 3, BISCUIT.half - 1],
          ].map(([u = 0, v = 0]) => point(...onBiscuit(u, v))),
        ),
      ].join(' '),
      role: 'accent',
    },
    // Where the skin broke round it.
    { d: 'M96 98 L92 94 M95 126 L90 130', role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit going into a mirror: an oval of glass standing at its far side,
   * the far half of the fruit gone into it, the outline stopping at the glass,
   * and a glint across it. In episode 796 Nami tells how Brûlée made a larger
   * mirror that sucked Carrot inside it.
   */
  'mirror-mirror-fruit': [
    ...kitBody(MIRROR_BODY, [124, 136], (x, y) => {
      return (
        ((x - GLASS.cx) / (GLASS.rx + 1)) ** 2
          + ((y - GLASS.cy) / (GLASS.ry + 1)) ** 2
        > 1
      )
    }),
    { d: doubleCurl([69, 104], [9, 9], -31), role: 'soft' },
    { d: doubleCurl([61, 132], [7, 9], 51), role: 'soft' },
    { d: tipCurl(82, 148, -7), role: 'soft' },
    ...sprout(MIRROR_BODY, -4, 'left'),
    {
      d: polyline(
        trace([GLASS.cx, GLASS.cy], [GLASS.rx, GLASS.ry], [0, 360, 36]),
        true,
      ),
      role: 'accent',
    },
    // A glint across the glass.
    { d: 'M116 78 L132 64 M122 86 L136 74', role: 'soft' },
    { d: 'M52 186 C76 189 118 189 140 186', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit with an albatross's wings: two long wings out of its sides,
   * bent sharply at the wrist and hanging down like arms, the flight
   * feathers fanned at their ends, never spread. In episode 830 (chapter
   * 860) Morgans arrives at the Tea Party with wings that resemble human
   * arms. The wings and nothing else, never the beak or the head.
   */
  'bird-bird-fruit-model-albatross': [
    ...kitBody(ALBATROSS_BODY, [98, 110]),
    ribs(ALBATROSS_BODY),
    { d: doubleCurl([80, 88], [7, 8], -7), role: 'soft' },
    { d: doubleCurl([80, 114], [9, 10], 12), role: 'soft' },
    { d: doubleCurl([80, 139], [7, 8], -10), role: 'soft' },
    { d: tipCurl(49, 120, 6), role: 'soft' },
    { d: tipCurl(110, 121, -6), role: 'soft' },
    ...sprout(ALBATROSS_BODY, 4, 'right'),
    {
      d: `${grown(ALBATROSS_BODY, -1, HANGING_WING)} ${grown(ALBATROSS_BODY, 1, HANGING_WING)}`,
      role: 'accent',
    },
    // The coverts, where the flight feathers start.
    {
      d: 'M9 148 C16 154 28 155 36 150 M151 148 C144 154 132 155 124 150',
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit drawn out in mochi: a thick strand out of its near side, sagging
   * with a fold in it, to a sticky blob at its end that rests on the ground
   * beside the fruit, the outline open where it leaves. In episode 833 (chapter
   * 863) Katakuri's leg stretches out as a tendril of a sticky substance that
   * swallows Luffy's arms and legs, and Jinbe names the fruit. The awakening of
   * episode 855 is the same drawing with the ground turned to mochi.
   */
  'mochi-mochi-fruit': [...MOCHI_FRUIT, shadowUnder(1)],

  /**
   * The fruit wrung like a cloth: the top bulb turned one way and the bottom
   * the other, three twist lines across the waist, and one drop squeezed out
   * under them. In episode 812 Smoothie wrings a liquid out of a woman as if
   * she were a cloth.
   */
  'wring-wring-fruit': [
    ...(
      [
        ...kitBody(WRING_BODY, [146, 156]),
        { d: doubleCurl([79, 95], [8, 8], -4), role: 'soft' },
        { d: tipCurl(63, 146, 7), role: 'soft' },
        ...sprout(WRING_BODY, 6, 'right'),
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, wrung)),
    {
      d: [
        ...[96, 106, 116].map((y) => {
          return [
            `M${wrung(...onRim(WRING_BODY, y, -1))}`,
            `C${point(66, y + 2)} ${point(92, y + 26)}`,
            wrung(...onRim(WRING_BODY, y + 22, 1)),
          ].join(' ')
        }),
        teardrop(84, 150, 4),
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit over an open book that is drawing it in: the book hovers under
   * it, near flat, its pages bowed down at the outer edges. In episode 811
   * Mont-d'Or blocks Luffy with a book that seems to suck him in. The show
   * holds the book over its target; it is drawn under the fruit here so it
   * reads at tile size.
   */
  'book-book-fruit': [
    ...kitBody(BOOK_BODY, [94, 106, 118]),
    { d: doubleCurl([80, 76], [10, 9], -8), role: 'soft' },
    { d: doubleCurl([61, 100], [8, 9], 41), role: 'soft' },
    { d: doubleCurl([94, 101], [8, 9], -37), role: 'soft' },
    { d: doubleCurl([80, 123], [9, 8], 7), role: 'soft' },
    ...sprout(BOOK_BODY, -4, 'left'),
    {
      d: [
        ...[-1, 1].flatMap((way) => [
          page(way, 0),
          `L${point(80 + way * 56, 180)}`,
          page(way, 1),
        ]),
        'M80 152 L80 180',
      ].join(' '),
      role: 'accent',
    },
    {
      d: [-1, 1]
        .flatMap((way) => {
          return [0.3, 0.55, 0.8].map((along) => {
            const y = 152 + 28 * along

            return `M${point(80 + way * 10, y - 4)} C${point(80 + way * 22, y - 8)} ${point(80 + way * 36, y - 8)} ${point(80 + way * 46, y - 4)}`
          })
        })
        .join(' '),
      role: 'soft',
    },
    { d: 'M34 190 C60 193 100 193 126 190', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit with its near side made too hot to touch: the outline wavers
   * there as air over heat does, and three short lines of heat come off it,
   * out and a little up. In episode 834 (chapter 864) Oven heats Pedro's
   * sword until Pedro cannot hold it. The lines stay short and straight at
   * their tips, so it is never fire or steam.
   */
  'heat-heat-fruit': [
    ...kitBody(
      HEAT_BODY,
      [132, 144, 154],
      (x, y) => x > 70 || y < HEAT.top - 1 || y > HEAT.bottom + 1,
    ),
    { d: doubleCurl([79, 98], [6, 7], 85), role: 'soft' },
    { d: doubleCurl([81, 125], [6, 7], 14), role: 'soft' },
    { d: doubleCurl([82, 145], [6, 6], -12), role: 'soft' },
    ...sprout(HEAT_BODY, -4, 'left'),
    {
      d: [
        polyline(
          Array.from({ length: 13 }, (_unused, at) => {
            const y = HEAT.top + ((HEAT.bottom - HEAT.top) * at) / 12
            const [x] = onRim(HEAT_BODY, y, -1)

            return point(x - 1 + 2 * Math.sin(at * 1.8), y)
          }),
        ),
        ...[122, 136, 150].map((y) => heatLine(y)),
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with a plume rising out of its belly: narrow at a neck where it
   * leaves the skin, up beside the fruit and billowing out into a cloud at the
   * top, like a lamp's genie before the figure. In chapter 864 (episode 834)
   * Daifuku's genie comes out of his belt buckle to fight Sanji; the smoke
   * round it is the anime's (episode 834), and the billowing plume is the shape
   * the issue proposed. No figure.
   */
  'puff-puff-fruit': [
    ...kitBody(PUFF_BODY, [134, 144], (x, y) => x < 110 || y < 108 || y > 124),
    { d: doubleCurl([77, 95], [10, 9], -8), role: 'soft' },
    { d: doubleCurl([61, 117], [7, 8], 46), role: 'soft' },
    { d: doubleCurl([95, 117], [8, 8], -39), role: 'soft' },
    { d: doubleCurl([80, 139], [6, 6], 3), role: 'soft' },
    ...sprout(PUFF_BODY, -4, 'left'),
    {
      d: [
        `M${point(...onRim(PUFF_BODY, 110, 1))}`,
        'C128 104 124 94 118 86 C114 80 112 76 114 70',
        billow([
          [114, 70],
          [106, 56],
          [114, 40],
          [130, 32],
          [144, 42],
          [145, 62],
        ]),
        'M145 62 C149 74 148 90 140 102',
        `C134 112 126 120 ${point(...onRim(PUFF_BODY, 122, 1))}`,
      ].join(' '),
      role: 'accent',
    },
    // A fold of the plume where it widens.
    { d: 'M128 112 C136 104 138 94 136 84', role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit turned to food from the seam down: above it the skin, below it a
   * rounded roast swelling wider than the fruit, cut clean across its near end,
   * a hard step in the outline where the two meet. In episode 838 (chapter 868)
   * a young Streusen cuts a log, turns it into meat and eats it. No bone, no
   * cake, and no marbling: the story says meat and nothing more.
   */
  'cook-cook-fruit': [
    ...kitBody(COOK_BODY, [96, 108, 118], (_x, y) => y < SEAM),
    { d: doubleCurl([79, 96], [10, 9], -7), role: 'soft' },
    { d: tipCurl(61, 116, 7), role: 'soft' },
    { d: tipCurl(92, 116, -7), role: 'soft' },
    ...sprout(COOK_BODY, 4, 'right'),
    {
      d: [
        `M${point(...onRim(COOK_BODY, SEAM, -1))}`,
        'C33 128 31 132 31 136',
        'C36 139 38 145 37 150 C36 158 31 165 25 166',
        'C20 166 18 160 19 152 C20 144 25 136 31 136',
        'M25 166 C36 176 56 178 70 176 C90 182 116 176 126 164',
        'C136 152 134 136',
        point(...onRim(COOK_BODY, SEAM, 1)),
      ].join(' '),
      role: 'accent',
    },
    // Where the skin stops, across the front, and a shine on the roast.
    {
      d: [
        `M${point(...onRim(COOK_BODY, SEAM, -1))}`,
        'C60 134 102 134',
        point(...onRim(COOK_BODY, SEAM, 1)),
        'M118 150 C114 158 106 164 96 166',
      ].join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * The gourd pierced by three thin soot obelisks shot up from the ground,
   * four-sided and capped, their far faces hatched because soot is black,
   * and a little loose soot at their feet. Karasu leaves soot between his
   * enemies' feet and drives it up as Obelisusu in episode 1117 (chapter
   * 1083), where the fruit is named.
   */
  'soot-soot-fruit': [
    ...kitBody(SOOT_BODY, [126, 138, 148], (x, y) => !behindObelisk(x, y)),
    { d: tipCurl(71, 100, 7), role: 'soft' },
    { d: doubleCurl([71, 128], [6, 7], 77), role: 'soft' },
    { d: tipCurl(70, 150, -5), role: 'soft' },
    ...sprout(SOOT_BODY, -8, 'left'),
    {
      d: OBELISKS.map((one) => obelisk(one, 'outline')).join(' '),
      role: 'accent',
    },
    { d: OBELISKS.map((one) => obelisk(one, 'edge')).join(' '), role: 'soft' },
    { d: OBELISKS.map((one) => obeliskShade(one)).join(' '), role: 'ambient' },
    // Loose soot along the ground at their feet, where it was left: the
    // ground line, in place of a shadow.
    {
      d: billow([
        [12, 179],
        [30, 175],
        [40, 178],
        [70, 179],
        [80, 177],
        [104, 178],
        [124, 176],
        [148, 179],
      ]),
      role: 'ambient',
      dashed: true,
    },
  ],

  /**
   * The fruit roused: three sticks raised out of its near rim, the skin open
   * where they come out, and a burst of short rays over them. In episode 880
   * (chapter 904) Belo Betty's words of encouragement rouse the townspeople
   * of Lulusia, who take up sticks and drive the pirates off. The power shows
   * only in what it rouses, so the sticks are what is drawn; no flag, which
   * is hers and not the fruit's.
   */
  'pump-pump-fruit': [
    ...kitBody(PUMP_BODY, [116, 128, 140], (x, y) => {
      for (const { at } of STICKS) {
        const [bx, by] = stickBase(at)

        if (Math.hypot(x - bx, y - by) < 4) {
          return false
        }
      }

      return true
    }),
    ribs(PUMP_BODY),
    { d: doubleCurl([80, 103], [9, 10], -8), role: 'soft' },
    { d: doubleCurl([79, 132], [9, 10], 9), role: 'soft' },
    { d: tipCurl(51, 123, -6), role: 'soft' },
    { d: tipCurl(106, 133, 5), role: 'soft' },
    ...sprout(PUMP_BODY, 8, 'right'),
    {
      d: `${STICKS.map((one) => stick(one)).join(' ')} ${ROUSING_RAYS}`,
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * The street pushed up like clay: it rolls up into a wave at the fruit's
   * foot and curls over the near side of it, the paving still on its face,
   * the outline lost where it folds over. In episode 880 (chapter 904)
   * Morley plants her trident in the street of Lulusia and moves it like
   * clay, driving the Peachbeard Pirates back with a wave of it. No trident,
   * which is hers and not the fruit's.
   */
  'push-push-fruit': [
    ...kitBody(PUSH_BODY, [130, 142, 152], (x, y) => y < heightOn(BANK, x) - 2),
    { d: doubleCurl([80, 95], [7, 8], 84), role: 'soft' },
    { d: tipCurl(86, 119, -7), role: 'soft' },
    { d: tipCurl(91, 140, 5), role: 'soft' },
    ...sprout(PUSH_BODY, 4, 'right'),
    {
      d: [
        polyline(alongChain(PUSH_WAVE, 30).map(([x, y]) => point(x, y))),
        polyline(alongChain(PUSH_FACE, 8).map(([x, y]) => point(x, y))),
      ].join(' '),
      role: 'accent',
    },
    { d: PAVING, role: 'soft' },
    {
      d: 'M6 176 L154 176 M96 174 L100 169 L106 170 L108 174 Z M118 174 L121 171 L125 173 Z',
      role: 'ambient',
    },
  ],

  /**
   * A dango pinched out of the near flank on a narrow neck of dough, a crease
   * where it is pinched, and two finished dumplings piled on the other side of
   * the fruit, one resting on the other. Tama pinches a millet dumpling off her
   * cheek and feeds Hihimaru in episode 893 (chapter 911), where the record
   * opens. The dumplings sit one above the other, never side by side.
   */
  'millet-millet-fruit': [
    ...kitBody(
      MILLET_BODY,
      [94, 102, 144, 154],
      (x, y) => x < 80 || y < MILLET_NECK.top || y > MILLET_NECK.bottom,
    ),
    { d: doubleCurl([79, 94], [10, 9], 7), role: 'soft' },
    { d: doubleCurl([61, 119], [8, 9], 43), role: 'soft' },
    { d: doubleCurl([96, 120], [9, 9], -38), role: 'soft' },
    { d: doubleCurl([79, 144], [9, 8], -3), role: 'soft' },
    ...sprout(MILLET_BODY, 3, 'left'),
    {
      d: [
        `M${point(...onRim(MILLET_BODY, MILLET_NECK.top, 1))}`,
        'C128 110 131 113 133 114 C134 104 152 104 152 120',
        'C152 136 134 136 133 126 C131 127 128 130',
        point(...onRim(MILLET_BODY, MILLET_NECK.bottom, 1)),
        ...MILLET_DUMPLINGS.map(([x, y, r]) => ring(x, y, r)),
      ].join(' '),
      role: 'accent',
    },
    // The pinch at the neck, and a shine on each dumpling.
    {
      d: 'M132 115 C134 118 134 123 132 126 M139 111 C143 109 147 111 148 114 M28 144 C31 142 34 143 35 145 M19 164 C22 161 26 161 28 163',
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * Straw bursting out of the near side: long, stiff stalks fanning out from
   * one root inside the split skin, each split at its tip, and a few short
   * ones between. Hawkins draws straw from his body in episodes 401–402
   * (chapters 508–509) and names the fruit in episode 898 (chapter 913); no
   * doll, wound or later straw weapon is drawn here.
   */
  'straw-straw-fruit': [
    ...kitBody(
      STRAW_BODY,
      [92, 104, 144, 154],
      (x, y) => x > 80 || y < 106 || y > 136,
    ),
    ribs(STRAW_BODY),
    { d: doubleCurl([79, 101], [9, 10], 12), role: 'soft' },
    { d: doubleCurl([80, 128], [9, 10], -17), role: 'soft' },
    { d: tipCurl(53, 134, 5), role: 'soft' },
    { d: tipCurl(108, 116, -6), role: 'soft' },
    ...sprout(STRAW_BODY, 5, 'right'),
    { d: STRAWS.map((one) => stalk(one, true)).join(' '), role: 'accent' },
    { d: SHORT_STRAWS.map((one) => stalk(one, false)).join(' '), role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The dorsal sail grown from the far rim, tall ribs inside a continuous
   * rounded membrane. Page One walks the Flower Capital in beast form in
   * episode 924 (chapters 929–930). No later tail redesign is included.
   */
  'dragon-dragon-fruit-ancient-model-spinosaurus': [
    ...kitBody(
      SPINOSAURUS_BODY,
      [142, 154],
      (x, y) => x < 80 || y < 82 || y > 136,
    ),
    { d: doubleCurl([73, 104], [10, 9], -15), role: 'soft' },
    { d: doubleCurl([59, 130], [8, 9], 52), role: 'soft' },
    { d: doubleCurl([89, 132], [9, 10], -41), role: 'soft' },
    { d: tipCurl(80, 153, 5), role: 'soft' },
    ...sprout(SPINOSAURUS_BODY, -7, 'left'),
    {
      d: billow([
        onRim(SPINOSAURUS_BODY, 82, 1),
        [108, 56],
        [117, 38],
        [129, 40],
        [139, 58],
        [143, 82],
        [140, 107],
        [130, 124],
        onRim(SPINOSAURUS_BODY, 136, 1),
      ]),
      role: 'accent',
    },
    {
      d: 'M110 60 L111 103 M119 46 L121 114 M131 53 L130 121 M139 81 L136 125',
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * Eight necks looping up from the fruit's rim and back, four each side of
   * the stalk. Orochi attacks the banquet in serpent form in episode 927
   * (chapter 932). Never heads or faces, and no neck is cut from the count.
   */
  'snake-snake-fruit-mythical-model-yamata-no-orochi': [
    ...kitBody(OROCHI_BODY, [136, 148, 160], (_x, y) => y < 104 || y > 119),
    ribs(OROCHI_BODY),
    { d: doubleCurl([80, 107], [9, 9], -2), role: 'soft' },
    { d: doubleCurl([78, 132], [9, 10], 12), role: 'soft' },
    { d: doubleCurl([80, 152], [7, 6], -5), role: 'soft' },
    ...sprout(OROCHI_BODY, 0, 'right'),
    { d: OROCHI_LOOPS, role: 'accent' },
    shadowUnder(1),
  ],

  /**
   * A long scaled body grown from the far shoulder, up and over the fruit in
   * two waves, clear of the crown, to the tip of its tail. Kaido flies to
   * Okobore in his dragon form in episode 912 (chapter 921), before the
   * fruit is named in episode 1014 (chapter 999). The body only, never the
   * head, horns or whiskers.
   */
  'fish-fish-fruit-mythical-model-azure-dragon': [
    ...kitBody(
      AZURE_DRAGON_BODY,
      [146, 157],
      (x, y) => x < 80 || y < 93 || y > 107,
    ),
    { d: doubleCurl([81, 99], [10, 9], -8), role: 'soft' },
    { d: doubleCurl([62, 125], [8, 9], 25), role: 'soft' },
    { d: doubleCurl([94, 124], [8, 9], -39), role: 'soft' },
    { d: doubleCurl([79, 151], [9, 8], 3), role: 'soft' },
    ...sprout(AZURE_DRAGON_BODY, -6, 'left'),
    { d: limbOutline(AZURE_DRAGON_LIMB, 48), role: 'accent' },
    { d: dragonScales(), role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The lower half gone past ripe: sagging lower and wider than the foot it
   * was, more on the near side, soft and creased, its bottom edge crumbling
   * open, crumbs falling into a pit below it. Shinobu decays the ground into a
   * pit to escape Kaido's breath in episode 916 (chapter 924). Curls stay high,
   * away from the sagging lower edge.
   */
  'ripe-ripe-fruit': [
    ...kitBody(RIPE_BODY, [100, 112, 124], (_x, y) => y < RIPE_SAG),
    { d: doubleCurl([78, 103], [6, 7], 78), role: 'soft' },
    { d: doubleCurl([76, 125], [8, 8], 15), role: 'soft' },
    { d: tipCurl(85, 145, -6), role: 'soft' },
    ...sprout(RIPE_BODY, -3, 'left'),
    {
      d: [
        `M${point(...onRim(RIPE_BODY, RIPE_SAG, -1))}`,
        'C46 146 46 162 54 168 L58 165 L62 170 L67 165 L72 167',
        'M81 164 L86 166 L90 161 L96 163 C106 158 109 146',
        point(...onRim(RIPE_BODY, RIPE_SAG, 1)),
        'M64 175 L68 172 L71 177 Z M77 171 L80 169 L82 172 Z',
        'M51 184 C65 175 99 175 113 184 C96 189 68 189 51 184 Z',
      ].join(' '),
      role: 'accent',
    },
    // Short creases in the soft skin, at odd heights and angles.
    {
      d: 'M55 144 C59 147 60 151 59 155 M97 138 C99 141 99 145 97 148 M66 155 C68 158 68 161 66 163',
      role: 'soft',
    },
    { d: 'M65 183 L70 179 M78 185 L83 179 M93 184 L98 180', role: 'ambient' },
  ],

  /**
   * Two wings with straight bony leading edges and leathery membranes, grown
   * from the shoulders. King flies into Big Mom's ship in episode 924
   * (chapter 930). Leathery wings, never the falcon's feathers or a head.
   */
  'dragon-dragon-fruit-ancient-model-pteranodon': [
    ...kitBody(PTERANODON_BODY, [152, 160], (_x, y) => y < 104 || y > 148),
    { d: doubleCurl([80, 109], [10, 9], -13), role: 'soft' },
    { d: doubleCurl([64, 133], [7, 8], 38), role: 'soft' },
    { d: doubleCurl([96, 133], [7, 8], -33), role: 'soft' },
    { d: tipCurl(81, 148, -5), role: 'soft' },
    ...sprout(PTERANODON_BODY, 0, 'right'),
    {
      d: `${grown(PTERANODON_BODY, -1, LEATHER_WING)} ${grown(PTERANODON_BODY, 1, LEATHER_WING)}`,
      role: 'accent',
    },
    // The membrane stretched between the leading bone and the trailing rim.
    { d: 'M12 76 L26 110 M148 76 L134 110', role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The long neck grown out of the near shoulder, thick at the root and
   * rising in an S. Queen becomes a brachiosaurus in episode 944 (chapter
   * 945). The neck and nothing else, never the head, and nothing it does
   * later.
   */
  'dragon-dragon-fruit-ancient-model-brachiosaurus': [
    ...kitBody(
      BRACHIOSAURUS_BODY,
      [122, 136, 150],
      (x, y) => x > 80 || y < 95 || y > 125,
    ),
    { d: doubleCurl([82, 112], [7, 8], 82), role: 'soft' },
    { d: doubleCurl([79, 141], [9, 8], -10), role: 'soft' },
    { d: tipCurl(78, 157, 4), role: 'soft' },
    ...sprout(BRACHIOSAURUS_BODY, 6, 'right'),
    { d: limbOutline(BRACHIOSAURUS_NECK, 30), role: 'accent' },
    shadowUnder(1),
  ],

  /**
   * The fruit whole, and its far shoulder going: the skin there comes away
   * in curved flakes that drift up and off, smaller and further apart, to
   * specks.
   * Toki sends her son and four retainers forward in time in episode 910
   * (chapter 920). Nothing missing below, and no second outline.
   */
  'time-time-fruit': [
    ...kitBody(
      TIME_BODY,
      [114, 132, 146],
      (x, y) => x < 80 || y < 83 || y > 105,
    ),
    { d: doubleCurl([79, 98], [8, 8], 5), role: 'soft' },
    { d: tipCurl(75, 120, -7), role: 'soft' },
    { d: doubleCurl([79, 143], [10, 9], -4), role: 'soft' },
    ...sprout(TIME_BODY, -4, 'left'),
    {
      d: [
        ...TIME_PIECES.map((piece) => flakeOf(piece)),
        ...TIME_SPECKS.map(([x, y]) => speck(x, y)),
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * A heavy forepaw grown from the lower near side, resting with its claws
   * out. Who's-Who lounges in beast form in episode 1013 (chapter 998); his
   * claws retract, and his clawed fingers are out as he fights Jinbe in
   * episodes 1039–1040 (chapters 1017–1018), later in the same arc. Fangs
   * would read as a mouth, so the paw carries it. The tail stays out of
   * this composition.
   */
  'cat-cat-fruit-ancient-model-sabre-tooth-tiger': [
    ...kitBody(
      SABRE_BODY,
      [94, 106, 118],
      (x, y) => x > 80 || y < 126 || y > 151,
    ),
    ribs(SABRE_BODY, 142),
    { d: doubleCurl([80, 89], [9, 9], -6), role: 'soft' },
    { d: doubleCurl([80, 116], [9, 10], 8), role: 'soft' },
    { d: tipCurl(77, 137, 6), role: 'soft' },
    { d: tipCurl(106, 125, -5), role: 'soft' },
    ...sprout(SABRE_BODY, 4, 'right'),
    {
      d: [
        `M${point(...onRim(SABRE_BODY, 126, -1))}`,
        'C30 134 27 145 28 155 C16 155 10 162 10 170',
        'C10 176 18 177 23 174 C27 178 35 178 39 174',
        'C43 177 51 176 53 171 C60 163 61 156',
        point(...onRim(SABRE_BODY, 151, -1)),
        ...SABRE_CLAWS.map(([x, y]) => {
          return `M${point(x, y)} C${point(x - 4, y - 1)} ${point(x - 7, y + 1)} ${point(x - 7, y + 6)}`
        }),
      ].join(' '),
      role: 'accent',
    },
    // Toe creases on the resting paw.
    {
      d: 'M24 174 C26 168 24 164 22 162 M40 173 C41 168 39 164 36 162',
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * Two clawed forelimbs gripping the fruit, grown from its shoulders, bent at
   * the elbow, hooked claws on each hand over the flank. Ulti's claws pin Luffy
   * by the shoulders in chapter 983, pages 14–15 (episode 990). Never the
   * head's dome or a ring of knobs.
   */
  'dragon-dragon-fruit-ancient-model-pachycephalosaurus': [
    ...kitBody(PACHY_BODY, [148, 154], (_x, y) => y < 100 || y > 140),
    { d: doubleCurl([80, 95], [11, 9], -3), role: 'soft' },
    { d: doubleCurl([72, 118], [9, 9], 17), role: 'soft' },
    { d: tipCurl(92, 138, -5), role: 'soft' },
    { d: tipCurl(75, 148, 7), role: 'soft' },
    ...sprout(PACHY_BODY, 3, 'right'),
    {
      d: `${grown(PACHY_BODY, -1, GRIPPING_ARM)} ${grown(PACHY_BODY, 1, GRIPPING_ARM)}`,
      role: 'accent',
    },
    // The elbows, folded down rather than spread as wings.
    {
      d: [-1, 1]
        .map((way) => {
          return `M${point(80 + way * 56, 108)} C${point(80 + way * 58, 116)} ${point(80 + way * 56, 122)} ${point(80 + way * 52, 126)}`
        })
        .join(' '),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * A wide bony frill, fanned out behind the far shoulder and off to one
   * side, so the fruit is a body with a plate behind it and never a head in
   * a ruff. Sasaki turns into a triceratops in episode 1012 (chapter 998).
   * No horns, and none of the later spinning.
   */
  'dragon-dragon-fruit-ancient-model-triceratops': [
    ...kitBody(
      TRICERATOPS_BODY,
      [137, 149],
      (x, y) => x < 80 || y < 80 || y > 116,
    ),
    { d: doubleCurl([77, 108], [10, 9], -15), role: 'soft' },
    { d: tipCurl(61, 126, -7), role: 'soft' },
    { d: doubleCurl([90, 129], [7, 8], -44), role: 'soft' },
    { d: tipCurl(75, 148, 5), role: 'soft' },
    ...sprout(TRICERATOPS_BODY, -5, 'left'),
    {
      d: polyline([
        point(...onRim(TRICERATOPS_BODY, 80, 1)),
        ...frillRim(),
        point(...onRim(TRICERATOPS_BODY, 116, 1)),
      ]),
      role: 'accent',
    },
    {
      d: polyline(
        Array.from({ length: 11 }, (_unused, at) => {
          const angle =
            FRILL.from + 8 + ((FRILL.to - FRILL.from - 20) * at) / 10

          return point(...frillAt(angle, FRILL.r - 9))
        }),
      ),
      role: 'soft',
    },
    shadowUnder(1),
  ],

  /**
   * Eight stout, bent legs grown from the rim and set on the ground, four
   * each side. Black Maria's spider form appears in episode 1013 (chapter
   * 998). No human torso, spider face, silk trap or later weapon.
   */
  'spider-spider-fruit-ancient-model-rosamygale-grauvogeli': [
    ...kitBody(SPIDER_BODY, [144, 151], (_x, y) => y < 92 || y > 139),
    { d: doubleCurl([80, 90], [10, 10], -11), role: 'soft' },
    { d: doubleCurl([63, 115], [7, 8], 31), role: 'soft' },
    { d: doubleCurl([95, 113], [9, 10], -21), role: 'soft' },
    { d: doubleCurl([80, 139], [9, 8], 0), role: 'soft' },
    ...sprout(SPIDER_BODY, -3, 'left'),
    { d: spiderLegs(), role: 'accent' },
    shadowUnder(1),
  ],

  /**
   * The real fruit, seen once in a flashback in episode 976: the foot of a
   * gourd, dark above with fishhooks on it and light below with curls, its
   * stalk a crossbar wound up at one end and down at the other. The light
   * sits on the near shoulder and the far side is hatched, as on the other
   * real fruits.
   */
  'brush-brush-fruit': [
    {
      d: [
        'M74 64 C76 80 60 90 44 104 C28 118 26 142 40 154',
        'C52 164 66 166 80 166 C94 166 108 164 120 154',
        'C134 142 132 118 116 104 C100 90 84 80 86 64 Z',
      ].join(' '),
    },
    {
      // The edge of the dark half, hanging in scallops.
      d: [
        `M${point(31, DRIP_Y)}`,
        ...Array.from({ length: 5 }, (_unused, at) => {
          const from = 31 + at * 19.6
          const to = from + 19.6

          return `C${point(from + 3, DRIP_Y + 9)} ${point(to - 3, DRIP_Y + 9)} ${point(to, DRIP_Y)}`
        }),
      ].join(' '),
      role: 'soft',
    },
    {
      d: [
        fishhook(60, 110),
        fishhook(74, 100),
        fishhook(90, 100),
        fishhook(104, 110),
      ].join(' '),
      role: 'accent',
    },
    // The light on the near shoulder, and the far side turning away.
    { d: 'M58 95 C53 99 49 104 47 110', role: 'soft' },
    {
      d: ['M124 120 L116 110', 'M118 121 L110 111', 'M125 146 L118 139'].join(
        ' ',
      ),
      role: 'ambient',
    },
    {
      d: [tipCurl(53, 143, 9), tipCurl(80, 146, -9), tipCurl(107, 143, 9)].join(
        ' ',
      ),
      role: 'soft',
    },
    {
      d: [
        'M80 64 L80 54',
        'M80 54 C70 54 60 54 54 50 C48 46 50 38 56 38 C62 38 62 46 57 45',
        'M80 54 C92 54 102 54 108 58 C114 62 112 70 106 70 C100 70 100 63 105 63',
      ].join(' '),
    },
    shadowUnder(1),
  ],

  /**
   * The fruit with the deity's tail: one great plume grown out of its far
   * lower side and arched over the crown, notched with fur, and a trail of
   * cold air streaming off the near shoulder. In episode 1041 (chapter 1019)
   * Yamato takes his hybrid form, a large tail and a ribbon of cold air
   * round his shoulders, and Kaido names the fruit in episode 1042 (chapter
   * 1020). The tail and the cold air, never the head, the horns or the ice.
   */
  'dog-dog-fruit-model-okuchi-no-makami': [
    ...kitBody(MAKAMI_BODY, [98, 110, 122]),
    { d: doubleCurl([80, 98], [11, 10], -6), role: 'soft' },
    { d: doubleCurl([62, 124], [9, 10], 41), role: 'soft' },
    { d: doubleCurl([94, 122], [9, 10], -45), role: 'soft' },
    { d: doubleCurl([79, 147], [10, 8], -6), role: 'soft' },
    ...sprout(MAKAMI_BODY, -4, 'left'),
    {
      d: [
        limbOutline(MAKAMI_TAIL, 32, (step, way) => {
          const notches = way > 0 ? MAKAMI_FUR.outer : MAKAMI_FUR.inner

          return notches.includes(step) ? 0.7 : 1
        }),
        limbOutline(MAKAMI_COLD, 24),
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * Scrap packed onto the shoulder and clenched into a fist of bent plates,
   * a barrel and a blade jutting out of it. Kid gathers weapons into a metal
   * arm in episodes 398–399 (chapters 504–505) and fights with giant scrap
   * arms through the raid on Onigashima, before the record's threshold at
   * 1058. No flying scraps, magnetic lettering or awakened technique.
   */
  'magnet-magnet-fruit': [
    ...kitBody(MAGNET_BODY, [142, 154], (x, y) => x < 80 || y < 90 || y > 137),
    { d: doubleCurl([78, 89], [8, 8], 14), role: 'soft' },
    { d: doubleCurl([72, 116], [6, 8], 77), role: 'soft' },
    { d: doubleCurl([79, 140], [9, 7], -16), role: 'soft' },
    ...sprout(MAGNET_BODY, -5, 'left'),
    {
      d: [
        'M104 91 L110 78 L144 76 L151 82',
        'L154 86 L154 96 L150 99 L154 101 L154 110 L150 112',
        'L154 114 L154 123 L150 125 L153 129 L150 136 L110 138',
        'M150 99 L134 99 M150 112 L134 112 M150 125 L136 125',
        'M112 121 L139 113 L141 122 L115 130',
        'M114 88 L126 85 L128 96 L118 104',
        'M111 80 L99 70 L103 64 L117 77',
        'M110 138 L105 150 L112 153 L117 138',
      ].join(' '),
      role: 'accent',
    },
    // The far faces of the scrap, turned away from the light.
    {
      d: 'M148 106 L143 101 M148 119 L143 114 M142 134 L137 129',
      role: 'ambient',
    },
    shadowUnder(1),
  ],

  /**
   * The fruit's foot turned to wood and flaring out into roots along the
   * ground, bark on them and three leaves, two on short shoots. In episodes
   * 1080–1081 (chapters 1053–1054) Ryokugyu's roots ensnare and drain his
   * opponents, and his body takes on the traits of trees, wood to foliage. The
   * roots lie flat and leaf, with no curled tips, so they never read as
   * tentacles. No fireproofing, regeneration or flower propeller.
   */
  'woods-woods-fruit': [
    ...kitBody(WOODS_BODY, [94, 106, 118], (_x, y) => y < 136),
    { d: doubleCurl([80, 88], [11, 10], -4), role: 'soft' },
    { d: doubleCurl([63, 112], [8, 9], 44), role: 'soft' },
    { d: doubleCurl([94, 110], [8, 9], -35), role: 'soft' },
    ...sprout(WOODS_BODY, 3, 'right'),
    {
      d: [
        `M${point(...onRim(WOODS_BODY, 136, -1))}`,
        'C52 146 46 152 36 155 C26 157 16 157 8 159',
        'C18 161 30 162 40 162 C46 162 50 166 48 171',
        'C46 175 42 178 38 180 C46 179 54 174 60 168',
        'C66 164 72 166 76 170 C78 174 80 178 82 181',
        'C86 175 90 169 96 166 C104 164 112 168 118 173',
        'C121 175 124 177 128 178 C124 172 118 166 122 163',
        'C132 162 142 161 152 159 C144 157 134 157 124 155',
        'C114 152 108 146',
        point(...onRim(WOODS_BODY, 136, 1)),
        'M24 157 L18 145 M138 158 L143 146',
        'M18 145 C16 138 19 133 25 131 C26 137 23 142 18 145',
        'M143 146 C142 139 138 135 132 135 C132 141 137 145 143 146',
        'M104 165 C107 159 112 157 118 158 C115 164 110 166 104 165',
      ].join(' '),
      role: 'accent',
    },
    // Bark where the skin is becoming wood, and along the near roots.
    {
      d: 'M68 136 C66 142 62 148 56 152 M90 137 C94 143 100 148 108 151 M44 159 C34 159 24 159 16 159 M62 170 C66 168 70 170 72 173',
      role: 'soft',
    },
    {
      d: 'M146 160 L140 157 M132 160 L126 157 M122 172 L116 168 M90 173 L86 170',
      role: 'ambient',
    },
  ],

  /**
   * The upper bulb swollen into a brain, lobed all round, its folds in soft
   * lines and the stalk set on top; the lower bulb stays a fruit. In episode
   * 1097 (chapter 1067) Vegapunk explains that his brain keeps growing with
   * everything he learns.
   */
  'brain-brain-fruit': [
    ...(
      [
        { d: outline(BRAIN_BODY, (_x, y) => y > 118) },
        hatching(BRAIN_BODY, [140, 152]),
        { d: doubleCurl([78, 136], [9, 8], 3), role: 'soft' },
        { d: tipCurl(79, 154, -7), role: 'soft' },
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, brainBulb)),
    ...sprout(BRAIN_BODY, -3, 'left').map((stroke) =>
      tipped(stroke, (x, y) => point(x, y - 17)),
    ),
    {
      d: `${billow([
        [61, 118],
        [42, 113],
        [32, 98],
        [38, 82],
        [56, 71],
        [75, 68],
      ])} ${billow([
        [85, 68],
        [104, 71],
        [122, 82],
        [128, 98],
        [118, 113],
        [99, 118],
      ])}`,
      role: 'accent',
    },
    // The folds of the brain, none level with another.
    {
      d: [
        'M80 71 C77 82 83 92 80 106',
        'M42 96 C48 90 54 99 60 93 C64 89 68 95 71 91',
        'M54 80 C59 76 64 83 70 80',
        'M90 84 C96 80 100 89 107 85 C111 82 115 87 119 90',
        'M88 105 C94 100 99 108 105 103',
      ].join(' '),
      role: 'soft',
    },
    { d: 'M122 100 L115 93 M117 110 L110 103', role: 'ambient' },
    shadowUnder(1),
  ],

  /**
   * The fruit half young and half old: the near half plump, with its shine,
   * the far half shrunk in, puckered at the rim and creased, the outline
   * stepping in where the two meet at the crown and the foot. Bonney turns
   * people old and young from episode 401 (chapter 507), long before the
   * fruit opens at 1133/1099. No decay marks.
   */
  'age-age-fruit': [
    { d: outline(AGE_BODY, (x) => x <= 80) },
    crown(AGE_BODY, [80, 160]),
    shine(AGE_BODY),
    ribs(AGE_BODY, 148, [-1]),
    { d: tipCurl(71, 94, 6), role: 'soft' },
    { d: doubleCurl([69, 124], [8, 8], 79), role: 'soft' },
    { d: tipCurl(51, 109, -5), role: 'soft' },
    ...sprout(AGE_BODY, -4, 'left'),
    {
      d: [
        `M${point(80, crownY(AGE_BODY))} L${aged(80, crownY(AGE_BODY))}`,
        tipped({ d: outline(AGE_BODY, (x) => x >= 80) }, aged).d,
        `M${aged(80, bottomOf(AGE_BODY))} L${point(80, bottomOf(AGE_BODY))}`,
      ].join(' '),
      role: 'accent',
    },
    // Creases where the far half has shrunk, at odd heights and slants.
    {
      d: 'M92 88 C96 91 99 95 100 100 M86 114 C91 113 96 115 100 119 M95 134 C98 136 100 140 100 144',
      role: 'soft',
    },
    { d: 'M108 104 L101 97 M108 126 L101 119', role: 'ambient' },
    shadowUnder(1),
  ],

  /** A lash drives the pear sideways, as Kujaku commands objects in 1113/1080. */
  'whip-whip-fruit': [
    ...(
      [
        ...kitBody(WHIP_BODY, [101, 113, 145], (_x, y) => y < 120 || y > 133),
        { d: doubleCurl([80, 103], [7, 8], 78), role: 'soft' },
        { d: doubleCurl([79, 145], [9, 7], -2), role: 'soft' },
        ...sprout(WHIP_BODY, -4, 'left'),
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, whipped)),
    {
      d: 'M12 110 C33 104 47 143 81 128 C108 116 128 137 142 115 L149 100 M143 98 L151 91 M149 108 L154 106',
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /** Three low sweeps split into nine tips: Devon’s fox in episode 917/925. */
  'dog-dog-fruit-mythical-model-nine-tailed-fox': [
    ...(
      [
        ...kitBody(
          FOX_BODY,
          [92, 104, 116],
          (x, y) => x < 80 || y < 129 || y > 151,
        ),
        { d: doubleCurl([80, 94], [10, 10], -12), role: 'soft' },
        { d: doubleCurl([64, 118], [8, 9], 37), role: 'soft' },
        { d: doubleCurl([94, 118], [8, 9], -41), role: 'soft' },
        { d: doubleCurl([78, 142], [9, 8], 6), role: 'soft' },
        ...sprout(FOX_BODY, -4, 'left'),
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, foxSide)),
    {
      d: [
        `M${foxSide(...onRim(FOX_BODY, 129, 1))} C100 116 119 111 136 105 L129 119 L149 113 L138 129 L153 127 C137 146 111 151 82 141`,
        'M82 139 C105 136 122 140 147 145 L134 151 L153 158 L136 161 L149 173 C125 175 101 163 78 148',
        `M78 147 C98 157 118 168 132 178 L116 177 L126 188 L108 182 L112 194 C93 183 80 166 ${foxSide(...onRim(FOX_BODY, 151, 1))}`,
      ].join(' '),
      role: 'accent',
    },
    tipped(shadowUnder(1), foxSide),
  ],

  /**
   * Liquor arcing out of the open crown, as out of a flask, and falling in
   * drops. Shot gulps liquor and spits it back out in episode 1121 (chapter
   * 1087); the fire he lights it with is left out, so the drawing is never
   * read as a fire fruit.
   */
  'gabu-gabu-fruit': [
    { d: outline(GABU_BODY) },
    crown(GABU_BODY, [80, 94]),
    shine(GABU_BODY),
    hatching(GABU_BODY, [106, 121, 148]),
    { d: doubleCurl([80, 103], [9, 8], 4), role: 'soft' },
    { d: tipCurl(77, 126, -7), role: 'soft' },
    { d: doubleCurl([80, 147], [10, 9], -7), role: 'soft' },
    ...sprout(GABU_BODY, -5, 'left'),
    {
      d: 'M86 79 C94 56 124 52 130 70 C133 79 133 88 130 97 C129 101 125 101 125 97 C126 90 126 82 123 75 C119 64 100 64 93 80 M121 106 C119 110 119 113 121.5 113 C124 113 124 110 121 106 M133 107 C131 111 131 114 133.5 114 C136 114 136 111 133 107 M127 119 C125 123 125 126 127.5 126 C130 126 130 123 127 119',
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * A giant standing in the sea up to its middle, the waves breaking against
   * it, and an ordinary fruit bobbing on the swell beside it for scale. Wolf
   * stands on the seabed with his head out of the water in episode 513
   * (chapter 595); the fruit is named in 1113/1080. No shadow: the sea is
   * its ground.
   */
  'huge-huge-fruit': [
    ...(
      [
        ...kitBody(HUGE_BODY, [90, 102, 114], (_x, y) => y < 120),
        { d: doubleCurl([78, 90], [8, 7], -13), role: 'soft' },
        { d: doubleCurl([73, 109], [8, 7], 12), role: 'soft' },
        { d: tipCurl(96, 109, -5), role: 'soft' },
        ...sprout(HUGE_BODY, 5, 'right'),
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, gigantic)),
    {
      d: 'M8 127 C18 121 28 133 38 127 C46 122 56 132 66 127 C76 122 86 132 96 127 C104 122 112 132 122 127 C130 122 140 132 152 127 M40 122 C37 116 39 111 44 109 M106 122 C109 116 107 111 102 109',
      role: 'accent',
    },
    // A plain fruit, not another power: bobbing on the swell, it gives the scale.
    {
      d: `${tipped({ d: outline(HUGE_BODY, (_x, y) => y < 136) }, (x, y) => point(137 + (x - 80) * 0.2, 117 + (y - 110) * 0.2)).d} M137 108 L138 104`,
    },
    {
      d: 'M14 148 C26 142 38 154 50 148 C62 142 74 154 86 148 C98 142 110 154 122 148 C130 144 138 150 146 148 M30 168 C42 162 54 174 66 168 C78 162 90 174 102 168 C112 163 122 172 132 168',
      role: 'ambient',
      dashed: true,
    },
  ],

  /**
   * The fruit's foot sunk into a slab of island rock with cliff faces, and a
   * palm on it, as Hachinosu has. Pizarro merges with Hachinosu in episode
   * 1113 (chapter 1080). No skull rock, which would be a face, and none of
   * the arms he raises from the ground in 1121. No shadow: the slab is its
   * ground.
   */
  'island-island-fruit': [
    ...kitBody(ISLAND_BODY, [99, 113, 129], (_x, y) => y < 153),
    { d: doubleCurl([79, 105], [10, 9], -15), role: 'soft' },
    { d: doubleCurl([64, 130], [9, 9], 42), role: 'soft' },
    { d: doubleCurl([96, 129], [8, 9], -36), role: 'soft' },
    ...sprout(ISLAND_BODY, -5, 'left'),
    {
      d: [
        'M65 152 L46 149 L26 152 L10 162 L28 166 L52 164 L74 170 L98 165 L122 169 L150 162 L140 153 L118 149 L95 152',
        'M10 162 L16 178 L30 186 L56 184 L80 190 L104 184 L124 188 L142 178 L150 162',
        'M52 164 L56 184 M98 165 L104 184 M122 169 L124 188',
      ].join(' '),
      role: 'accent',
    },
    // A palm, as Hachinosu has, standing clear of the fruit.
    {
      d: 'M132 160 C134 144 136 124 141 106 M141 106 C147 99 151 99 154 104 M141 106 C148 107 152 113 151 121 M141 106 C141 99 145 93 151 91 M141 106 C135 101 130 98 124 99 M141 106 C134 108 129 112 127 118',
    },
    { d: 'M22 171 L34 176 M64 175 L76 180 M108 174 L117 178', role: 'soft' },
    {
      d: 'M116 182 L110 176 M136 180 L131 174 M146 172 L141 167',
      role: 'ambient',
    },
  ],

  /**
   * Blotches spreading over the near half, one large and the rest smaller
   * towards the far side, and the leaf hanging limp off the stalk. Doc Q's
   * disease turns the Heart Pirates' men into women and spreads among them
   * in episode 1093 (chapter 1063). No rot or invented fever.
   */
  'sick-sick-fruit': [
    ...kitBody(SICK_BODY, [94, 108, 145]),
    { d: tipCurl(78, 96, 5), role: 'soft' },
    { d: tipCurl(76, 119, 4), role: 'soft' },
    { d: tipCurl(88, 143, -6), role: 'soft' },
    // The stalk bowed over, its leaf hanging limp off the end.
    { d: 'M80 82 C80 72 82 65 88 60' },
    {
      d: 'M88 60 C95 59 101 63 103 70 C96 71 90 67 88 60 M89 61 L101 69',
      role: 'soft',
    },
    {
      d: [
        blotch(66, 138, 10),
        blotch(66, 110, 6),
        blotch(78, 157, 5.5),
        blotch(85, 123, 4),
        blotch(92, 106, 3),
      ].join(' '),
      role: 'accent',
    },
    shadowUnder(1),
  ],

  /**
   * A mountain wider than the fruit held up on its crown, which is pressed
   * flat under it, the underside ragged where it was torn out of the ground;
   * the stalk is squeezed out sideways. Burgess rips a mountain out of the
   * ground, lifts it over his head and throws it in episode 1093 (chapter
   * 1063).
   */
  'strong-strong-fruit': [
    ...kitBody(STRONG_BODY, [118, 132, 146]).map((stroke) =>
      tipped(stroke, strongCrown),
    ),
    { d: doubleCurl([79, 120], [10, 9], -11), role: 'soft' },
    { d: doubleCurl([78, 143], [9, 9], 12), role: 'soft' },
    // The stalk squeezed out sideways under the weight, its leaf beside it.
    { d: 'M52 101 C46 101 40 103 34 108' },
    {
      d: 'M34 108 C28 104 21 106 19 112 C26 115 31 113 34 108 M33 109 L21 111',
      role: 'soft',
    },
    {
      d: 'M26 92 L40 66 L52 70 L74 24 L88 46 L98 38 L118 62 L126 58 L144 92 L137 99 L131 96 L121 100 L112 95 L106 99 L95 97 L86 100 L77 94 L66 100 L58 96 L49 99 L40 94 L32 97 Z',
      role: 'accent',
    },
    { d: 'M74 27 L70 56 L80 72 M98 41 L102 64 M52 72 L48 84', role: 'soft' },
    { d: 'M126 66 L120 72 M134 76 L128 82 M114 70 L108 76', role: 'ambient' },
    shadowUnder(1),
  ],

  /**
   * The solid fruit where it arrived, and an evenly broken trace of its body,
   * crown and stalk where it stood, with nothing between the two. Augur warps
   * from place to place in an instant in episode 1093 (chapter 1063).
   */
  'warp-warp-fruit': [
    ...(
      [
        ...kitBody(WARP_BODY, [104, 117, 137]),
        { d: doubleCurl([80, 106], [7, 8], 85), role: 'soft' },
        { d: doubleCurl([78, 139], [9, 8], -5), role: 'soft' },
        { d: tipCurl(81, 153, 4), role: 'soft' },
        ...sprout(WARP_BODY, 4, 'right'),
        shadowUnder(1),
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, warped(106))),
    {
      d: [
        gapped(outline(WARP_BODY)),
        gapped(crown(WARP_BODY).d),
        gapped(sprout(WARP_BODY, 4, 'right')[0].d),
      ]
        .map((d) => tipped({ d }, warped(44)).d)
        .join(' '),
      role: 'accent',
    },
  ],

  /**
   * The fruit seated on a machine plate, the plate tipped up and the fruit
   * leaning with it. Bluegrass rides a Pacifista and takes it over in
   * episode 1128 (chapter 1094).
   */
  'ride-ride-fruit': [
    ...(
      [
        ...kitBody(RIDE_BODY, [88, 101, 115]),
        ribs(RIDE_BODY, 140),
        { d: doubleCurl([80, 93], [9, 9], -4), role: 'soft' },
        { d: doubleCurl([80, 119], [9, 10], 15), role: 'soft' },
        { d: tipCurl(78, 138, 5), role: 'soft' },
        { d: tipCurl(53, 117, 6), role: 'soft' },
        ...sprout(RIDE_BODY, 5, 'right'),
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, ridden)),
    // The plate, drawn level and tipped with the fruit: its top face, the
    // back edge gone behind the fruit, and its front face below.
    ...(
      [
        {
          d: 'M44 140 L24 140 L14 150 L151 150 L143 140 L123 140 M14 150 L14 160 L149 160 L151 150',
          role: 'accent',
        },
        { d: 'M26 155 L26 155 M136 153 L136 153', role: 'soft' },
        {
          d: 'M46 159 L50 154 M77 159 L81 154 M108 159 L112 154',
          role: 'ambient',
        },
      ] satisfies Stroke[]
    ).map((stroke) => tipped(stroke, ridden)),
    shadowUnder(1),
  ],

  /**
   * The fruit beside a book grown giant: one plain closed book, taller than
   * the fruit, leaning on a slant into its side, the outline gone where the
   * cover is in front of it. In episode 1165 Saul explains that Biblo makes
   * any book that enters the Owl Library bigger, and that it gets smaller
   * once it leaves. No title on the cover.
   */
  'grow-grow-fruit': [
    ...kitBody(GROW_BODY, [150, 156, 162], (x, y) => !behindTome(x, y)),
    waist(GROW_BODY, 116),
    { d: tipCurl(71, 101, 8), role: 'soft' },
    { d: doubleCurl([76, 140], [7, 7], -20), role: 'soft' },
    { d: tipCurl(63, 152, 4), role: 'soft' },
    ...sprout(GROW_BODY, -6, 'left'),
    {
      d: [
        `M${tome(0, 0)} L${tome(TOME.wide, 0)}`,
        `L${tome(TOME.wide, -TOME.tall)} L${tome(0, -TOME.tall)} Z`,
        // The top and the fore-edge, where the book's depth shows.
        `M${tome(0, -TOME.tall)} L${tome(0, -TOME.tall, 1)}`,
        `L${tome(TOME.wide, -TOME.tall, 1)} L${tome(TOME.wide, 0, 1)}`,
        `L${tome(TOME.wide, 0)}`,
        `M${tome(TOME.wide, -TOME.tall)} L${tome(TOME.wide, -TOME.tall, 1)}`,
      ].join(' '),
      role: 'accent',
    },
    // The hinge of the cover, and the pages along the fore-edge.
    {
      d: [
        `M${tome(5, -3)} L${tome(5, 3 - TOME.tall)}`,
        ...[0.35, 0.7].map((back) => {
          return `M${tome(TOME.wide, 0, back)} L${tome(TOME.wide, -TOME.tall, back)}`
        }),
      ].join(' '),
      role: 'soft',
    },
    { d: 'M44 184 C70 187 124 187 150 184', role: 'ambient', dashed: true },
  ],

  /**
   * The fruit loosing an arrow: a flat strip out of a cut in its side, in one
   * straight run out past the rim, its end shaped like an arrowhead. In
   * episode 1165 Gunko strikes a giant guard with her arrows, strips with ends
   * shaped like arrowheads, and episode 1167 names the fruit. Never wrapped
   * round the fruit, never turned back on it.
   */
  'arrow-arrow-fruit': [
    ...kitBody(
      ARROW_BODY,
      [146, 154],
      (x, y) =>
        x < STRIP_OUT.x || Math.abs(y - STRIP_OUT.y) > STRIP_OUT.half + 1,
    ),
    { d: doubleCurl([80, 94], [11, 10], 6), role: 'soft' },
    { d: doubleCurl([62, 122], [8, 9], 55), role: 'soft' },
    { d: tipCurl(92, 146, -6), role: 'soft' },
    { d: tipCurl(70, 148, 6), role: 'soft' },
    ...sprout(ARROW_BODY, -4, 'left'),
    {
      d: 'M84 118 L134 118 L134 110 L152 124 L134 138 L134 130 L84 130',
      role: 'accent',
    },
    // The cut in the skin the strip comes out of.
    { d: 'M84 111 C79 118 79 130 84 137 C86 130 86 118 84 111', role: 'soft' },
    shadowUnder(1),
  ],

  /**
   * The fruit in a hoop of briar: one thorny vine hovering round its waist,
   * clear of the skin, its thorns pointing out, the far side of it hidden
   * behind the fruit. In episode 1173 Saul cannot stop the sleepwalking
   * children for the invisible vines around them, and the fruit is named.
   * The show keeps the thorns invisible; they are drawn here so they show.
   */
  'thorn-thorn-fruit': [
    ...kitBody(THORN_BODY, [80, 92]),
    { d: doubleCurl([79, 98], [11, 10], -9), role: 'soft' },
    { d: tipCurl(65, 117, 6), role: 'soft' },
    { d: tipCurl(95, 117, -6), role: 'soft' },
    { d: tipCurl(82, 141, 4), role: 'soft' },
    ...sprout(THORN_BODY, 4, 'right'),
    { d: briar(), role: 'accent' },
    shadowUnder(1),
  ],

  /**
   * The fruit with a qilin's horn: one long straight horn out of its far
   * shoulder, leaning back, rising from a collar at its root with a second
   * edge along it. In episode 1170 Killingham arrives transformed, with a
   * single straight horn swept back; episode 1173 names the fruit. The horn
   * and nothing else, never the head, the mane or the sleep beams.
   */
  'dragon-dragon-fruit-mythical-model-kirin': [
    ...kitBody(KIRIN_BODY, [132, 144]),
    { d: doubleCurl([80, 102], [7, 8], 85), role: 'soft' },
    { d: doubleCurl([79, 130], [8, 9], 19), role: 'soft' },
    { d: doubleCurl([78, 151], [8, 7], -4), role: 'soft' },
    ...sprout(KIRIN_BODY, -4, 'left'),
    { d: grown(KIRIN_BODY, 1, KIRIN_HORN), role: 'accent' },
    // The collar the horn rises from, and its far edge turning away.
    {
      d: 'M96 106 C104 102 107 88 101 79 M103 90 C110 76 122 56 141 31',
      role: 'soft',
    },
    shadowUnder(1),
  ],
} satisfies Drawings

/**
 * Real fruits replace fruit + power drawings once the story shows them.
 * A declared awakening changes a power drawing only while its real fruit
 * has not been shown; once drawn, a real fruit stays.
 */
export const fruitRedrawn: Record<string, FruitRedrawing[]> = {
  // Buggy's flashback shows the real fruit in episode 8, chapter 19.
  'chop-chop-fruit': [
    {
      episode: 8,
      chapter: 19,
      look: 'real',
      /** An oval bunch of round parts, a curl on each and a pointed leaf tuft. */
      value: [
        {
          d: 'M64 72 C50 72 43 83 44 93 C28 99 26 117 34 127 C24 143 31 159 45 163 C48 179 68 183 79 174 C93 183 111 173 111 161 C128 155 131 137 120 125 C130 110 122 93 109 91 C109 76 92 67 80 73 C75 69 69 69 64 72 Z',
        },
        {
          d: CHOP_LOBES.map(([x, y]) => ring(x, y, 14)).join(' '),
          role: 'soft',
        },
        {
          d: CHOP_LOBES.map(([x, y], index) =>
            tipCurl(x, y + 2, index % 2 === 0 ? 10 : -10),
          ).join(' '),
          role: 'accent',
        },
        {
          d: 'M78 72 C70 55 53 48 43 47 C58 46 73 50 81 65 C76 43 78 31 82 23 C87 39 88 49 87 64 C100 44 112 40 126 42 C111 49 99 61 91 76 M84 68 C104 56 120 60 129 68 C113 65 103 71 94 80',
        },
        {
          d: 'M116 114 L121 119 M118 139 L123 144 M100 162 L105 166',
          role: 'ambient',
        },
        shadowUnder(1),
      ],
    },
  ],

  // Vegapunk's Zoan explanation, episode 1101, chapter 1070.
  'ox-ox-fruit-model-bison': [
    {
      episode: 1101,
      chapter: 1070,
      look: 'real',
      /** A tapered strawberry, plain horn-like protrusions and a curled T stalk. */
      value: [
        {
          d: 'M49 88 C35 94 31 115 35 131 C39 146 52 149 58 160 C64 173 66 182 80 183 C94 182 97 171 102 159 C108 147 123 143 127 129 C132 112 124 94 112 88',
        },
        {
          d: 'M49 104 C34 102 30 79 16 67 C33 67 43 78 49 88 C58 96 58 103 49 104 Z M111 103 C125 101 130 78 145 67 C128 67 117 78 112 88 C103 96 102 103 111 103 Z',
        },
        {
          d: 'M80 82 C66 69 56 71 50 78 C61 78 67 82 75 87 M80 82 C75 65 69 64 65 65 L72 79 M84 80 C90 66 100 66 106 67 C98 71 93 76 90 81 M85 83 C102 75 112 80 115 87 C103 83 96 87 89 90 M78 84 C66 85 63 96 64 100 C75 96 81 89 82 85 M86 84 C93 88 96 96 94 101 C86 96 84 90 84 86',
        },
        {
          d: 'M78 83 L77 62 C61 64 55 55 58 48 C61 40 71 42 71 48 C71 52 67 54 65 51 M77 62 C88 52 98 47 110 48 M83 82 L83 61',
        },
        {
          d: BISON_REAL_CURLS.map(([x, y, r]) => tipCurl(x, y, r)).join(' '),
          role: 'accent',
        },
        {
          d: 'M116 114 L123 121 M111 136 L117 142 M94 166 L99 171',
          role: 'ambient',
        },
        { d: 'M41 109 C38 115 38 122 40 127', role: 'soft' },
        shadowUnder(1),
      ],
    },
  ],

  // The prize of the Corrida Colosseum, held up by Doflamingo in episode 629
  // and chapter 700.
  'flame-flame-fruit': [
    {
      episode: 629,
      chapter: 700,
      look: 'real',
      /**
       * The fruit that is all flame: a body whose crown is a row of tongues, curls
       * burning across it, and a stalk that runs off with a hook at the end. Not
       * seen until Doflamingo holds it up in episode 629, so it is drawn from
       * there, in `fruitRedrawn`; before that the fruit is a grown one. The
       * light sits on the near shoulder and the far side is hatched.
       */
      value: [
        {
          // Every tongue leans the same way and hooks back at the tip, which is
          // what tells a flame from a spike: a crown of points is a crown.
          d: [
            'M38 134 C38 118 40 105 45 93',
            'C46 82 50 72 60 62 C64 74 62 82 66 90',
            'C66 78 71 62 82 52 C87 64 84 80 86 90',
            'C87 80 93 66 104 58 C109 70 105 82 107 90',
            'C108 82 114 74 122 70 C126 78 125 86 128 95',
            'C131 107 132 120 132 134',
            'C132 157 111 172 85 172 C58 172 38 157 38 134 Z',
          ].join(' '),
        },
        {
          d: [
            tipCurl(55, 105, 8),
            tipCurl(78, 89, 9),
            tipCurl(101, 94, 8),
            tipCurl(118, 105, 6),
            tipCurl(72, 119, -10),
            tipCurl(96, 119, 10),
            tipCurl(53, 135, 8),
            tipCurl(116, 134, -8),
            tipCurl(81, 146, 11),
            tipCurl(62, 155, 6),
            tipCurl(103, 155, -7),
          ].join(' '),
          role: 'accent',
        },
        // The light on the near shoulder, and the far side turning away.
        {
          d: 'M43 111 C48 119 58 122 62 112 M65 99 C71 104 82 104 88 95 M88 107 C92 104 102 111 109 98 M101 132 C112 122 101 117 108 108 M43 138 C46 150 56 147 61 141 C63 137 60 133 63 126 C67 135 78 132 82 125 M88 131 C95 138 104 132 106 126 M93 147 C93 159 84 165 73 158 M109 146 C114 148 121 145 124 140',
          role: 'soft',
        },
        {
          d: 'M128 116 L124 112 M128 125 L121 118 M129 132 L125 128 M128 140 L125 137 M125 147 L122 144 M121 153 L116 148 M116 158 L111 153',
          role: 'ambient',
        },
        {
          // The stalk runs off to the left and winds up at its own end. It goes
          // left because the tallest tongues stand to the right of it, and a stalk
          // laid across a flame is a knot rather than a stalk.
          d: [
            'M60 62 C57 52 55 44 52 34',
            'M52 34 C42 28 30 30 29 38 C28 45 36 49 40 43',
            'C42 39 38 37 36 39',
          ].join(' '),
        },
        shadowUnder(1),
      ],
    },
  ],

  // The fruit Rosinante sets out to steal for Law, in episode 704 and
  // chapter 765.
  'op-op-fruit': [
    {
      episode: 704,
      chapter: 765,
      look: 'real',
      /**
       * The real fruit, from episode 704: a heart under a skin of curls, the stalk
       * a crossbar wound up at both ends.
       */
      value: [
        {
          d: [
            'M80 82 C72 66 50 60 38 70 C24 82 26 104 38 120',
            'C50 138 68 150 80 166 C92 150 110 138 122 120',
            'C134 104 136 82 122 70 C110 60 88 66 80 82 Z',
          ].join(' '),
        },
        {
          d: [
            doubleCurl([53, 85], [8, 9], -21),
            doubleCurl([107, 85], [8, 9], 21),
            doubleCurl([80, 105], [9, 11], 83),
            doubleCurl([50, 109], [8, 9], 15),
            doubleCurl([110, 109], [8, 9], -15),
            doubleCurl([64, 130], [7, 7], 40),
            doubleCurl([96, 130], [7, 7], -40),
            tipCurl(80, 149, 7),
          ].join(' '),
          role: 'accent',
        },
        {
          d: [
            'M77 77 L77 63 M83 77 L83 63',
            'M64 54 C60 50 54 54 56 59 C58 63 68 63 80 62',
            'C92 63 102 63 104 59 C106 54 100 50 96 54',
          ].join(' '),
        },
        // The light on the near lobe, and the far side turning away.
        {
          d: 'M33 90 C35 79 42 73 49 71 M67 82 L70 85 M90 85 L93 82',
          role: 'soft',
        },
        {
          d: 'M128 94 L125 91 M128 101 L125 98 M119 119 L117 117 M115 124 L113 122',
          role: 'ambient',
        },
        shadowUnder(1),
      ],
    },
  ],

  // Trebol offers the fruit to Doflamingo in episode 723, chapter 782.
  'string-string-fruit': [
    {
      episode: 723,
      chapter: 782,
      look: 'real',
      /** A pear covered in curls, with its stem wound sideways at the crown. */
      value: [
        { d: outline(STRING_REAL_BODY) },
        crown(STRING_REAL_BODY),
        shine(STRING_REAL_BODY),
        hatching(STRING_REAL_BODY, [103, 126, 146]),
        {
          d: [
            doubleCurl([80, 96], [6, 8], 85),
            doubleCurl([80, 118], [8, 8], -7),
            doubleCurl([69, 139], [7, 7], 67),
            doubleCurl([91, 139], [7, 7], -65),
            tipCurl(80, 153, 5),
          ].join(' '),
          role: 'accent',
        },
        {
          d: 'M80 79 C82 65 88 58 94 57 C82 58 70 57 63 52 C56 47 58 38 65 38 C72 38 74 46 69 49 C65 51 62 47 65 45 M94 57 L109 56',
        },
        shadowUnder(1),
      ],
    },
  ],

  // Katakuri turns the surroundings to mochi in episode 855, chapter 882.
  'mochi-mochi-fruit': [
    {
      episode: 855,
      chapter: 882,
      look: 'awakening',
      value: MOCHI_FRUIT.map((stroke) => {
        return stroke.role === 'accent' ?
            { ...stroke, d: `${stroke.d} ${MOCHI_GROUND}` }
          : stroke
      }),
    },
  ],

  // Higurashi offers the fruit in episode 965, chapter 965 (Volume 96).
  'snake-snake-fruit-mythical-model-yamata-no-orochi': [
    {
      episode: 965,
      chapter: 965,
      look: 'real',
      /** A scaled pineapple under seven bent leaves with rounded triangular ends. */
      value: [
        {
          d: 'M79 77 C54 70 32 89 32 122 C31 153 48 175 78 176 C108 178 127 154 127 123 C127 92 105 72 79 77 Z',
        },
        {
          d: OROCHI_SCALES.map(
            ([x, y]) =>
              `M${point(x - 14, y - 13)} C${point(x - 11, y + 2)} ${point(x - 5, y + 13)} ${point(x, y + 15)} C${point(x + 6, y + 11)} ${point(x + 12, y)} ${point(x + 14, y - 13)}`,
          ).join(' '),
          role: 'soft',
        },
        {
          d: OROCHI_SCALES.map(([x, y], index) =>
            tipCurl(x, y + 1, index % 2 === 0 ? 7 : -7),
          ).join(' '),
          role: 'accent',
        },
        {
          d: 'M78 79 C65 44 47 49 46 86 C37 86 40 99 47 107 C53 98 58 88 50 86 C53 63 65 66 78 79 M80 78 C83 37 100 38 105 79 C96 78 99 90 106 100 C115 89 120 77 110 79 C106 42 87 28 80 78 M68 77 C44 51 23 66 20 104 C12 100 11 110 18 121 C27 115 32 105 25 104 C27 77 44 69 68 77 M92 78 C117 50 137 68 140 102 C132 100 132 111 141 121 C148 111 152 101 145 102 C140 61 119 54 92 78 M76 77 C65 52 58 43 53 47 C46 52 48 62 53 70 M83 75 C87 53 93 49 99 53 M89 78 C110 65 120 68 125 77',
        },
        {
          d: 'M113 102 L119 110 M118 126 L123 132 M109 151 L115 156',
          role: 'ambient',
        },
        { d: 'M41 98 C37 106 36 113 37 120', role: 'soft' },
        shadowUnder(1),
      ],
    },
  ],

  // The real fruit, in each medium from its own showing. The anime shows it
  // in episode 1041, before the fruit is named, so an episode reader has it
  // from the record's own episode (its chapter, 1019, pinned at the
  // record's 1020); the manga draws it only in chapter 1070 (page 6), so a
  // chapter reader keeps the tail until then (1101 is the episode that
  // adapts it, and only orders the entry).
  'dog-dog-fruit-model-okuchi-no-makami': [
    {
      episode: 1042,
      chapter: 1020,
      source: 'episode',
      look: 'real',
      value: MAKAMI_REAL,
    },
    {
      episode: 1101,
      chapter: 1070,
      source: 'chapter',
      look: 'real',
      value: MAKAMI_REAL,
    },
  ],

  // Vegapunk's Zoan explanation, episode 1101, chapter 1070.
  'fish-fish-fruit-mythical-model-azure-dragon': [
    {
      episode: 1101,
      chapter: 1070,
      look: 'real',
      /** Overlapping pinecone scales, curls and two separate horn-shaped stems. */
      value: [
        {
          d: 'M79 78 C58 75 35 91 32 117 C28 144 48 173 72 177 C96 183 124 162 128 134 C134 104 109 80 91 80 Z',
        },
        {
          d: AZURE_REAL_SCALES.map(
            ([x, y]) =>
              `M${point(x - 12, y - 12)} C${point(x - 13, y + 2)} ${point(x - 4, y + 15)} ${point(x + 1, y + 16)} C${point(x + 9, y + 8)} ${point(x + 13, y - 3)} ${point(x + 12, y - 12)}`,
          ).join(' '),
          role: 'soft',
        },
        {
          d: AZURE_REAL_SCALES.map(([x, y], index) =>
            tipCurl(x, y + 1, index % 2 === 0 ? 6 : -6),
          ).join(' '),
          role: 'accent',
        },
        {
          d: 'M72 83 C62 71 47 71 43 79 C53 77 62 85 67 89 M79 80 C70 62 60 56 54 60 C60 66 63 75 68 83 M87 81 C96 63 110 58 116 64 C104 68 99 79 94 88 M89 86 C107 74 118 78 121 86 C109 82 100 90 96 94',
        },
        {
          d: 'M73 79 C65 60 61 44 65 35 C58 41 55 50 58 59 C61 69 65 75 68 80 M89 79 C98 64 106 52 105 39 C111 46 111 58 104 68 C101 74 98 79 95 83',
        },
        {
          d: 'M114 110 L121 116 M119 136 L124 141 M106 157 L112 161',
          role: 'ambient',
        },
        { d: 'M46 98 C40 106 39 112 39 119', role: 'soft' },
        shadowUnder(1),
      ],
    },
  ],

  // Lucci awakens the fruit on Egghead in chapter 1069 and episode 1100; the
  // real fruit follows in episode 1101, paired with chapter 1070.
  'cat-cat-fruit-model-leopard': [
    {
      episode: 1100,
      chapter: 1069,
      look: 'awakening',
      /**
       * The awakening: the claws as they were, and a mane of dark flame
       * billowing round the fruit's shoulders and down its far side, the
       * cloud that rises off Lucci when he awakens. The flame is dark, so it
       * is hatched where it meets the skin.
       */
      value: [
        ...fruitArt['cat-cat-fruit-model-leopard']
          .slice(0, -1)
          .map((stroke) => {
            return stroke.role === 'accent' ?
                { ...stroke, d: `${stroke.d} ${LEOPARD_MANE}` }
              : stroke
          }),
        {
          d: 'M54 70 L50 66 M42 88 L37 86 M121 82 L125 78 M125 112 L129 110 M109 141 L113 138',
          role: 'ambient',
        },
        shadowUnder(1),
      ],
    },
    // Vegapunk's Zoan explanation, episode 1101; anime only, so a manga
    // reader keeps the awakening (1070 is the chapter the episode adapts,
    // and only orders the entry).
    {
      episode: 1101,
      chapter: 1070,
      source: 'episode',
      look: 'real',
      /**
       * The real fruit: a round fruit with two pointed ears, a curl in each, under
       * a T stalk, spotted with rosettes. The anime shows it in episode 1101 as
       * Vegapunk explains copying Zoan fruits (chapter 1070). Spots and ears only:
       * no eyes, muzzle or mouth.
       */
      value: [
        {
          d: 'M60 95 C70 91 90 91 100 95 C106 89 112 83 119 79 C123 89 125 100 124 110 C134 126 130 148 116 161 C106 170 94 175 80 175 C66 175 54 170 44 161 C30 148 26 126 36 110 C35 100 37 89 41 79 C48 83 54 89 60 95 Z',
        },
        { d: `${tipCurl(46, 96, -6)} ${tipCurl(114, 96, 6)}`, role: 'soft' },
        {
          d: LEOPARD_SPOTS.map((spot) => rosette(spot)).join(' '),
          role: 'accent',
        },
        {
          d: 'M80 92 C80 82 80 72 80 64 C92 58 104 58 113 61 M80 64 C68 58 58 60 52 55 C44 49 47 39 55 40 C62 41 62 49 57 51 C54 52 51 49 53 47',
        },
        { d: 'M117 126 L123 132 M112 148 L118 153', role: 'ambient' },
        { d: 'M38 124 C36 132 38 141 42 147', role: 'soft' },
        shadowUnder(1),
      ],
    },
  ],

  // Vegapunk names it among the Seraphim's powers, episode 1101; anime only,
  // so a manga reader keeps the first drawing (1070 is the chapter the
  // episode adapts, and only orders the entry).
  'love-love-fruit': [
    {
      episode: 1101,
      chapter: 1070,
      source: 'episode',
      look: 'real',
      /**
       * The real fruit: two heart-shaped fruits on stems joined like cherries,
       * patterned with hearts, the stems meeting in a heart with a curl. The
       * anime shows it in episode 1101, as Vegapunk names it among the powers of
       * the Seraphim (chapter 1070); the manga never draws it.
       */
      value: [
        { d: heart([54, 134], 50, 64) },
        { d: heart([106, 140], 50, 64) },
        {
          d: `M54 115 C56 98 66 82 79 70 M106 121 C103 102 94 84 81 70 ${heart([80, 56], 26, 30)}`,
        },
        {
          d: 'M80 68 C78 62 71 59 72 52 C73 45 85 44 87 52 C89 60 77 62 77 55 C77 52 81 51 82 54',
          role: 'soft',
        },
        {
          d: [
            heart([42, 123], 12, 12),
            heart([65, 123], 12, 12),
            heart([54, 141], 14, 14),
            heart([94, 129], 12, 12),
            heart([117, 129], 12, 12),
            heart([106, 147], 14, 14),
          ].join(' '),
          role: 'accent',
        },
        {
          d: 'M122 138 L126 142 M117 148 L121 152 M62 138 L66 142',
          role: 'ambient',
        },
        { d: 'M33 124 C33 130 35 136 38 140', role: 'soft' },
        shadowUnder(2),
      ],
    },
  ],

  // The God Valley prize Kuma steals and eats, episode 1130, chapter 1096.
  'paw-paw-fruit': [
    {
      episode: 1130,
      chapter: 1096,
      look: 'real',
      /**
       * The real fruit: round, covered in curls, with three rounded lumps on top
       * like a three-toed paw and a T stalk out of the middle one, curled at its
       * right end. The God Valley prize Kuma steals and eats, in episode 1130
       * and chapter 1096.
       */
      value: [
        { d: uncovered(PAW_REAL_BODY, PAW_REAL_TOES, 90) },
        {
          d: PAW_REAL_TOES.map((toe) =>
            uncovered(
              toe,
              [
                PAW_REAL_BODY,
                ...PAW_REAL_TOES.filter((other) => other !== toe),
              ],
              270,
            ),
          ).join(' '),
          role: 'accent',
        },
        {
          d: [
            doubleCurl([80, 116], [10, 8], 0),
            doubleCurl([60, 137], [8, 8], 78),
            doubleCurl([100, 137], [8, 8], -78),
            doubleCurl([80, 159], [9, 7], 0),
          ].join(' '),
        },
        {
          d: 'M80 77 C80 70 80 64 80 58 C70 54 60 54 51 56 M80 58 C92 53 104 54 108 49 C113 43 108 35 102 37 C97 39 98 46 103 46',
        },
        {
          d: 'M110 121 L115 126 M111 129 L116 134 M112 137 L117 142 M111 149 L115 153 M106 155 L111 159 M100 159 L106 163 M95 164 L100 168',
          role: 'ambient',
        },
        {
          d: 'M46 128 C45 136 47 144 51 150 M49 101 C46 93 57 91 58 98 C59 104 53 104 53 100 M73 92 C71 83 85 81 86 90 C87 96 78 98 78 91 L81 90 M99 101 C96 93 108 91 109 98 C110 104 104 104 104 100',
          role: 'soft',
        },
        shadowUnder(0),
      ],
    },
  ],
}
