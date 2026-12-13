import * as stylex from '@stylexjs/stylex'
import { createFileRoute } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { spanWords } from '~/components/arcSpan'
import { tintOf } from '~/components/drawing'
import { OpenArt } from '~/components/FruitArt'
import { VisitorBanner } from '~/components/VisitorBanner'
import { useSeriesT, useT } from '~/i18n/LocaleContext'
import {
  PageUnitContext,
  useBookmarkSeries,
  useReaderMode,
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
import { RecordStage, type StageChip } from '~/routes/$series/$locale/-stage'
import { styles } from '~/routes/$series/$locale/fruits/-$id.styles'
import { liftArc, loadArc } from '~/server/api'

export const Route = createFileRoute('/$series/$locale/arcs/$id')({
  beforeLoad: ({ context }) => {
    requirePage(context.series, 'arcs')
  },
  // Decided on the server, from the bookmark in the request: the document
  // title must not carry a name the reader has not reached.
  loader: async (match) => orNotFound(await loadArc(recordArgs(match))),
  head: (match) => recordHead(match, 'arcs') ?? {},
  component: ArcPage,
  notFoundComponent: ArcNotFound,
})

/**
 * An arc's page (#1997), its header for now: the drawing large, the kind and
 * where it starts, the name, its saga and where it runs, and the sentence.
 * Under fog, the stage with its handle only.
 */
function ArcPage(): ReactElement {
  const { detail } = Route.useLoaderData()

  return (
    <PageUnitContext value={detail.unit}>
      <main
        id="content"
        {...stylex.props(recordStyles.page)}
      >
        <p {...stylex.props(recordStyles.back)}>
          <RecordBackLink section="arcs" />
        </p>

        <VisitorBanner slot={detail.slot} />

        <div>
          <ArcStage slot={detail.slot} />
        </div>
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
      art={(record) => {
        return (
          <div {...stylex.props(styles.glow(tintOf(record.visual.tint)))}>
            <OpenArt
              always={false}
              glow
              morph={false}
              record={record}
            />
          </div>
        )
      }}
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
  const t = useT()

  return (
    <SectionNotFound
      body={t('arc.notFoundBody')}
      section="arcs"
      title={t('arc.notFoundTitle')}
    />
  )
}
