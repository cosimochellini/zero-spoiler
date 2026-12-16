import { arcTableOf } from '~/data/arcs'
import type { Entity } from '~/data/types'
import type { ArcSpan } from '~/lib/view/arcs'
import type { Debuted } from '~/lib/view/debut'
import type { RecordLink } from '~/lib/view/facts'

import { seatsHeldBy } from './power.server'
import { debutReader, type Reader } from './reader.server'

/** How many characters the debut names before it only counts the rest. */
const NAMED = 8

/**
 * A record page's context at the record's first appearance (#1828): the arc
 * it first appears in, the places that file it, the seats it holds and the
 * characters who first appear in the same arc before it, each only once a
 * reader at that point has reached it (`debutReader`), spread into the
 * page's payload, with the unit all of it is counted in. Only an open page
 * asks for it (`recordPage`): a covered page has none. A place that files
 * the record, a seat it holds and the arc before it may each open later than
 * the record: each is gated on its own.
 */
export function debutOf(entity: Entity, r: Reader): Debuted {
  const at = debutReader(entity, r)
  const here = at.threshold(entity)
  const link = (record: Entity): RecordLink => ({
    id: record.id,
    name: record.name[r.locale],
  })

  // The arc at the record's point, or none while it is covered: never an
  // earlier one the reader has seen (owner, 2026-12-14).
  const own = arcTableOf(at.archive).at(at.unit, here)
  const arc = own !== undefined && at.sees(own) ? own : undefined
  const met =
    arc === undefined ?
      []
    : debutsIn({ first: at.threshold(arc) }, at).filter(
        (character) => character.id !== entity.id && at.sees(character),
      )
  const also = at.nearest(entity, met, NAMED)
  const places = at
    .order(r.archive.places)
    .filter(
      (place) =>
        at.sees(place)
        && r.archive.placeDossierOf(place)?.filedHere.includes(entity.id)
          === true,
    )

  return {
    debut: {
      ...(arc !== undefined && {
        arc: { ...link(arc), summary: arc.summary[r.locale] },
      }),
      also: also.map((character) => link(character)),
      more: met.length - also.length,
      places: places.map((place) => link(place)),
      seats: entity.kind === 'character' ? seatsHeldBy(entity, at) : [],
      ...(at.mode === 'chapter' && { unit: 'chapter' as const }),
    },
  }
}

/**
 * The characters who first appear in a stretch of `at`'s unit, both ends
 * inclusive, in the archive's order: the arc a record page's debut names, up
 * to the record, and an arc's own page, its whole stretch (#1998). Every
 * character of `at`'s copy, open or not; the caller gates them.
 */
export function debutsIn(span: ArcSpan, at: Reader): Entity[] {
  return firstIn(span, at.archive.characters, at)
}

/**
 * The records among `records` whose threshold in `at`'s unit lies in a
 * stretch, in the order given: the rule an arc's debuts and its fruits or
 * abilities are both counted by.
 */
export function firstIn(
  span: ArcSpan,
  records: Entity[],
  at: Reader,
): Entity[] {
  return records.filter((record) => inSpan(span, at.threshold(record)))
}

/**
 * Whether a threshold lies in a stretch, both ends inclusive: the one rule
 * for what an arc's page counts as inside the arc, its stories included.
 */
export function inSpan({ first, last }: ArcSpan, here: number): boolean {
  return here >= first && (last === undefined || here <= last)
}
