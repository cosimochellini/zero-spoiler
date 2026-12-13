import type { Translate } from '~/i18n/types'
import { type BookmarkMode, episodeValue } from '~/lib/progress/episode'
import type { BookmarkSeries } from '~/lib/progress/series'
import type { ArcSpan } from '~/lib/view/arcs'

/** An arc's span as a tile and a page print it: a label and the numbers. */
export interface SpanWords {
  label: string
  value: string
}

/** The reader's unit, and the series that turns an episode into a season. */
export interface SpanOptions {
  mode: BookmarkMode
  series: BookmarkSeries
}

/**
 * Where an arc runs, in the reader's unit: "Episodes" over `264–312`, or
 * "From episode" over `1156` for the last arc the unit tells. A season
 * reader reads season codes. The server sent the span in the reader's own
 * unit (`arcs.server`), so the numbers are absolute episodes or chapters.
 */
export function spanWords(
  t: Translate,
  span: ArcSpan,
  { mode, series }: SpanOptions,
): SpanWords {
  const at = (value: number): string => episodeValue(value, mode, series)

  return span.last === undefined ?
      { label: t(`arc.spanFrom.${mode}`), value: at(span.first) }
    : {
        label: t(`arc.span.${mode}`),
        value: `${at(span.first)}–${at(span.last)}`,
      }
}
