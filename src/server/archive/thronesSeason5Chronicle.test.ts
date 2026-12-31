import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { season1Chronicles } from '~/data/series/game-of-thrones/records/season-1.chronicle'
import { season2Chronicles } from '~/data/series/game-of-thrones/records/season-2.chronicle'
import { season3Chronicles } from '~/data/series/game-of-thrones/records/season-3.chronicle'
import { season4Chronicles } from '~/data/series/game-of-thrones/records/season-4.chronicle'
import { season5Chronicles } from '~/data/series/game-of-thrones/records/season-5.chronicle'
import type { Dated, Entity, Story } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { chronicleOf, chronicleRestOf } from './chronicle.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

type Medium = 'books' | 'both' | 'show'

interface Row {
  chapter: number
  episode: number
  id: string
  medium: Medium
  title: string
}

interface Stage {
  chapter: number
  episode: number
}

/** The fourth stage's last episode and last site chapter (#1739). */
const STAGE_4: Stage = { episode: 40, chapter: 225 }

/** The fifth stage's last episode and last site chapter (#1834). */
const STAGE_5: Stage = { episode: 50, chapter: 271 }

/**
 * Every story of the fifth stage, written down independently of the data:
 * owner, medium, episode, site chapter and English title. The new cast's
 * stories are in `season-5.chronicle.ts`; a returning character's are in the
 * module that first filed them, `season-1.chronicle.ts` to
 * `season-4.chronicle.ts`. A story both media tell opens at both numbers, a
 * show story at its episode alone and a book story at its chapter alone, so
 * moving any entry, or changing its medium, fails here. A show story's
 * chapter may pass the stage: it is the A Dance with Dragons chapter that
 * orders it (#852). Each cast group's chronicle child adds its rows: King's
 * Landing first (#1866), then Dorne (#1867), Braavos (#1868) and Tyrion
 * and Varys's road (#1872).
 */
