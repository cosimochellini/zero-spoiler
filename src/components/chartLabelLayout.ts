import {
  type Box,
  boxOf,
  type Orientation,
  project,
  projectRect,
  type Rect,
} from '~/components/chartGeometry'
import {
  clearOf,
  GAP,
  HALVES,
  Obstacles,
} from '~/components/chartLabelObstacles'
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
const CURRENT_SHIFT = 30
/** How far two names may run into each other and still read, in pixels. */
const HAIRLINE = 1

/** Whether two boxes touch, including a small reading gap. */
export function labelsOverlap(a: LabelBox, b: LabelBox): boolean {
  return (
    Math.abs(a.x - b.x) < (a.width + b.width) / HALVES + GAP
    && Math.abs(a.y - b.y) < (a.height + b.height) / HALVES + GAP
  )
}

/** Whether two boxes lie on one another by more than a hairline. */
function covers(a: LabelBox, b: LabelBox): boolean {
  return (
    Math.abs(a.x - b.x) < (a.width + b.width) / HALVES - HAIRLINE
    && Math.abs(a.y - b.y) < (a.height + b.height) / HALVES - HAIRLINE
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
export function inside(label: LabelBox, room: Rect): LabelBox {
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

/** The room a name has, and the widest it may be set. */
interface PreferredBoxOptions {
  most: number
  room: Rect
}

/** A name's box beside its point, wrapped where it is too long for one line. */
function preferredBox(
  spot: NameSpot,
  frame: LabelFrame,
  { most, room }: PreferredBoxOptions,
): LabelBox {
  const raw = labelBoxIn(spot, frame)
  const width = Math.min(raw.width, most, room.width - MARGIN * HALVES)

  return { ...raw, width, height: Math.ceil(raw.width / width) * raw.height }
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

/**
 * How far the scan's step-th row or column sits from the wanted one: 0,
 * then one step each way, then two…
 */
export const rowOffset = (step: number): number =>
  Math.ceil(step / HALVES) * STEP * (step % HALVES === 0 ? 1 : -1)

/** How many rows past the first the scan tries: the room's height each way. */
export function rowsIn(room: Rect): number {
  return Math.ceil(room.height / STEP) * HALVES
}

/**
 * The shifts across a label tries, in order: beside its point and one
 * label-width either side, then every column of the room, nearest first.
 */
export function shiftsOf(wanted: LabelBox, room: Rect): number[][] {
  const columns = Math.ceil(room.width / STEP) * HALVES
  const wide = Array.from({ length: columns + 1 }, (_, step) => rowOffset(step))
  const nearby = [0, wanted.width + GAP, -wanted.width - GAP]

  return [nearby, wide]
}

/** Search nearby rows and columns instead of suppressing a crowded label. */
function scanRows(
  wanted: LabelBox,
  shifts: number[],
  { obstacles, room, rows }: ScanRowsOptions,
): LabelBox | undefined {
  const count = rowsIn(room)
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

/**
 * Prefer short leaders; use the whole world if adjacent columns are full. With
 * no clear place left the name stands beside its point, whatever is there.
 */
function freeBox(wanted: LabelBox, obstacles: Obstacles, room: Rect): LabelBox {
  const rows: Rows = new Map()
  // Keep leaders near their island before looking across the whole world.
  for (const shifts of shiftsOf(wanted, room)) {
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
 * How a layout finds room for its labels: it files each box placed, and
 * finds the first free place for the next one.
 */
export interface LabelSearch {
  add: (box: LabelBox) => void
  place: (wanted: LabelBox, room: Rect) => LabelBox
}

/** Where the names go, the reader's own label, and how room is found. */
export interface LayoutOptions {
  frame: LabelFrame
  here: NameSpot | null
  search: LabelSearch
}

/** The frame, the room it gives, and how a place in it is found. */
interface LabelOfOptions {
  frame: LabelFrame
  room: Rect
  search: LabelSearch
}

/**
 * Where a name goes after those `before` it. With no clear place left, a name
 * on the whole chart may cover another: a reader can zoom in. A place's stretch
 * (`bounds`) does not zoom, so there a name that would cover one is tried again
 * on one line, and then left out (`undefined`).
 */
function labelOf(
  spot: NameSpot,
  before: (LabelBox | undefined)[],
  { frame, room, search }: LabelOfOptions,
): LabelBox | undefined {
  const isFree = (label: LabelBox): boolean =>
    frame.bounds === undefined
    || before.every((other) => other === undefined || !covers(label, other))
  const place = (most: number): LabelBox =>
    search.place(preferredBox(spot, frame, { most, room }), room)
  const wrapped = place(WIDTH)
  if (isFree(wrapped)) {
    return wrapped
  }
  const line = place(room.width)

  return isFree(line) ? line : undefined
}

/**
 * Every name's box, in order, each found room by the search after the
 * dots, the reader's own label and the names before it; `undefined` for a name
 * left out, whose place keeps its dot alone (#2408). The first name, on a
 * place's map the page's own, is always written.
 */
export function layoutWith(
  spots: NameSpot[],
  { frame, here, search }: LayoutOptions,
): (LabelBox | undefined)[] {
  const room = roomOf(frame)
  for (const { at } of spots) {
    const point = project(at, frame.orientation, frame.box)
    search.add({
      x: point.x * frame.scale,
      y: point.y * frame.scale,
      width: 14,
      height: 14,
    })
  }
  if (here !== null) {
    search.add(currentBox(here, frame))
  }
  const labels: (LabelBox | undefined)[] = []
  for (const spot of spots) {
    const label = labelOf(spot, labels, { frame, room, search })
    labels.push(label)
    if (label !== undefined) {
      search.add(label)
    }
  }

  return labels
}

/**
 * Where each reached name goes, using reached points alone; `undefined` for one
 * left out (`layoutWith`). Nearby labels move with a leader to their island;
 * covered stops cannot influence placement.
 */
export function layoutLabels(
  spots: NameSpot[],
  frame: LabelFrame,
  here: NameSpot | null = null,
): (LabelBox | undefined)[] {
  const obstacles = new Obstacles()

  return layoutWith(spots, {
    frame,
    here,
    search: {
      add: (box) => {
        obstacles.add(box)
      },
      place: (wanted, room) => freeBox(wanted, obstacles, room),
    },
  })
}
