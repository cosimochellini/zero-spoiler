import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { season1Chronicles } from '~/data/series/game-of-thrones/records/season-1.chronicle'
import { season2Chronicles } from '~/data/series/game-of-thrones/records/season-2.chronicle'
import { season3Chronicles } from '~/data/series/game-of-thrones/records/season-3.chronicle'
import { season4Chronicles } from '~/data/series/game-of-thrones/records/season-4.chronicle'
import { season5Chronicles } from '~/data/series/game-of-thrones/records/season-5.chronicle'
import { season6Chronicles } from '~/data/series/game-of-thrones/records/season-6.chronicle'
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

/** The fifth stage's last episode and last site chapter (#1834). */
const STAGE_5: Stage = { episode: 50, chapter: 271 }

/** The sixth stage's last episode and last site chapter (#1937). */
const STAGE_6: Stage = { episode: 60, chapter: 344 }

/**
 * Every story of the sixth stage, written down independently of the data:
 * owner, medium, episode, site chapter and English title. The new cast's
 * stories are in `season-6.chronicle.ts`; a returning character's are in the
 * module that first filed them, `season-1.chronicle.ts` to
 * `season-5.chronicle.ts`. A story both media tell opens at both numbers, a
 * show story at its episode alone and a book story at its chapter alone, so
 * moving any entry, or changing its medium, fails here. Each cast group's
 * chronicle child adds its rows: King's Landing first (#1972).
 */