const STORIES: Row[] = [
  // King’s Landing (#1866).
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 41,
    chapter: 262,
    title: 'The witch in the woods',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 42,
    chapter: 243,
    title: 'A viper from Dorne',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 43,
    chapter: 262,
    title: 'Two queens',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 44,
    chapter: 262,
    title: 'A great sinner',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 46,
    chapter: 269,
    title: 'The hearing',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 47,
    chapter: 269,
    title: 'The septas',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 48,
    chapter: 326,
    title: 'Water from the floor',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 50,
    chapter: 337,
    title: 'The walk of atonement',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 41,
    chapter: 229,
    title: 'Queen regent',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 41,
    chapter: 233,
    title: 'Kevan’s price',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 43,
    chapter: 238,
    title: 'Wildfire',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'A council of her own',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 43,
    chapter: 250,
    title: 'No payment',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 44,
    chapter: 254,
    title: 'The barefoot septon',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 44,
    chapter: 258,
    title: 'Falyse in the black cells',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 44,
    chapter: 262,
    title: 'The valonqar',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 46,
    chapter: 265,
    title: 'Moon tea',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'Osney’s confession',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 43,
    chapter: 238,
    title: 'A wedding night',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 44,
    chapter: 262,
    title: 'The blocked steps',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 47,
    chapter: 269,
    title: 'A war for Margaery',
  },
  {
    id: 'tommen-baratheon',
    medium: 'books',
    episode: 41,
    chapter: 234,
    title: 'The smell of the bier',
  },
  {
    id: 'tommen-baratheon',
    medium: 'books',
    episode: 43,
    chapter: 238,
    title: 'Wine at the feast',
  },
  {
    id: 'tommen-baratheon',
    medium: 'books',
    episode: 43,
    chapter: 250,
    title: 'At the quintain',
  },
  {
    id: 'tommen-baratheon',
    medium: 'books',
    episode: 44,
    chapter: 262,
    title: 'The whipping boy',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 43,
    chapter: 238,
    title: 'The new queen',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 44,
    chapter: 258,
    title: 'Tears for Loras',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 46,
    chapter: 269,
    title: 'False witness',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 47,
    chapter: 269,
    title: 'The stew',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 43,
    chapter: 238,
    title: 'A modest wedding',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 43,
    chapter: 250,
    title: 'Robert’s tourneys',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 44,
    chapter: 254,
    title: 'The burden of rule',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 44,
    chapter: 258,
    title: 'The Shields',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 44,
    chapter: 262,
    title: 'News from Dragonstone',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'A champion for Margaery',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 41,
    chapter: 233,
    title: 'An open secret',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 44,
    chapter: 258,
    title: 'Taken from the yard',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 46,
    chapter: 269,
    title: 'The birthmark',
  },
  {
    id: 'loras-tyrell',
    medium: 'books',
    episode: 42,
    chapter: 242,
    title: 'Knights of the past',
  },
  {
    id: 'loras-tyrell',
    medium: 'books',
    episode: 43,
    chapter: 250,
    title: 'No master-at-arms',
  },
  {
    id: 'loras-tyrell',
    medium: 'books',
    episode: 44,
    chapter: 258,
    title: 'Dragonstone in a fortnight',
  },
  {
    id: 'loras-tyrell',
    medium: 'books',
    episode: 44,
    chapter: 262,
    title: 'The assault on Dragonstone',
  },
  {
    id: 'lancel-lannister',
    medium: 'show',
    episode: 41,
    chapter: 233,
    title: 'Forgiveness',
  },
  {
    id: 'lancel-lannister',
    medium: 'show',
    episode: 44,
    chapter: 262,
    title: 'The star on his brow',
  },
  {
    id: 'lancel-lannister',
    medium: 'show',
    episode: 47,
    chapter: 269,
    title: 'Brother Lancel',
  },
  {
    id: 'lancel-lannister',
    medium: 'books',
    episode: 41,
    chapter: 233,
    title: 'Silent prayer',
  },
  {
    id: 'lancel-lannister',
    medium: 'books',
    episode: 44,
    chapter: 256,
    title: 'The sept at Darry',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 42,
    chapter: 243,
    title: 'Master of war',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 48,
    chapter: 326,
    title: 'Hand of the King',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 41,
    chapter: 233,
    title: 'The price of the Hand',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 42,
    chapter: 242,
    title: 'West with the casket',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 42,
    chapter: 243,
    title: 'Master of whisperers',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 43,
    chapter: 233,
    title: 'Under the sheet',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 48,
    chapter: 326,
    title: 'A visit to the cell',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 50,
    chapter: 337,
    title: 'A cloak at the gates',
  },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 41,
    chapter: 233,
    title: 'The Gardener coin',
  },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'An ebony box',
  },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 43,
    chapter: 250,
    title: 'The puppeteers',
  },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 44,
    chapter: 258,
    title: 'A champion ready',
  },
  { id: 'qyburn', medium: 'books', episode: 44, chapter: 262, title: 'Maegi' },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 46,
    chapter: 265,
    title: 'The song they want',
  },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'Off the council',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 42,
    chapter: 243,
    title: 'A disgraced maester',
  },
  {
    id: 'pycelle',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'The Iron Bank',
  },
  {
    id: 'pycelle',
    medium: 'books',
    episode: 44,
    chapter: 262,
    title: 'Doors best left closed',
  },
  {
    id: 'pycelle',
    medium: 'books',
    episode: 46,
    chapter: 265,
    title: 'A confession of moon tea',
  },
  {
    id: 'pycelle',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'Before the septa',
  },
  {
    id: 'mace-tyrell',
    medium: 'show',
    episode: 42,
    chapter: 243,
    title: 'Master of coin',
  },
  {
    id: 'mace-tyrell',
    medium: 'show',
    episode: 44,
    chapter: 344,
    title: 'An envoy to Braavos',
  },
  {
    id: 'mace-tyrell',
    medium: 'books',
    episode: 41,
    chapter: 233,
    title: 'A post for Garth',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 46,
    chapter: 269,
    title: 'Who feeds the city',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 47,
    chapter: 269,
    title: 'The many and the few',
  },
  {
    id: 'olenna-tyrell',
    medium: 'books',
    episode: 41,
    chapter: 233,
    title: 'The smell in the sept',
  },
  {
    id: 'osmund-kettleblack',
    medium: 'books',
    episode: 41,
    chapter: 229,
    title: 'The night of the privy',
  },
  {
    id: 'osmund-kettleblack',
    medium: 'books',
    episode: 41,
    chapter: 234,
    title: 'The two gaolers',
  },
  {
    id: 'osmund-kettleblack',
    medium: 'books',
    episode: 42,
    chapter: 253,
    title: 'Command of the Kingsguard',
  },
  {
    id: 'taena-merryweather',
    medium: 'books',
    episode: 43,
    chapter: 238,
    title: 'A spy among the maids',
  },
  {
    id: 'taena-merryweather',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'A secret admirer',
  },
  {
    id: 'taena-merryweather',
    medium: 'books',
    episode: 44,
    chapter: 258,
    title: 'Questions in bed',
  },
  {
    id: 'taena-merryweather',
    medium: 'books',
    episode: 46,
    chapter: 265,
    title: 'A singer to dinner',
  },
  {
    id: 'taena-merryweather',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'Trial by battle',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 43,
    chapter: 262,
    title: 'Bread for the poor',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 44,
    chapter: 262,
    title: 'The Faith Militant',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 46,
    chapter: 269,
    title: 'A holy inquest',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 47,
    chapter: 269,
    title: 'The queen mother in custody',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 50,
    chapter: 326,
    title: 'The confession',
  },
  {
    id: 'high-sparrow',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'Seven judges',
  },
  {
    id: 'osney-kettleblack',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'Two tasks',
  },
  {
    id: 'osney-kettleblack',
    medium: 'books',
    episode: 46,
    chapter: 265,
    title: 'A lie with some truth in it',
  },
  {
    id: 'osney-kettleblack',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'Under the scourge',
  },
  {
    id: 'aurane-waters',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'Grand admiral',
  },
  // #2506, filed with the Iron Throne's ranks.
  {
    id: 'paxter-redwyne',
    medium: 'books',
    episode: 42,
    chapter: 242,
    title: 'Advice refused',
  },
  {
    id: 'paxter-redwyne',
    medium: 'books',
    episode: 44,
    chapter: 258,
    title: 'The siege of Dragonstone',
  },
  {
    id: 'aurane-waters',
    medium: 'books',
    episode: 44,
    chapter: 262,
    title: 'Thousands dead in the assault',
  },
  {
    id: 'aurane-waters',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'The fleet sails',
  },
  {
    id: 'orton-merryweather',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'The justiciar',
  },
  {
    id: 'orton-merryweather',
    medium: 'books',
    episode: 46,
    chapter: 265,
    title: 'Hand at dinner',
  },
  {
    id: 'orton-merryweather',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'A trial by the Faith',
  },
  {
    id: 'harys-swyft',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'A shield against Kevan',
  },
  {
    id: 'harys-swyft',
    medium: 'books',
    episode: 46,
    chapter: 265,
    title: 'Lord treasurer',
  },
  {
    id: 'harys-swyft',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'Governing without the queen',
  },
  {
    id: 'gyles-rosby',
    medium: 'books',
    episode: 41,
    chapter: 233,
    title: 'A belated offer',
  },
  {
    id: 'gyles-rosby',
    medium: 'books',
    episode: 46,
    chapter: 265,
    title: 'A dying wish',
  },
  {
    id: 'falyse-stokeworth',
    medium: 'books',
    episode: 43,
    chapter: 250,
    title: 'Dinner with the queen',
  },
  {
    id: 'falyse-stokeworth',
    medium: 'books',
    episode: 44,
    chapter: 258,
    title: 'Lord Stokeworth',
  },
  {
    id: 'balman-byrch',
    medium: 'books',
    episode: 43,
    chapter: 250,
    title: 'The hint',
  },
  {
    id: 'balman-byrch',
    medium: 'books',
    episode: 44,
    chapter: 258,
    title: 'Single combat',
  },
  {
    id: 'blue-bard',
    medium: 'books',
    episode: 46,
    chapter: 265,
    title: 'The lute',
  },
  {
    id: 'blue-bard',
    medium: 'books',
    episode: 47,
    chapter: 269,
    title: 'The same song',
  },
  // Winterfell (#1870).
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 41,
    chapter: 267,
    title: 'Away from Runestone',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 42,
    chapter: 267,
    title: 'Brienne at the inn',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 43,
    chapter: 292,
    title: 'Moat Cailin',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 44,
    chapter: 292,
    title: 'The crypts',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 45,
    chapter: 309,
    title: 'A candle in the Broken Tower',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 46,
    chapter: 309,
    title: 'The wedding in the godswood',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 47,
    chapter: 318,
    title: 'The old woman',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 48,
    chapter: 323,
    title: 'Confronting Reek',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 50,
    chapter: 323,
    title: 'The leap',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 41,
    chapter: 236,
    title: 'The singer’s confession',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 43,
    chapter: 249,
    title: 'The Lords Declarant',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 41,
    chapter: 267,
    title: 'A marriage contract',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 41,
    chapter: 267,
    title: 'West from Runestone',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 42,
    chapter: 267,
    title: 'A meeting at the inn',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 43,
    chapter: 292,
    title: 'A match for Sansa',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 44,
    chapter: 292,
    title: 'Lyanna’s tomb',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 46,
    chapter: 269,
    title: 'Warden of the North',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 47,
    chapter: 269,
    title: 'The Queen of Thorns',
  },
  {
    id: 'petyr-baelish',
    medium: 'books',
    episode: 41,
    chapter: 236,
    title: 'A grant for Lord Nestor',
  },
  {
    id: 'petyr-baelish',
    medium: 'books',
    episode: 43,
    chapter: 249,
    title: 'One year',
  },
  {
    id: 'petyr-baelish',
    medium: 'books',
    episode: 41,
    chapter: 267,
    title: 'Three gifts',
  },
  {
    id: 'robin-arryn',
    medium: 'show',
    episode: 41,
    chapter: 267,
    title: 'Sparring at Runestone',
  },
  {
    id: 'robin-arryn',
    medium: 'books',
    episode: 41,
    chapter: 236,
    title: 'In Sansa’s bed',
  },
  {
    id: 'robin-arryn',
    medium: 'books',
    episode: 43,
    chapter: 249,
    title: 'No eggs, no bacon',
  },
  {
    id: 'robin-arryn',
    medium: 'books',
    episode: 41,
    chapter: 267,
    title: 'Down the mountain',
  },
  {
    id: 'yohn-royce',
    medium: 'show',
    episode: 41,
    chapter: 267,
    title: 'A ward at Runestone',
  },
  {
    id: 'yohn-royce',
    medium: 'books',
    episode: 43,
    chapter: 249,
    title: 'Not for a signature',
  },
  {
    id: 'anya-waynwood',
    medium: 'books',
    episode: 43,
    chapter: 249,
    title: 'A ward for Lord Petyr',
  },
  {
    id: 'lyn-corbray',
    medium: 'books',
    episode: 43,
    chapter: 249,
    title: 'A drawn sword',
  },
  {
    id: 'nestor-royce',
    medium: 'books',
    episode: 41,
    chapter: 236,
    title: 'Lord of the Gates',
  },
  {
    id: 'marillion',
    medium: 'books',
    episode: 41,
    chapter: 236,
    title: 'A confession for his voice',
  },
  {
    id: 'marillion',
    medium: 'books',
    episode: 43,
    chapter: 249,
    title: 'Still singing',
  },
  {
    id: 'mya-stone',
    medium: 'books',
    episode: 41,
    chapter: 267,
    title: 'The descent',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 43,
    chapter: 309,
    title: 'Hiding his face',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 45,
    chapter: 309,
    title: 'The apology',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 46,
    chapter: 309,
    title: 'Giving the bride away',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 47,
    chapter: 318,
    title: 'The candle',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 48,
    chapter: 323,
    title: 'Not Theon',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 50,
    chapter: 323,
    title: 'Over the walls',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 43,
    chapter: 304,
    title: 'A marriage for the North',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 45,
    chapter: 309,
    title: 'Good news',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 48,
    chapter: 323,
    title: 'Six months of supplies',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 43,
    chapter: 304,
    title: 'Lord Cerwyn’s taxes',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 45,
    chapter: 309,
    title: 'A family dinner',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 46,
    chapter: 309,
    title: 'Reek gives the bride away',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 47,
    chapter: 318,
    title: 'On the ramparts',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 48,
    chapter: 323,
    title: 'Twenty good men',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 49,
    chapter: 334,
    title: 'Fire in the camp',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 50,
    chapter: 344,
    title: 'Outside the walls',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 41,
    chapter: 267,
    title: 'Separate ways',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 42,
    chapter: 267,
    title: 'Refused again',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 43,
    chapter: 246,
    title: 'The dance with Renly',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 45,
    chapter: 309,
    title: 'A message for Sansa',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 50,
    chapter: 344,
    title: 'Duty',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 41,
    chapter: 267,
    title: 'The oath to Jaime',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 42,
    chapter: 267,
    title: 'Thrown from the saddle',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 43,
    chapter: 246,
    title: 'How Pod became a squire',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 45,
    chapter: 309,
    title: 'The inn near Winterfell',
  },
  // The Wall (#1869).
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 41,
    chapter: 282,
    title: 'A king on the Wall',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 42,
    chapter: 223,
    title: 'An offer and a vote',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 43,
    chapter: 279,
    title: 'The order refused',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 44,
    chapter: 279,
    title: 'Letters and a visit',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 45,
    chapter: 325,
    title: 'An alliance with the free folk',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 48,
    chapter: 341,
    title: 'Hardhome',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 49,
    chapter: 330,
    title: 'Through the gate',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 50,
    chapter: 341,
    title: 'News of an uncle',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 42,
    chapter: 231,
    title: 'A letter to King Tommen',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 41,
    chapter: 282,
    title: 'A promise to Gilly',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 42,
    chapter: 223,
    title: 'Sam names Jon',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 44,
    chapter: 231,
    title: 'The letter to the Boltons',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 45,
    chapter: 261,
    title: 'A dragonglass dagger',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 47,
    chapter: 261,
    title: 'At the maester’s bedside',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 48,
    chapter: 341,
    title: 'Olly’s question',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 49,
    chapter: 330,
    title: 'Each one saved',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 50,
    chapter: 231,
    title: 'Leave for Oldtown',
  },
  {
    id: 'samwell-tarly',
    medium: 'books',
    episode: 50,
    chapter: 231,
    title: 'Orders for Oldtown',
  },
  {
    id: 'samwell-tarly',
    medium: 'books',
    episode: 43,
    chapter: 241,
    title: 'Gilly’s grief',
  },
  {
    id: 'samwell-tarly',
    medium: 'books',
    episode: 42,
    chapter: 252,
    title: 'Into the canal',
  },
  {
    id: 'samwell-tarly',
    medium: 'books',
    episode: 47,
    chapter: 261,
    title: 'Off the coast of Dorne',
  },
  {
    id: 'samwell-tarly',
    medium: 'books',
    episode: 50,
    chapter: 271,
    title: 'The Mage',
  },
  {
    id: 'gilly',
    medium: 'show',
    episode: 41,
    chapter: 282,
    title: 'Mending in the yard',
  },
  {
    id: 'gilly',
    medium: 'show',
    episode: 42,
    chapter: 223,
    title: 'Learning letters',
  },
  {
    id: 'gilly',
    medium: 'show',
    episode: 47,
    chapter: 261,
    title: 'Aemon’s warning',
  },
  {
    id: 'gilly',
    medium: 'show',
    episode: 50,
    chapter: 231,
    title: 'South with Sam',
  },
  {
    id: 'gilly',
    medium: 'books',
    episode: 50,
    chapter: 231,
    title: 'Sent from the Wall',
  },
  {
    id: 'gilly',
    medium: 'books',
    episode: 43,
    chapter: 241,
    title: 'No comfort on the voyage',
  },
  {
    id: 'gilly',
    medium: 'books',
    episode: 42,
    chapter: 252,
    title: 'Waiting in Braavos',
  },
  {
    id: 'gilly',
    medium: 'books',
    episode: 47,
    chapter: 261,
    title: 'Rum and prayers',
  },
  {
    id: 'gilly',
    medium: 'books',
    episode: 50,
    chapter: 271,
    title: 'Safe aboard',
  },
  {
    id: 'aemon',
    medium: 'show',
    episode: 42,
    chapter: 223,
    title: 'The deciding vote',
  },
  {
    id: 'aemon',
    medium: 'show',
    episode: 45,
    chapter: 261,
    title: 'Advice for the Lord Commander',
  },
  {
    id: 'aemon',
    medium: 'show',
    episode: 47,
    chapter: 261,
    title: 'A dream of Egg',
  },
  {
    id: 'aemon',
    medium: 'books',
    episode: 42,
    chapter: 231,
    title: 'Bound for Oldtown',
  },
  {
    id: 'aemon',
    medium: 'books',
    episode: 43,
    chapter: 241,
    title: 'A voyage remembered',
  },
  {
    id: 'aemon',
    medium: 'books',
    episode: 42,
    chapter: 252,
    title: 'Fire and cold',
  },
  {
    id: 'aemon',
    medium: 'books',
    episode: 47,
    chapter: 261,
    title: 'The error in the translation',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 47,
    chapter: 314,
    title: 'No retreat',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 49,
    chapter: 344,
    title: 'The choice',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 50,
    chapter: 344,
    title: 'Before Winterfell',
  },
  {
    id: 'myranda',
    medium: 'show',
    episode: 45,
    chapter: 309,
    title: 'The kennels',
  },
  {
    id: 'myranda',
    medium: 'show',
    episode: 46,
    chapter: 309,
    title: 'The bath',
  },
  {
    id: 'myranda',
    medium: 'show',
    episode: 50,
    chapter: 323,
    title: 'The bow',
  },
  {
    id: 'walda-frey',
    medium: 'show',
    episode: 45,
    chapter: 309,
    title: 'Dinner at Winterfell',
  },
  {
    id: 'lothor-brune',
    medium: 'books',
    episode: 41,
    chapter: 236,
    title: 'Brune watches Kettleblack',
  },
  {
    id: 'lothor-brune',
    medium: 'books',
    episode: 43,
    chapter: 249,
    title: 'At the solar door',
  },
  {
    id: 'lothor-brune',
    medium: 'books',
    episode: 41,
    chapter: 267,
    title: 'Smiles for Mya',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 41,
    chapter: 282,
    title: 'Bend the knee',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 42,
    chapter: 223,
    title: 'An offer to Jon',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 43,
    chapter: 279,
    title: 'A nod across the yard',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 44,
    chapter: 279,
    title: 'A doll from Dorne',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 45,
    chapter: 314,
    title: 'Orders to march',
  },
  {
    id: 'selyse-baratheon',
    medium: 'show',
    episode: 42,
    chapter: 223,
    title: 'A wildling in the library',
  },
  {
    id: 'selyse-baratheon',
    medium: 'show',
    episode: 44,
    chapter: 279,
    title: 'Watching the yard',
  },
  {
    id: 'selyse-baratheon',
    medium: 'show',
    episode: 49,
    chapter: 344,
    title: 'At the pyre',
  },
  {
    id: 'selyse-baratheon',
    medium: 'show',
    episode: 50,
    chapter: 344,
    title: 'Grief',
  },
  {
    id: 'shireen-baratheon',
    medium: 'show',
    episode: 42,
    chapter: 223,
    title: 'Letters for Gilly',
  },
  {
    id: 'shireen-baratheon',
    medium: 'show',
    episode: 44,
    chapter: 279,
    title: 'Not ashamed',
  },
  {
    id: 'shireen-baratheon',
    medium: 'show',
    episode: 49,
    chapter: 344,
    title: 'The Dance of the Dragons',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 41,
    chapter: 282,
    title: 'The pyre in the yard',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 44,
    chapter: 279,
    title: 'Life or death',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 47,
    chapter: 314,
    title: 'King’s blood',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 49,
    chapter: 344,
    title: 'The pyre in the camp',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 50,
    chapter: 344,
    title: 'Flight to the Wall',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 43,
    chapter: 279,
    title: 'A line of the oath',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 45,
    chapter: 314,
    title: 'No waiting',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 47,
    chapter: 314,
    title: 'Snowbound',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 49,
    chapter: 344,
    title: 'A carved stag',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 50,
    chapter: 341,
    title: 'Back at Castle Black',
  },
  {
    id: 'alliser-thorne',
    medium: 'show',
    episode: 42,
    chapter: 223,
    title: 'One vote short',
  },
  {
    id: 'alliser-thorne',
    medium: 'show',
    episode: 43,
    chapter: 279,
    title: 'First Ranger',
  },
  {
    id: 'alliser-thorne',
    medium: 'show',
    episode: 49,
    chapter: 330,
    title: 'The gate',
  },
  {
    id: 'alliser-thorne',
    medium: 'show',
    episode: 50,
    chapter: 341,
    title: 'Night in the yard',
  },
  {
    id: 'janos-slynt',
    medium: 'show',
    episode: 42,
    chapter: 223,
    title: 'A speech for Alliser',
  },
  {
    id: 'janos-slynt',
    medium: 'show',
    episode: 43,
    chapter: 279,
    title: 'Greyguard',
  },
  {
    id: 'mance-rayder',
    medium: 'show',
    episode: 41,
    chapter: 282,
    title: 'The free folk’s king',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 45,
    chapter: 325,
    title: 'Unchained',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 48,
    chapter: 341,
    title: 'A chief’s staff',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 49,
    chapter: 330,
    title: 'Back to the Wall',
  },
  {
    id: 'eddison-tollett',
    medium: 'show',
    episode: 43,
    chapter: 279,
    title: 'The block',
  },
  {
    id: 'eddison-tollett',
    medium: 'show',
    episode: 45,
    chapter: 325,
    title: 'Not forgiven',
  },
  {
    id: 'eddison-tollett',
    medium: 'show',
    episode: 48,
    chapter: 341,
    title: 'The giant and the dagger',
  },
  {
    id: 'othell-yarwyck',
    medium: 'show',
    episode: 45,
    chapter: 325,
    title: 'Fewer enemies',
  },
  {
    id: 'othell-yarwyck',
    medium: 'show',
    episode: 50,
    chapter: 341,
    title: 'A mutiny against Jon',
  },
  {
    id: 'bowen-marsh',
    medium: 'show',
    episode: 45,
    chapter: 325,
    title: 'The empty Gift',
  },
  {
    id: 'bowen-marsh',
    medium: 'show',
    episode: 50,
    chapter: 341,
    title: 'A trap in the yard',
  },
  {
    id: 'dareon',
    medium: 'books',
    episode: 43,
    chapter: 241,
    title: 'Scorn for the wildling',
  },
  {
    id: 'dareon',
    medium: 'books',
    episode: 42,
    chapter: 252,
    title: 'Done with the black',
  },
  {
    id: 'dareon',
    medium: 'books',
    episode: 41,
    chapter: 260,
    title: 'Leaving the brothel',
  },
  {
    id: 'olly',
    medium: 'show',
    episode: 43,
    chapter: 279,
    title: 'The Lord Commander’s sword',
  },
  {
    id: 'olly',
    medium: 'show',
    episode: 45,
    chapter: 325,
    title: 'Olly’s village',
  },
  {
    id: 'olly',
    medium: 'show',
    episode: 48,
    chapter: 341,
    title: 'Food for Sam',
  },
  {
    id: 'olly',
    medium: 'show',
    episode: 49,
    chapter: 330,
    title: 'A smile not returned',
  },
  {
    id: 'olly',
    medium: 'show',
    episode: 50,
    chapter: 341,
    title: 'Word of Benjen',
  },
  {
    id: 'denys-mallister',
    medium: 'show',
    episode: 42,
    chapter: 222,
    title: 'A candidate for Lord Commander',
  },
  {
    id: 'xhondo',
    medium: 'books',
    episode: 42,
    chapter: 252,
    title: 'A dive into the canal',
  },
  {
    id: 'xhondo',
    medium: 'books',
    episode: 47,
    chapter: 261,
    title: 'The ruined cloak',
  },
  {
    id: 'xhondo',
    medium: 'books',
    episode: 50,
    chapter: 271,
    title: 'Wreckage at sea',
  },
  {
    id: 'pate',
    medium: 'books',
    episode: 41,
    chapter: 226,
    title: 'The archmaester’s key',
  },
  {
    id: 'marwyn',
    medium: 'books',
    episode: 50,
    chapter: 271,
    title: 'The glass candle',
  },
  {
    id: 'alleras',
    medium: 'books',
    episode: 50,
    chapter: 271,
    title: 'The Sphinx',
  },
  // Dorne (#1867).
  {
    id: 'doran-martell',
    medium: 'books',
    episode: 44,
    chapter: 228,
    title: 'The prince at the Water Gardens',
  },
  {
    id: 'doran-martell',
    medium: 'show',
    episode: 46,
    chapter: 247,
    title: 'Watching from above',
  },
  {
    id: 'doran-martell',
    medium: 'show',
    episode: 49,
    chapter: 310,
    title: 'A toast to the king',
  },
  {
    id: 'doran-martell',
    medium: 'books',
    episode: 49,
    chapter: 266,
    title: 'The prince’s plans',
  },
  {
    id: 'areo-hotah',
    medium: 'books',
    episode: 46,
    chapter: 228,
    title: 'The captain of guards',
  },
  {
    id: 'areo-hotah',
    medium: 'show',
    episode: 46,
    chapter: 247,
    title: 'Guards in the gardens',
  },
  {
    id: 'areo-hotah',
    medium: 'books',
    episode: 46,
    chapter: 247,
    title: 'The barge on the Greenblood',
  },
  {
    id: 'areo-hotah',
    medium: 'show',
    episode: 49,
    chapter: 310,
    title: 'The prince’s condition',
  },
  {
    id: 'trystane-martell',
    medium: 'show',
    episode: 46,
    chapter: 247,
    title: 'Two strangers',
  },
  {
    id: 'trystane-martell',
    medium: 'show',
    episode: 49,
    chapter: 310,
    title: 'A seat on the council',
  },
  {
    id: 'obara-sand',
    medium: 'books',
    episode: 44,
    chapter: 228,
    title: 'Half the army',
  },
  {
    id: 'obara-sand',
    medium: 'show',
    episode: 44,
    chapter: 239,
    title: 'The spear',
  },
  {
    id: 'obara-sand',
    medium: 'show',
    episode: 46,
    chapter: 247,
    title: 'The fight in the gardens',
  },
  {
    id: 'obara-sand',
    medium: 'show',
    episode: 49,
    chapter: 310,
    title: 'Before the prince',
  },
  {
    id: 'nymeria-sand',
    medium: 'books',
    episode: 42,
    chapter: 228,
    title: 'Seventeen years',
  },
  {
    id: 'tyene-sand',
    medium: 'books',
    episode: 42,
    chapter: 228,
    title: 'The embroidery',
  },
  {
    id: 'arianne-martell',
    medium: 'books',
    episode: 42,
    chapter: 228,
    title: 'The prince comes home',
  },
  {
    id: 'arianne-martell',
    medium: 'books',
    episode: 42,
    chapter: 239,
    title: 'A secret meeting',
  },
  {
    id: 'arianne-martell',
    medium: 'books',
    episode: 46,
    chapter: 247,
    title: 'The well at Shandystone',
  },
  {
    id: 'arianne-martell',
    medium: 'books',
    episode: 49,
    chapter: 266,
    title: 'Weeks in the tower',
  },
  {
    id: 'gerold-dayne',
    medium: 'books',
    episode: 46,
    chapter: 247,
    title: 'The Darkstar',
  },
  {
    id: 'gerold-dayne',
    medium: 'books',
    episode: 49,
    chapter: 266,
    title: 'The scar',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 41,
    chapter: 234,
    title: 'The body in the sept',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 42,
    chapter: 242,
    title: 'A gift from Dorne',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 44,
    chapter: 239,
    title: 'The Sapphire Isle',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 46,
    chapter: 247,
    title: 'Dornish robes',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 47,
    chapter: 266,
    title: 'A diplomatic mission',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 49,
    chapter: 310,
    title: 'Received by the prince',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 50,
    chapter: 344,
    title: 'Out to sea',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 42,
    chapter: 242,
    title: 'A better castle',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 44,
    chapter: 239,
    title: 'Ashore in Dorne',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 46,
    chapter: 247,
    title: 'Dressed as Dornishmen',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 47,
    chapter: 266,
    title: 'A song in the cells',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 49,
    chapter: 310,
    title: 'One condition',
  },
  {
    id: 'myrcella-baratheon',
    medium: 'show',
    episode: 46,
    chapter: 247,
    title: 'A kiss in the gardens',
  },
  {
    id: 'myrcella-baratheon',
    medium: 'show',
    episode: 47,
    chapter: 266,
    title: 'Staying in Dorne',
  },
  {
    id: 'myrcella-baratheon',
    medium: 'show',
    episode: 49,
    chapter: 310,
    title: 'Going home',
  },
  {
    id: 'myrcella-baratheon',
    medium: 'show',
    episode: 50,
    chapter: 344,
    title: 'Leaving Dorne',
  },
  {
    id: 'myrcella-baratheon',
    medium: 'books',
    episode: 46,
    chapter: 247,
    title: 'Your Grace',
  },
  {
    id: 'arys-oakheart',
    medium: 'books',
    episode: 42,
    chapter: 239,
    title: 'Two princesses',
  },
  {
    id: 'arys-oakheart',
    medium: 'books',
    episode: 46,
    chapter: 247,
    title: 'The charge',
  },
  {
    id: 'ellaria-sand',
    medium: 'show',
    episode: 42,
    chapter: 228,
    title: 'Piece by piece',
  },
  {
    id: 'ellaria-sand',
    medium: 'show',
    episode: 44,
    chapter: 239,
    title: 'The race for Myrcella',
  },
  {
    id: 'ellaria-sand',
    medium: 'show',
    episode: 46,
    chapter: 247,
    title: 'For Oberyn',
  },
  {
    id: 'ellaria-sand',
    medium: 'show',
    episode: 49,
    chapter: 310,
    title: 'A second chance',
  },
  {
    id: 'ellaria-sand',
    medium: 'show',
    episode: 50,
    chapter: 344,
    title: 'Goodbye at the dock',
  },
  // Braavos (#1868).
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 42,
    chapter: 232,
    title: 'The closed door',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 43,
    chapter: 248,
    title: 'Arya Stark’s things',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 46,
    chapter: 260,
    title: 'The game of faces',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 48,
    chapter: 260,
    title: 'Oysters, clams and cockles',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 49,
    chapter: 336,
    title: 'A name on the list',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 50,
    chapter: 260,
    title: 'The third girl',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 42,
    chapter: 232,
    title: 'The Titan of Braavos',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 43,
    chapter: 248,
    title: 'A novice of the temple',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 50,
    chapter: 260,
    title: 'Three new things',
  },
  {
    id: 'jaqen-hghar',
    medium: 'show',
    episode: 42,
    chapter: 232,
    title: 'The temple door',
  },
  {
    id: 'jaqen-hghar',
    medium: 'show',
    episode: 43,
    chapter: 248,
    title: 'Clothes, silver and a sword',
  },
  {
    id: 'jaqen-hghar',
    medium: 'show',
    episode: 46,
    chapter: 260,
    title: 'The switch',
  },
  {
    id: 'jaqen-hghar',
    medium: 'show',
    episode: 48,
    chapter: 260,
    title: 'The thin man',
  },
  {
    id: 'jaqen-hghar',
    medium: 'show',
    episode: 49,
    chapter: 336,
    title: 'No oysters today',
  },
  {
    id: 'jaqen-hghar',
    medium: 'show',
    episode: 50,
    chapter: 260,
    title: 'A debt to be paid',
  },
  {
    id: 'meryn-trant',
    medium: 'show',
    episode: 44,
    chapter: 344,
    title: 'Bound for Braavos',
  },
  {
    id: 'meryn-trant',
    medium: 'show',
    episode: 49,
    chapter: 344,
    title: 'Mace’s escort',
  },
  {
    id: 'meryn-trant',
    medium: 'show',
    episode: 50,
    chapter: 344,
    title: 'Three young girls',
  },
  {
    id: 'waif',
    medium: 'books',
    episode: 43,
    chapter: 248,
    title: 'Reading a lie',
  },
  {
    id: 'waif',
    medium: 'books',
    episode: 50,
    chapter: 260,
    title: 'The waif’s story',
  },
  {
    id: 'ternesio-terys',
    medium: 'books',
    episode: 42,
    chapter: 232,
    title: 'Home to Braavos',
  },
  {
    id: 'brusco',
    medium: 'books',
    episode: 49,
    chapter: 260,
    title: 'Brusco’s clams',
  },
  {
    id: 'brusco',
    medium: 'show',
    episode: 49,
    chapter: 336,
    title: 'At the brothel door',
  },
  // The Riverlands and the Iron Islands (#1873).
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 43,
    chapter: 230,
    title: 'Hedge knights on the road',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 43,
    chapter: 235,
    title: 'The boy who follows her',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 43,
    chapter: 240,
    title: 'The gates of Maidenpool',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 43,
    chapter: 246,
    title: 'The ruins of the Whispers',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 57,
    chapter: 251,
    title: 'With Septon Meribald',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 44,
    chapter: 257,
    title: 'The Elder Brother',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 37,
    chapter: 263,
    title: 'The inn at the crossroads',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 58,
    chapter: 268,
    title: 'The hooded lady',
  },
  {
    id: 'podrick-payne',
    medium: 'books',
    episode: 43,
    chapter: 235,
    title: 'On Brienne’s trail',
  },
  {
    id: 'podrick-payne',
    medium: 'books',
    episode: 43,
    chapter: 246,
    title: 'A stone at the Whispers',
  },
  {
    id: 'podrick-payne',
    medium: 'books',
    episode: 58,
    chapter: 268,
    title: 'Judged in the cave',
  },
  {
    id: 'hyle-hunt',
    medium: 'books',
    episode: 42,
    chapter: 240,
    title: 'One of Lord Tarly’s knights',
  },
  {
    id: 'hyle-hunt',
    medium: 'books',
    episode: 43,
    chapter: 246,
    title: 'The rider behind them',
  },
  {
    id: 'hyle-hunt',
    medium: 'books',
    episode: 57,
    chapter: 251,
    title: 'A septon who knows the way',
  },
  // Randyll Tarly’s earlier book chapters (#2498).
  {
    id: 'randyll-tarly',
    medium: 'books',
    episode: 56,
    chapter: 240,
    title: 'Justice at Maidenpool',
  },
  {
    id: 'randyll-tarly',
    medium: 'books',
    episode: 57,
    chapter: 251,
    title: 'A second warning',
  },
  {
    id: 'hyle-hunt',
    medium: 'books',
    episode: 58,
    chapter: 268,
    title: 'Before the outlaws’ leader',
  },
  {
    id: 'nimble-dick',
    medium: 'books',
    episode: 42,
    chapter: 240,
    title: 'A fool and two girls',
  },
  {
    id: 'nimble-dick',
    medium: 'books',
    episode: 43,
    chapter: 246,
    title: 'The trap at the Whispers',
  },
  {
    id: 'catelyn-stark',
    medium: 'books',
    episode: 58,
    chapter: 268,
    title: 'The hooded woman',
  },
  {
    id: 'beric-dondarrion',
    medium: 'books',
    episode: 70,
    chapter: 268,
    title: 'What Thoros tells',
  },
  {
    id: 'thoros-of-myr',
    medium: 'books',
    episode: 58,
    chapter: 268,
    title: 'A grimmer shadow',
  },
  {
    id: 'gendry',
    medium: 'books',
    episode: 58,
    chapter: 268,
    title: 'The smith at the crossroads',
  },
  {
    id: 'rorge',
    medium: 'books',
    episode: 37,
    chapter: 263,
    title: 'The Hound’s helm',
  },
  {
    id: 'biter',
    medium: 'books',
    episode: 37,
    chapter: 268,
    title: 'Among the seven riders',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 41,
    chapter: 234,
    title: 'The vigil',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 42,
    chapter: 242,
    title: 'Dwarfs in every shadow',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 42,
    chapter: 253,
    title: 'Lessons with Ser Ilyn',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 44,
    chapter: 256,
    title: 'A feast at Darry',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 57,
    chapter: 259,
    title: 'Before Riverrun',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 58,
    chapter: 264,
    title: 'Parley at the drawbridge',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 58,
    chapter: 270,
    title: 'A letter from Cersei',
  },
  {
    id: 'genna-lannister',
    medium: 'books',
    episode: 57,
    chapter: 259,
    title: 'An aunt in the camp',
  },
  {
    id: 'emmon-frey',
    medium: 'books',
    episode: 57,
    chapter: 259,
    title: 'Emmon’s complaints',
  },
  {
    id: 'emmon-frey',
    medium: 'books',
    episode: 58,
    chapter: 270,
    title: 'Edmure’s head',
  },
  {
    id: 'daven-lannister',
    medium: 'books',
    episode: 57,
    chapter: 259,
    title: 'Complaints from the camps',
  },
  {
    id: 'edmure-tully',
    medium: 'books',
    episode: 58,
    chapter: 264,
    title: 'The noose cut',
  },
  {
    id: 'edmure-tully',
    medium: 'books',
    episode: 58,
    chapter: 270,
    title: 'Words for the Kingslayer',
  },
  {
    id: 'brynden-tully',
    medium: 'books',
    episode: 57,
    chapter: 259,
    title: 'Under siege',
  },
  {
    id: 'brynden-tully',
    medium: 'books',
    episode: 58,
    chapter: 264,
    title: 'Terms refused',
  },
  {
    id: 'brynden-tully',
    medium: 'books',
    episode: 58,
    chapter: 270,
    title: 'Hoster’s brother',
  },
  {
    id: 'ryman-frey',
    medium: 'books',
    episode: 58,
    chapter: 264,
    title: 'A golden fist',
  },
  {
    id: 'ryman-frey',
    medium: 'books',
    episode: 58,
    chapter: 270,
    title: 'Near Fairmarket',
  },
  {
    id: 'jeyne-westerling',
    medium: 'books',
    episode: 58,
    chapter: 270,
    title: 'A slap stopped',
  },
  {
    id: 'vargo-hoat',
    medium: 'books',
    episode: 38,
    chapter: 253,
    title: 'Jaime at Harrenhal',
  },
  {
    id: 'addam-marbrand',
    medium: 'books',
    episode: 42,
    chapter: 253,
    title: 'Back with the outriders',
  },
  {
    id: 'aeron-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 227,
    title: 'The prophet on the beach',
  },
  {
    id: 'aeron-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 244,
    title: 'No godless man',
  },
  {
    id: 'aeron-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 245,
    title: 'The kingsmoot',
  },
  {
    id: 'asha-greyjoy',
    medium: 'books',
    episode: 43,
    chapter: 237,
    title: 'Captains for a claim',
  },
  {
    id: 'asha-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 244,
    title: 'An offer to Victarion',
  },
  {
    id: 'asha-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 245,
    title: 'Peace and land',
  },
  {
    id: 'asha-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 255,
    title: 'Word from the Shield Islands',
  },
  {
    id: 'victarion-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 244,
    title: 'The Iron Fleet at Old Wyk',
  },
  {
    id: 'victarion-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 245,
    title: 'Victarion’s claim',
  },
  {
    id: 'victarion-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 255,
    title: 'A bride for Euron',
  },
  {
    id: 'euron-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 244,
    title: 'Back for the kingsmoot',
  },
  {
    id: 'euron-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 245,
    title: 'The dragon horn',
  },
  {
    id: 'euron-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 255,
    title: 'A bride for the king',
  },
  // Tyrion and Varys's road (#1872).
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 41,
    chapter: 277,
    title: 'Out of the crate',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 42,
    chapter: 277,
    title: 'The carriage',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 43,
    chapter: 299,
    title: 'The Long Bridge',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 44,
    chapter: 299,
    title: 'A stolen boat',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 45,
    chapter: 305,
    title: 'Through the ruins of Valyria',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 46,
    chapter: 312,
    title: 'On foot along the bay',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 47,
    chapter: 319,
    title: 'The slave market',
  },
  {
    id: 'varys',
    medium: 'books',
    episode: 41,
    chapter: 229,
    title: 'Nowhere to be found',
  },
  {
    id: 'varys',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'The council seat',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 41,
    chapter: 233,
    title: 'At Illyrio’s manse',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 42,
    chapter: 277,
    title: 'By way of Volantis',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 43,
    chapter: 294,
    title: 'On foot through Volantis',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 50,
    chapter: 327,
    title: 'An offer of help',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 43,
    chapter: 299,
    title: 'In a Volantis brothel',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 44,
    chapter: 299,
    title: 'A fisherman’s boat',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 45,
    chapter: 305,
    title: 'Greyscale on his wrist',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 46,
    chapter: 312,
    title: 'Berries and roots',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 47,
    chapter: 319,
    title: 'A helmet in the pit',
  },
  // Meereen (#1871).
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 41,
    chapter: 274,
    title: 'The harpy pulled down',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 42,
    chapter: 215,
    title: 'A trial for the prisoner',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 44,
    chapter: 283,
    title: 'Rhaegar’s songs',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 45,
    chapter: 302,
    title: 'The heads of the great families',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 47,
    chapter: 315,
    title: 'The lower pits',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 48,
    chapter: 338,
    title: 'The adviser',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 49,
    chapter: 324,
    title: 'The great pit',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 50,
    chapter: 343,
    title: 'A sea of grass',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 41,
    chapter: 274,
    title: 'The mask',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 42,
    chapter: 215,
    title: 'The Mad King',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 44,
    chapter: 344,
    title: 'A day off',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 41,
    chapter: 274,
    title: 'Why a brothel',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 42,
    chapter: 215,
    title: 'The false wall',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 44,
    chapter: 283,
    title: 'Ambush in the alley',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 45,
    chapter: 295,
    title: 'Afraid',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 50,
    chapter: 327,
    title: 'In the queen’s absence',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 45,
    chapter: 295,
    title: 'At Grey Worm’s side',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 49,
    chapter: 324,
    title: 'Ready to die',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 50,
    chapter: 327,
    title: 'Holding Meereen',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 41,
    chapter: 274,
    title: 'The boy from the pits',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 42,
    chapter: 215,
    title: 'Spies in the city',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 44,
    chapter: 283,
    title: 'The day’s supplicants',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 45,
    chapter: 295,
    title: 'The great families',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 47,
    chapter: 315,
    title: 'A proposal',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 49,
    chapter: 324,
    title: 'Speed against size',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 50,
    chapter: 327,
    title: 'Riding out',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'show',
    episode: 44,
    chapter: 283,
    title: 'The fighting season',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'show',
    episode: 45,
    chapter: 302,
    title: 'On his knees',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'show',
    episode: 47,
    chapter: 315,
    title: 'Tradition',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'show',
    episode: 49,
    chapter: 324,
    title: 'The royal box',
  },
  {
    id: 'drogon',
    medium: 'show',
    episode: 42,
    chapter: 215,
    title: 'Above the balcony',
  },
  {
    id: 'drogon',
    medium: 'show',
    episode: 49,
    chapter: 324,
    title: 'Out of the flames',
  },
  {
    id: 'drogon',
    medium: 'show',
    episode: 50,
    chapter: 343,
    title: 'The hill',
  },
  {
    id: 'rhaegal',
    medium: 'show',
    episode: 41,
    chapter: 283,
    title: 'In chains',
  },
  {
    id: 'rhaegal',
    medium: 'show',
    episode: 45,
    chapter: 295,
    title: 'Out of the dark',
  },
  {
    id: 'viserion',
    medium: 'show',
    episode: 41,
    chapter: 283,
    title: 'In chains',
  },
  {
    id: 'viserion',
    medium: 'show',
    episode: 45,
    chapter: 295,
    title: 'Out of the dark',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 48,
    chapter: 338,
    title: 'Before the queen',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 49,
    chapter: 329,
    title: 'The games',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 50,
    chapter: 327,
    title: 'Left to hold the city',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 48,
    chapter: 338,
    title: 'Banished again',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 49,
    chapter: 329,
    title: 'The melee',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 50,
    chapter: 327,
    title: 'The search',
  },
  // Changes of returning characters left untold (#2083).
  {
    id: 'balon-swann',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'An errand to Dorne',
  },
  {
    id: 'lollys-stokeworth',
    medium: 'books',
    episode: 42,
    chapter: 242,
    title: 'A boy named Tyrion',
  },
  {
    id: 'lollys-stokeworth',
    medium: 'books',
    episode: 44,
    chapter: 262,
    title: 'Lady of Stokeworth',
  },
  {
    id: 'raynald-westerling',
    medium: 'books',
    episode: 58,
    chapter: 270,
    title: 'A trail of blood to the river',
  },
  {
    id: 'gregor-clegane',
    medium: 'books',
    episode: 42,
    chapter: 243,
    title: 'The debt to Dorne',
  },
]

