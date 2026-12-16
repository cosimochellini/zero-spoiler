import * as stylex from '@stylexjs/stylex'
import { type ReactElement, type ReactNode, useId } from 'react'

import {
  CharacterChronicle,
  type CharacterChronicleProps,
} from '~/components/CharacterChronicle'
import { styles as grid } from '~/components/CharacterGrid.styles'
import { CharacterTile } from '~/components/CharacterTile'
import { FogRun } from '~/components/FogRun'
import { OpenRecordTile } from '~/components/RecordTile'
import { useKindLabel } from '~/components/useKindLabel'
import { useSeriesT } from '~/i18n/LocaleContext'
import type { ArcBands as Bands } from '~/lib/view/arcs'
import type { RecordView } from '~/lib/view/records'
import { settleStyles } from '~/styles/settle'
import { color, font, leading, space, text } from '~/styles/tokens.stylex'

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
      <Band
        at={1}
        count={bands.debuts.length}
        many={t('arc.debuts')}
        one={t('debut.title')}
      >
        <ul {...stylex.props(grid.tiles)}>
          {bands.debuts.map((record) => (
            <CharacterTile
              key={record.id}
              record={record}
            />
          ))}
        </ul>
      </Band>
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
      <Band
        at={4}
        count={bands.stories.entries.length + bands.stories.rest}
        many={t('arc.stories')}
        one={t('arc.story')}
      >
        <CharacterChronicle
          chronicle={bands.stories}
          loadRest={loadStories}
        />
      </Band>
      <FogRun covered={bands.covered} />
    </>
  )
}

/**
 * One band's title, for one entry and for more: the count stands in front
 * of it, so "1 Places" would misread.
 */
interface BandTitles {
  many: string
  one: string
}

/** One band: where it settles, how many it holds, its titles and its tiles. */
interface BandProps extends BandTitles {
  at: number
  children: ReactNode
  count: number
}

/**
 * A band headed by its count, large, and its title; nothing at all when it
 * holds nothing open, so no heading stands over an empty grid.
 */
function Band({
  at,
  children,
  count,
  many,
  one,
}: BandProps): null | ReactElement {
  const titleId = useId()

  if (count === 0) {
    return null
  }

  return (
    <section
      aria-labelledby={titleId}
      {...stylex.props(styles.band, settleStyles.band, settleStyles.at(at))}
    >
      <h2
        id={titleId}
        {...stylex.props(styles.head)}
      >
        <span {...stylex.props(styles.count)}>{count}</span>{' '}
        <span {...stylex.props(styles.title)}>{count === 1 ? one : many}</span>
      </h2>
      {children}
    </section>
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
    <Band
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
    </Band>
  )
}

const styles = stylex.create({
  band: { gap: space.lg, display: 'grid', minWidth: 0 },
  // The count stands as large as the page's headline, on the title's
  // baseline: how much of the arc the reader has met is the band's news.
  head: {
    alignItems: 'baseline',
    columnGap: space.sm,
    display: 'flex',
    flexWrap: 'wrap',
    minWidth: 0,
  },
  count: {
    color: color.accent,
    fontFamily: font.display,
    fontSize: text.display,
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 800,
    letterSpacing: '-0.04em',
    lineHeight: leading.display,
  },
  title: {
    color: color.ink,
    fontFamily: font.display,
    fontSize: text.xl,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  plates: {
    gap: space.md,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 14rem), 1fr))',
    listStyleType: 'none',
    paddingInlineStart: 0,
  },
  plate: { minWidth: 0 },
})
