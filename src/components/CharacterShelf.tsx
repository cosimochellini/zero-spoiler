import * as stylex from '@stylexjs/stylex'
import {
  type ReactElement,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react'

import { styles } from '~/components/CharacterGrid.styles'
import { CharacterTile } from '~/components/CharacterTile'
import { FogRun } from '~/components/FogRun'
import { type Match, matchesIn } from '~/components/recordMatches'
import { SpoilerVeil } from '~/components/SpoilerVeil'
import { useSeriesT } from '~/i18n/LocaleContext'
import { useThreshold } from '~/lib/progress/BookmarkContext'
import { arcAnchor } from '~/lib/view/debut'
import type {
  CharacterView,
  CoveredRecord,
  RecordView,
  SearchableCharacter,
  ShelfView,
  Slot,
} from '~/lib/view/records'
import { stickyStyles } from '~/styles/sticky'

export interface CharacterShelfProps {
  featured: Set<string>
  /** A shelf under fog past the next one: its count and threshold, no tiles. */
  folded?: boolean
  headingId: string
  needle: string
  peek: (handle: string) => Promise<CharacterView>
  section: ShelfView
}

/**
 * One shelf: its head, then the open tiles and the covered ones as one block
 * of fog (#1827); folded, the head alone.
 */
export function CharacterShelf({
  featured,
  folded = false,
  section,
  headingId,
  needle,
  peek,
}: CharacterShelfProps): null | ReactElement {
  const shown = matchesIn(section.open, needle)

  if (needle !== '' && shown.length === 0 && section.covered.length === 0) {
    return null
  }

  return (
    <section
      aria-labelledby={headingId}
      // An open arc's shelf is where a record's debut links its arc
      // (`arcAnchor`); a covered one keeps no id, which would name it.
      id={section.arc.open ? arcAnchor(section.arc.record.id) : undefined}
      {...stylex.props(styles.shelf)}
    >
      <ShelfHead
        arc={section.arc}
        count={section.total}
        headingId={headingId}
        // The page's `liftCharacter` lifts the arc too: it takes any record,
        // so it must stay unfiltered (#2060).
        peek={peek}
      />
      {folded ? null : (
        <ShelfTiles
          covered={section.covered}
          featured={featured}
          needle={needle}
          shown={shown}
        />
      )}
    </section>
  )
}

// Pinned under the listing's control bar, as the other listings' heads are.
const SHELF_HEAD = [stickyStyles.bar, stickyStyles.underBar, styles.shelfHead]

interface ShelfHeadProps {
  arc: Slot<RecordView>
  count: number
  headingId: string
  peek: (handle: string) => Promise<RecordView>
}

/** The arc's name and threshold; its name stays veiled until it opens. */
function ShelfHead({
  arc,
  count,
  headingId,
  peek,
}: ShelfHeadProps): ReactElement {
  const t = useSeriesT()
  const threshold = useThreshold()

  return (
    <>
      <div {...stylex.props(SHELF_HEAD)}>
        <div {...stylex.props(styles.shelfName)}>
          <SpoilerVeil
            density="inline"
            peek={peek}
            placeholder={
              <h3
                id={headingId}
                {...stylex.props(styles.shelfTitle)}
              >
                {t('characters.sectionFogged')}
              </h3>
            }
            slot={arc}
          >
            {(record) => {
              return (
                <h3
                  id={headingId}
                  {...stylex.props(styles.shelfTitle)}
                >
                  {record.name}
                </h3>
              )
            }}
          </SpoilerVeil>
        </div>
        <p {...stylex.props(styles.shelfMeta)}>
          <span>
            {count === 1 ?
              t('characters.sectionCountOne')
            : t('characters.sectionCount', { count })}
          </span>
        </p>
      </div>
      <p {...stylex.props(styles.shelfEpisode)}>
        {threshold(
          'characters.sectionOpensAt',
          arc.open ? arc.record : arc.covered,
        )}
      </p>
    </>
  )
}

interface ShelfTilesProps extends Pick<
  CharacterShelfProps,
  'featured' | 'needle'
> {
  covered: CoveredRecord[]
  shown: Match<SearchableCharacter>[]
}

/** Tile lists are one screen ahead of the viewport; search bypasses the wait. */
function ShelfTiles({
  shown,
  covered,
  featured,
  needle,
}: ShelfTilesProps): ReactElement {
  // A callback ref: the list unmounts while a query empties the shelf, and the
  // observer has to follow the list that comes back.
  const [list, setList] = useState<HTMLUListElement | null>(null)
  const near = useNearViewport(list)
  const stacked = useStacked()
  const renderTiles = near || stacked || needle !== ''

  return (
    <>
      {shown.length === 0 ? null : (
        <ul
          ref={setList}
          {...stylex.props(styles.tiles)}
        >
          {renderTiles ?
            <ShelfTileEntries
              featured={featured}
              shown={shown}
            />
          : <ShelfTilePlaceholders count={shown.length} />}
        </ul>
      )}
      <FogRun covered={covered} />
    </>
  )
}

/** `LARGE_TEXT.phone`, as a query. */
const STACKED = '(max-width: 14.99rem)'

function subscribe(onChange: () => void): () => void {
  const query = matchMedia(STACKED)
  query.addEventListener('change', onChange)

  return () => {
    query.removeEventListener('change', onChange)
  }
}

/**
 * Whether the tiles stand stacked, in large text on a phone. Each is then as
 * tall as its words, so no placeholder has its height, and with placeholders
 * above it Back would land on another tile.
 */
function useStacked(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(STACKED).matches,
    () => false,
  )
}

function useNearViewport(target: HTMLUListElement | null): boolean {
  const [near, setNear] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  // eslint-disable-next-line no-restricted-syntax -- an IntersectionObserver on the shelf
  useEffect(() => {
    if (near || target === null) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true)
        }
      },
      { rootMargin: '100% 0px' },
    )
    observer.observe(target)
    return () => {
      observer.disconnect()
    }
  }, [target, near])

  return near
}

type ShelfTileEntriesProps = Omit<ShelfTilesProps, 'covered' | 'needle'>

function ShelfTileEntries({
  shown,
  featured,
}: ShelfTileEntriesProps): ReactElement {
  return (
    <>
      {shown.map(({ entry, match }) => {
        return (
          <CharacterTile
            key={`open-${entry.id}`}
            highlight={match.highlight}
            morph={!featured.has(entry.id)}
            record={entry}
          />
        )
      })}
    </>
  )
}

interface ShelfTilePlaceholdersProps {
  count: number
}

function ShelfTilePlaceholders({
  count,
}: ShelfTilePlaceholdersProps): ReactElement {
  return (
    <>
      {Array.from({ length: count }, (_, index) => {
        return (
          <li
            key={index}
            aria-hidden="true"
            {...stylex.props(styles.tilePlaceholder)}
          />
        )
      })}
    </>
  )
}
