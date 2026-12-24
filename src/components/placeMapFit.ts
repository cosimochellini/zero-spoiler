import {
  clash,
  type Frame,
  frameAt,
  holds,
  type Mark,
  regionSizeOf,
  spotsIn,
} from '~/components/placeMapBoxes'
import { type OwnName, ownNameOf } from '~/components/placeMapOwnName'
import {
  besideOf,
  clearOf,
  DOT,
  DOT_GAP,
  dotAt,
  NAME_GAP,
  OWN_DOT,
  type Room,
} from '~/components/placeMapRoom'
import {
  isIn,
  type MapPoint,
  type MapRect,
  type MapRegionView,
  type RegionShape,
} from '~/lib/view/map'
import type { PlaceChartView, RouteStopView } from '~/lib/view/places'

/**
 * Which names a routeless map's stretch writes, and where (Game of Thrones,
 * #2402): the page's own place always, then the regions, its own first, then
 * the places nearest it, each right beside its dot. A name with no room is
 * left out and its place keeps its dot.
 *
 * Nothing is measured in the browser: a name is written when it stands clear
 * at every width the map is drawn at from the narrowest up, so the server's
 * choice is the page's, with JavaScript off too.
 */

/** The narrowest map that writes more than its own place's name: 17.75rem. */
export const NARROW = 284
/** From this width the names that need more room are written too: 27.5rem. */
export const WIDE = 440

/** How far past its dot's middle a name starts. */
const BESIDE = 8
/** What one more dot covered is worth in distance, in pixels. */
const DOT_COST = 60

/** How fine the search for a region's name's spot is, in pixels. */
const STEP = 10

/** One name written on the map. */
export interface MapName {
  id: string
  /** Its text, a line each. */
  lines: string[]
  mark: Mark
  /** Written only where the map is `WIDE`. */
  wide: boolean
}

/** Every name a stretch writes. */
export interface MapNames {
  own: OwnName
  places: MapName[]
  regions: MapName[]
}

/** The corners of a region's piece, as the server writes its path. */
function cornersOf(shape: RegionShape): MapPoint[] {
  return 'd' in shape ?
      shape.d
        .slice(1, -1)
        .split('L')
        .map((pair) => {
          const [x = NaN, y = NaN] = pair.split(' ').map(Number)
          return { x, y }
        })
    : []
}

/** Whether a point lies inside an outline (even-odd). */
function isInside({ x, y }: MapPoint, corners: MapPoint[]): boolean {
  let within = false
  let from = corners.at(-1)
  for (const to of corners) {
    if (
      from !== undefined
      && from.y > y !== to.y > y
      && x < ((to.x - from.x) * (y - from.y)) / (to.y - from.y) + from.x
    ) {
      within = !within
    }
    from = to
  }

  return within
}

/** How many of these dots a box covers. */
function coveredBy(mark: Mark, dots: Mark[], frame: Frame): number {
  const near = { ...frame, gap: DOT_GAP }

  return dots.filter((dot) => clash(mark, dot, near)).length
}

/** What a spot costs: how far it is, and what it covers. */
interface Costs<T> {
  /** In pixels. The spots are tried by it, so it must be the cheap one. */
  farOf: (spot: T) => number
  /** What else counts against it; `Infinity` where it cannot stand. */
  restOf: (spot: T) => number
}

/** The least costly of some spots; `undefined` for none. */
function leastOf<T>(spots: T[], { farOf, restOf }: Costs<T>): T | undefined {
  const tries = spots
    .map((spot) => ({ far: farOf(spot), spot }))
    .toSorted((a, b) => a.far - b.far)
  let best: T | undefined
  let least = Infinity
  for (const { far, spot } of tries) {
    // Every spot from here on is further than the best one costs.
    if (far >= least) {
      break
    }
    const cost = far + restOf(spot)
    if (cost >= least) {
      continue
    }

    best = spot
    least = cost
  }

  return best
}

/**
 * Where a region's name stands: at its own point, or where it covers fewer
 * dots inside the region's outline, nearest first; `undefined` for no room.
 * Every dot is drawn over it, and it never lies on the page's own.
 */
