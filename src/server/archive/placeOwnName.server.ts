import type { MapPoint } from '~/lib/view/map'
import type { OwnNameView, RouteStopView } from '~/lib/view/places'

import {
  clearOf,
  HALF,
  holds,
  type Mark,
  type Size,
  sizeOf,
  type Spot,
  spotFor,
  widthOf,
} from './mapBoxes.server'
import {
  besideOf,
  DOT_GAP,
  NARROW,
  nearOf,
  type Room,
  sentPoint,
  widened,
} from './placeRoom.server'

/** The name of the place a map's page is about (`placeNames.server`, #2402). */

/** How far past its dot's middle its name starts: its dot is the larger. */
const BESIDE_OWN = 13
/** What one more line is worth in distance, in pixels. */
const LINE_COST = 14
/** How fine the search for its spot is, in pixels. */
const STEP = 6
/** The most lines it is set on. */
const LINES = 3

/**
 * The narrowest map a screen draws, at a 16 px root: a 240 px screen with
 * its text doubled, less the page's margins and the map's border.
 */
const LEAST = 87

/** The page's own name: as it is sent, and the box it stands in. */
export interface OwnName {
  mark: Mark
  view: OwnNameView
}

/**
 * The page's own name: beside its dot, or the nearest spot clear of every
 * dot, on more lines where that brings it nearer. With no clear spot it
 * covers as few as it can; every place filed has one
 * (`placeNames.test.ts`).
 */
export function ownNameOf({ name }: RouteStopView, room: Room): OwnName {
  const { frame, own } = room
  const size = sizeOf([name])
  const sent = { edge: edgeOf(size, room), width: size.width }
  const near = nearOf(own.at, size, room.dots.values())
  const beside = besideOf(own.at, size, BESIDE_OWN).find(
    (mark) =>
      holds(frame, mark) && clearOf(mark, near, { frame, gap: DOT_GAP }),
  )
  const off = beside === undefined ? spotOff(name, room) : undefined
  if (off !== undefined) {
    const { crop, scale } = frame
    const at = { x: crop.x + off.x / scale, y: crop.y + off.y / scale }
    return {
      mark: { ...off.size, at: { x: off.x, y: off.y }, x: 0, y: 0 },
      view: { ...sent, at: sentPoint(at), lines: off.lines, x: 0, y: 0 },
    }
  }
  const mark = beside ?? { ...size, at: own.at, x: 0, y: 0 }

  return { mark, view: { ...sent, lines: [name], x: mark.x, y: mark.y } }
}

/**
 * The edge of a narrow map where the name, there alone and on one line,
 * covers fewer dots, never its own. The map is tall enough for the name
 * twice over and the dot, so one edge is always clear of it.
 */
function edgeOf(
  { height, width }: Size,
  { dots, frame, own }: Room,
): OwnNameView['edge'] {
  const shrunk = LEAST / NARROW
  const across = Math.min(width, LEAST) * HALF
  const middle = LEAST * HALF
  const floor = frame.height * shrunk
  const isNear = ({ at, width: dot }: Mark, y: number): boolean =>
    Math.abs(at.x * shrunk - middle) < across + dot * HALF
    && y - dot * HALF < height
  const top = (dot: Mark): boolean => isNear(dot, dot.at.y * shrunk)
  if (top(own)) {
    return 'bottom'
  }
  const bottom = (dot: Mark): boolean => isNear(dot, floor - dot.at.y * shrunk)
  let more = 0
  for (const dot of dots.values()) {
    more += Number(top(dot)) - Number(bottom(dot))
  }

  return bottom(own) || more < 0 ? 'top' : 'bottom'
}

/** A spot off its dot, and the lines the name is set on there. */
interface OffSpot extends Spot {
  lines: string[]
  size: Size
}

/** The best spot off its dot, on one line or more. */
function spotOff(
  name: string,
  { dots, frame, own }: Room,
): OffSpot | undefined {
  const all = [own, ...dots.values()].map((dot) => widened(dot))
  let best: OffSpot | undefined
  for (const lines of wrapsOf(name)) {
    const size = sizeOf(lines)
    const extra = lines.length * LINE_COST
    const spot = spotFor(frame, {
      dots: all,
      farOf: (at) => extra + gapTo(at, own.at, size),
      fits: () => true,
      least: best?.cost ?? Infinity,
      price: frame.width,
      size,
      step: STEP,
    })
    if (spot !== undefined) {
      best = { ...spot, lines, size }
    }
  }

  return best
}

/** How far a point is from a box, in pixels. */
function gapTo(
  middle: MapPoint,
  to: MapPoint,
  { height, width }: Size,
): number {
  return Math.hypot(
    Math.max(0, Math.abs(middle.x - to.x) - width * HALF),
    Math.max(0, Math.abs(middle.y - to.y) - height * HALF),
  )
}

/** A name set on up to `LINES` lines, each as short as its words allow. */
function wrapsOf(name: string): string[][] {
  const words = name.split(' ')
  const wraps: string[][] = [[name]]
  const most = Math.min(LINES, words.length)
  for (let count = wraps.length + 1; count <= most; count += 1) {
    const options = splitsOf(words, count).map((lines) => ({
      lines,
      width: Math.max(...lines.map((line) => widthOf(line))),
    }))
    const [first] = options.toSorted((a, b) => a.width - b.width)
    wraps.push(first?.lines ?? [name])
  }

  return wraps
}

/** Every way to set words on `count` lines, in order. */
function splitsOf(words: string[], count: number): string[][] {
  if (count <= 1) {
    return [[words.join(' ')]]
  }
  const splits: string[][] = []
  for (let end = 1; end <= words.length - count + 1; end += 1) {
    const line = words.slice(0, end).join(' ')
    const rests = splitsOf(words.slice(end), count - 1)
    for (const rest of rests) {
      splits.push([line, ...rest])
    }
  }

  return splits
}
