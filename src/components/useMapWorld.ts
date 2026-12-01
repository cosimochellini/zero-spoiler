import { mapWorldOf } from '~/components/maps'
import type { MapWorld } from '~/components/mapWorld'
import { useBookmark } from '~/lib/progress/BookmarkContext'

/**
 * The world map of the series the route selected. Only a series with one
 * draws a map (`features.worldMap`), so a page that asks without one is a
 * bug, and it throws rather than draw another series' world.
 */
export function useMapWorld(): MapWorld {
  const { series } = useBookmark()
  const world = series === null ? null : mapWorldOf(series.slug)
  if (world === null) {
    throw new Error(`No world map for ${series?.slug ?? 'a shared page'}`)
  }

  return world
}
