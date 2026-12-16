import * as stylex from '@stylexjs/stylex'
import { createFileRoute } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { VisitorBanner } from '~/components/VisitorBanner'
import { useSeriesT } from '~/i18n/LocaleContext'
import { PageUnitContext } from '~/lib/progress/BookmarkContext'
import { recordHead } from '~/routes/$locale/-head'
import { RecordBackLink, SectionNotFound } from '~/routes/$series/$locale/-back'
import { DebutBand } from '~/routes/$series/$locale/-debut'
import {
  orNotFound,
  recordArgs,
  requirePage,
} from '~/routes/$series/$locale/-found'
import { usePeek } from '~/routes/$series/$locale/-peek'
import { recordStyles } from '~/routes/$series/$locale/-record.styles'
import { liftAbility, loadAbility } from '~/server/api'
import { settleStyles } from '~/styles/settle'

import { AbilityStage, UsersBand } from './-$id.stage'

// The bands under the first in DOM order. The back link and the first band
// are the page's header, there from the first frame. Named rather than
// counted at the call, so a band inserted in the middle is one edit here and
// not three down the page.
const BAND = { users: 0, debut: 1 } as const

export const Route = createFileRoute('/$series/$locale/abilities/$id')({
  beforeLoad: ({ context }) => {
    requirePage(context.series, 'abilities')
  },
  // Decided on the server, from the bookmark in the request: the document
  // title must not carry a name the reader has not reached.
  loader: async (match) => orNotFound(await loadAbility(recordArgs(match))),
  head: (match) => recordHead(match, 'abilities') ?? {},
  component: AbilityPage,
  notFoundComponent: AbilityNotFound,
})

/**
 * A Nen ability's page, the ability alone on a stage: the drawing large,
 * the name, its Nen type and the sentence, then the users the reader has
 * reached, each a link to their page. Nothing past the stage under fog.
 */
function AbilityPage(): ReactElement {
  const { detail } = Route.useLoaderData()
  const peek = usePeek(liftAbility)

  return (
    <PageUnitContext value={detail.unit}>
      <main
        id="content"
        {...stylex.props(recordStyles.page)}
      >
        <p {...stylex.props(recordStyles.back)}>
          <RecordBackLink section="abilities" />
        </p>

        <VisitorBanner slot={detail.slot} />

        <div>
          <AbilityStage
            peek={peek}
            slot={detail.slot}
          />
        </div>

        <div {...stylex.props(settleStyles.band, settleStyles.at(BAND.users))}>
          <UsersBand slot={detail.slot} />
        </div>

        <DebutBand
          band={BAND.debut}
          detail={detail}
        />
      </main>
    </PageUnitContext>
  )
}

/** `/abilities/<not-an-ability>`: says so, and points at the index. */
function AbilityNotFound(): ReactElement {
  const t = useSeriesT('hunter-x-hunter')

  return (
    <SectionNotFound
      body={t?.('ability.notFoundBody')}
      section="abilities"
      title={t?.('ability.notFoundTitle')}
    />
  )
}
