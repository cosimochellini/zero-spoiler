import { describe, expect, it } from 'vitest'

import type { Entity, SeriesArchive } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { Source } from '~/lib/progress/spoiler'
import type { CoveredRecord } from '~/lib/view/records'
import {
  FACTION_ARCHIVE as ARCHIVE,
  chapterOf,
  FACTION_LOADED,
  FAMILY,
  TROUPE,
} from '~/test/factions'
import { leaksOf } from '~/test/fog'
import { drawnFor, heldTo } from '~/test/visitor'

import { factionIndex, factionMembers } from './factions.server'
import { entityForHandle, handleOf } from './handle.server'
import { type Payload, payloadsFor } from './payloads.server'
import { peekRecord } from './peek.server'
import { pageReader, type Reader, readerFor } from './reader.server'

/**
 * The factions' index and a faction's members (#2005), against pins, on the
 * fixture (`~/test/factions`): no series files a faction yet.
 */

const UNITS: Source[] = ['episode', 'chapter']

/** The reader at the point an episode tells, in either medium. */
function readerAt(unit: Source, episode: number): Reader {
  const bookmark: Bookmark =
    unit === 'chapter' ?
      { mode: 'chapter', chapter: chapterOf(episode) }
    : { mode: 'episode', episode }
  return readerFor(ARCHIVE, bookmark, 'en')
}

/** The ids behind the handles of covered records. */
function liftedIds(
  covered: CoveredRecord[],
  r: Reader,
): (string | undefined)[] {
  return covered.map(({ handle }) => entityForHandle(handle, r.archive)?.id)
}

const leaksIn = leaksOf(FACTION_LOADED)

type Standing = 'absent' | 'covered' | 'current' | 'former'
type Pins = [from: number, standing: Standing][]

/** Where each character stands in the troupe, from its gate (10) on. */
const PINS: Record<string, Pins> = {
  joiner: [
    [10, 'absent'],
    [20, 'current'],
  ],
  leaver: [
    [10, 'current'],
    [25, 'former'],
  ],
  captain: [
    [10, 'current'],
    [30, 'former'],
  ],
  deputy: [[10, 'current']],
  fallen: [
    [10, 'covered'],
    [12, 'current'],
    [28, 'former'],
  ],
  returned: [
    [10, 'covered'],
    [12, 'current'],
    [28, 'former'],
    [50, 'current'],
  ],
  lost: [
    [10, 'covered'],
    [12, 'current'],
  ],
  reader: [[10, 'absent']],
  mole: [
    [10, 'absent'],
    [45, 'current'],
  ],
  heir: [
    [10, 'covered'],
    [33, 'current'],
    [60, 'former'],
  ],
  usurper: [
    [10, 'absent'],
    [38, 'current'],
    [60, 'former'],
  ],
  recruit: [
    [10, 'covered'],
    [35, 'current'],
  ],
  split: [
    [10, 'covered'],
    [36, 'current'],
  ],
  twist: [
    [10, 'absent'],
    [41, 'current'],
  ],
  exile: [[10, 'absent']],
}

/** Those the manga tells otherwise. */
const MANGA_PINS: Record<string, Pins> = {
  reader: [
    [10, 'absent'],
    [22, 'current'],
  ],
  split: [
    [10, 'absent'],
    [38, 'current'],
  ],
  twist: [
    [10, 'covered'],
    [36, 'current'],
  ],
  exile: [
    [10, 'covered'],
    [37, 'current'],
  ],
}

/** Every point from the troupe's gate to one past the last pin. */
const POINTS = Array.from({ length: 52 }, (_, at) => at + 10)

/** The pinned ids of one standing, in the order the characters are met. */
function pinned(unit: Source, point: number, wanted: Standing): string[] {
  const pins = unit === 'chapter' ? { ...PINS, ...MANGA_PINS } : PINS
  return Object.entries(pins)
    .filter(
      ([, steps]) => steps.findLast(([from]) => from <= point)?.[1] === wanted,
    )
    .map(([id]) => id)
}

