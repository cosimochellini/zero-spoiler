import type { PowerBody } from '~/data/features'

import { IRON_THRONE } from './power/iron-throne'
import { KINGSGUARD } from './power/kingsguard'
import { LORDS_PARAMOUNT } from './power/lords-paramount'
import { NIGHTS_WATCH } from './power/nights-watch'
import type { ThronesVocabulary } from './records/saga'

/**
 * The bodies of power the ranks page lists, in its order (epic #2504): the
 * Iron Throne and the small council (#2506), the Kingsguard (#2507), the
 * Night's Watch officers (#2508) and the Lords Paramount (#2509). Each is
 * filed by its own issue, one module each under `power/`, which the first
 * of them creates. Until then the page is live and says nothing is open
 * (#2505, as Hunter x Hunter's was, #1442).
 *
 * The show and the books tell some seats differently: a holding only one
 * medium tells carries its `source`, and a reader of the other never reaches
 * it (`withFeatures`, `Reveal.sees`), so the holder before it stays.
 */
export const BODIES: PowerBody<ThronesVocabulary>[] = [
  IRON_THRONE,
  KINGSGUARD,
  NIGHTS_WATCH,
  LORDS_PARAMOUNT,
]
