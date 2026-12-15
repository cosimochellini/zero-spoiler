import { useSeriesT } from '~/i18n/LocaleContext'
import type { CommonKey, TranslationKey } from '~/i18n/types'
import type { SeriesPage } from '~/lib/progress/series'

import { useDeclares } from './useDeclares'

/** A page a link can point to, and its label or the key of its label. */
export interface PageEntry<K> {
  label: K
  page: SeriesPage
  to: `/$series/$locale/${SeriesPage}`
}

/**
 * The pages the reader gets (`useDeclares`), in order and labelled: the
 * shared ones in the shared words or the words every series has for itself
 * (its arcs, Game of Thrones' seasons), One Piece's own (its fruits, its
 * filler guide) and Hunter x Hunter's (its Nen abilities) in their words
 * and on their pages only.
 */
export function usePageLinks(
  shared: PageEntry<CommonKey | TranslationKey>[],
  onePiece: PageEntry<TranslationKey<'one-piece'>>[],
  hunter: PageEntry<TranslationKey<'hunter-x-hunter'>>[],
): PageEntry<string>[] {
  const t = useSeriesT()
  const own = useSeriesT('one-piece')
  const hunters = useSeriesT('hunter-x-hunter')
  const declares = useDeclares()
  const labelled = [
    ...shared.map((entry) => ({ ...entry, label: t(entry.label) })),
    ...(own === undefined ?
      []
    : onePiece.map((entry) => ({ ...entry, label: own(entry.label) }))),
    ...(hunters === undefined ?
      []
    : hunter.map((entry) => ({ ...entry, label: hunters(entry.label) }))),
  ]

  return labelled.filter(({ page }) => declares(page))
}
