import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { season1Chronicles } from '~/data/series/game-of-thrones/records/season-1.chronicle'
import { season2Chronicles } from '~/data/series/game-of-thrones/records/season-2.chronicle'
import { season3Chronicles } from '~/data/series/game-of-thrones/records/season-3.chronicle'
import { season4Chronicles } from '~/data/series/game-of-thrones/records/season-4.chronicle'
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

/** The third stage's last episode and last site chapter (#1626). */
const STAGE_3: Stage = { episode: 30, chapter: 196 }

/** The fourth stage's last episode and last site chapter (#1739). */
const STAGE_4: Stage = { episode: 40, chapter: 225 }

/**
 * Every story of the fourth stage, written down independently of the data:
 * owner, medium, episode, site chapter and English title. The new cast's
 * stories are in `season-4.chronicle.ts`; a returning character's are in the
 * module that first filed them, `season-1.chronicle.ts` to
 * `season-3.chronicle.ts`. A story both media tell opens at both numbers, a
 * show story at its episode alone and a book story at its chapter alone, so
 * moving any entry, or changing its medium, fails here. Each cast group's
 * chronicle child adds its rows: King's Landing first (#1771).
 */
const STORIES: Row[] = [
  // King’s Landing (#1771).
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 31,
    chapter: 202,
    title: 'Waiting for Dorne',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 32,
    chapter: 204,
    title: 'The king’s cupbearer',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 33,
    chapter: 210,
    title: 'A loyal squire',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 34,
    chapter: 221,
    title: 'A visit from Jaime',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 36,
    chapter: 214,
    title: 'The trial',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 37,
    chapter: 210,
    title: 'A champion from Dorne',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 38,
    chapter: 214,
    title: 'A drink before the fight',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 40,
    chapter: 221,
    title: 'The Tower of the Hand',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 30,
    chapter: 197,
    title: 'Two wolf pelts',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 32,
    chapter: 203,
    title: 'The Lives of Four Kings',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 32,
    chapter: 204,
    title: 'Wine over his head',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 36,
    chapter: 210,
    title: 'Three judges',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 38,
    chapter: 214,
    title: 'Trial by battle',
  },
  {
    id: 'tyrion-lannister',
    medium: 'books',
    episode: 40,
    chapter: 221,
    title: 'The ladder',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 31,
    chapter: 206,
    title: 'A golden hand',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 32,
    chapter: 204,
    title: 'The king’s wedding',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 33,
    chapter: 206,
    title: 'In the Great Sept',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 35,
    chapter: 216,
    title: 'Tommen’s crowning',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 37,
    chapter: 210,
    title: 'The queen’s champion',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 40,
    chapter: 221,
    title: 'A match refused',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 30,
    chapter: 197,
    title: 'Two teeth',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 33,
    chapter: 206,
    title: 'The Mother’s altar',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 35,
    chapter: 216,
    title: 'Back to Casterly Rock',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'show',
    episode: 31,
    chapter: 211,
    title: 'The book of the Kingsguard',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'show',
    episode: 32,
    chapter: 204,
    title: 'Five kings',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'books',
    episode: 30,
    chapter: 197,
    title: 'A strong king',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'books',
    episode: 32,
    chapter: 203,
    title: 'The wedding gifts',
  },
  {
    id: 'joffrey-baratheon',
    medium: 'books',
    episode: 32,
    chapter: 204,
    title: 'The pigeon pie',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 33,
    chapter: 206,
    title: 'Lessons from his grandfather',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 35,
    chapter: 216,
    title: 'The new king',
  },
  {
    id: 'tommen-baratheon',
    medium: 'books',
    episode: 35,
    chapter: 216,
    title: 'The king’s papers',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 31,
    chapter: 206,
    title: 'Ice reforged',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 33,
    chapter: 210,
    title: 'The third judge',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 36,
    chapter: 214,
    title: 'A bounty on the Hound',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 38,
    chapter: 214,
    title: 'The will of the gods',
  },
  {
    id: 'tywin-lannister',
    medium: 'show',
    episode: 40,
    chapter: 221,
    title: 'A matter closed',
  },
  {
    id: 'tywin-lannister',
    medium: 'books',
    episode: 30,
    chapter: 197,
    title: 'Generous terms',
  },
  {
    id: 'tywin-lannister',
    medium: 'books',
    episode: 31,
    chapter: 206,
    title: 'Tywin’s plans',
  },
  {
    id: 'tywin-lannister',
    medium: 'books',
    episode: 35,
    chapter: 216,
    title: 'Dorne and Stannis',
  },
  {
    id: 'tywin-lannister',
    medium: 'books',
    episode: 40,
    chapter: 221,
    title: 'What became of Tysha',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 36,
    chapter: 210,
    title: 'Take the black',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 32,
    chapter: 202,
    title: 'No more protection',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 36,
    chapter: 210,
    title: 'A witness for the crown',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 40,
    chapter: 221,
    title: 'The galley',
  },
  {
    id: 'varys',
    medium: 'books',
    episode: 40,
    chapter: 221,
    title: 'The fourth level',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 40,
    chapter: 221,
    title: 'Manticore venom',
  },
  {
    id: 'pycelle',
    medium: 'books',
    episode: 38,
    chapter: 216,
    title: 'Screams from the solar',
  },
  {
    id: 'shae',
    medium: 'show',
    episode: 31,
    chapter: 202,
    title: 'Diamonds and a ship',
  },
  {
    id: 'shae',
    medium: 'show',
    episode: 32,
    chapter: 202,
    title: 'A ship for Pentos',
  },
  {
    id: 'shae',
    medium: 'show',
    episode: 36,
    chapter: 214,
    title: 'The testimony',
  },
  {
    id: 'shae',
    medium: 'show',
    episode: 40,
    chapter: 221,
    title: 'In the Hand’s bed',
  },
  {
    id: 'shae',
    medium: 'books',
    episode: 36,
    chapter: 214,
    title: 'The last witness',
  },
  {
    id: 'shae',
    medium: 'books',
    episode: 40,
    chapter: 221,
    title: 'The chain of office',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 32,
    chapter: 202,
    title: 'The sparring partner',
  },
  {
    id: 'bronn',
    medium: 'show',
    episode: 37,
    chapter: 210,
    title: 'Betrothed',
  },
  {
    id: 'bronn',
    medium: 'books',
    episode: 37,
    chapter: 210,
    title: 'A lord’s match',
  },
  {
    id: 'lollys-stokeworth',
    medium: 'books',
    episode: 37,
    chapter: 210,
    title: 'A husband for Lollys',
  },
  {
    id: 'loras-tyrell',
    medium: 'books',
    episode: 35,
    chapter: 216,
    title: 'The charge against Brienne',
  },
  {
    id: 'dontos-hollard',
    medium: 'show',
    episode: 33,
    chapter: 205,
    title: 'The necklace',
  },
  {
    id: 'dontos-hollard',
    medium: 'books',
    episode: 33,
    chapter: 205,
    title: 'Ten thousand dragons',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 31,
    chapter: 206,
    title: 'The truth about Renly',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 32,
    chapter: 204,
    title: 'The wedding feast',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 34,
    chapter: 216,
    title: 'In Tommen’s chambers',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 32,
    chapter: 204,
    title: 'The bride',
  },
  {
    id: 'mace-tyrell',
    medium: 'show',
    episode: 36,
    chapter: 210,
    title: 'The golden chalice',
  },
  {
    id: 'mace-tyrell',
    medium: 'books',
    episode: 36,
    chapter: 214,
    title: 'The judge’s question',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 34,
    chapter: 216,
    title: 'Leaving for Highgarden',
  },
  {
    id: 'olenna-tyrell',
    medium: 'books',
    episode: 32,
    chapter: 204,
    title: 'The royal wedding',
  },
  {
    id: 'taena-merryweather',
    medium: 'books',
    episode: 36,
    chapter: 210,
    title: 'The queen’s witness',
  },
  // The Eyrie (#1773).
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 31,
    chapter: 202,
    title: 'Grief in the garden',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 32,
    chapter: 204,
    title: 'Away from the feast',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 33,
    chapter: 205,
    title: 'A ship off the coast',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 34,
    chapter: 205,
    title: 'Questions on the ship',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 35,
    chapter: 212,
    title: 'Lemon cakes',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 37,
    chapter: 224,
    title: 'Winterfell in the snow',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 38,
    chapter: 236,
    title: 'Before the lords of the Vale',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 32,
    chapter: 203,
    title: 'Gifts for the king',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 32,
    chapter: 204,
    title: 'The feast in the ballroom',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 33,
    chapter: 205,
    title: 'Down to the river',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 35,
    chapter: 212,
    title: 'Taken to the Vale',
  },
  {
    id: 'sansa-stark',
    medium: 'books',
    episode: 37,
    chapter: 224,
    title: 'The snow castle',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 34,
    chapter: 205,
    title: 'A fee unpaid',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 35,
    chapter: 212,
    title: 'The wedding at the Eyrie',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 37,
    chapter: 224,
    title: 'A kiss in the snow',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 38,
    chapter: 236,
    title: 'The lords’ questions',
  },
  {
    id: 'petyr-baelish',
    medium: 'books',
    episode: 33,
    chapter: 205,
    title: 'No motive',
  },
  {
    id: 'petyr-baelish',
    medium: 'books',
    episode: 35,
    chapter: 212,
    title: 'A wedding at the tower',
  },
  {
    id: 'petyr-baelish',
    medium: 'books',
    episode: 37,
    chapter: 224,
    title: 'Snow at the Eyrie',
  },
  {
    id: 'lysa-arryn',
    medium: 'show',
    episode: 35,
    chapter: 212,
    title: 'Lysa’s wedding',
  },
  {
    id: 'lysa-arryn',
    medium: 'show',
    episode: 37,
    chapter: 224,
    title: 'Jealousy',
  },
  {
    id: 'lysa-arryn',
    medium: 'books',
    episode: 35,
    chapter: 212,
    title: 'Not at the Eyrie',
  },
  {
    id: 'lysa-arryn',
    medium: 'books',
    episode: 37,
    chapter: 224,
    title: 'A jealous wife',
  },
  {
    id: 'robin-arryn',
    medium: 'show',
    episode: 35,
    chapter: 212,
    title: 'A cousin at the Eyrie',
  },
  {
    id: 'robin-arryn',
    medium: 'show',
    episode: 37,
    chapter: 224,
    title: 'The slap',
  },
  {
    id: 'robin-arryn',
    medium: 'books',
    episode: 37,
    chapter: 224,
    title: 'The doll',
  },
  {
    id: 'marillion',
    medium: 'books',
    episode: 35,
    chapter: 212,
    title: 'A drunken night',
  },
  {
    id: 'marillion',
    medium: 'books',
    episode: 37,
    chapter: 224,
    title: 'The singer at the Eyrie',
  },
  {
    id: 'yohn-royce',
    medium: 'show',
    episode: 38,
    chapter: 236,
    title: 'The inquiry',
  },
  {
    id: 'anya-waynwood',
    medium: 'show',
    episode: 38,
    chapter: 236,
    title: 'Lady Waynwood’s questions',
  },
  {
    id: 'oswell-kettleblack',
    medium: 'books',
    episode: 35,
    chapter: 212,
    title: 'The oarsman',
  },
  // Dorne’s visitors (#1772).
  {
    id: 'oberyn-martell',
    medium: 'show',
    episode: 31,
    chapter: 182,
    title: 'A brothel before dawn',
  },
  {
    id: 'oberyn-martell',
    medium: 'show',
    episode: 32,
    chapter: 204,
    title: 'A daughter in Dorne',
  },
  {
    id: 'oberyn-martell',
    medium: 'show',
    episode: 33,
    chapter: 210,
    title: 'Tywin needs Dorne',
  },
  {
    id: 'oberyn-martell',
    medium: 'show',
    episode: 35,
    chapter: 216,
    title: 'A ship for Myrcella',
  },
  {
    id: 'oberyn-martell',
    medium: 'show',
    episode: 36,
    chapter: 214,
    title: 'A seat on the council',
  },
  {
    id: 'oberyn-martell',
    medium: 'show',
    episode: 37,
    chapter: 210,
    title: 'An offer in the cells',
  },
  {
    id: 'oberyn-martell',
    medium: 'show',
    episode: 38,
    chapter: 214,
    title: 'The trial by combat',
  },
  {
    id: 'oberyn-martell',
    medium: 'books',
    episode: 31,
    chapter: 197,
    title: 'Three hundred Dornishmen',
  },
  {
    id: 'oberyn-martell',
    medium: 'books',
    episode: 37,
    chapter: 210,
    title: 'A judge in the cell',
  },
  {
    id: 'oberyn-martell',
    medium: 'books',
    episode: 38,
    chapter: 214,
    title: 'In the outer yard',
  },
  {
    id: 'ellaria-sand',
    medium: 'show',
    episode: 32,
    chapter: 204,
    title: 'A Sand at the wedding',
  },
  {
    id: 'ellaria-sand',
    medium: 'show',
    episode: 38,
    chapter: 214,
    title: 'Watching the fight',
  },
  {
    id: 'ellaria-sand',
    medium: 'books',
    episode: 32,
    chapter: 204,
    title: 'A place of honour',
  },
  {
    id: 'ellaria-sand',
    medium: 'books',
    episode: 38,
    chapter: 214,
    title: 'The day of the combat',
  },
  {
    id: 'gregor-clegane',
    medium: 'show',
    episode: 37,
    chapter: 210,
    title: 'Cersei’s champion',
  },
  {
    id: 'gregor-clegane',
    medium: 'show',
    episode: 38,
    chapter: 214,
    title: 'Heavy armour',
  },
  {
    id: 'gregor-clegane',
    medium: 'show',
    episode: 40,
    chapter: 233,
    title: 'Qyburn’s offer',
  },
  {
    id: 'gregor-clegane',
    medium: 'books',
    episode: 31,
    chapter: 197,
    title: 'Kept out of sight',
  },
  {
    id: 'gregor-clegane',
    medium: 'books',
    episode: 31,
    chapter: 206,
    title: 'Sport at Harrenhal',
  },
  {
    id: 'gregor-clegane',
    medium: 'books',
    episode: 38,
    chapter: 214,
    title: 'With his bare hands',
  },
  {
    id: 'gregor-clegane',
    medium: 'books',
    episode: 38,
    chapter: 216,
    title: 'Screams in the Red Keep',
  },
  // Brienne, Pod and Jaime’s road (#1775).
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 31,
    chapter: 206,
    title: 'No longer a Lannister',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 32,
    chapter: 204,
    title: 'Left-handed',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 33,
    chapter: 206,
    title: 'Jaime refuses to kill Tyrion',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 34,
    chapter: 221,
    title: 'A sword for Brienne',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 36,
    chapter: 214,
    title: 'The deal',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 37,
    chapter: 210,
    title: 'Back in the cell',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 40,
    chapter: 221,
    title: 'Cersei’s choice',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 32,
    chapter: 211,
    title: 'The White Book',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 33,
    chapter: 206,
    title: 'The castle sept',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 35,
    chapter: 216,
    title: 'The new sword',
  },
  {
    id: 'jaime-lannister',
    medium: 'books',
    episode: 40,
    chapter: 221,
    title: 'The black cells',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 31,
    chapter: 206,
    title: 'A word with Margaery',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 32,
    chapter: 204,
    title: 'Cersei’s question',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 34,
    chapter: 216,
    title: 'Oathkeeper',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 35,
    chapter: 240,
    title: 'The road north',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 37,
    chapter: 257,
    title: 'A pie at the inn',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 40,
    chapter: 268,
    title: 'On the road to the Bloody Gate',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 31,
    chapter: 206,
    title: 'Accused at the Red Keep',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'books',
    episode: 35,
    chapter: 216,
    title: 'Out of the tower',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 33,
    chapter: 210,
    title: 'A knighthood refused',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 34,
    chapter: 216,
    title: 'Brienne’s squire',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 35,
    chapter: 240,
    title: 'More than wine',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 37,
    chapter: 257,
    title: 'The way to the Eyrie',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 40,
    chapter: 268,
    title: 'A face Pod knows',
  },
  {
    id: 'podrick-payne',
    medium: 'books',
    episode: 38,
    chapter: 214,
    title: 'Pod hesitates',
  },
  {
    id: 'hot-pie',
    medium: 'show',
    episode: 37,
    chapter: 257,
    title: 'A loaf like a wolf',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 31,
    chapter: 206,
    title: 'Qyburn’s fitting',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 40,
    chapter: 233,
    title: 'Less orthodox means',
  },
  {
    id: 'steelshanks-walton',
    medium: 'books',
    episode: 31,
    chapter: 206,
    title: 'The promised gold',
  },
  {
    id: 'steelshanks-walton',
    medium: 'books',
    episode: 35,
    chapter: 216,
    title: 'A girl for the north',
  },
  // Arya and the Hound (#1774).
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 31,
    chapter: 218,
    title: 'The tavern',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 33,
    chapter: 209,
    title: 'Father and daughter',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 35,
    chapter: 209,
    title: 'The list',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 37,
    chapter: 218,
    title: 'A ransacked village',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 38,
    chapter: 260,
    title: 'The Bloody Gate',
  },
  {
    id: 'arya-stark',
    medium: 'show',
    episode: 40,
    chapter: 218,
    title: 'The iron coin',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 37,
    chapter: 209,
    title: 'Toward the mountains',
  },
  {
    id: 'arya-stark',
    medium: 'books',
    episode: 40,
    chapter: 218,
    title: 'Passage to Braavos',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 31,
    chapter: 218,
    title: 'The king’s colours',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 33,
    chapter: 209,
    title: 'The farmer’s silver',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 35,
    chapter: 209,
    title: 'The last name',
  },
  // The farmer's daughter (#2605).
  {
    id: 'sally',
    medium: 'show',
    episode: 33,
    chapter: 344,
    title: 'Rabbit stew',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 37,
    chapter: 218,
    title: 'The bite',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 38,
    chapter: 260,
    title: 'A flea bite',
  },
  {
    id: 'sandor-clegane',
    medium: 'show',
    episode: 40,
    chapter: 218,
    title: 'An oath to Lady Catelyn',
  },
  {
    id: 'sandor-clegane',
    medium: 'books',
    episode: 37,
    chapter: 209,
    title: 'The mountain clans',
  },
  {
    id: 'sandor-clegane',
    medium: 'books',
    episode: 40,
    chapter: 218,
    title: 'The Mountain’s men',
  },
  {
    id: 'lommy',
    medium: 'show',
    episode: 31,
    chapter: 218,
    title: 'Gendry’s helm',
  },
  {
    id: 'polliver',
    medium: 'show',
    episode: 31,
    chapter: 218,
    title: 'Killed like Lommy',
  },
  {
    id: 'polliver',
    medium: 'books',
    episode: 31,
    chapter: 218,
    title: 'At the crossroads inn',
  },
  {
    id: 'tickler',
    medium: 'books',
    episode: 31,
    chapter: 218,
    title: 'News of the realm',
  },
  // Essos and Meereen (#1778).
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 31,
    chapter: 201,
    title: 'A child at every mile',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 33,
    chapter: 201,
    title: 'Broken chains',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 34,
    chapter: 201,
    title: 'The Great Pyramid',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 35,
    chapter: 288,
    title: 'Staying in Meereen',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 36,
    chapter: 274,
    title: 'Petitions',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 37,
    chapter: 308,
    title: 'A choice for the masters',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 38,
    chapter: 215,
    title: 'Sold secrets',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 40,
    chapter: 283,
    title: 'The catacombs',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'The siege of Meereen',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 38,
    chapter: 215,
    title: 'The envoy from Astapor',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 31,
    chapter: 201,
    title: 'Never tamed',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 35,
    chapter: 288,
    title: 'Seven kingdoms',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 37,
    chapter: 308,
    title: 'An envoy to Yunkai',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 38,
    chapter: 215,
    title: 'The Hand’s seal',
  },
  {
    id: 'jorah-mormont',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'In the pavilion',
  },
  {
    id: 'jorah-mormont',
    medium: 'books',
    episode: 38,
    chapter: 215,
    title: 'Before the queen',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 34,
    chapter: 201,
    title: 'Mercy or justice',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 35,
    chapter: 288,
    title: 'Ten thousand men',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 38,
    chapter: 215,
    title: 'A scroll from a boy',
  },
  {
    id: 'barristan-selmy',
    medium: 'show',
    episode: 40,
    chapter: 283,
    title: 'Contracts',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'A sword for the queen',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 38,
    chapter: 215,
    title: 'Back from the sewers',
  },
  {
    id: 'arstan-whitebeard',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'The squire’s staff',
  },
  {
    id: 'strong-belwas',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'Before the gates',
  },
  {
    id: 'oznak-zo-pahl',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'The hero of Meereen',
  },
  {
    id: 'mero',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'Outside Meereen',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 33,
    chapter: 201,
    title: 'Insults in Valyrian',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 34,
    chapter: 201,
    title: 'Lessons in the Common Tongue',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 38,
    chapter: 215,
    title: 'By the river',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 40,
    chapter: 283,
    title: 'A goatherd in the throne room',
  },
  {
    id: 'missandei',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'A visit to the camps',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 31,
    chapter: 201,
    title: 'Balanced swords',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 34,
    chapter: 201,
    title: 'Through the sewers',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 38,
    chapter: 215,
    title: 'Precious',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 40,
    chapter: 283,
    title: 'Over the Black Cliffs',
  },
  {
    id: 'grey-worm',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'Boiling oil',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 31,
    chapter: 201,
    title: 'A lesson in botany',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 33,
    chapter: 201,
    title: 'A champion on foot',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 35,
    chapter: 288,
    title: 'Ninety-three ships',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 37,
    chapter: 308,
    title: 'War and women',
  },
  {
    id: 'daario-naharis',
    medium: 'books',
    episode: 33,
    chapter: 201,
    title: 'Blue eyes',
  },
  {
    id: 'daario-naharis',
    medium: 'books',
    episode: 38,
    chapter: 215,
    title: 'A tenth of every sale',
  },
  {
    id: 'drogon',
    medium: 'show',
    episode: 40,
    chapter: 283,
    title: 'The black dragon',
  },
  // The Wall and beyond (#1776).
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 31,
    chapter: 213,
    title: 'Before five brothers',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 35,
    chapter: 276,
    title: 'The raid on Craster’s Keep',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 39,
    chapter: 208,
    title: 'The night of the attack',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 40,
    chapter: 220,
    title: 'A drink in Mance’s tent',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 39,
    chapter: 199,
    title: 'The stair',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 39,
    chapter: 213,
    title: 'The ice cell',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 40,
    chapter: 217,
    title: 'Sent to Mance',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 42,
    chapter: 223,
    title: 'The choosing',
  },
  // Othell's show gate, where the show first names him (#2514).
  {
    id: 'othell-yarwyck',
    medium: 'show',
    episode: 37,
    chapter: 223,
    title: 'The tunnel',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 33,
    chapter: 199,
    title: 'A room in Mole’s Town',
  },
  {
    id: 'samwell-tarly',
    medium: 'show',
    episode: 39,
    chapter: 208,
    title: 'Gilly at the gate',
  },
  {
    id: 'samwell-tarly',
    medium: 'books',
    episode: 30,
    chapter: 200,
    title: 'The Black Gate',
  },
  {
    id: 'samwell-tarly',
    medium: 'books',
    episode: 40,
    chapter: 222,
    title: 'Two candidates',
  },
  {
    id: 'gilly',
    medium: 'show',
    episode: 38,
    chapter: 199,
    title: 'The sack of Mole’s Town',
  },
  {
    id: 'gilly',
    medium: 'show',
    episode: 39,
    chapter: 208,
    title: 'Back to Sam',
  },
  {
    id: 'gilly',
    medium: 'books',
    episode: 40,
    chapter: 219,
    title: 'Two boys',
  },
  {
    id: 'ygritte',
    medium: 'show',
    episode: 38,
    chapter: 199,
    title: 'Ygritte spares Gilly',
  },
  {
    id: 'ygritte',
    medium: 'show',
    episode: 39,
    chapter: 199,
    title: 'An arrow ready',
  },
  {
    id: 'ygritte',
    medium: 'books',
    episode: 39,
    chapter: 199,
    title: 'Fire on the stair',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 33,
    chapter: 199,
    title: 'The Thenns',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 39,
    chapter: 208,
    title: 'On the catwalks',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 40,
    chapter: 220,
    title: 'The real north',
  },
  {
    id: 'tormund',
    medium: 'books',
    episode: 40,
    chapter: 217,
    title: 'Three lines of spears',
  },
  {
    id: 'mance-rayder',
    medium: 'show',
    episode: 40,
    chapter: 217,
    title: 'Terms for the Watch',
  },
  {
    id: 'mance-rayder',
    medium: 'books',
    episode: 40,
    chapter: 217,
    title: 'The Horn of Winter',
  },
  {
    id: 'styr',
    medium: 'books',
    episode: 39,
    chapter: 199,
    title: 'The lower stair',
  },
  {
    id: 'dalla',
    medium: 'books',
    episode: 40,
    chapter: 219,
    title: 'Mance’s son',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 32,
    chapter: 276,
    title: 'A face in the weirwood',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 34,
    chapter: 276,
    title: 'Prisoners at Craster’s Keep',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 35,
    chapter: 276,
    title: 'So close to Jon',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 40,
    chapter: 285,
    title: 'The cave beneath the tree',
  },
  {
    id: 'bran-stark',
    medium: 'books',
    episode: 30,
    chapter: 200,
    title: 'Footsteps in the well',
  },
  {
    id: 'hodor',
    medium: 'show',
    episode: 35,
    chapter: 276,
    title: 'A man in the hut',
  },
  {
    id: 'jojen-reed',
    medium: 'show',
    episode: 40,
    chapter: 344,
    title: 'Beneath the heart tree',
  },
  {
    id: 'meera-reed',
    medium: 'show',
    episode: 40,
    chapter: 344,
    title: 'The girl at the cave',
  },
  {
    id: 'alliser-thorne',
    medium: 'show',
    episode: 39,
    chapter: 208,
    title: 'Down into the courtyard',
  },
  {
    id: 'janos-slynt',
    medium: 'show',
    episode: 39,
    chapter: 208,
    title: 'In the storeroom',
  },
  {
    id: 'janos-slynt',
    medium: 'books',
    episode: 39,
    chapter: 213,
    title: 'The charge against Jon',
  },
  {
    id: 'aemon',
    medium: 'show',
    episode: 40,
    chapter: 220,
    title: 'The pyre in the courtyard',
  },
  {
    id: 'grenn',
    medium: 'show',
    episode: 39,
    chapter: 199,
    title: 'The inner gate',
  },
  {
    id: 'pypar',
    medium: 'show',
    episode: 39,
    chapter: 199,
    title: 'A crossbow at the gate',
  },
  {
    id: 'eddison-tollett',
    medium: 'show',
    episode: 39,
    chapter: 208,
    title: 'The scythe',
  },
  {
    id: 'donal-noye',
    medium: 'books',
    episode: 39,
    chapter: 208,
    title: 'The gate tunnel',
  },
  {
    id: 'rast',
    medium: 'show',
    episode: 35,
    chapter: 276,
    title: 'The beast’s cage',
  },
  {
    id: 'rast',
    medium: 'books',
    episode: 35,
    chapter: 199,
    title: 'Left at Castle Black',
  },
  {
    id: 'ghost-direwolf',
    medium: 'show',
    episode: 35,
    chapter: 223,
    title: 'Out of the cage',
  },
  {
    id: 'karl-tanner',
    medium: 'show',
    episode: 34,
    chapter: 276,
    title: 'Mormont’s skull',
  },
  {
    id: 'karl-tanner',
    medium: 'show',
    episode: 35,
    chapter: 276,
    title: 'The fight at the keep',
  },
  {
    id: 'coldhands',
    medium: 'books',
    episode: 30,
    chapter: 200,
    title: 'The rider in black',
  },
  {
    id: 'cotter-pyke',
    medium: 'books',
    episode: 40,
    chapter: 222,
    title: 'The commander of Eastwatch',
  },
  {
    id: 'three-eyed-crow',
    medium: 'show',
    episode: 40,
    chapter: 306,
    title: 'Among the roots',
  },
  {
    id: 'mag-the-mighty',
    medium: 'books',
    episode: 40,
    chapter: 208,
    title: 'The gate of Castle Black',
  },
  {
    id: 'mag-the-mighty',
    medium: 'show',
    episode: 40,
    chapter: 217,
    title: 'King of the giants',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 33,
    chapter: 207,
    title: 'Time running out',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 36,
    chapter: 281,
    title: 'The Iron Bank',
  },
  {
    id: 'stannis-baratheon',
    medium: 'show',
    episode: 40,
    chapter: 220,
    title: 'The charge beyond the Wall',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 33,
    chapter: 207,
    title: 'Edric’s ship',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 40,
    chapter: 220,
    title: 'An offer for Jon',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 36,
    chapter: 281,
    title: 'Gold from Braavos',
  },
  {
    id: 'davos-seaworth',
    medium: 'books',
    episode: 33,
    chapter: 207,
    title: 'A letter read aloud',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 32,
    chapter: 207,
    title: 'Fires on the beach',
  },
  {
    id: 'melisandre',
    medium: 'books',
    episode: 40,
    chapter: 220,
    title: 'Before the king',
  },
  // The Dreadfort (#1777).
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 32,
    chapter: 284,
    title: 'The razor',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 36,
    chapter: 292,
    title: 'In the kennels',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 38,
    chapter: 292,
    title: 'Prince Theon',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 32,
    chapter: 292,
    title: 'A valuable hostage',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 38,
    chapter: 292,
    title: 'Larger than the other kingdoms',
  },
  {
    id: 'roose-bolton',
    medium: 'books',
    episode: 38,
    chapter: 216,
    title: 'A girl for the Dreadfort',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 32,
    chapter: 284,
    title: 'Roose comes home',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 36,
    chapter: 292,
    title: 'A bath for Reek',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 38,
    chapter: 292,
    title: 'The Greyjoy banner',
  },
  {
    id: 'ramsay-snow',
    medium: 'books',
    episode: 38,
    chapter: 216,
    title: 'Signed by the king',
  },
  {
    id: 'asha-greyjoy',
    medium: 'show',
    episode: 36,
    chapter: 298,
    title: 'Over the walls',
  },
  {
    id: 'myranda',
    medium: 'show',
    episode: 32,
    chapter: 284,
    title: 'The hunt',
  },
  {
    id: 'myranda',
    medium: 'show',
    episode: 36,
    chapter: 292,
    title: 'A night at the Dreadfort',
  },
  // Changes of returning characters left untold (#2083).
  {
    id: 'val',
    medium: 'books',
    episode: 40,
    chapter: 219,
    title: 'A prisoner with the baby',
  },
  {
    id: 'lord-of-bones',
    medium: 'books',
    episode: 39,
    chapter: 213,
    title: 'A witness against Jon',
  },
  {
    id: 'catelyn-stark',
    medium: 'books',
    episode: 30,
    chapter: 225,
    title: 'A nod among the outlaws',
  },
  {
    id: 'edmure-tully',
    medium: 'books',
    episode: 30,
    chapter: 197,
    title: 'A fine fat trout',
  },
  {
    id: 'grey-wind',
    medium: 'books',
    episode: 29,
    chapter: 198,
    title: 'A crown on the wolf’s head',
  },
]

