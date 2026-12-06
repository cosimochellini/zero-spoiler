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
import {
  liftCharacter,
  liftFruit,
  loadFruit,
  loadFruitEaters,
  loadFruitSiblings,
} from '~/server/api'
import { settleStyles } from '~/styles/settle'

import { EatersBand, KinBand, SagaBand } from './-$id.bands'
import { HistoryBand } from './-$id.history'
import { StageBand } from './-$id.stage'

// The bands under the first in DOM order. The back link and the first band
// are the page's header, there from the first frame. Named rather than
// counted at the call, so a band inserted in the middle is one edit here and
// not three down the page.
const BAND = { history: 0, eaters: 1, kin: 2, saga: 3, debut: 4 } as const

export const Route = createFileRoute('/$series/$locale/fruits/$id')({
  beforeLoad: ({ context }) => {
    requirePage(context.series, 'fruits')
  },
  // The one decision the page turns on is made on the server, from the
  // bookmark in the request: the document title must not carry a name the
  // reader has not reached, and a title is set before any component runs.
  loader: async (match) => {
    const args = recordArgs(match)
    // Below the stage, so they stream: neither is what the reader came for,
    // and each is a drawing per entry.
    return {
      ...orNotFound(await loadFruit(args)),
      eaters: loadFruitEaters(args),
      siblings: loadFruitSiblings(args),
    }
  },
  head: (match) => recordHead(match, 'fruits') ?? {},
  component: FruitPage,
  notFoundComponent: FruitNotFound,
})

/**
 * A devil fruit's page: the fruit alone on a stage.
 *
 * One fruit under the lights: the drawing large in a glow of its tint, with
 * a switch under it once the reader has seen the fruit drawn more than once,
 * the name at display size with its kind and saga, and the sentence. Then the
 * history as far as the reader has reached, who the dossiers say ate it
 * (each character with its own fog, because knowing the fruit is not knowing
 * who carries it), and
 * two rails: the same kind, and the same saga.
 */
function FruitPage(): ReactElement {
  const { detail, eaters, siblings } = Route.useLoaderData()
  const peekFruit = usePeek(liftFruit)
  const peekCharacter = usePeek(liftCharacter)

  return (
    <PageUnitContext value={detail.unit}>
      <main
        id="content"
        {...stylex.props(recordStyles.page)}
      >
        <p {...stylex.props(recordStyles.back)}>
          <RecordBackLink section="fruits" />
        </p>

        <VisitorBanner slot={detail.slot} />

        <div>
          <StageBand
            detail={detail}
            peek={peekFruit}
          />
        </div>

        <div
          {...stylex.props(settleStyles.band, settleStyles.at(BAND.history))}
        >
          <HistoryBand detail={detail} />
        </div>

        <div {...stylex.props(settleStyles.band, settleStyles.at(BAND.eaters))}>
          <EatersBand
            eaters={eaters}
            peek={peekCharacter}
          />
        </div>

        <div {...stylex.props(settleStyles.band, settleStyles.at(BAND.kin))}>
          <KinBand
            peek={peekFruit}
            siblings={siblings}
          />
        </div>

        <div {...stylex.props(settleStyles.band, settleStyles.at(BAND.saga))}>
          <SagaBand
            peek={peekFruit}
            rail={detail.sagaRail}
          />
        </div>

        <div {...stylex.props(settleStyles.band, settleStyles.at(BAND.debut))}>
          <DebutBand
            detail={detail}
            named
          />
        </div>
      </main>
    </PageUnitContext>
  )
}

/** `/fruits/<not-a-fruit>`: says so, and points at the sheet. */
function FruitNotFound(): ReactElement {
  const t = useSeriesT('one-piece')

  return (
    <SectionNotFound
      body={t?.('fruit.notFoundBody')}
      section="fruits"
      title={t?.('fruit.notFoundTitle')}
    />
  )
}
