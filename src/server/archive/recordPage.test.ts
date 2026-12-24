import { isDeepStrictEqual } from 'node:util'
import { describe, expect, it } from 'vitest'

import { arcTableOf } from '~/data/arcs'
import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { FACTION_ARCHIVE } from '~/test/factions'
import { bookmarkAt, recordPageOf, type Unit } from '~/test/gates'
import { LOADED_SERIES, ONE_PIECE_LOADED } from '~/test/series'

import { pageUnit, type Reader, readerFor } from './reader.server'
import { COVERED, type Extras } from './recordPage.server'

/**
 * The guard a record page's extras sit behind (`recordPage`), swept over
 * every record page of every series: one unit before its record, a page is
 * its covered head, its covered slot, what a covered page shows (the unit,
 * a place's index and total) and the covered defaults, and nothing else.
 * An extra built beside the guard, a default that says more than the pins
 * below, or a kind of record page the sweep does not list fails here.
 */

const UNITS: Unit[] = ['episode', 'chapter']

/** The covered defaults, by kind of record page: nothing placed, drawn or dated. */
const COVERED_PINS: Extras = {
  ability: {},
  arc: {},
  faction: {},
  character: {
    log: null,
    facts: { mode: 'facts' },
    chronicle: { mode: 'chronicle', entries: [], rest: 0 },
  },
  fruit: { drawings: [], history: [], saga: null, sagaRail: [] },
  place: { chart: null, drawings: [], visits: [], natives: [] },
  ship: { drawings: [] },
}

/** Every record of a copy that has a page, by the kind of page it has. */
function pagedIn(copy: Reader['archive']): [keyof Extras, Entity[]][] {
  return [
    ['character', copy.characters],
    ['place', copy.places],
    ['ship', copy.ships],
    ['fruit', copy.fruits],
    ['ability', copy.abilities],
    ['arc', arcTableOf(copy).arcs.map(({ arc }) => arc)],
    ['faction', copy.entities.filter(({ kind }) => kind === 'faction')],
  ]
}

/** The covered pages of a series in one unit: how many, and the wrong ones. */
interface CoveredPagesResult {
  checked: number
  failures: string[]
}

/**
 * Whether a record's page at a reader who has not reached it says more than
 * a covered page of its kind, or is missing: every record the sweep lists
 * has a page in its own copy, so `recordPageOf` must know its kind.
 */
function saysMore(kind: keyof Extras, record: Entity, reader: Reader): boolean {
  const page = recordPageOf(record.id, reader)
  if (page === undefined) {
    return true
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
    ...COVERED_PINS[kind],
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
    checked: checked.length,
    failures: checked.filter(({ more }) => more).map(({ what }) => what),
  }
}

describe('a record page before its record', () => {
  // `Extras` names every kind, so a new kind needs a pin, and this fails
  // until the sweep lists it too.
  it('gets the pinned defaults, and the sweep lists every kind of page', () => {
    const { archive } = ONE_PIECE_LOADED
    const copy = readerFor(archive, bookmarkAt('episode', 1), 'en').archive
    const listed = pagedIn(copy).map(([kind]) => kind)

    expect(
      Object.fromEntries(listed.map((kind) => [kind, COVERED[kind]()])),
    ).toStrictEqual(COVERED_PINS)
  })

  it.each(
    [
      ...LOADED_SERIES,
      // Its factions show every rule of who is a member (#2005).
      { archive: FACTION_ARCHIVE, slug: 'the factions’ fixture' },
    ].flatMap(({ archive, slug }) =>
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
