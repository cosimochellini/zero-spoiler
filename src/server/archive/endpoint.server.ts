import type { SeriesArchive } from '~/data/types'
import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { Series } from '~/lib/progress/series'
import type { InputKind, Inputs, Located } from '~/server/inputs'

import {
  bandOf,
  liftReader,
  pageReader,
  type PageReaderOptions,
  type Reader,
  readerFor,
} from './reader.server'

/**
 * What an entry of `ENDPOINTS` (`./payloads.server`) is made of: its input,
 * the bookmark it reads, its projection and whether it is sent as plain JSON.
 * `~/server/api` serves an entry for the bookmark in the request's cookie,
 * the sweep for each bookmark it asks with; neither takes one from a caller.
 */

/**
 * The bookmark a page is drawn for: the request's cookie, through `readerFor`
 * (`cookie`; `liftReader` for a handle) or `pageReader` (`page`; `list` for
 * a page with an id that names no record, drawn as a list is; `band` for a
 * record's own lists, drawn as `bandOf` says), the cookie and the trial
 * (`trial`, the landing alone), or the demo's `null` whatever the cookie
 * (`demo`).
 */
export type Reads = 'band' | 'cookie' | 'demo' | 'list' | 'page' | 'trial'

/**
 * The kinds of page `pageReader` draws at a point: a record page at its
 * record, a list at the demo's end, and a record's own lists (`band`, an
 * arc page's bands, #2043) at the later of the two (`bandOf`).
 */
export type DrawnAt = 'band' | 'list' | 'record'

/** What the sweep needs of an entry, whatever its input and answer. */
export interface Swept {
  /**
   * How `pageReader` draws the page for a reader with no bookmark (#1430): a
   * record page at its key's first appearance, a list at the end of the demo,
   * a record's own lists at the later of the two (`bandOf`, #2043).
   * Absent for a page read by the bookmark alone.
   */
  drawnAt?: DrawnAt
  keys?: (archive: SeriesArchive) => string[]
  /** Sent as plain JSON (`~/lib/plain`) rather than through seroval. */
  plain?: boolean
  /** The page at one key of the sweep, for an archive and a bookmark. */
  sweep: (
    archive: SeriesArchive,
  ) => (bookmark: Bookmark, locale: Locale, key: string) => unknown
}

/** A page drawn from the archive for a reader. */
export interface ArchivePage<
  K extends InputKind,
  R,
  P extends boolean,
> extends Swept {
  input: K
  page: (data: Inputs[K], r: Reader, trial: Bookmark) => R
  plain?: P
  reads: Reads
}

/** A page of the series' own words, which loads no archive. */
export interface WordsPage<R> extends Swept {
  input: 'located'
  page: (data: Located, series: Series) => R
  reads: 'none'
}

/** What a reader is drawn from: the bookmark, the language and the key. */
export interface ReaderAsk {
  bookmark: Bookmark
  handle?: string
  id?: string
  locale: Locale
}

/** The reader an entry draws its page for. */
export function readerAt(
  reads: Reads,
  archive: SeriesArchive,
  ask: ReaderAsk,
): Reader {
  switch (reads) {
    case 'band': {
      return pageReader(archive, ask.bookmark, bandAsk(archive, ask))
    }
    case 'demo': {
      return readerFor(archive, null, ask.locale)
    }
    case 'list': {
      return pageReader(archive, ask.bookmark, { locale: ask.locale })
    }
    case 'page': {
      return pageReader(archive, ask.bookmark, ask)
    }
    default: {
      // A handle is lifted in the copy that minted it (#1431).
      return ask.handle === undefined ?
          readerFor(archive, ask.bookmark, ask.locale)
        : liftReader(archive, ask.bookmark, { ...ask, handle: ask.handle })
    }
  }
}

/**
 * What `pageReader` is asked for a record's own lists: the record `bandOf`
 * picks with no bookmark. With one the id is never read.
 */
function bandAsk(archive: SeriesArchive, ask: ReaderAsk): PageReaderOptions {
  const id =
    ask.bookmark === null && ask.id !== undefined ?
      bandOf(archive, ask.id)
    : undefined
  return { locale: ask.locale, ...(id !== undefined && { id }) }
}

/** The input the wrapper would have been sent for one key of the sweep. */
const ASKS: { [K in InputKind]: (base: Located, key: string) => Inputs[K] } = {
  addressed: (base, id) => ({ ...base, id }),
  handled: (base, handle) => ({ ...base, handle }),
  listed: (base, id) => ({ ...base, ids: [id] }),
  located: (base) => base,
}

/** An entry drawn from the archive, for the reader its `reads` picks. */
export function archivePage<K extends InputKind, R, P extends boolean = false>({
  input,
  keys,
  page,
  plain,
  reads,
}: Pick<
  ArchivePage<K, R, P>,
  'input' | 'keys' | 'page' | 'plain' | 'reads'
>): ArchivePage<K, R, P> {
  return {
    // A page with an id is drawn at its record; any other, at the demo's end.
    ...(reads === 'page' && {
      drawnAt: input === 'addressed' ? 'record' : 'list',
    }),
    ...(reads === 'list' && { drawnAt: 'list' }),
    ...(reads === 'band' && { drawnAt: 'band' }),
    input,
    ...(keys !== undefined && { keys }),
    page,
    ...(plain !== undefined && { plain }),
    reads,
    sweep: (archive) => (bookmark, locale, key) => {
      const data = ASKS[input]({ locale, series: archive.series.slug }, key)
      return page(data, readerAt(reads, archive, { ...data, bookmark }), null)
    },
  }
}

/** An entry of the series' own words, read with no bookmark at all. */
export function wordsPage<R>(
  page: (data: Located, series: Series) => R,
): WordsPage<R> {
  return {
    input: 'located',
    page,
    reads: 'none',
    sweep: (archive) => (_, locale) =>
      page({ locale, series: archive.series.slug }, archive.series),
  }
}