/**
 * Each new character's first story, at its own gate in each medium it is
 * told in. A record one medium has opens its chronicle in that medium only.
 */
/**
 * Owners whose first book story is a later stage's and opens before the
 * chapter that orders their first stage-5 story: Walda's Reek III (304), from
 * the sixth stage (#1974), and Hizdahr's Daenerys I (274), from the sixth
 * stage's Meereen (#1977), open at their chapter gates.
 */
const TOLD_FROM: Partial<Record<string, number>> = {
  'walda-frey': 304,
  'hizdahr-zo-loraq': 274,
}

const FIRST: {
  chapter: number
  episode: number
  id: string
  /** The record's show gate, when its first story is the books' alone and ordered before it. */
  shownAt?: number
}[] = [
  // King’s Landing (#1866).
  { id: 'high-sparrow', episode: 43, chapter: 262 },
  { id: 'osney-kettleblack', episode: 42, chapter: 243 },
  { id: 'aurane-waters', episode: 42, chapter: 243 },
  { id: 'orton-merryweather', episode: 42, chapter: 243 },
  { id: 'harys-swyft', episode: 42, chapter: 243 },
  { id: 'gyles-rosby', episode: 41, chapter: 233 },
  { id: 'falyse-stokeworth', episode: 43, chapter: 250 },
  { id: 'balman-byrch', episode: 43, chapter: 250 },
  { id: 'blue-bard', episode: 46, chapter: 265 },
  // #2506, filed with the Iron Throne's ranks.
  { id: 'paxter-redwyne', episode: 42, chapter: 242 },
  // Winterfell (#1870).
  { id: 'walda-frey', episode: 45, chapter: 309 },
  { id: 'lothor-brune', episode: 41, chapter: 236 },
  // The Wall (#1869).
  { id: 'olly', episode: 43, chapter: 279 },
  { id: 'denys-mallister', episode: 42, chapter: 222 },
  { id: 'xhondo', episode: 42, chapter: 252 },
  { id: 'pate', episode: 41, chapter: 226 },
  { id: 'marwyn', episode: 50, chapter: 271 },
  { id: 'alleras', episode: 50, chapter: 271 },
  // Dorne (#1867).
  { id: 'doran-martell', episode: 44, chapter: 228 },
  { id: 'areo-hotah', episode: 46, chapter: 228 },
  { id: 'trystane-martell', episode: 46, chapter: 247 },
  { id: 'obara-sand', episode: 44, chapter: 228 },
  { id: 'nymeria-sand', episode: 42, chapter: 228 },
  // Her show side opens at "The Queen's Justice" (63, #2599); her stories
  // are the books'.
  { id: 'tyene-sand', episode: 42, chapter: 228, shownAt: 63 },
  { id: 'arianne-martell', episode: 42, chapter: 228 },
  { id: 'gerold-dayne', episode: 46, chapter: 247 },
  // Braavos (#1868).
  { id: 'waif', episode: 43, chapter: 248 },
  { id: 'ternesio-terys', episode: 42, chapter: 232 },
  { id: 'brusco', episode: 49, chapter: 260 },
  // The Riverlands and the Iron Islands (#1873).
  { id: 'hyle-hunt', episode: 42, chapter: 240 },
  { id: 'nimble-dick', episode: 42, chapter: 240 },
  { id: 'euron-greyjoy', episode: 55, chapter: 244 },
  { id: 'genna-lannister', episode: 57, chapter: 259 },
  { id: 'emmon-frey', episode: 57, chapter: 259 },
  { id: 'daven-lannister', episode: 57, chapter: 259 },
  // Meereen (#1871).
  { id: 'hizdahr-zo-loraq', episode: 44, chapter: 283 },
]

