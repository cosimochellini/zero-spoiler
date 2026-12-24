import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import {
  CharacterChronicle,
  type CharacterChronicleProps,
} from '~/components/CharacterChronicle'
import {
  type BandTitles,
  CharacterBand,
  CountBand,
} from '~/components/CountBand'
import { FogRun } from '~/components/FogRun'
import { OpenRecordTile } from '~/components/RecordTile'
import { useKindLabel } from '~/components/useKindLabel'
import { useSeriesT } from '~/i18n/LocaleContext'
import type { ArcBands as Bands } from '~/lib/view/arcs'
import type { RecordView } from '~/lib/view/records'
import { space } from '~/styles/tokens.stylex'

/** What first appears in the arc, as the server split it at the bookmark. */
export interface ArcBandsProps {
  bands: Bands
  /** Asks the server for the reached stories the page left out. */
  loadStories?: CharacterChronicleProps['loadRest']
}

/**
 * What first appears in an open arc (#1998): who, where, and the devil
 * fruits or Nen abilities, each band headed by how many of them the reader
 * has reached; then the stories told in it (#1999). A band with nothing open
 * is not drawn; every covered entry of the first three is the one block of
 * fog at the foot, so a count past the bookmark is said once, as a number
 * with no kind. A covered story is in no band and no count, as on a
 * character's page.
 */
export function ArcBands({ bands, loadStories }: ArcBandsProps): ReactElement {
  const t = useSeriesT()
  const fruits = useSeriesT('one-piece')
  const abilities = useSeriesT('hunter-x-hunter')
  const kindLabel = useKindLabel()
  const powers = fruits?.('fruits.title') ?? abilities?.('abilities.title')
  const [power] = bands.powers

  return (
    <>
      <CharacterBand
        at={1}
        many={t('arc.debuts')}
        one={t('debut.title')}
        records={bands.debuts}
      />
      <RecordBand
        at={2}
        many={t('places.title')}
        one={kindLabel('place')}
        records={bands.places}
      />
      {powers === undefined || power === undefined ? null : (
        <RecordBand
          at={3}
          many={powers}
          one={kindLabel(power.kind)}
          records={bands.powers}
        />
      )}
      <CountBand
        at={4}
        count={bands.stories.entries.length + bands.stories.rest}
        many={t('arc.stories')}
        one={t('arc.story')}
      >
        <CharacterChronicle
          chronicle={bands.stories}
          loadRest={loadStories}
        />
      </CountBand>
      <FogRun covered={bands.covered} />
    </>
  )
}

/** A band of places or powers: where it settles, its records, its titles. */
interface RecordBandProps extends BandTitles {
  at: number
  records: RecordView[]
}

/** Places and powers: a plate per record, each a link to its page. */
function RecordBand({ at, many, one, records }: RecordBandProps): ReactElement {
  return (
    <CountBand
      at={at}
      count={records.length}
      many={many}
      one={one}
    >
      <ul {...stylex.props(styles.plates)}>
        {records.map((record) => (
          <li
            key={record.id}
            {...stylex.props(styles.plate)}
          >
            <OpenRecordTile record={record} />
          </li>
        ))}
      </ul>
    </CountBand>
  )
}

const styles = stylex.create({
  plates: {
    gap: space.md,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 14rem), 1fr))',
    listStyleType: 'none',
    paddingInlineStart: 0,
  },
  plate: { minWidth: 0 },
})
