import { describe, expect, it } from 'vitest'

import { BODIES } from '~/data/series/game-of-thrones/power'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { factionIndex, factionPage } from '~/server/archive/factions.server'
import { characterPage } from '~/server/archive/pages.server'
import { powerPage } from '~/server/archive/power.server'
import { readerFor } from '~/server/archive/reader.server'
import {
  bodyGates,
  edges,
  powerLeaks,
  seatsIn,
  type Steps,
  U,
  V,
} from '~/test/power'
import { loadedSeries } from '~/test/series'

import { IRON_THRONE } from './iron-throne'

const THRONES = loadedSeries('game-of-thrones')

/** The body's seats at a bookmark: holder ids, `vacant` or `unknown`. */
const seatsAt = (
  bookmark: Bookmark,
  locale: Locale = 'en',
): string[] | undefined => seatsIn(THRONES, 'iron-throne', { bookmark, locale })

const chapter = (at: number): Bookmark => ({ mode: 'chapter', chapter: at })
const episode = (at: number): Bookmark => ({ mode: 'episode', episode: at })

/**
 * The seats in the page's order, each listed once told: the monarch, the
 * Hand, the masters of coin, whisperers and laws, the master of ships (told
 * last, in season 4 and A Feast for Crows) and the Grand Maester.
 */
const OPENED = ['robert-baratheon', 'eddard-stark', 'petyr-baelish']
const TABLE = [...OPENED, 'varys', 'renly-baratheon', 'pycelle']
const RESIGNED = TABLE.with(1, V)
const REINSTATED = TABLE
const ARRESTED = TABLE.with(0, 'joffrey-baratheon').with(1, V).with(4, V)
const TYWIN = ARRESTED.with(1, 'tywin-lannister')
const COIN = TYWIN.with(2, 'tyrion-lannister')
const POISONED = COIN.with(0, V).with(2, V)
const TOMMEN = POISONED.with(0, 'tommen-baratheon')
const SHOT = TOMMEN.with(1, V)

/**
 * The books': Gyles takes the coin at 233, Jaime names the office of ships
 * at 242 before anyone holds it, Cersei's council sits at 243, she remakes
 * it at 265, it falls apart at 269 and Kevan's sits at 326. Pycelle dies in
 * the epilogue.
 */
const GYLES = SHOT.with(2, 'gyles-rosby')
const SHIPS_TOLD = GYLES.toSpliced(5, 0, U)
const CERSEIS = [
  'tommen-baratheon',
  'harys-swyft',
  'gyles-rosby',
  'qyburn',
  'orton-merryweather',
  'aurane-waters',
  'pycelle',
]
const REMADE = CERSEIS.with(1, 'orton-merryweather')
  .with(2, 'harys-swyft')
  .with(4, V)
const FALLEN = REMADE.with(1, V).with(3, V).with(5, V)
const KEVANS = FALLEN.with(1, 'mace-tyrell')
  .with(4, 'randyll-tarly')
  .with(5, 'paxter-redwyne')
const EPILOGUE = KEVANS.with(6, V)

const CHAPTERS: Steps = [
  [19, OPENED],
  [21, TABLE],
  [34, RESIGNED],
  [40, REINSTATED],
  [50, ARRESTED],
  [58, TYWIN],
  [163, COIN],
  [204, POISONED],
  [216, TOMMEN],
  [221, SHOT],
  [233, GYLES],
  [242, SHIPS_TOLD],
  [243, CERSEIS],
  [265, REMADE],
  [269, FALLEN],
  [326, KEVANS],
  [344, EPILOGUE],
]

/**
 * The show's: Mace is master of ships from 36, when the show first names
 * the office, and master of coin from 42; the Hand stays vacant until
 * Kevan takes it at 48. The sept burns at 60, Cersei takes the throne with
 * Qyburn as Hand, and both die at 72. King Bran's council sits at 73, with
 * no masters of whisperers or laws.
 */
