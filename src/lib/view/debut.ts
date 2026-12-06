/**
 * A record page's context at the record's own first appearance (#1828):
 * derived from records the archive already holds, with no copy of its own.
 */

import type { RecordLink } from '~/lib/view/facts'
import type { SeatLink } from '~/lib/view/power'

/**
 * What was open where the record first appears, in the reader's unit, and
 * nothing later: the same for every reader, with a bookmark or without,
 * because the page is about the debut. Absent on a covered page.
 */
export interface DebutView {
  /** Up to eight characters open there, nearest the debut first. */
  also: RecordLink[]
  /** The arc (a season, in Game of Thrones) the record first appears in. */
  arc?: DebutArc
  /** How many more characters are open there, not named. */
  more: number
  /** The places that file the record, open there. */
  places: RecordLink[]
  /** The seats the character holds there (`seatsHeldBy`). */
  seats: SeatLink[]
}

/** The debut's arc: its name and its own summary, frozen at its threshold. */
export interface DebutArc extends RecordLink {
  summary: string
}

/**
 * The hash of an open arc's shelf on the characters page, which a record's
 * debut links its arc to.
 */
export function arcAnchor(arc: string): string {
  return `arc-${arc}`
}

/** A record page's payload, which carries its debut once it is open. */
export interface Debuted {
  debut?: DebutView
}
