/**
 * Game of Thrones' eighth-stage rows (#2631) for `verify-names.mjs`, kept
 * apart from the earlier stages' modules for the file-length cap. Each cast
 * group's filing child (#2636) appends its block to both tables, importing
 * `characters` from `./verify-names.thrones.mjs` as
 * `./verify-names.thrones-stage6.mjs` does.
 */

/**
 * Each eighth-stage character's Italian Wikipedia page, as `Page#Section` for
 * a section.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_8_TITLES = {}

/**
 * Eighth-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_8_KEPT = {
  // #2647, the eighth stage's King's Landing cast. No Italian page or
  // section: each name is written as it is.
  eddie: 'Eddie',
  alanna: 'Alanna',
  // #2651, the eighth stage's road south and the fall. No Italian page or
  // section: Italian Wikipedia's season-8 episode list writes the name as it
  // is.
  martha: 'Martha',
  // #2655, the eighth stage's aftermath. No Italian page or section: Italian
  // Wikipedia's cast list and season-8 episode list write the name as it is
  // ("Arcimaestro Ebrose").
  ebrose: 'Ebrose',
}
