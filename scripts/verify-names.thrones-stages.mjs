// Game of Thrones' name tables from the third stage on, one module a stage,
// merged here in stage order for `./verify-names.tables.mjs`.

import * as stage3 from './verify-names.thrones-stage3.mjs'
import * as stage4 from './verify-names.thrones-stage4.mjs'
import * as stage5 from './verify-names.thrones-stage5.mjs'
import * as stage6 from './verify-names.thrones-stage6.mjs'
import * as stage7 from './verify-names.thrones-stage7.mjs'
import * as stage8 from './verify-names.thrones-stage8.mjs'

/**
 * Each later-stage character's Italian Wikipedia page; see `ITALIAN_TITLES`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGES_TITLES = {
  ...stage3.THRONES_STAGE_3_TITLES,
  ...stage4.THRONES_STAGE_4_TITLES,
  ...stage5.THRONES_STAGE_5_TITLES,
  ...stage6.THRONES_STAGE_6_TITLES,
  ...stage7.THRONES_STAGE_7_TITLES,
  ...stage8.THRONES_STAGE_8_TITLES,
}

/**
 * Later-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGES_KEPT = {
  ...stage3.THRONES_STAGE_3_KEPT,
  ...stage4.THRONES_STAGE_4_KEPT,
  ...stage5.THRONES_STAGE_5_KEPT,
  ...stage6.THRONES_STAGE_6_KEPT,
  ...stage7.THRONES_STAGE_7_KEPT,
  ...stage8.THRONES_STAGE_8_KEPT,
}
