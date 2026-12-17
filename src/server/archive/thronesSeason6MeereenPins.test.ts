import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { sidesOf, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * The earlier Meereen records' waiting pins written in the sixth stage
 * (#1988, the inventory's section 6): each step at the episode and chapter
 * that tell it, with the English role it takes the place of, by hand from
 * the wikis, never read from the archive; `source` for one medium alone. A
 * book step's episode is the stage's episode at the same point: it only
 * orders the step.
 */
const ROLES: {
  chapter: number
  en: string
  episode: number
  id: string
  it: string
  source?: Unit
  was: string
}[] = [
  // Daenerys I of A Dance with Dragons.
  {
    id: 'barristan-selmy',
    was: 'Knight in Daenerys’s service',
    en: 'Lord Commander of Daenerys’s Queensguard',
    it: 'Lord comandante della Guardia della Regina di Daenerys',
    episode: 51,
    chapter: 274,
    source: 'chapter',
  },
  // Daenerys VII: the wedding.
  {
    id: 'daenerys-targaryen',
    was: 'Queen ruling Meereen, betrothed to Hizdahr zo Loraq',
    en: 'Queen ruling Meereen, wife of Hizdahr zo Loraq',
    it: 'Regina al governo di Meereen, moglie di Hizdahr zo Loraq',
    episode: 56,
    chapter: 315,
    source: 'chapter',
  },
  {
    id: 'hizdahr-zo-loraq',
    was: 'Queen Daenerys’s betrothed',
    en: 'Queen Daenerys’s husband',
    it: 'Marito della regina Daenerys',
    episode: 56,
    chapter: 315,
    source: 'chapter',
  },
  // Daenerys VIII: the hostages given for the peace.
  {
    id: 'daario-naharis',
    was: 'Sellsword captain',
    en: 'Captain of the Stormcrows, a hostage of the Yunkai’i',
    it: 'Capitano dei Corvi della Tempesta, ostaggio degli Yunkai’i',
    episode: 54,
    chapter: 322,
    source: 'chapter',
  },
  // Daenerys VIII: he is king by now.
  {
    id: 'hizdahr-zo-loraq',
    was: 'Queen Daenerys’s husband',
    en: 'King of Meereen, Queen Daenerys’s husband',
    it: 'Re di Meereen, marito della regina Daenerys',
    episode: 57,
    chapter: 322,
    source: 'chapter',
  },
  // The Queensguard: the king without his queen.
  {
    id: 'hizdahr-zo-loraq',
    was: 'King of Meereen, Queen Daenerys’s husband',
    en: 'King of Meereen, ruling the city without Daenerys',
    it: 'Re di Meereen, al governo della città senza Daenerys',
    episode: 58,
    chapter: 327,
    source: 'chapter',
  },
  // The Queen's Hand.
  {
    id: 'hizdahr-zo-loraq',
    was: 'King of Meereen, ruling the city without Daenerys',
    en: 'King of Meereen, deposed by Ser Barristan',
    it: 'Re di Meereen deposto da ser Barristan',
    episode: 58,
    chapter: 342,
    source: 'chapter',
  },
  {
    id: 'grey-worm',
    was: 'Unsullied officer',
    en: 'Commander of the Unsullied, on the council ruling Meereen',
    it: 'Comandante degli Immacolati, nel consiglio che governa Meereen',
    episode: 58,
    chapter: 342,
    source: 'chapter',
  },
  // "Mother's Mercy" and Daenerys X, both media.
  {
    id: 'daenerys-targaryen',
    was: 'Queen of Meereen, flown out of the city on Drogon’s back',
    en: 'Queen of Meereen, found by the Dothraki in the Dothraki Sea',
    it: 'Regina di Meereen, trovata dai Dothraki nel Mare Dothraki',
    episode: 50,
    chapter: 343,
  },
]

/**
 * The two attacks on Meereen: the besiegers' trebuchets in The Queen's
 * Hand, and the masters' fleet in "No One".
 */
const VISITS: { chapter: number; en: string; episode: number; source: Unit }[] =
  [
    { episode: 57, chapter: 342, source: 'chapter', en: 'fling corpses' },
    {
      episode: 58,
      chapter: 344,
      source: 'episode',
      en: 'A fleet from Astapor',
    },
  ]

/**
 * The status each medium leaves these cards at, at its own end: the show's
 * deaths are never told to a reader of the books.
 */
const ENDS: { books: CharacterStatus; id: string; show: CharacterStatus }[] = [
  { id: 'barristan-selmy', show: 'deceased', books: 'alive' },
  { id: 'daario-naharis', show: 'alive', books: 'captured' },
  { id: 'daenerys-targaryen', show: 'deceased', books: 'alive' },
  { id: 'drogon', show: 'alive', books: 'alive' },
  { id: 'grazdan-mo-eraz', show: 'deceased', books: 'alive' },
  { id: 'grey-worm', show: 'alive', books: 'alive' },
  { id: 'hizdahr-zo-loraq', show: 'deceased', books: 'captured' },
  { id: 'missandei', show: 'deceased', books: 'alive' },
  { id: 'rhaegal', show: 'deceased', books: 'alive' },
  { id: 'viserion', show: 'deceased', books: 'alive' },
]

/** A medium's last count, past every number that orders a row. */
function endOf(unit: Unit): Bookmark {
  return unit === 'chapter' ?
      { mode: 'chapter', chapter: archive.series.chapterCeiling }
    : { mode: 'episode', episode: archive.series.episodeCeiling }
}

function otherEnd(source: Unit): Bookmark {
  return endOf(source === 'chapter' ? 'episode' : 'chapter')
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** The role, or the status, a reader at this bookmark sees on this record. */
function seen(
  id: string,
  field: 'role' | 'status',
  bookmark: Bookmark,
): unknown {
  return archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(id),
    field,
  )
}

/** Meereen's page as this reader is sent it. */
function meereenAt(bookmark: Bookmark): string {
  return JSON.stringify(
    placePage('meereen', readerFor(archive, bookmark, 'en')) ?? null,
  )
}

describe.each(
  ROLES.flatMap((step) =>
    sidesOf(step, archive.series).map((side) => ({ ...step, ...side })),
  ),
)(
  '$id: role “$en” by $unit',
  ({ before, en, id, it: italian, reached, was }) => {
    it('at its pin, after the role before it', () => {
      expect(seen(id, 'role', before)).toMatchObject({ en: was })
      expect(seen(id, 'role', reached)).toStrictEqual({ en, it: italian })
    })
  },
)

describe('the steps one medium alone tells', () => {
  it.each(ROLES.filter(({ source }) => source !== undefined))(
    'never gives $id “$en” in the other medium',
    ({ en, id, source }) => {
      // Every bookmark of the other medium, so a later step hides no leak.
      const { chapterCeiling, episodeCeiling } = archive.series
      const bookmarks =
        source === 'chapter' ?
          Array.from({ length: episodeCeiling }, (_, at) => ({
            mode: 'episode' as const,
            episode: at + 1,
          }))
        : Array.from({ length: chapterCeiling }, (_, at) => ({
            mode: 'chapter' as const,
            chapter: at + 1,
          }))

      expect(
        bookmarks.filter((bookmark) =>
          JSON.stringify(seen(id, 'role', bookmark) ?? null).includes(
            JSON.stringify(en),
          ),
        ),
      ).toStrictEqual([])
    },
  )
})

describe('Daario among the hostages', () => {
  it.each([
    { chapter: 321, status: 'alive' },
    { chapter: 322, status: 'captured' },
  ])('is $status at chapter $chapter', ({ chapter, status }) => {
    expect(seen('daario-naharis', 'status', { mode: 'chapter', chapter })).toBe(
      status,
    )
  })
})

describe.each(ENDS)('$id at the end of each medium', ({ books, id, show }) => {
  it(`is ${show} in the show and ${books} in the books`, () => {
    expect(seen(id, 'status', endOf('episode'))).toBe(show)
    expect(seen(id, 'status', endOf('chapter'))).toBe(books)
  })
})

describe('the attacks on Meereen', () => {
  it.each(
    VISITS.flatMap((visit) =>
      sidesOf(visit, archive.series).map((side) => ({ ...visit, ...side })),
    ),
  )('tells “$en” at its $unit, not one before', ({ before, en, reached }) => {
    expect(meereenAt(before)).not.toContain(en)
    expect(meereenAt(reached)).toContain(en)
  })

  it.each(VISITS)('never tells “$en” in the other medium', ({ en, source }) => {
    expect(meereenAt(otherEnd(source))).not.toContain(en)
  })
})
