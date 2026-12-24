/**
 * Turning "the archive files nothing under that id" into the router's signal
 * for it.
 *
 * A sibling of the route module because a route file may export components
 * and its route options, and nothing else; the leading `-` keeps this one out
 * of the generated route tree.
 */
import { notFound } from '@tanstack/react-router'

import type { Locale } from '~/i18n/locales'
import { type Plain, readPlain } from '~/lib/plain'
import { hasPage, type Series, type SeriesPage } from '~/lib/progress/series'

/**
 * The page, or the router's not-found signal.
 *
 * `notFound` is thrown here and not inside the server function: a signal
 * thrown across an RPC boundary is only an error, so the function answers
 * `null` and the route turns that into the signal. Its own module so the
 * turning is tested — a server function cannot be called under Vitest, but
 * this can.
 * @param page What the server function answered.
 * @returns The page, when there is one.
 */
export function orNotFound<T>(page: null | T): T {
  if (page === null) {
    throw notFound()
  }

  return page
}

/** What a page's bands are read into. */
export interface Banded<B> {
  bands: B
}

/**
 * A record page whose bands are asked apart (#2043), both at once: the page,
 * or the router's not-found signal, with its bands read beside it.
 */
export async function withBands<P extends object, B>(
  asked: Promise<null | P>,
  askedBands: Promise<Plain<B>>,
): Promise<Banded<B> & P> {
  const [page, bands] = await Promise.all([asked, askedBands])
  return { ...orNotFound(page), bands: await readPlain(bands) }
}

/**
 * A page the series does not declare answers 404, as a series nobody filed
 * does: a route's `beforeLoad`, so its loader never asks the server.
 * @param series The series in the address, as its route described it.
 * @param page The page the route is.
 */
export function requirePage(series: Series, page: SeriesPage): void {
  if (!hasPage(series, page)) {
    throw notFound()
  }
}

/** What a record route's loader is handed, as far as it reads it. */
export interface RecordMatch {
  context: { locale: Locale; series: { slug: string } }
  params: { id: string }
}

/** The argument a record page's server functions are called with. */
export interface RecordArgs {
  data: { id: string; locale: Locale; series: string }
}

/**
 * What every server function of a record page is called with: the record's
 * id from the address, in the reader's locale.
 * @param match What the route's loader is handed.
 * @returns The argument, built once and shared by the page's calls.
 */
export function recordArgs(match: RecordMatch): RecordArgs {
  return {
    data: {
      id: match.params.id,
      locale: match.context.locale,
      series: match.context.series.slug,
    },
  }
}
