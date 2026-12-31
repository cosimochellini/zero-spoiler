import { describe, expect, it } from 'vitest'

import { arcTableOf } from '~/data/arcs'
import { orderByMode } from '~/data/order'
import { archiveIn } from '~/data/source'
import type { Bookmark } from '~/lib/progress/episode'
import type { ArcBands } from '~/lib/view/arcs'
import { loadedSeries } from '~/test/series'

import { arcBands, arcIndex, arcPage, arcStoriesRest } from './arcs.server'
import { readerAt } from './endpoint.server'
import { entityForHandle, handleOf, indexHandle } from './handle.server'
import { peekArc } from './peek.server'
import { pageReader, type Reader, readerFor } from './reader.server'

/**
 * Game of Thrones' season pages (#2002): show material, so a book reader has
 * none, not even under fog; each season runs over its ten episodes in the
 * show's table; a reader with no bookmark meets them as every page he lands
 * on, gated in both units (owner, 2026-12-14).
 */

const THRONES = loadedSeries('game-of-thrones').archive

const SEASONS = [
  'season-1',
  'season-2',
  'season-3',
  'season-4',
  'season-5',
  'season-6',
  'season-7',
  'season-8',
]

const episode = (count: number): NonNullable<Bookmark> => ({
  mode: 'episode',
  episode: count,
})
const byText = (a: string, b: string): number => a.localeCompare(b)

/** A book reader at the last chapter of the last book. */
const BOOKS: NonNullable<Bookmark> = { mode: 'chapter', chapter: 344 }
const at = (bookmark: Bookmark): Reader => readerFor(THRONES, bookmark, 'en')

/** A tile, as far as its id. */
interface Tile {
  id: string
}

/** The ids of a list of tiles. */
const ids = (tiles: Tile[]): string[] => tiles.map(({ id }) => id)

/** Whether a season's page is open for a reader. */
const isOpen = (id: string, r: Reader): boolean | undefined =>
  arcPage(id, r)?.detail.slot.open

/** A season page's bands for a reader, which it has. */
function bandsFor(id: string, r: Reader): ArcBands {
  const bands = arcBands(id, r)
  if (bands === undefined) {
    throw new Error(`${id} has no bands for this reader`)
  }
  return bands
}

describe('the seasons with a page', () => {
  it('are the eight seasons filed, for a show reader and a visitor alike', () => {
    for (const source of ['episode', null] as const) {
      const { arcs } = arcTableOf(archiveIn(THRONES, source))

      expect(arcs.map(({ arc }) => arc.id)).toStrictEqual(SEASONS)
    }
  })

  it('are none for a book reader, under fog or not', () => {
    expect(arcTableOf(archiveIn(THRONES, 'chapter')).arcs).toStrictEqual([])
  })

  it('run over each season’s episodes in the show’s table, and no chapter', () => {
    // Ten episodes a season through season 6, seven in season 7 and six in
    // season 8 (Game of Thrones Wiki, "List of Game of Thrones episodes").
    const stretches = arcTableOf(THRONES).arcs.map(({ stretch }) => stretch)

    expect(stretches).toStrictEqual([
      { episode: { first: 1, last: 10 } },
      { episode: { first: 11, last: 20 } },
      { episode: { first: 21, last: 30 } },
      { episode: { first: 31, last: 40 } },
      { episode: { first: 41, last: 50 } },
      { episode: { first: 51, last: 60 } },
      { episode: { first: 61, last: 67 } },
      { episode: { first: 68, last: 73 } },
    ])
  })
})

