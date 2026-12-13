import { isDeepStrictEqual } from 'node:util'
import { describe, expect, it } from 'vitest'

import { arcTableOf } from '~/data/arcs'
import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { bookmarkAt, recordPageOf, type Unit } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'

import { pageUnit, type Reader, readerFor } from './reader.server'
import { COVERED, type Extras } from './recordPage.server'

/**
 * The guard a record page's extras sit behind (`recordPage`), swept over
 * every record page of every series: one unit before its record, a page is
 * its covered head, its covered slot, what a covered page shows (the unit,
 * a place's index and total) and the covered defaults, and nothing else.
 * An extra built beside the guard, or a default that says more, fails here.
 */

const UNITS: Unit[] = ['episode', 'chapter']

/** Every record of a copy that has a page, by the kind of page it has. */
function pagedIn(copy: Reader['archive']): [keyof Extras, Entity[]][] {
  return [
    ['character', copy.characters],
    ['place', copy.places],
    ['ship', copy.ships],
    ['fruit', copy.fruits],
    ['ability', copy.abilities],
    ['arc', arcTableOf(copy).arcs.map(({ arc }) => arc)],
  ]
}

/** The covered pages of a series in one unit: how many, and the wrong ones. */
interface CoveredPagesResult {
  checked: number
  failures: string[]
}

/**
 * Whether a record's page at a reader who has not reached it says more than
 * a covered page of its kind: `undefined` for a record with no page here.
 */
function saysMore(
  kind: keyof Extras,
  record: Entity,
  reader: Reader,
): boolean | undefined {
  const page = recordPageOf(record.id, reader)
  if (page === undefined) {
    return undefined
  }
  const { detail } = page
  const shown =
    kind === 'place' && 'index' in detail && 'total' in detail ?
      { index: detail.index, total: detail.total }
    : {}
  const expected = {
    ...pageUnit(reader),
    slot: detail.slot,
    ...shown,
    ...COVERED[kind](),
  }

  return (
    page.head.image !== undefined
    || detail.slot.open
    || !isDeepStrictEqual(detail, expected)
  )
}

/** The covered pages of a series in one unit, each checked. */
function coveredPages(
  archive: Parameters<typeof readerFor>[0],
  unit: Unit,
): CoveredPagesResult {
  const { archive: copy, threshold } = readerFor(
    archive,
    bookmarkAt(unit, 1),
    'en',
  )
  const checked = pagedIn(copy).flatMap(([kind, records]) =>
    records.flatMap((record) => {
      const before = threshold(record) - 1

      return (before < 1 ? [] : LOCALES).map((locale) => ({
        more: saysMore(
          kind,
          record,
          readerFor(archive, bookmarkAt(unit, before), locale),
        ),
        what: `${kind} ${record.id} ${unit} ${locale}`,
      }))
    }),
  )

  return {
    checked: checked.filter(({ more }) => more !== undefined).length,
    failures: checked
      .filter(({ more }) => more === true)
      .map(({ what }) => what),
  }
}

describe('a record page before its record', () => {
  it.each(
    LOADED_SERIES.flatMap(({ archive, slug }) =>
      UNITS.map((unit) => ({ archive, slug, unit })),
    ),
  )(
    '$slug, by $unit: head, covered slot and covered defaults only',
    ({ archive, unit }) => {
      const { checked, failures } = coveredPages(archive, unit)

      expect(failures).toStrictEqual([])
      expect(checked).toBeGreaterThan(0)
    },
    60_000,
  )
})
