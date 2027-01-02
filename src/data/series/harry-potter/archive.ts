import { sagaArchive } from '~/data/sagaArchive'
import { aroundGates, gatesOf, sweepOf } from '~/data/sweep'
import type { SeriesArchive } from '~/data/types'
import { HARRY_POTTER_SERIES as SERIES } from '~/lib/progress/harryPotterSeries'

import { DRAWINGS, REDRAWINGS } from './art'
import { chamberOfSecrets } from './records/chamber-of-secrets'
import { CHAMBER_OF_SECRETS_CREATURES_PLACES } from './records/chamber-of-secrets-creatures'
import { CHAMBER_OF_SECRETS_HOGWARTS_PLACES } from './records/chamber-of-secrets-hogwarts'
import { CHAMBER_OF_SECRETS_LATER_PLACES } from './records/chamber-of-secrets-later'
import { CHAMBER_OF_SECRETS_WORLD_PLACES } from './records/chamber-of-secrets-wizarding-world'
import { gobletOfFire } from './records/goblet-of-fire'
import { GOBLET_OF_FIRE_HOGWARTS_PLACES } from './records/goblet-of-fire-hogwarts'
import { GOBLET_OF_FIRE_LAST_PLACES } from './records/goblet-of-fire-last'
import { GOBLET_OF_FIRE_MINISTRY_PLACES } from './records/goblet-of-fire-ministry'
import { GOBLET_OF_FIRE_OMITTED_PLACES } from './records/goblet-of-fire-omitted'
import { GOBLET_OF_FIRE_TOURNAMENT_PLACES } from './records/goblet-of-fire-tournament'
import { GOBLET_OF_FIRE_WORLD_CUP_PLACES } from './records/goblet-of-fire-world-cup'
import { halfBloodPrince } from './records/half-blood-prince'
import { HALF_BLOOD_PRINCE_HOGWARTS_PLACES } from './records/half-blood-prince-hogwarts'
import { HALF_BLOOD_PRINCE_LAST_PLACES } from './records/half-blood-prince-last'
import { HALF_BLOOD_PRINCE_MINISTRY_PLACES } from './records/half-blood-prince-ministry'
import { HALF_BLOOD_PRINCE_PAST_PLACES } from './records/half-blood-prince-past'
import { orderOfThePhoenix } from './records/order-of-the-phoenix'
import { ORDER_OF_THE_PHOENIX_HOGWARTS_PLACES } from './records/order-of-the-phoenix-hogwarts'
import { ORDER_OF_THE_PHOENIX_LAST_PLACES } from './records/order-of-the-phoenix-last'
import { ORDER_OF_THE_PHOENIX_MINISTRY_PLACES } from './records/order-of-the-phoenix-ministry'
import { ORDER_OF_THE_PHOENIX_OMITTED_PLACES } from './records/order-of-the-phoenix-omitted'
import { ORDER_OF_THE_PHOENIX_ORDER_PLACES } from './records/order-of-the-phoenix-order'
import {
  PHILOSOPHERS_STONE_PLACES,
  philosophersStone,
} from './records/philosophers-stone'
import { PHILOSOPHERS_STONE_HOGWARTS_PLACES } from './records/philosophers-stone-hogwarts'
import { PHILOSOPHERS_STONE_LATER_PLACES } from './records/philosophers-stone-later'
import { PHILOSOPHERS_STONE_OMITTED_PLACES } from './records/philosophers-stone-omitted'
import { PHILOSOPHERS_STONE_OVERLOOKED_PLACES } from './records/philosophers-stone-overlooked'
import { PHILOSOPHERS_STONE_WORLD_PLACES } from './records/philosophers-stone-wizarding-world'
import { prisonerOfAzkaban } from './records/prisoner-of-azkaban'
import { PRISONER_OF_AZKABAN_HOGWARTS_PLACES } from './records/prisoner-of-azkaban-hogwarts'
import { PRISONER_OF_AZKABAN_WORLD_PLACES } from './records/prisoner-of-azkaban-wizarding-world'

const sagas = [
  philosophersStone,
  chamberOfSecrets,
  prisonerOfAzkaban,
  gobletOfFire,
  orderOfThePhoenix,
  halfBloodPrince,
]

