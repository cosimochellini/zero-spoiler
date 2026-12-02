import {
  type Box,
  boxOf,
  type Orientation,
  project,
  projectRect,
  type Rect,
} from '~/components/chartGeometry'
import {
  type LabelBox,
  labelBoxAt,
  type NameSpot,
} from '~/components/chartLabels'

/** Label boxes are in rendered pixels, while their source points stay in world units. */
export interface LabelFrame {
  /**
   * The part of the chart the names stay inside, in its own units: a place
   * page's stretch. The whole chart when absent.
   */
  bounds?: Rect | undefined
  /** The world's box; the default box when absent. */
  box?: Box | undefined
  orientation: Orientation
  scale: number
}

const MARGIN = 8
const WIDTH = 144
const STEP = 24
const GAP = 6
const HALVES = 2
const CURRENT_SHIFT = 30

/** Whether two boxes touch, including a small reading gap. */
export function labelsOverlap(a: LabelBox, b: LabelBox): boolean {
  return (
    Math.abs(a.x - b.x) < (a.width + b.width) / HALVES + GAP
    && Math.abs(a.y - b.y) < (a.height + b.height) / HALVES + GAP
  )
}

/** Clamp a box centre while leaving a reading margin at both edges. */
function clamp(
  at: number,
  size: number,
  [from, length]: [number, number],
): number {
  return Math.max(
    from + size / HALVES + MARGIN,
    Math.min(at, from + length - size / HALVES - MARGIN),
  )
}

/** Keep the complete label inside the room, including names at its edges. */
function inside(label: LabelBox, room: Rect): LabelBox {
  return {
    ...label,
    x: clamp(label.x, label.width, [room.x, room.width]),
    y: clamp(label.y, label.height, [room.y, room.height]),
  }
}

/** The room the names have, in rendered pixels: the bounds, or the world. */
function roomOf({ bounds, box, orientation, scale }: LabelFrame): Rect {
  const world = boxOf(orientation, box)
  const area =
    bounds === undefined ?
      { x: 0, y: 0, width: world.x, height: world.y }
    : projectRect(bounds, orientation, box)

  return {
    x: area.x * scale,
    y: area.y * scale,
    width: area.width * scale,
    height: area.height * scale,
  }
}

/** A name's box at the frame's scale, off its point drawn in the world's box. */
function labelBoxIn(spot: NameSpot, frame: LabelFrame): LabelBox {
  return labelBoxAt(
    spot,
    project(spot.at, frame.orientation, frame.box),
    frame.scale,
  )
}

/** A name may wrap, but never disappears because another name is nearby. */
function preferredBox(spot: NameSpot, frame: LabelFrame, room: Rect): LabelBox {
  const raw = labelBoxIn(spot, frame)
  const width = Math.min(raw.width, WIDTH, room.width - MARGIN * HALVES)

  return { ...raw, width, height: Math.ceil(raw.width / width) * raw.height }
}

/** How tall a band of the obstacles' index is, in rendered pixels. */
const BAND = 48
/** How far past its edges an obstacle is filed, so rounding loses none. */
const FILED_SLACK = 1

/** A box's left edge: the order a band keeps its boxes in. */
function leftOf(box: LabelBox): number {
  return box.x - box.width / HALVES
}

/** Where a box goes in a band kept in order of left edges. */
function slotIn(filed: LabelBox[], box: LabelBox): number {
  const left = leftOf(box)
  let low = 0
  let high = filed.length
  while (low < high) {
    const middle = (low + high) >> 1
    if (leftOf(filed[middle] ?? box) <= left) {
      low = middle + 1
    } else {
      high = middle
    }
  }

  return low
}

/** Two runs of boxes, each in order of left edges, as one. */
function merged(a: LabelBox[], b: LabelBox[]): LabelBox[] {
  const out: LabelBox[] = []
  let fromA = 0
  let fromB = 0
  while (fromA < a.length && fromB < b.length) {
    const first = a[fromA]
    const second = b[fromB]
    if (first === undefined || second === undefined) {
      break
    }
    if (leftOf(first) <= leftOf(second)) {
      out.push(first)
      fromA += 1
    } else {
      out.push(second)
      fromB += 1
    }
  }

  return [...out, ...a.slice(fromA), ...b.slice(fromB)]
}

