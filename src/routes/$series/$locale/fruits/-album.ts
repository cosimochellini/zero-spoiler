import { createIsomorphicFn } from '@tanstack/react-start'
import { useEffect, useSyncExternalStore } from 'react'

import type { Album } from '~/components/SpecimenBands'
import type { Locale } from '~/i18n/locales'
import { holdToPage, usePageAt } from '~/lib/pageAnswer'
import { readPlain } from '~/lib/plain'
import { useSeriesParams } from '~/lib/progress/BookmarkContext'
import { loadFruitAlbum } from '~/server/api'

/**
 * The fruit album, which the server leaves out of the page it renders.
 *
 * The plates were most of that page's time and bytes (#778), so the server
 * stops at the marquee and the control bar, and the browser asks for the
 * album on its own: right after hydration, or in the loader on a navigation
 * or a bookmark move, so the plates come with the page there. Search and the
 * chips need every plate, so it is the whole album, not what scrolls near.
 *
 * Filed by the bookmark the server read it at, which it sends back, and not
 * by the one it was asked from: a bookmark moved while the call was out
 * files the answer under the new one, never an album past the old one under
 * it. Kept for the tab's life, so Back draws the plates at once.
 *
 * A sibling of the route rather than a component: it names `~/server`.
 */

export interface Asked {
  locale: Locale
  series: string
}

const albums = new Map<string, Album>()
// The keys a page asked for and did not get: the call failed, or answered
// for another bookmark. Each waits for the reader's retry.
const failed = new Set<string>()
const listeners = new Set<() => void>()

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const keyOf = (series: string, locale: Locale, at: string): string =>
  `${series} ${locale} ${at}`

function notify(): void {
  for (const listener of listeners) {
    listener()
  }
}

/**
 * Asks for the album, files it under the bookmark the server read and hands
 * back the answer. A failed call files nothing, and rejects.
 */
async function fetchAlbum(data: Asked): Promise<Response> {
  const answer = await loadFruitAlbum({ data })
  const { at, ...album } = await readPlain(answer)
  albums.set(keyOf(data.series, data.locale, at), album)
  notify()
  return answer
}

/**
 * The album for a page at `at`. A call that fails, or answers for another
 * bookmark, marks the page's own as failed.
 */
async function fetchForPage(data: Asked, at: string): Promise<void> {
  try {
    holdToPage(await fetchAlbum(data), at)
  } catch {
    failed.add(keyOf(data.series, data.locale, at))
    notify()
  }
}

/**
 * For the loader: the album on a navigation in the browser, awaited, so a
 * bookmark move commits its plates with the rest of the page. Nothing on
 * the server, which is the point. A failed call is the page's to make again.
 */
export const primeAlbum = createIsomorphicFn().client(
  async (data: Asked): Promise<void> => {
    try {
      await fetchAlbum(data)
    } catch {
      // The page finds no album and asks for it itself.
    }
  },
)

export interface FruitAlbumResult {
  album: Album | null
  retry: (() => void) | undefined
}

/**
 * The album for the page's series, locale and bookmark, or `null` until it
 * is here. The server renders `null`, and so does the render that hydrates
 * it, so the two agree; the album is asked for after.
 *
 * A call that fails, or that answers for another bookmark than this page's
 * (another tab moved it, a trial ran out), is not asked again on its own:
 * `retry` is set instead, for the page to offer, and asks once more.
 */
export function useFruitAlbum(): FruitAlbumResult {
  const { locale, series } = useSeriesParams()
  const at = usePageAt()
  const key = keyOf(series, locale, at)
  const album = useSyncExternalStore(
    subscribe,
    () => albums.get(key) ?? null,
    () => null,
  )
  const stuck = useSyncExternalStore(
    subscribe,
    () => album === null && failed.has(key),
    () => false,
  )

  // eslint-disable-next-line no-restricted-syntax -- fetches the album from the network
  useEffect(() => {
    if (!albums.has(key) && !failed.has(key)) {
      void fetchForPage({ series, locale }, at)
    }
  }, [at, key, locale, series])

  return {
    album,
    retry:
      stuck ?
        () => {
          failed.delete(key)
          notify()
          void fetchForPage({ series, locale }, at)
        }
      : undefined,
  }
}
