/**
 * Game of Thrones' fourth-stage rows (#1739) for `verify-names.mjs`, kept apart
 * from `./verify-names.thrones.mjs` and `./verify-names.thrones-stage3.mjs`
 * for the file-length cap. Each cast group's filing child appends its block
 * to both tables, importing `characters`, `OTHERS` and `watch` from
 * `./verify-names.thrones.mjs` as the third stage's module does.
 */

import { characters } from './verify-names.thrones.mjs'

/**
 * Each fourth-stage character's Italian Wikipedia page, as `Page#Section` for
 * a section.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_4_TITLES = {
  // #1749, the fourth stage's Eyrie cast.
  'oswell-kettleblack': characters('Oswell Kettleblack'),
  // #1753, the fourth stage's Dreadfort cast.
  'walda-frey': characters('Walda Frey'),
}

/**
 * Fourth-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_4_KEPT = {
  // #1747, the fourth stage's King's Landing cast. No Italian Wikipedia
  // entry: the name stays as it is until the Mondadori form is checked.
  'taena-merryweather': 'Taena Merryweather',
  // #1753, the fourth stage's Dreadfort cast. Italian Wikipedia has no entry
  // for either: Tansy is the show's alone, and Ralf Kenning stays as he is
  // until the Mondadori form is checked.
  'tansy': 'Tansy',
  'ralf-kenning': 'Ralf Kenning',
}
