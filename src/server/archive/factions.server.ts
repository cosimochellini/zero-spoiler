import { byNumber, byValue } from 'sort-es'

import { toldIn } from '~/data/reveal'
import type { Entity } from '~/data/types'
import { hasPage } from '~/lib/progress/series'
import { type Gated, type Source, thresholdIn } from '~/lib/progress/spoiler'
import type {
  FactionBands,
  FactionIndexView,
  FactionMembers,
  FactionPage,
} from '~/lib/view/factions'
import type { RecordLink } from '~/lib/view/facts'
import type { SeatLink } from '~/lib/view/power'
import type {
  CharacterView,
  CoveredRecord,
  WaypointView,
} from '~/lib/view/records'

import type { HeadKeys } from './head.server'
import { powerPage, seatsHeldBy } from './power.server'
import {
  characterOf,
  inlineFirst,
  recordOf,
  waypointOf,
} from './project.server'
import { atDemoEnd, coveredOf, drawnAsList, type Reader } from './reader.server'
import { recordPage, type RecordPageOptions } from './recordPage.server'

/**
 * What the factions' index, a faction's own page and a character's links to
 * their factions may say at one bookmark (#2005). A faction is a record whose
 * id is one of the series' groups: the id its members' affiliation entries
 * tag, and its body of power's if it has one (`~/data/factions.test` holds the
 * three together).
 */

/** How many open tiles ship their drawings: a phone's first screen and more. */
const INLINE_FACTIONS = 6

/**
 * How many tiles of each band of a faction's page ship their drawings, as an
 * arc page's: the first rows of the members, a few of the former ones.
 */
const INLINE_MEMBERS = 8
const INLINE_FORMER = 3

/** What a faction's page calls itself, open and under fog. */
const FACTION_HEAD: HeadKeys = {
  foggedDescription: 'faction.foggedDescription',
  foggedTitle: 'faction.foggedTitle',
  pageTitle: 'faction.pageTitle',
}

/** The factions' index: the open ones in the reader's order, and the fog. */
export function factionIndex(r: Reader): FactionIndexView {
  const { covered, open, total } = r.split(
    r.archive.entities.filter(({ kind }) => kind === 'faction'),
    recordOf,
  )

  return { covered, filed: total, open: inlineFirst(open, INLINE_FACTIONS) }
}

/** The faction an id files, or `undefined` for a record of another kind. */
function factionOf(id: string, r: Reader): Entity | undefined {
  const entity = r.archive.getEntity(id)
  return entity?.kind === 'faction' ? entity : undefined
}

/**
 * A faction's page, or `undefined` for an id that is no faction: the route
 * turns that into its 404. Its bands come apart (`factionBands`), as an arc
 * page's do.
 */
export function factionPage(id: string, r: Reader): FactionPage | undefined {
  const page = factionRecord(id, r)
  return page === undefined ? undefined : recordPage(page, r)
}

/**
 * A faction's page as its loader describes it, which its lift draws too
 * (`./peek.server`), or `undefined` for an id that is no faction.
 */
export function factionRecord(
  id: string,
  r: Reader,
): RecordPageOptions<'faction', WaypointView, object> | undefined {
  const entity = factionOf(id, r)
  return entity === undefined ? undefined : (
      {
        kind: 'faction',
        entity,
        head: FACTION_HEAD,
        slot: waypointOf,
        open: () => ({}),
      }
    )
}

/**
 * An open faction's bands, or `undefined` for an id that is no faction or one
 * the reader has not reached: a covered page has none, and "Show anyway"
 * lifts the header alone. With no bookmark they stand where an arc page's do
 * (`arcBands`): at the demo's end once the demo has reached the faction, else
 * at the faction's own first appearance.
 *
 * Only bands that stand where a list does (`drawnAsList`) leave drawings
 * behind, and link the ranks page when it lists the faction (`powerPage`):
 * from a faction past the demo, its section would not be there. A series with
 * no ranks page links none.
 */
