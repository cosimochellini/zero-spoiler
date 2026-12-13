/**
 * Game of Thrones' sixth-stage rows (#1937) for `verify-names.mjs`, kept apart
 * from the earlier stages' modules for the file-length cap. Each cast group's
 * filing child (#1940) appends its block to both tables, importing
 * `characters`, `OTHERS` and `watch` from `./verify-names.thrones.mjs` as
 * `./verify-names.thrones-stage5.mjs` does.
 */

/**
 * Each sixth-stage character's Italian Wikipedia page, as `Page#Section` for
 * a section.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_6_TITLES = {
  // #1951, beyond the Wall: the Italian dub's name, Italian Wikipedia's
  // page of its own.
  'night-king': 'Re della Notte',
}

/**
 * Sixth-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_6_KEPT = {
  // #1945, the sixth stage's King's Landing cast. No Italian Wikipedia
  // section: both names stay as they are until the Mondadori forms (and,
  // for Unella, the dub's) are checked.
  'unella': 'Unella',
  'robert-strong': 'Robert Strong',
  // #1951, beyond the Wall. No Italian Wikipedia section: the books-only
  // name in Italian until the Mondadori form is checked.
  'leaf': 'Foglia',
}