const ep = (episode: number): Bookmark => ({ mode: 'episode', episode })
const ch = (chapter: number): Bookmark => ({ mode: 'chapter', chapter })

/** Every title a reader has, the lazily loaded rest included, sorted. */
function chronicleTitles(owner: Entity, reader: Reader): string[] {
  const entries = [
    ...chronicleOf(owner, reader).entries,
    ...chronicleRestOf(owner.id, reader),
  ]
  return entries.map((entry) => entry.title).toSorted(byString())
}

/** A filed story's medium, read off its `source`. */
function mediumOf({ source }: Dated<Story>): Medium {
  if (source === 'episode') {
    return 'show'
  }
  return source === 'chapter' ? 'books' : 'both'
}

/** A row as one comparable line. */
function lineOf({ chapter, episode, id, medium, title }: Row): string {
  return `${id} ${medium} ${String(episode)} ${String(chapter)} ${title}`
}

/** One module's stories, in the table's shape. */
function rowsOf(chronicles: Record<string, Dated<Story>[]>): Row[] {
  return Object.entries(chronicles).flatMap(([id, stories]) =>
    stories.map((story) => ({
      // Every story pins its chapter; a missing one fails the comparison.
      chapter: story.chapter ?? 0,
      episode: story.episode,
      id,
      medium: mediumOf(story),
      title: story.value.title.en,
    })),
  )
}

