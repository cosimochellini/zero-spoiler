import type { Locale } from '~/i18n/locales'

/**
 * Game of Thrones' groups, each a faction record (#2024): the great houses,
 * the two houses that rise in the riverlands and the north, the two sworn
 * bodies of the realm, and five more bodies the owner added: the City Watch,
 * the Faith Militant, the Golden Company, the Iron Bank and the Sand Snakes.
 */
export type ThronesGroup =
  | 'city-watch'
  | 'faith-militant'
  | 'golden-company'
  | 'house-arryn'
  | 'house-baratheon'
  | 'house-bolton'
  | 'house-frey'
  | 'house-greyjoy'
  | 'house-lannister'
  | 'house-martell'
  | 'house-stark'
  | 'house-targaryen'
  | 'house-tully'
  | 'house-tyrell'
  | 'iron-bank'
  | 'kingsguard'
  | 'nights-watch'
  | 'sand-snakes'

/**
 * The name of every Game of Thrones group, its faction record's own, in both
 * locales. Server-only, and not part of the series' copy, which every page
 * ships: some name a house the reader meets late (House Martell). The faction
 * pages and a character's links to them print the record's name, once its
 * gate is reached. The Italian follows the Italian dub, as Italian Wikipedia
 * gives it, as the records' own prose does (#452).
 */
export const GAME_OF_THRONES_GROUPS: Record<
  Locale,
  Record<ThronesGroup, string>
> = {
  en: {
    'nights-watch': 'Night’s Watch',
    'house-stark': 'House Stark',
    'house-baratheon': 'House Baratheon',
    'house-lannister': 'House Lannister',
    'house-targaryen': 'House Targaryen',
    'kingsguard': 'Kingsguard',
    'house-arryn': 'House Arryn',
    'house-greyjoy': 'House Greyjoy',
    'house-tyrell': 'House Tyrell',
    'house-tully': 'House Tully',
    'house-frey': 'House Frey',
    'house-martell': 'House Martell',
    'house-bolton': 'House Bolton',
    'city-watch': 'City Watch',
    'iron-bank': 'Iron Bank',
    'sand-snakes': 'Sand Snakes',
    'faith-militant': 'Faith Militant',
    'golden-company': 'Golden Company',
  },
  it: {
    'nights-watch': 'Guardiani della notte',
    'house-stark': 'Casa Stark',
    'house-baratheon': 'Casa Baratheon',
    'house-lannister': 'Casa Lannister',
    'house-targaryen': 'Casa Targaryen',
    'kingsguard': 'Guardia reale',
    'house-arryn': 'Casa Arryn',
    'house-greyjoy': 'Casa Greyjoy',
    'house-tyrell': 'Casa Tyrell',
    'house-tully': 'Casa Tully',
    'house-frey': 'Casa Frey',
    'house-martell': 'Casa Martell',
    'house-bolton': 'Casa Bolton',
    'city-watch': 'Guardia cittadina',
    'iron-bank': 'Banca di Ferro',
    'sand-snakes': 'Serpi delle Sabbie',
    'faith-militant': 'Credo Militante',
    'golden-company': 'Compagnia Dorata',
  },
}
