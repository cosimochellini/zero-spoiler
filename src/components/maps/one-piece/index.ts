import type { MapWorld } from '~/components/mapWorld'
import { regionsFor } from '~/lib/view/chart'

import { DECOR } from './decor'
import { openingOf, sagaSpotOf } from './layout'
import { BOX, FOG_END, LABELS, ORIGIN, REGIONS, SAGA_TINTS } from './regions'
import { legsOf, tailLine } from './route'

/**
 * One Piece's sea chart as the engine draws it: the world as Oda draws it
 * (`./regions`), its decor (`./decor`), where its names go and the window
 * it opens on (`./layout`), the route sailed (`./route`), and the rule that
 * opens its seas (`regionsFor`). Where each place sits, and its island's
 * outline, stay on the server (`chartPointOf` on One Piece's archive).
 */
export const MAP: MapWorld = {
  box: BOX,
  decor: DECOR,
  fogEnd: FOG_END,
  openingOf,
  regions: { labels: LABELS, regionsFor, table: REGIONS },
  route: { legsOf, origin: ORIGIN, tailLine },
  sagaSpotOf,
  sagaTints: SAGA_TINTS,
}