/**
 * The boxes labels must stand clear of, filed by the bands of rows they
 * cover, reading gap included, each band in order of left edges (#1736).
 * Every candidate of one row of the search stands at the same height, so
 * the boxes it can touch are found once a row, from its own bands, and
 * only their columns are then checked for each candidate. The two halves
 * are `labelsOverlap`'s own, so a label lands exactly where checking every
 * box would put it.
 */
class Obstacles {
  private bands = new Map<number, LabelBox[]>()

  /** Files a box under every band it, and its reading gap, covers. */
  add(box: LabelBox): void {
    const reach = box.height / HALVES + GAP + FILED_SLACK
    const top = Math.floor((box.y - reach) / BAND)
    const bottom = Math.floor((box.y + reach) / BAND)
    for (let band = top; band <= bottom; band++) {
      const filed = this.bands.get(band)
      if (filed === undefined) {
        this.bands.set(band, [box])
      } else {
        filed.splice(slotIn(filed, box), 0, box)
      }
    }
  }

  /** The boxes a label `height` tall, centred at `y`, overlaps in height. */
  across(y: number, height: number): LabelBox[] {
    const top = Math.floor((y - height / HALVES) / BAND)
    const bottom = Math.floor((y + height / HALVES) / BAND)
    // In order of left edges; a box filed under two bands may come twice,
    // and blocks the same.
    let near: LabelBox[] = []
    for (let band = top; band <= bottom; band++) {
      const level = (this.bands.get(band) ?? []).filter(
        (box) => Math.abs(y - box.y) < (height + box.height) / HALVES + GAP,
      )
      near = near.length === 0 ? level : merged(near, level)
    }

    return near
  }
}

/** Whether a candidate stands clear, across, of boxes level with it. */
function clearOf(candidate: LabelBox, level: LabelBox[]): boolean {
  return level.every(
    (other) =>
      Math.abs(candidate.x - other.x)
      >= (candidate.width + other.width) / HALVES + GAP,
  )
}

/**
 * What one label's search has learnt of each row, by the height `inside`
 * clamps it to: the boxes level with it, or `null` for a row they block
 * all across. Neither changes while the label is placed, so its second pass
 * reads them again.
 */
type Rows = Map<number, LabelBox[] | null>

/** The boxes a label must stand clear of, the room, and the rows seen. */
interface ScanRowsOptions {
  obstacles: Obstacles
  room: Rect
  rows: Rows
}

/** How far the scan's step-th row sits from the wanted one: 0, −1, +1… */
const rowOffset = (step: number): number =>
  Math.ceil(step / HALVES) * STEP * (step % HALVES === 0 ? 1 : -1)

/** Search nearby rows and columns instead of suppressing a crowded label. */
function scanRows(
  wanted: LabelBox,
  shifts: number[],
  { obstacles, room, rows }: ScanRowsOptions,
): LabelBox | undefined {
  const count = Math.ceil(room.height / STEP) * HALVES
  // Rows past the room's edge clamp to the same height and offer the same
  // options: one that failed fails again, so each height is tried once.
  const tried = new Set<number>()
  for (let step = 0; step <= count; step += 1) {
    const offset = rowOffset(step)
    const y = clamp(wanted.y + offset, wanted.height, [room.y, room.height])
    const row = { level: [], room, wanted: { ...wanted, y: wanted.y + offset } }
    const level = tried.has(y) ? null : levelOf(y, { ...row, obstacles, rows })
    tried.add(y)
    const found =
      level === null ? undefined : (
        firstClear(
          shifts.map((shift) => wanted.x + shift),
          { ...row, level },
        )
      )
    if (found !== undefined) {
      return found
    }
  }

  return undefined
}

/** A row's wanted box and room, the boxes filed, and the rows seen. */
interface LevelOfOptions extends FirstClearOptions {
  obstacles: Obstacles
  rows: Rows
}

/**
 * The boxes level with a row, or `null` when they block it all across, each
 * found once per label. Every option of the row stands at one height,
 * `inside` clamping it alone.
 */
