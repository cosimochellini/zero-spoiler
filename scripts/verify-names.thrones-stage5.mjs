/**
 * Game of Thrones' fifth-stage rows (#1834) for `verify-names.mjs`, kept apart
 * from the earlier stages' modules for the file-length cap. Each cast group's
 * filing child (#1837) appends its block to both tables, importing
 * `characters`, `OTHERS` and `watch` from `./verify-names.thrones.mjs` as
 * `./verify-names.thrones-stage4.mjs` does.
 */

import { characters } from './verify-names.thrones.mjs'

/**
 * Each fifth-stage character's Italian Wikipedia page, as `Page#Section` for
 * a section.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_5_TITLES = {
  // #1845, the fifth stage's Wall cast.
  olly: characters('Olly'),
  pate: characters('Pate'),
}

/**
 * Fifth-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_5_KEPT = {
  // #1845, the fifth stage's Wall cast. No Italian Wikipedia section:
  // Denys Mallister's name is the one its cast list gives for the show; the
  // books' three names stay as they are until the Mondadori forms are
  // checked.
  'denys-mallister': 'Denys Mallister',
  'xhondo': 'Xhondo',
  'marwyn': 'Marwyn',
  'alleras': 'Alleras',
}
