import { type Bookmark, parseBookmark } from './episode'
import type { BookmarkSeries } from './series'

/**
 * A trial point as the onboarding wrote it, or `null`.
 *
 * Only an episode, a chapter or, on a series with films, a film inside the
 * series' demo span (through Enies Lobby for One Piece) counts. The dial
 * cannot set anything else, so a trial cookie past it was not written by the site, and reading it as a bookmark would
 * turn a session cookie into a way round the one the reader saves.
 */
export function parseTrial(
  raw: string | undefined,
  series: BookmarkSeries,
): Bookmark {
  const point = parseBookmark(raw, series)

  return point !== null && inDemo(point, series) ? point : null
}

/** Whether a point is one the dial can set: no season is. */
function inDemo(point: NonNullable<Bookmark>, series: BookmarkSeries): boolean {
  switch (point.mode) {
    case 'chapter': {
      return point.chapter <= series.demoLastChapter
    }
    case 'episode': {
      return point.episode <= series.demoLastEpisode
    }
    case 'film': {
      return point.film <= (series.films?.demoLast ?? 0)
    }
    case 'season': {
      return false
    }
  }
}

/**
 * The trial point a request stands at: the trial cookie's, and only while
 * the reader has no bookmark of their own.
 */
export function trialForRequest(
  cookie: string | undefined,
  trial: string | undefined,
  series: BookmarkSeries,
): Bookmark {
  return parseBookmark(cookie, series) === null ?
      parseTrial(trial, series)
    : null
}

/**
 * Which bookmark a server request stands at.
 *
 * The decision `readBookmark` makes on the server, written as a plain
 * function of the cookies it reads so that it can be held to a test. It
 * is the one branch in the app that decides whether a page is served open or
 * covered, and `npm run check` would stay green through an inverted condition
 * if nothing exercised it.
 *
 * The reader's own cookie wins over everything. Without one, a trial point
 * from the onboarding stands in for it until the session ends. With neither,
 * the request has no bookmark, whoever sends it: a search engine and a person
 * get the same page (#1430), each record drawn as it stands at its own first
 * appearance (`pageReader` in `~/server/archive/reader.server`).
 */
export function bookmarkForRequest(
  cookie: string | undefined,
  trial: string | undefined,
  series: BookmarkSeries,
): Bookmark {
  return parseBookmark(cookie, series) ?? parseTrial(trial, series)
}

/** Reads only this series' cookies; migration happens before rendering. */
export function bookmarkFromCookies(
  jar: Map<string, string>,
  series: BookmarkSeries,
): Bookmark {
  return bookmarkForRequest(
    jar.get(series.cookie),
    jar.get(series.trialCookie),
    series,
  )
}