const STORIES: Row[] = [
  // King’s Landing (#1972).
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'A ship from Dorne',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'Kept from the funeral',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Little birds',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The High Sparrow’s secret',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'Go to Riverrun',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'No friends left',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'Seven septons',
  },
  {
    id: 'cersei-lannister',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Queen of the Seven Kingdoms',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 56,
    chapter: 326,
    title: 'A partial confession',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'Naked through the city',
  },
  {
    id: 'cersei-lannister',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Supper with her uncle',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Home with Myrcella',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'A threat in the sept',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'A seat on the council',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The Tyrell army',
  },
  {
    id: 'jaime-lannister',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'Out of the Kingsguard',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'An apology',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The will of the Seven',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The walk Margaery faces',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'The crown and the Faith',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'A royal announcement',
  },
  {
    id: 'tommen-baratheon',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The window',
  },
  {
    id: 'tommen-baratheon',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Time with his mother',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Kevan’s council',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'A plan against the sparrows',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'The gallery',
  },
  {
    id: 'kevan-lannister',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The day of the trials',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 56,
    chapter: 326,
    title: 'Kevan’s news',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'At the castle gates',
  },
  {
    id: 'kevan-lannister',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'A white raven',
  },
  {
    id: 'lancel-lannister',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'A command, not a request',
  },
  {
    id: 'lancel-lannister',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Beneath the sept',
  },
  {
    id: 'lancel-lannister',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'The queen’s escort',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'A Lord Commander on the council',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Advice for the king',
  },
  {
    id: 'pycelle',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'A child’s whisper',
  },
  {
    id: 'pycelle',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Afraid of the Tyrells',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The future of House Tyrell',
  },
  {
    id: 'loras-tyrell',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Brother of the Faith',
  },
  {
    id: 'gregor-clegane',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'Outside the tavern',
  },
  {
    id: 'gregor-clegane',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'Against the Faith Militant',
  },
  {
    id: 'gregor-clegane',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Behind the door',
  },
  {
    id: 'varys',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Back in the Red Keep',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'The septa’s hand',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The cobbler’s story',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'No walk for the queen',
  },
  {
    id: 'margaery-tyrell',
    medium: 'books',
    episode: 56,
    chapter: 326,
    title: 'Into Lord Tarly’s custody',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'A rose on paper',
  },
  {
    id: 'margaery-tyrell',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The trap',
  },
  {
    id: 'mace-tyrell',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Back on the council',
  },
  {
    id: 'mace-tyrell',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'A speech in the street',
  },
  {
    id: 'mace-tyrell',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'In the Great Sept',
  },
  {
    id: 'mace-tyrell',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'The Hand’s doubts',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The rightful queen',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Better their blood',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'Beaten',
  },
  {
    id: 'olenna-tyrell',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'Leaving the capital',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Varys’s birds',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 58,
    chapter: 344,
    title: 'More than a rumour',
  },
  {
    id: 'qyburn',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Hand of the Queen',
  },
  {
    id: 'qyburn',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'Ser Robert',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'On the right path',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'Many and nameless',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The love of the Mother',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The cobbler',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'Two pillars',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'An heir for the king',
  },
  {
    id: 'high-sparrow',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The last trial',
  },
  {
    id: 'high-sparrow',
    medium: 'books',
    episode: 56,
    chapter: 326,
    title: 'The queen confesses',
  },
  {
    id: 'harys-swyft',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'An empty treasury',
  },
  {
    id: 'unella',
    medium: 'books',
    episode: 51,
    chapter: 326,
    title: 'A wish to confess',
  },
  {
    id: 'unella',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Confession first',
  },
  {
    id: 'unella',
    medium: 'books',
    episode: 51,
    chapter: 337,
    title: 'The silent sisters',
  },
  {
    id: 'unella',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Reading at people',
  },
  {
    id: 'unella',
    medium: 'show',
    episode: 56,
    chapter: 326,
    title: 'The bell unrung',
  },
  {
    id: 'unella',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'A friend and teacher',
  },
  { id: 'unella', medium: 'show', episode: 60, chapter: 344, title: 'Shame' },
  {
    id: 'robert-strong',
    medium: 'books',
    episode: 50,
    chapter: 337,
    title: 'The queen’s champion',
  },
  {
    id: 'robert-strong',
    medium: 'books',
    episode: 60,
    chapter: 344,
    title: 'Questions about Ser Robert',
  },
  // The Wall (#1973).
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 51,
    chapter: 275,
    title: 'Stannis’s demands',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 51,
    chapter: 279,
    title: 'The second refusal',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 52,
    chapter: 282,
    title: 'Arrows for the cage',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 53,
    chapter: 289,
    title: 'Counsel for the king',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 53,
    chapter: 293,
    title: 'Food for Mole’s Town',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 54,
    chapter: 300,
    title: 'No sisters, only brothers',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 55,
    chapter: 307,
    title: 'The vows in the grove',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 56,
    chapter: 311,
    title: 'The dead in the cells',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 57,
    chapter: 316,
    title: 'Guests at Castle Black',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 57,
    chapter: 321,
    title: 'Word from Eastwatch',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 58,
    chapter: 325,
    title: 'The terms',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 58,
    chapter: 330,
    title: 'The hostages',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 57,
    chapter: 341,
    title: 'A letter from Ramsay',
  },
  {
    id: 'melisandre',
    medium: 'books',
    episode: 51,
    chapter: 275,
    title: 'Daggers in the dark',
  },
  {
    id: 'melisandre',
    medium: 'books',
    episode: 54,
    chapter: 300,
    title: 'A sister on a dying horse',
  },
  {
    id: 'melisandre',
    medium: 'books',
    episode: 55,
    chapter: 303,
    title: 'Lifting the glamour',
  },
  {
    id: 'melisandre',
    medium: 'books',
    episode: 57,
    chapter: 321,
    title: 'Fire for a wedding',
  },
  {
    id: 'selyse-baratheon',
    medium: 'books',
    episode: 57,
    chapter: 316,
    title: 'The queen at Castle Black',
  },
  {
    id: 'selyse-baratheon',
    medium: 'books',
    episode: 58,
    chapter: 325,
    title: 'No kneeling',
  },
  {
    id: 'selyse-baratheon',
    medium: 'books',
    episode: 57,
    chapter: 341,
    title: 'Betrothals at Castle Black',
  },
  {
    id: 'shireen-baratheon',
    medium: 'books',
    episode: 57,
    chapter: 316,
    title: 'The giant',
  },
  {
    id: 'shireen-baratheon',
    medium: 'books',
    episode: 58,
    chapter: 325,
    title: 'Grey death',
  },
  {
    id: 'val',
    medium: 'books',
    episode: 56,
    chapter: 311,
    title: 'Sent to Tormund',
  },
  {
    id: 'val',
    medium: 'books',
    episode: 58,
    chapter: 325,
    title: 'Back with the free folk',
  },
  {
    id: 'val',
    medium: 'books',
    episode: 57,
    chapter: 341,
    title: 'Promised to a knight',
  },
  {
    id: 'tormund',
    medium: 'books',
    episode: 58,
    chapter: 325,
    title: 'Terms at Castle Black',
  },
  {
    id: 'tormund',
    medium: 'books',
    episode: 58,
    chapter: 330,
    title: 'The crossing at Castle Black',
  },
  {
    id: 'tormund',
    medium: 'books',
    episode: 52,
    chapter: 341,
    title: 'Command for Hardhome',
  },
  {
    id: 'cotter-pyke',
    medium: 'books',
    episode: 57,
    chapter: 321,
    title: 'The fleet for Hardhome',
  },
  {
    id: 'cotter-pyke',
    medium: 'books',
    episode: 58,
    chapter: 330,
    title: 'Stranded at Hardhome',
  },
  {
    id: 'bowen-marsh',
    medium: 'books',
    episode: 56,
    chapter: 311,
    title: 'The officers’ complaints',
  },
  {
    id: 'bowen-marsh',
    medium: 'books',
    episode: 58,
    chapter: 325,
    title: 'A betrayal of vows',
  },
  {
    id: 'bowen-marsh',
    medium: 'books',
    episode: 57,
    chapter: 341,
    title: 'For the Watch',
  },
  {
    id: 'othell-yarwyck',
    medium: 'books',
    episode: 56,
    chapter: 311,
    title: 'Corpses in the ice cells',
  },
  {
    id: 'othell-yarwyck',
    medium: 'books',
    episode: 52,
    chapter: 341,
    title: 'Out of the hall',
  },
  {
    id: 'alliser-thorne',
    medium: 'books',
    episode: 54,
    chapter: 300,
    title: 'Sent ranging',
  },
  {
    id: 'eddison-tollett',
    medium: 'books',
    episode: 51,
    chapter: 279,
    title: 'Escorting Lord Janos',
  },
  {
    id: 'eddison-tollett',
    medium: 'books',
    episode: 55,
    chapter: 307,
    title: 'A posting for Edd',
  },
  {
    id: 'janos-slynt',
    medium: 'books',
    episode: 51,
    chapter: 279,
    title: 'Lord Janos refuses',
  },
  {
    id: 'gilly',
    medium: 'books',
    episode: 51,
    chapter: 279,
    title: 'Two babies',
  },
  {
    id: 'mance-rayder',
    medium: 'books',
    episode: 52,
    chapter: 282,
    title: 'The cage',
  },
  {
    id: 'mance-rayder',
    medium: 'books',
    episode: 55,
    chapter: 303,
    title: 'Alive under a glamour',
  },
  {
    id: 'lord-of-bones',
    medium: 'books',
    episode: 55,
    chapter: 303,
    title: 'Burned in another’s place',
  },
  {
    id: 'axell-florent',
    medium: 'books',
    episode: 57,
    chapter: 321,
    title: 'Asking for Val',
  },
  {
    id: 'axell-florent',
    medium: 'books',
    episode: 57,
    chapter: 341,
    title: 'A bride from beyond the Wall',
  },
  {
    id: 'wun-weg-wun-dar-wun',
    medium: 'books',
    episode: 56,
    chapter: 311,
    title: 'A giant at Castle Black',
  },
  {
    id: 'wun-weg-wun-dar-wun',
    medium: 'books',
    episode: 57,
    chapter: 316,
    title: 'Kneeling to the queen',
  },
  {
    id: 'wun-weg-wun-dar-wun',
    medium: 'books',
    episode: 57,
    chapter: 341,
    title: 'The knight at the tower',
  },
  {
    id: 'leathers',
    medium: 'books',
    episode: 56,
    chapter: 311,
    title: 'Master-at-arms',
  },
  {
    id: 'alys-karstark',
    medium: 'books',
    episode: 57,
    chapter: 321,
    title: 'Over the burning ditch',
  },
  {
    id: 'sigorn',
    medium: 'books',
    episode: 57,
    chapter: 321,
    title: 'A wife from Karhold',
  },
  {
    id: 'patrek-of-kings-mountain',
    medium: 'books',
    episode: 57,
    chapter: 321,
    title: 'A better match',
  },
  {
    id: 'patrek-of-kings-mountain',
    medium: 'books',
    episode: 57,
    chapter: 341,
    title: 'At the foot of the tower',
  },
  {
    id: 'gerrick-kingsblood',
    medium: 'books',
    episode: 57,
    chapter: 341,
    title: 'King of the Wildlings',
  },
  {
    id: 'melisandre',
    medium: 'books',
    episode: 52,
    chapter: 282,
    title: 'The true king',
  },
  {
    id: 'jon-snow',
    medium: 'books',
    episode: 55,
    chapter: 303,
    title: 'The man in the bones',
  },
  {
    id: 'val',
    medium: 'books',
    episode: 52,
    chapter: 282,
    title: 'A circlet of bronze',
  },
  {
    id: 'mance-rayder',
    medium: 'books',
    episode: 55,
    chapter: 307,
    title: 'Gone south',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'The rite',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The end of a watch',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 54,
    chapter: 341,
    title: 'Sansa at Castle Black',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 55,
    chapter: 307,
    title: 'The council of war',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'Gathering the North',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'The Battle of the Bastards',
  },
  {
    id: 'jon-snow',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'King in the North',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Mutton for the road',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 52,
    chapter: 341,
    title: 'Ask her to try',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Go on fighting',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The lady of Tarth',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'Sixty-two men',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Shireen’s stag',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Justice for Shireen',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Without the necklace',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'Words over the body',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'A reason for his return',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Defeated in battle',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Not to bring him back',
  },
  {
    id: 'melisandre',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Banished',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 52,
    chapter: 341,
    title: 'Taking Castle Black',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Not a god',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 54,
    chapter: 341,
    title: 'Two thousand fighters',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 57,
    chapter: 341,
    title: 'Cowards or free folk',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'The wrong king',
  },
  {
    id: 'tormund',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Invited, not invaders',
  },
  {
    id: 'eddison-tollett',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'The ones he trusts',
  },
  {
    id: 'eddison-tollett',
    medium: 'show',
    episode: 52,
    chapter: 341,
    title: 'To the ice cells',
  },
  {
    id: 'eddison-tollett',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The Lord Commander’s cloak',
  },
  {
    id: 'eddison-tollett',
    medium: 'show',
    episode: 54,
    chapter: 341,
    title: 'Vows for life',
  },
  {
    id: 'eddison-tollett',
    medium: 'show',
    episode: 55,
    chapter: 307,
    title: 'Close the gate',
  },
  {
    id: 'alliser-thorne',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'A choice for the Watch',
  },
  {
    id: 'alliser-thorne',
    medium: 'show',
    episode: 52,
    chapter: 341,
    title: 'Seized',
  },
  {
    id: 'alliser-thorne',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'No regrets',
  },
  {
    id: 'olly',
    medium: 'show',
    episode: 52,
    chapter: 341,
    title: 'A sword against Tormund',
  },
  {
    id: 'olly',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Silence on the gallows',
  },
  {
    id: 'bowen-marsh',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Among the mutineers',
  },
  {
    id: 'bowen-marsh',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Last words',
  },
  {
    id: 'othell-yarwyck',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'The officers’ reasons',
  },
  {
    id: 'othell-yarwyck',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'A letter to his mother',
  },
  {
    id: 'ghost-direwolf',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Howling at the door',
  },
  {
    id: 'ghost-direwolf',
    medium: 'show',
    episode: 52,
    chapter: 341,
    title: 'The first to see',
  },
  {
    id: 'davos-seaworth',
    medium: 'show',
    episode: 55,
    chapter: 307,
    title: 'In Jon’s service',
  },
  {
    id: 'bowen-marsh',
    medium: 'show',
    episode: 52,
    chapter: 341,
    title: 'Arrested',
  },
  {
    id: 'othell-yarwyck',
    medium: 'show',
    episode: 52,
    chapter: 341,
    title: 'Led to the cells',
  },
  // Beyond the Wall (#1975).
  {
    id: 'bran-stark',
    medium: 'books',
    episode: 51,
    chapter: 276,
    title: 'Toward the last greenseer',
  },
  {
    id: 'bran-stark',
    medium: 'books',
    episode: 56,
    chapter: 285,
    title: 'The throne of roots',
  },
  {
    id: 'bran-stark',
    medium: 'books',
    episode: 52,
    chapter: 306,
    title: 'Through the heart tree',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 52,
    chapter: 306,
    title: 'Winterfell, years ago',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The tower in Dorne',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 55,
    chapter: 344,
    title: 'The mark on his arm',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 56,
    chapter: 344,
    title: 'The hooded rider',
  },
  {
    id: 'bran-stark',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Back to the tower',
  },
  {
    id: 'hodor',
    medium: 'books',
    episode: 51,
    chapter: 276,
    title: 'A fire at dawn',
  },
  {
    id: 'hodor',
    medium: 'books',
    episode: 56,
    chapter: 285,
    title: 'The fall in the snow',
  },
  {
    id: 'hodor',
    medium: 'books',
    episode: 52,
    chapter: 306,
    title: 'Bran’s legs',
  },
  { id: 'hodor', medium: 'show', episode: 52, chapter: 306, title: 'Wylis' },
  {
    id: 'hodor',
    medium: 'show',
    episode: 55,
    chapter: 344,
    title: 'Holding the door',
  },
  {
    id: 'summer-direwolf',
    medium: 'books',
    episode: 51,
    chapter: 276,
    title: 'A new pack',
  },
  {
    id: 'summer-direwolf',
    medium: 'books',
    episode: 56,
    chapter: 285,
    title: 'The wight in the snow',
  },
  {
    id: 'summer-direwolf',
    medium: 'books',
    episode: 52,
    chapter: 306,
    title: 'Out with the pack',
  },
  {
    id: 'summer-direwolf',
    medium: 'show',
    episode: 55,
    chapter: 344,
    title: 'The last stand in the cave',
  },
  {
    id: 'benjen-stark',
    medium: 'show',
    episode: 56,
    chapter: 344,
    title: 'The rider with the flaming chain',
  },
  {
    id: 'benjen-stark',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'As far as the Wall',
  },
  {
    id: 'meera-reed',
    medium: 'books',
    episode: 51,
    chapter: 276,
    title: 'No breath in the cold',
  },
  {
    id: 'meera-reed',
    medium: 'books',
    episode: 56,
    chapter: 285,
    title: 'Up the hill',
  },
  {
    id: 'meera-reed',
    medium: 'books',
    episode: 52,
    chapter: 306,
    title: 'Names for the children',
  },
  {
    id: 'meera-reed',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'At the mouth of the cave',
  },
  {
    id: 'meera-reed',
    medium: 'show',
    episode: 55,
    chapter: 344,
    title: 'The flight from the cave',
  },
  {
    id: 'meera-reed',
    medium: 'show',
    episode: 56,
    chapter: 344,
    title: 'Too tired to fight',
  },
  {
    id: 'meera-reed',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'In sight of the Wall',
  },
  {
    id: 'jojen-reed',
    medium: 'books',
    episode: 51,
    chapter: 276,
    title: 'Refusing to eat',
  },
  {
    id: 'jojen-reed',
    medium: 'books',
    episode: 56,
    chapter: 285,
    title: 'Helped up to the cave',
  },
  {
    id: 'jojen-reed',
    medium: 'books',
    episode: 52,
    chapter: 306,
    title: 'Looking out at the forest',
  },
  {
    id: 'coldhands',
    medium: 'books',
    episode: 51,
    chapter: 276,
    title: 'Foes he will not name',
  },
  {
    id: 'coldhands',
    medium: 'books',
    episode: 56,
    chapter: 285,
    title: 'Outside the cave',
  },
  {
    id: 'three-eyed-crow',
    medium: 'books',
    episode: 52,
    chapter: 306,
    title: 'The teacher in the roots',
  },
  {
    id: 'three-eyed-crow',
    medium: 'show',
    episode: 52,
    chapter: 306,
    title: 'Too long in the past',
  },
  {
    id: 'three-eyed-crow',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'A thousand years of waiting',
  },
  {
    id: 'three-eyed-crow',
    medium: 'show',
    episode: 55,
    chapter: 344,
    title: 'Not ready',
  },
  {
    id: 'night-king',
    medium: 'show',
    episode: 55,
    chapter: 344,
    title: 'The army at the cave',
  },
  // Winterfell and the North (#1974).
  {
    id: 'theon-greyjoy',
    medium: 'books',
    episode: 53,
    chapter: 284,
    title: 'A bath for Reek',
  },
  {
    id: 'theon-greyjoy',
    medium: 'books',
    episode: 53,
    chapter: 292,
    title: 'Under a peace banner',
  },
  {
    id: 'theon-greyjoy',
    medium: 'books',
    episode: 55,
    chapter: 304,
    title: 'Taken to Barrow Hall',
  },
  {
    id: 'theon-greyjoy',
    medium: 'books',
    episode: 60,
    chapter: 309,
    title: 'Giving away the bride',
  },
  {
    id: 'theon-greyjoy',
    medium: 'books',
    episode: 56,
    chapter: 313,
    title: 'The swords of the crypt',
  },
  {
    id: 'theon-greyjoy',
    medium: 'books',
    episode: 51,
    chapter: 318,
    title: 'Deaths in the snow',
  },
  {
    id: 'theon-greyjoy',
    medium: 'books',
    episode: 51,
    chapter: 323,
    title: 'The leap from the battlements',
  },
  {
    id: 'theon-greyjoy',
    medium: 'books',
    episode: 54,
    chapter: 334,
    title: 'Unrecognised by his sister',
  },
  {
    id: 'ramsay-snow',
    medium: 'books',
    episode: 53,
    chapter: 284,
    title: 'Riding to war',
  },
  {
    id: 'ramsay-snow',
    medium: 'books',
    episode: 53,
    chapter: 292,
    title: 'The fall of Moat Cailin',
  },
  {
    id: 'ramsay-snow',
    medium: 'books',
    episode: 55,
    chapter: 304,
    title: 'A father’s reproach',
  },
  {
    id: 'ramsay-snow',
    medium: 'books',
    episode: 60,
    chapter: 309,
    title: 'A wedding in the godswood',
  },
  {
    id: 'ramsay-snow',
    medium: 'books',
    episode: 51,
    chapter: 323,
    title: 'Blood in the Great Hall',
  },
  {
    id: 'roose-bolton',
    medium: 'books',
    episode: 53,
    chapter: 292,
    title: 'A fifth of the North',
  },
  {
    id: 'roose-bolton',
    medium: 'books',
    episode: 55,
    chapter: 304,
    title: 'The miller’s wife',
  },
  {
    id: 'roose-bolton',
    medium: 'books',
    episode: 56,
    chapter: 313,
    title: 'The gods of the North',
  },
  {
    id: 'roose-bolton',
    medium: 'books',
    episode: 51,
    chapter: 318,
    title: 'A hint of fear',
  },
  {
    id: 'roose-bolton',
    medium: 'books',
    episode: 51,
    chapter: 323,
    title: 'Turn your anger on Stannis',
  },
  {
    id: 'jeyne-poole',
    medium: 'books',
    episode: 53,
    chapter: 292,
    title: 'Ramsay’s bride',
  },
  {
    id: 'jeyne-poole',
    medium: 'books',
    episode: 60,
    chapter: 309,
    title: 'Married as Arya',
  },
  {
    id: 'jeyne-poole',
    medium: 'books',
    episode: 56,
    chapter: 313,
    title: 'Locked in her room',
  },
  {
    id: 'jeyne-poole',
    medium: 'books',
    episode: 51,
    chapter: 323,
    title: 'Dressed as Squirrel',
  },
  {
    id: 'jeyne-poole',
    medium: 'books',
    episode: 54,
    chapter: 334,
    title: 'Frostbitten',
  },
  {
    id: 'walda-frey',
    medium: 'books',
    episode: 55,
    chapter: 304,
    title: 'A fertile wife',
  },
  {
    id: 'walda-frey',
    medium: 'books',
    episode: 51,
    chapter: 323,
    title: 'Mourning her brother',
  },
  {
    id: 'big-walder-frey',
    medium: 'books',
    episode: 53,
    chapter: 284,
    title: 'Fetching Reek',
  },
  {
    id: 'big-walder-frey',
    medium: 'books',
    episode: 55,
    chapter: 304,
    title: 'Lord Snow',
  },
  {
    id: 'big-walder-frey',
    medium: 'books',
    episode: 51,
    chapter: 323,
    title: 'Silver owed',
  },
  {
    id: 'little-walder-frey',
    medium: 'books',
    episode: 53,
    chapter: 284,
    title: 'Into the dungeons',
  },
  {
    id: 'little-walder-frey',
    medium: 'books',
    episode: 51,
    chapter: 323,
    title: 'Found dead',
  },
  {
    id: 'wyman-manderly',
    medium: 'books',
    episode: 60,
    chapter: 291,
    title: 'The Merman’s Court',
  },
  {
    id: 'wyman-manderly',
    medium: 'books',
    episode: 60,
    chapter: 301,
    title: 'A debt to the Starks',
  },
  {
    id: 'wyman-manderly',
    medium: 'books',
    episode: 60,
    chapter: 318,
    title: 'Accused by the Freys',
  },
  {
    id: 'wyman-manderly',
    medium: 'books',
    episode: 60,
    chapter: 323,
    title: 'Under his chins',
  },
  {
    id: 'robett-glover',
    medium: 'books',
    episode: 60,
    chapter: 301,
    title: 'Out of the Wolf’s Den',
  },
  {
    id: 'wex-pyke',
    medium: 'books',
    episode: 60,
    chapter: 301,
    title: 'The dagger on the map',
  },
  {
    id: 'wylla-manderly',
    medium: 'books',
    episode: 60,
    chapter: 301,
    title: 'A brave girl',
  },
  {
    id: 'davos-seaworth',
    medium: 'books',
    episode: 52,
    chapter: 281,
    title: 'Lord of Sweetsister',
  },
  {
    id: 'davos-seaworth',
    medium: 'books',
    episode: 53,
    chapter: 287,
    title: 'The Lionstar',
  },
  {
    id: 'davos-seaworth',
    medium: 'books',
    episode: 57,
    chapter: 291,
    title: 'Dragged to the Wolf’s Den',
  },
  {
    id: 'davos-seaworth',
    medium: 'books',
    episode: 60,
    chapter: 301,
    title: 'A smuggler, not a king',
  },
  {
    id: 'barbrey-dustin',
    medium: 'books',
    episode: 55,
    chapter: 304,
    title: 'The lady of Barrowton',
  },
  {
    id: 'barbrey-dustin',
    medium: 'books',
    episode: 60,
    chapter: 309,
    title: 'Mistrust at the feast',
  },
  {
    id: 'barbrey-dustin',
    medium: 'books',
    episode: 56,
    chapter: 313,
    title: 'Ned Stark’s bones',
  },
  {
    id: 'barbrey-dustin',
    medium: 'books',
    episode: 57,
    chapter: 318,
    title: 'Calming the Freys',
  },
  {
    id: 'arnolf-karstark',
    medium: 'books',
    episode: 53,
    chapter: 284,
    title: 'Stark’s ward',
  },
  {
    id: 'arnolf-karstark',
    medium: 'books',
    episode: 55,
    chapter: 304,
    title: 'A trap for Stannis',
  },
  {
    id: 'arnolf-karstark',
    medium: 'books',
    episode: 54,
    chapter: 334,
    title: 'Riders from Karhold',
  },
  {
    id: 'asha-greyjoy',
    medium: 'books',
    episode: 52,
    chapter: 298,
    title: 'The woods attack',
  },
  {
    id: 'asha-greyjoy',
    medium: 'books',
    episode: 57,
    chapter: 314,
    title: 'The king’s prize',
  },
  {
    id: 'asha-greyjoy',
    medium: 'books',
    episode: 54,
    chapter: 334,
    title: 'The four cannibals',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 51,
    chapter: 275,
    title: 'Gold and castles',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 51,
    chapter: 279,
    title: 'A nod from the King’s Tower',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 52,
    chapter: 282,
    title: 'A sword without heat',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 53,
    chapter: 289,
    title: 'Through the mountains',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 57,
    chapter: 314,
    title: 'The march to Winterfell',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 54,
    chapter: 334,
    title: 'Fire against the snow',
  },
  {
    id: 'ramsay-snow',
    medium: 'books',
    episode: 52,
    chapter: 341,
    title: 'A letter to Castle Black',
  },
  {
    id: 'stannis-baratheon',
    medium: 'books',
    episode: 55,
    chapter: 307,
    title: 'News from Deepwood Motte',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 51,
    chapter: 323,
    title: 'The river crossing',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 51,
    chapter: 323,
    title: 'A false trail',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 51,
    chapter: 323,
    title: 'Into Sansa’s service',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 51,
    chapter: 323,
    title: 'Holding his own',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 51,
    chapter: 318,
    title: 'Food for the hounds',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'A warning for Ramsay',
  },
  {
    id: 'wolkan',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Bury or burn',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'The firstborn',
  },
  {
    id: 'roose-bolton',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'The birth of a son',
  },
  {
    id: 'walda-frey',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'A newborn son',
  },
  {
    id: 'wolkan',
    medium: 'show',
    episode: 52,
    chapter: 344,
    title: 'False news for the North',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 52,
    chapter: 323,
    title: 'Theon’s farewell',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 52,
    chapter: 323,
    title: 'Going home',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 52,
    chapter: 323,
    title: 'News of Arya',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 53,
    chapter: 284,
    title: 'A gift from Last Hearth',
  },
  {
    id: 'smalljon-umber',
    medium: 'show',
    episode: 53,
    chapter: 284,
    title: 'An alliance without a bow',
  },
  {
    id: 'rickon-stark',
    medium: 'show',
    episode: 53,
    chapter: 284,
    title: 'Delivered to Ramsay',
  },
  {
    id: 'osha',
    medium: 'show',
    episode: 53,
    chapter: 284,
    title: 'Hooded at Winterfell',
  },
  {
    id: 'shaggydog',
    medium: 'show',
    episode: 53,
    chapter: 284,
    title: 'The head as proof',
  },
  {
    id: 'harald-karstark',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Pledged to the Boltons',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 54,
    chapter: 341,
    title: 'Reunited with Jon',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'No forgiveness',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'A falcon for Robin',
  },
  {
    id: 'robin-arryn',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Archery at Runestone',
  },
  {
    id: 'yohn-royce',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Before the Moon Door',
  },
  {
    id: 'osha',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The apple knife',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 54,
    chapter: 341,
    title: 'Apples and a letter',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 55,
    chapter: 307,
    title: 'Meeting Littlefinger',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 55,
    chapter: 344,
    title: 'Dismissed in Mole’s Town',
  },
  {
    id: 'brienne-of-tarth',
    medium: 'show',
    episode: 55,
    chapter: 307,
    title: 'A mission to Riverrun',
  },
  {
    id: 'podrick-payne',
    medium: 'show',
    episode: 55,
    chapter: 307,
    title: 'With Brienne to the Blackfish',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'Allies for Winterfell',
  },
  {
    id: 'lyanna-mormont',
    medium: 'show',
    episode: 57,
    chapter: 344,
    title: 'The lady of Bear Island',
  },
  {
    id: 'robett-glover',
    medium: 'show',
    episode: 57,
    chapter: 291,
    title: 'A cold welcome at Deepwood Motte',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Ramsay’s hounds',
  },
  {
    id: 'ramsay-snow',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'The last game',
  },
  {
    id: 'rickon-stark',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'The run across the field',
  },
  {
    id: 'smalljon-umber',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Across the mound',
  },
  {
    id: 'harald-karstark',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'The cavalry charge',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'The knights of the Vale',
  },
  {
    id: 'sansa-stark',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Lady of Winterfell',
  },
  {
    id: 'petyr-baelish',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'In the godswood',
  },
  {
    id: 'lyanna-mormont',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The North remembers',
  },
  {
    id: 'wyman-manderly',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The White Wolf',
  },
  {
    id: 'robett-glover',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Asking forgiveness',
  },
  {
    id: 'yohn-royce',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The Vale kneels',
  },
  // Meereen and the Dothraki (#1977).
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Drogo’s widow',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'The temple of the dosh khaleen',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The khals in the temple',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 55,
    chapter: 344,
    title: 'Find a cure',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 56,
    chapter: 343,
    title: 'All of them bloodriders',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 58,
    chapter: 342,
    title: 'Back in Meereen',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Terms of surrender',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The Hand’s pin',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 51,
    chapter: 274,
    title: 'A child’s bones',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 52,
    chapter: 283,
    title: 'A voice on the terrace',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 52,
    chapter: 288,
    title: 'Thirteen galleys',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 58,
    chapter: 295,
    title: 'Ninety days',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 58,
    chapter: 302,
    title: 'The refugees of Astapor',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 54,
    chapter: 308,
    title: 'The gates closed',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 56,
    chapter: 315,
    title: 'The sun’s son',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 54,
    chapter: 322,
    title: 'The peace feast',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 58,
    chapter: 324,
    title: 'Daznak’s Pit',
  },
  {
    id: 'daenerys-targaryen',
    medium: 'books',
    episode: 56,
    chapter: 343,
    title: 'Her own Dragonstone',
  },
  {
    id: 'moro',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'A gift for the khal',
  },
  {
    id: 'moro',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The khalar vezhven',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'The ring in the grass',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'Into Vaes Dothrak',
  },
  {
    id: 'jorah-mormont',
    medium: 'show',
    episode: 55,
    chapter: 344,
    title: 'Greyscale',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'Hoof prints',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 54,
    chapter: 344,
    title: 'The stiletto',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 56,
    chapter: 343,
    title: 'A thousand ships',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'The Dothraki at the gates',
  },
  {
    id: 'daario-naharis',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Left behind',
  },
  {
    id: 'daario-naharis',
    medium: 'books',
    episode: 58,
    chapter: 295,
    title: 'Back from the pass',
  },
  {
    id: 'daario-naharis',
    medium: 'books',
    episode: 54,
    chapter: 308,
    title: 'Turncloaks',
  },
  {
    id: 'daario-naharis',
    medium: 'books',
    episode: 56,
    chapter: 315,
    title: 'Three Dornishmen',
  },
  {
    id: 'daario-naharis',
    medium: 'books',
    episode: 54,
    chapter: 322,
    title: 'A hostage of Yunkai',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'A coin for the baby',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 52,
    chapter: 277,
    title: 'Down to the dragons',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Games nobody plays',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 54,
    chapter: 322,
    title: 'Seven years',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 55,
    chapter: 299,
    title: 'The red priestess',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 58,
    chapter: 342,
    title: 'A joke about two translators',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'One of the three',
  },
  {
    id: 'tyrion-lannister',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'The pin',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 51,
    chapter: 344,
    title: 'The fleet on fire',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'A ship for Pentos',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 54,
    chapter: 322,
    title: 'Envoys by sea',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 55,
    chapter: 299,
    title: 'A voice in the flames',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 58,
    chapter: 342,
    title: 'Friends in Westeros',
  },
  {
    id: 'varys',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Fire and blood',
  },
  {
    id: 'rhaegal',
    medium: 'show',
    episode: 52,
    chapter: 277,
    title: 'Unchained',
  },
  {
    id: 'rhaegal',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Out from under the pyramid',
  },
  {
    id: 'rhaegal',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Over the fleet',
  },
  {
    id: 'rhaegal',
    medium: 'books',
    episode: 52,
    chapter: 283,
    title: 'Chained in the pit',
  },
  {
    id: 'rhaegal',
    medium: 'books',
    episode: 54,
    chapter: 322,
    title: 'The queen’s children',
  },
  {
    id: 'rhaegal',
    medium: 'books',
    episode: 52,
    chapter: 340,
    title: 'The whip',
  },
  {
    id: 'viserion',
    medium: 'show',
    episode: 52,
    chapter: 277,
    title: 'Unchained',
  },
  {
    id: 'viserion',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Out from under the pyramid',
  },
  {
    id: 'viserion',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Over the fleet',
  },
  {
    id: 'viserion',
    medium: 'books',
    episode: 52,
    chapter: 283,
    title: 'Chained in the pit',
  },
  {
    id: 'viserion',
    medium: 'books',
    episode: 54,
    chapter: 322,
    title: 'The queen’s children',
  },
  {
    id: 'viserion',
    medium: 'books',
    episode: 52,
    chapter: 340,
    title: 'The whip',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 52,
    chapter: 277,
    title: 'Dragons that will not eat',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Who pays the Harpy',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 54,
    chapter: 322,
    title: 'One day a slave',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 58,
    chapter: 342,
    title: 'The slavers’ fleet',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Not for sale',
  },
  {
    id: 'missandei',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Sailing west',
  },
  {
    id: 'missandei',
    medium: 'books',
    episode: 52,
    chapter: 283,
    title: 'Safer with the queen',
  },
  {
    id: 'missandei',
    medium: 'books',
    episode: 54,
    chapter: 322,
    title: 'Talk of Naath',
  },
  {
    id: 'missandei',
    medium: 'books',
    episode: 58,
    chapter: 327,
    title: 'She would not leave us',
  },
  {
    id: 'missandei',
    medium: 'books',
    episode: 58,
    chapter: 342,
    title: 'Three days',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 52,
    chapter: 277,
    title: 'Not eating',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 53,
    chapter: 344,
    title: 'Attack the cities',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 54,
    chapter: 322,
    title: 'Talks with the masters',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 58,
    chapter: 342,
    title: 'The worst joke',
  },
  {
    id: 'grey-worm',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Two throats',
  },
  {
    id: 'grey-worm',
    medium: 'books',
    episode: 55,
    chapter: 302,
    title: 'Astapor burning',
  },
  {
    id: 'grey-worm',
    medium: 'books',
    episode: 54,
    chapter: 308,
    title: 'Washed in the sea',
  },
  {
    id: 'grey-worm',
    medium: 'books',
    episode: 58,
    chapter: 342,
    title: 'On the council',
  },
  {
    id: 'grazdan-mo-eraz',
    medium: 'show',
    episode: 54,
    chapter: 322,
    title: 'An offer for the queen',
  },
  {
    id: 'grazdan-mo-eraz',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'The masters’ terms',
  },
  {
    id: 'drogon',
    medium: 'show',
    episode: 56,
    chapter: 343,
    title: 'Over the khalasar',
  },
  {
    id: 'drogon',
    medium: 'show',
    episode: 58,
    chapter: 342,
    title: 'On the rooftop',
  },
  {
    id: 'drogon',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Over the bay',
  },
  {
    id: 'drogon',
    medium: 'show',
    episode: 60,
    chapter: 344,
    title: 'Over the fleet',
  },
  {
    id: 'drogon',
    medium: 'books',
    episode: 58,
    chapter: 324,
    title: 'Into the pit',
  },
  {
    id: 'drogon',
    medium: 'books',
    episode: 56,
    chapter: 343,
    title: 'A hill in the grass',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 57,
    chapter: 328,
    title: 'Ale in Volantis',
  },
  {
    id: 'theon-greyjoy',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'Paid for what he did',
  },
  {
    id: 'asha-greyjoy',
    medium: 'show',
    episode: 57,
    chapter: 328,
    title: 'Before Euron does',
  },
  {
    id: 'asha-greyjoy',
    medium: 'show',
    episode: 59,
    chapter: 344,
    title: 'A pact with the queen',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 51,
    chapter: 274,
    title: 'Not the last',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 52,
    chapter: 283,
    title: 'In Eddard’s defence',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 58,
    chapter: 295,
    title: 'Against the match',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 58,
    chapter: 302,
    title: 'Take the battle to them',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 54,
    chapter: 322,
    title: 'Listening from hiding',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 58,
    chapter: 327,
    title: 'A meeting in the stables',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 59,
    chapter: 331,
    title: 'A head at court',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 60,
    chapter: 339,
    title: 'The signal',
  },
  {
    id: 'barristan-selmy',
    medium: 'books',
    episode: 58,
    chapter: 342,
    title: 'The council’s answer',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 51,
    chapter: 274,
    title: 'The sixth petition',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 52,
    chapter: 283,
    title: 'The pit fighters’ plea',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 58,
    chapter: 295,
    title: 'A suitor’s promise',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 54,
    chapter: 308,
    title: 'Yunkai’s price',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 56,
    chapter: 315,
    title: 'The wedding',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 54,
    chapter: 322,
    title: 'King Hizdahr’s feast',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 58,
    chapter: 324,
    title: 'Spiced locusts',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 59,
    chapter: 331,
    title: 'He must ponder',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 60,
    chapter: 339,
    title: 'A knight at the door',
  },
  {
    id: 'hizdahr-zo-loraq',
    medium: 'books',
    episode: 58,
    chapter: 342,
    title: 'A crowd at the pyramid',
  },
  {
    id: 'skahaz-mo-kandaq',
    medium: 'books',
    episode: 58,
    chapter: 302,
    title: 'Eleven pyramids',
  },
  {
    id: 'skahaz-mo-kandaq',
    medium: 'books',
    episode: 58,
    chapter: 327,
    title: 'Poison in the locusts',
  },
  {
    id: 'skahaz-mo-kandaq',
    medium: 'books',
    episode: 60,
    chapter: 339,
    title: 'Let the captain die',
  },
  {
    id: 'skahaz-mo-kandaq',
    medium: 'books',
    episode: 58,
    chapter: 342,
    title: 'Bodies over the walls',
  },
  {
    id: 'quentyn-martell',
    medium: 'books',
    episode: 51,
    chapter: 278,
    title: 'No ship for Meereen',
  },
  {
    id: 'quentyn-martell',
    medium: 'books',
    episode: 54,
    chapter: 297,
    title: 'Under a false name',
  },
  {
    id: 'quentyn-martell',
    medium: 'books',
    episode: 56,
    chapter: 315,
    title: 'A pact made in Braavos',
  },
  {
    id: 'quentyn-martell',
    medium: 'books',
    episode: 54,
    chapter: 322,
    title: 'Shown the dragons',
  },
  {
    id: 'quentyn-martell',
    medium: 'books',
    episode: 59,
    chapter: 331,
    title: 'Go home to Dorne',
  },
  {
    id: 'quentyn-martell',
    medium: 'books',
    episode: 59,
    chapter: 332,
    title: 'The purple lotus',
  },
  {
    id: 'quentyn-martell',
    medium: 'books',
    episode: 52,
    chapter: 340,
    title: 'The dragontamer',
  },
  {
    id: 'quentyn-martell',
    medium: 'books',
    episode: 58,
    chapter: 342,
    title: 'Bones for Dorne',
  },
  {
    id: 'tattered-prince',
    medium: 'books',
    episode: 54,
    chapter: 297,
    title: 'Playing both sides',
  },
  {
    id: 'tattered-prince',
    medium: 'books',
    episode: 54,
    chapter: 322,
    title: 'A hostage at the feast',
  },
  {
    id: 'tattered-prince',
    medium: 'books',
    episode: 59,
    chapter: 332,
    title: 'The price is Pentos',
  },
  {
    id: 'victarion-greyjoy',
    medium: 'books',
    episode: 57,
    chapter: 328,
    title: 'A priest from the sea',
  },
  {
    id: 'victarion-greyjoy',
    medium: 'books',
    episode: 59,
    chapter: 335,
    title: 'The dragon horn',
  },
]

