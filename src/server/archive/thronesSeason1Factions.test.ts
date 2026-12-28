import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import { changesIn } from '~/test/factionMembers'
import { type Side, sidesOf, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { factionMembers } from './factions.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * The house tags of stage 1 (#2026): season 1 and _A Game of Thrones_. Each
 * row is a member's change of side and the episode and chapter that tell it,
 * from the inventory's "Stage 1 tags"
 * (`docs/content-provenance/game-of-thrones-factions.md`), never read from
 * the archive. `source` is the one medium that tells it.
 */
interface TagPin {
  chapter: number
  episode: number
  faction: string
  id: string
  source?: Unit
}

/** Where a member joins: on no list before, current from the pin. */
const JOINS: TagPin[] = [
  { id: 'eddard-stark', faction: 'house-stark', episode: 1, chapter: 2 },
  // Her house by marriage: the story calls her Catelyn Stark.
  { id: 'catelyn-stark', faction: 'house-stark', episode: 1, chapter: 3 },
  {
    id: 'robert-baratheon',
    faction: 'house-baratheon',
    episode: 1,
    chapter: 5,
  },
  // The house opens with him (a lowered gate).
  { id: 'theon-greyjoy', faction: 'house-greyjoy', episode: 1, chapter: 2 },
  {
    id: 'daenerys-targaryen',
    faction: 'house-targaryen',
    episode: 1,
    chapter: 4,
  },
  { id: 'jaime-lannister', faction: 'kingsguard', episode: 1, chapter: 5 },
  // Birth houses (owner, 2026-12-28): Jaime's from his gate, Benjen's too.
  { id: 'jaime-lannister', faction: 'house-lannister', episode: 1, chapter: 5 },
  { id: 'benjen-stark', faction: 'house-stark', episode: 1, chapter: 6 },
  // Born Tullies, from House Tully's gate: an entry of its own for each.
  { id: 'catelyn-stark', faction: 'house-tully', episode: 6, chapter: 8 },
  { id: 'lysa-arryn', faction: 'house-tully', episode: 6, chapter: 35 },
  // Born a Targaryen, once he tells Jon so.
  { id: 'aemon', faction: 'house-targaryen', episode: 9, chapter: 61 },
  // Sworn at the Wall: he leaves House Stark at the same pin.
  { id: 'jon-snow', faction: 'nights-watch', episode: 3, chapter: 20 },
  { id: 'janos-slynt', faction: 'city-watch', episode: 4, chapter: 28 },
  { id: 'lysa-arryn', faction: 'house-arryn', episode: 5, chapter: 35 },
  { id: 'loras-tyrell', faction: 'house-tyrell', episode: 5, chapter: 30 },
  // A sellsword with no house until he takes Tyrion's side.
  { id: 'bronn', faction: 'house-lannister', episode: 6, chapter: 41 },
  // From the Hound to a white cloak.
  { id: 'sandor-clegane', faction: 'kingsguard', episode: 8, chapter: 58 },
  { id: 'walder-frey', faction: 'house-frey', episode: 9, chapter: 60 },
  // Records the show opens in later seasons, the books in the first.
  { id: 'roose-bolton', faction: 'house-bolton', episode: 14, chapter: 54 },
  { id: 'boros-blount', faction: 'kingsguard', episode: 19, chapter: 34 },
  { id: 'edmure-tully', faction: 'house-tully', episode: 23, chapter: 72 },
  // Only the books have him.
  {
    id: 'harwin',
    faction: 'house-stark',
    episode: 1,
    chapter: 2,
    source: 'chapter',
  },
]

/** Where a member leaves: current one count before, former from the pin. */
const LEAVES: TagPin[] = [
  { id: 'jon-snow', faction: 'house-stark', episode: 3, chapter: 20 },
  // Dismissed from the Kingsguard: "Formerly of the Kingsguard".
  { id: 'barristan-selmy', faction: 'kingsguard', episode: 8, chapter: 58 },
  { id: 'sandor-clegane', faction: 'house-lannister', episode: 8, chapter: 58 },
  // His death.
  { id: 'eddard-stark', faction: 'house-stark', episode: 9, chapter: 66 },
]

/** Met as deserters: on no list before, former from their first entry. */
const MET_AS_FORMER: TagPin[] = [
  { id: 'stiv', faction: 'nights-watch', episode: 6, chapter: 38 },
  { id: 'wallen', faction: 'nights-watch', episode: 6, chapter: 38 },
]

/** Where a member stands on a faction at a bookmark, if anywhere. */
function standing(
  { faction, id }: Pick<TagPin, 'faction' | 'id'>,
  bookmark: Bookmark,
): 'current' | 'former' | null {
  const reader = readerFor(archive, bookmark, 'en')
  const entity = reader.archive.getEntity(faction)
  if (entity === undefined || !reader.sees(entity)) {
    return null
  }
  const { current, former } = factionMembers(entity, reader)
  if (current.some((member) => member.id === id)) {
    return 'current'
  }

  return former.some((member) => member.id === id) ? 'former' : null
}

/** Each row at both sides of its pin, in each medium that tells it. */
function casesOf(pins: TagPin[]): (Side & TagPin)[] {
  return pins.flatMap((pin) =>
    sidesOf(pin, archive.series).map((side) => ({ ...pin, ...side })),
  )
}

/**
 * The last count a leak scan reads in one medium: the pin's own where the
 * medium tells it, else the medium's ceiling, which it must never reach.
 */
function lastRead(pin: TagPin, unit: Unit): number {
  const { chapterCeiling, episodeCeiling } = archive.series
  if (unit === 'chapter') {
    return (pin.source ?? unit) === unit ? pin.chapter : chapterCeiling
  }

  return (pin.source ?? unit) === unit ? pin.episode : episodeCeiling
}

/** The sweep's bookmarks, as keys. */
const SWEPT = new Set(
  archive.bookmarks.map((bookmark) => JSON.stringify(bookmark)),
)

describe('the house tags of stage 1', () => {
  it.each(casesOf(JOINS))(
    'join $id to $faction at $unit $gate, and not one before',
    ({ before, faction, id, reached }) => {
      expect(standing({ faction, id }, before)).toBeNull()
      expect(standing({ faction, id }, reached)).toBe('current')
    },
  )

  it.each(casesOf(LEAVES))(
    'take $id off $faction at $unit $gate, and not one before',
    ({ before, faction, id, reached }) => {
      expect(standing({ faction, id }, before)).toBe('current')
      expect(standing({ faction, id }, reached)).toBe('former')
    },
  )

  it.each(casesOf(MET_AS_FORMER))(
    'meet $id as a former member of $faction at $unit $gate, and not before',
    ({ before, faction, id, reached }) => {
      expect(standing({ faction, id }, before)).toBeNull()
      expect(standing({ faction, id }, reached)).toBe('former')
    },
  )

  // The entry itself, read off the data: a tag on a record's first entry
  // shows on no page before the record opens, wherever the entry is dated.
  it.each([...JOINS, ...MET_AS_FORMER])(
    'tag $id with $faction first on the entry dated at its pin',
    ({ chapter, episode, faction, id }) => {
      const entity = archive.getEntity(id)
      const texts =
        entity === undefined ?
          []
        : (archive.dossierOf(entity)?.affiliation ?? [])
      const first = texts.find(({ factions = [], formerFactions = [] }) =>
        [...factions, ...formerFactions].includes(faction),
      )

      expect([first?.episode, first?.chapter]).toStrictEqual([episode, chapter])
    },
  )

  // The payload sweep asks every page on both sides of each pin.
  it.each(casesOf([...JOINS, ...LEAVES, ...MET_AS_FORMER]))(
    'sweep both sides of $id on $faction at $unit $gate',
    ({ before, reached }) => {
      expect(SWEPT.has(JSON.stringify(reached))).toBe(true)
      expect(before === null || SWEPT.has(JSON.stringify(before))).toBe(true)
    },
  )

  // The leak scan: no count before the pin puts the member on the page, in
  // either list, and a medium that does not tell the pin never does.
  it.each(
    [...JOINS, ...MET_AS_FORMER].flatMap((pin) =>
      (['episode', 'chapter'] as const).map((unit) => ({ ...pin, unit })),
    ),
  )(
    'show $id on $faction no sooner than the pin ($unit)',
    ({ unit, ...pin }) => {
      const { faction, id, source = unit } = pin
      const entity = archive.getEntity(faction)
      const told = source === unit
      const last = lastRead(pin, unit)
      const changes =
        entity === undefined ? {} : changesIn(archive, entity, [unit, last])

      expect(changes[id]?.[0]).toBe(told ? last : undefined)
    },
  )
})
