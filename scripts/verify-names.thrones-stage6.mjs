/**
 * Game of Thrones' sixth-stage rows (#1937) for `verify-names.mjs`, kept apart
 * from the earlier stages' modules for the file-length cap. Each cast group's
 * filing child (#1940) appends its block to both tables, importing
 * `characters`, `OTHERS` and `watch` from `./verify-names.thrones.mjs` as
 * `./verify-names.thrones-stage5.mjs` does.
 */

import { characters } from './verify-names.thrones.mjs'

/**
 * Each sixth-stage character's Italian Wikipedia page, as `Page#Section` for
 * a section.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_6_TITLES = {
  // #1949, the sixth stage's Winterfell and North cast.
  'lyanna-mormont': characters('Lyanna Mormont'),
  'barbrey-dustin': characters('Barbrey Dustin'),
  'arnolf-karstark': characters('Arnolf Karstark'),
}

/**
 * Sixth-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_6_KEPT = {
  // #1949, the sixth stage's Winterfell and North cast. No Italian Wikipedia
  // section: the names stay as they are until the dub's (Wolkan, Harald) or
  // the Mondadori edition's (Wylla) forms are checked.
  'wolkan': 'Wolkan',
  'harald-karstark': 'Harald Karstark',
  'wylla-manderly': 'Wylla Manderly',
}
