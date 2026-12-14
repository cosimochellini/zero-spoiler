import { describe, expect, it } from 'vitest'

import type { SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { ArcIndexView } from '~/lib/view/arcs'
import { loadedSeries } from '~/test/series'

import { arcIndex } from './arcs.server'
import { drawingsFor } from './pages.server'
import { type Reader, readerFor } from './reader.server'

/**
 * The seasons' tiles on the arcs' index (#2002): a tile past the first few
 * leaves its drawing for `loadDrawings`, which must find a season's page as
 * it finds a record; and "you are here" marks a season only while the
 * bookmark stands inside it.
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
 * Game of Thrones with a seventh season filed, so the index has a tile past
 * the ones that ship their drawings: season 6's page again, at episode 61.
 */
function withSeventh(archive: SeriesArchive): SeriesArchive {
  const pages = archive.seasonPages ?? []
  const sixth = pages.at(-1)
  const saga = archive.sagas.at(-1)
  if (sixth === undefined || saga === undefined) {
    throw new Error('no sixth season to copy')
  }
  const name = { en: 'Season 7', it: 'Stagione 7' }
  const seventh = {
    ...sixth,
    id: 'season-7',
    name,
    revealedAtChapter: 344,
    revealedAtEpisode: 61,
  }
  return {
    ...archive,
    sagas: [
      ...archive.sagas,
      { dossiers: {}, entries: [], heading: seventh, name },
    ],
    seasonPages: [...pages, seventh],
  } satisfies SeriesArchive
}

describe('a season tile whose drawing is left behind', () => {
  const SEVEN = withSeventh(THRONES)

  it('is drawn by id for a reader who has the season open', () => {
    const r = readerFor(SEVEN, episode(65), 'en')
    const seventh = tilesOf(indexOf(r)).at(-1)

    expect(seventh?.id).toBe('season-7')
    expect(seventh?.visual.deferred).toBe(true)
    expect(drawingsFor(['season-7'], r)['season-7']).not.toHaveLength(0)
  })

  it('is drawn for no reader who has not reached it, nor a book reader', () => {
    const before = readerFor(SEVEN, episode(60), 'en')
    const books = readerFor(SEVEN, chapter(344), 'en')

    expect(drawingsFor(['season-7'], before)).toStrictEqual({})
    expect(drawingsFor(['season-7'], books)).toStrictEqual({})
  })
})

/** The arc "you are here" marks on Game of Thrones' index at an episode. */
const thronesCurrent = (count: number): string | undefined =>
  indexOf(readerFor(THRONES, episode(count), 'en')).current

describe('the season the bookmark stands in', () => {
  it('is the last open one while the bookmark is inside it', () => {
    expect(thronesCurrent(51)).toBe('season-6')
    expect(thronesCurrent(60)).toBe('season-6')
  })

  it('is none past the last season with a page', () => {
    expect(thronesCurrent(61)).toBeUndefined()
    expect(thronesCurrent(73)).toBeUndefined()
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
