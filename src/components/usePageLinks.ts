import { useSeriesT } from '~/i18n/LocaleContext'
import type { CommonKey, TranslationKey } from '~/i18n/types'
import type { SeriesPage } from '~/lib/progress/series'

import { useReadsPage } from './useReadsPage'

/** A page a link can point to, and its label or the key of its label. */
export interface PageEntry<K> {
  label: K
  page: SeriesPage
  to: `/$series/$locale/${SeriesPage}`
}

/** Each series' own pages, in its own words; a series with none leaves it out. */
export interface OwnPages {
  hunter?: PageEntry<TranslationKey<'hunter-x-hunter'>>[]
  onePiece?: PageEntry<TranslationKey<'one-piece'>>[]
  thrones?: PageEntry<TranslationKey<'game-of-thrones'>>[]
}

/**
 * The pages the reader gets (`useReadsPage`), in order and labelled: the
 * shared ones in the shared words or the words every series has for itself
 * (its arcs, Game of Thrones' seasons), One Piece's own (its fruits, its
 * filler guide), Hunter x Hunter's (its Nen abilities) and Game of Thrones'
 * in their words and on their pages only. The ranks page is in each of the
 * three lists, worded by each series' own copy.
 */
export function usePageLinks(
  shared: PageEntry<CommonKey | TranslationKey>[],
  { hunter = [], onePiece = [], thrones = [] }: OwnPages,
): PageEntry<string>[] {
  const t = useSeriesT()
  const own = useSeriesT('one-piece')
  const hunters = useSeriesT('hunter-x-hunter')
  const westeros = useSeriesT('game-of-thrones')
  const reads = useReadsPage()
  const labelled = [
    ...shared.map((entry) => ({ ...entry, label: t(entry.label) })),
    ...(own === undefined ?
      []
    : onePiece.map((entry) => ({ ...entry, label: own(entry.label) }))),
    ...(hunters === undefined ?
      []
    : hunter.map((entry) => ({ ...entry, label: hunters(entry.label) }))),
    ...(westeros === undefined ?
      []
    : thrones.map((entry) => ({ ...entry, label: westeros(entry.label) }))),
  ]

  return labelled.filter(({ page }) => reads(page))
}
