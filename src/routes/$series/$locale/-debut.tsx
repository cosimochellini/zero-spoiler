import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import { type ReactElement, type ReactNode, useId } from 'react'

import {
  FactLedger,
  RecordLinks,
  type RecordPage,
  SeatLinks,
} from '~/components/CharacterFacts'
import { useReadsPage } from '~/components/useReadsPage'
import { useSeriesT, useT } from '~/i18n/LocaleContext'
import {
  useBookmarkSeries,
  useReaderMode,
  useSeriesParams,
} from '~/lib/progress/BookmarkContext'
import type { Gated } from '~/lib/progress/spoiler'
import { describeThreshold } from '~/lib/progress/threshold'
import {
  arcAnchor,
  type DebutArc,
  type Debuted,
  type DebutView,
} from '~/lib/view/debut'
import type { RecordLink } from '~/lib/view/facts'
import type { SeatLink } from '~/lib/view/power'
import type { Slot } from '~/lib/view/records'
import { dossierStyles as page } from '~/routes/$series/$locale/-record.parts.styles'
import { settleStyles } from '~/styles/settle'
import {
  color,
  dur,
  ease,
  font,
  leading,
  rule,
  space,
  text,
} from '~/styles/tokens.stylex'

/** A record page's payload: its slot, and its debut once it is open. */
export interface DebutBandProps {
  /** Which band down the page this is, for the settle delay. */
  band: number
  detail: Debuted & { slot: Slot<Gated> }
  /**
   * A fruit's band: a fruit is first named, not first seen, as its stage
   * says (`fruit.opensAt`).
   */
  named?: boolean
}

/**
 * Where the record first appears (#1828): the arc, the places that file it,
 * the seats it holds and the characters who first appear in the same arc.
 * The server derives it at the record's first appearance, so nothing in it
 * is past the page's own point. The lede names that point in the unit the
 * server counted in: the reader's, or with no bookmark the earlier medium's
 * (`debut.unit`), the one the arc is named in. Nothing on a covered page,
 * not even the band's own box, so the page keeps no gap for it.
 */
export function DebutBand({
  band,
  detail,
  named = false,
}: DebutBandProps): null | ReactElement {
  const t = useSeriesT()
  const ranks = useRanks()
  const titleId = useId()
  const { debut, slot } = detail

  if (debut === undefined || !slot.open) {
    return null
  }

  const { arc, places, seats } = debut
  const rows: [string, ReactNode][] = [
    [t('debut.place'), linksRow(places, PLACE_PAGE)],
    [ranks, seatsRow(seats)],
    [t('debut.also'), alsoRow(debut)],
  ]

  return (
    <section
      aria-labelledby={titleId}
      {...stylex.props(
        page.chronicle,
        settleStyles.band,
        settleStyles.at(band),
      )}
    >
      <div {...stylex.props(page.bandHead)}>
        <h2
          id={titleId}
          {...stylex.props(page.sectionTitle)}
        >
          {t(named ? 'debut.namedTitle' : 'debut.title')}
        </h2>
        <p {...stylex.props(page.lede)}>
          <Lede
            debut={debut}
            gated={slot.record}
            named={named}
          />
        </p>
      </div>
      <div {...stylex.props(styles.split)}>
        {arc === undefined ? null : <ArcEntry arc={arc} />}
        <FactLedger
          label={t('debut.label')}
          rows={rows}
        />
      </div>
    </section>
  )
}

/** The debut, the record whose point the lede names, and whether it is named. */
interface LedeProps {
  debut: DebutView
  gated: Gated
  named: boolean
}

/**
 * The record's point, in the unit the server counted the debut in: the
 * reader's, or with no bookmark the earlier medium's (`debut.unit`).
 */
function Lede({ debut, gated, named }: LedeProps): string {
  const t = useSeriesT()
  const series = useBookmarkSeries()
  const mode = useReaderMode()

  return describeThreshold({
    gated,
    mode: debut.unit ?? mode,
    sentence: named ? 'debut.namedLede' : 'debut.lede',
    series,
    t,
  })
}

