import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { sidesOf, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

type Field = 'affiliation' | 'role' | 'status'

/**
 * The earlier Riverlands and Iron Islands records checked against the sixth
 * stage (#1990, the inventory's section 8): each step at the episode and
 * chapter that tell it, with the English text it takes the place of, by hand
 * from the wikis, never read from the archive; `source` for one medium alone,
 * whose other number only orders the step.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  field: Field
  id: string
  it: string
  source?: Unit
  was: string
}[] = [
  // "No One": he orders the garrison to yield. Jaime VII sends him west.
  {
    id: 'edmure-tully',
    field: 'role',
    was: 'Son of Lord Hoster Tully, a prisoner of the Freys',
    en: 'Son of Lord Hoster Tully, who has yielded Riverrun to the Lannisters',
    it: 'Figlio di lord Hoster Tully, ha ceduto Delta delle Acque ai Lannister',
    episode: 58,
    chapter: 270,
    source: 'episode',
  },
  // "The Winds of Winter": Lord Walder has him back.
  {
    id: 'edmure-tully',
    field: 'role',
    was: 'Son of Lord Hoster Tully, who has yielded Riverrun to the Lannisters',
    en: 'Son of Lord Hoster Tully, back in a cell of the Freys',
    it: 'Figlio di lord Hoster Tully, di nuovo in cella presso i Frey',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  // Jaime VII of A Feast for Crows.
  {
    id: 'rolph-spicer',
    field: 'role',
    was: 'Jeyne Westerling’s uncle',
    en: 'Lord of Castamere, Jeyne Westerling’s uncle',
    it: 'Lord di Castamere, zio di Jeyne Westerling',
    episode: 58,
    chapter: 270,
    source: 'chapter',
  },
  // Arya III of A Storm of Swords, with the affiliation already there.
  {
    id: 'harwin',
    field: 'role',
    was: 'Guard of House Stark',
    en: 'Outlaw of the Brotherhood Without Banners',
    it: 'Fuorilegge della Fratellanza senza vessilli',
    episode: 22,
    chapter: 161,
    source: 'chapter',
  },
  // "Oathkeeper" and Brienne II of A Feast for Crows.
  {
    id: 'podrick-payne',
    field: 'affiliation',
    was: 'House Payne, in House Lannister’s service',
    en: 'House Payne',
    it: 'Casa Payne',
    episode: 34,
    chapter: 235,
  },
  // Cersei VIII of A Feast for Crows, with the role already there.
  {
    id: 'bronn',
    field: 'affiliation',
    was: 'House Lannister',
    en: 'House Stokeworth',
    it: 'Casa Stokeworth',
    episode: 44,
    chapter: 262,
    source: 'chapter',
  },
]

/** The siege and the surrender of Riverrun, in both media. */
const VISITS: { chapter: number; en: string; episode: number }[] = [
  { episode: 57, chapter: 259, en: 'The Freys besiege the castle' },
  { episode: 58, chapter: 270, en: 'orders the garrison to yield' },
]

/**
 * The status each medium leaves these cards at, at its own end: the show's
 * deaths are never told to a reader of the books.
 */
const ENDS: { books: CharacterStatus; id: string; show: CharacterStatus }[] = [
  { id: 'aeron-greyjoy', show: 'alive', books: 'alive' },
  { id: 'brynden-tully', show: 'deceased', books: 'alive' },
  { id: 'edmure-tully', show: 'captured', books: 'captured' },
  { id: 'euron-greyjoy', show: 'alive', books: 'alive' },
  { id: 'lothar-frey', show: 'deceased', books: 'alive' },
  { id: 'walder-frey', show: 'deceased', books: 'alive' },
  { id: 'walder-rivers', show: 'deceased', books: 'alive' },
]

/** Every bookmark of one medium, from its first to its last. */
function bookmarksOf(unit: Unit): Bookmark[] {
  const { chapterCeiling, episodeCeiling } = archive.series
  return unit === 'chapter' ?
      Array.from({ length: chapterCeiling }, (_, at) => ({
        mode: 'chapter',
        chapter: at + 1,
      }))
    : Array.from({ length: episodeCeiling }, (_, at) => ({
        mode: 'episode',
        episode: at + 1,
      }))
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** What a reader at this bookmark sees in one field of this record. */
function seen(id: string, field: Field, bookmark: Bookmark): unknown {
  return archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(id),
    field,
  )
}

/** Riverrun's page as this reader is sent it. */
function riverrunAt(bookmark: Bookmark): string {
  return JSON.stringify(
    placePage('riverrun', readerFor(archive, bookmark, 'en')) ?? null,
  )
}

describe.each(
  STEPS.flatMap((step) =>
    sidesOf(step, archive.series).map((side) => ({ ...step, ...side })),
  ),
)(
  '$id: $field “$en” by $unit',
  ({ before, en, field, id, it: italian, reached, was }) => {
    it('at its pin, after the one before it', () => {
      expect(seen(id, field, before)).toMatchObject({ en: was })
      expect(seen(id, field, reached)).toStrictEqual({ en, it: italian })
    })
  },
)

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never gives $id “$en” in the other medium',
    ({ en, field, id, source }) => {
      // Every bookmark of the other medium, so a later step hides no leak.
      const other = source === 'chapter' ? 'episode' : 'chapter'

      expect(
        bookmarksOf(other).filter((bookmark) =>
          JSON.stringify(seen(id, field, bookmark) ?? null).includes(
            JSON.stringify(en),
          ),
        ),
      ).toStrictEqual([])
    },
  )
})

// "The Door" crowns him in the episode that opens his show record, where no
// second step can sit: the opening role has to stay true after the crowning.
describe('Euron on his brother’s throne', () => {
  const opening = 'Ironborn captain, who has taken his brother Balon’s throne'

  it('tells every show reader from episode 55 that he holds it', () => {
    const roles = bookmarksOf('episode').flatMap((bookmark) => {
      const role = seen('euron-greyjoy', 'role', bookmark)
      return role === undefined ? [] : [role]
    })

    expect(roles).not.toHaveLength(0)
    for (const role of roles) {
      expect(role).toMatchObject({ en: opening })
    }
  })

  it.each([
    { chapter: 244, en: opening },
    { chapter: 245, en: 'King of the Iron Islands' },
  ])('reads “$en” at chapter $chapter', ({ chapter, en }) => {
    expect(
      seen('euron-greyjoy', 'role', { mode: 'chapter', chapter }),
    ).toMatchObject({ en })
  })
})

describe.each(ENDS)('$id at the end of each medium', ({ books, id, show }) => {
  it(`is ${show} in the show and ${books} in the books`, () => {
    expect(seen(id, 'status', bookmarksOf('episode').at(-1)!)).toBe(show)
    expect(seen(id, 'status', bookmarksOf('chapter').at(-1)!)).toBe(books)
  })
})

describe('the siege of Riverrun', () => {
  it.each(
    VISITS.flatMap((visit) =>
      sidesOf(visit, archive.series).map((side) => ({ ...visit, ...side })),
    ),
  )('tells “$en” at its $unit, not one before', ({ before, en, reached }) => {
    expect(riverrunAt(before)).not.toContain(en)
    expect(riverrunAt(reached)).toContain(en)
  })
})