/** Whether a row opens by a stage's end in each medium it is told in. */
function inStage({ chapter, episode, medium }: Row, stage: Stage): boolean {
  const shown = medium === 'books' || episode <= stage.episode
  const told = medium === 'show' || chapter <= stage.chapter

  return shown && told
}

/** Every filed story, all five modules, in the table's shape. */
const ALL: Row[] = [
  ...rowsOf(season1Chronicles),
  ...rowsOf(season2Chronicles),
  ...rowsOf(season3Chronicles),
  ...rowsOf(season4Chronicles),
  ...rowsOf(season5Chronicles),
]

/** Every character's stories, from the five modules. */
const STORIES_BY_ID = new Map<string, Dated<Story>[]>(
  Object.entries({
    ...season1Chronicles,
    ...season2Chronicles,
    ...season3Chronicles,
    ...season4Chronicles,
    ...season5Chronicles,
  }),
)

/** The data's stories of the fifth stage. */
const FILED: Row[] = ALL.filter(
  (row) => !inStage(row, STAGE_4) && inStage(row, STAGE_5),
)

/** A row's title in one locale, read from the data. */
function titleIn({ id, title }: Row, locale: Locale): string {
  const stories: Dated<Story>[] = STORIES_BY_ID.get(id) ?? []
  const found = stories.find(({ value }) => value.title.en === title)
  if (found === undefined) {
    throw new Error(`No story ${title} for ${id}`)
  }
  return found.value.title[locale]
}

