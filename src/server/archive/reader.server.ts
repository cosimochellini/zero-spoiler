import { byNumber, byValue } from 'sort-es'

import { arcTableOf } from '~/data/arcs'
import { type ReaderArchive, withFeatures } from '~/data/features'
import { orderByMode } from '~/data/order'
import { type Reveal, reveal, revealAt, sourceOf } from '~/data/reveal'
import { archiveIn } from '~/data/source'
import type { Entity, SeriesArchive } from '~/data/types'
import type { Locale } from '~/i18n/locales'
import { absoluteEpisodeOf, type Bookmark } from '~/lib/progress/episode'
import type { BookmarkSeries } from '~/lib/progress/series'
import {
  filmGate,
  type Gated,
  type Medium,
  type Source,
  thresholdIn,
} from '~/lib/progress/spoiler'
import type { CoveredRecord, PageUnit, Slot } from '~/lib/view/records'

import { handleOf, markedCopy, markOf } from './handle.server'

/**
 * One reader, for one request: the bookmark's `Reveal`, the locale the page
 * is drawn in, and the few things every page does with them.
 *
 * Every list page orders its records, splits them into open and covered, and
 * slots a single record one way or the other; a rail measures which records
 * are nearest. Each of those is a rule about the reader's unit, and written
 * once here a page cannot forget to cover a record, or count a chapter
 * reader's neighbours in episodes. The projections take the reader too, so
 * the locale and the bookmark travel as one.
 */
export interface Reader extends Reveal {
  /**
   * The archive as the reader's source tells it (`~/data/source`): a record
   * the reader does not have is in none of its lists, so no page can cover,
   * count or hand out a handle for one.
   */
  archive: ReaderArchive
  bookmark: Bookmark
  locale: Locale
  /**
   * The records closest to this one, this one excluded. Measured in the
   * reader's unit, because the page prints thresholds in it and a rail sorted
   * by the other would be a neighbourhood the reader cannot see they are in.
   */
  nearest: (entity: Entity, among: Entity[], count: number) => Entity[]
  /** Records in the order the reader's unit reaches them. */
  order: (entries: Entity[]) => Entity[]
  /** Either the record, projected, or the little that may be said about it. */
  slot: <T>(entity: Entity, open: (entity: Entity, r: Reader) => T) => Slot<T>
  /**
   * Records in the reader's order, split at the bookmark. For a bookmark's
   * reader the open ones are a prefix of the order, which is what lets a page
   * draw one horizon between two runs. Not for a page drawn at a point with
   * no bookmark (`pageReader`): it orders in episodes but opens only what the
   * chapter has reached too, so a record early in episodes and late in
   * chapters is covered among open ones. No page draws a horizon from it;
   * each run keeps its own order.
   */
  split: <T>(
    entries: Entity[],
    open: (entity: Entity, r: Reader) => T,
  ) => Split<T>
}

/** A list split at the bookmark, and how long it was. */
export interface Split<T> {
  covered: CoveredRecord[]
  open: T[]
  total: number
}

/**
 * Everything a record under fog is allowed to say about itself, with its
 * handle in the reader's own archive.
 */
export function coveredOf(
  entity: Entity,
  archive: ReaderArchive,
): CoveredRecord {
  return {
    handle: handleOf(entity.id, archive),
    kind: entity.kind,
    revealedAtEpisode: entity.revealedAtEpisode,
    revealedAtChapter: entity.revealedAtChapter,
    ...filmGate(entity),
  }
}

/** Where a reader's bookmark stands in its unit: the chapter, film or episode. */
export function bookmarkPosition(r: Reader): null | number {
  const { bookmark } = r
  if (bookmark === null) {
    return null
  }
  if (bookmark.mode === 'chapter') {
    return bookmark.chapter
  }
  return bookmark.mode === 'film' ?
      bookmark.film
    : absoluteEpisodeOf(bookmark, r.archive.series)
}

