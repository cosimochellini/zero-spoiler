import type { MapWorld } from '~/components/mapWorld'
import { loadOrReload, MAP_RELOADED } from '~/lib/reloadOnce'

/**
 * Every series' world map, by slug, each in a chunk of its own: a reader
 * downloads their own series' world and no other, and a series without a
 * map downloads none. `features.worldMap` on a series' description is still
 * what turns a map on. A world holds no record and no prose, so the worlds
 * sit here, outside `~/data`, and may reach the browser (issue #12); the
 * server reads a world's opening rule and any region it sends from the
 * series' archive.
 *
 * A page draws its map synchronously, so its world is loaded before it
 * renders: by the places routes' `beforeLoad` on the server and on a
 * navigation, and by the router before it hydrates (`src/router.tsx`). The
 * document names the chunk in its head (`mapChunk`, `~/lib/chunks`), so it
 * downloads beside the entry.
 */
const WORLDS: Partial<Record<string, () => Promise<MapWorld>>> = {
  'one-piece': async () => {
    const { MAP } = await import('./one-piece')
    return MAP
  },
  'game-of-thrones': async () => {
    const { THRONES_MAP } = await import('./game-of-thrones')
    return THRONES_MAP
  },
}

/** Loading worlds once each, and reading the ones loaded. */
export interface WorldCache {
  /**
   * Loads a series' world map: `null` for a series without one. The same
   * promise for every call while it loads or once it has; a load that fails
   * is forgotten, so the next call tries again.
   */
  load: (slug: string) => Promise<MapWorld | null>
  /** A world already loaded; `undefined` while it is not. */
  loaded: (slug: string) => MapWorld | null | undefined
}

/** A cache over these worlds' loaders. */
export function worldCache(
  worlds: Partial<Record<string, () => Promise<MapWorld>>>,
): WorldCache {
  const loaded = new Map<string, MapWorld | null>()
  const loading = new Map<string, Promise<MapWorld | null>>()
  const fetchWorld = async (slug: string): Promise<MapWorld | null> => {
    const world = worlds[slug]
    let found: MapWorld | null = null
    if (world !== undefined) {
      try {
        found = await world()
      } catch (error) {
        loading.delete(slug)
        throw error
      }
    }
    loaded.set(slug, found)
    return found
  }

  return {
    // Not `async`: it hands back the cached promise itself, so React's
    // `use()` sees one promise per world (`useMapWorld`).
    // eslint-disable-next-line @typescript-eslint/promise-function-async -- the cached promise, not a fresh one per call
    load: (slug) => {
      let load = loading.get(slug)
      if (load === undefined) {
        load = fetchWorld(slug)
        loading.set(slug, load)
      }
      return load
    },
    loaded: (slug) => loaded.get(slug),
  }
}

const CACHE = worldCache(WORLDS)

/** Loads a series' world map, once: `null` for a series without one. */
export const loadMapWorld = CACHE.load

/** A series' world map if it is loaded already (`WorldCache.loaded`). */
export const loadedMapWorld = CACHE.loaded

/**
 * `loadMapWorld` for the page in the address bar: a chunk that cannot be
 * fetched reloads the page once per tab and address (`loadOrReload`, #930),
 * as the shared copy does. A hovered link's preload asks `loadMapWorld`
 * instead, which never reloads the page into it: it only fails, and the
 * navigation, if it comes, asks again. `signal` is the navigation's own.
 */
export async function loadMapWorldOrReload(
  slug: string,
  signal?: AbortSignal,
): Promise<MapWorld | null> {
  return loadOrReload(async () => loadMapWorld(slug), {
    flag: MAP_RELOADED,
    signal,
  })
}
