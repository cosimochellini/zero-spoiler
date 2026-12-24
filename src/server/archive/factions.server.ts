import type { Entity } from '~/data/types'
import { type Gated, type Source, thresholdIn } from '~/lib/progress/spoiler'
import type { FactionIndexView } from '~/lib/view/factions'
import type { CharacterView, CoveredRecord } from '~/lib/view/records'

import { seatsHeldBy } from './power.server'
import { characterOf, inlineFirst, recordOf } from './project.server'
import { coveredOf, type Reader } from './reader.server'

/**
 * What the factions' index and a faction's members may say at one bookmark
 * (#2005). A faction is a record whose id is one of the series' groups: the
 * id its members' affiliation entries tag, and its body of power's if it has
 * one (`~/data/factions.test` holds the three together).
 */

/** How many open tiles ship their drawings: a phone's first screen and more. */
const INLINE_FACTIONS = 6

/** The factions' index: the open ones in the reader's order, and the fog. */
export function factionIndex(r: Reader): FactionIndexView {
  const { covered, open, total } = r.split(
    r.archive.entities.filter(({ kind }) => kind === 'faction'),
    recordOf,
  )

  return { covered, filed: total, open: inlineFirst(open, INLINE_FACTIONS) }
}

/** A faction's members at one bookmark, each list in the reader's order. */
export interface FactionMembers {
  covered: CoveredRecord[]
  current: CharacterView[]
  former: CharacterView[]
}

/**
 * The members of an open faction (owner, 2026-12-24): whoever its tags or its
 * seats have named by the bookmark.
 *
 * - Current: the latest affiliation entry reached tags the faction, or they
 *   hold a seat of it, by their own page's rule (`seatsHeldBy`: a body that
 *   has ended seats no one).
 * - Former: neither any more, or dead. `presumed-dead` moves nobody, and a
 *   later status that is not `deceased` moves them back.
 * - Covered: a character not reached yet, only where the membership opens
 *   with the character's own record. One who joins, or is revealed, later is
 *   in no list and no count until then: a tile's threshold would tell which
 *   character it is about once that record opens.
 */
export function factionMembers(faction: Entity, r: Reader): FactionMembers {
  const { id } = faction
  const seated = seatGatesOf(id, r)
  const members: FactionMembers = { covered: [], current: [], former: [] }

  for (const entity of r.order(r.archive.characters)) {
    const gates = [
      ...r.archive.tagGatesOf(entity, id),
      ...(seated.get(entity.id) ?? []),
    ]
    const standing = standingOf({ entity, gates, group: id }, r)
    if (standing === 'covered') {
      members.covered.push(coveredOf(entity, r.archive))
    } else if (standing !== null) {
      members[standing].push(characterOf(entity, r))
    }
  }

  return members
}

/** A character, a group, and the gate of each membership that joins them. */
interface Membership {
  entity: Entity
  gates: Gated[]
  group: string
}

/** The list a character goes in, if any (`factionMembers`). */
function standingOf(
  { entity, gates, group }: Membership,
  r: Reader,
): keyof FactionMembers | null {
  if (!r.sees(entity)) {
    return gates.some((gate) => opensWith(gate, entity, r)) ? 'covered' : null
  }
  if (gates.some((gate) => r.sees(gate))) {
    return belongs(entity, group, r) ? 'current' : 'former'
  }

  return null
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

/** Whether a character the reader has met is in the group now, and alive. */
function belongs(entity: Entity, group: string, r: Reader): boolean {
  return (
    r.archive.latestOf(r, entity, 'status') !== 'deceased'
    && (r.archive.factionsOf(r, entity)?.includes(group) === true
      || seatsHeldBy(entity, r).some(({ id }) => id === group))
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
  const own = SOURCES.find((source) => r.has({ ...gate, source }))
  const units = own === undefined ? SOURCES : [own]

  return (
    r.has(gate)
    && units.every(
      (unit) => thresholdIn(gate, unit) <= thresholdIn(entity, unit),
    )
  )
}
