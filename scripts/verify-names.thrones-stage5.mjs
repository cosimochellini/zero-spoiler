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
  // section: the names are kept by owner ruling (#2111, 2026-12-16); "Bardo
  // Blu" is a rendering of the epithet.
  'aurane-waters': 'Aurane Waters',
  'gyles-rosby': 'Gyles Rosby',
  'balman-byrch': 'Balman Byrch',
  'blue-bard': 'Bardo Blu',
  // #1844, the fifth stage's Braavos cast. No Italian Wikipedia section:
  // "Orfana" is the show's Italian name in Italian Wikipedia's cast table
  // (the record is the books'); the other two names stay as they are. All
  // three are kept by owner ruling (#2111, 2026-12-16).
  'waif': 'Orfana',
  'ternesio-terys': 'Ternesio Terys',
  'brusco': 'Brusco',
  // #1846, the fifth stage's Winterfell cast. No Italian Wikipedia section:
  // the name is as the Dontos Hollard section writes it, kept by owner ruling
  // (#2111, 2026-12-16).
  'lothor-brune': 'Lothor Brune',
  // #1845, the fifth stage's Wall cast. No Italian Wikipedia section:
  // Denys Mallister's name is the one its cast list gives for the show; the
  // books' three names stay as they are. All four are kept by owner ruling
  // (#2111, 2026-12-16).
  'denys-mallister': 'Denys Mallister',
  'xhondo': 'Xhondo',
  'marwyn': 'Marwyn',
  'alleras': 'Alleras',
  // #1849, the fifth stage's Riverlands and Iron Islands cast. No Italian
  // Wikipedia section: Hyle Hunt's name is as the Brienne di Tarth section
  // writes it, kept by owner ruling (#2111, 2026-12-16); Dick lo Svelto is
  // the alias on the Italian Game of Thrones Wiki's Dick Crabb page (owner,
  // 2026-12-25), not checked against a printed Mondadori edition.
  'hyle-hunt': 'Hyle Hunt',
  'nimble-dick': 'Dick lo Svelto',
  // #2506, filed with the Iron Throne's ranks. No Italian Wikipedia section:
  // the name is as the Casa Tyrell page's Mina section writes it. Kept by
  // the #2111 ruling's terms; the owner has not checked it by hand.
  'paxter-redwyne': 'Paxter Redwyne',
}
