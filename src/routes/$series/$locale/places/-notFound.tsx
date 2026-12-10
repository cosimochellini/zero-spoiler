/**
 * The places pages' not-found page, apart from the route modules so a
 * place's and a region's address answer with one page. The leading `-`
 * keeps the file out of the generated route tree.
 */
import type { ReactElement } from 'react'

import { ArchivePage } from '~/components/ArchivePage'
import { useT } from '~/i18n/LocaleContext'
import { RecordBackLink } from '~/routes/$series/$locale/-back'

/**
 * `/places/<not-a-place>`, and `/places/regions/<not-a-region>`: says so,
 * and points at the places page. A region the reader has not reached
 * answers this page too, the same as a word no region has (#1921).
 */
export function PlaceNotFound(): ReactElement {
  const t = useT()

  return (
    <ArchivePage
      count={t('place.notFoundBody')}
      title={t('place.notFoundTitle')}
    >
      <p>
        <RecordBackLink section="places" />
      </p>
    </ArchivePage>
  )
}
