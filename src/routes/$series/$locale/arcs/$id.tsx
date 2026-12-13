import * as stylex from '@stylexjs/stylex'
import { createFileRoute } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { type ReactElement, useCallback } from 'react'

import { ArcBands } from '~/components/ArcBands'
import { spanWords } from '~/components/arcSpan'
import { VisitorBanner } from '~/components/VisitorBanner'
import { useSeriesT } from '~/i18n/LocaleContext'
import { readPlain } from '~/lib/plain'
import {
  PageUnitContext,
  useBookmarkSeries,
  useReaderMode,
  useSeriesParams,
  useThreshold,
} from '~/lib/progress/BookmarkContext'
import type { ArcView } from '~/lib/view/arcs'
import type { Slot } from '~/lib/view/records'
import { recordHead } from '~/routes/$locale/-head'
import { RecordBackLink, SectionNotFound } from '~/routes/$series/$locale/-back'
import {
  orNotFound,
  recordArgs,
  requirePage,
} from '~/routes/$series/$locale/-found'
import { usePeek } from '~/routes/$series/$locale/-peek'
import { recordStyles } from '~/routes/$series/$locale/-record.styles'
import {
  GlowingArt,
  RecordStage,
  type StageChip,
} from '~/routes/$series/$locale/-stage'
import { liftArc, loadArc, loadArcBands, loadArcStories } from '~/server/api'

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
          toDemo={bands?.demo === true}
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

/** An arc's slot, as the page was sent it. */
interface ArcStageProps {
  slot: Slot<ArcView>
}

/** The stage every record with one shares, in an arc's words. */
function ArcStage({ slot }: ArcStageProps): ReactElement {
  const t = useSeriesT()
  const threshold = useThreshold()
  const series = useBookmarkSeries()
  const mode = useReaderMode()
  const peek = usePeek(liftArc)
  const gate = slot.open ? slot.record : slot.covered

  return (
    <RecordStage
      art={(record) => <GlowingArt record={record} />}
      chips={(record) => {
        const chips: StageChip[] = [{ accent: true, label: record.saga }]
        if (record.span !== undefined) {
          const { label, value } = spanWords(t, record.span, { mode, series })
          chips.push({ label: `${label} ${value}` })
        }
        return chips
      }}
      fogged={{
        description: threshold('arc.foggedDescription', gate),
        name: t('arc.foggedName'),
      }}
      kind={t('kind.arc')}
      opensAt={threshold('arc.opensAt', gate)}
      peek={peek}
      slot={slot}
    />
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