export function factionBands(id: string, r: Reader): FactionBands | undefined {
  const faction = factionOf(id, r)
  if (faction === undefined || !r.sees(faction)) {
    return undefined
  }
  const { covered, current, former } = factionMembers(faction, r)
  const demo = atDemoEnd(faction, r)
  const asList = drawnAsList(faction, r)
  const ranks =
    asList
    && hasPage(r.archive.series, 'ranks')
    && powerPage(r).bodies.some((body) => body.id === id)

  const drawn = (list: CharacterView[], first: number): CharacterView[] =>
    asList ? inlineFirst(list, first) : list

  return {
    covered: coveredToSend(covered),
    current: drawn(current, INLINE_MEMBERS),
    former: drawn(former, INLINE_FORMER),
    ...(demo && { demo }),
    ...(ranks && { ranks }),
  }
}

/**
 * The covered members a page sends: none where only one is left, whoever else
 * is on it. One threshold under a faction's name dates its next member: the
 * Straw Hats' would tell when Robin's record opens (#2008).
 */
function coveredToSend(covered: CoveredRecord[]): CoveredRecord[] {
  return covered.length === 1 ? [] : covered
}

/**
 * The factions a character belongs to now, for their own page: only one the
 * reader has opened, in a series that opens the pages. `seats` is what they
 * hold (`seatsHeldBy`), read once for every faction asked.
 */
export function factionLinks(
  entity: Entity,
  seats: SeatLink[],
  r: Reader,
): RecordLink[] {
  if (!r.archive.series.features.factionPages) {
    return []
  }

  return r.archive.entities.flatMap((record) =>
    (
      record.kind === 'faction'
      && r.sees(record)
      && belongs({ entity, group: record.id, seats }, r)
    ) ?
      { id: record.id, name: record.name[r.locale] }
    : [],
  )
}

/**
 * The members of an open faction (owner, 2026-12-24): whoever its tags or its
 * seats have named by the bookmark.
 *
 * - Current: the latest affiliation entry reached tags the faction, or they
 *   hold a seat of it, by their own page's rule (`seatsHeldBy`: a body that
 *   has ended seats no one).
 * - Former: neither any more, or dead. `presumed-dead` moves nobody, and a
 *   later status that is not `deceased` moves them back. Former too:
 *   whoever an entry tells had already left it (`formerFactions`), from that
 *   entry's gate on. A tag or a seat of the faction makes them current again
 *   for as long as it lasts. Before the gate they are in no list, and never
 *   covered, whichever gate it is.
 * - Covered: a character not reached yet, only where the membership opens
 *   with the character's own record. One who joins, or is revealed, later is
 *   in no list and no count until then: a tile's threshold would tell which
 *   character it is about once that record opens. One whose record opens in
 *   several factions at once is covered in one alone (`homeOf`): the same
 *   handle and threshold on two pages would tell that somebody is in both.
 */
export function factionMembers(faction: Entity, r: Reader): FactionMembers {
  const gatesIn = membershipGates(r)
  const members: FactionMembers = { covered: [], current: [], former: [] }

  for (const entity of r.order(r.archive.characters)) {
    const standing = standingOf({ entity, gatesIn, group: faction.id }, r)
    if (standing === 'covered') {
      members.covered.push(coveredOf(entity, r.archive))
    } else if (standing !== null) {
      members[standing].push(characterOf(entity, r))
    }
  }

  return members
}

/** The gate of each membership that joins a character to a group. */
type GatesIn = (entity: Entity, group: string) => Gated[]

/** A character and a group, with the gates that may join them. */
interface Membership {
  entity: Entity
  gatesIn: GatesIn
  group: string
}

/** The list a character goes in, if any (`factionMembers`). */
function standingOf(
  { entity, gatesIn, group }: Membership,
  r: Reader,
): keyof FactionMembers | null {
  if (!r.sees(entity)) {
    const covered =
      gatesIn(entity, group).some((gate) => opensWith(gate, entity, r))
      && homeOf({ entity, gatesIn }, r) === group
    return covered ? 'covered' : null
  }
  const told = [
    ...gatesIn(entity, group),
    ...r.archive.formerGatesOf(entity, group),
  ]
  if (told.some((gate) => r.sees(gate))) {
    return belongs({ entity, group }, r) ? 'current' : 'former'
  }

  return null
}

