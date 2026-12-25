import * as stylex from '@stylexjs/stylex'
import { type ReactElement, type ReactNode, useId } from 'react'

import { styles as grid } from '~/components/CharacterGrid.styles'
import { CharacterTile } from '~/components/CharacterTile'
import type { CharacterView } from '~/lib/view/records'
import { settleStyles } from '~/styles/settle'
import { color, font, leading, space, text } from '~/styles/tokens.stylex'

/**
 * One band's title, for one entry and for more: the count stands in front
 * of it, so "1 Places" would misread.
 */
export interface BandTitles {
  many: string
  one: string
}

/** One band: where it settles, how many it holds, its titles and its tiles. */
export interface CountBandProps extends BandTitles {
  at: number
  children: ReactNode
  count: number
}

/**
 * A band headed by its count, large, and its title; nothing at all when it
 * holds nothing open, so no heading stands over an empty grid.
 */
export function CountBand({
  at,
  children,
  count,
  many,
  one,
}: CountBandProps): null | ReactElement {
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

/** A band of characters: where it settles, its records, its titles. */
export interface CharacterBandProps extends BandTitles {
  at: number
  records: CharacterView[]
}

/**
 * The open characters of an arc's debuts or a faction's members: a tile
 * each, a link to their page.
 */
export function CharacterBand({
  at,
  many,
  one,
  records,
}: CharacterBandProps): null | ReactElement {
  return (
    <CountBand
      at={at}
      count={records.length}
      many={many}
      one={one}
    >
      <ul {...stylex.props(grid.tiles)}>
        {records.map((record) => (
          <CharacterTile
            key={record.id}
            record={record}
          />
        ))}
      </ul>
    </CountBand>
  )
}

const styles = stylex.create({
  band: { gap: space.lg, display: 'grid', minWidth: 0 },
  // The count stands as large as the page's headline, on the title's
  // baseline: how many the reader has met is the band's news.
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
})
