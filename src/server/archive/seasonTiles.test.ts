import { describe, expect, it } from 'vitest'

import { seasonPageOf } from '~/data/series/game-of-thrones/archive'
import { archiveIn } from '~/data/source'
import type { Entity } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { ArcIndexView } from '~/lib/view/arcs'
import { loadedSeries } from '~/test/series'

import { arcIndex, arcPage } from './arcs.server'
import { drawingsFor } from './pages.server'
import { pageReader, type Reader, readerFor } from './reader.server'

/**
 * The seasons' tiles on the arcs' index (#2002): a tile past the first few
 * leaves its drawing for `loadDrawings`, which must find a season's page as
 * it finds a record; and "you are here" marks a season only while the
 * bookmark stands inside it.
 */

/**
 * Game of Thrones, whose seventh and eighth seasons, the show's alone
 * (#2551, #2647), put tiles on the index past the ones that ship their
 * drawings.
 */
const THRONES = loadedSeries('game-of-thrones').archive

const episode = (count: number): NonNullable<Bookmark> => ({
  mode: 'episode',
  episode: count,
})
const chapter = (count: number): NonNullable<Bookmark> => ({
  mode: 'chapter',
  chapter: count,
})

/** The index for a reader, which it has. */
function indexOf(r: Reader): ArcIndexView {
  const index = arcIndex(r)
  if (index === undefined) {
    throw new Error('no index for this reader')
  }
  return index
}

/** The open tiles of an index, in order. */
const tilesOf = (index: ArcIndexView): ArcIndexView['sagas'][number]['arcs'] =>
  index.sagas.flatMap(({ arcs }) => arcs)

/**
 * The seasons the show alone tells (#2548, #2631): each one's id, its first
 * episode in the show's table, and the episode before it.
 */
const SHOW_ONLY = [
  { id: 'season-7', first: 61, before: 60 },
  { id: 'season-8', first: 68, before: 67 },
] as const

/** A season's heading, which the archive holds. */
function headingOf(id: string): Entity {
  const heading = THRONES.arcs.find((arc) => arc.id === id)
  if (heading === undefined) {
    throw new Error(`no ${id} heading`)
  }
  return heading
}

describe('a season the show alone tells', () => {
  it.each(SHOW_ONLY)(
    'gives $id a page with no source, open at episode $first',
    ({ id, first }) => {
      const page = THRONES.seasonPages?.find((season) => season.id === id)

      expect(page?.source).toBeUndefined()
      expect(page?.revealedAtEpisode).toBe(first)
    },
  )

  it.each(SHOW_ONLY)(
    'makes $id a page at episode $first, with no source, from a show-only heading',
    ({ id, first }) => {
      // A heading whose first record is two episodes in, the show's alone.
      const page = seasonPageOf({
        ...headingOf(id),
        revealedAtEpisode: first + 2,
        source: 'episode',
      })

      expect(page.revealedAtEpisode).toBe(first)
      expect(page.source).toBeUndefined()
    },
  )

  it.each(SHOW_ONLY)(
    'meets a visitor with $id as with the seasons before it: counted, covered, its page drawn',
    ({ id }) => {
      const index = indexOf(pageReader(THRONES, null, { locale: 'en' }))
      const r = pageReader(THRONES, null, { id, locale: 'en' })

      expect(index.filed).toBe(8)
      expect(index.covered).toHaveLength(7)
      // The visitor's own copy, whose handles the index minted: not the
      // show's marked one, as a record the show alone tells is drawn in.
      expect(r.archive).toBe(archiveIn(THRONES, null))
      expect(arcPage(id, r)?.detail.slot.open).toBe(true)
    },
  )

  it.each(SHOW_ONLY)('is no page for a book reader: $id', ({ id }) => {
    const books = readerFor(THRONES, chapter(344), 'en')

    expect(arcIndex(books)).toBeUndefined()
    expect(arcPage(id, books)).toBeUndefined()
  })
})

describe('a season tile whose drawing is left behind', () => {
  it.each(SHOW_ONLY)(
    'draws $id by id for a reader who has it open, at $first',
    ({ id, first }) => {
      const r = readerFor(THRONES, episode(first), 'en')
      const tile = tilesOf(indexOf(r)).find((arc) => arc.id === id)

      expect(tile?.visual.deferred).toBe(true)
      expect(drawingsFor([id], r)[id]).not.toHaveLength(0)
    },
  )

  it.each(SHOW_ONLY)(
    'draws $id for no reader at $before, nor a book reader',
    ({ id, before }) => {
      const early = readerFor(THRONES, episode(before), 'en')
      const books = readerFor(THRONES, chapter(344), 'en')

      expect(drawingsFor([id], early)).toStrictEqual({})
      expect(drawingsFor([id], books)).toStrictEqual({})
    },
  )
})

/** The arc "you are here" marks on Game of Thrones' index at an episode. */
const thronesCurrent = (count: number): string | undefined =>
  indexOf(readerFor(THRONES, episode(count), 'en')).current

describe('the season the bookmark stands in', () => {
  it('is the last open one while the bookmark is inside it', () => {
    expect(thronesCurrent(51)).toBe('season-6')
    expect(thronesCurrent(60)).toBe('season-6')
    expect(thronesCurrent(61)).toBe('season-7')
    expect(thronesCurrent(67)).toBe('season-7')
  })

  it('is the last season to the show’s last episode', () => {
    expect(thronesCurrent(68)).toBe('season-8')
    expect(thronesCurrent(73)).toBe('season-8')
  })
})

describe('the arc the bookmark stands in, past the last arc filed', () => {
  // The last arc runs to the end of the story, so a reader past its start
  // is still inside it.
  const cases = [
    ['one-piece', episode(9999)],
    ['one-piece', chapter(9999)],
    ['hunter-x-hunter', episode(148)],
    ['hunter-x-hunter', chapter(9999)],
  ] as const

  it.each(cases)('is the last open arc of %s', (slug, bookmark) => {
    const index = indexOf(readerFor(loadedSeries(slug).archive, bookmark, 'en'))

    expect(index.current).toBeDefined()
    expect(index.current).toBe(tilesOf(index).at(-1)?.id)
  })
})
