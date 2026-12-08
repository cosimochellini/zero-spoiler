/**
 * Game of Thrones' fifth-stage rows (#1834) for `verify-names.mjs`, kept apart
 * from the earlier stages' modules for the file-length cap. Each cast group's
 * filing child (#1837) appends its block to both tables, importing
 * `characters`, `OTHERS` and `watch` from `./verify-names.thrones.mjs` as
 * `./verify-names.thrones-stage4.mjs` does.
 */

import { characters } from './verify-names.thrones.mjs'

/**
 * Each fifth-stage character's Italian Wikipedia page, as `Page#Section` for
 * a section.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_5_TITLES = {
  // #1842, the fifth stage's King's Landing cast.
  'high-sparrow': characters('Alto Passero'),
  'osney-kettleblack': characters('Osney Kettleblack'),
  'orton-merryweather': characters('Orton Merryweather'),
  'harys-swyft': characters('Harys Swift'),
  'falyse-stokeworth': characters('Falyse Stokeworth'),
  // #1843, the fifth stage's Dorne cast.
  'doran-martell': 'Casa Martell#Doran Martell',
  'areo-hotah': characters('Areo Hotah'),
  'trystane-martell': 'Casa Martell#Trystane Martell',
  'obara-sand': 'Casa Martell#Obara Sand',
  'nymeria-sand': 'Casa Martell#Nymeria Sand',
  'tyene-sand': 'Casa Martell#Tyene Sand',
  'arianne-martell': 'Casa Martell#Arianne Martell',
  'gerold-dayne': characters('Gerold Dayne'),
  // #1846, the fifth stage's Winterfell cast.
  'walda-frey': characters('Walda Frey'),
  // #1847, the fifth stage's Meereen cast.
  'hizdahr-zo-loraq': characters('Hizdahr zo Loraq'),
  // #1845, the fifth stage's Wall cast.
  'olly': characters('Olly'),
  'pate': characters('Pate'),
  // #1849, the fifth stage's Riverlands and Iron Islands cast.
  'euron-greyjoy': 'Casa Greyjoy#Euron Greyjoy',
  'genna-lannister': 'Casa Lannister#Genna Lannister',
  'emmon-frey': characters('Emmon Frey'),
  'daven-lannister': 'Casa Lannister#Daven Lannister',
}

/**
 * Fifth-stage names kept after a hand check found no Italian page; see
 * `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const THRONES_STAGE_5_KEPT = {
  // #1842, the fifth stage's King's Landing cast. No Italian Wikipedia
  // section: the names stay as they are until the Mondadori forms are
  // checked; "Bardo Blu" is a rendering of the epithet, not checked.
  'aurane-waters': 'Aurane Waters',
  'gyles-rosby': 'Gyles Rosby',
  'balman-byrch': 'Balman Byrch',
  'blue-bard': 'Bardo Blu',
  // #1844, the fifth stage's Braavos cast. No Italian Wikipedia section:
  // "Orfana" is the show's Italian name in Italian Wikipedia's cast table
  // (the record is the books', whose Mondadori form is not checked); the
  // other two names stay as they are.
  'waif': 'Orfana',
  'ternesio-terys': 'Ternesio Terys',
  'brusco': 'Brusco',
  // #1846, the fifth stage's Winterfell cast. No Italian Wikipedia section:
  // the name is as the Dontos Hollard section writes it; the Mondadori form
  // is not checked.
  'lothor-brune': 'Lothor Brune',
  // #1845, the fifth stage's Wall cast. No Italian Wikipedia section:
  // Denys Mallister's name is the one its cast list gives for the show; the
  // books' three names stay as they are until the Mondadori forms are
  // checked.
  'denys-mallister': 'Denys Mallister',
  'xhondo': 'Xhondo',
  'marwyn': 'Marwyn',
  'alleras': 'Alleras',
  // #1849, the fifth stage's Riverlands and Iron Islands cast. No Italian
  // Wikipedia section: Hyle Hunt's name is as the Brienne di Tarth section
  // writes it; Nimble Dick's stays as it is. Neither Mondadori form is
  // checked.
  'hyle-hunt': 'Hyle Hunt',
  'nimble-dick': 'Nimble Dick',
}
