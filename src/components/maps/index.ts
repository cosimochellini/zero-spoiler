import type { MapWorld } from '~/components/mapWorld'

import { MAP as ONE_PIECE_MAP } from './one-piece'

/**
 * Every series' world map, by slug: what the places map is drawn from. A
 * series with none has no map, and `features.worldMap` on its description
 * is still what turns a map on. A world holds no record and no prose, so
 * the worlds sit here, outside `~/data`, and may reach the browser (issue
 * #12); the server reads a world's opening rule from the series' archive
 * (`regionsFor`).
 */
const MAPS: Partial<Record<string, MapWorld>> = { 'one-piece': ONE_PIECE_MAP }

/** A series' world map, or `null` for a series without one. */
export function mapWorldOf(slug: string): MapWorld | null {
  return MAPS[slug] ?? null
}
