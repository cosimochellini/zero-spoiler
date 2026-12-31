import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { characterPage } from '~/server/archive/pages.server'
import { powerPage } from '~/server/archive/power.server'
import { readerFor } from '~/server/archive/reader.server'
import {
  bodyGates,
  edges,
  powerLeaks,
  seatsIn,
  type Steps,
  V,
} from '~/test/power'
import { loadedSeries } from '~/test/series'

import { LORDS_PARAMOUNT } from './lords-paramount'

const THRONES = loadedSeries('game-of-thrones')

/** The lords' seats at a bookmark: holder ids, `vacant` or `unknown`. */
const seatsAt = (
  bookmark: Bookmark,
  locale: Locale = 'en',
): string[] | undefined =>
  seatsIn(THRONES, 'lords-paramount', { bookmark, locale })

const chapter = (at: number): Bookmark => ({ mode: 'chapter', chapter: at })
const episode = (at: number): Bookmark => ({ mode: 'episode', episode: at })

/**
 * The books' seats, in the page's order: Winterfell, Casterly Rock,
 * Riverrun, the Eyrie, Highgarden, Sunspear, Pyke and Storm's End, each
 * listed once told. Storm's End opens with its castle's record at 105 and
 * yields to Stannis at 118, Riverrun waits for Emmon from Edmure's capture
 * at 197 to the castle's surrender at 270, Cersei is Lady of Casterly Rock
 * from 233, and Roose holds Winterfell from 197 to the end.
 */
const NED = ['eddard-stark']
const ROBIN = [...NED, 'robin-arryn']
const TYWIN = ROBIN.toSpliced(1, 0, 'tywin-lannister')
const NO_NED = TYWIN.with(0, V)
const ROBB = TYWIN.with(0, 'robb-stark').toSpliced(2, 0, 'hoster-tully')
const BALON = [...ROBB, 'balon-greyjoy']
const RENLY = [...BALON, 'renly-baratheon']
const NO_RENLY = RENLY.with(5, V)
const STANNIS = RENLY.with(5, 'stannis-baratheon')
const MACE = STANNIS.toSpliced(4, 0, 'mace-tyrell')
const EDMURE = MACE.with(2, 'edmure-tully')
const NO_BALON = EDMURE.with(5, V)
const NO_ROBB = NO_BALON.with(0, V)
const ROOSE = NO_ROBB.with(0, 'roose-bolton').with(2, V)
const NO_TYWIN = ROOSE.with(1, V)
const CERSEI = NO_TYWIN.with(1, 'cersei-lannister')
const DORAN = CERSEI.toSpliced(5, 0, 'doran-martell')
const EURON = DORAN.with(6, 'euron-greyjoy')
const EMMON = EURON.with(2, 'emmon-frey')

const CHAPTERS: Steps = [
  [2, NED],
  [35, ROBIN],
  [57, TYWIN],
  [66, NO_NED],
  [72, ROBB],
  [85, BALON],
  [105, RENLY],
  [107, NO_RENLY],
  [118, STANNIS],
  [139, MACE],
  [179, EDMURE],
  [189, NO_BALON],
  [195, NO_ROBB],
  [197, ROOSE],
  [221, NO_TYWIN],
  [228, DORAN.with(1, V)],
  [233, DORAN],
  [245, EURON],
  [270, EMMON],
]

/**
 * The show's: Storm's End opens with its castle's record (18), held by
 * Stannis until his death (50), Edmure is lord at Hoster's funeral (23),
 * Walder holds Riverrun from 30 save between 55 and 58, the season's end
 * hands Winterfell to Jon and Highgarden to Olenna, Highgarden is vacant
 * from her death (63), and Pyke from Euron's (72). Season 8 seats Sansa at
 * Winterfell (68), Gendry at Storm's End (71) and Bronn at Highgarden (73).
 */
