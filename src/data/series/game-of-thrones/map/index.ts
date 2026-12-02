import type { MapRegionView } from '~/lib/view/map'

import { REGIONS } from './regions'

export { thronesPointOf } from './points'

/**
 * Game of Thrones' world map on the server: the rule that opens its regions,
 * the outlines it sends and each place's point (`./points`). Each region is
 * a place dossier's `region` word and opens itself, once the reader has
 * reached a place filed under it; its outline and label point leave the
 * server with that page and no earlier (`placesPage`, `chartOf`), as a
 * place's point leaves with the place. The browser's world holds the box
 * alone (`~/components/maps/game-of-thrones`).
 */

const IDS = new Set<string>(Object.keys(REGIONS))

function isRegion(word: string): word is keyof typeof REGIONS {
  return IDS.has(word)
}

/** The regions places filed under these words open: the words that are one. */
export function thronesRegionsFor(words: Iterable<string>): Set<string> {
  return new Set([...words].filter((word) => isRegion(word)))
}

/**
 * The outlines of these opened lands, and no other. The sea is never sent:
 * it has no shape, so its places stand on the fog (owner, 2026-12-02).
 */
export function thronesRegionShapesFor(opened: Set<string>): MapRegionView[] {
  const shapes: MapRegionView[] = []
  for (const [id, region] of Object.entries(REGIONS)) {
    if (opened.has(id) && region.label !== undefined) {
      shapes.push({ id, ...region })
    }
  }

  return shapes
}
