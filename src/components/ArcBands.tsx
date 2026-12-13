import * as stylex from '@stylexjs/stylex'
import { type ReactElement, type ReactNode, useId } from 'react'

import { styles as grid } from '~/components/CharacterGrid.styles'
import { CharacterTile } from '~/components/CharacterTile'
import { FogRun } from '~/components/FogRun'
import { OpenRecordTile } from '~/components/RecordTile'
import { useSeriesT } from '~/i18n/LocaleContext'
import type { ArcBands as Bands } from '~/lib/view/arcs'
import type { RecordView } from '~/lib/view/records'
import { settleStyles } from '~/styles/settle'
import { color, font, leading, space, text } from '~/styles/tokens.stylex'

/** What first appears in the arc, as the server split it at the bookmark. */
export interface ArcBandsProps {
  bands: Bands
}

/**
 * What first appears in an open arc (#1998): who, where, and the devil
 * fruits or Nen abilities, each band headed by how many of them the reader
 * has reached. A band with nothing open is not drawn; every covered entry of
 * all three is the one block of fog at the foot, so a count past the
 * bookmark is said once, as a number with no kind.
 */
export function ArcBands({ bands }: ArcBandsProps): ReactElement {
  const t = useSeriesT()
  const fruits = useSeriesT('one-piece')
  const abilities = useSeriesT('hunter-x-hunter')
  const powers = fruits?.('fruits.title') ?? abilities?.('abilities.title')

  return (
    <>
      <Band
        at={1}
        count={bands.debuts.length}
        title={t('arc.debuts')}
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
        records={bands.places}
        title={t('places.title')}
      />
      {powers === undefined ? null : (
        <RecordBand
          at={3}
          records={bands.powers}
          title={powers}
        />
      )}
      <FogRun covered={bands.covered} />
    </>
  )
}

/** One band: where it settles, how many it holds, its title and its tiles. */
interface BandProps {
  at: number
  children: ReactNode
  count: number
  title: string
}

/**
 * A band headed by its count, large, and its title; nothing at all when it
 * holds nothing open, so no heading stands over an empty grid.
 */
function Band({ at, children, count, title }: BandProps): null | ReactElement {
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
        <span {...stylex.props(styles.count)}>{count}</span>
        <span {...stylex.props(styles.title)}>{title}</span>
      </h2>
      {children}
    </section>
  )
}

/** A band of places or powers: where it settles, its records, its title. */
interface RecordBandProps {
  at: number
  records: RecordView[]
  title: string
}

/** Places and powers: a plate per record, each a link to its page. */
function RecordBand({ at, records, title }: RecordBandProps): ReactElement {
  return (
    <Band
      at={at}
      count={records.length}
      title={title}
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
