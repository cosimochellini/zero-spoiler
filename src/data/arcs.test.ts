import { describe, expect, it } from 'vitest'

import { ONE_PIECE_SERIES } from '~/lib/progress/series'
import { type Source, thresholdIn } from '~/lib/progress/spoiler'
import { LOADED_SERIES } from '~/test/series'

import {
  type ArcSource,
  type ArcStretch,
  type ArcTable,
  arcTableOf,
} from './arcs'
import { archiveIn } from './source'
import type { Entity } from './types'

/**
 * The arc at a point (#2059): the last arc a unit tells that starts at or
 * before it, the later in route order when two start together (owner,
 * 2026-12-14). Held on arcs written out here, then on every series against
 * the stretches the pages print.
 */

const UNITS: Source[] = ['episode', 'chapter']

/** An arc record opening at this episode and chapter. */
function arc(
  id: string,
  revealedAtEpisode: number,
  revealedAtChapter: number,
): Entity {
  return {
    id,
    kind: 'arc',
    name: { en: id, it: id },
    summary: { en: id, it: id },
    visual: { art: id, tint: 'orange' },
    revealedAtEpisode,
    revealedAtChapter,
  }
}

/**
 * A copy of an archive filing these arc records, in this order, under one
 * saga, and these saga headings, which are no record.
 */
function sourceOf(records: Entity[], headings: Entity[] = []): ArcSource {
  const byId = new Map(records.map((record) => [record.id, record]))
  return {
    arcs: [...records, ...headings],
    getEntity: (id) => byId.get(id),
    sagas: [
      { dossiers: {}, entries: records, name: { en: 'Saga', it: 'Saga' } },
    ],
    series: ONE_PIECE_SERIES,
  }
}

/** Whether a stretch holds a point. */
const holds = (span: ArcStretch | undefined, point: number): boolean =>
  span !== undefined
  && span.first <= point
  && (span.last === undefined || point <= span.last)

/** The arc record at a point that has a page, if any; a season is not one. */
function arcPagedAt(
  table: ArcTable,
  unit: Source,
  point: number,
): null | string {
  const found = table.at(unit, point)
  const paged = found === undefined ? undefined : table.byId.get(found.id)
  return paged === undefined || paged.season === true ? null : paged.arc.id
}

/** The season whose page holds an episode, if any. */
function seasonAt(table: ArcTable, point: number): null | string {
  const season = table.arcs.find(
    (paged) => paged.season === true && holds(paged.stretch.episode, point),
  )
  return season?.arc.id ?? null
}

/** The ids of a unit's route. */
const idsIn = (records: Entity[]): string[] => records.map(({ id }) => id)

describe('the arc at a point', () => {
  it('is the later in route order of two that start together', () => {
    const table = arcTableOf(
      sourceOf([arc('first', 1, 1), arc('saga', 1, 1), arc('next', 5, 9)]),
    )

    expect(table.at('episode', 1)?.id).toBe('saga')
    expect(table.at('chapter', 8)?.id).toBe('saga')
    expect(table.at('episode', 5)?.id).toBe('next')
  })

  it('breaks a tie in one unit by the other', () => {
    // Both open at episode 10; `early` is first in the manga.
    const table = arcTableOf(
      sourceOf([arc('late', 10, 20), arc('early', 10, 15)]),
    )

    expect(idsIn(table.route.episode)).toStrictEqual(['early', 'late'])
    expect(table.at('episode', 10)?.id).toBe('late')
    expect(table.at('chapter', 19)?.id).toBe('early')
  })

  it('is no arc before the first', () => {
    const table = arcTableOf(sourceOf([arc('first', 3, 2)]))

    expect(table.at('episode', 2)).toBeUndefined()
    expect(table.at('chapter', 1)).toBeUndefined()
  })

  it('is an arc one source alone tells only in that source’s unit', () => {
    const table = arcTableOf(
      sourceOf([
        arc('both', 1, 1),
        { ...arc('manga', 4, 4), source: 'chapter' },
      ]),
    )

    expect(idsIn(table.route.chapter)).toStrictEqual(['both', 'manga'])
    expect(idsIn(table.route.episode)).toStrictEqual(['both'])
    expect(table.at('chapter', 4)?.id).toBe('manga')
    expect(table.at('episode', 4)?.id).toBe('both')
  })

  it('counts a saga heading, which has no page', () => {
    const table = arcTableOf(
      sourceOf([arc('filed', 1, 1)], [arc('saga', 6, 8)]),
    )

    expect(idsIn(table.route.episode)).toStrictEqual(['filed', 'saga'])
    expect(table.at('episode', 7)?.id).toBe('saga')
    expect(table.byId.has('saga')).toBe(false)
    // The heading ends the stretch of the paged arc before it.
    expect(table.byId.get('filed')?.stretch).toStrictEqual({
      episode: { first: 1, last: 5 },
      chapter: { first: 1, last: 7 },
    })
    expect(table.arcs.map(({ arc: { id } }) => id)).toStrictEqual(['filed'])
  })
})

describe.each(LOADED_SERIES)('$slug’s arc table', ({ archive }) => {
  it.each(UNITS)(
    'gives, at every %s, the paged arc whose stretch holds it, or an arc with no page',
    (unit) => {
      const table = arcTableOf(archiveIn(archive, unit))
      const ceiling =
        unit === 'episode' ?
          archive.series.episodeCeiling
        : archive.series.chapterCeiling
      const wrong: number[] = []
      // A season's page runs over the show's table, not up to the next
      // heading (#2002): its own test is below.
      const arcs = table.arcs.filter(({ season }) => season !== true)
      for (let point = 1; point <= ceiling; point += 1) {
        const holder = arcs.find(({ stretch }) => holds(stretch[unit], point))
        if ((holder?.arc.id ?? null) !== arcPagedAt(table, unit, point)) {
          wrong.push(point)
        }
      }

      expect(wrong).toStrictEqual([])
    },
  )

  it('gives, at every record a show reader has, the season whose page holds it', () => {
    const copy = archiveIn(archive, 'episode')
    const table = arcTableOf(copy)
    const wrong = copy.entities.filter(({ revealedAtEpisode: point }) => {
      const season = seasonAt(table, point)
      return season !== null && season !== table.at('episode', point)?.id
    })

    // Game of Thrones' season headings open at the season's first episode,
    // as its pages do, so the three records of episode 41 that earlier
    // modules file are under season 5 on both (#2065).
    expect(idsIn(wrong)).toStrictEqual([])
  })

  it.each(UNITS)('starts no two arcs at the same %s', (unit) => {
    const told = arcTableOf(archiveIn(archive, unit)).route[unit]
    const starts = new Set(told.map((entry) => thresholdIn(entry, unit)))

    expect(starts.size).toBe(told.length)
  })

  it('orders the arcs both units tell the same way in both', () => {
    const { route } = arcTableOf(archiveIn(archive, null))
    const chapterIds = new Set(idsIn(route.chapter))
    const episodeIds = new Set(idsIn(route.episode))

    expect(
      idsIn(route.episode).filter((id) => chapterIds.has(id)),
    ).toStrictEqual(idsIn(route.chapter).filter((id) => episodeIds.has(id)))
  })
})
