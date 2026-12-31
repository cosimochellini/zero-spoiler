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

import { NIGHTS_WATCH } from './nights-watch'

const THRONES = loadedSeries('game-of-thrones')

/** The officers' seats at a bookmark: holder ids, `vacant` or `unknown`. */
const seatsAt = (
  bookmark: Bookmark,
  locale: Locale = 'en',
): string[] | undefined =>
  seatsIn(THRONES, 'nights-watch', { bookmark, locale })

const chapter = (at: number): Bookmark => ({ mode: 'chapter', chapter: at })
const episode = (at: number): Bookmark => ({ mode: 'episode', episode: at })

/**
 * The books' seats, in the page's order: Lord Commander, First Ranger,
 * First Builder, head of the stewards, maester, each listed once told.
 * Benjen stays First Ranger while missing, until Black Jack Bulwer leads a
 * ranging at 300; Aemon's seat empties when he leaves for Oldtown at 231;
 * and Jon stays Lord Commander once left for dead at chapter 341, which
 * tells no death.
 */
const MET = ['jeor-mormont', 'benjen-stark']
const SUPPER = [...MET, 'bowen-marsh', 'aemon']
const SWORN = [...MET, 'othell-yarwyck', 'bowen-marsh', 'aemon']
const NO_MORMONT = SWORN.with(0, V)
const CHOSEN = SWORN.with(0, 'jon-snow')
const NO_AEMON = CHOSEN.with(4, V)
const BULWER = NO_AEMON.with(1, 'jack-bulwer')
const NO_BULWER = NO_AEMON.with(1, V)

const CHAPTERS: Steps = [
  [20, MET],
  [22, SUPPER],
  [49, SWORN],
  [177, NO_MORMONT],
  [223, CHOSEN],
  [231, NO_AEMON],
  [300, BULWER],
  [303, NO_BULWER],
]

/**
 * The show's: the First Builder's seat opens with Othell named at 37 and
 * the stewards' with Bowen speaking at 45, Ser Alliser is First Ranger
 * from 43, and the hangings at 53 empty every seat the mutiny had left
 * standing.
 */
const EP_MET = ['jeor-mormont', 'benjen-stark', 'aemon']
const EP_NO_MORMONT = EP_MET.with(0, V)
const EP_BUILDER = [V, 'benjen-stark', 'othell-yarwyck', 'aemon']
const EP_CHOSEN = EP_BUILDER.with(0, 'jon-snow')
const EP_FIRST_RANGER = EP_CHOSEN.with(1, 'alliser-thorne')
const EP_STEWARDS = EP_FIRST_RANGER.toSpliced(3, 0, 'bowen-marsh')
const EP_NO_AEMON = EP_STEWARDS.with(4, V)
const EP_KILLED = EP_NO_AEMON.with(0, V)
const EP_WOKEN = EP_NO_AEMON
const EP_HANGED = [V, V, V, V, V]

const EPISODES: Steps = [
  [3, EP_MET],
  [24, EP_NO_MORMONT],
  [37, EP_BUILDER],
  [42, EP_CHOSEN],
  [43, EP_FIRST_RANGER],
  [45, EP_STEWARDS],
  [47, EP_NO_AEMON],
  [50, EP_KILLED],
  [52, EP_WOKEN],
  [53, EP_HANGED],
]

/** The seats a character's page links at a bookmark, in English. */
function seatLinksAt(id: string, bookmark: Bookmark): unknown {
  const page = characterPage(id, readerFor(THRONES.archive, bookmark, 'en'))

  return page !== undefined && 'detail' in page ?
      page.detail.facts.seats
    : undefined
}