/** The titles of some rows in one locale, sorted. */
function titlesOf(rows: Row[], locale: Locale): string[] {
  return rows.map((row) => titleIn(row, locale)).toSorted(byString())
}

/** Every character with a story in the fifth stage. */
const OWNERS = [...new Set(STORIES.map(({ id }) => id))]

describe('the chronicles of the fifth stage', () => {
  it('files exactly the stories the table lists', () => {
    const filed = FILED.map((row) => lineOf(row)).toSorted(byString())
    const listed = STORIES.map((row) => lineOf(row)).toSorted(byString())

    expect(filed).toStrictEqual(listed)
  })

  it('files every new story on the character the archive holds', () => {
    for (const [id, stories] of Object.entries(season5Chronicles)) {
      const filed = archive.dossierOf(recordIn(archive, id))?.chronicle

      expect(filed, id).toStrictEqual(stories)
    }
  })

  it.each(FIRST)(
    'opens $id’s chronicle at episode $episode and chapter $chapter',
    ({ chapter, episode, id, shownAt = episode }) => {
      const owner = recordIn(archive, id)
      const first = archive.dossierOf(owner)?.chronicle?.[0]

      expect(first?.episode).toBe(episode)
      expect(first?.chapter).toBe(chapter)
      expect(owner.revealedAtEpisode).toBe(shownAt)
    },
  )

  it('stays inside the stage in each medium it is told in', () => {
    const shown = STORIES.filter(({ medium }) => medium !== 'books')
    const told = STORIES.filter(({ medium }) => medium !== 'show')

    expect(
      Math.max(...shown.map(({ episode }) => episode)),
    ).toBeLessThanOrEqual(STAGE_5.episode)
    expect(Math.max(...told.map(({ chapter }) => chapter))).toBeLessThanOrEqual(
      STAGE_5.chapter,
    )
  })
})