const PLACE_PAGE: RecordPage = '/$series/$locale/places/$id'
const CHARACTER_PAGE: RecordPage = '/$series/$locale/characters/$id'

/**
 * The seats row's label, in the words of a series with ranks. Game of
 * Thrones has none, and sends no seat to label.
 */
function useRanks(): string {
  const onePiece = useSeriesT('one-piece')
  const hunter = useSeriesT('hunter-x-hunter')

  return onePiece?.('character.ranks') ?? hunter?.('character.ranks') ?? ''
}

/** The seats row, or none when the character held no seat there. */
function seatsRow(seats: SeatLink[]): ReactNode {
  return seats.length === 0 ? undefined : <SeatLinks seats={seats} />
}

/** A row of links, or none when there is nothing to link. */
function linksRow(links: RecordLink[], to: RecordPage): ReactNode {
  return links.length === 0 ?
      undefined
    : <RecordLinks
        links={links}
        to={to}
      />
}

/** The characters who first appear in the same arc, and how many more. */
function alsoRow({ also, more }: DebutView): ReactNode {
  return also.length === 0 ?
      undefined
    : <>
        {linksRow(also, CHARACTER_PAGE)}
        <More count={more} />
      </>
}

/** How many more characters. */
interface MoreProps {
  count: number
}

/** "and N more", or nothing. */
function More({ count }: MoreProps): null | string {
  const t = useT()

  if (count === 0) {
    return null
  }

  return ` ${count === 1 ? t('debut.moreOne') : t('debut.more', { count })}`
}

/** The debut's arc. */
interface ArcEntryProps {
  arc: DebutArc
}

/**
 * The arc's name, leading to its own page (#2003), and its own summary under
 * it. A reader with no arc pages, one of Game of Thrones' books, whose
 * seasons are the show's, goes to the arc's shelf on the characters page.
 * The arc is reached, so its page is open: the debut is no later than the
 * record, which the page shows open.
 */
function ArcEntry({ arc }: ArcEntryProps): ReactElement {
  const params = useSeriesParams()
  const reads = useReadsPage()

  return (
    <div {...stylex.props(styles.arc)}>
      <h3 {...stylex.props(styles.arcName)}>
        {reads('arcs') ?
          <Link
            params={{ ...params, id: arc.id }}
            to="/$series/$locale/arcs/$id"
            {...stylex.props(styles.arcLink)}
          >
            {arc.name}
          </Link>
        : <Link
            hash={arcAnchor(arc.id)}
            params={params}
            to="/$series/$locale/characters"
            {...stylex.props(styles.arcLink)}
          >
            {arc.name}
          </Link>
        }
      </h3>
      <p {...stylex.props(styles.arcSummary)}>{arc.summary}</p>
    </div>
  )
}

const styles = stylex.create({
  // The arc beside the ledger on a wide screen, above it on a narrow one.
  split: {
    alignItems: 'start',
    columnGap: space.xl2,
    display: 'grid',
    gridTemplateColumns: {
      'default': 'minmax(0, 1fr)',
      '@media (min-width: 60rem)': 'minmax(0, 5fr) minmax(0, 7fr)',
    },
    rowGap: space.lg,
  },
  arc: { gap: space.xs, display: 'grid', minWidth: 0 },
  arcName: {
    fontFamily: font.display,
    fontSize: text.lg,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
  },
  arcLink: {
    color: { 'default': color.ink, ':hover': color.accent },
    outlineColor: { 'default': 'transparent', ':focus-visible': color.focus },
    outlineOffset: space.xs3,
    outlineStyle: 'solid',
    outlineWidth: rule.fine,
    textDecorationColor: { 'default': color.rule2, ':hover': color.accent },
    textDecorationLine: 'underline',
    textDecorationThickness: rule.hair,
    textUnderlineOffset: '4px',
    transitionDuration: dur.micro,
    transitionProperty: 'color, text-decoration-color',
    transitionTimingFunction: ease.out,
  },
  arcSummary: {
    color: color.ink2,
    fontSize: text.base,
    lineHeight: leading.body,
    maxWidth: '52ch',
  },
})
