import type { Point, Rect } from '~/components/chartGeometry'
import { viewsOf } from '~/components/chartView'
import type { MapWorld } from '~/components/mapWorld'
import type { MapRegionView, RegionShape } from '~/lib/view/map'
import type { StopView } from '~/lib/view/places'

/**
 * A region's own map (#1921): the stretch of the world the server framed
 * (`crop` on the region's page), drawn as a world of its own. Its box is the
 * stretch, and the region and its places are moved into it, so the engine
 * (`SeaChart`) zooms, pans, stands upright and places names in it as it does
 * on the whole map. Only what the page sent is moved: the region alone, and
 * outside it the fog.
 */

/** What a region's map draws: its world, its places and its region. */
export interface RegionChart {
  open: StopView[]
  regions: MapRegionView[]
  world: MapWorld
}

/** A point moved into the stretch. */
function shifted<P extends Point>(point: P, crop: Rect): P {
  return { ...point, x: point.x - crop.x, y: point.y - crop.y }
}

/**
 * A region's piece moved into the stretch. A server-sent region is drawn in
 * polygons (`~/data/series/game-of-thrones/map/regions`); a path, which a
 * world's own regions may use, cannot be moved and is left as it is.
 */
function shiftedShape(shape: RegionShape, crop: Rect): RegionShape {
  if ('points' in shape) {
    return { points: shape.points.map((point) => shifted(point, crop)) }
  }
  if ('d' in shape) {
    return shape
  }

  return shifted(shape, crop)
}

/** A region moved into the stretch: its pieces and its label point. */
function shiftedRegion(region: MapRegionView, crop: Rect): MapRegionView {
  return {
    ...region,
    shapes: region.shapes.map((shape) => shiftedShape(shape, crop)),
    ...(region.label !== undefined && {
      label: { ...region.label, at: shifted(region.label.at, crop) },
    }),
  }
}

/**
 * The world of a region's map: the stretch's box, opened whole, with the
 * places' names written and no link to the region's own page, which it is.
 */
function worldIn(world: MapWorld, crop: Rect): MapWorld {
  const box = { width: crop.width, height: crop.height }
  const { whole } = viewsOf(box)

  return {
    box,
    fogEnd: shifted(world.fogEnd, crop),
    openingOf: () => whole,
    placeNames: 'places',
    sagaSpotOf: world.sagaSpotOf,
    sagaTints: world.sagaTints,
  }
}

/** A region's map: the world cropped to the stretch, its places and region in it. */
export function regionChartOf(
  world: MapWorld,
  crop: Rect,
  { open, regions }: Pick<RegionChart, 'open' | 'regions'>,
): RegionChart {
  return {
    open: open.map((stop) =>
      stop.chart === null ?
        stop
      : { ...stop, chart: shifted(stop.chart, crop) },
    ),
    regions: regions.map((region) => shiftedRegion(region, crop)),
    world: worldIn(world, crop),
  }
}
