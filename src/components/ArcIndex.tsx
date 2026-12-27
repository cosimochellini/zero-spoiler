import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import { type ReactElement, useId } from 'react'

import { spanWords } from '~/components/arcSpan'
import { ChartArt } from '~/components/ChartArt'
import { FogRun } from '~/components/FogRun'
import { useT } from '~/i18n/LocaleContext'
import {
  useBookmarkSeries,
  useReaderMode,
  useSeriesParams,
} from '~/lib/progress/BookmarkContext'
import type { ArcIndexView, ArcTileView } from '~/lib/view/arcs'
import { useDrawing } from '~/lib/view/drawings'
import {
  color,
  dur,
  ease,
  font,
  LARGE_TEXT,
  leading,
  radius,
  rule,
  space,
  text,
} from '~/styles/tokens.stylex'

/** The index, as the server sent it for the reader's bookmark. */
export interface ArcIndexProps {
  index: ArcIndexView
}

/**
 * The arcs' index (#1997): the story as one line down the page, saga by
 * saga, each open arc a station on it with its drawing, its name and where
 * it runs in the reader's unit. The arc the bookmark is in is marked "You
 * are here"; below the last open arc the line ends at the fog, one block for
 * every covered arc. No saga is named before one of its arcs opens.
 */
export function ArcIndex({ index }: ArcIndexProps): ReactElement {
  return (
    <div {...stylex.props(styles.index)}>
      {index.sagas.length === 0 ? null : (
        <ol {...stylex.props(styles.sagas)}>
          {index.sagas.map((saga) => {
            const [first] = saga.arcs
            return (
              <SagaRun
                key={first?.id ?? saga.title}
                arcs={saga.arcs}
                current={index.current}
                title={saga.title}
              />
            )
          })}
        </ol>
      )}
      <FogRun covered={index.covered} />
    </div>
  )
}

/** One saga's open arcs, and the arc the bookmark is in. */
interface SagaRunProps {
  arcs: ArcTileView[]
  current: string | undefined
  title: null | string
}

/** A saga: its name, when it is not its one arc's, then its stations. */
function SagaRun({ arcs, current, title }: SagaRunProps): ReactElement {
  const headingId = useId()

  return (
    <li
      aria-labelledby={title === null ? undefined : headingId}
      {...stylex.props(styles.saga)}
    >
      {title === null ? null : (
        <h2
          id={headingId}
          {...stylex.props(styles.sagaName)}
        >
          {title}
        </h2>
      )}
      <ol {...stylex.props(styles.line)}>
        {arcs.map((arc) => (
          <ArcStation
            key={arc.id}
            arc={arc}
            here={arc.id === current}
          />
        ))}
      </ol>
    </li>
  )
}

/** One open arc, and whether the bookmark is in it. */
interface ArcStationProps {
  arc: ArcTileView
  here: boolean
}

/**
 * One station on the line: a dot on it, and a link with the drawing, the
 * name and the span. The station the bookmark is in has the accent dot, a
 * border and the words that say so.
 */
function ArcStation({ arc, here }: ArcStationProps): ReactElement {
  const t = useT()
  const params = useSeriesParams()
  const { ref, strokes } = useDrawing(arc.id, arc.visual)

  return (
    <li {...stylex.props(styles.station)}>
      <span
        aria-hidden="true"
        {...stylex.props(styles.dot, here && styles.dotHere)}
      />
      <Link
        params={{ ...params, id: arc.id }}
        to="/$series/$locale/arcs/$id"
        {...stylex.props(styles.tile, here && styles.tileHere)}
      >
        <div
          ref={ref}
          {...stylex.props(styles.art)}
        >
          <ChartArt
            strokes={strokes}
            tint={arc.visual.tint}
          />
        </div>
        <span {...stylex.props(styles.words)}>
          {here ?
            <span {...stylex.props(styles.here)}>{t('arcs.here')}</span>
          : null}
          <span {...stylex.props(styles.name)}>{arc.name}</span>
          <StationSpan arc={arc} />
        </span>
      </Link>
    </li>
  )
}

/** A station's arc. */
interface StationSpanProps {
  arc: ArcTileView
}

/**
 * Where a station's arc runs, in the reader's unit: a label and the
 * numbers. Nothing for an arc the reader's medium does not span.
 */
function StationSpan({ arc }: StationSpanProps): null | ReactElement {
  const t = useT()
  const series = useBookmarkSeries()
  const mode = useReaderMode()
  if (arc.span === undefined) {
    return null
  }
  const { label, value } = spanWords(t, arc.span, { mode, series })

  return (
    <span {...stylex.props(styles.span)}>
      <span {...stylex.props(styles.spanLabel)}>{label}</span>{' '}
      <span {...stylex.props(styles.spanValue)}>{value}</span>
    </span>
  )
}

