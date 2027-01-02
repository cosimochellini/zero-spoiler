import { describe, expect, it } from 'vitest'

import {
  season8,
  SEASON_8_PLACES,
} from '~/data/series/game-of-thrones/records/season-8'
import type { Entity } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { sidesOf } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * The places of the eighth stage (#2635), as
 * `game-of-thrones-season-8-places.md` lists them: none. Every place season 8
 * shows is filed and visited earlier, filed as named only, inside a filed
 * place, a road, or never named on screen.
 */
const PLACES: string[] = []

/**
 * The first visits season 8 makes to places filed earlier, each the show's
 * alone and ordered at chapter 344, in the module that filed the place.
 */
const VISITS: {
  chapter: number
  episode: number
  id: string
  source: 'episode'
}[] = [
  // "Winterfell": Tormund, Beric and Edd find the castle abandoned.
  { id: 'last-hearth', episode: 68, chapter: 344, source: 'episode' },
]

/** A visit's row: its place, its pair and its source. */
interface VisitRow {
  chapter: number
  episode: number
  id: string
  source: string | undefined
}

/** Two rows by their place. */
const byId = (a: VisitRow, b: VisitRow): number => a.id.localeCompare(b.id)

/** One place's visits dated in season 8's episodes, as rows. */
function season8VisitsOf(place: Entity): VisitRow[] {
  return (archive.placeDossierOf(place)?.visits ?? [])
    .filter(({ episode }) => episode >= 68 && episode <= 73)
    .map(({ chapter, episode, source }) => ({
      chapter,
      episode,
      id: place.id,
      source,
    }))
}

/** Every place visit the archive dates in episodes 68 to 73. */
function visitsInSeason8(): VisitRow[] {
  return archive.places.flatMap((place) => season8VisitsOf(place))
}

/** A book reader at the last chapter, past every one of the books. */
const BOOKS: NonNullable<Bookmark> = { mode: 'chapter', chapter: 344 }

/** The pairs of the visits a place's page sends to this reader. */
function visitsAt(id: string, bookmark: Bookmark): string[] {
  const page = placePage(id, readerFor(archive, bookmark, 'en'))
  if (page === undefined || !('detail' in page)) {
    return []
  }

  return page.detail.visits.map(
    (visit) =>
      `${String(visit.revealedAtEpisode)}/${String(visit.revealedAtChapter)}`,
  )
}

/** The text of Last Hearth's page for this reader, in English. */
function lastHearthAt(bookmark: Bookmark): string {
  return JSON.stringify(
    placePage('last-hearth', readerFor(archive, bookmark, 'en')) ?? null,
  )
}

const byText = (a: string, b: string): number => a.localeCompare(b)

describe('the eighth stage’s places', () => {
  it('files exactly these places in season 8, each with a dossier', () => {
    const filed = season8.entries
      .filter(({ kind }) => kind === 'place')
      .map(({ id }) => id)

    expect(filed.toSorted(byText)).toStrictEqual(PLACES.toSorted(byText))
    expect(Object.keys(SEASON_8_PLACES).toSorted(byText)).toStrictEqual(
      PLACES.toSorted(byText),
    )
  })
})

describe.each(
  VISITS.flatMap((visit) =>
    sidesOf(visit, archive.series).map((side) => ({ ...visit, ...side })),
  ),
)('the visit to $id by $unit', ({ before, chapter, episode, id, reached }) => {
  it('shows at its pin, not one before', () => {
    const pair = `${String(episode)}/${String(chapter)}`

    expect(visitsAt(id, before)).not.toContain(pair)
    expect(visitsAt(id, reached)).toContain(pair)
  })
})

describe('the visits season 8 alone tells', () => {
  it('are every place visit dated in episodes 68 to 73, and no other', () => {
    expect(visitsInSeason8().toSorted(byId)).toStrictEqual(
      VISITS.toSorted(byId),
    )
  })

  it.each(VISITS)(
    'never shows the visit to $id to a book reader',
    ({ chapter, episode, id }) => {
      expect(visitsAt(id, BOOKS)).not.toContain(
        `${String(episode)}/${String(chapter)}`,
      )
    },
  )

  it('keeps Last Hearth’s visit to what episode 68 shows, still there at 73', () => {
    const at = (episode: number): string =>
      lastHearthAt({ mode: 'episode', episode })

    expect(at(67)).not.toContain('Ned Umber’s body')
    expect(at(68)).toContain('Ned Umber’s body')
    expect(at(73)).toContain('Ned Umber’s body')
    expect(lastHearthAt(BOOKS)).not.toContain('Ned Umber')
  })
})