/** The reader at this bookmark, drawing pages in this locale. */
export function readerFor(
  archive: SeriesArchive,
  bookmark: Bookmark,
  locale: Locale,
): Reader {
  return readerSeeing({
    at: reveal(bookmark, archive.series),
    bookmark,
    locale,
    told: archiveIn(archive, sourceOf(bookmark)),
  })
}

/** What a reader sees, and the language they read in. */
interface ReaderSight {
  at: Reveal
  locale: Locale
}

/** A reader's sight, bookmark and copy of the archive. */
interface ReaderSeeingOptions extends ReaderSight {
  bookmark: Bookmark
  told: ReaderArchive
}

/**
 * A reader who sees what `at` sees: the bookmark's own, unless `pageReader`
 * draws a page for a reader with none. `told` is the bookmark's own copy
 * unless the page is about a record of one source only (`toldBy`).
 */
function readerSeeing({
  at,
  bookmark,
  locale,
  told,
}: ReaderSeeingOptions): Reader {
  const order = (entries: Entity[]): Entity[] => orderByMode(entries, at.mode)

  const reader: Reader = {
    ...at,
    archive: told,
    bookmark,
    locale,
    order,
    slot: (entity, open) => {
      return at.sees(entity) ?
          { open: true, record: open(entity, reader) }
        : { open: false, covered: coveredOf(entity, told) }
    },
    split: (entries, open) => {
      const ordered = order(entries)

      return {
        total: ordered.length,
        open: ordered.flatMap((entity) =>
          at.sees(entity) ? [open(entity, reader)] : [],
        ),
        covered: ordered.flatMap((entity) =>
          at.sees(entity) ? [] : [coveredOf(entity, told)],
        ),
      }
    },
    nearest: (entity, among, count) => {
      const here = at.threshold(entity)

      // Ordered first, so a tie goes to whoever the reader's route reaches
      // first rather than to the archive's own order.
      return order(among)
        .filter((candidate) => candidate.id !== entity.id)
        .toSorted(
          byValue(
            (candidate) => Math.abs(at.threshold(candidate) - here),
            byNumber(),
          ),
        )
        .slice(0, count)
    },
  }

  return reader
}

/** The record a page is about, if any, and the reader's language. */
export interface PageReaderOptions {
  id?: string
  locale: Locale
}

/**
 * The reader a record page or a list is drawn for (#1430).
 *
 * With a bookmark (or a trial), the bookmark's own reader, byte for byte.
 * Without one, a search engine and a person landing from it get the same
 * page: a record page as the record stands at its own first appearance, a
 * list (no `id`) open up to the end of the series' demo, both drawn by
 * `revealAt`. The bookmark stays `null` and the archive is the one a reader
 * with no bookmark is handed, so a handle this page mints is one "Show anyway"
 * (`lift*`, `liftReader`) resolves.
 *
 * A record of one source only is in no such archive (#1431): its page is
 * drawn as a reader of its source sees it at its own threshold in that
 * source, the other unit's number, which only orders it, left out. The
 * archive is that source's copy with its handles marked (`markedCopy`), so
 * "Show anyway" resolves them in the same copy. An id the series does not
 * file falls back to the plain null reader, under which the page is not
 * found. A record both media tell whose page is drawn in one medium
 * (`pageSourceOf`, #2599) is drawn the same way, in that medium.
 */
export function pageReader(
  archive: SeriesArchive,
  bookmark: Bookmark,
  { id, locale }: PageReaderOptions,
): Reader {
  if (bookmark !== null) {
    return readerFor(archive, bookmark, locale)
  }

  const point = pointOf(archive, id)
  if (point === undefined) {
    return readerFor(archive, null, locale)
  }

  // One the show has not reached yet is drawn as the books tell it, and one
  // the books alone lack as the show does.
  const source = soleTellerOf(point)

  return source === undefined ?
      readerSeeing({
        at: revealAt(point, archive.series),
        bookmark: null,
        locale,
        told: archiveIn(archive, null),
      })
    : toldBy(archive, source, {
        at: reveal(ownBookmark(point, source), archive.series),
        locale,
      })
}

