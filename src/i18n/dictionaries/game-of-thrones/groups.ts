import type { Locale } from '~/i18n/locales'

/**
 * Game of Thrones' groups, each a faction record (#2024): the great houses,
 * the two houses that rise in the riverlands and the north, and the two
 * sworn bodies of the realm.
 */
export type ThronesGroup =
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
  | 'kingsguard'
  | 'nights-watch'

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
  },
}
