import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import { characterPage } from '~/server/archive/pages.server'
import { powerPage } from '~/server/archive/power.server'
import { readerFor } from '~/server/archive/reader.server'
import {
  bodyGates,
  edges,
  powerLeaks,
  seatsOf,
  type Steps,
  V,
} from '~/test/power'
import { loadedSeries } from '~/test/series'

import { NIGHTS_WATCH } from './nights-watch'

const THRONES = loadedSeries('game-of-thrones')

/** The officers' seats at a bookmark: holder ids, `vacant` or `unknown`. */
const seatsAt = (bookmark: Bookmark): string[] | undefined =>
  seatsOf(THRONES, 'nights-watch', bookmark)

const chapter = (at: number): Bookmark => ({ mode: 'chapter', chapter: at })
const episode = (at: number): Bookmark => ({ mode: 'episode', episode: at })

/**
 * The books' seats, in the page's order: Lord Commander, First Ranger,
 * First Builder, head of the stewards, maester, each listed once told.
 * Benjen stays First Ranger while missing, and Jon Lord Commander once
 * left for dead at chapter 341, which tells no death.
 */
const MET = ['jeor-mormont', 'benjen-stark']
const SUPPER = [...MET, 'bowen-marsh', 'aemon']
const SWORN = [...MET, 'othell-yarwyck', 'bowen-marsh', 'aemon']
const NO_MORMONT = SWORN.with(0, V)
const CHOSEN = SWORN.with(0, 'jon-snow')
const NO_AEMON = CHOSEN.with(4, V)

const CHAPTERS: Steps = [
  [20, MET],
  [22, SUPPER],
  [49, SWORN],
  [177, NO_MORMONT],
  [223, CHOSEN],
  [261, NO_AEMON],
]

/**
 * The show's: the stewards' seat opens with Bowen Marsh on screen at 41,
 * Ser Alliser is First Ranger from 43, and the hangings at 53 empty every
 * seat the mutiny had left standing.
 */
const EP_MET = ['jeor-mormont', 'benjen-stark', 'aemon']
const EP_SWORN = ['jeor-mormont', 'benjen-stark', 'othell-yarwyck', 'aemon']
const EP_NO_MORMONT = EP_SWORN.with(0, V)
const EP_STEWARDS = [
  V,
  'benjen-stark',
  'othell-yarwyck',
  'bowen-marsh',
  'aemon',
]
const EP_CHOSEN = EP_STEWARDS.with(0, 'jon-snow')
const EP_FIRST_RANGER = EP_CHOSEN.with(1, 'alliser-thorne')
const EP_NO_AEMON = EP_FIRST_RANGER.with(4, V)
const EP_KILLED = EP_NO_AEMON.with(0, V)
const EP_WOKEN = EP_NO_AEMON
const EP_HANGED = [V, V, V, V, V]

const EPISODES: Steps = [
  [3, EP_MET],
  [7, EP_SWORN],
  [24, EP_NO_MORMONT],
  [41, EP_STEWARDS],
  [42, EP_CHOSEN],
  [43, EP_FIRST_RANGER],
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

  // Neither medium tells a change past these, to the end of the stage.
  it.each([
    [chapter(344), NO_AEMON],
    [episode(60), EP_HANGED],
  ] as const)('holds its seats at %o', (at, seats) => {
    expect(seatsAt(at)).toStrictEqual(seats)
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

  it('leaks nothing on either side of any of its gates', () => {
    expect(powerLeaks(THRONES, bodyGates(THRONES, NIGHTS_WATCH))).toStrictEqual(
      [],
    )
  })
})
