import { describe, expect, it } from 'vitest'

import type { Source } from '~/lib/progress/spoiler'
import { LOADED_SERIES } from '~/test/series'

import { type ArcSource, arcTableOf } from './arcs'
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
  }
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
      for (let point = 1; point <= ceiling; point += 1) {
        const holder = table.arcs.find(({ stretch }) => {
          const span = stretch[unit]
          return (
            span !== undefined
            && span.first <= point
            && (span.last === undefined || point <= span.last)
          )
        })
        const found = table.at(unit, point)
        const paged =
          found !== undefined && table.byId.has(found.id) ? found.id : null
        if ((holder?.arc.id ?? null) !== paged) {
          wrong.push(point)
        }
      }

      expect(wrong).toStrictEqual([])
    },
  )

  it('orders the arcs both units tell the same way in both', () => {
    const { route } = arcTableOf(archiveIn(archive, null))
    const chapterIds = new Set(idsIn(route.chapter))
    const episodeIds = new Set(idsIn(route.episode))

    expect(
      idsIn(route.episode).filter((id) => chapterIds.has(id)),
    ).toStrictEqual(idsIn(route.chapter).filter((id) => episodeIds.has(id)))
  })
})
