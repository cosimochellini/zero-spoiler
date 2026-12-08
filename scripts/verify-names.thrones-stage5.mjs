/**
 * Game of Thrones' fifth-stage rows (#1834) for `verify-names.mjs`, kept apart
 * from the earlier stages' modules for the file-length cap. Each cast group's
 * filing child (#1837) appends its block to both tables, importing
 * `characters`, `OTHERS` and `watch` from `./verify-names.thrones.mjs` as
 * `./verify-names.thrones-stage4.mjs` does.
 */

/**
 * Each fifth-stage character's Italian Wikipedia page, as `Page#Section` for
 * a section.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_5_TITLES = {}

/**
 * Fifth-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_5_KEPT = {
  // #1844, the fifth stage's Braavos cast. No Italian Wikipedia section:
  // "Orfana" is the show's Italian name in Italian Wikipedia's cast table
  // (the record is the books', whose Mondadori form is not checked); the
  // other two names stay as they are.
  'waif': 'Orfana',
  'ternesio-terys': 'Ternesio Terys',
  'brusco': 'Brusco',
}
