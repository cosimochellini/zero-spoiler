import { createFileRoute } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { ArchivePage } from '~/components/ArchivePage'
import { FactionIndex } from '~/components/FactionIndex'
import { VisitorBanner } from '~/components/VisitorBanner'
import { useSeriesT } from '~/i18n/LocaleContext'
import { seriesPageHead } from '~/routes/$locale/-head'
import { requirePage } from '~/routes/$series/$locale/-found'
import { loadFactions } from '~/server/api'

export const Route = createFileRoute('/$series/$locale/factions/')({
  beforeLoad: ({ context }) => {
    requirePage(context.series, 'factions')
  },
  loader: async ({ context }) =>
    loadFactions({
      data: { series: context.series.slug, locale: context.locale },
    }),
  head: (match) => seriesPageHead('factions', match),
  component: FactionsPage,
})

/**
 * The factions' index (#2005): the brand line and how many factions there
 * are, then the ones up to the bookmark (`FactionIndex`) and the fog.
 */
function FactionsPage(): ReactElement {
  const t = useSeriesT()
  const index = Route.useLoaderData()

  return (
    <ArchivePage
      count={t(index.filed === 1 ? 'factions.countOne' : 'factions.count', {
        count: index.filed,
      })}
      title={t('factions.title')}
    >
      <VisitorBanner nothingOpen={index.open.length === 0} />
      <FactionIndex index={index} />
    </ArchivePage>
  )
}
