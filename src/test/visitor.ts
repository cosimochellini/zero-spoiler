import type { SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { Gated } from '~/lib/progress/spoiler'
import type { Payload } from '~/server/archive/payloads.server'
import {
  bandOf,
  ownBookmark,
  pointOf,
  soleTellerOf,
} from '~/server/archive/reader.server'

/** One ask of a payload: the bookmark, the key and the payload's sweep rule. */
export interface HeldToOptions {
  bookmark: Bookmark
  key: string
  payload: Pick<Payload, 'drawnAt'>
}

/**
 * The bookmarks a payload asked for at this one is held to. A page drawn for
 * a reader with no bookmark at a point (`Payload.drawnAt`, #1430) must name
 * nothing that an anime viewer at the point's episode, a manga reader at its
 * chapter, nor a film viewer at its film, if it has one, has not reached; a record page of one source only, or of one
 * the other source has not told yet (`soleTellerOf`), nothing a reader of that source at its own threshold has not (#1431); any other
 * page, nothing the bookmark itself has not. The point is `pageReader`'s own
 * (`pointOf`): a record's own lists (`band`, #2043) are held to the demo's
 * end once the demo has reached the record, else to the record's (`bandOf`).
 */
export function heldTo(
  archive: SeriesArchive,
  options: HeldToOptions,
): Bookmark[] {
  const point = pointDrawnAt(archive, options)

  if (point === undefined) {
    return [options.bookmark]
  }
  const teller = soleTellerOf(point)

  return teller === undefined ?
      [
        { mode: 'episode', episode: point.revealedAtEpisode },
        { mode: 'chapter', chapter: point.revealedAtChapter },
        ...(point.revealedAtFilm === undefined ?
          []
        : [{ mode: 'film' as const, film: point.revealedAtFilm }]),
      ]
    : [ownBookmark(point, teller)]
}

/**
 * The bookmark whose copy (`~/data/source`) draws a payload asked for at this
 * one: the bookmark itself, but a one-source record's page drawn with no
 * bookmark is drawn from that source's copy (`pageReader`), so from the
 * bookmark `heldTo` holds it to. The leak check names records by it
 * (`LeakOptions.drawnFor`).
 */
export function drawnFor(
  archive: SeriesArchive,
  options: HeldToOptions,
): Bookmark {
  const point = pointDrawnAt(archive, options)

  const teller = point === undefined ? undefined : soleTellerOf(point)

  return point === undefined || teller === undefined ?
      options.bookmark
    : ownBookmark(point, teller)
}

/** The point a payload is drawn at with no bookmark, if it is one. */
function pointDrawnAt(
  archive: SeriesArchive,
  { bookmark, key, payload }: HeldToOptions,
): Gated | undefined {
  return sweptInFull(payload, bookmark) ?
      pointOf(archive, drawnId(archive, payload.drawnAt, key))
    : undefined
}

/** The record a payload is drawn at with no bookmark: none for a list. */
function drawnId(
  archive: SeriesArchive,
  drawnAt: Payload['drawnAt'],
  key: string,
): string | undefined {
  switch (drawnAt) {
    case 'band': {
      return bandOf(archive, key)
    }
    case 'record': {
      return key
    }
    default: {
      return undefined
    }
  }
}

/**
 * Whether a sweep asks for every key of this payload at this bookmark rather
 * than a sample: a page drawn at a point with no bookmark is a different page
 * for every key, held to that key's own point, and `null` is one bookmark in
 * a sweep of many, so a sample would leave most of those pages unread.
 */
export function sweptInFull(
  payload: Pick<Payload, 'drawnAt'>,
  bookmark: Bookmark,
): boolean {
  return bookmark === null && payload.drawnAt !== undefined
}

/**
 * A handle a marked copy minted (`markedCopy`): its source, first or after
 * the series' namespace, then the ordinal.
 */
const MARKED = /(?:^|:)[ce]:[\da-z]{1,4}$/u

/** What a page's JSON writes before a handle. */
const HANDLE_KEY = '"handle":"'

/** Every handle a page holds, under any key. */
export function handlesIn(page: unknown): string[] {
  return Array.from(
    JSON.stringify(page).matchAll(/"handle":"[^"]+"/gu),
    ([found]) => found.slice(HANDLE_KEY.length, -1),
  )
}

/** Whether a handle carries the source of the copy that minted it. */
export function isMarked(handle: string): boolean {
  return MARKED.test(handle)
}

/**
 * A page drawn with no bookmark for a record of one source only (#1431), as
 * JSON with the marks taken off its handles and its `unit` left out: what
 * the reader of that source at the record's threshold is sent, if the page
 * is right. The marks and the unit are held on their own.
 */
export function unmarked(page: unknown): string {
  return JSON.stringify(page)
    .replaceAll(/(?<lead>[":])[ce]:(?<at>[\da-z]{1,4})"/gu, '$<lead>$<at>"')
    .replace('"unit":"chapter",', '')
}
