import type { Entity } from '~/data/types'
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
 * page's payload, with the unit all of it is counted in. A covered page has
 * none. A place that files the record, a seat it holds and the arc before it
 * may each open later than the record: each is gated on its own.
 */
export function debutOf(entity: Entity, r: Reader): Debuted {
  if (!r.sees(entity)) {
    return {}
  }
  const at = debutReader(entity, r)
  const here = at.threshold(entity)
  const link = (record: Entity): RecordLink => ({
    id: record.id,
    name: record.name[r.locale],
  })

  const arc = at
    .order(r.archive.arcs)
    .findLast(
      (candidate) => at.sees(candidate) && at.threshold(candidate) <= here,
    )
  const met =
    arc === undefined ?
      []
    : r.archive.characters.filter(
        (character) =>
          character.id !== entity.id
          && at.sees(character)
          && at.threshold(character) >= at.threshold(arc),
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
