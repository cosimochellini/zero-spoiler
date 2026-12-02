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
  // #1754, the fourth stage's Essos and Meereen cast. Oznak is named only in
  // the prose of Barristan Selmy's section.
  'oznak-zo-pahl': characters('Barristan Selmy'),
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
  // #1754, the fourth stage's Essos and Meereen cast. Italian Wikipedia names
  // Oznak only in the prose of Barristan Selmy's section, as the books do.
  'oznak-zo-pahl': 'Oznak zo Pahl',
}
