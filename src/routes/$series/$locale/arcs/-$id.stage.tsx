/**
 * An arc's page under its back link: the stage every record with one shares
 * (`../-stage`), in an arc's words. A sibling of the route module; the
 * leading `-` keeps the file out of the generated route tree.
 */
import type { ReactElement } from 'react'

import { useSeriesT } from '~/i18n/LocaleContext'
import {
  useBookmarkSeries,
  useReaderMode,
  useThreshold,
} from '~/lib/progress/BookmarkContext'
import type { ArcView } from '~/lib/view/arcs'
import type { Slot } from '~/lib/view/records'
import { usePeek } from '~/routes/$series/$locale/-peek'
import { GlowingArt, RecordStage } from '~/routes/$series/$locale/-stage'
import { liftArc } from '~/server/api'

import { arcChips } from './-chips'

/** An arc's slot, as the page was sent it. */
export interface ArcStageProps {
  slot: Slot<ArcView>
}

/** The stage every record with one shares, in an arc's words. */
export function ArcStage({ slot }: ArcStageProps): ReactElement {
  const t = useSeriesT()
  const threshold = useThreshold()
  const series = useBookmarkSeries()
  const mode = useReaderMode()
  const peek = usePeek(liftArc)
  const gate = slot.open ? slot.record : slot.covered

  return (
    <RecordStage
      art={(record) => <GlowingArt record={record} />}
      chips={(record) => arcChips(t, record, { mode, series })}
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
