import { createFileRoute } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { ArchivePage } from '~/components/ArchivePage'
import { ArcIndex } from '~/components/ArcIndex'
import { VisitorBanner } from '~/components/VisitorBanner'
import { useSeriesT } from '~/i18n/LocaleContext'
import { seriesPageHead } from '~/routes/$locale/-head'
import { orNotFound, requirePage } from '~/routes/$series/$locale/-found'
import { loadArcs } from '~/server/api'

export const Route = createFileRoute('/$series/$locale/arcs/')({
  beforeLoad: ({ context }) => {
    requirePage(context.series, 'arcs')
  },
  // `null` for a reader with no arc at all: a book reader of Game of
  // Thrones, whose seasons are the show's (#2002).
  loader: async ({ context }) =>
    orNotFound(
      await loadArcs({
        data: { series: context.series.slug, locale: context.locale },
      }),
    ),
  // A book reader's 404 keeps the shell's title, as a record page's does.
  head: (match) =>
    match.loaderData === undefined ? {} : seriesPageHead('arcs', match),
  component: ArcsPage,
})

/**
 * The arcs' index (#1997): the brand line and how many arcs have a page,
 * then the arcs up to the bookmark (`ArcIndex`) and the fog after them.
 */
function ArcsPage(): ReactElement {
  const t = useSeriesT()
  const index = Route.useLoaderData()

  return (
    <ArchivePage
      count={
        index.filed === 1 ?
          t('arcs.countOne')
        : t('arcs.count', { count: index.filed })
      }
      title={t('arcs.title')}
    >
      <VisitorBanner nothingOpen={index.sagas.length === 0} />
      <ArcIndex index={index} />
    </ArchivePage>
  )
}
