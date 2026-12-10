import { notFound } from '@tanstack/react-router'

import {
  loadedMapWorld,
  loadMapWorld,
  loadMapWorldOrReload,
} from '~/components/maps'
import { mapChunk, preloadChunk } from '~/lib/chunks'
import type { Series } from '~/lib/progress/series'
import type { HeadTags } from '~/routes/$locale/-head'
import { requirePage } from '~/routes/$series/$locale/-found'

/**
 * The places routes' series world map: loaded before a page draws with it,
 * and linked in the page's head.
 */

/** What a places route's `beforeLoad` is handed, as far as it reads it. */
export interface PlacesBeforeLoad {
  abortController: AbortController
  context: { series: Series }
  preload: boolean
}

/**
 * A places route's guard: a 404 for a series without the page, then its
 * world map, before the chart or the place's map draws with it. A hovered
 * link's preload loads it without the reload a failed navigation gets
 * (`loadMapWorldOrReload`), so it never reloads the page into it.
 */
export async function beforePlacesLoad({
  abortController,
  context,
  preload,
}: PlacesBeforeLoad): Promise<void> {
  requirePage(context.series, 'places')
  await (preload ?
    loadMapWorld(context.series.slug)
  : loadMapWorldOrReload(context.series.slug, abortController.signal))
}

/**
 * A region page's guard (#1921): the places routes' guard, then a 404 for a
 * series whose world map gives its regions no page of their own, so its
 * loader never asks the server. One Piece's region addresses answer as any
 * unknown address does.
 */
export async function beforeRegionLoad(match: PlacesBeforeLoad): Promise<void> {
  await beforePlacesLoad(match)
  if (loadedMapWorld(match.context.series.slug)?.regionPages !== true) {
    throw notFound()
  }
}

/**
 * A places page's head with its series' world map chunk linked, so it
 * downloads beside the entry rather than once the router asks for it
 * before hydrating (#1575). A series without a map has no chunk to link.
 */
export function withWorldPreload<H extends HeadTags | Record<string, never>>(
  head: H,
  slug: string,
): H {
  return 'links' in head ?
      { ...head, links: [...head.links, ...preloadChunk(mapChunk(slug))] }
    : head
}
