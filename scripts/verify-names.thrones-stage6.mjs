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
  // #1951, beyond the Wall: the Italian dub's name, Italian Wikipedia's
  // page of its own.
  'night-king': 'Re della Notte',
  // #1955, the sixth stage's Meereen and Dothraki cast.
  'quentyn-martell': 'Casa Martell#Quentyn Martell',
  // #1957, Tyrion's road and the Golden Company.
  'harry-strickland': characters('Harry Strickland'),
  'moqorro': characters('Moqorro'),
  'yezzan-zo-qaggaz': characters('Yezzan zo Qaggaz'),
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
  // #1947, the sixth stage's Wall cast, all the books' alone. No Italian
  // Wikipedia section: the names stay as they are until the Mondadori forms
  // are checked. Patrek's is Italian Wikipedia's own, from its Jon Snow page.
  'wun-weg-wun-dar-wun': 'Wun Weg Wun Dar Wun',
  'leathers': 'Leathers',
  'alys-karstark': 'Alys Karstark',
  'sigorn': 'Sigorn',
  'patrek-of-kings-mountain': 'Patrek della Montagna del Re',
  'gerrick-kingsblood': 'Gerrick Kingsblood',
  // #1953, the sixth stage's Braavos cast. No Italian Wikipedia section: the
  // name is the one Italian Wikipedia's cast list of the series gives.
  'lady-crane': 'Lady Crane',
  // #1949, the sixth stage's Winterfell and North cast. No Italian Wikipedia
  // section: the names stay as they are until the dub's (Wolkan, Harald) or
  // the Mondadori edition's (Wylla) forms are checked.
  'wolkan': 'Wolkan',
  'harald-karstark': 'Harald Karstark',
  'wylla-manderly': 'Wylla Manderly',
  // #1955, the sixth stage's Meereen and Dothraki cast. No Italian Wikipedia
  // section. Moro is the form Italian Wikipedia's cast list of the series
  // gives ("Khal Moro"); "Principe Straccione" is Italian Wikipedia's own,
  // from its Secondi Figli page; Skahaz stays as it is until the Mondadori
  // form is checked.
  'moro': 'Moro',
  'tattered-prince': 'Principe Straccione',
  'skahaz-mo-kandaq': 'Skahaz mo Kandaq',
  // #1957, Tyrion's road. No Italian Wikipedia section of their own: Griff,
  // Griff il Giovane, Haldon and Ben Plumm are written so on its Tyrion
  // Lannister and Jorah Mormont pages; Duck, Lemore and the widow stay
  // unchecked against the Mondadori edition.
  'griff': 'Griff',
  'young-griff': 'Griff il Giovane',
  'haldon': 'Haldon',
  'duck': 'Duck',
  'lemore': 'Lemore',
  'widow-of-the-waterfront': 'Vedova del porto',
  'ben-plumm': 'Ben Plumm',
  // #1961, the sixth stage's Dorne and Reach cast. No Italian Wikipedia
  // section: the name is the one its cast list of the series gives.
  'randyll-tarly': 'Randyll Tarly',
}
