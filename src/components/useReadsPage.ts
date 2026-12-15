import { useMatch } from '@tanstack/react-router'
import { use } from 'react'

import { BookmarkContext } from '~/lib/progress/BookmarkContext'
import { readsPage, type SeriesPage } from '~/lib/progress/series'

/**
 * Whether the reader gets a page of the series in the address (`readsPage`):
 * one it declares, and for Game of Thrones' seasons a reader not of the
 * books. Read from the public description its `/$series` route holds and
 * the bookmark the pages stand at. With no description (a bare test router,
 * never a series page) every page counts as declared.
 */
export function useReadsPage(): (page: SeriesPage) => boolean {
  const described = useMatch({ from: '/$series', shouldThrow: false })?.context
    .series
  const bookmark = use(BookmarkContext)?.bookmark ?? null

  return (page) =>
    described === undefined || readsPage(described, page, bookmark)
}
