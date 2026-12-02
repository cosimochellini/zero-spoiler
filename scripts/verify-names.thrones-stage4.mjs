/**
 * Game of Thrones' fourth-stage rows (#1739) for `verify-names.mjs`, kept apart
 * from `./verify-names.thrones.mjs` and `./verify-names.thrones-stage3.mjs`
 * for the file-length cap. Each cast group's filing child appends its block
 * to both tables, importing `characters`, `OTHERS` and `watch` from
 * `./verify-names.thrones.mjs` as the third stage's module does.
 */

import { characters, watch } from './verify-names.thrones.mjs'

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
  // #1752, the fourth stage's Wall and beyond cast.
  'cotter-pyke': watch('Cotter Pyke'),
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
  // #1752, the fourth stage's Wall and beyond cast, Mag the Mighty included
  // (filed in season 3 for his book gate). No Italian Wikipedia entry: the
  // forms are the Italian Game of Thrones Wiki's (the show's Karl Tanner,
  // Mag il Possente, the dub's Corvo con Tre Occhi written as the books'
  // lower-case form) and its Manifredde for the books' Coldhands, until the
  // Mondadori forms are checked.
  'karl-tanner': 'Karl Tanner',
  'mag-the-mighty': 'Mag il Possente',
  'coldhands': 'Manifredde',
  'three-eyed-crow': 'Corvo con tre occhi',
}
