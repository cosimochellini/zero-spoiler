/**
 * A faction's page under its back link: the stage every record with one
 * shares (`../-stage`), in a faction's words, with no chips. A sibling of the
 * route module; the leading `-` keeps the file out of the generated route
 * tree.
 */
import type { ReactElement } from 'react'

import { useSeriesT } from '~/i18n/LocaleContext'
import { useThreshold } from '~/lib/progress/BookmarkContext'
import type { FactionPage } from '~/lib/view/factions'
import { usePeek } from '~/routes/$series/$locale/-peek'
import { GlowingArt, RecordStage } from '~/routes/$series/$locale/-stage'
import { liftFaction } from '~/server/api'

/** A faction's slot, as the page was sent it. */
export type FactionStageProps = Pick<FactionPage['detail'], 'slot'>

/** The stage every record with one shares, in a faction's words. */
export function FactionStage({ slot }: FactionStageProps): ReactElement {
  const t = useSeriesT()
  const threshold = useThreshold()
  const peek = usePeek(liftFaction)
  const gate = slot.open ? slot.record : slot.covered

  return (
    <RecordStage
      art={(record) => <GlowingArt record={record} />}
      chips={() => []}
      fogged={{
        description: threshold('faction.foggedDescription', gate),
        name: t('faction.foggedName'),
      }}
      kind={t('kind.faction')}
      opensAt={threshold('faction.opensAt', gate)}
      peek={peek}
      slot={slot}
    />
  )
}