/** The cast at the head of the landing chart and the featured row. */
const LEADS = [
  'harry-potter',
  'ron-weasley',
  'hermione-granger',
  'albus-dumbledore',
  'rubeus-hagrid',
]

const { core } = sagaArchive({
  featured: LEADS,
  placeDossiers: {
    ...PHILOSOPHERS_STONE_PLACES,
    ...PHILOSOPHERS_STONE_WORLD_PLACES,
    ...PHILOSOPHERS_STONE_HOGWARTS_PLACES,
    ...CHAMBER_OF_SECRETS_WORLD_PLACES,
    ...CHAMBER_OF_SECRETS_HOGWARTS_PLACES,
    ...CHAMBER_OF_SECRETS_CREATURES_PLACES,
    ...HALF_BLOOD_PRINCE_LAST_PLACES,
    ...HALF_BLOOD_PRINCE_PAST_PLACES,
    ...HALF_BLOOD_PRINCE_HOGWARTS_PLACES,
    ...HALF_BLOOD_PRINCE_MINISTRY_PLACES,
    ...ORDER_OF_THE_PHOENIX_OMITTED_PLACES,
    ...ORDER_OF_THE_PHOENIX_LAST_PLACES,
    ...ORDER_OF_THE_PHOENIX_HOGWARTS_PLACES,
    ...ORDER_OF_THE_PHOENIX_MINISTRY_PLACES,
    ...GOBLET_OF_FIRE_OMITTED_PLACES,
    ...ORDER_OF_THE_PHOENIX_ORDER_PLACES,
    ...PHILOSOPHERS_STONE_OMITTED_PLACES,
    ...GOBLET_OF_FIRE_LAST_PLACES,
    ...GOBLET_OF_FIRE_TOURNAMENT_PLACES,
    ...GOBLET_OF_FIRE_HOGWARTS_PLACES,
    ...GOBLET_OF_FIRE_MINISTRY_PLACES,
    ...PHILOSOPHERS_STONE_OVERLOOKED_PLACES,
    ...GOBLET_OF_FIRE_WORLD_CUP_PLACES,
    ...PHILOSOPHERS_STONE_LATER_PLACES,
    ...PRISONER_OF_AZKABAN_HOGWARTS_PLACES,
    ...PRISONER_OF_AZKABAN_WORLD_PLACES,
    ...CHAMBER_OF_SECRETS_LATER_PLACES,
  },
  redrawings: REDRAWINGS,
  sagas,
  series: SERIES,
})

/** One dynamically loaded archive; its public description contains no records. */
export const HARRY_POTTER_ARCHIVE: SeriesArchive = {
  series: SERIES,
  // Both sides of every gate, then the first point past each medium's demo.
  bookmarks: sweepOf(sagas, SERIES, [
    ...aroundGates(gatesOf(core), SERIES),
    { mode: 'season', season: 1, episode: 2 },
    { mode: 'season', season: 1, episode: 3 },
    { mode: 'chapter', chapter: 18 },
    { mode: 'film', film: 2 },
  ]),
  drawings: DRAWINGS,
  ...core,
  leads: {
    'philosophers-stone': [
      ...LEADS,
      'severus-snape',
      'quirrell',
      'draco-malfoy',
      'neville-longbottom',
      'minerva-mcgonagall',
    ],
    'the-chamber-of-secrets': [
      ...LEADS,
      'dobby',
      'gilderoy-lockhart',
      'ginny-weasley',
      'draco-malfoy',
    ],
    'the-prisoner-of-azkaban': [
      ...LEADS,
      'sirius-black',
      'remus-lupin',
      'sybill-trelawney',
      'severus-snape',
    ],
    'the-goblet-of-fire': [
      ...LEADS,
      'alastor-moody',
      'viktor-krum',
      'fleur-delacour',
      'cedric-diggory',
      'barty-crouch',
    ],
    'the-order-of-the-phoenix': [
      ...LEADS,
      'sirius-black',
      'dolores-umbridge',
      'luna-lovegood',
      'nymphadora-tonks',
      'kingsley-shacklebolt',
    ],
    'the-half-blood-prince': [
      ...LEADS,
      'draco-malfoy',
      'severus-snape',
      'horace-slughorn',
      'ginny-weasley',
    ],
  },
}