describe('the Night’s Watch officers', () => {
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

  // Neither medium tells a change past these, to the end of the stage. In
  // season 7 (#2574) Edd commands the Watch as acting Lord Commander, which
  // takes no seat, and no officer is named.
  it.each([
    [chapter(344), NO_BULWER],
    [episode(60), EP_HANGED],
    [episode(61), EP_HANGED],
    [episode(67), EP_HANGED],
  ] as const)('holds its seats at %o', (at, seats) => {
    expect(seatsAt(at)).toStrictEqual(seats)
  })

  it('seats Edd nowhere as acting Lord Commander', () => {
    expect(seatLinksAt('eddison-tollett', episode(67))).toBeUndefined()
    expect(seatLinksAt('eddison-tollett', episode(69))).toBeUndefined()
  })

  // Season 8 (#2660), in both locales, changes no seat: Edd dies at 70
  // holding none, and Jon goes back to the Watch at 73 as a brother.
  it.each(
    LOCALES.flatMap((locale) =>
      (
        [
          [episode(67), EP_HANGED],
          [episode(68), EP_HANGED],
          [episode(70), EP_HANGED],
          [episode(72), EP_HANGED],
          [episode(73), EP_HANGED],
          [chapter(344), NO_BULWER],
        ] as const
      ).map(([at, seats]) => ({ at, locale, seats })),
    ),
  )('holds its season-8 seats in $locale at $at', ({ at, locale, seats }) => {
    expect(seatsAt(at, locale)).toStrictEqual(seats)
  })

  it('seats Jon on no officer’s chair when he goes back to the Watch', () => {
    expect(seatLinksAt('jon-snow', episode(73))).toBeUndefined()
  })

  it('names the order and titles every seat in Italian', () => {
    const body = powerPage(
      readerFor(THRONES.archive, chapter(344), 'it'),
    ).bodies.find(({ id }) => id === 'nights-watch')

    expect(body?.name).toBe('Guardiani della notte')
    expect(body?.kind).toBe('chain')
    expect(body?.ended).toBe(false)
    expect(body?.seats.map(({ title }) => title)).toStrictEqual([
      'Lord Comandante',
      'Primo Ranger',
      'Primo Costruttore',
      'Capo degli attendenti',
      'Maestro di Castello Nero',
    ])
  })

  it('links Jon’s page to the Lord Commander’s seat in each medium', () => {
    const seat = [{ id: 'nights-watch', title: 'Lord Commander' }]

    expect(seatLinksAt('jon-snow', chapter(222))).toBeUndefined()
    expect(seatLinksAt('jon-snow', chapter(223))).toStrictEqual(seat)
    expect(seatLinksAt('jon-snow', chapter(344))).toStrictEqual(seat)
    expect(seatLinksAt('jon-snow', episode(41))).toBeUndefined()
    expect(seatLinksAt('jon-snow', episode(42))).toStrictEqual(seat)
    expect(seatLinksAt('jon-snow', episode(50))).toBeUndefined()
    expect(seatLinksAt('jon-snow', episode(52))).toStrictEqual(seat)
    expect(seatLinksAt('jon-snow', episode(53))).toBeUndefined()
  })

  it('links Ser Alliser’s page to the First Ranger’s seat in the show alone', () => {
    const seat = [{ id: 'nights-watch', title: 'First Ranger' }]

    expect(seatLinksAt('alliser-thorne', episode(42))).toBeUndefined()
    expect(seatLinksAt('alliser-thorne', episode(43))).toStrictEqual(seat)
    expect(seatLinksAt('alliser-thorne', episode(52))).toStrictEqual(seat)
    expect(seatLinksAt('alliser-thorne', episode(53))).toBeUndefined()
    expect(seatLinksAt('alliser-thorne', chapter(344))).toBeUndefined()
  })

  it('links Black Jack Bulwer’s page to the First Ranger’s seat until his death', () => {
    const seat = [{ id: 'nights-watch', title: 'First Ranger' }]

    expect(seatLinksAt('jack-bulwer', chapter(300))).toStrictEqual(seat)
    expect(seatLinksAt('jack-bulwer', chapter(302))).toStrictEqual(seat)
    expect(seatLinksAt('jack-bulwer', chapter(303))).toBeUndefined()
  })

  it('leaks nothing on either side of any of its gates', () => {
    expect(powerLeaks(THRONES, bodyGates(THRONES, NIGHTS_WATCH))).toStrictEqual(
      [],
    )
  })
})