/**
 * Each new character's first story, at its own gate in each medium it is
 * told in. A record one medium has opens its chronicle in that medium only.
 */
const FIRST: { chapter: number; episode: number; id: string }[] = [
  // King’s Landing (#1972).
  { id: 'unella', episode: 51, chapter: 326 },
  { id: 'robert-strong', episode: 50, chapter: 337 },
  // The Wall (#1973).
  { id: 'wun-weg-wun-dar-wun', episode: 56, chapter: 311 },
  { id: 'leathers', episode: 56, chapter: 311 },
  { id: 'alys-karstark', episode: 57, chapter: 321 },
  { id: 'sigorn', episode: 57, chapter: 321 },
  { id: 'patrek-of-kings-mountain', episode: 57, chapter: 321 },
  { id: 'gerrick-kingsblood', episode: 57, chapter: 341 },
  // Beyond the Wall (#1975).
  { id: 'night-king', episode: 55, chapter: 344 },
  // Winterfell and the North (#1974).
  { id: 'wolkan', episode: 51, chapter: 344 },
  { id: 'harald-karstark', episode: 53, chapter: 344 },
  { id: 'arnolf-karstark', episode: 53, chapter: 284 },
  { id: 'barbrey-dustin', episode: 55, chapter: 304 },
  { id: 'lyanna-mormont', episode: 57, chapter: 344 },
  { id: 'wylla-manderly', episode: 60, chapter: 301 },
  // Meereen and the Dothraki (#1977).
  { id: 'moro', episode: 51, chapter: 344 },
  { id: 'quentyn-martell', episode: 51, chapter: 278 },
  { id: 'tattered-prince', episode: 54, chapter: 297 },
  { id: 'skahaz-mo-kandaq', episode: 58, chapter: 302 },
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

/** Every filed story, all six modules, in the table's shape. */
const ALL: Row[] = [
  ...rowsOf(season1Chronicles),
  ...rowsOf(season2Chronicles),
  ...rowsOf(season3Chronicles),
  ...rowsOf(season4Chronicles),
  ...rowsOf(season5Chronicles),
  ...rowsOf(season6Chronicles),
]

/** Every character's stories, from the six modules. */
const STORIES_BY_ID = new Map<string, Dated<Story>[]>(
  Object.entries({
    ...season1Chronicles,
    ...season2Chronicles,
    ...season3Chronicles,
    ...season4Chronicles,
    ...season5Chronicles,
    ...season6Chronicles,
  }),
)

/** The data's stories of the sixth stage. */
const FILED: Row[] = ALL.filter(
  (row) => !inStage(row, STAGE_5) && inStage(row, STAGE_6),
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

/** The titles a later bookmark shows that an earlier one does not. */
function opened(before: string[], after: string[]): string[] {
  return after.filter((title) => !before.includes(title))
}

/** Every character with a story in the sixth stage. */
const OWNERS = [...new Set(STORIES.map(({ id }) => id))]

describe('the chronicles of the sixth stage', () => {
  it('files exactly the stories the table lists', () => {
    const filed = FILED.map((row) => lineOf(row)).toSorted(byString())
    const listed = STORIES.map((row) => lineOf(row)).toSorted(byString())

    expect(filed).toStrictEqual(listed)
  })

  it('files every new story on the character the archive holds', () => {
    for (const [id, stories] of Object.entries(season6Chronicles)) {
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
    ).toBeLessThanOrEqual(STAGE_6.episode)
    expect(Math.max(...told.map(({ chapter }) => chapter))).toBeLessThanOrEqual(
      STAGE_6.chapter,
    )
  })
})

describe.each(LOCALES)('the chronicles of the sixth stage in %s', (locale) => {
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
      expect(at(owner, ch(chapter - 1))).toStrictEqual([])
    },
  )

  // Pinned by hand: none of these characters has a story past the stage, so
  // its first episode and chapter after the stage open nothing. A later
  // stage that files one changes this test.
  it.each(OWNERS)('opens nothing in %s’s chronicle past the stage', (id) => {
    const owner = recordIn(archive, id)
    const lastEpisode = at(owner, ep(STAGE_6.episode))
    const nextEpisode = at(owner, ep(STAGE_6.episode + 1))
    const lastChapter = at(owner, ch(STAGE_6.chapter))
    const nextChapter = at(owner, ch(STAGE_6.chapter + 1))

    expect(opened(lastEpisode, nextEpisode)).toStrictEqual([])
    expect(opened(lastChapter, nextChapter)).toStrictEqual([])
  })
})
