import * as stylex from '@stylexjs/stylex'
import { type ReactElement, useEffect } from 'react'

import { styles } from '~/components/FillerCatalogue.styles'
import { entryOf, followHash, placeLabel } from '~/components/fillerLabels'
import { FogRun } from '~/components/FogRun'
import { useSeriesOnlyT } from '~/i18n/LocaleContext'
import { useBookmarkSeries } from '~/lib/progress/BookmarkContext'
import type { BookmarkMode } from '~/lib/progress/episode'
import type {
  FillerGroup,
  FillerKind,
  FillerRowView,
  FillerRun,
  FillerSlot,
} from '~/lib/view/filler'
import { stickyStyles } from '~/styles/sticky'

// `YYYY-MM-DD`: the year is all a row needs.
const YEAR_LENGTH = 4

/** What the catalogue draws, and the unit it counts in. */
export interface FillerCatalogueProps {
  groups: FillerGroup[]
  mode: BookmarkMode
}

/**
 * Every entry, grouped by the canon arc it airs in, a filler arc as a run
 * with its own name inside it. Each arc is a native `<details>`: only the
 * reader's own arc is open at first, and the open one's heading stays pinned
 * to the top of the screen while its rows scroll. The rows the reader has not
 * reached are one block of fog for each stretch of them (#1827): how many,
 * and the next few episodes among them.
 */
export function FillerCatalogue({
  groups,
  mode,
}: FillerCatalogueProps): ReactElement {
  // A row's saga may be folded, and the browser cannot scroll into a closed
  // `<details>`: open the way to `#ep-N` on arrival and on every hash change.
  // eslint-disable-next-line no-restricted-syntax -- the window's hashchange event and the closed `<details>` it opens
  useEffect(() => {
    const stop = new AbortController()
    followHash()
    addEventListener('hashchange', followHash, { signal: stop.signal })
    return () => {
      stop.abort()
    }
  }, [])

  return (
    <div {...stylex.props(styles.groups)}>
      {groups.map((group) => {
        const first = group.runs[0]?.rows[0]
        const count = group.runs.flatMap((run) => run.rows).length
        return (
          <details
            key={first === undefined ? 'empty' : keyOf(first)}
            open={group.current}
            {...stylex.props(styles.group)}
          >
            <summary
              {...stylex.props(
                stickyStyles.bar,
                stickyStyles.whileOpen,
                styles.arc,
              )}
            >
              <ArcLabel
                count={count}
                name={group.name}
              />
            </summary>
            <div {...stylex.props(styles.groupBody)}>
              {group.runs.map((run) => {
                const head = run.rows[0]
                return (
                  <Run
                    key={head === undefined ? 'empty' : keyOf(head)}
                    mode={mode}
                    run={run}
                  />
                )
              })}
            </div>
          </details>
        )
      })}
    </div>
  )
}

/** Rows split where they go from open to covered and back. */
function stretches(rows: FillerSlot[]): FillerSlot[][] {
  const out: FillerSlot[][] = []

  for (const slot of rows) {
    const last = out.at(-1)
    if (last?.[0]?.open === slot.open) {
      last.push(slot)
    } else {
      out.push([slot])
    }
  }

  return out
}

interface RunProps extends Pick<FillerCatalogueProps, 'mode'> {
  run: FillerRun
}

/** A filler arc, named; or a stretch of rows that belong to none. */
function Run({ mode, run }: RunProps): ReactElement {
  const rows = (
    <ol {...stylex.props(styles.rows)}>
      {stretches(run.rows).map((stretch) => {
        const [head] = stretch
        if (head === undefined) {
          return null
        }

        return head.open ?
            stretch.map((slot) => {
              return slot.open ?
                  <Row
                    key={keyOf(slot)}
                    mode={mode}
                    record={slot.record}
                  />
                : null
            })
          : <FogStretch
              key={keyOf(head)}
              mode={mode}
              rows={stretch}
            />
      })}
    </ol>
  )

  if (run.name === undefined) {
    return rows
  }

  return (
    <div {...stylex.props(styles.run)}>
      <h3 {...stylex.props(styles.runName)}>{run.name}</h3>
      {rows}
    </div>
  )
}

interface FogStretchProps extends Pick<FillerCatalogueProps, 'mode'> {
  rows: FillerSlot[]
}

/**
 * A stretch of covered rows as one block. Each numbered row keeps its
 * `#ep-N` anchor, empty, so a skip range above still lands where its row
 * stood. A season reader reads codes; everyone else, a chapter reader too,
 * the absolute episode the rows printed.
 */
function FogStretch({ mode, rows }: FogStretchProps): ReactElement {
  const episodes: number[] = []
  for (const slot of rows) {
    const entry = entryOf(slot)
    if ('episode' in entry) {
      episodes.push(entry.episode)
    }
  }

  return (
    <li>
      {episodes.map((episode) => (
        <span
          key={episode}
          id={`ep-${String(episode)}`}
        />
      ))}
      <FogRun
        count={rows.length}
        mode={mode === 'season' ? 'season' : 'episode'}
        thresholds={episodes}
      />
    </li>
  )
}

interface RowProps extends Pick<FillerCatalogueProps, 'mode'> {
  record: FillerRowView
}

/** One open entry: its place and kind, its title and its sentence. */
function Row({ mode, record }: RowProps): ReactElement {
  const t = useSeriesOnlyT('one-piece')
  const series = useBookmarkSeries()

  return (
    <li
      id={'episode' in record ? `ep-${String(record.episode)}` : undefined}
      {...stylex.props(styles.row)}
    >
      <p {...stylex.props(styles.meta)}>
        <span {...stylex.props(styles.place)}>
          {placeLabel(t, { mode, series }, record)}
        </span>
        <span {...stylex.props(styles.kind, kindStyle(record.kind))}>
          {t(`filler.kind.${record.kind}`)}
        </span>
      </p>
      <div {...stylex.props(styles.words)}>
        <p {...stylex.props(styles.title)}>
          {record.title}
          {record.released === undefined ? null : (
            <span {...stylex.props(styles.year)}>
              {` · ${record.released.slice(0, YEAR_LENGTH)}`}
            </span>
          )}
        </p>
        <p {...stylex.props(styles.summary)}>{record.summary}</p>
      </div>
    </li>
  )
}

function kindStyle(kind: FillerKind): stylex.StyleXStyles {
  if (kind === 'filler' || kind === 'recap') {
    return styles.kindSkip
  }

  return kind === 'mixed' ? styles.kindMixed : styles.kindExtra
}

/** A key that names no title: the entry's index, which is public. */
function keyOf(slot: FillerSlot): string {
  return slot.open ? slot.record.handle : slot.covered.handle
}

interface ArcLabelProps {
  count: number
  name: string
}

/** The existing saga control, pinned only while its details are open. */
function ArcLabel({ count, name }: ArcLabelProps): ReactElement {
  const t = useSeriesOnlyT('one-piece')
  return (
    <>
      <span
        aria-hidden
        {...stylex.props(styles.chevron)}
      >
        ▸
      </span>
      <span {...stylex.props(styles.arcName)}>
        {name === '' ? t('characters.sectionFogged') : name}
      </span>
      <span {...stylex.props(styles.arcCount)}>
        {count === 1 ? t('filler.entriesOne') : t('filler.entries', { count })}
      </span>
    </>
  )
}