/**
 * The reader at a record's own first appearance, in `r`'s copy (#1828):
 * what a record page says of its debut, the same for every reader. With a
 * bookmark, a reader of the bookmark's source at the record's threshold in
 * it, which a page the bookmark opens never passes.
 *
 * With no bookmark `r` is `pageReader`'s for this record, already there, and
 * sees what both media have reached. It counts in the earlier medium: the
 * first of the record's sources (episodes, then chapters) whose own arc at
 * the record's point `r` sees. The arc open in both media is that medium's,
 * so the page never names the arc the later medium has reached.
 */
export function debutReader(entity: Entity, r: Reader): Reader {
  const source = sourceOf(r.bookmark)
  if (source !== null) {
    return readerSeeing({
      at: reveal(ownBookmark(entity, source), r.archive.series),
      bookmark: r.bookmark,
      locale: r.locale,
      told: r.archive,
    })
  }

  // One the other medium has not told yet, or one whose page is one medium's.
  const drawnIn = soleTellerOf(entity) ?? r.archive.pageSourceOf(entity)
  const sources: [Source, ...Source[]] =
    drawnIn === undefined ? ['episode', 'chapter'] : [drawnIn]
  const unit =
    sources.find((candidate) => {
      const own = arcTableOf(r.archive).at(
        candidate,
        thresholdIn(entity, candidate),
      )
      return own === undefined || r.sees(own)
    }) ?? sources[0]

  return readerSeeing({
    at: {
      has: r.has,
      mode: unit,
      sees: r.sees,
      threshold: (gated) => thresholdIn(gated, unit),
      unit,
    },
    bookmark: null,
    locale: r.locale,
    told: r.archive,
  })
}

/** The handle a reader lifts, and their language. */
export interface LiftReaderOptions {
  handle: string
  locale: Locale
}

/**
 * The reader "Show anyway" lifts a handle for: the bookmark's own, or, with
 * no bookmark, a reader of the copy a marked handle names (`markOf`), who
 * counts in its unit and has reached nothing, as the null reader has. A
 * marked handle under a bookmark is resolved in the bookmark's own copy,
 * where it is no handle at all: it fails closed, so a reader of one source
 * cannot lift a record only the other tells.
 */
export function liftReader(
  archive: SeriesArchive,
  bookmark: Bookmark,
  { handle, locale }: LiftReaderOptions,
): Reader {
  const source = bookmark === null ? markOf(handle, archive) : undefined
  if (source === undefined) {
    return readerFor(archive, bookmark, locale)
  }

  const unit = reveal(ownBookmark(FIRST, source), archive.series)
  return toldBy(archive, source, { at: { ...unit, sees: () => false }, locale })
}

/** Episode 1 and chapter 1: only `liftReader`'s unit is read from it. */
const FIRST: Gated = { revealedAtEpisode: 1, revealedAtChapter: 1 }

/** A reader with no bookmark handed one source's copy, its handles marked. */
function toldBy(
  archive: SeriesArchive,
  source: Source,
  { at, locale }: ReaderSight,
): Reader {
  return readerSeeing({
    at,
    bookmark: null,
    locale,
    told: markedCopy(archiveIn(archive, source), source),
  })
}

/**
 * The one of the show and the books that tells a record, if the other does
 * not: its `source`, or the other of the one that has not told it yet. The
 * source its page is drawn in with no bookmark.
 */
export function soleTellerOf({ source, untold }: Gated): Source | undefined {
  if (untold === undefined) {
    return source
  }
  return untold === 'chapter' ? 'episode' : 'chapter'
}

/** The bookmark of this medium at a point's threshold in it. */
export function ownBookmark(
  point: Gated,
  source: Medium,
): NonNullable<Bookmark> {
  switch (source) {
    case 'chapter': {
      return { mode: 'chapter', chapter: point.revealedAtChapter }
    }
    case 'episode': {
      return { mode: 'episode', episode: point.revealedAtEpisode }
    }
    case 'film': {
      return { mode: 'film', film: thresholdIn(point, 'film') }
    }
  }
}

