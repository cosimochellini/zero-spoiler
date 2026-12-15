/**
 * A record page's context at the record's own first appearance (#1828):
 * derived from records the archive already holds, with no copy of its own.
 */

import type { RecordLink } from '~/lib/view/facts'
import type { SeatLink } from '~/lib/view/power'

/**
 * What was open where the record first appears, and nothing later: the same
 * for every reader, with a bookmark or without, because the page is about
 * the debut. Counted in the reader's unit, or with no bookmark in the earlier
 * medium (`debutReader`): `unit` is `chapter` when that is chapters. Absent
 * on a covered page.
 */
export interface DebutView {
  /**
   * Up to eight characters who first appear in the same arc before the
   * record, open there, nearest the debut first.
   */
  also: RecordLink[]
  /** The arc (a season, in Game of Thrones) the record first appears in. */
  arc?: DebutArc
  /** How many more of those characters there are, not named. */
  more: number
  /** The places that file the record, open there. */
  places: RecordLink[]
  /** The seats the character holds there (`seatsHeldBy`). */
  seats: SeatLink[]
  /** `chapter` when the debut is counted in chapters; episodes otherwise. */
  unit?: 'chapter'
}

/** The debut's arc: its name and its own summary, frozen at its threshold. */
export interface DebutArc extends RecordLink {
  summary: string
}

/**
 * The hash of an open arc's shelf on the characters page, which a record's
 * debut links its arc to for a reader with no arc pages (Game of Thrones'
 * books; the rest go to the arc's own page, #2003).
 */
export function arcAnchor(arc: string): string {
  return `arc-${arc}`
}

/** A record page's payload, which carries its debut once it is open. */
export interface Debuted {
  debut?: DebutView
}
