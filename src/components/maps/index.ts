import type { MapWorld } from '~/components/mapWorld'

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
 * navigation, and by the router before it hydrates (`src/router.tsx`).
 */
const WORLDS: Partial<Record<string, () => Promise<MapWorld>>> = {
  'one-piece': async () => {
    const { MAP } = await import('./one-piece')
    return MAP
  },
}

/** The worlds loaded so far, `null` for a series without one. */
const loaded = new Map<string, MapWorld | null>()
/** The loads under way, so a world is fetched once. */
const loading = new Map<string, Promise<MapWorld | null>>()

/** Loads a series' world map, once: `null` for a series without one. */
export async function loadMapWorld(slug: string): Promise<MapWorld | null> {
  const known = loaded.get(slug)
  if (known !== undefined) {
    return known
  }
  let load = loading.get(slug)
  if (load === undefined) {
    load = fetchWorld(slug)
    loading.set(slug, load)
  }

  return load
}

/** Fetches a series' world map and keeps it. */
async function fetchWorld(slug: string): Promise<MapWorld | null> {
  const world = WORLDS[slug]
  const found = world === undefined ? null : await world()
  loaded.set(slug, found)

  return found
}

/**
 * A series' world map if it is loaded already: `null` for a series without
 * one, `undefined` while it is not loaded yet.
 */
export function loadedMapWorld(slug: string): MapWorld | null | undefined {
  return loaded.get(slug)
}
