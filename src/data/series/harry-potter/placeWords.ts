import type { PlaceWords } from '~/data/types'

import type { PotterVocabulary } from './records/saga'

/**
 * Harry Potter's place words: a page is sent only the labels its open places
 * use (`wordsOf` in `~/server/archive/printed.server.ts`).
 */
export const HARRY_POTTER_PLACE_WORDS: PlaceWords<PotterVocabulary> = {
  dictionary: false,
  region: { en: 'Region', it: 'Regione' },
  allRegions: { en: 'All regions', it: 'Tutte le regioni' },
  regions: {
    'london': { en: 'London', it: 'Londra' },
    // Not "Hogwarts": a place under it can open before the school's own record.
    'school-grounds': {
      en: 'The school and its grounds',
      it: 'La scuola e il parco',
    },
    'surrey': { en: 'Surrey', it: 'Surrey' },
  },
  forms: {
    bank: { en: 'Bank', it: 'Banca' },
    corridor: { en: 'Corridor', it: 'Corridoio' },
    forest: { en: 'Forest', it: 'Foresta' },
    hall: { en: 'Hall', it: 'Sala' },
    platform: { en: 'Platform', it: 'Binario' },
    pub: { en: 'Pub', it: 'Pub' },
    school: { en: 'School', it: 'Scuola' },
    station: { en: 'Station', it: 'Stazione' },
    street: { en: 'Street', it: 'Strada' },
  },
}
