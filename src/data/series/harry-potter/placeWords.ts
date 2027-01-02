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
    'devon': { en: 'Devon', it: 'Devon' },
    'elsewhere': { en: 'Elsewhere', it: 'Altrove' },
    'hogsmeade-area': {
      en: 'Hogsmeade and around',
      it: 'Hogsmeade e dintorni',
    },
    'london': { en: 'London', it: 'Londra' },
    // Not "Hogwarts": a place under it can open before the school's own record.
    'school-grounds': {
      en: 'The school and its grounds',
      it: 'La scuola e il parco',
    },
    'surrey': { en: 'Surrey', it: 'Surrey' },
  },
  forms: {
    tomb: { en: 'Tomb', it: 'Tomba' },
    archive: { en: 'Archive', it: 'Archivio' },
    tower: { en: 'Tower', it: 'Torre' },
    train: { en: 'Train', it: 'Treno' },
    atrium: { en: 'Atrium', it: 'Atrio' },
    hospital: { en: 'Hospital', it: 'Ospedale' },
    graveyard: { en: 'Graveyard', it: 'Cimitero' },
    carriage: { en: 'Carriage', it: 'Carrozza' },
    maze: { en: 'Maze', it: 'Labirinto' },
    vessel: { en: 'Ship', it: 'Nave' },
    cave: { en: 'Cave', it: 'Grotta' },
    kitchen: { en: 'Kitchen', it: 'Cucina' },
    courtroom: { en: 'Courtroom', it: 'Aula di tribunale' },
    ministry: { en: 'Ministry', it: 'Ministero' },
    campsite: { en: 'Campsite', it: 'Campeggio' },
    hill: { en: 'Hill', it: 'Collina' },
    stadium: { en: 'Stadium', it: 'Stadio' },
    building: { en: 'Building', it: 'Edificio' },
    bus: { en: 'Bus', it: 'Autobus' },
    classroom: { en: 'Classroom', it: 'Aula' },
    lake: { en: 'Lake', it: 'Lago' },
    prison: { en: 'Prison', it: 'Prigione' },
    village: { en: 'Village', it: 'Villaggio' },
    bank: { en: 'Bank', it: 'Banca' },
    bathroom: { en: 'Bathroom', it: 'Bagno' },
    chamber: { en: 'Chamber', it: 'Camera' },
    corridor: { en: 'Corridor', it: 'Corridoio' },
    dungeon: { en: 'Dungeon', it: 'Sotterraneo' },
    forest: { en: 'Forest', it: 'Foresta' },
    greenhouse: { en: 'Greenhouse', it: 'Serra' },
    hall: { en: 'Hall', it: 'Sala' },
    // Not "House": that is the word for Gryffindor and the other three.
    house: { en: 'Family home', it: 'Casa di famiglia' },
    hut: { en: 'Hut', it: 'Capanna' },
    infirmary: { en: 'Hospital wing', it: 'Infermeria' },
    library: { en: 'Library', it: 'Biblioteca' },
    office: { en: 'Office', it: 'Ufficio' },
    pitch: { en: 'Pitch', it: 'Campo' },
    platform: { en: 'Platform', it: 'Binario' },
    pub: { en: 'Pub', it: 'Pub' },
    room: { en: 'Room', it: 'Stanza' },
    school: { en: 'School', it: 'Scuola' },
    shop: { en: 'Shop', it: 'Negozio' },
    station: { en: 'Station', it: 'Stazione' },
    street: { en: 'Street', it: 'Strada' },
    tree: { en: 'Tree', it: 'Albero' },
  },
}
