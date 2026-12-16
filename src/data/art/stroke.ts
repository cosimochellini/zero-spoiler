import type { Timeline } from '~/data/types'
import type { Stroke } from '~/lib/view/records'

/**
 * Re-exported under the archive's own name so a saga's drawings read as
 * strokes without naming the view models the browser takes them as.
 */

/**
 * A set of drawings keyed by the id of the record each was drawn for.
 *
 * A stroke itself is declared with the view models rather than here: a
 * drawing crosses the wire as its strokes, so the shape belongs to both
 * sides, and declaring it twice would leave two definitions to drift apart.
 */
export type Drawings = Record<string, Stroke[]>

/**
 * The records drawn again later in the story, keyed by id: each entry is a
 * whole drawing from the episode it is first safe to show, in ascending
 * order, like any other dated fact of a dossier. The drawing in `Drawings`
 * stays the one a reader below the first entry is shown.
 */
export type Redrawings = Record<string, Timeline<Stroke[]>>

/** Moves strokes as one piece, after any transform they already carry. */
export function moved(strokes: Stroke[], by: string): Stroke[] {
  return strokes.map((stroke) => {
    return {
      ...stroke,
      transform:
        stroke.transform === undefined ? by : `${by} ${stroke.transform}`,
    }
  })
}

/**
 * The same strokes with their accent made soft: a stage that adds a new
 * mark keeps the old drawing and moves the one accent to what the story
 * added.
 */
export function softened(strokes: Stroke[]): Stroke[] {
  return strokes.map((stroke) => {
    return stroke.role === 'accent' ? { ...stroke, role: 'soft' } : stroke
  })
}

/**
 * The same strokes with the first, the object's outline, put in tint: an
 * ability drawing that reuses its user's stage geometry (#2094, #2095).
 */
export function accented(strokes: Stroke[]): Stroke[] {
  return strokes.map((stroke, at) =>
    at === 0 ? { ...stroke, role: 'accent' } : stroke,
  )
}

export { type Stroke } from '~/lib/view/records'