function levelOf(
  y: number,
  { obstacles, room, rows, wanted }: LevelOfOptions,
): LabelBox[] | null {
  const seen = rows.get(y)
  if (seen !== undefined) {
    return seen
  }
  const level = obstacles.across(y, wanted.height)
  const found = rowBlocked({ level, room, wanted }) ? null : level
  rows.set(y, found)

  return found
}

/** A row's wanted box, the room, and the boxes level with the row. */
interface FirstClearOptions {
  level: LabelBox[]
  room: Rect
  wanted: LabelBox
}

/** How far a blocked span is shrunk, so rounding never blocks a free place. */
const SHRINK = 1e-6

/**
 * Whether the boxes level with a row block every place across it a label
 * of this width can stand at: then none of the row's options is clear, and
 * none is tried. The spans are shrunk a hair, so the answer is `true` only
 * where the exact test fails everywhere.
 */
function rowBlocked({ level, room, wanted }: FirstClearOptions): boolean {
  const low = room.x + wanted.width / HALVES + MARGIN
  const high = Math.max(
    low,
    room.x + room.width - wanted.width / HALVES - MARGIN,
  )
  // The boxes come in order of left edges, so their spans nearly in order
  // of their starts; one out of order only ends the sweep early, with
  // `false`, and the exact test then decides.
  let covered = low
  for (const other of level) {
    const reach = (wanted.width + other.width) / HALVES + GAP - SHRINK
    if (other.x - reach >= covered) {
      return false
    }
    covered = Math.max(covered, other.x + reach)
    if (covered > high) {
      return true
    }
  }

  return false
}

/** The first of a row's options, in order, that stands clear. */
function firstClear(
  xs: number[],
  { level, room, wanted }: FirstClearOptions,
): LabelBox | undefined {
  // Options past the room's edge clamp to the same place: one that failed
  // fails again, so each place is tried once.
  const tried = new Set<number>()
  for (const x of xs) {
    const candidate = inside({ ...wanted, x }, room)
    if (tried.has(candidate.x)) {
      continue
    }

    tried.add(candidate.x)
    if (clearOf(candidate, level)) {
      return candidate
    }
  }

  return undefined
}

/** Prefer short leaders; use the whole world if adjacent columns are full. */
function freeBox(wanted: LabelBox, obstacles: Obstacles, room: Rect): LabelBox {
  const columns = Math.ceil(room.width / STEP) * HALVES
  const wide = Array.from(
    { length: columns + 1 },
    (_, step) =>
      Math.ceil(step / HALVES) * STEP * (step % HALVES === 0 ? 1 : -1),
  )
  const nearby = [0, wanted.width + GAP, -wanted.width - GAP]
  const rows: Rows = new Map()
  // Keep leaders near their island before looking across the whole world.
  for (const shifts of [nearby, wide]) {
    const found = scanRows(wanted, shifts, { obstacles, room, rows })
    if (found !== undefined) {
      return found
    }
  }

  return inside(wanted, room)
}

/** Reserve the larger current-stop label, whose second line gives the stage. */
function currentBox(spot: NameSpot, frame: LabelFrame): LabelBox {
  const label = labelBoxIn(spot, frame)
  const shift = spot.side === 'above' ? -CURRENT_SHIFT : CURRENT_SHIFT
  return {
    ...label,
    y: label.y + (spot.side === 'above' || spot.side === 'below' ? shift : 0),
    width: 168,
    height: 80,
  }
}

/**
 * All reached names get a position, using reached points alone. Nearby labels
 * move with a leader to their island; covered stops cannot influence placement.
 */
export function layoutLabels(
  spots: NameSpot[],
  frame: LabelFrame,
  here: NameSpot | null = null,
): LabelBox[] {
  const room = roomOf(frame)
  const obstacles = new Obstacles()
  for (const { at } of spots) {
    const point = project(at, frame.orientation, frame.box)
    obstacles.add({
      x: point.x * frame.scale,
      y: point.y * frame.scale,
      width: 14,
      height: 14,
    })
  }
  if (here !== null) {
    obstacles.add(currentBox(here, frame))
  }
  const labels: LabelBox[] = []
  for (const spot of spots) {
    const label = freeBox(preferredBox(spot, frame, room), obstacles, room)
    labels.push(label)
    obstacles.add(label)
  }

  return labels
}
