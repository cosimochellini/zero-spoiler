import {
  isIn,
  type MapPoint,
  type MapRect,
  type MapRegionView,
} from '~/lib/view/map'
import type {
  PlaceNamesView,
  RegionNameView,
  RouteStopView,
} from '~/lib/view/places'

import {
  clearOf,
  type Frame,
  frameAt,
  HALF,
  holds,
  type Mark,
  markAt,
  type Size,
  sizeOf,
  spotFor,
} from './mapBoxes.server'
import { ownNameOf } from './placeOwnName.server'
import {
  besideOf,
  DOT,
  DOT_GAP,
  NAME_GAP,
  NARROW,
  nearOf,
  OWN_DOT,
  type Room,
  sentPoint,
  WIDE,
  widened,
} from './placeRoom.server'

/**
 * Which names a routeless map's stretch writes, and where (Game of Thrones,
 * #2402): the page's own place always, then the regions, its own first, then
 * the places nearest it, each right beside its dot. A name with no room is
 * left out and its place keeps its dot.
 *
 * A name is written when it stands clear at every width the map is drawn at
 * from the narrowest up, so the page is right as sent, with no script, and
 * the browser never works it out again.
 */

/** How far past its dot's middle a name starts. */
const BESIDE = 8
/** A region's name: a mono letter's advance, its padding and its height. */
const REGION_LETTER = 7.2
const REGION_PAD = 9
const REGION_HEIGHT = 15
/** What one more dot under it is worth in distance, in pixels. */
const DOT_COST = 60
/** How fine the search for its spot is, in pixels. */
const REGION_STEP = 10

/** Every second crossing of an outline is a way out of it. */
const EVEN = 2

/** A box's size, square. */
function square(size: number): Size {
  return { height: size, width: size }
}

/** Where a place's name stands: right beside its dot, or nowhere. */
function placeSpotOf(stop: RouteStopView, room: Room): Mark | undefined {
  const { dots, frame, own, taken } = room
  const dot = dots.get(stop)
  if (dot === undefined) {
    return undefined
  }
  const size = sizeOf([stop.name])
  const others = nearOf(dot.at, size, [own, ...dots.values()]).filter(
    (mark) => mark !== dot,
  )
  const names = nearOf(dot.at, size, taken)

  return besideOf(dot.at, size, BESIDE).find(
    (mark) =>
      holds(frame, mark)
      && clearOf(mark, others, { frame, gap: DOT_GAP })
      && clearOf(mark, names, { frame, gap: NAME_GAP }),
  )
}

/**
 * Where a region's name stands: at its own point, or where it covers fewer
 * dots inside the region's outline, nearest first; `undefined` for no room.
 * Every dot is drawn over it, and it never lies on the page's own.
 */
function regionSpotOf(region: NamedRegion, room: Room): Mark | undefined {
  const { frame, own, taken } = room
  const size = {
    height: REGION_HEIGHT,
    width: Math.ceil(region.name.length * REGION_LETTER + REGION_PAD),
  }
  const home = markAt(region.at, size, frame)
  const names = [own, ...taken]
  const stands = (mark: Mark): boolean =>
    clearOf(mark, names, { frame, gap: NAME_GAP })
  const dots = Array.from(room.dots.values(), (dot) => widened(dot))
  // What staying at its own point costs.
  const least =
    holds(frame, home) && stands(home) ?
      DOT_COST * coveredBy(home, dots)
    : Infinity
  if (least === 0) {
    return home
  }
  const inside = insideOf(region, frame)
  const spot = spotFor(frame, {
    dots,
    farOf: ({ x, y }) => Math.hypot(x - home.at.x, y - home.at.y),
    fits: (at) => inside(at) && stands({ ...home, at }),
    least,
    price: DOT_COST,
    size,
    step: REGION_STEP,
  })
  if (spot === undefined) {
    return least === Infinity ? undefined : home
  }

  return { ...home, at: { x: spot.x, y: spot.y } }
}

/** How many dots a box fixed to the map covers. */
function coveredBy({ at, height, width }: Mark, dots: Mark[]): number {
  return dots.filter(
    (dot) =>
      Math.abs(dot.at.x - at.x) < (dot.width + width) * HALF
      && Math.abs(dot.at.y - at.y) < (dot.height + height) * HALF,
  ).length
}

/**
 * Whether a point of a frame lies inside a region (even-odd, piece by
 * piece). The spots are asked for row by row, so a row's crossings are
 * worked out once.
 */
function insideOf(
  { shapes }: NamedRegion,
  { crop, scale }: Frame,
): (point: MapPoint) => boolean {
  let row = NaN
  let crossings: number[][] = []

  return (point) => {
    if (point.y !== row) {
      row = point.y
      const y = crop.y + point.y / scale
      crossings = shapes.map((shape) =>
        'points' in shape ? crossingsAt(y, shape.points) : [],
      )
    }
    const x = crop.x + point.x / scale

    return crossings.some(
      (xs) => xs.filter((crossing) => crossing > x).length % EVEN === 1,
    )
  }
}

