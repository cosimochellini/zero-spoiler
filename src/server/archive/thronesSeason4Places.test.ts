import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import {
  season4,
  SEASON_4_PLACES,
} from '~/data/series/game-of-thrones/records/season-4'
import type { Bookmark } from '~/lib/progress/episode'
import {
  drawnIn,
  gateCases,
  opened,
  recordIn,
  sidesOf,
  unlisted,
} from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * Each place a scene of the fourth stage is set in for the first time
 * (#1743), as `game-of-thrones-season-4-places.md` lists it; `source` for
 * one medium, whose other number only orders the place.
 */
const PLACES: {
  chapter: number
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [{ id: 'saltpans', episode: 40, chapter: 218, source: 'chapter' }]

/**
 * Each place the stage names in both media and never visits, at its first
 * naming in each medium in the stage, with no one filed there.
 */
const NAMED: { chapter: number; episode: number; id: string }[] = [
  { id: 'sunspear', episode: 31, chapter: 197 },
  { id: 'naath', episode: 34, chapter: 215 },
  { id: 'barrowton', episode: 40, chapter: 199 },
]

/**
 * Each dated step the stage adds to a place filed earlier: a first visit,
 * a place attacked, taken, sacked or burned, at the episode and chapter
 * that show it; `source` for one medium.
 */
const VISITS: {
  chapter: number
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  { id: 'meereen', episode: 33, chapter: 201 },
  { id: 'meereen', episode: 34, chapter: 215 },
  { id: 'moles-town', episode: 38, chapter: 199 },
  { id: 'castle-black', episode: 39, chapter: 199 },
  { id: 'the-wall', episode: 39, chapter: 208 },
  { id: 'braavos', episode: 36, chapter: 210, source: 'episode' },
  { id: 'crasters-keep', episode: 35, chapter: 212, source: 'episode' },
  { id: 'the-fingers', episode: 35, chapter: 212, source: 'chapter' },
]

/**
 * Each later drawing of a place this stage adds, at its pin. Meereen's,
 * Mole's Town's, Castle Black's and the Wall's stage-4 stages are older,
 * pinned in `thronesSeason1.test.ts` and `thronesSeason3Places.test.ts`.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: 'chapter' | 'episode'
  stage?: number
}[] = [{ id: 'crasters-keep', episode: 35, chapter: 212, source: 'episode' }]

/** The bookmark of the other medium at the stage's last count. */
function otherBookmark(source: 'chapter' | 'episode'): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: 225 }
    : { mode: 'episode', episode: 40 }
}

/** The reader of the other medium at the stage's last count. */
function otherAtTheEnd(source: 'chapter' | 'episode'): Reader {
  return readerFor(archive, otherBookmark(source), 'en')
}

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

/** The ids of season 4's places. */
const filedPlaces = season4.entries
  .filter(({ kind }) => kind === 'place')
  .map(({ id }) => id)

const GATES = gateCases(PLACES, archive.series)
const NAMED_GATES = gateCases(NAMED, archive.series)

describe('the fourth stage’s visited places', () => {
  it('files these places in season 4, each with a dossier', () => {
    expect(filedPlaces).toStrictEqual(
      expect.arrayContaining(PLACES.map(({ id }) => id)),
    )

    for (const { id } of PLACES) {
      expect(SEASON_4_PLACES[id], id).toBeDefined()
    }
  })

  it.each(GATES)(
    'opens $id at its first scene by $unit in $locale',
    ({ id, locale, reached }) => {
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )

  it.each(GATES)(
    'keeps $id closed one $unit before it in $locale',
    ({ before, id, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
    },
  )

  it.each(PLACES.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source = 'episode' }) => {
      expect(opened(id, otherAtTheEnd(source))).toBe(false)
    },
  )
})

describe('the fourth stage’s named-only places', () => {
  it('files these places in season 4, with no one filed there', () => {
    expect(filedPlaces).toStrictEqual(
      expect.arrayContaining(NAMED.map(({ id }) => id)),
    )

    for (const { id } of NAMED) {
      expect(SEASON_4_PLACES[id]?.filedHere, id).toStrictEqual([])
    }
  })

  it.each(NAMED_GATES)(
    'opens $id at its first naming by $unit in $locale',
    ({ id, locale, reached }) => {
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )

  it.each(NAMED_GATES)(
    'keeps $id closed one $unit before it in $locale',
    ({ before, id, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
    },
  )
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

describe('the table of stages', () => {
  it('lists every stage of each record it redraws', () => {
    expect(unlisted(STAGES, REDRAWINGS)).toStrictEqual([])
  })
})

/** The drawings the table's stages are read against. */
const ART = { drawings: DRAWINGS, redrawings: REDRAWINGS }

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({
    before,
    chapter,
    episode,
    id,
    reached,
    source,
    stage: index = 0,
    unit,
  }) => {
    it('at its pin, not one before', () => {
      const place = recordIn(archive, id)
      const stage = REDRAWINGS[id]?.[index]

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      expect(place.source ?? stage?.source).toBe(source)
      expect(
        drawingOf(place, readerFor(archive, before, 'en')).strokes,
      ).toStrictEqual(drawnIn(STAGES, ART, { id, unit, below: index }))
      expect(
        drawingOf(place, readerFor(archive, reached, 'en')).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)

describe('the place stages one medium alone tells', () => {
  // A reader of the other medium at the stage's last count still sees the
  // first drawing.
  it.each(STAGES.filter(({ source }) => source !== undefined))(
    'never redraws $id at $episode/$chapter for a reader of the other medium',
    ({ id, source = 'episode', stage: index = 0 }) => {
      const drawn = drawingOf(
        recordIn(archive, id),
        otherAtTheEnd(source),
      ).strokes

      expect(drawn).toStrictEqual(DRAWINGS[id])
      expect(drawn).not.toStrictEqual(REDRAWINGS[id]?.[index]?.value)
    },
  )
})

describe('the visits one medium alone tells', () => {
  it.each(VISITS.filter(({ source }) => source !== undefined))(
    'never shows the visit to $id to a reader of the other medium',
    ({ chapter, episode, id, source = 'episode' }) => {
      expect(visitsAt(id, otherBookmark(source))).not.toContain(
        `${String(episode)}/${String(chapter)}`,
      )
    },
  )
})
