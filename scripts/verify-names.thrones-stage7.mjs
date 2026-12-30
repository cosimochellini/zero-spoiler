/**
 * Game of Thrones' seventh-stage rows (#2548) for `verify-names.mjs`, kept
 * apart from the earlier stages' modules for the file-length cap. Each cast
 * group's filing child (#2552) appends its block to both tables, importing
 * `characters` from `./verify-names.thrones.mjs` as
 * `./verify-names.thrones-stage6.mjs` does.
 */

/**
 * Each seventh-stage character's Italian Wikipedia page, as `Page#Section` for
 * a section.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_7_TITLES = {}

/**
 * Seventh-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_7_KEPT = {
  // #2570, the seventh stage's war in the south. No Italian page or section:
  // the name is written as it is.
  'dickon-tarly': 'Dickon Tarly',
}