const EP_TOMMEN = TOMMEN.toSpliced(5, 0, 'mace-tyrell')
const EP_SHOT = EP_TOMMEN.with(1, V)
const EP_COUNCIL = EP_SHOT.with(2, 'mace-tyrell').with(3, 'qyburn')
const EP_KEVAN = EP_COUNCIL.with(1, 'kevan-lannister')
const EP_SEPT = ['cersei-lannister', 'qyburn', V, 'qyburn', V, V, V]
const EP_BELLS = [V, V, V, V, V, V, V]
const EP_BRAN = [
  'bran-stark',
  'tyrion-lannister',
  'bronn',
  V,
  V,
  'davos-seaworth',
  'samwell-tarly',
]

const EPISODES: Steps = [
  [3, TABLE],
  [5, RESIGNED],
  [6, REINSTATED],
  [7, ARRESTED],
  [10, TYWIN],
  [23, COIN],
  [32, POISONED],
  [35, TOMMEN],
  [36, EP_TOMMEN],
  [40, EP_SHOT],
  [42, EP_COUNCIL],
  [48, EP_KEVAN],
  [60, EP_SEPT],
  [72, EP_BELLS],
  [73, EP_BRAN],
]

/** The body a seat link names, as a chain's links do. */
const THRONE = { id: 'iron-throne', body: 'Iron Throne and small council' }

/** The seats a character's page links at a bookmark, in English. */
function seatLinksAt(id: string, bookmark: Bookmark): unknown {
  const page = characterPage(id, readerFor(THRONES.archive, bookmark, 'en'))

  return page !== undefined && 'detail' in page ?
      page.detail.facts.seats
    : undefined
}