describe.each(LOCALES)('the chronicles of the fifth stage in %s', (locale) => {
  const read = (bookmark: Bookmark): Reader =>
    readerFor(archive, bookmark, locale)
  const at = (owner: Entity, bookmark: Bookmark): string[] =>
    chronicleTitles(owner, read(bookmark))

  it.each(STORIES.filter(({ medium }) => medium !== 'books'))(
    'shows $id’s $medium story “$title” at episode $episode, never before',
    (row) => {
      const owner = recordIn(archive, row.id)
      const title = titleIn(row, locale)

      expect(at(owner, ep(row.episode - 1))).not.toContain(title)
      expect(at(owner, ep(row.episode))).toContain(title)
    },
  )

  it.each(STORIES.filter(({ medium }) => medium !== 'show'))(
    'shows $id’s $medium story “$title” at chapter $chapter, never before',
    (row) => {
      const owner = recordIn(archive, row.id)
      const title = titleIn(row, locale)

      expect(at(owner, ch(row.chapter - 1))).not.toContain(title)
      expect(at(owner, ch(row.chapter))).toContain(title)
    },
  )

  it.each(STORIES.filter(({ medium }) => medium !== 'both'))(
    'keeps $id’s $medium story “$title” from the other medium at its ordering number and at the end',
    (row) => {
      const owner = recordIn(archive, row.id)
      const title = titleIn(row, locale)
      // The number that only orders the story, then the other medium's end.
      const [ordering, ceiling] =
        row.medium === 'show' ?
          [ch(row.chapter), ch(archive.series.chapterCeiling)]
        : [ep(row.episode), ep(archive.series.episodeCeiling)]

      expect(at(owner, ordering)).not.toContain(title)
      expect(at(owner, ceiling)).not.toContain(title)
    },
  )

  it.each(FIRST)(
    'shows $id no story before the gate in either medium',
    ({ chapter, episode, id }) => {
      const owner = recordIn(archive, id)

      expect(at(owner, ep(episode - 1))).toStrictEqual([])
      expect(at(owner, ch((TOLD_FROM[id] ?? chapter) - 1))).toStrictEqual([])
    },
  )

  it.each(OWNERS)('adds nothing to %s’s chronicle past the stage', (id) => {
    const owner = recordIn(archive, id)
    const owned = ALL.filter((row) => row.id === id)
    const shownBy = (episode: number): string[] =>
      titlesOf(
        owned.filter((row) => row.medium !== 'books' && row.episode <= episode),
        locale,
      )
    const toldBy = (chapter: number): string[] =>
      titlesOf(
        owned.filter((row) => row.medium !== 'show' && row.chapter <= chapter),
        locale,
      )

    // The next stage's stories may open at its first episode or chapter.
    expect(at(owner, ep(STAGE_5.episode))).toStrictEqual(
      shownBy(STAGE_5.episode),
    )
    expect(at(owner, ep(STAGE_5.episode + 1))).toStrictEqual(
      shownBy(STAGE_5.episode + 1),
    )
    expect(at(owner, ch(STAGE_5.chapter))).toStrictEqual(
      toldBy(STAGE_5.chapter),
    )
    expect(at(owner, ch(STAGE_5.chapter + 1))).toStrictEqual(
      toldBy(STAGE_5.chapter + 1),
    )
  })
})