function regionSpotOf(region: MapRegionView, room: Room): Mark | undefined {
  const { dots, frame, own, taken } = room
  const { label, name, shapes } = region
  if (label === undefined || name === undefined) {
    return undefined
  }
  const size = regionSizeOf(name)
  const near = { ...frame, gap: NAME_GAP }
  const fits = (mark: Mark): boolean =>
    holds(frame, mark) && clearOf(mark, [own, ...taken], near)
  const home: Mark = { ...size, at: label.at, x: 0, y: 0 }
  if (fits(home) && coveredBy(home, dots, frame) === 0) {
    return home
  }
  const outlines = shapes.map((shape) => cornersOf(shape))

  return leastOf([home, ...spotsIn(frame, size, STEP)], {
    farOf: ({ at }) =>
      Math.hypot(at.x - label.at.x, at.y - label.at.y) * frame.scale,
    restOf: (mark) =>
      (
        fits(mark)
        && (mark === home
          || outlines.some((corners) => isInside(mark.at, corners)))
      ) ?
        coveredBy(mark, dots, frame) * DOT_COST
      : Infinity,
  })
}

/** Where a place's name stands: right beside its dot, or nowhere. */
function placeSpotOf(
  { at, name }: RouteStopView,
  room: Room,
): Mark | undefined {
  const { dots, frame, own, taken } = room
  const others = [own, ...dots.filter((dot) => dot.at !== at)]

  return besideOf(at, [name], BESIDE).find(
    (mark) =>
      holds(frame, mark)
      && clearOf(mark, taken, { ...frame, gap: NAME_GAP })
      && clearOf(mark, others, { ...frame, gap: DOT_GAP }),
  )
}

/** Things by how far a point of theirs is from the page's own place. */
function nearestFirst<T>(
  things: T[],
  from: MapPoint,
  pointOf: (thing: T) => MapPoint,
): T[] {
  const far = (thing: T): number => {
    const { x, y } = pointOf(thing)
    return Math.hypot(x - from.x, y - from.y)
  }

  return things.toSorted((a, b) => far(a) - far(b))
}

/** What the names are chosen for: the page's own stop, and the stretch. */
export interface FitNamesOptions {
  crop: MapRect
  own: RouteStopView
  /** The regions sent, as the map draws them. */
  regions: MapRegionView[]
}

/** The regions named in the stretch, the page's own first, then the nearest. */
function landsIn({ crop, own, regions }: FitNamesOptions): MapRegionView[] {
  const named = regions.filter(
    ({ label }) => label !== undefined && isIn(label.at, crop),
  )

  return nearestFirst(
    named,
    own.at,
    ({ label }) => label?.at ?? own.at,
  ).toSorted((a, b) => Number(b.id === own.sea) - Number(a.id === own.sea))
}

/** Something to name, and how it finds its spot. */
interface Wanted {
  id: string
  name: string
  spotIn: (room: Room) => Mark | undefined
}

/** The names that find a spot, each filed in the room as it is written. */
function writtenOf(wanted: Wanted[], room: Room, wide: boolean): MapName[] {
  const written: MapName[] = []
  for (const { id, name, spotIn } of wanted) {
    const mark = spotIn(room)
    if (mark === undefined) {
      continue
    }

    room.taken.push(mark)
    written.push({ id, lines: [name], mark, wide })
  }

  return written
}

/** The names a stretch writes, and where each stands. */
export function fitNames(
  { route }: PlaceChartView,
  options: FitNamesOptions,
): MapNames {
  const { crop, own } = options
  const others = route.filter((stop) => stop !== own)
  const near = others.filter(({ at }) => isIn(at, crop))
  const lands = landsIn(options).map((region): Wanted => ({
    id: region.id,
    name: region.name ?? '',
    spotIn: (room) => regionSpotOf(region, room),
  }))
  const places = nearestFirst(near, own.at, ({ at }) => at).map(
    (stop): Wanted => ({
      id: stop.id,
      name: stop.name,
      spotIn: (room) => placeSpotOf(stop, room),
    }),
  )
  const narrow: Room = {
    dots: others.map(({ at }) => dotAt(at, DOT)),
    frame: frameAt(crop, NARROW),
    own: dotAt(own.at, OWN_DOT),
    taken: [],
  }
  const wide: Room = { ...narrow, frame: frameAt(crop, WIDE) }
  const named = ownNameOf(own, narrow)
  narrow.taken.push(named.mark)

  // The names every map writes, then those only a wider one has room for.
  const land = writtenOf(lands, narrow, false)
  const place = writtenOf(places, narrow, false)
  const written = new Set([...land, ...place].map(({ id }) => id))
  const left = ({ id }: Wanted): boolean => !written.has(id)

  return {
    own: named,
    regions: [
      ...land,
      ...writtenOf(
        lands.filter((want) => left(want)),
        wide,
        true,
      ),
    ],
    places: [
      ...place,
      ...writtenOf(
        places.filter((want) => left(want)),
        wide,
        true,
      ),
    ],
  }
}
