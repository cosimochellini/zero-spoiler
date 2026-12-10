import {
  cropAround,
  type MapPoint,
  type MapRect,
  type MapRegionView,
  type RegionShape,
} from '~/lib/view/map'
import type { RegionView, StopView } from '~/lib/view/places'
import type { DocumentHead, PlaceWordsView } from '~/lib/view/records'
import { translatorOf } from '~/server/copy.server'

import { namedRegionsOf, sagasOf, stopOf } from './places.server'
import { wordsOf } from './printed.server'
import type { Reader } from './reader.server'

/**
 * A region's own page (#1921): the region alone on the map, its reached
 * places named there, and the places list under it. Apart from the places
 * page's module, which it shares the stops and the regions with.
 */

/** A region's page: what names it, and what it draws. */
export interface RegionPage {
  head: DocumentHead
  region: RegionView
}

/**
 * A region's page, or `null` for a region the reader has not reached, for a
 * region with no outline (the sea), for a word no region has, and for a
 * series whose map draws its own regions. All four answer the same `null`,
 * so the address never tells a hidden region from a typo. It returns rather
 * than throws, as a place's page does: `notFound()` is a router signal, and
 * a signal thrown across an RPC boundary is only an error.
 */
export function regionPage(id: string, r: Reader): null | RegionPage {
  const reached = reachedRegionOf(id, r)
  if (reached === null) {
    return null
  }
  const { open, region, words } = reached
  const t = translatorOf(r.archive.series, r.locale)

  return {
    head: {
      title: t('region.pageTitle', { name: region.name }),
      description: t('region.pageDescription', { name: region.name }),
    },
    region: {
      crop: cropOf(region, open),
      open,
      region,
      sagas: sagasOf(open, r),
      ...(words !== undefined && { words }),
    },
  }
}

/** A region the reader has reached, named, and its reached places. */
interface Reached {
  open: StopView[]
  region: MapRegionView & { name: string }
  words: PlaceWordsView | undefined
}

/**
 * The region and its reached places, in the reader's own medium, or `null`
 * when the reader has reached none of its places, when it has no outline or
 * no name, and on a series without the map.
 */
function reachedRegionOf(id: string, r: Reader): null | Reached {
  const { archive } = r
  // The places page's own split, narrowed to the stops whose word the map
  // draws in this region (`regionsFor`, as the places page opens regions),
  // so a region the places page links always has its page, with no bookmark
  // too.
  const open = r
    .split(archive.places, stopOf)
    .open.filter((stop) => archive.regionsFor([stop.sea]).has(id))
  if (!archive.series.features.worldMap || open.length === 0) {
    return null
  }
  const words = wordsOf(open, r)
  const region = namedRegionsOf(
    archive.regionsFor([id]),
    words?.regions,
    r,
  )?.find((sent) => sent.id === id)

  return region?.label === undefined || region.name === undefined ?
      null
    : { open, region: { ...region, name: region.name }, words }
}

/** Every corner of a region's piece, in the world's box. */
function cornersOf(shape: RegionShape): MapPoint[] {
  if ('points' in shape) {
    return shape.points
  }
  if ('d' in shape) {
    // A path is drawn whole; its label point stands in for it.
    return []
  }

  return [
    { x: shape.x, y: shape.y },
    { x: shape.x + shape.width, y: shape.y + shape.height },
  ]
}

/**
 * The stretch the region's map frames: its outline, its label and its
 * places, with a margin, in the proportions a place's map frames
 * (`cropAround`), and kept inside the world.
 */
function cropOf(region: MapRegionView, open: StopView[]): MapRect {
  const points: MapPoint[] = [
    ...region.shapes.flatMap((shape) => cornersOf(shape)),
    ...(region.label === undefined ? [] : [region.label.at]),
    ...open.flatMap(({ chart }) => (chart === null ? [] : [chart])),
  ]
  const { height, width, x, y } = cropAround(points)

  return { x, y, width, height }
}
