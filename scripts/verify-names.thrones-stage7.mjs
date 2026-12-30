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
export const THRONES_STAGE_7_TITLES = {
  // #2561, the seventh stage's Winterfell and North cast.
  // Section 5.5.3, Rickard's daughter: the page has a second "Lyanna Stark"
  // section, for Cregan's.
  'lyanna-stark': 'Casa Stark#Lyanna Stark',
  'rhaegar-targaryen': 'Casa Targaryen#Rhaegar Targaryen',
}

/**
 * Seventh-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_7_KEPT = {
  // #2561, the seventh stage's Winterfell and North cast. No Italian page or
  // section: Italian Wikipedia's season-7 episode list writes the name as it
  // is.
  'ned-umber': 'Ned Umber',
  // #2570, the seventh stage's war in the south. No Italian page or section:
  // the name is written as it is.
  'dickon-tarly': 'Dickon Tarly',
  // #2601, the named corpse of the Citadel. No Italian page or section: the
  // name is written as it is.
  'weyland': 'Weyland',
}
