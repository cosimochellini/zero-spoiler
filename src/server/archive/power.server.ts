import type { ReaderBody, ReaderSeat } from '~/data/features'
import type { Entity } from '~/data/types'
import type {
  BodyView,
  PowerPageView,
  SeatLink,
  SeatView,
} from '~/lib/view/power'

import { groupLabel } from './printed.server'
import { drawingOf } from './project.server'
import type { Reader } from './reader.server'

/**
 * What the power page may say at one bookmark (epic #1084).
 *
 * A body the reader has not met is absent, not covered, and so is a seat of
 * one they have: the count of seats is a fact the story tells too. A holding
 * opens at its gate, the later of its entry, the seat's `told` and the body
 * (`withFeatures`), and its holder is named once the reader has met them too.
 * The latest holding the reader has reached decides the seat, by three rules:
 *
 * - A holder the reader has not met leaves the seat fogged: the change is
 *   told, so the holder before it is gone, and the new one is not named yet.
 *   The page sends the title alone, never the old holder nor the new one.
 * - A holder only the other medium has means the change never happened for
 *   this reader, and the previous holder stays.
 * - A holder is not named as such on their character page before the seat
 *   is told (`seatsHeldBy` asks the same `holderOf`).
 *
 * Only a holder reached sends a drawing: the one at the reader's bookmark.
 * A body's description is the latest version the reader has reached, in
 * their medium, and only that one: a later version never travels ahead.
 *
 * A body is listed only once the reader sees a seat of it held or vacant
 * (#1194): a name over seats all under fog is one the reader may not
 * recognise. Such a body sends nothing, not even its place in the order;
 * `fogged` says only that at least one exists, never how many.
 */
export function powerPage(r: Reader): PowerPageView {
  const bodies: BodyView[] = []
  let fogged = false
  for (const body of r.archive.bodies) {
    if (!r.sees(body)) {
      continue
    }
    const view = bodyOf(body, r)
    if (view.seats.some((seat) => seat.state !== 'unknown')) {
      bodies.push(view)
    } else {
      fogged = true
    }
  }

  return fogged ? { bodies, fogged } : { bodies }
}

function bodyOf(body: ReaderBody, r: Reader): BodyView {
  const seats: SeatView[] = []
  for (const seat of body.seats) {
    if (r.sees(seat.told)) {
      seats.push(seatOf(seat, r))
    }
  }

  const described = body.description.findLast((version) => r.sees(version.gate))

  return {
    ...(described !== undefined && { description: described.value[r.locale] }),
    id: body.id,
    kind: body.kind,
    name: labelOf(body, r),
    ended: body.ended !== undefined && r.sees(body.ended),
    seats,
  }
}

function seatOf(seat: ReaderSeat, r: Reader): SeatView {
  const title = seat.title[r.locale]
  const holder = holderOf(seat, r)
  if (holder === undefined) {
    return { title, state: 'unknown' }
  }
  if (holder === null) {
    return { title, state: 'vacant' }
  }

  return {
    title,
    state: 'held',
    holder: {
      id: holder.id,
      name: holder.name[r.locale],
      visual: drawingOf(holder, r),
    },
  }
}

/**
 * Who sits in a seat at the reader's bookmark: a character, `null` once it is
 * vacant, `undefined` while it is under fog. The power page and a
 * character's own page (`seatsHeldBy`) both ask here, so the two can never
 * disagree on who holds what.
 */
function holderOf(seat: ReaderSeat, r: Reader): Entity | null | undefined {
  // A holder the reader's source does not tell is not in their archive at
  // all, so that change never happened for them and the source's own last
  // holder stays. A mistyped id is caught by `bodyFaults`, not here.
  const holding = seat.holders.findLast(
    (entry) =>
      (entry.value === null
        || r.archive.getCharacter(entry.value) !== undefined)
      && r.sees(entry.gate),
  )
  if (holding === undefined) {
    return undefined
  }
  if (holding.value === null) {
    return null
  }

  // A change told before its holder is met names no one yet: the seat is
  // fogged, neither the old holder nor the new.
  const character = r.archive.getCharacter(holding.value)

  return character !== undefined && r.sees(character) ? character : undefined
}

/**
 * The seats a character holds at the reader's bookmark, for their own page
 * (#1095): exactly the seats the power page shows them in, by the same
 * `holderOf`, less those of a body that has ended, which they hold no more.
 * Only the current seat: a past one is history, which the power page does
 * not tell either. A council's seat title names its body already
 * ("Emperor"), so only a chain's or a crew's sends the body's name too.
 */
export function seatsHeldBy(entity: Entity, r: Reader): SeatLink[] {
  return r.archive.bodies.flatMap((body) =>
    stands(body, r) ? heldIn(body, entity, r) : [],
  )
}

/** The seats of one body a character holds at the bookmark. */
function heldIn(body: ReaderBody, entity: Entity, r: Reader): SeatLink[] {
  const held: SeatLink[] = []
  for (const seat of body.seats) {
    if (!r.sees(seat.told) || holderOf(seat, r)?.id !== entity.id) {
      continue
    }
    held.push({
      id: body.id,
      title: seat.title[r.locale],
      ...nameIfUntold(body, r),
    })
  }

  return held
}

/** Whether the reader has met a body and not yet seen it end. */
function stands(body: ReaderBody, r: Reader): boolean {
  return r.sees(body) && (body.ended === undefined || !r.sees(body.ended))
}

/** A chain's or a crew's name, which its seat titles do not say. */
function nameIfUntold(body: ReaderBody, r: Reader): Pick<SeatLink, 'body'> {
  return body.kind === 'council' ? {} : { body: labelOf(body, r) }
}

/** A body's name as the pages print it. */
function labelOf(body: ReaderBody, r: Reader): string {
  return groupLabel(body.id, r)
}
