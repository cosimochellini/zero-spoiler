import type { Bookmark } from '~/lib/progress/episode'
import type { BookmarkSeries } from '~/lib/progress/series'
import { type Gated, type Medium, thresholdIn } from '~/lib/progress/spoiler'
import type { Step } from '~/lib/view/records'

/**
 * The onboarding dial's point: an episode, a chapter or, on a series with
 * films, a film inside the series' demo span (through Enies Lobby, for One
 * Piece). A season is not offered; the dial is a demonstration, and the season
 * form is in the fields under it.
 */
export interface DialPoint {
  mode: Medium
  value: number
}

/** The bookmark the dial's point would save, or stand at on a trial. */
export function dialBookmark(point: DialPoint): NonNullable<Bookmark> {
  switch (point.mode) {
    case 'chapter': {
      return { mode: 'chapter', chapter: point.value }
    }
    case 'episode': {
      return { mode: 'episode', episode: point.value }
    }
    case 'film': {
      return { mode: 'film', film: point.value }
    }
  }
}

/** Where the dial starts: at the trial point, or at the first episode. */
export function dialStart(start: Bookmark): DialPoint {
  switch (start?.mode) {
    case 'chapter': {
      return { mode: 'chapter', value: start.chapter }
    }
    case 'episode': {
      return { mode: 'episode', value: start.episode }
    }
    case 'film': {
      return { mode: 'film', value: start.film }
    }
    default: {
      return { mode: 'episode', value: 1 }
    }
  }
}

/** The units the dial offers: films only on a series that has them. */
export function dialUnits(series: BookmarkSeries): Medium[] {
  return series.films === undefined ?
      ['episode', 'chapter']
    : ['episode', 'chapter', 'film']
}

/** The last point the dial reaches in its unit: the end of the demo span. */
export function dialLast(
  mode: DialPoint['mode'],
  series: BookmarkSeries,
): number {
  switch (mode) {
    case 'chapter': {
      return series.demoLastChapter
    }
    case 'episode': {
      return series.demoLastEpisode
    }
    case 'film': {
      // A series without films offers no such unit (`dialUnits`).
      return series.films?.demoLast ?? 1
    }
  }
}

/** What a switch of unit converts by. */
export interface DialRoute {
  /** The chapter each demo episode reaches, index 0 for episode 1. */
  chapterAt: number[]
  series: BookmarkSeries
}

/**
 * The dial's point in another unit, converted where the story order permits
 * it. Going back, the dial lands on the first episode that reaches the
 * chapter, so a round trip from episode 45 never comes back later than 45
 * when several episodes share a chapter; with none reaching it exactly, on
 * the last episode that does not pass it.
 */
export function switchUnit(
  point: DialPoint,
  mode: Medium,
  { chapterAt, series }: DialRoute,
): DialPoint {
  // The show reorders book events, so the furthest adapted chapter can spoil either direction.
  // A series with films estimates no medium from another.
  if (series.slug === 'game-of-thrones' || series.films !== undefined) {
    return { mode, value: 1 }
  }

  if (point.mode === 'episode') {
    return { mode: 'chapter', value: chapterAt[point.value - 1] ?? 1 }
  }

  const exact = chapterAt.indexOf(point.value)
  const reached =
    exact === -1 ?
      chapterAt.findLastIndex((chapter) => chapter <= point.value)
    : exact
  return { mode: 'episode', value: Math.max(1, reached + 1) }
}

/**
 * Whether the dial has reached a record or a fact. The browser's own copy of
 * the server's rule, for the one page that sends records ahead of the
 * reader: inclusive, and in the dial's unit only.
 */
export function dialSees(point: DialPoint, gated: Gated): boolean {
  return point.value >= thresholdIn(gated, point.mode)
}

/** The latest step the dial has reached, if any. */
export function latestStep<T>(
  steps: Step<T>[],
  point: DialPoint,
): T | undefined {
  return steps.findLast((step) => dialSees(point, step))?.value
}