describe('the Iron Throne and the small council', () => {
  it.each(edges(CHAPTERS))(
    'seat at chapter $at what the books have told',
    ({ at, before, seats }) => {
      expect(seatsAt(chapter(at - 1))).toStrictEqual(before)
      expect(seatsAt(chapter(at))).toStrictEqual(seats)
    },
  )

  it.each(edges(EPISODES))(
    'seat at episode $at what the show has told',
    ({ at, before, seats }) => {
      expect(seatsAt(episode(at - 1))).toStrictEqual(before)
      expect(seatsAt(episode(at))).toStrictEqual(seats)
    },
  )

  // Neither medium tells a change past these, to the end of each.
  it.each([
    [chapter(344), EPILOGUE],
    [episode(73), EP_BRAN],
  ] as const)('holds its seats at %o', (at, seats) => {
    expect(seatsAt(at)).toStrictEqual(seats)
  })

  // Season 7 (#2574) moves no seat: Cersei keeps the throne with Qyburn as
  // her Hand, and the rest stays vacant. Euron commands her fleet and Tyrion
  // is Daenerys's Hand, neither a seat of the crown's council.
  it.each([60, 61, 67])(
    'holds its seats through season 7 at episode %i',
    (at) => {
      expect(seatsAt(episode(at))).toStrictEqual(EP_SEPT)
    },
  )

  it('seats neither Euron nor Tyrion on the council in season 7', () => {
    expect(seatLinksAt('euron-greyjoy', episode(67))).toStrictEqual([
      { id: 'lords-paramount', title: 'Pyke' },
    ])
    expect(seatLinksAt('tyrion-lannister', episode(67))).toBeUndefined()
  })

  // Season 8 (#2660), in both locales: the throne and the Hand stay with
  // Cersei and Qyburn until 72, and King Bran's council sits at 73. A book
  // reader at the last chapter meets none of it.
  it.each(
    LOCALES.flatMap((locale) =>
      (
        [
          [episode(67), EP_SEPT],
          [episode(68), EP_SEPT],
          [episode(71), EP_SEPT],
          [episode(72), EP_BELLS],
          [episode(73), EP_BRAN],
          [chapter(344), EPILOGUE],
        ] as const
      ).map(([at, seats]) => ({ at, locale, seats })),
    ),
  )('holds its season-8 seats in $locale at $at', ({ at, locale, seats }) => {
    expect(seatsAt(at, locale)).toStrictEqual(seats)
  })

  it.each([
    ['bran-stark', [{ ...THRONE, title: 'Monarch' }]],
    ['tyrion-lannister', [{ ...THRONE, title: 'Hand' }]],
    [
      'bronn',
      [
        { ...THRONE, title: 'Master of Coin' },
        { id: 'lords-paramount', title: 'Highgarden' },
      ],
    ],
    ['davos-seaworth', [{ ...THRONE, title: 'Master of Ships' }]],
    ['samwell-tarly', [{ ...THRONE, title: 'Grand Maester' }]],
  ] as const)(
    'links %s’s page to King Bran’s council at 73 alone',
    (id, seats) => {
      expect(seatLinksAt(id, episode(72))).toBeUndefined()
      expect(seatLinksAt(id, episode(73))).toStrictEqual(seats)
      expect(seatLinksAt(id, chapter(344))).toBeUndefined()
    },
  )

  it.each(LOCALES)(
    'describes the elected crown from 73 alone in %s',
    (locale) => {
      const textAt = (at: Bookmark): string | undefined =>
        powerPage(readerFor(THRONES.archive, at, locale)).bodies.find(
          ({ id }) => id === 'iron-throne',
        )?.description
      const [throne, crown] = IRON_THRONE.description

      expect(textAt(episode(72))).toBe(throne.value[locale])
      expect(textAt(episode(73))).toBe(crown?.value[locale])
      expect(textAt(chapter(344))).toBe(throne.value[locale])
    },
  )

  // The page's order (#2504): the throne first; later bodies follow.
  it('comes first on the page', () => {
    expect(BODIES[0]?.id).toBe('iron-throne')
  })

  it('opens nowhere before the small council is named', () => {
    expect(seatsAt(chapter(18))).toBeUndefined()
    expect(seatsAt(episode(2))).toBeUndefined()
  })

  it('names the body and titles every seat in Italian', () => {
    const body = powerPage(
      readerFor(THRONES.archive, chapter(344), 'it'),
    ).bodies.find(({ id }) => id === 'iron-throne')

    expect(body?.name).toBe('Trono di Spade e Concilio ristretto')
    expect(body?.kind).toBe('chain')
    expect(body?.ended).toBe(false)
    expect(body?.seats.map(({ title }) => title)).toStrictEqual([
      'Monarca',
      'Primo Cavaliere',
      'Maestro del conio',
      'Maestro dei sussurri',
      'Maestro delle leggi',
      'Maestro delle navi',
      'Gran Maestro',
    ])
  })

  // His Highgarden seat among the Lords Paramount (#2509) follows the
  // council's: until the sept burns in the show, to the end in the books.
  it('links Mace’s page to each medium’s seats', () => {
    const highgarden = { id: 'lords-paramount', title: 'Highgarden' }

    expect(seatLinksAt('mace-tyrell', episode(35))).toStrictEqual([highgarden])
    expect(seatLinksAt('mace-tyrell', episode(36))).toStrictEqual([
      { ...THRONE, title: 'Master of Ships' },
      highgarden,
    ])
    expect(seatLinksAt('mace-tyrell', episode(42))).toStrictEqual([
      { ...THRONE, title: 'Master of Coin' },
      { ...THRONE, title: 'Master of Ships' },
      highgarden,
    ])
    expect(seatLinksAt('mace-tyrell', episode(60))).toBeUndefined()
    expect(seatLinksAt('mace-tyrell', chapter(325))).toStrictEqual([highgarden])
    expect(seatLinksAt('mace-tyrell', chapter(326))).toStrictEqual([
      { ...THRONE, title: 'Hand' },
      highgarden,
    ])
  })

  it('links Paxter Redwyne’s page to the master of ships’ seat from 326', () => {
    const seat = [{ ...THRONE, title: 'Master of Ships' }]

    expect(seatLinksAt('paxter-redwyne', chapter(325))).toBeUndefined()
    expect(seatLinksAt('paxter-redwyne', chapter(326))).toStrictEqual(seat)
    expect(seatLinksAt('paxter-redwyne', chapter(344))).toStrictEqual(seat)
  })

  // A group of the ranks page alone: no faction record, so no faction page
  // and no tile on the factions' index, which the sitemap lists from.
  it('opens no faction page', () => {
    const r = readerFor(THRONES.archive, chapter(344), 'en')

    expect(THRONES.archive.getEntity('iron-throne')).toBeUndefined()
    expect(factionPage('iron-throne', r)).toBeUndefined()
    expect(factionIndex(r).open.map(({ id }) => id)).not.toContain(
      'iron-throne',
    )
  })

  it('leaks nothing on either side of any of its gates', () => {
    expect(powerLeaks(THRONES, bodyGates(THRONES, IRON_THRONE))).toStrictEqual(
      [],
    )
  })
})