/**
 * The one faction that covers a character: of those their record opens in,
 * the one that opens last, and on a tie the first in the order of their tags.
 * It is read off the archive in the reader's unit, never off the bookmark, so
 * it does not move as another faction opens: until the last one does, the
 * character is covered nowhere. With no bookmark the unit is the episode,
 * which orders a shared page's lists too, or the one source of a faction one
 * medium alone tells (`pageReader`).
 */
function homeOf(
  { entity, gatesIn }: Pick<Membership, 'entity' | 'gatesIn'>,
  r: Reader,
): string | undefined {
  const { unit } = r
  const opensAt = thresholdIn(entity, unit)
  const tags = r.archive.dossierOf(entity)?.affiliation ?? []
  const groups = new Set(tags.flatMap(({ factions = [] }) => factions))
  for (const { id } of r.archive.bodies) {
    groups.add(id)
  }

  const opened: Entity[] = []
  for (const id of groups) {
    const faction = factionOf(id, r)
    const isTold = gatesIn(entity, id).some(
      (gate) => toldIn(gate, unit) && thresholdIn(gate, unit) <= opensAt,
    )
    if (faction !== undefined && isTold) {
      opened.push(faction)
    }
  }

  // The sort is stable, so a tie stays in the order of the tags.
  return opened.toSorted(
    byValue((faction) => thresholdIn(faction, unit), byNumber({ desc: true })),
  )[0]?.id
}

/** Tags and seats, a group's seats read once for every character asked. */
function membershipGates(r: Reader): GatesIn {
  const seated = new Map<string, Map<string, Gated[]>>()

  return (entity, group) => {
    const seats = seated.get(group) ?? seatGatesOf(group, r)
    seated.set(group, seats)
    return [
      ...r.archive.tagGatesOf(entity, group),
      ...(seats.get(entity.id) ?? []),
    ]
  }
}

/** The gate of every holding of a group's seats, by its holder's id. */
function seatGatesOf(group: string, r: Reader): Map<string, Gated[]> {
  const gates = new Map<string, Gated[]>()
  const body = r.archive.bodies.find(({ id }) => id === group)
  const holdings = body?.seats.flatMap(({ holders }) => holders) ?? []
  for (const { gate, value } of holdings) {
    if (value !== null) {
      gates.set(value, [...(gates.get(value) ?? []), gate])
    }
  }
  return gates
}

/** A character and a group, with the seats they hold if already read. */
interface Belonging {
  entity: Entity
  group: string
  seats?: SeatLink[]
}

/** Whether a character the reader has met is in the group now, and alive. */
function belongs({ entity, group, seats }: Belonging, r: Reader): boolean {
  return (
    r.archive.latestOf(r, entity, 'status') !== 'deceased'
    && (r.archive.factionsOf(r, entity)?.includes(group) === true
      || (seats ?? seatsHeldBy(entity, r)).some(({ id }) => id === group))
  )
}

const SOURCES: Source[] = ['episode', 'chapter']

/**
 * Whether a membership is already told when the character's record opens, in
 * the source the reader follows: their bookmark's, or, on the page of a
 * faction one source alone tells, that one (`pageReader`). A visitor with
 * neither may go on in either, so in both.
 */
function opensWith(gate: Gated, entity: Entity, r: Reader): boolean {
  if (r.bookmark?.mode === 'film') {
    return r.has(gate) && r.threshold(gate) <= r.threshold(entity)
  }
  const own = SOURCES.find((source) => r.has({ ...gate, source }))
  const units = own === undefined ? SOURCES : [own]

  return (
    r.has(gate)
    && units.every(
      (unit) => thresholdIn(gate, unit) <= thresholdIn(entity, unit),
    )
  )
}