/**
 * What a record page drawn with no bookmark in chapters says so (#1431), for
 * the browser to print thresholds and open the bookmark form in chapters: a
 * page about a record only the manga or the books tell. Nothing on any other
 * page, which the browser draws in the unit of its bookmark.
 */
export function pageUnit(r: Reader): PageUnit {
  return r.bookmark === null && r.mode === 'chapter' ? { unit: 'chapter' } : {}
}

/**
 * The point `pageReader` draws a page at for a reader with no bookmark: a
 * record page's record (`id`) at its first appearance, a list at the end of
 * the series' demo. A record of one source only keeps its `source`; one
 * both media tell whose page is drawn in one medium (`pageSourceOf`, the
 * books for a record with a log of each medium's own, #2599) is given it.
 * `undefined` for an id the series does not file, whose page is then not
 * found.
 */
export function pointOf(
  archive: SeriesArchive,
  id?: string,
): Gated | undefined {
  if (id === undefined) {
    return demoPoint(archive.series)
  }
  const reader = withFeatures(archive)
  const entity = reader.getEntity(id)
  const source =
    entity === undefined || entity.source !== undefined ?
      undefined
    : reader.pageSourceOf(entity)

  return entity === undefined || source === undefined ?
      recordOf(reader, id)
    : { ...entity, source }
}

/** The end of a series' demo: its last episode, chapter and film. */
function demoPoint(series: BookmarkSeries): Gated {
  return {
    revealedAtEpisode: series.demoLastEpisode,
    revealedAtChapter: series.demoLastChapter,
    ...(series.films !== undefined && {
      revealedAtFilm: series.films.demoLast,
    }),
  }
}

/**
 * Whether the demo has reached a record: both its last episode and its last
 * chapter have, and both media tell it. A record of one source only is past
 * every demo, as a reader with no bookmark has none.
 */
export function reachedByDemo(gated: Gated, series: BookmarkSeries): boolean {
  return revealAt(demoPoint(series), series).sees(gated)
}

/**
 * Whether a record's own lists are drawn at the demo's end with no bookmark
 * (`bandOf`): the demo has reached the record, and the reader stands there.
 * It asks the reader itself, so one at the record's own point never claims it.
 */
export function atDemoEnd(gated: Gated, r: Reader): boolean {
  const { series } = r.archive
  return (
    r.bookmark === null
    && reachedByDemo(gated, series)
    && r.sees(demoPoint(series))
  )
}

/**
 * Whether a record's own lists are drawn where `loadDrawings` answers: at the
 * bookmark, or with none at the demo's end. Only then may they leave drawings
 * for that call (#2385): past the demo it would send none, or another than the
 * page's, so those lists carry every one.
 */
export function drawnAsList(gated: Gated, r: Reader): boolean {
  return r.bookmark !== null || atDemoEnd(gated, r)
}

/**
 * The record a record's own lists (an arc page's bands, #2043) are drawn at
 * for a reader with no bookmark: none, so the end of the demo, once the demo
 * has reached the record; else the record itself, at its first appearance.
 * Never earlier than the record's own page, so nothing the page opens is
 * fogged below it.
 */
export function bandOf(archive: SeriesArchive, id: string): string | undefined {
  const own = pointOf(archive, id)
  return own !== undefined && reachedByDemo(own, archive.series) ?
      undefined
    : id
}

/**
 * Any record a page can be about: ships and fruits are kept apart, and so
 * are the seasons' pages (#2002).
 */
function recordOf(archive: ReaderArchive, id: string): Entity | undefined {
  return (
    archive.getEntity(id)
    ?? archive.getShip(id)
    ?? archive.getFruit(id)
    ?? archive.getAbility(id)
    ?? archive.seasonPages?.find((page) => page.id === id)
  )
}
