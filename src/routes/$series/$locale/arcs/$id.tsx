import * as stylex from '@stylexjs/stylex'
import { createFileRoute } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { type ReactElement, useCallback } from 'react'

import { ArcBands } from '~/components/ArcBands'
import { VisitorBanner } from '~/components/VisitorBanner'
import { useSeriesT } from '~/i18n/LocaleContext'
import { readPlain } from '~/lib/plain'
import {
  PageUnitContext,
  useSeriesParams,
} from '~/lib/progress/BookmarkContext'
import { recordHead } from '~/routes/$locale/-head'
import { RecordBackLink, SectionNotFound } from '~/routes/$series/$locale/-back'
import {
  orNotFound,
  recordArgs,
  requirePage,
} from '~/routes/$series/$locale/-found'
import { recordStyles } from '~/routes/$series/$locale/-record.styles'
import { loadArc, loadArcBands, loadArcStories } from '~/server/api'

import { ArcStage } from './-$id.stage'

export const Route = createFileRoute('/$series/$locale/arcs/$id')({
  beforeLoad: ({ context }) => {
    requirePage(context.series, 'arcs')
  },
  // Decided on the server, from the bookmark in the request: the document
  // title must not carry a name the reader has not reached. The bands come
  // apart, drawn at their own point with no bookmark (#2043).
  loader: async (match) => {
    const args = recordArgs(match)
    const [page, bands] = await Promise.all([loadArc(args), loadArcBands(args)])
    return { ...orNotFound(page), bands: await readPlain(bands) }
  },
  head: (match) => recordHead(match, 'arcs') ?? {},
  component: ArcPage,
  notFoundComponent: ArcNotFound,
})

/**
 * An arc's page (#1997): the drawing large, the kind and where it starts,
 * the name, its saga and where it runs, and the sentence; then what first
 * appears in it (#1998) and the stories told in it (#1999). Under fog,
 * the stage with its handle only.
 */
function ArcPage(): ReactElement {
  const { bands, detail } = Route.useLoaderData()
  const { id } = Route.useParams()
  const { locale, series } = useSeriesParams()
  const askStories = useServerFn(loadArcStories)
  const loadStories = useCallback(
    async () => readPlain(await askStories({ data: { id, locale, series } })),
    [askStories, id, locale, series],
  )

  return (
    <PageUnitContext value={detail.unit}>
      <main
        id="content"
        {...stylex.props(recordStyles.page)}
      >
        <p {...stylex.props(recordStyles.back)}>
          <RecordBackLink section="arcs" />
        </p>

        <VisitorBanner
          slot={detail.slot}
          toDemo={bands?.demo === true ? 'arc' : undefined}
        />

        <div>
          <ArcStage slot={detail.slot} />
        </div>

        {bands === null ? null : (
          <ArcBands
            bands={bands}
            loadStories={loadStories}
          />
        )}
      </main>
    </PageUnitContext>
  )
}

/** `/arcs/<not-an-arc>`: says so, and points at the index. */
function ArcNotFound(): ReactElement {
  const t = useSeriesT()

  return (
    <SectionNotFound
      body={t('arc.notFoundBody')}
      section="arcs"
      title={t('arc.notFoundTitle')}
    />
  )
}