/**
 * Each new character's first story, at its own gate in each medium it is
 * told in. A record one medium has opens its chronicle in that medium only.
 */
const FIRST: { chapter: number; episode: number; id: string }[] = [
  // King’s Landing (#1771).
  { id: 'taena-merryweather', episode: 36, chapter: 210 },
  // The Eyrie (#1773).
  { id: 'oswell-kettleblack', episode: 35, chapter: 212 },
  // Arya and the Hound (#2605).
  { id: 'sally', episode: 33, chapter: 344 },
  // Essos and Meereen (#1778).
  { id: 'oznak-zo-pahl', episode: 33, chapter: 201 },
  // The Wall and beyond (#1776).
  { id: 'coldhands', episode: 30, chapter: 200 },
  { id: 'karl-tanner', episode: 34, chapter: 276 },
  { id: 'cotter-pyke', episode: 40, chapter: 222 },
  { id: 'three-eyed-crow', episode: 40, chapter: 306 },
  { id: 'mag-the-mighty', episode: 40, chapter: 208 },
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

/** Every filed story, all four modules, in the table's shape. */
const ALL: Row[] = [
  ...rowsOf(season1Chronicles),
  ...rowsOf(season2Chronicles),
  ...rowsOf(season3Chronicles),
  ...rowsOf(season4Chronicles),
]

/** Every character's stories, from the four modules. */
const STORIES_BY_ID = new Map<string, Dated<Story>[]>(
  Object.entries({
    ...season1Chronicles,
    ...season2Chronicles,
    ...season3Chronicles,
    ...season4Chronicles,
  }),
)

/** The data's stories of the fourth stage. */
const FILED: Row[] = ALL.filter(
  (row) => !inStage(row, STAGE_3) && inStage(row, STAGE_4),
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

/** Every character with a story in the fourth stage. */
const OWNERS = [...new Set(STORIES.map(({ id }) => id))]

describe('the chronicles of the fourth stage', () => {
  it('files exactly the stories the table lists', () => {
    const filed = FILED.map((row) => lineOf(row)).toSorted(byString())
    const listed = STORIES.map((row) => lineOf(row)).toSorted(byString())

    expect(filed).toStrictEqual(listed)
  })

  it('files every new story on the character the archive holds', () => {
    for (const [id, stories] of Object.entries(season4Chronicles)) {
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
    ).toBeLessThanOrEqual(STAGE_4.episode)
    expect(Math.max(...told.map(({ chapter }) => chapter))).toBeLessThanOrEqual(
      STAGE_4.chapter,
    )
  })
})

describe.each(LOCALES)('the chronicles of the fourth stage in %s', (locale) => {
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
    expect(at(owner, ep(STAGE_4.episode))).toStrictEqual(
      shownBy(STAGE_4.episode),
    )
    expect(at(owner, ep(STAGE_4.episode + 1))).toStrictEqual(
      shownBy(STAGE_4.episode + 1),
    )
    expect(at(owner, ch(STAGE_4.chapter))).toStrictEqual(
      toldBy(STAGE_4.chapter),
    )
    expect(at(owner, ch(STAGE_4.chapter + 1))).toStrictEqual(
      toldBy(STAGE_4.chapter + 1),
    )
  })
})
