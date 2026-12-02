import { use } from 'react'

import { loadedMapWorld, loadMapWorld } from '~/components/maps'
import type { MapWorld } from '~/components/mapWorld'
import { useBookmark } from '~/lib/progress/BookmarkContext'

/**
 * The world map of the series the route selected. The route has loaded it
 * before the page renders (`loadMapWorld`); one that has not suspends until
 * it has. Only a series with one draws a map (`features.worldMap`), so a
 * page that asks without one is a bug, and it throws rather than draw
 * another series' world.
 */
export function useMapWorld(): MapWorld {
  const { series } = useBookmark()
  const slug = series?.slug
  const known = slug === undefined ? null : loadedMapWorld(slug)
  const world =
    known === undefined && slug !== undefined ? use(loadMapWorld(slug)) : known
  if (world === null || world === undefined) {
    throw new Error(`No world map for ${slug ?? 'a shared page'}`)
  }

  return world
}
