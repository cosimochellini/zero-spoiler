import type { Rect } from '~/components/chartGeometry'
import {
  inside,
  type LabelFrame,
  type LabelSearch,
  layoutWith,
  rowOffset,
  rowsIn,
  shiftsOf,
} from '~/components/chartLabelLayout'
import { GAP, HALVES } from '~/components/chartLabelObstacles'
import type { LabelBox, NameSpot } from '~/components/chartLabels'

/** Whether two boxes touch, including a small reading gap. */
export function labelsOverlap(a: LabelBox, b: LabelBox): boolean {
  return (
    Math.abs(a.x - b.x) < (a.width + b.width) / HALVES + GAP
    && Math.abs(a.y - b.y) < (a.height + b.height) / HALVES + GAP
  )
}

/**
 * `layoutLabels`' search as it was before #1736: every candidate checked
 * against every box placed, in a list. The layout now files the boxes in
 * row bands and skips what cannot fit; a test holds it to this search,
 * label for label. Everything around the search is the layout's own.
 */

/** The boxes a label must stand clear of, and the room it must stay in. */
interface ScanRowsOptions {
  obstacles: LabelBox[]
  room: Rect
}

/** Every row of the room in turn, each option of it against every box. */
function scanRows(
  wanted: LabelBox,
  shifts: number[],
  { obstacles, room }: ScanRowsOptions,
): LabelBox | undefined {
  for (let step = 0; step <= rowsIn(room); step += 1) {
    const offset = rowOffset(step)
    const options = shifts.map((shift) =>
      inside({ ...wanted, x: wanted.x + shift, y: wanted.y + offset }, room),
    )
    const found = options.find((candidate) =>
      obstacles.every((other) => !labelsOverlap(candidate, other)),
    )
    if (found !== undefined) {
      return found
    }
  }

  return undefined
}

/** The search over a plain list of boxes. */
function listSearch(): LabelSearch {
  const obstacles: LabelBox[] = []

  return {
    add: (box) => {
      obstacles.push(box)
    },
    place: (wanted, room) => {
      for (const shifts of shiftsOf(wanted, room)) {
        const found = scanRows(wanted, shifts, { obstacles, room })
        if (found !== undefined) {
          return found
        }
      }

      return inside(wanted, room)
    },
  }
}

/** The labels' boxes, as the search before #1736 set them. */
export function slowLayoutLabels(
  spots: NameSpot[],
  frame: LabelFrame,
  here: NameSpot | null = null,
): (LabelBox | undefined)[] {
  return layoutWith(spots, { frame, here, search: listSearch() })
}
