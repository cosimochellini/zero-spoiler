import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { season1Chronicles } from '~/data/series/game-of-thrones/records/season-1.chronicle'
import { season2Chronicles } from '~/data/series/game-of-thrones/records/season-2.chronicle'
import { season3Chronicles } from '~/data/series/game-of-thrones/records/season-3.chronicle'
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

/** The second stage's last episode and last site chapter (#1455). */
const STAGE_2: Stage = { episode: 20, chapter: 143 }

/** The third stage's last episode and last site chapter (#1626). */
const STAGE_3: Stage = { episode: 30, chapter: 196 }

/**
 * Every story of the third stage, written down independently of the data:
 * owner, medium, episode, site chapter and English title. The new cast's
 * stories are in `season-3.chronicle.ts`; a returning character's are in the
 * module that first filed them, `season-1.chronicle.ts` or
 * `season-2.chronicle.ts`. A story both media tell opens at both numbers, a
 * show story at its episode alone and a book story at its chapter alone, so
 * moving any entry, or changing its medium, fails here. Each cast group's
 * chronicle child adds its rows: Essos first (#1659).
 */
const STORIES: Row[] = [
  // Essos (#1659).
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 21,
    chapter: 167,
    title: 'Eight thousand for sale',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 23,
    chapter: 171,
    title: 'One dragon for an army',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 24,
    chapter: 171,
    title: 'A dragon is not a slave',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 25,
    chapter: 186,
    title: 'Names for free men',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 27,
    chapter: 186,
    title: 'The envoy of Yunkai',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 28,
    chapter: 186,
    title: 'The Second Sons',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 29,
    chapter: 186,
    title: 'A night outside Yunkai',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 30,
    chapter: 186,
    title: 'Mhysa',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 21,
    chapter: 152,
    title: 'Toward Slaver’s Bay',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 21,
    chapter: 167,
    title: 'Slaves or sellswords',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 24,
    chapter: 171,
    title: 'The price of the Unsullied',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 30,
    chapter: 186,
    title: 'Mother',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 21,
    chapter: 167,
    title: 'The hooded man',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 23,
    chapter: 171,
    title: 'Honor and the Trident',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 25,
    chapter: 186,
    title: 'Knighted at Pyke',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 29,
    chapter: 186,
    title: 'The back gate',
  },
  {
    id: 'jorah-mormont',
    medium: 'books',
    episode: 21,
    chapter: 152,
    title: 'Three heads',
  },
  {
    id: 'jorah-mormont',
    medium: 'books',
    episode: 21,
    chapter: 167,
    title: 'Why Astapor stands',
  },
  {
    id: 'jorah-mormont',
    medium: 'books',
    episode: 29,
    chapter: 186,
    title: 'A Tyroshi not to trust',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 21,
    chapter: 201,
    title: 'Come to serve her',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 23,
    chapter: 201,
    title: 'The last dragon',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 25,
    chapter: 201,
    title: 'Someone to believe in',
  },
  {
    id: 'irri',
    medium: 'books',
    episode: 21,
    chapter: 167,
    title: 'A night with the khaleesi',
  },
  {
    id: 'arstan-whitebeard',
    medium: 'books',
    episode: 21,
    chapter: 152,
    title: 'Rhaegar and the scroll',
  },
  {
    id: 'arstan-whitebeard',
    medium: 'books',
    episode: 21,
    chapter: 167,
    title: 'No slave army',
  },
  {
    id: 'arstan-whitebeard',
    medium: 'books',
    episode: 29,
    chapter: 186,
    title: 'Born in grief',
  },
  {
    id: 'drogon',
    medium: 'books',
    episode: 40,
    chapter: 152,
    title: 'The hunter',
  },
  {
    id: 'drogon',
    medium: 'books',
    episode: 40,
    chapter: 171,
    title: 'Dracarys on the plaza',
  },
  {
    id: 'drogon',
    medium: 'books',
    episode: 40,
    chapter: 186,
    title: 'A tokar on fire',
  },
  {
    id: 'rhaegal',
    medium: 'books',
    episode: 41,
    chapter: 152,
    title: 'Play over the sea',
  },
  {
    id: 'viserion',
    medium: 'books',
    episode: 41,
    chapter: 152,
    title: 'Above the ships',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 23,
    chapter: 171,
    title: 'Valar morghulis',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 28,
    chapter: 186,
    title: 'Nineteen languages',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 30,
    chapter: 186,
    title: 'Mother in Ghiscari',
  },
  {
    id: 'missandei',
    medium: 'books',
    episode: 24,
    chapter: 171,
    title: 'Freed in High Valyrian',
  },
  {
    id: 'kraznys-mo-nakloz',
    medium: 'books',
    episode: 24,
    chapter: 171,
    title: 'The Good Master’s bargain',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 25,
    chapter: 186,
    title: 'A lucky name',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 29,
    chapter: 186,
    title: 'Into Yunkai',
  },
  {
    id: 'grey-worm',
    medium: 'books',
    episode: 25,
    chapter: 186,
    title: 'One name for good',
  },
  {
    id: 'grazdan-mo-eraz',
    medium: 'show',
    episode: 27,
    chapter: 186,
    title: 'The Wise Masters’ offer',
  },
  {
    id: 'grazdan-mo-eraz',
    medium: 'books',
    episode: 27,
    chapter: 186,
    title: 'A burning tokar',
  },
  {
    id: 'mero',
    medium: 'show',
    episode: 28,
    chapter: 186,
    title: 'An offer refused',
  },
  {
    id: 'mero',
    medium: 'books',
    episode: 28,
    chapter: 186,
    title: 'A wagon of wine',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 28,
    chapter: 186,
    title: 'The Braavosi coin',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 29,
    chapter: 186,
    title: 'Yunkai’s flag',
  },
  {
    id: 'daario-naharis',
    medium: 'books',
    episode: 28,
    chapter: 186,
    title: 'The heads of two captains',
  },
  {
    id: 'prendahl-na-ghezn',
    medium: 'books',
    episode: 28,
    chapter: 186,
    title: 'The Stormcrows’ answer',
  },
  // King’s Landing (#1660).
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'No claim to the Rock',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 23,
    chapter: 176,
    title: 'The crown’s debts',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 24,
    chapter: 150,
    title: 'The man in the crate',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 25,
    chapter: 163,
    title: 'The key to the North',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 26,
    chapter: 172,
    title: 'Joffrey’s order',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 27,
    chapter: 172,
    title: 'A wife and a mistress',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 28,
    chapter: 172,
    title: 'A dagger in the table',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'Word from the Twins',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 21,
    chapter: 148,
    title: 'Heir to the Rock',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 22,
    chapter: 156,
    title: 'One last favour',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 25,
    chapter: 163,
    title: 'Master of coin',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 28,
    chapter: 172,
    title: 'A cloak for the bride',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 28,
    chapter: 176,
    title: 'Valyrian steel',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 31,
    chapter: 182,
    title: 'The Red Viper',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'Ships in the bay',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 22,
    chapter: 150,
    title: 'He is a monster',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 24,
    chapter: 150,
    title: 'Highgarden',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 25,
    chapter: 163,
    title: 'Call me Petyr',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 26,
    chapter: 172,
    title: 'Two ways out',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 28,
    chapter: 172,
    title: 'A Lannister cloak',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'A walk in the garden',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 22,
    chapter: 150,
    title: 'Supper with the Tyrells',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 26,
    chapter: 160,
    title: 'Lannisters with flowers',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 28,
    chapter: 172,
    title: 'Wed to a Lannister',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'A mockery of the name',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 23,
    chapter: 163,
    title: 'The Hand’s table',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 24,
    chapter: 150,
    title: 'Not as clever as she thinks',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 25,
    chapter: 163,
    title: 'Two marriages',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 26,
    chapter: 172,
    title: 'A flower in the dirt',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 27,
    chapter: 172,
    title: 'The steps to the throne',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'No true king',
  },
  {
    id: 'tywin-lannister',
    medium: 'books',
    episode: 21,
    chapter: 148,
    title: 'Mummers and monkeys',
  },
  {
    id: 'tywin-lannister',
    medium: 'books',
    episode: 25,
    chapter: 163,
    title: 'A son for Winterfell',
  },
  {
    id: 'tywin-lannister',
    medium: 'books',
    episode: 28,
    chapter: 176,
    title: 'New swords',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'Supper with the Tyrells',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 24,
    chapter: 150,
    title: 'Her father’s heir',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 25,
    chapter: 163,
    title: 'Married off again',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 26,
    chapter: 172,
    title: 'Which of us has it worst',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 28,
    chapter: 172,
    title: 'The Rains of Castamere',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 30,
    chapter: 206,
    title: 'Jaime’s return',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 25,
    chapter: 163,
    title: 'Offered to Willas',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 28,
    chapter: 172,
    title: 'The bride’s gown',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'Bread in Flea Bottom',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'show',
    episode: 22,
    chapter: 150,
    title: 'The new crossbow',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'show',
    episode: 24,
    chapter: 150,
    title: 'Tales of the Great Sept',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'show',
    episode: 26,
    chapter: 175,
    title: 'A gift from Littlefinger',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'show',
    episode: 27,
    chapter: 172,
    title: 'Who rules',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'show',
    episode: 28,
    chapter: 172,
    title: 'The stool',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'Robb Stark’s head',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'books',
    episode: 28,
    chapter: 172,
    title: 'The bedding refused',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'A place on a ship',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 23,
    chapter: 163,
    title: 'The seat nearest the Hand',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 25,
    chapter: 163,
    title: 'A spy in Loras’s bed',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 26,
    chapter: 172,
    title: 'Chaos is a ladder',
  },
  {
    id: 'petyr-baelish',
    medium: 'books',
    episode: 23,
    chapter: 163,
    title: 'To the Eyrie',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 24,
    chapter: 150,
    title: 'The voice in the flames',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 26,
    chapter: 175,
    title: 'Serving the realm',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'Diamonds for Shae',
  },
  {
    id: 'varys',
    medium: 'books',
    episode: 22,
    chapter: 156,
    title: 'Whisperers at the Citadel',
  },
  {
    id: 'varys',
    medium: 'books',
    episode: 23,
    chapter: 163,
    title: 'A three-headed dragon',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 23,
    chapter: 163,
    title: 'The third seat',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'Lord Frey’s letter',
  },
  {
    id: 'pycelle',
    medium: 'books',
    episode: 23,
    chapter: 163,
    title: 'Grand Maester again',
  },
  {
    id: 'pycelle',
    medium: 'books',
    episode: 28,
    chapter: 176,
    title: 'Word from the Wall',
  },
  {
    id: 'shae',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'Ros’s request',
  },
  { id: 'shae', medium: 'show', episode: 22, chapter: 150, title: 'One thing' },
  {
    id: 'shae',
    medium: 'show',
    episode: 27,
    chapter: 172,
    title: 'Not after the wedding',
  },
  {
    id: 'shae',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'Only if he asks',
  },
  {
    id: 'shae',
    medium: 'books',
    episode: 22,
    chapter: 156,
    title: 'Steps beneath the bed',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'Ser Bronn of the Blackwater',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 23,
    chapter: 163,
    title: 'Copious notes',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 27,
    chapter: 172,
    title: 'Two women and a kingdom',
  },
  {
    id: 'bronn',
    medium: 'books',
    episode: 21,
    chapter: 148,
    title: 'News for a wounded man',
  },
  {
    id: 'bronn',
    medium: 'books',
    episode: 28,
    chapter: 176,
    title: 'The singer',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 23,
    chapter: 163,
    title: 'Three women',
  },
  {
    id: 'podrick-payne',
    medium: 'books',
    episode: 21,
    chapter: 148,
    title: 'Back on his feet',
  },
  {
    id: 'ros',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'The bells of Winterfell',
  },
  {
    id: 'ros',
    medium: 'show',
    episode: 24,
    chapter: 150,
    title: 'Two feather beds',
  },
  {
    id: 'ros',
    medium: 'show',
    episode: 26,
    chapter: 175,
    title: 'Given to a friend',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 25,
    chapter: 163,
    title: 'Terms from Balon Greyjoy',
  },
  {
    id: 'addam-marbrand',
    medium: 'books',
    episode: 21,
    chapter: 148,
    title: 'Commander of the gold cloaks',
  },
  {
    id: 'dontos-hollard',
    medium: 'books',
    episode: 26,
    chapter: 160,
    title: 'A warning in the godswood',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 22,
    chapter: 150,
    title: 'An escort for Sansa',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 25,
    chapter: 163,
    title: 'A new squire',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 26,
    chapter: 172,
    title: 'The most terrible place',
  },
  {
    id: 'loras-tyrell',
    medium: 'books',
    episode: 22,
    chapter: 150,
    title: 'A forgotten rose',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 21,
    chapter: 148,
    title: 'The orphans of Flea Bottom',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 22,
    chapter: 150,
    title: 'Renly’s bride',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 24,
    chapter: 150,
    title: 'A friend or a sister',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 27,
    chapter: 172,
    title: 'Not the worst Lannister',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 28,
    chapter: 172,
    title: 'Never call me sister',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 22,
    chapter: 150,
    title: 'An invitation to supper',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 26,
    chapter: 160,
    title: 'Her brother’s white cloak',
  },
  {
    id: 'mace-tyrell',
    medium: 'books',
    episode: 32,
    chapter: 176,
    title: 'The Lord of Highgarden',
  },
  {
    id: 'garlan-tyrell',
    medium: 'books',
    episode: 28,
    chapter: 172,
    title: 'A bigger man than he seems',
  },
  {
    id: 'alayaya',
    medium: 'books',
    episode: 21,
    chapter: 148,
    title: 'Whipped and freed',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 22,
    chapter: 150,
    title: 'The truth about the king',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 24,
    chapter: 150,
    title: 'Growing Strong',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 25,
    chapter: 163,
    title: 'Half the cost',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 26,
    chapter: 172,
    title: 'Loras for Cersei',
  },
  {
    id: 'olenna-tyrell',
    medium: 'books',
    episode: 22,
    chapter: 150,
    title: 'The Queen of Thorns',
  },
  {
    id: 'megga-tyrell',
    medium: 'books',
    episode: 22,
    chapter: 150,
    title: 'Margaery’s cousins',
  },
  {
    id: 'megga-tyrell',
    medium: 'books',
    episode: 28,
    chapter: 172,
    title: 'A dance with the prince',
  },
  {
    id: 'alla-tyrell',
    medium: 'books',
    episode: 22,
    chapter: 150,
    title: 'A new friend',
  },
  {
    id: 'alla-tyrell',
    medium: 'books',
    episode: 26,
    chapter: 160,
    title: 'Songs of chivalry',
  },
  {
    id: 'elinor-tyrell',
    medium: 'books',
    episode: 22,
    chapter: 150,
    title: 'Among Margaery’s ladies',
  },
  {
    id: 'elinor-tyrell',
    medium: 'books',
    episode: 28,
    chapter: 172,
    title: 'Alyn’s favour',
  },
  {
    id: 'oberyn-martell',
    medium: 'books',
    episode: 31,
    chapter: 182,
    title: 'Justice for Elia',
  },
  {
    id: 'ellaria-sand',
    medium: 'books',
    episode: 32,
    chapter: 182,
    title: 'Ellaria is curious',
  },
  // Robb’s war and the Riverlands (#1661).
  {
    id: 'jeyne-westerling',
    medium: 'books',
    episode: 23,
    chapter: 158,
    title: 'The king’s wife',
  },
  {
    id: 'jeyne-westerling',
    medium: 'books',
    episode: 25,
    chapter: 164,
    title: 'A posset for twins',
  },
  {
    id: 'jeyne-westerling',
    medium: 'books',
    episode: 27,
    chapter: 189,
    title: 'Left at Riverrun',
  },
  {
    id: 'rolph-spicer',
    medium: 'books',
    episode: 23,
    chapter: 158,
    title: 'The wolf’s growl',
  },
  {
    id: 'rolph-spicer',
    medium: 'books',
    episode: 27,
    chapter: 189,
    title: 'To the Golden Tooth',
  },
  {
    id: 'raynald-westerling',
    medium: 'books',
    episode: 23,
    chapter: 158,
    title: 'The queen’s brother',
  },
  {
    id: 'raynald-westerling',
    medium: 'books',
    episode: 29,
    chapter: 193,
    title: 'The king’s banner',
  },
  {
    id: 'willem-lannister',
    medium: 'show',
    episode: 23,
    chapter: 164,
    title: 'A hostage at Riverrun',
  },
  {
    id: 'willem-lannister',
    medium: 'show',
    episode: 25,
    chapter: 164,
    title: 'A rescue?',
  },
  {
    id: 'willem-lannister',
    medium: 'books',
    episode: 25,
    chapter: 164,
    title: 'Killed in his cell',
  },
  {
    id: 'martyn-lannister',
    medium: 'show',
    episode: 23,
    chapter: 164,
    title: 'Tales of the wolf',
  },
  {
    id: 'martyn-lannister',
    medium: 'show',
    episode: 25,
    chapter: 164,
    title: 'Only a squire',
  },
  {
    id: 'lothar-frey',
    medium: 'books',
    episode: 60,
    chapter: 179,
    title: 'Lord Walder’s terms',
  },
  {
    id: 'lothar-frey',
    medium: 'books',
    episode: 60,
    chapter: 193,
    title: 'At the gatehouse',
  },
  {
    id: 'walder-rivers',
    medium: 'books',
    episode: 60,
    chapter: 179,
    title: 'A soldier’s bluntness',
  },
  {
    id: 'roslin-frey',
    medium: 'show',
    episode: 26,
    chapter: 179,
    title: 'The price of an alliance',
  },
  {
    id: 'roslin-frey',
    medium: 'books',
    episode: 26,
    chapter: 179,
    title: 'A gentle nature',
  },
  {
    id: 'roslin-frey',
    medium: 'books',
    episode: 29,
    chapter: 193,
    title: 'The fairest of the Freys',
  },
  {
    id: 'roslin-frey',
    medium: 'show',
    episode: 29,
    chapter: 195,
    title: 'The veil',
  },
  {
    id: 'roslin-frey',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'Tears at the feast',
  },
  {
    id: 'ryman-frey',
    medium: 'books',
    episode: 29,
    chapter: 193,
    title: 'No queen',
  },
  {
    id: 'ryman-frey',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'Ryman’s axe',
  },
  {
    id: 'aegon-frey',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'A son for a son',
  },
  {
    id: 'robb-stark',
    medium: 'show',
    episode: 21,
    chapter: 175,
    title: 'Harrenhal without a fight',
  },
  {
    id: 'robb-stark',
    medium: 'show',
    episode: 22,
    chapter: 179,
    title: 'Two letters',
  },
  {
    id: 'robb-stark',
    medium: 'show',
    episode: 23,
    chapter: 179,
    title: 'The wrong victory',
  },
  {
    id: 'robb-stark',
    medium: 'books',
    episode: 23,
    chapter: 158,
    title: 'Love is not always wise',
  },
  {
    id: 'robb-stark',
    medium: 'show',
    episode: 25,
    chapter: 164,
    title: 'The man who passes the sentence',
  },
  {
    id: 'robb-stark',
    medium: 'books',
    episode: 25,
    chapter: 164,
    title: 'Three strokes',
  },
  {
    id: 'robb-stark',
    medium: 'show',
    episode: 26,
    chapter: 179,
    title: 'Lord Walder’s price',
  },
  {
    id: 'robb-stark',
    medium: 'books',
    episode: 26,
    chapter: 179,
    title: 'No peace',
  },
  {
    id: 'robb-stark',
    medium: 'show',
    episode: 27,
    chapter: 189,
    title: 'A child on the way',
  },
  {
    id: 'robb-stark',
    medium: 'books',
    episode: 27,
    chapter: 189,
    title: 'An heir for the North',
  },
  {
    id: 'robb-stark',
    medium: 'show',
    episode: 29,
    chapter: 195,
    title: 'The Lannisters send their regards',
  },
  {
    id: 'robb-stark',
    medium: 'books',
    episode: 29,
    chapter: 193,
    title: 'Bread and salt',
  },
  {
    id: 'robb-stark',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'Jaime Lannister sends his regards',
  },
  {
    id: 'robb-stark',
    medium: 'show',
    episode: 30,
    chapter: 198,
    title: 'Here comes the King in the North',
  },
  {
    id: 'catelyn-stark',
    medium: 'show',
    episode: 21,
    chapter: 146,
    title: 'A prisoner at Harrenhal',
  },
  {
    id: 'catelyn-stark',
    medium: 'show',
    episode: 22,
    chapter: 179,
    title: 'The prayer wheel',
  },
  {
    id: 'catelyn-stark',
    medium: 'show',
    episode: 23,
    chapter: 179,
    title: 'From the window',
  },
  {
    id: 'catelyn-stark',
    medium: 'books',
    episode: 23,
    chapter: 146,
    title: 'Tansy',
  },
  {
    id: 'catelyn-stark',
    medium: 'books',
    episode: 23,
    chapter: 158,
    title: 'Someone, not something',
  },
  {
    id: 'catelyn-stark',
    medium: 'show',
    episode: 25,
    chapter: 164,
    title: 'Keep him hostage',
  },
  {
    id: 'catelyn-stark',
    medium: 'books',
    episode: 25,
    chapter: 164,
    title: 'At her dying father’s side',
  },
  {
    id: 'catelyn-stark',
    medium: 'show',
    episode: 26,
    chapter: 179,
    title: 'A prettier wife',
  },
  {
    id: 'catelyn-stark',
    medium: 'books',
    episode: 26,
    chapter: 179,
    title: 'Bend the knee',
  },
  {
    id: 'catelyn-stark',
    medium: 'show',
    episode: 27,
    chapter: 189,
    title: 'Not the wedding he wanted',
  },
  {
    id: 'catelyn-stark',
    medium: 'books',
    episode: 27,
    chapter: 189,
    title: 'Not Jon',
  },
  {
    id: 'catelyn-stark',
    medium: 'show',
    episode: 29,
    chapter: 195,
    title: 'On her honour as a Tully and a Stark',
  },
  {
    id: 'catelyn-stark',
    medium: 'books',
    episode: 29,
    chapter: 193,
    title: 'Guest right',
  },
  {
    id: 'catelyn-stark',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'The Rains of Castamere',
  },
  {
    id: 'talisa-maegyr',
    medium: 'show',
    episode: 21,
    chapter: 175,
    title: 'A healer at Harrenhal',
  },
  {
    id: 'talisa-maegyr',
    medium: 'show',
    episode: 23,
    chapter: 164,
    title: 'The full moon',
  },
  {
    id: 'talisa-maegyr',
    medium: 'show',
    episode: 25,
    chapter: 164,
    title: 'You were right',
  },
  {
    id: 'talisa-maegyr',
    medium: 'show',
    episode: 27,
    chapter: 189,
    title: 'A letter to Volantis',
  },
  {
    id: 'talisa-maegyr',
    medium: 'show',
    episode: 29,
    chapter: 195,
    title: 'Eddard, if it is a boy',
  },
  {
    id: 'edmure-tully',
    medium: 'books',
    episode: 23,
    chapter: 146,
    title: 'Back from the fords',
  },
  {
    id: 'edmure-tully',
    medium: 'books',
    episode: 23,
    chapter: 158,
    title: 'Praised, then scolded',
  },
  {
    id: 'edmure-tully',
    medium: 'show',
    episode: 23,
    chapter: 179,
    title: 'Three arrows',
  },
  {
    id: 'edmure-tully',
    medium: 'show',
    episode: 25,
    chapter: 164,
    title: 'Bury them quietly',
  },
  {
    id: 'edmure-tully',
    medium: 'books',
    episode: 25,
    chapter: 164,
    title: 'A hostage worth keeping',
  },
  {
    id: 'edmure-tully',
    medium: 'show',
    episode: 26,
    chapter: 179,
    title: 'No man can be made to marry',
  },
  {
    id: 'edmure-tully',
    medium: 'books',
    episode: 26,
    chapter: 179,
    title: 'A bride chosen for him',
  },
  {
    id: 'edmure-tully',
    medium: 'show',
    episode: 29,
    chapter: 195,
    title: 'The bride unveiled',
  },
  {
    id: 'edmure-tully',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'The groom',
  },
  {
    id: 'edmure-tully',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'A wedding night in a cell',
  },
  {
    id: 'brynden-tully',
    medium: 'books',
    episode: 23,
    chapter: 158,
    title: 'The cost of the fords',
  },
  {
    id: 'brynden-tully',
    medium: 'show',
    episode: 23,
    chapter: 179,
    title: 'The Blackfish’s arrow',
  },
  {
    id: 'brynden-tully',
    medium: 'books',
    episode: 25,
    chapter: 164,
    title: 'After the Karstarks',
  },
  {
    id: 'brynden-tully',
    medium: 'show',
    episode: 25,
    chapter: 164,
    title: 'A punch for Karstark',
  },
  {
    id: 'brynden-tully',
    medium: 'show',
    episode: 26,
    chapter: 179,
    title: 'A threat for his nephew',
  },
  {
    id: 'brynden-tully',
    medium: 'books',
    episode: 26,
    chapter: 179,
    title: 'The burning boat',
  },
  {
    id: 'brynden-tully',
    medium: 'books',
    episode: 27,
    chapter: 189,
    title: 'Holding Riverrun',
  },
  {
    id: 'brynden-tully',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'Escaped',
  },
  {
    id: 'hoster-tully',
    medium: 'books',
    episode: 23,
    chapter: 146,
    title: 'Forgive me',
  },
  {
    id: 'hoster-tully',
    medium: 'show',
    episode: 23,
    chapter: 179,
    title: 'The funeral boat',
  },
  {
    id: 'hoster-tully',
    medium: 'books',
    episode: 23,
    chapter: 179,
    title: 'Seven to launch the boat',
  },
  {
    id: 'rickard-karstark',
    medium: 'show',
    episode: 21,
    chapter: 146,
    title: 'Faith wearing thin',
  },
  {
    id: 'rickard-karstark',
    medium: 'show',
    episode: 22,
    chapter: 179,
    title: 'Until it snows in Dorne',
  },
  {
    id: 'rickard-karstark',
    medium: 'books',
    episode: 23,
    chapter: 158,
    title: 'No welcome',
  },
  {
    id: 'rickard-karstark',
    medium: 'show',
    episode: 25,
    chapter: 164,
    title: 'No king of mine',
  },
  {
    id: 'rickard-karstark',
    medium: 'books',
    episode: 25,
    chapter: 164,
    title: 'Kinslayer',
  },
  {
    id: 'walder-frey',
    medium: 'show',
    episode: 29,
    chapter: 195,
    title: 'I’ll find another',
  },
  {
    id: 'walder-frey',
    medium: 'books',
    episode: 29,
    chapter: 193,
    title: 'Veiled insults',
  },
  {
    id: 'walder-frey',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'Never much use',
  },
  {
    id: 'walder-frey',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'Lord of Riverrun',
  },
  {
    id: 'grey-wind',
    medium: 'books',
    episode: 23,
    chapter: 158,
    title: 'Kept from the queen',
  },
  {
    id: 'grey-wind',
    medium: 'books',
    episode: 29,
    chapter: 193,
    title: 'At the gate',
  },
  {
    id: 'grey-wind',
    medium: 'show',
    episode: 29,
    chapter: 198,
    title: 'In the kennel',
  },
  {
    id: 'grey-wind',
    medium: 'show',
    episode: 30,
    chapter: 198,
    title: 'The direwolf’s head',
  },
  {
    id: 'greatjon-umber',
    medium: 'books',
    episode: 25,
    chapter: 164,
    title: 'Karstark brought in',
  },
  {
    id: 'greatjon-umber',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'Carrying the bride',
  },
  {
    id: 'smalljon-umber',
    medium: 'books',
    episode: 59,
    chapter: 195,
    title: 'A table for a shield',
  },
  {
    id: 'dacey-mormont',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'The last dance',
  },
  {
    id: 'wendel-manderly',
    medium: 'books',
    episode: 29,
    chapter: 195,
    title: 'A quarrel through the mouth',
  },
  {
    id: 'galbart-glover',
    medium: 'books',
    episode: 27,
    chapter: 189,
    title: 'Into the Neck',
  },
  {
    id: 'maege-mormont',
    medium: 'books',
    episode: 27,
    chapter: 189,
    title: 'To the crannogmen',
  },
  {
    id: 'jason-mallister',
    medium: 'books',
    episode: 27,
    chapter: 189,
    title: 'News from Pyke',
  },
  // The Brotherhood Without Banners (#1662).
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 22,
    chapter: 173,
    title: 'The Stark girl',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 23,
    chapter: 161,
    title: 'The bread wolf',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 24,
    chapter: 178,
    title: 'The accusation',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 25,
    chapter: 183,
    title: 'A man without a head',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 26,
    chapter: 187,
    title: 'The red witch',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 27,
    chapter: 187,
    title: 'The Hound in the woods',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 28,
    chapter: 191,
    title: 'One chance',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 29,
    chapter: 196,
    title: 'At the gates of the Twins',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 30,
    chapter: 196,
    title: 'The first man',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 22,
    chapter: 147,
    title: 'The wolf dream',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 22,
    chapter: 157,
    title: 'Known at the inn',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 23,
    chapter: 161,
    title: 'To Lord Beric',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 23,
    chapter: 166,
    title: 'The torn dress',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 24,
    chapter: 173,
    title: 'The Huntsman’s prisoner',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 25,
    chapter: 178,
    title: 'Judged in the hollow hill',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 25,
    chapter: 183,
    title: 'Six times',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 27,
    chapter: 187,
    title: 'Into the woods at night',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 28,
    chapter: 191,
    title: 'Bound for the Twins',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 29,
    chapter: 194,
    title: 'Pork for the feast',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 29,
    chapter: 196,
    title: 'Too late',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 22,
    chapter: 173,
    title: 'The Brotherhood’s prisoner',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 24,
    chapter: 178,
    title: 'The Cleganes’ crimes',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 25,
    chapter: 183,
    title: 'Against the flaming sword',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 27,
    chapter: 187,
    title: 'Lying in wait',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 28,
    chapter: 191,
    title: 'A ransom at the Twins',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 29,
    chapter: 196,
    title: 'Too late to go in',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 30,
    chapter: 196,
    title: 'Under a Frey banner',
  },
  {
    id: 'sandor-clegane',
    medium: 'books',
    episode: 24,
    chapter: 173,
    title: 'Caught by the Mad Huntsman',
  },
  {
    id: 'sandor-clegane',
    medium: 'books',
    episode: 25,
    chapter: 178,
    title: 'Trial by battle',
  },
  {
    id: 'sandor-clegane',
    medium: 'books',
    episode: 25,
    chapter: 183,
    title: 'Without his gold',
  },
  {
    id: 'sandor-clegane',
    medium: 'books',
    episode: 27,
    chapter: 187,
    title: 'The runaway wolf',
  },
  {
    id: 'sandor-clegane',
    medium: 'books',
    episode: 28,
    chapter: 191,
    title: 'Even a dog gets tired',
  },
  {
    id: 'sandor-clegane',
    medium: 'books',
    episode: 29,
    chapter: 194,
    title: 'The stolen wagon',
  },
  {
    id: 'sandor-clegane',
    medium: 'books',
    episode: 29,
    chapter: 196,
    title: 'Already dead',
  },
  {
    id: 'gendry',
    medium: 'show',
    episode: 22,
    chapter: 173,
    title: 'Double the price',
  },
  {
    id: 'gendry',
    medium: 'show',
    episode: 25,
    chapter: 183,
    title: 'A family',
  },
  {
    id: 'gendry',
    medium: 'show',
    episode: 26,
    chapter: 196,
    title: 'Sold for gold',
  },
  {
    id: 'gendry',
    medium: 'show',
    episode: 27,
    chapter: 196,
    title: 'A king’s blood',
  },
  {
    id: 'gendry',
    medium: 'show',
    episode: 28,
    chapter: 196,
    title: 'The leeches',
  },
  {
    id: 'gendry',
    medium: 'show',
    episode: 30,
    chapter: 196,
    title: 'A rowing boat',
  },
  {
    id: 'gendry',
    medium: 'books',
    episode: 22,
    chapter: 157,
    title: 'In the stable',
  },
  {
    id: 'gendry',
    medium: 'books',
    episode: 23,
    chapter: 166,
    title: 'Thoros’s sword',
  },
  {
    id: 'gendry',
    medium: 'books',
    episode: 24,
    chapter: 173,
    title: 'A daughter of the king',
  },
  {
    id: 'gendry',
    medium: 'books',
    episode: 25,
    chapter: 183,
    title: 'Ser Gendry',
  },
  {
    id: 'beric-dondarrion',
    medium: 'show',
    episode: 24,
    chapter: 178,
    title: 'The Brotherhood’s leader',
  },
  {
    id: 'beric-dondarrion',
    medium: 'show',
    episode: 25,
    chapter: 183,
    title: 'Six deaths',
  },
  {
    id: 'beric-dondarrion',
    medium: 'show',
    episode: 26,
    chapter: 187,
    title: 'A price for Gendry',
  },
  {
    id: 'beric-dondarrion',
    medium: 'show',
    episode: 27,
    chapter: 187,
    title: 'The ransom put off',
  },
  {
    id: 'beric-dondarrion',
    medium: 'books',
    episode: 24,
    chapter: 161,
    title: 'Harwin’s tale',
  },
  {
    id: 'beric-dondarrion',
    medium: 'books',
    episode: 25,
    chapter: 178,
    title: 'The burning sword',
  },
  {
    id: 'beric-dondarrion',
    medium: 'books',
    episode: 25,
    chapter: 183,
    title: 'Six returns',
  },
  {
    id: 'beric-dondarrion',
    medium: 'books',
    episode: 27,
    chapter: 187,
    title: 'Fire consumes',
  },
  {
    id: 'thoros-of-myr',
    medium: 'show',
    episode: 22,
    chapter: 173,
    title: 'The singing priest',
  },
  {
    id: 'thoros-of-myr',
    medium: 'show',
    episode: 23,
    chapter: 161,
    title: 'Not prisoners',
  },
  {
    id: 'thoros-of-myr',
    medium: 'show',
    episode: 25,
    chapter: 183,
    title: 'A lucky drunk',
  },
  {
    id: 'thoros-of-myr',
    medium: 'show',
    episode: 26,
    chapter: 187,
    title: 'Face to face with Melisandre',
  },
  {
    id: 'thoros-of-myr',
    medium: 'books',
    episode: 25,
    chapter: 178,
    title: 'No longer the false priest',
  },
  {
    id: 'thoros-of-myr',
    medium: 'books',
    episode: 25,
    chapter: 183,
    title: 'Brought back six times',
  },
  {
    id: 'thoros-of-myr',
    medium: 'books',
    episode: 27,
    chapter: 187,
    title: 'Visions in the flames',
  },
  {
    id: 'harwin',
    medium: 'books',
    episode: 22,
    chapter: 157,
    title: 'Her father’s man',
  },
  {
    id: 'harwin',
    medium: 'books',
    episode: 23,
    chapter: 161,
    title: 'Loyal to Lord Beric',
  },
  {
    id: 'harwin',
    medium: 'books',
    episode: 27,
    chapter: 187,
    title: 'Let it lie',
  },
  {
    id: 'hot-pie',
    medium: 'show',
    episode: 23,
    chapter: 161,
    title: 'Bread for the inn',
  },
  {
    id: 'hot-pie',
    medium: 'books',
    episode: 23,
    chapter: 161,
    title: 'Sharna’s baker',
  },
  {
    id: 'anguy',
    medium: 'books',
    episode: 22,
    chapter: 157,
    title: 'An archer on the road',
  },
  {
    id: 'anguy',
    medium: 'books',
    episode: 24,
    chapter: 173,
    title: 'The cages of Stoney Sept',
  },
  {
    id: 'anguy',
    medium: 'books',
    episode: 25,
    chapter: 183,
    title: 'On watch',
  },
  {
    id: 'tom-of-sevenstreams',
    medium: 'books',
    episode: 22,
    chapter: 157,
    title: 'The band’s singer',
  },
  {
    id: 'tom-of-sevenstreams',
    medium: 'books',
    episode: 23,
    chapter: 166,
    title: 'Songs along the way',
  },
  {
    id: 'tom-of-sevenstreams',
    medium: 'books',
    episode: 25,
    chapter: 178,
    title: 'The Lannisters’ dead',
  },
  {
    id: 'lem',
    medium: 'books',
    episode: 22,
    chapter: 157,
    title: 'A tankard in the face',
  },
  {
    id: 'lem',
    medium: 'books',
    episode: 23,
    chapter: 166,
    title: 'A crooked nose',
  },
  {
    id: 'lem',
    medium: 'books',
    episode: 25,
    chapter: 183,
    title: 'The Hound’s horse',
  },
  {
    id: 'jack-be-lucky',
    medium: 'books',
    episode: 22,
    chapter: 161,
    title: 'Jack’s horn',
  },
  {
    id: 'jack-be-lucky',
    medium: 'books',
    episode: 25,
    chapter: 183,
    title: 'The septon under the steps',
  },
  {
    id: 'greenbeard',
    medium: 'books',
    episode: 22,
    chapter: 166,
    title: 'The dwarf woman’s dreams',
  },
  {
    id: 'greenbeard',
    medium: 'books',
    episode: 25,
    chapter: 183,
    title: 'The Hound’s gold',
  },
  {
    id: 'mad-huntsman',
    medium: 'books',
    episode: 24,
    chapter: 173,
    title: 'A prisoner in chains',
  },
  {
    id: 'mad-huntsman',
    medium: 'books',
    episode: 25,
    chapter: 178,
    title: 'Before Lord Beric',
  },
  {
    id: 'edric-dayne',
    medium: 'books',
    episode: 27,
    chapter: 187,
    title: 'Another Ned',
  },
  {
    id: 'ghost-of-high-heart',
    medium: 'books',
    episode: 27,
    chapter: 187,
    title: 'Back at High Heart',
  },
  // Jaime, Brienne and Harrenhal (#1663).
  {
    id: 'qyburn',
    medium: 'show',
    episode: 21,
    chapter: 175,
    title: 'Alive among the dead',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 25,
    chapter: 175,
    title: 'Too bold for the Citadel',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 27,
    chapter: 188,
    title: 'Cutting open the living',
  },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 25,
    chapter: 175,
    title: 'Jaime’s stump',
  },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 27,
    chapter: 188,
    title: 'With the escort',
  },
  {
    id: 'steelshanks-walton',
    medium: 'books',
    episode: 27,
    chapter: 181,
    title: 'A soldier of iron loyalty',
  },
  {
    id: 'steelshanks-walton',
    medium: 'books',
    episode: 27,
    chapter: 188,
    title: 'Back to Harrenhal',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 22,
    chapter: 165,
    title: 'The fight on the bridge',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 23,
    chapter: 165,
    title: 'The sword hand',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 24,
    chapter: 175,
    title: 'Live for revenge',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 25,
    chapter: 181,
    title: 'My name is Jaime',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 26,
    chapter: 181,
    title: 'Supper with Roose Bolton',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 27,
    chapter: 188,
    title: 'Back for Brienne',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 30,
    chapter: 206,
    title: 'Back to the Red Keep',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 21,
    chapter: 145,
    title: 'The boulder',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 22,
    chapter: 155,
    title: 'The white cloak',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 22,
    chapter: 165,
    title: 'The fight in the brook',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 25,
    chapter: 175,
    title: 'A Lannister pays his debts',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 26,
    chapter: 181,
    title: 'The king’s wildfire',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 27,
    chapter: 188,
    title: 'I dreamed of you',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 22,
    chapter: 165,
    title: 'The duel on the bridge',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 23,
    chapter: 165,
    title: 'Her weight in sapphires',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 24,
    chapter: 175,
    title: 'Why he helped',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 25,
    chapter: 181,
    title: 'The bath at Harrenhal',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 26,
    chapter: 181,
    title: 'Held at Harrenhal',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 27,
    chapter: 188,
    title: 'The bear and the maiden',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 30,
    chapter: 206,
    title: 'Into King’s Landing',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 21,
    chapter: 145,
    title: 'The galley on the river',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 22,
    chapter: 155,
    title: 'The wrong road',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 22,
    chapter: 165,
    title: 'Stronger than Jaime',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 25,
    chapter: 175,
    title: 'Jaime’s shout',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 26,
    chapter: 181,
    title: 'Vargo’s prize',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 27,
    chapter: 188,
    title: 'The bear pit',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 22,
    chapter: 179,
    title: 'In command of Harrenhal',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 25,
    chapter: 175,
    title: 'News from the capital',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 26,
    chapter: 181,
    title: 'Jaime’s price',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 27,
    chapter: 188,
    title: 'Regards to Lord Tywin',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 29,
    chapter: 195,
    title: 'The Lannisters send their regards',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 30,
    chapter: 197,
    title: 'Warden of the North',
  },
  {
    id: 'roose-bolton',
    medium: 'books',
    episode: 25,
    chapter: 175,
    title: 'The maimed prisoner',
  },
  {
    id: 'roose-bolton',
    medium: 'books',
    episode: 26,
    chapter: 181,
    title: 'Her weight in silver',
  },
  {
    id: 'roose-bolton',
    medium: 'books',
    episode: 27,
    chapter: 188,
    title: 'For the Twins',
  },
  {
    id: 'vargo-hoat',
    medium: 'books',
    episode: 22,
    chapter: 165,
    title: 'Lord of Harrenhal',
  },
  {
    id: 'vargo-hoat',
    medium: 'books',
    episode: 26,
    chapter: 181,
    title: 'Two prizes',
  },
  {
    id: 'vargo-hoat',
    medium: 'books',
    episode: 27,
    chapter: 188,
    title: 'Vargo’s ear',
  },
  {
    id: 'rorge',
    medium: 'books',
    episode: 22,
    chapter: 165,
    title: 'Cleos’s surcoat',
  },
  {
    id: 'rorge',
    medium: 'books',
    episode: 25,
    chapter: 175,
    title: 'Who goes first',
  },
  {
    id: 'cleos-frey',
    medium: 'books',
    episode: 22,
    chapter: 165,
    title: 'The road to King’s Landing',
  },
  // Dragonstone (#1665).
  {
    id: 'axell-florent',
    medium: 'books',
    episode: 28,
    chapter: 180,
    title: 'The torch and the threat',
  },
  {
    id: 'alester-florent',
    medium: 'books',
    episode: 28,
    chapter: 180,
    title: 'A letter to Tywin',
  },
  {
    id: 'edric-storm',
    medium: 'books',
    episode: 28,
    chapter: 180,
    title: 'Three leeches',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 21,
    chapter: 154,
    title: 'Alone with the priestess',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 23,
    chapter: 169,
    title: 'Another son',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 25,
    chapter: 169,
    title: 'His wife and daughter',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 28,
    chapter: 180,
    title: 'Three usurpers',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 30,
    chapter: 207,
    title: 'The letter from the Wall',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 28,
    chapter: 180,
    title: 'The new Hand',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 21,
    chapter: 154,
    title: 'A knife for the priestess',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 25,
    chapter: 198,
    title: 'Lessons in a cell',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 28,
    chapter: 180,
    title: 'Free on his word',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 30,
    chapter: 207,
    title: 'A rowboat for Gendry',
  },
  {
    id: 'davos-seaworth',
    medium: 'books',
    episode: 21,
    chapter: 149,
    title: 'A rock in the bay',
  },
  {
    id: 'davos-seaworth',
    medium: 'books',
    episode: 25,
    chapter: 154,
    title: 'Arrested in the garden',
  },
  {
    id: 'davos-seaworth',
    medium: 'books',
    episode: 25,
    chapter: 169,
    title: 'A cellmate',
  },
  {
    id: 'davos-seaworth',
    medium: 'books',
    episode: 28,
    chapter: 180,
    title: 'Hand of the King',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 21,
    chapter: 154,
    title: 'On Davos’s head',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 23,
    chapter: 169,
    title: 'A king’s blood',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 26,
    chapter: 180,
    title: 'Two bags of gold',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 27,
    chapter: 180,
    title: 'Past the Red Keep',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 28,
    chapter: 180,
    title: 'A lamb and the leeches',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 30,
    chapter: 207,
    title: 'The true war',
  },
  {
    id: 'melisandre',
    medium: 'books',
    episode: 23,
    chapter: 169,
    title: 'Fire and ice',
  },
  {
    id: 'melisandre',
    medium: 'books',
    episode: 28,
    chapter: 180,
    title: 'The power in a king’s blood',
  },
  {
    id: 'salladhor-saan',
    medium: 'show',
    episode: 21,
    chapter: 154,
    title: 'Out of the sea',
  },
  {
    id: 'salladhor-saan',
    medium: 'books',
    episode: 21,
    chapter: 154,
    title: 'Lord of Blackwater Bay',
  },
  {
    id: 'selyse-baratheon',
    medium: 'show',
    episode: 25,
    chapter: 169,
    title: 'Three sons in jars',
  },
  {
    id: 'shireen-baratheon',
    medium: 'show',
    episode: 25,
    chapter: 198,
    title: 'A book for Davos',
  },
  {
    id: 'shireen-baratheon',
    medium: 'books',
    episode: 25,
    chapter: 154,
    title: 'Monsters and maidens',
  },
  // Bran’s road and Theon (#1666).
  {
    id: 'myranda',
    medium: 'show',
    episode: 27,
    chapter: 284,
    title: 'The heir to Pyke',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 22,
    chapter: 284,
    title: 'A rescuer in the dark',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 23,
    chapter: 284,
    title: 'Ride east',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 24,
    chapter: 284,
    title: 'Back to the cross',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 26,
    chapter: 284,
    title: 'A guessing game',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 27,
    chapter: 284,
    title: 'Mercy',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 30,
    chapter: 284,
    title: 'A new name',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 30,
    chapter: 284,
    title: 'Lord Bolton’s bastard',
  },
  {
    id: 'balon-greyjoy',
    medium: 'show',
    episode: 30,
    chapter: 298,
    title: 'A box from the Dreadfort',
  },
  {
    id: 'balon-greyjoy',
    medium: 'books',
    episode: 52,
    chapter: 189,
    title: 'A wind at Pyke',
  },
  {
    id: 'asha-greyjoy',
    medium: 'show',
    episode: 30,
    chapter: 298,
    title: 'Fifty killers',
  },
  {
    id: 'dagmer',
    medium: 'show',
    episode: 30,
    chapter: 344,
    title: 'Safe passage',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 22,
    chapter: 153,
    title: 'The boy from the dream',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 24,
    chapter: 168,
    title: 'Follow the raven',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 29,
    chapter: 184,
    title: 'The mill in the storm',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 30,
    chapter: 200,
    title: 'Through the Nightfort',
  },
  {
    id: 'bran-stark',
    medium: 'books',
    episode: 22,
    chapter: 153,
    title: 'To the crow',
  },
  {
    id: 'bran-stark',
    medium: 'books',
    episode: 24,
    chapter: 168,
    title: 'A man of the mountains',
  },
  {
    id: 'bran-stark',
    medium: 'books',
    episode: 29,
    chapter: 184,
    title: 'Queenscrown',
  },
  {
    id: 'jojen-reed',
    medium: 'show',
    episode: 22,
    chapter: 153,
    title: 'In Bran’s dream',
  },
  {
    id: 'jojen-reed',
    medium: 'show',
    episode: 24,
    chapter: 168,
    title: 'Up the tree',
  },
  {
    id: 'jojen-reed',
    medium: 'show',
    episode: 26,
    chapter: 168,
    title: 'The wrong side of the Wall',
  },
  {
    id: 'jojen-reed',
    medium: 'show',
    episode: 29,
    chapter: 184,
    title: 'The mill in the Gift',
  },
  {
    id: 'jojen-reed',
    medium: 'show',
    episode: 30,
    chapter: 200,
    title: 'Beyond the Wall',
  },
  {
    id: 'jojen-reed',
    medium: 'books',
    episode: 22,
    chapter: 153,
    title: 'No more to teach',
  },
  {
    id: 'meera-reed',
    medium: 'show',
    episode: 22,
    chapter: 153,
    title: 'A knife at her throat',
  },
  {
    id: 'meera-reed',
    medium: 'show',
    episode: 30,
    chapter: 200,
    title: 'Out of the well',
  },
  {
    id: 'meera-reed',
    medium: 'books',
    episode: 22,
    chapter: 153,
    title: 'Frogs and trout',
  },
  {
    id: 'meera-reed',
    medium: 'books',
    episode: 24,
    chapter: 168,
    title: 'The Knight of the Laughing Tree',
  },
  {
    id: 'osha',
    medium: 'show',
    episode: 22,
    chapter: 153,
    title: 'Strangers in the woods',
  },
  {
    id: 'osha',
    medium: 'show',
    episode: 27,
    chapter: 168,
    title: 'Nothing left for men',
  },
  {
    id: 'osha',
    medium: 'show',
    episode: 29,
    chapter: 184,
    title: 'To Last Hearth',
  },
  {
    id: 'rickon-stark',
    medium: 'show',
    episode: 29,
    chapter: 184,
    title: 'Farewell to Bran',
  },
  { id: 'hodor', medium: 'show', episode: 29, chapter: 184, title: 'Thunder' },
  {
    id: 'hodor',
    medium: 'show',
    episode: 30,
    chapter: 200,
    title: 'Through the Wall',
  },
  {
    id: 'hodor',
    medium: 'books',
    episode: 29,
    chapter: 184,
    title: 'Thunder over the lake',
  },
  {
    id: 'summer-direwolf',
    medium: 'show',
    episode: 29,
    chapter: 184,
    title: 'Wolves in the storm',
  },
  {
    id: 'summer-direwolf',
    medium: 'books',
    episode: 22,
    chapter: 153,
    title: 'The pack',
  },
  {
    id: 'shaggydog',
    medium: 'show',
    episode: 29,
    chapter: 184,
    title: 'With Rickon',
  },
]

