import type { PlaceWords } from '~/data/types'

import type { ThronesVocabulary } from './records/saga'

/**
 * Game of Thrones' place words, each in its own words: a page is sent only
 * the labels its open places use (`wordsOf` in
 * `~/server/archive/printed.server.ts`). The Italian follows the Italian
 * dub.
 */
export const GAME_OF_THRONES_PLACE_WORDS: PlaceWords<ThronesVocabulary> = {
  dictionary: false,
  region: { en: 'Region', it: 'Regione' },
  allRegions: { en: 'All regions', it: 'Tutte le regioni' },
  regions: {
    'the-north': { en: 'The North', it: 'Il Nord' },
    'the-riverlands': { en: 'The Riverlands', it: 'Terre dei Fiumi' },
    'the-vale': { en: 'The Vale', it: 'La Valle' },
    'the-crownlands': { en: 'The Crownlands', it: 'Terre della Corona' },
    'the-iron-islands': { en: 'The Iron Islands', it: 'Isole di Ferro' },
    'beyond-the-wall': { en: 'Beyond the Wall', it: 'Oltre la Barriera' },
    'essos': { en: 'Essos', it: 'Essos' },
    'the-westerlands': { en: 'The Westerlands', it: 'Terre dell’Ovest' },
    'the-reach': { en: 'The Reach', it: 'Altopiano' },
    'the-seas': { en: 'The Seas', it: 'Mari' },
    'the-stormlands': { en: 'The Stormlands', it: 'Terre della Tempesta' },
    'dorne': { en: 'Dorne', it: 'Dorne' },
  },
  forms: {
    'bay': { en: 'Bay', it: 'Baia' },
    'camp': { en: 'Camp', it: 'Accampamento' },
    'castle': { en: 'Castle', it: 'Castello' },
    'city': { en: 'City', it: 'Città' },
    'coast': { en: 'Coast', it: 'Costa' },
    'desert': { en: 'Desert', it: 'Deserto' },
    'district': { en: 'District', it: 'Quartiere' },
    'forest': { en: 'Forest', it: 'Foresta' },
    'fortress': { en: 'Fortress', it: 'Fortezza' },
    'hill': { en: 'Hill', it: 'Collina' },
    'inn': { en: 'Inn', it: 'Locanda' },
    'island': { en: 'Island', it: 'Isola' },
    'lake': { en: 'Lake', it: 'Lago' },
    'market': { en: 'Market', it: 'Mercato' },
    'marsh': { en: 'Marsh', it: 'Palude' },
    'mountain': { en: 'Mountain', it: 'Montagna' },
    'mountains': { en: 'Mountains', it: 'Montagne' },
    'open-sea': { en: 'Sea', it: 'Mare' },
    'order': { en: 'Seat of an order', it: 'Sede di un ordine' },
    'pass': { en: 'Pass', it: 'Passo' },
    'peninsula': { en: 'Peninsula', it: 'Penisola' },
    'plain': { en: 'Plain', it: 'Pianura' },
    'river': { en: 'River', it: 'Fiume' },
    'ruin': { en: 'Ruin', it: 'Rovine' },
    'sept': { en: 'Sept', it: 'Tempio' },
    'street': { en: 'Street', it: 'Strada' },
    'town': { en: 'Town', it: 'Borgo' },
  },
}