/** Where an outline crosses a height. */
function crossingsAt(y: number, points: MapPoint[]): number[] {
  const xs: number[] = []
  let from = points.at(-1)
  for (const to of points) {
    if (from !== undefined && from.y > y !== to.y > y) {
      xs.push(((to.x - from.x) * (y - from.y)) / (to.y - from.y) + from.x)
    }
    from = to
  }

  return xs
}

/** Things by how far a point of theirs is from the page's own place. */
function nearestFirst<T extends { at: MapPoint }>(
  things: T[],
  from: MapPoint,
): T[] {
  return things
    .map((thing) => ({
      far: Math.hypot(thing.at.x - from.x, thing.at.y - from.y),
      thing,
    }))
    .toSorted((a, b) => a.far - b.far)
    .map(({ thing }) => thing)
}

/** A region with a name and a point to write it at. */
interface NamedRegion extends Pick<MapRegionView, 'id' | 'shapes'> {
  at: MapPoint
  name: string
}

/** The regions named in the stretch, the page's own first, then the nearest. */
function landsIn({ crop, own, regions }: FitNamesOptions): NamedRegion[] {
  const named: NamedRegion[] = []
  for (const { id, label, name, shapes } of regions) {
    if (label !== undefined && name !== undefined && isIn(label.at, crop)) {
      named.push({ at: label.at, id, name, shapes })
    }
  }

  return nearestFirst(named, own.at).toSorted(
    (a, b) => Number(b.id === own.sea) - Number(a.id === own.sea),
  )
}

/** What the names are chosen for. */
export interface FitNamesOptions {
  /** The stretch the page frames (`placeFrame`). */
  crop: MapRect
  /** The page's own place, one of `route`. */
  own: RouteStopView
  /** The regions sent, their outlines still points. */
  regions: MapRegionView[]
  /** The places sent. */
  route: RouteStopView[]
}

/** A stretch at a least width, with no name written on it yet. */
function roomAt(width: number, { crop, own, route }: FitNamesOptions): Room {
  const frame = frameAt(crop, width)
  const dots = new Map<RouteStopView, Mark>()
  for (const stop of route) {
    if (stop !== own) {
      dots.set(stop, markAt(stop.at, square(DOT), frame))
    }
  }

  return { dots, frame, own: markAt(own.at, square(OWN_DOT), frame), taken: [] }
}

/** The names a stretch writes, and where each stands. */
export function fitNames(options: FitNamesOptions): PlaceNamesView {
  const { crop, own, route } = options
  const near = route.filter((stop) => stop !== own && isIn(stop.at, crop))
  const narrow = roomAt(NARROW, options)
  const { mark, view } = ownNameOf(own, narrow)
  const names: PlaceNamesView = { own: view, places: [], regions: [] }
  narrow.taken.push(mark)
  const lands = writeLands(landsIn(options), narrow, names)
  const places = writePlaces(nearestFirst(near, own.at), narrow, names)

  // Then the names only a wider map has room for.
  const wide = roomAt(WIDE, options)
  for (const taken of narrow.taken) {
    wide.taken.push(grown(taken, WIDE / NARROW))
  }
  writeLands(lands, wide, names)
  writePlaces(places, wide, names)

  return names
}

/** A box on a map this many times as wide. */
function grown(mark: Mark, times: number): Mark {
  return { ...mark, at: { x: mark.at.x * times, y: mark.at.y * times } }
}

/** What marks the names of a room, `wide` or not. */
function marksOf({ frame }: Room): Pick<RegionNameView, 'wide'> {
  return frame.width === WIDE ? { wide: true } : {}
}

/** Writes the regions' names that find a spot, and returns the others. */
function writeLands(
  lands: NamedRegion[],
  room: Room,
  names: PlaceNamesView,
): NamedRegion[] {
  const { crop, scale } = room.frame
  const left: NamedRegion[] = []
  for (const region of lands) {
    const mark = regionSpotOf(region, room)
    if (mark === undefined) {
      left.push(region)
      continue
    }
    room.taken.push(mark)
    const x = crop.x + mark.at.x / scale
    const y = crop.y + mark.at.y / scale
    names.regions.push({
      at: sentPoint({ x, y }),
      id: region.id,
      ...marksOf(room),
    })
  }

  return left
}

/** Writes the places' names that find a spot, and returns the others. */
function writePlaces(
  places: RouteStopView[],
  room: Room,
  names: PlaceNamesView,
): RouteStopView[] {
  const left: RouteStopView[] = []
  for (const stop of places) {
    const mark = placeSpotOf(stop, room)
    if (mark === undefined) {
      left.push(stop)
      continue
    }
    room.taken.push(mark)
    names.places.push({ id: stop.id, x: mark.x, y: mark.y, ...marksOf(room) })
  }

  return left
}
