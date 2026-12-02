import { mapChunk, preloadChunk } from '~/lib/chunks'
import type { HeadTags } from '~/routes/$locale/-head'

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