/**
 * Each new character's first story, at its own gate in each medium it is
 * told in. A record one medium has opens its chronicle in that medium only.
 */
const FIRST: { chapter: number; episode: number; id: string }[] = [
  // Essos (#1659).
  { id: 'missandei', episode: 23, chapter: 171 },
  { id: 'kraznys-mo-nakloz', episode: 24, chapter: 171 },
  { id: 'grey-worm', episode: 25, chapter: 186 },
  { id: 'grazdan-mo-eraz', episode: 27, chapter: 186 },
  { id: 'mero', episode: 28, chapter: 186 },
  { id: 'daario-naharis', episode: 28, chapter: 186 },
  { id: 'prendahl-na-ghezn', episode: 28, chapter: 186 },
  // King’s Landing (#1660).
  { id: 'olenna-tyrell', episode: 22, chapter: 150 },
  { id: 'megga-tyrell', episode: 22, chapter: 150 },
  { id: 'alla-tyrell', episode: 22, chapter: 150 },
  { id: 'elinor-tyrell', episode: 22, chapter: 150 },
  { id: 'oberyn-martell', episode: 31, chapter: 182 },
  { id: 'ellaria-sand', episode: 32, chapter: 182 },
  // Robb’s war and the Riverlands (#1661).
  { id: 'jeyne-westerling', episode: 23, chapter: 158 },
  { id: 'rolph-spicer', episode: 23, chapter: 158 },
  { id: 'raynald-westerling', episode: 23, chapter: 158 },
  { id: 'willem-lannister', episode: 23, chapter: 164 },
  { id: 'martyn-lannister', episode: 23, chapter: 164 },
  { id: 'lothar-frey', episode: 60, chapter: 179 },
  { id: 'walder-rivers', episode: 60, chapter: 179 },
  { id: 'roslin-frey', episode: 26, chapter: 179 },
  { id: 'ryman-frey', episode: 29, chapter: 193 },
  { id: 'aegon-frey', episode: 29, chapter: 195 },
  // The Brotherhood Without Banners (#1662).
  { id: 'anguy', episode: 22, chapter: 157 },
  { id: 'tom-of-sevenstreams', episode: 22, chapter: 157 },
  { id: 'lem', episode: 22, chapter: 157 },
  { id: 'jack-be-lucky', episode: 22, chapter: 161 },
  { id: 'greenbeard', episode: 22, chapter: 166 },
  { id: 'mad-huntsman', episode: 24, chapter: 173 },
  { id: 'edric-dayne', episode: 27, chapter: 187 },
  { id: 'ghost-of-high-heart', episode: 27, chapter: 187 },
  // Jaime, Brienne and Harrenhal (#1663).
  { id: 'qyburn', episode: 21, chapter: 175 },
  { id: 'steelshanks-walton', episode: 27, chapter: 181 },
  // Dragonstone (#1665).
  { id: 'axell-florent', episode: 28, chapter: 180 },
  { id: 'alester-florent', episode: 28, chapter: 180 },
  { id: 'edric-storm', episode: 28, chapter: 180 },
  // Bran’s road and Theon (#1666).
  { id: 'myranda', episode: 27, chapter: 284 },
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

/** Every filed story, all three modules, in the table's shape. */
const ALL: Row[] = [
  ...rowsOf(season1Chronicles),
  ...rowsOf(season2Chronicles),
  ...rowsOf(season3Chronicles),
]

/** Every character's stories, from the three modules. */
const STORIES_BY_ID = new Map<string, Dated<Story>[]>(
  Object.entries({
    ...season1Chronicles,
    ...season2Chronicles,
    ...season3Chronicles,
  }),
)

/** The data's stories of the third stage. */
const FILED: Row[] = ALL.filter(
  (row) => !inStage(row, STAGE_2) && inStage(row, STAGE_3),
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

/** Every character with a story in the third stage. */
const OWNERS = [...new Set(STORIES.map(({ id }) => id))]

describe('the chronicles of the third stage', () => {
  it('files exactly the stories the table lists', () => {
    const filed = FILED.map((row) => lineOf(row)).toSorted(byString())
    const listed = STORIES.map((row) => lineOf(row)).toSorted(byString())

    expect(filed).toStrictEqual(listed)
  })

  it('files every new story on the character the archive holds', () => {
    for (const [id, stories] of Object.entries(season3Chronicles)) {
      const filed = archive.dossierOf(recordIn(archive, id))?.chronicle

      expect(filed, id).toStrictEqual(stories)
    }
  })

  it.each(FIRST)(
    'opens $id’s chronicle at episode $episode and chapter $chapter',
    ({ chapter, episode, id }) => {
      const owner = recordIn(archive, id)
      const first = archive.dossierOf(owner)?.chronicle?.[0]

      expect(first?.episode).toBe(episode)
      expect(first?.chapter).toBe(chapter)
      expect(owner.revealedAtEpisode).toBe(episode)
    },
  )

  it('stays inside the stage in each medium it is told in', () => {
    const shown = STORIES.filter(({ medium }) => medium !== 'books')
    const told = STORIES.filter(({ medium }) => medium !== 'show')

    expect(
      Math.max(...shown.map(({ episode }) => episode)),
    ).toBeLessThanOrEqual(STAGE_3.episode)
    expect(Math.max(...told.map(({ chapter }) => chapter))).toBeLessThanOrEqual(
      STAGE_3.chapter,
    )
  })
})

describe.each(LOCALES)('the chronicles of the third stage in %s', (locale) => {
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
    'keeps $id’s $medium story “$title” from the other medium',
    (row) => {
      const owner = recordIn(archive, row.id)
      const other =
        row.medium === 'show' ?
          ch(archive.series.chapterCeiling)
        : ep(archive.series.episodeCeiling)

      expect(at(owner, other)).not.toContain(titleIn(row, locale))
    },
  )

  it.each(FIRST)(
    'shows $id no story before the gate in either medium',
    ({ chapter, episode, id }) => {
      const owner = recordIn(archive, id)

      expect(at(owner, ep(episode - 1))).toStrictEqual([])
      expect(at(owner, ch(chapter - 1))).toStrictEqual([])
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
    expect(at(owner, ep(STAGE_3.episode))).toStrictEqual(
      shownBy(STAGE_3.episode),
    )
    expect(at(owner, ep(STAGE_3.episode + 1))).toStrictEqual(
      shownBy(STAGE_3.episode + 1),
    )
    expect(at(owner, ch(STAGE_3.chapter))).toStrictEqual(
      toldBy(STAGE_3.chapter),
    )
    expect(at(owner, ch(STAGE_3.chapter + 1))).toStrictEqual(
      toldBy(STAGE_3.chapter + 1),
    )
  })
})