describe('a season page', () => {
  it('opens at its season’s first episode, even before its first record', () => {
    // Season 5's first record is at episode 42, but the season starts at 41.
    const before = at(episode(40))
    const opened = at(episode(41))

    expect(isOpen('season-5', before)).toBe(false)
    expect(isOpen('season-5', opened)).toBe(true)
  })

  it('opens for a season reader at the season’s first episode', () => {
    const r = at({ mode: 'season', season: 2, episode: 1 })

    expect(isOpen('season-2', r)).toBe(true)
    expect(arcIndex(r)?.current).toBe('season-2')
  })

  it('names no saga beside the season, which is its own', () => {
    const slot = arcPage('season-2', at(episode(20)))?.detail.slot

    expect(slot?.open === true ? slot.record.saga : 'covered').toBeNull()
  })

  it('is not there for a book reader: page, bands, stories or index', () => {
    const r = at(BOOKS)

    for (const id of SEASONS) {
      expect(arcPage(id, r)).toBeUndefined()
      expect(arcBands(id, r)).toBeUndefined()
      expect(arcStoriesRest(id, r)).toStrictEqual([])
    }
    expect(arcIndex(r)).toBeUndefined()
  })

  it('has no handle a book reader can lift', () => {
    const books = archiveIn(THRONES, 'chapter')
    const past = indexHandle(books.entities.length, books)

    expect(entityForHandle(past, books)).toBeUndefined()
    const r = at(BOOKS)

    expect(peekArc(past, r)).toBeUndefined()
  })

  it('lists the places first seen in the season, one the show alone has too', () => {
    // Garden of Bones: the show alone, episode 14; House of the Undying,
    // episode 20 (filed thresholds, Game of Thrones Wiki).
    const before = bandsFor('season-2', at(episode(19)))
    const after = bandsFor('season-2', at(episode(20)))

    expect(ids(before.places)).toContain('garden-of-bones')
    expect(ids(before.places)).not.toContain('house-of-the-undying')
    expect(ids(after.places)).toContain('house-of-the-undying')
  })

  it('names a character as the show does, in a tile and a byline', () => {
    // Asha is Yara in the show (`episodeName`), first in episode 12.
    const r = at(episode(20))
    const bands = bandsFor('season-2', r)
    const subjects = [
      ...bands.stories.entries,
      ...arcStoriesRest('season-2', r),
    ].flatMap((story) => story.subjects)

    expect(bands.debuts.find(({ id }) => id === 'asha-greyjoy')?.name).toBe(
      'Yara Greyjoy',
    )
    expect(subjects).toContainEqual({
      id: 'asha-greyjoy',
      name: 'Yara Greyjoy',
    })
    expect(JSON.stringify(subjects)).not.toContain('Asha')
  })
})

describe('the seasons’ handles', () => {
  it('leave every record’s ordinal where it was, the seasons after them', () => {
    for (const source of ['episode', 'chapter', null] as const) {
      const copy = archiveIn(THRONES, source)
      const records = orderByMode(copy.entities, 'episode')

      expect(records.map(({ id }) => handleOf(id, copy))).toStrictEqual(
        records.map((_, ordinal) => indexHandle(ordinal, copy)),
      )
      expect(
        (copy.seasonPages ?? []).map(({ id }) => handleOf(id, copy)),
      ).toStrictEqual(
        (copy.seasonPages ?? []).map((_, ordinal) =>
          indexHandle(records.length + ordinal, copy),
        ),
      )
    }
  })
})

describe('the seasons for a reader with no bookmark', () => {
  it('open season 1, the demo, and cover the rest on the index', () => {
    const index = arcIndex(pageReader(THRONES, null, { locale: 'en' }))

    expect(index?.sagas.flatMap(({ arcs }) => ids(arcs))).toStrictEqual([
      'season-1',
    ])
    expect(index?.covered).toHaveLength(7)
    expect(index?.current).toBeUndefined()
  })

  it('open season 1’s bands up to the demo’s end', () => {
    const r = readerAt('band', THRONES, {
      bookmark: null,
      id: 'season-1',
      locale: 'en',
    })
    const bands = bandsFor('season-1', r)

    expect(bands.demo).toBe(true)
    // Robb Stark: episode 1, chapter 2; Daenerys: episode 1, chapter 4.
    expect(ids(bands.debuts)).toStrictEqual(
      expect.arrayContaining(['robb-stark', 'daenerys-targaryen']),
    )
  })

  it('draw a later season at its own first point in both units', () => {
    // Season 2 opens at episode 11 and chapter 74, A Clash of Kings'
    // prologue. Daisy is the show's alone; Kovarro is episode 11 but
    // chapter 86.
    const point = { id: 'season-2', locale: 'en' } as const
    const page = arcPage('season-2', pageReader(THRONES, null, point))
    const bands = bandsFor(
      'season-2',
      readerAt('band', THRONES, { bookmark: null, ...point }),
    )

    expect(page?.detail.slot.open).toBe(true)
    expect(bands.demo).toBeUndefined()
    expect(ids(bands.debuts).toSorted(byText)).toStrictEqual([
      'aggo',
      'cressen',
      'davos-seaworth',
      'dontos-hollard',
      'melisandre',
      'stannis-baratheon',
    ])
  })
})
