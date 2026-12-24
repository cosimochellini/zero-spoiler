import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { EntityKind } from '~/lib/view/records'
import { FACTION_LOADED } from '~/test/factions'
import { recordPageOf } from '~/test/gates'
import { LOADED_SERIES, type LoadedSeries } from '~/test/series'

import { abilityRecord } from './abilities.server'
import { arcRecord } from './arcs.server'
import { factionRecord } from './factions.server'
import { fruitRecord } from './fruitPage.server'
import { handleOf } from './handle.server'
import { characterRecord } from './pages.server'
import { type Payload, payloadsFor } from './payloads.server'
import { placeRecord, shipRecord } from './placePage.server'
import { type Reader, readerFor } from './reader.server'
import {
  type Extras,
  liftedSlot,
  type RecordPageOptions,
} from './recordPage.server'

/**
 * "Show anyway" on a record's own page lifts the record through that page's
 * own description (#2060), so a lifted record is the one its page draws, and
 * a handle of another kind lifts nothing.
 */

/** The lift each kind's own page asks for. */
const PAGE_LIFT: Record<EntityKind, string> = {
  ability: 'liftAbility',
  arc: 'liftArc',
  character: 'liftDossier',
  faction: 'liftFaction',
  fruit: 'liftFruit',
  place: 'liftPort',
  ship: 'liftShip',
}

/** Each kind's page, as its loader describes it. */
const DESCRIBE: Record<
  EntityKind,
  (
    id: string,
    r: Reader,
  ) => RecordPageOptions<keyof Extras, unknown, object> | undefined
> = {
  ability: abilityRecord,
  arc: arcRecord,
  character: characterRecord,
  faction: factionRecord,
  fruit: fruitRecord,
  place: placeRecord,
  ship: shipRecord,
}

/**
 * A covered record's page slot opened for it, as the reader would see it at
 * their own bookmark, so the records it mentions keep their own fog. Not
 * the lift's own code path: the description, then its slot.
 */
function openedFor(entity: Entity, r: Reader): unknown {
  const page = DESCRIBE[entity.kind](entity.id, r)
  if (page === undefined) {
    throw new Error(`${entity.id} has a page but no description`)
  }
  return liftedSlot(page, r)
}

/** A payload of the list, or the test is wrong. */
function payloadNamed(payloads: Payload[], name: string): Payload {
  const found = payloads.find((payload) => payload.name === name)
  if (found === undefined) {
    throw new Error(`No ${name} to ask`)
  }
  return found
}

/** A few of a series' sweep bookmarks in each unit: its first, middle and last. */
function bookmarksOf({ bookmarks }: LoadedSeries): NonNullable<Bookmark>[] {
  return (['episode', 'chapter'] as const).flatMap((mode) => {
    const inUnit = bookmarks.flatMap((bookmark) =>
      bookmark?.mode === mode ? [bookmark] : [],
    )
    return [
      ...new Set([0, Math.floor(inUnit.length / 2), inUnit.length - 1]),
    ].flatMap((at) => inUnit[at] ?? [])
  })
}

/** A reader at each of those bookmarks, in each locale. */
function readersOf(series: LoadedSeries): Reader[] {
  return bookmarksOf(series).flatMap((bookmark) =>
    LOCALES.map((locale) => readerFor(series.archive, bookmark, locale)),
  )
}

/** One record of each kind the series files, in its order. */
function oneOfEachKind(entities: Entity[]): Entity[] {
  return entities.filter(
    (entity, at) =>
      entities.findIndex(({ kind }) => kind === entity.kind) === at,
  )
}

/** A bookmark at a series' last chapter, where every record is reached. */
function ceilingOf({ archive }: LoadedSeries): NonNullable<Bookmark> {
  return { mode: 'chapter', chapter: archive.series.chapterCeiling }
}

// No series files a faction yet, so the fixture's archive stands in (#2005).
describe.each([
  ...LOADED_SERIES.map((series) => ({ name: series.slug, series })),
  { name: 'the factions’ fixture', series: FACTION_LOADED },
])('lifting a record in $name', ({ series }) => {
  const { archive } = series
  const payloads = payloadsFor(archive)

  it('lifts every open record as its own page draws it', () => {
    let checked = 0
    for (const r of readersOf(series)) {
      for (const entity of r.archive.entities) {
        const slot = recordPageOf(entity.id, r)?.detail.slot
        if (slot?.open !== true) {
          continue
        }
        const lift = payloadNamed(payloads, PAGE_LIFT[entity.kind])
        const handle = handleOf(entity.id, r.archive)
        expect(
          lift.run(r.bookmark, r.locale, handle),
          `${entity.id} at ${JSON.stringify(r.bookmark)} in ${r.locale}`,
        ).toStrictEqual(slot.record)
        checked++
      }
    }
    expect(checked).toBeGreaterThan(0)
  }, 60_000)

  it('lifts a covered record as its page would draw it opened, with its own id', () => {
    let checked = 0
    for (const r of readersOf(series)) {
      for (const entity of r.archive.entities) {
        if (recordPageOf(entity.id, r)?.detail.slot.open !== false) {
          continue
        }
        const lift = payloadNamed(payloads, PAGE_LIFT[entity.kind])
        const lifted = lift.run(
          r.bookmark,
          r.locale,
          handleOf(entity.id, r.archive),
        )
        const where = `${entity.id} at ${JSON.stringify(r.bookmark)} in ${r.locale}`
        expect(lifted, where).toMatchObject({ id: entity.id })
        expect(lifted, where).toStrictEqual(openedFor(entity, r))
        checked++
      }
    }
    expect(checked).toBeGreaterThan(0)
  }, 60_000)

  it('lifts nothing on a page for a record of another kind', () => {
    const r = readerFor(archive, ceilingOf(series), 'en')
    const records = oneOfEachKind(r.archive.entities)
    let checked = 0

    for (const [kind, name] of Object.entries(PAGE_LIFT)) {
      const lift = payloadNamed(payloads, name)
      for (const record of records) {
        if (record.kind === kind) {
          continue
        }
        const handle = handleOf(record.id, r.archive)
        expect(
          lift.run(r.bookmark, 'en', handle),
          `${name} ${record.id}`,
        ).toBeNull()
        checked++
      }
    }
    expect(checked).toBeGreaterThan(0)
  })
})

describe('lifting an arc as a row', () => {
  it('lifts an arc through liftCharacter and liftRecord', () => {
    let lifted = 0
    for (const series of LOADED_SERIES) {
      const payloads = payloadsFor(series.archive)
      const r = readerFor(series.archive, ceilingOf(series), 'en')
      const arc = r.archive.entities.find(({ kind }) => kind === 'arc')
      if (arc === undefined) {
        continue
      }
      const handle = handleOf(arc.id, r.archive)
      for (const name of ['liftCharacter', 'liftRecord']) {
        expect(
          payloadNamed(payloads, name).run(r.bookmark, 'en', handle),
          `${series.slug} ${name}`,
        ).toMatchObject({ id: arc.id })
        lifted++
      }
    }
    expect(lifted).toBeGreaterThan(0)
  })
})
