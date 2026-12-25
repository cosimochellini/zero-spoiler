import { describe, expect, it } from 'vitest'

import type { SeriesArchive } from '~/data/types'
import { LOADED_SERIES } from '~/test/series'

import { readerAt } from './endpoint.server'
import { ENDPOINTS } from './payloads.server'
import { drawingOf } from './project.server'
import type { Reader } from './reader.server'

/**
 * A drawing may be left behind (`Drawing.deferred`) only if `loadDrawings`
 * sends the same one (#2385). With no bookmark that call stands at the demo's
 * end, and a page may stand elsewhere (`pageReader`), so every function is
 * asked for every key with none. With a bookmark both share one reader.
 */

const base = { bookmark: null, locale: 'en' } as const

/** One function of the table, by name. */
type Named = [name: string, entry: (typeof ENDPOINTS)[keyof typeof ENDPOINTS]]

/** A drawing left behind: the record, where, and the reader of its page. */
interface Left {
  at: string
  id: string
  own: Reader
}

/** The id each drawing left behind in a payload belongs to. */
function deferredIn(payload: unknown, skipped?: string, owner = ''): string[] {
  if (typeof payload !== 'object' || payload === null) {
    return []
  }
  if ('deferred' in payload) {
    return [owner]
  }
  const id = 'id' in payload ? String(payload.id) : owner
  return Object.entries(payload).flatMap(([key, value]) =>
    key === skipped ? [] : deferredIn(value, skipped, id),
  )
}

/** Every drawing one function leaves behind with no bookmark, key by key. */
function leftBy([name, entry]: Named, archive: SeriesArchive): Left[] {
  // A series' own words draw no record.
  if (entry.reads === 'none') {
    return []
  }
  const { input, keys, reads, sweep } = entry
  // A shelf's arc is deferred only to leave its strokes out: the page never
  // draws it, so it never asks for it (`shelfViewOf`).
  const skipped = name === 'loadShelves' ? 'arc' : undefined

  return (keys?.(archive) ?? ['']).flatMap((key) => {
    const own = readerAt(reads, archive, {
      ...base,
      ...(input === 'addressed' && { id: key }),
      ...(input === 'handled' && { handle: key }),
    })
    return deferredIn(sweep(archive)(null, 'en', key), skipped).map((id) => ({
      at: `${name} ${key}: ${id}`,
      id,
      own,
    }))
  })
}

/**
 * Whether the later call sends the page's own drawing: the same array, not an
 * equal one, so two empty drawings never pass for each other.
 */
function isAnswered({ id, own }: Left, later: Reader): boolean {
  const record =
    own.archive.getEntity(id)
    ?? own.archive.seasonPages?.find((page) => page.id === id)
  const sent = ENDPOINTS.loadDrawings.page(
    { ids: [id], locale: 'en', series: own.archive.series.slug },
    later,
    null,
  )[id]
  return record !== undefined && drawingOf(record, own).strokes === sent
}

describe('a drawing left for later, with no bookmark', () => {
  it.each(LOADED_SERIES)(
    'is the one the later call sends, in $slug',
    ({ archive }) => {
      const later = readerAt(ENDPOINTS.loadDrawings.reads, archive, base)
      const left = Object.entries(ENDPOINTS).flatMap((named) =>
        leftBy(named, archive),
      )

      // Every series leaves some: a sweep that finds none checks nothing.
      expect(left.length).toBeGreaterThan(0)
      expect(
        left.filter((one) => !isAnswered(one, later)).map(({ at }) => at),
      ).toStrictEqual([])
    },
  )
})
