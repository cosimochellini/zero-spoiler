import type { LabelBox } from '~/components/chartLabels'

/**
 * The boxes a map's names must stand clear of, indexed for the label
 * layout's search (`~/components/chartLabelLayout`, #1736).
 */

/** The reading gap two boxes keep, in rendered pixels. */
export const GAP = 6
/** Half of something: a box's middle to its edge. */
export const HALVES = 2

/** How tall a band of the obstacles' index is, in rendered pixels. */
const BAND = 48
/** How far past its edges an obstacle is filed, so rounding loses none. */
const FILED_SLACK = 1

/** A box's left edge: the order a band keeps its boxes in. */
function leftOf(box: LabelBox): number {
  return box.x - box.width / HALVES
}

/** Where a box goes in a band kept in order of left edges. */
function slotIn(filed: LabelBox[], box: LabelBox): number {
  const left = leftOf(box)
  let low = 0
  let high = filed.length
  while (low < high) {
    const middle = (low + high) >> 1
    if (leftOf(filed[middle] ?? box) <= left) {
      low = middle + 1
    } else {
      high = middle
    }
  }

  return low
}

/** Two runs of boxes, each in order of left edges, as one. */
function merged(a: LabelBox[], b: LabelBox[]): LabelBox[] {
  const out: LabelBox[] = []
  let fromA = 0
  let fromB = 0
  while (fromA < a.length && fromB < b.length) {
    const first = a[fromA]
    const second = b[fromB]
    if (first === undefined || second === undefined) {
      break
    }
    if (leftOf(first) <= leftOf(second)) {
      out.push(first)
      fromA += 1
    } else {
      out.push(second)
      fromB += 1
    }
  }

  return [...out, ...a.slice(fromA), ...b.slice(fromB)]
}

/**
 * The boxes labels must stand clear of, filed by the bands of rows they
 * cover, reading gap included, each band in order of left edges (#1736).
 * Every candidate of one row of the search stands at the same height, so
 * the boxes it can touch are found once a row, from its own bands, and
 * only their columns are then checked for each candidate. The two halves
 * are `labelsOverlap`'s own (src/test/slowLabelLayout.ts), so a label lands exactly where checking every
 * box would put it.
 */
export class Obstacles {
  private bands = new Map<number, LabelBox[]>()

  /** Files a box under every band it, and its reading gap, covers. */
  add(box: LabelBox): void {
    const reach = box.height / HALVES + GAP + FILED_SLACK
    const top = Math.floor((box.y - reach) / BAND)
    const bottom = Math.floor((box.y + reach) / BAND)
    for (let band = top; band <= bottom; band++) {
      const filed = this.bands.get(band)
      if (filed === undefined) {
        this.bands.set(band, [box])
      } else {
        filed.splice(slotIn(filed, box), 0, box)
      }
    }
  }

  /** The boxes a label `height` tall, centred at `y`, overlaps in height. */
  across(y: number, height: number): LabelBox[] {
    const top = Math.floor((y - height / HALVES) / BAND)
    const bottom = Math.floor((y + height / HALVES) / BAND)
    // In order of left edges; a box filed under two bands may come twice,
    // and blocks the same.
    let near: LabelBox[] = []
    for (let band = top; band <= bottom; band++) {
      const level = (this.bands.get(band) ?? []).filter(
        (box) => Math.abs(y - box.y) < (height + box.height) / HALVES + GAP,
      )
      near = near.length === 0 ? level : merged(near, level)
    }

    return near
  }
}

/** Whether a candidate stands clear, across, of boxes level with it. */
export function clearOf(candidate: LabelBox, level: LabelBox[]): boolean {
  return level.every(
    (other) =>
      Math.abs(candidate.x - other.x)
      >= (candidate.width + other.width) / HALVES + GAP,
  )
}