const EP_ROBIN = [...NED, 'robin-arryn']
const EP_TYWIN = EP_ROBIN.toSpliced(1, 0, 'tywin-lannister')
const EP_NO_NED = EP_TYWIN.with(0, V)
const EP_ROBB = EP_TYWIN.with(0, 'robb-stark')
const EP_BALON = [...EP_ROBB, 'balon-greyjoy']
const EP_STORMS_END = [...EP_BALON, 'stannis-baratheon']
const EP_FUNERAL = EP_STORMS_END.toSpliced(2, 0, 'edmure-tully')
const EP_NO_ROBB = EP_FUNERAL.with(0, V)
const EP_ROOSE = EP_NO_ROBB.with(0, 'roose-bolton').with(2, 'walder-frey')
const EP_MACE = EP_ROOSE.toSpliced(4, 0, 'mace-tyrell')
const EP_NO_TYWIN = EP_MACE.with(1, V)
const EP_DORAN = EP_NO_TYWIN.toSpliced(5, 0, 'doran-martell')
const EP_NO_STANNIS = EP_DORAN.with(7, V)
const EP_NO_DORAN = EP_NO_STANNIS.with(5, V)
const EP_RAMSAY = EP_NO_DORAN.with(0, 'ramsay-snow').with(6, V)
const EP_EURON = EP_RAMSAY.with(2, V).with(6, 'euron-greyjoy')
const EP_RETAKEN = EP_EURON.with(2, 'walder-frey')
const EP_NO_RAMSAY = EP_RETAKEN.with(0, V)
const EP_END = EP_NO_RAMSAY.with(0, 'jon-snow')
  .with(2, V)
  .with(4, 'olenna-tyrell')
const EP_NO_OLENNA = EP_END.with(4, V)
const EP_SANSA = EP_NO_OLENNA.with(0, 'sansa-stark')
const EP_GENDRY = EP_SANSA.with(7, 'gendry')
const EP_NO_EURON = EP_GENDRY.with(6, V)
const EP_BRONN = EP_NO_EURON.with(4, 'bronn')

const EPISODES: Steps = [
  [5, EP_ROBIN],
  [7, EP_TYWIN],
  [9, EP_NO_NED],
  [10, EP_ROBB],
  [12, EP_BALON],
  [18, EP_STORMS_END],
  [23, EP_FUNERAL],
  [29, EP_NO_ROBB],
  [30, EP_ROOSE],
  [32, EP_MACE],
  [40, EP_NO_TYWIN],
  [44, EP_DORAN],
  [50, EP_NO_STANNIS],
  [51, EP_NO_DORAN],
  [52, EP_RAMSAY],
  [55, EP_EURON],
  [58, EP_RETAKEN],
  [59, EP_NO_RAMSAY],
  [60, EP_END],
  [63, EP_NO_OLENNA],
  [68, EP_SANSA],
  [71, EP_GENDRY],
  [72, EP_NO_EURON],
  [73, EP_BRONN],
]

/** The seats a character's page links at a bookmark, in English. */
function seatLinksAt(id: string, bookmark: Bookmark): unknown {
  const page = characterPage(id, readerFor(THRONES.archive, bookmark, 'en'))

  return page !== undefined && 'detail' in page ?
      page.detail.facts.seats
    : undefined
}

