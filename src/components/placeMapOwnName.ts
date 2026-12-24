import {
  clash,
  gapTo,
  holds,
  type Mark,
  sizeOf,
  spotsIn,
} from '~/components/placeMapBoxes'
import {
  besideOf,
  clearOf,
  DOT_GAP,
  dotAt,
  OWN_DOT,
  type Room,
} from '~/components/placeMapRoom'
import type { MapPoint } from '~/lib/view/map'
import type { RouteStopView } from '~/lib/view/places'

/** The name of the place a map's page is about (`placeMapFit`, #2402). */

/** How far past its dot's middle its name starts: its dot is the larger. */
const BESIDE_OWN = 13
/** What one more line is worth in distance, in pixels. */
const LINE_COST = 14
/** How fine the search for its spot is, in pixels. */
const STEP = 6
/** The most lines it is set on. */
const LINES = 3

/** The page's own name, always written. */
export interface OwnName {
  id: string
  /** Whether it stands off its dot, with a line to it. */
  led: boolean
  /** Its text, a line each. */
  lines: string[]
  mark: Mark
}

/** A name set on up to `LINES` lines, each as short as its words allow. */
function wrapsOf(name: string): string[][] {
  const words = name.split(' ')
  const wraps: string[][] = [[name]]
  const most = Math.min(LINES, words.length)
  for (let count = wraps.length + 1; count <= most; count += 1) {
    const options = splitsOf(words, count)
    const [first = [name]] = options.toSorted(
      (a, b) => sizeOf(a).width - sizeOf(b).width,
    )
    wraps.push(first)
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

/** A spot off its dot the page's own name may stand at, and its cost. */
interface OwnSpot {
  cost: number
  lines: string[]
  mark: Mark
}

/**
 * The page's own name: beside its dot, or the nearest spot clear of every
 * dot, on more lines where that brings it nearer. Every place filed has one
 * (`placeNames.test.ts`); without, it takes the nearest spot all the same.
 */
export function ownNameOf(
  { at, id, name }: RouteStopView,
  room: Room,
): OwnName {
  const { dots, frame } = room
  const near = { ...frame, gap: DOT_GAP }
  const beside = besideOf(at, [name], BESIDE_OWN).find(
    (mark) => holds(frame, mark) && clearOf(mark, dots, near),
  )
  if (beside !== undefined) {
    return { id, led: false, lines: [name], mark: beside }
  }
  const spots = spotsOff(at, name, room).toSorted((a, b) => a.cost - b.cost)
  const best = spots.find(({ mark }) => clearOf(mark, dots, near)) ?? spots[0]

  return best === undefined ?
      { id, led: false, lines: [name], mark: dotAt(at, OWN_DOT) }
    : { id, led: true, lines: best.lines, mark: best.mark }
}

/** Every spot off its dot the name can stand at, on one line or more. */
function spotsOff(at: MapPoint, name: string, { frame, own }: Room): OwnSpot[] {
  const spots: OwnSpot[] = []
  const near = { ...frame, gap: DOT_GAP }
  for (const lines of wrapsOf(name)) {
    const extra = lines.length * LINE_COST
    const free = spotsIn(frame, sizeOf(lines), STEP)
    for (const mark of free) {
      if (!clash(mark, own, near)) {
        spots.push({ cost: gapTo(at, mark, frame.scale) + extra, lines, mark })
      }
    }
  }

  return spots
}
