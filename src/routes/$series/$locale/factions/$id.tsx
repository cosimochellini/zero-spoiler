import * as stylex from '@stylexjs/stylex'
import { createFileRoute } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { VisitorBanner } from '~/components/VisitorBanner'
import { useSeriesT } from '~/i18n/LocaleContext'
import { readPlain } from '~/lib/plain'
import { PageUnitContext } from '~/lib/progress/BookmarkContext'
import { recordHead } from '~/routes/$locale/-head'
import { RecordBackLink, SectionNotFound } from '~/routes/$series/$locale/-back'
import {
  orNotFound,
  recordArgs,
  requirePage,
} from '~/routes/$series/$locale/-found'
import { recordStyles } from '~/routes/$series/$locale/-record.styles'
import { loadFaction, loadFactionBands } from '~/server/api'

import { FactionBands } from './-$id.bands'
import { FactionStage } from './-$id.stage'

export const Route = createFileRoute('/$series/$locale/factions/$id')({
  beforeLoad: ({ context }) => {
    requirePage(context.series, 'factions')
  },
  // As an arc's page: the title is decided on the server, and the bands come
  // apart, drawn at their own point with no bookmark (#2043).
  loader: async (match) => {
    const args = recordArgs(match)
    const [page, bands] = await Promise.all([
      loadFaction(args),
      loadFactionBands(args),
    ])
    return { ...orNotFound(page), bands: await readPlain(bands) }
  },
  head: (match) => recordHead(match, 'factions') ?? {},
  component: FactionPage,
  notFoundComponent: FactionNotFound,
})

/**
 * A faction's page (#2005): the drawing large, where the story first names
 * it, the name and the sentence; then its members at the bookmark. Under
 * fog, the stage with its handle only.
 */
function FactionPage(): ReactElement {
  const { bands, detail } = Route.useLoaderData()
  const { id } = Route.useParams()

  return (
    <PageUnitContext value={detail.unit}>
      <main
        id="content"
        {...stylex.props(recordStyles.page)}
      >
        <p {...stylex.props(recordStyles.back)}>
          <RecordBackLink section="factions" />
        </p>

        <VisitorBanner
          slot={detail.slot}
          toDemo={bands?.demo === true ? 'faction' : undefined}
        />

        <div>
          <FactionStage slot={detail.slot} />
        </div>

        {bands === null ? null : (
          <FactionBands
            bands={bands}
            id={id}
          />
        )}
      </main>
    </PageUnitContext>
  )
}

/** `/factions/<not-a-faction>`: says so, and points at the index. */
function FactionNotFound(): ReactElement {
  const t = useSeriesT()

  return (
    <SectionNotFound
      body={t('faction.notFoundBody')}
      section="factions"
      title={t('faction.notFoundTitle')}
    />
  )
}