describe('the Lords Paramount', () => {
  it.each(edges(CHAPTERS))(
    'seat at chapter $at what the books have told',
    ({ at, before, seats }) => {
      expect(seatsAt(chapter(at - 1))).toStrictEqual(before)
      expect(seatsAt(chapter(at))).toStrictEqual(seats)
    },
  )

  // The show's first change comes after Lord Eddard has held his seat
  // since episode 1.
  it.each(edges(EPISODES))(
    'seat at episode $at what the show has told',
    ({ at, before = NED, seats }) => {
      expect(seatsAt(episode(at - 1))).toStrictEqual(before)
      expect(seatsAt(episode(at))).toStrictEqual(seats)
    },
  )

  it('opens with Lord Eddard in both media', () => {
    expect(seatsAt(chapter(1))).toBeUndefined()
    expect(seatsAt(chapter(2))).toStrictEqual(NED)
    expect(seatsAt(episode(1))).toStrictEqual(NED)
  })

  // Neither medium tells a change past these: the books to the end of the
  // stage, the show to its last episode.
  it.each([
    [chapter(344), EMMON],
    [episode(73), EP_BRONN],
  ] as const)('holds its seats at %o', (at, seats) => {
    expect(seatsAt(at)).toStrictEqual(seats)
  })

  // Season 7 (#2574): only Olenna's death moves a seat. Jon keeps
  // Winterfell while Sansa rules for him, the Unsullied's taking of Casterly
  // Rock seats no one, Randyll is promised the Wardenship of the South, not
  // Highgarden, and the Freys poisoned at 61 hold no seat.
  it.each([
    [60, EP_END],
    [61, EP_END],
    [62, EP_END],
    [63, EP_NO_OLENNA],
    [67, EP_NO_OLENNA],
  ] as const)('holds its seats through season 7 at episode %i', (at, seats) => {
    expect(seatsAt(episode(at))).toStrictEqual(seats)
  })

  it('keeps Winterfell with Jon through season 7, and Sansa unseated', () => {
    const seat = [{ id: 'lords-paramount', title: 'Winterfell' }]

    expect(seatLinksAt('jon-snow', episode(61))).toStrictEqual(seat)
    expect(seatLinksAt('jon-snow', episode(67))).toStrictEqual(seat)
    expect(seatLinksAt('sansa-stark', episode(62))).toBeUndefined()
    expect(seatLinksAt('sansa-stark', episode(67))).toBeUndefined()
  })

  // Season 8 (#2660), in both locales, each change before and at its
  // episode; a book reader at the last chapter meets none of it.
  it.each(
    LOCALES.flatMap((locale) =>
      (
        [
          [episode(67), EP_NO_OLENNA],
          [episode(68), EP_SANSA],
          [episode(70), EP_SANSA],
          [episode(71), EP_GENDRY],
          [episode(72), EP_NO_EURON],
          [episode(73), EP_BRONN],
          [chapter(344), EMMON],
        ] as const
      ).map(([at, seats]) => ({ at, locale, seats })),
    ),
  )('holds its season-8 seats in $locale at $at', ({ at, locale, seats }) => {
    expect(seatsAt(at, locale)).toStrictEqual(seats)
  })

  it.each(LOCALES)(
    'describes the Six Kingdoms from 73 alone in %s',
    (locale) => {
      const textAt = (at: Bookmark): string | undefined =>
        powerPage(readerFor(THRONES.archive, at, locale)).bodies.find(
          ({ id }) => id === 'lords-paramount',
        )?.description
      const [seven, six] = LORDS_PARAMOUNT.description

      expect(textAt(episode(72))).toBe(seven.value[locale])
      expect(textAt(episode(73))).toBe(six?.value[locale])
      expect(textAt(chapter(344))).toBe(seven.value[locale])
    },
  )

  it('moves Winterfell from Jon to Sansa at 68', () => {
    const seat = [{ id: 'lords-paramount', title: 'Winterfell' }]

    expect(seatLinksAt('jon-snow', episode(68))).toBeUndefined()
    expect(seatLinksAt('sansa-stark', episode(68))).toStrictEqual(seat)
    // Queen in the North from 73, she keeps the castle.
    expect(seatLinksAt('sansa-stark', episode(73))).toStrictEqual(seat)
    expect(seatLinksAt('sansa-stark', chapter(344))).toBeUndefined()
  })

  it('links Gendry’s page to Storm’s End from 71, in the show alone', () => {
    const seat = [{ id: 'lords-paramount', title: 'Storm’s End' }]

    expect(seatLinksAt('gendry', episode(70))).toBeUndefined()
    expect(seatLinksAt('gendry', episode(71))).toStrictEqual(seat)
    expect(seatLinksAt('gendry', episode(73))).toStrictEqual(seat)
    expect(seatLinksAt('gendry', chapter(344))).toBeUndefined()
  })

  // The Dragonpit names them with no title the episode speaks (#2660).
  it('seats neither Edmure, Yara nor Tyrion in a castle at 73', () => {
    expect(seatLinksAt('edmure-tully', episode(73))).toBeUndefined()
    expect(seatLinksAt('asha-greyjoy', episode(73))).toBeUndefined()
    expect(seatLinksAt('tyrion-lannister', episode(73))).toStrictEqual([
      {
        id: 'iron-throne',
        body: 'Iron Throne and small council',
        title: 'Hand',
      },
    ])
  })

  it('names the body and titles every seat in Italian', () => {
    const body = powerPage(
      readerFor(THRONES.archive, chapter(344), 'it'),
    ).bodies.find(({ id }) => id === 'lords-paramount')

    expect(body?.name).toBe('Lord supremi')
    expect(body?.kind).toBe('council')
    expect(body?.ended).toBe(false)
    expect(body?.seats.map(({ title }) => title)).toStrictEqual([
      'Grande Inverno',
      'Castel Granito',
      'Delta delle Acque',
      'Nido dell’Aquila',
      'Alto Giardino',
      'Lancia del Sole',
      'Pyke',
      'Capo Tempesta',
    ])
  })

  it('links Roose’s page to Winterfell in the books, and in the show until his death', () => {
    const seat = [{ id: 'lords-paramount', title: 'Winterfell' }]

    expect(seatLinksAt('roose-bolton', chapter(196))).toBeUndefined()
    expect(seatLinksAt('roose-bolton', chapter(197))).toStrictEqual(seat)
    expect(seatLinksAt('roose-bolton', chapter(344))).toStrictEqual(seat)
    expect(seatLinksAt('roose-bolton', episode(29))).toBeUndefined()
    expect(seatLinksAt('roose-bolton', episode(30))).toStrictEqual(seat)
    expect(seatLinksAt('roose-bolton', episode(51))).toStrictEqual(seat)
    expect(seatLinksAt('roose-bolton', episode(52))).toBeUndefined()
  })

  it('links Riverrun to each medium’s Frey alone', () => {
    const seat = [{ id: 'lords-paramount', title: 'Riverrun' }]

    expect(seatLinksAt('walder-frey', episode(30))).toStrictEqual(seat)
    expect(seatLinksAt('walder-frey', episode(55))).toBeUndefined()
    expect(seatLinksAt('walder-frey', episode(58))).toStrictEqual(seat)
    expect(seatLinksAt('walder-frey', chapter(344))).toBeUndefined()
    expect(seatLinksAt('emmon-frey', chapter(269))).toBeUndefined()
    expect(seatLinksAt('emmon-frey', chapter(270))).toStrictEqual(seat)
    expect(seatLinksAt('emmon-frey', chapter(344))).toStrictEqual(seat)
    expect(seatLinksAt('emmon-frey', episode(60))).toBeUndefined()
  })

  it('links Stannis’s page to Storm’s End in both media', () => {
    const seat = [{ id: 'lords-paramount', title: 'Storm’s End' }]

    expect(seatLinksAt('stannis-baratheon', chapter(117))).toBeUndefined()
    expect(seatLinksAt('stannis-baratheon', chapter(118))).toStrictEqual(seat)
    expect(seatLinksAt('stannis-baratheon', chapter(344))).toStrictEqual(seat)
    expect(seatLinksAt('stannis-baratheon', episode(17))).toBeUndefined()
    expect(seatLinksAt('stannis-baratheon', episode(18))).toStrictEqual(seat)
    expect(seatLinksAt('stannis-baratheon', episode(49))).toStrictEqual(seat)
    expect(seatLinksAt('stannis-baratheon', episode(50))).toBeUndefined()
  })

  it('unlinks Olenna’s page from Highgarden at her death', () => {
    const seat = [{ id: 'lords-paramount', title: 'Highgarden' }]

    expect(seatLinksAt('olenna-tyrell', episode(59))).toBeUndefined()
    expect(seatLinksAt('olenna-tyrell', episode(60))).toStrictEqual(seat)
    expect(seatLinksAt('olenna-tyrell', episode(62))).toStrictEqual(seat)
    expect(seatLinksAt('olenna-tyrell', episode(63))).toBeUndefined()
  })

  it('unlinks Euron’s page from Pyke at his death in the show alone', () => {
    const seat = [{ id: 'lords-paramount', title: 'Pyke' }]

    expect(seatLinksAt('euron-greyjoy', episode(55))).toStrictEqual(seat)
    expect(seatLinksAt('euron-greyjoy', episode(71))).toStrictEqual(seat)
    expect(seatLinksAt('euron-greyjoy', episode(72))).toBeUndefined()
    expect(seatLinksAt('euron-greyjoy', chapter(344))).toStrictEqual(seat)
  })

  it('links Cersei’s page to Casterly Rock in the books alone', () => {
    const seat = [{ id: 'lords-paramount', title: 'Casterly Rock' }]

    expect(seatLinksAt('cersei-lannister', chapter(232))).toBeUndefined()
    expect(seatLinksAt('cersei-lannister', chapter(233))).toStrictEqual(seat)
    // A captive of the Faith from 269, she keeps it.
    expect(seatLinksAt('cersei-lannister', chapter(344))).toStrictEqual(seat)
    expect(seatLinksAt('cersei-lannister', episode(59))).toBeUndefined()
  })

  it('leaks nothing on either side of any of its gates', () => {
    expect(
      powerLeaks(THRONES, bodyGates(THRONES, LORDS_PARAMOUNT)),
    ).toStrictEqual([])
  })
})
