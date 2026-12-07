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
  // #1843, the fifth stage's Dorne cast.
  'doran-martell': 'Casa Martell#Doran Martell',
  'areo-hotah': characters('Areo Hotah'),
  'trystane-martell': 'Casa Martell#Trystane Martell',
  'obara-sand': 'Casa Martell#Obara Sand',
  'nymeria-sand': 'Casa Martell#Nymeria Sand',
  'tyene-sand': 'Casa Martell#Tyene Sand',
  'arianne-martell': 'Casa Martell#Arianne Martell',
  'gerold-dayne': characters('Gerold Dayne'),
}

/**
 * Fifth-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_5_KEPT = {}