// Where the line runs: through the middle of every station's dot.
const LINE_INSET = space.sm
const DOT = '0.75rem'

const styles = stylex.create({
  index: { gap: space.xl, display: 'grid' },
  sagas: {
    margin: 0,
    padding: 0,
    gap: space.xl,
    display: 'grid',
    listStyleType: 'none',
  },
  saga: { gap: space.md, display: 'grid' },
  sagaName: {
    color: color.ink,
    fontFamily: font.display,
    fontSize: `min(${text.xl}, 13.5vw)`,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    textWrap: 'balance',
  },
  // The story's line: a hairline down the left, the stations hung on it.
  line: {
    margin: 0,
    gap: space.sm,
    borderInlineStartColor: color.rule2,
    borderInlineStartStyle: 'solid',
    borderInlineStartWidth: rule.hair,
    display: 'grid',
    listStyleType: 'none',
    marginInlineStart: { [LARGE_TEXT.phone]: space.xs, default: LINE_INSET },
    paddingInlineStart: { [LARGE_TEXT.phone]: space.sm, default: space.lg },
  },
  station: { position: 'relative' },
  dot: {
    borderColor: color.rule2,
    borderRadius: radius.pill,
    borderStyle: 'solid',
    borderWidth: rule.fine,
    backgroundColor: color.paper,
    insetBlockStart: '50%',
    insetInlineStart: {
      [LARGE_TEXT.phone]: `calc(-1 * ${space.sm} - ${DOT} / 2 - ${rule.hair} / 2)`,
      default: `calc(-1 * ${space.lg} - ${DOT} / 2 - ${rule.hair} / 2)`,
    },
    position: 'absolute',
    transform: 'translateY(-50%)',
    height: DOT,
    width: DOT,
  },
  dotHere: { borderColor: color.accent, backgroundColor: color.accent },
  tile: {
    borderColor: 'transparent',
    borderRadius: radius.card,
    borderStyle: 'solid',
    borderWidth: rule.hair,
    gap: { 'default': space.md, '@media (min-width: 40rem)': space.lg },
    paddingBlock: space.sm,
    paddingInline: { [LARGE_TEXT.phone]: space.xs3, default: space.sm },
    alignItems: 'center',
    backgroundColor: { 'default': 'transparent', ':hover': color.paper2 },
    color: color.ink,
    display: 'grid',
    gridTemplateColumns: {
      'default': '4rem minmax(0, 1fr)',
      // The drawing above, the words across the whole tile.
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      '@media (min-width: 40rem)': '5.5rem minmax(0, 1fr)',
    },
    outlineColor: { 'default': 'transparent', ':focus-visible': color.focus },
    outlineOffset: space.xs2,
    outlineStyle: 'solid',
    outlineWidth: rule.fine,
    textDecorationLine: 'none',
    transitionDuration: dur.micro,
    transitionProperty: 'background-color',
    transitionTimingFunction: ease.out,
  },
  tileHere: { borderColor: color.accent, backgroundColor: color.paper2 },
  // A 4:5 frame at every width, so a deferred drawing keeps its box.
  art: {
    aspectRatio: '4 / 5',
    contentVisibility: 'auto',
    width: { [LARGE_TEXT.phone]: '4rem', default: 'auto' },
  },
  words: { gap: space.xs2, display: 'grid', minWidth: 0 },
  here: {
    color: color.accent,
    fontFamily: font.body,
    fontSize: text.xs,
    fontWeight: 600,
    letterSpacing: '0.08em',
    lineHeight: leading.body,
    textTransform: 'uppercase',
  },
  name: {
    color: { 'default': color.ink, ':is(a:hover *)': color.accent },
    fontFamily: font.display,
    fontSize: {
      'default': `min(${text.lg}, 9.6vw)`,
      '@media (min-width: 40rem)': text.xl,
    },
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
    textWrap: 'balance',
    transitionDuration: dur.micro,
    transitionProperty: 'color',
    transitionTimingFunction: ease.out,
  },
  span: { display: 'grid' },
  spanLabel: {
    color: color.muted,
    fontFamily: font.body,
    fontSize: `min(${text.xs}, 6.8vw)`,
    fontWeight: 600,
    letterSpacing: '0.08em',
    lineHeight: leading.body,
    textTransform: 'uppercase',
  },
  // The span is the station's number: mono, tabular, as large as the name.
  spanValue: {
    color: color.ink2,
    fontFamily: font.mono,
    fontSize: { 'default': text.lg, '@media (min-width: 40rem)': text.xl },
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 700,
    letterSpacing: '-0.01em',
    lineHeight: leading.heading,
  },
})