describe('the members of a faction', () => {
  it('pins every character of the fixture', () => {
    expect(ARCHIVE.characters.map(({ id }) => id)).toStrictEqual(
      Object.keys(PINS),
    )
  })

  it.each(UNITS)('stand where each point tells them (%s)', (unit) => {
    for (const point of POINTS) {
      const r = readerAt(unit, point)
      const { covered, current, former } = factionMembers(TROUPE, r)

      expect(
        {
          covered: liftedIds(covered, r),
          current: current.map(({ id }) => id),
          former: former.map(({ id }) => id),
        },
        `${unit} of ${String(point)}`,
      ).toStrictEqual({
        covered: pinned(unit, point, 'covered'),
        current: pinned(unit, point, 'current'),
        former: pinned(unit, point, 'former'),
      })
    }
  })

  it.each(UNITS)('name no character not reached yet (%s)', (unit) => {
    for (const point of POINTS) {
      const r = readerAt(unit, point)

      expect(
        leaksIn(factionMembers(TROUPE, r), r.bookmark),
        String(point),
      ).toStrictEqual([])
    }
  })

  it('cover, with no bookmark, only who is a member from the start in both media', () => {
    const r = pageReader(ARCHIVE, null, { id: TROUPE.id, locale: 'en' })
    const { covered, current } = factionMembers(TROUPE, r)

    expect(current.map(({ id }) => id)).toStrictEqual([
      'leaver',
      'captain',
      'deputy',
    ])
    expect(liftedIds(covered, r)).toStrictEqual([
      'fallen',
      'returned',
      'lost',
      'heir',
      'recruit',
    ])
  })

  it.each(UNITS)(
    'cover, on the page of a faction told in one medium, whom its own reader sees covered (%s)',
    (source) => {
      const troupe: Entity = { ...TROUPE, source }
      const archive: SeriesArchive = {
        ...ARCHIVE,
        entities: ARCHIVE.entities.map((entity) =>
          entity.id === troupe.id ? troupe : entity,
        ),
        getEntity: (id) => (id === troupe.id ? troupe : ARCHIVE.getEntity(id)),
      }
      const page = { id: troupe.id, locale: 'en' } as const
      const { bookmark } = readerAt(source, 10)

      for (const r of [
        pageReader(archive, bookmark, page),
        pageReader(archive, null, page),
      ]) {
        const { covered, current } = factionMembers(troupe, r)

        expect(liftedIds(covered, r)).toStrictEqual(
          pinned(source, 10, 'covered'),
        )
        expect(current.map(({ id }) => id)).toStrictEqual(
          pinned(source, 10, 'current'),
        )
      }
    },
  )

  it('are none for a faction nobody is tagged with', () => {
    expect(factionMembers(FAMILY, readerAt('episode', 60))).toStrictEqual({
      covered: [],
      current: [],
      former: [],
    })
  })
})

describe('the factions’ index', () => {
  it.each(UNITS)('opens each faction at its own gate (%s)', (unit) => {
    const opened = (point: number): string[] =>
      factionIndex(readerAt(unit, point)).open.map(({ id }) => id)

    expect(opened(9)).toStrictEqual([])
    expect(opened(10)).toStrictEqual(['phantom-troupe'])
    expect(opened(39)).toStrictEqual(['phantom-troupe'])
    expect(opened(40)).toStrictEqual(['phantom-troupe', 'zoldyck-family'])
    expect(factionIndex(readerAt(unit, 9))).toMatchObject({ filed: 2 })
    expect(factionIndex(readerAt(unit, 9)).covered).toHaveLength(2)
  })

  it.each(LOCALES)('says nothing of a covered faction (%s)', (locale) => {
    const r = readerFor(ARCHIVE, { mode: 'episode', episode: 39 }, locale)
    const index = factionIndex(r)
    const sent = JSON.stringify(index)

    expect(index.covered).toStrictEqual([
      {
        handle: handleOf(FAMILY.id, r.archive),
        kind: 'faction',
        revealedAtChapter: 80,
        revealedAtEpisode: 40,
      },
    ])
    expect(sent).toContain(TROUPE.name[locale])
    expect(sent).not.toContain(FAMILY.id)
    expect(sent).not.toContain(FAMILY.name[locale])
  })

  it('covers a faction under a handle that lifts it', () => {
    const r = readerAt('episode', 9)
    const handles = factionIndex(r).covered.map(({ handle }) => handle)

    expect(handles.map((handle) => peekRecord(handle, r)?.id)).toStrictEqual([
      TROUPE.id,
      FAMILY.id,
    ])
  })
})

/** The payloads that name a faction, a member or a seat of the fixture. */
const SWEPT = new Set([
  'liftRecord',
  'loadCharacter',
  'loadDrawings',
  'loadFactions',
  'loadPower',
])

/** Every bookmark of the fixture, in both locales. */
const ASKS = FACTION_LOADED.bookmarks.flatMap((bookmark) =>
  LOCALES.map((locale) => ({ bookmark, locale })),
)

/** What a payload names past the bookmark at one ask. */
function leaksAt(
  payload: Payload,
  key: string,
  { bookmark, locale }: (typeof ASKS)[number],
): string[] {
  const ask = { bookmark, key, payload }
  const { archive } = readerFor(ARCHIVE, bookmark, locale)
  const sent = payload.run(bookmark, locale, key)
  // A peek is the reader lifting the fog on one record.
  const lifted =
    payload.name === 'liftRecord' ?
      entityForHandle(key, archive)?.id
    : undefined
  const options = {
    drawnFor: drawnFor(ARCHIVE, ask),
    excused: ({ id }: Entity) => id === lifted,
  }

  return heldTo(ARCHIVE, ask).flatMap((held) =>
    leaksIn(sent, held, options).map(
      (id) => `${id} via '${key}' @ ${JSON.stringify(bookmark)}`,
    ),
  )
}

/** What a payload names past the bookmark at every ask, for every key. */
function leaksAcross(payload: Payload): string[] {
  const keys = payload.keys?.() ?? ['']
  return ASKS.flatMap((ask) =>
    keys.flatMap((key) => leaksAt(payload, key, ask)),
  )
}

describe('every payload of the fixture', () => {
  const payloads = payloadsFor(ARCHIVE).filter(({ name }) => SWEPT.has(name))

  it('is asked', () => {
    expect(new Set(payloads.map(({ name }) => name))).toStrictEqual(SWEPT)
  })

  it.each(payloads)('$name names nothing not reached', (payload) => {
    expect(leaksAcross(payload)).toStrictEqual([])
  })
})
