import * as stylex from '@stylexjs/stylex'
import { type ReactElement, useDeferredValue, useId } from 'react'

import { CatalogueSection } from '~/components/CatalogueSection'
import { CharacterCard } from '~/components/CharacterCard'
import { CharacterCardList } from '~/components/CharacterCardList'
import { styles } from '~/components/CharacterGrid.styles'
import { CharacterSearch } from '~/components/CharacterSearch'
import {
  CharacterShelves,
  type Shelves,
  type ShelvesSource,
} from '~/components/CharacterShelves'
import { FogBand, type FogTitles } from '~/components/FogBand'
import { FogRun } from '~/components/FogRun'
import { fogNote } from '~/components/fogWords'
import { matchesIn } from '~/components/recordMatches'
import { SearchResults } from '~/components/SearchField'
import { searchStyles } from '~/components/SearchField.styles'
import { useLandedShelves } from '~/components/useLandedShelves'
import { useSettled } from '~/components/useSettled'
import { useSeriesT, useT } from '~/i18n/LocaleContext'
import { useBookmark } from '~/lib/progress/BookmarkContext'
import { useOpenEntries } from '~/lib/progress/openEntries'
import { foldName } from '~/lib/search/fold'
import type {
  CharacterView,
  CoveredRecord,
  SearchableCharacter,
} from '~/lib/view/records'

/** What the signal book's fog band calls itself at each count. */
const CHARACTER_FOG: FogTitles = {
  allOpen: 'characters.allOpen',
  hint: 'characters.foggedHint',
  hintUnset: 'characters.foggedHintUnset',
  many: 'characters.foggedTitle',
  one: 'characters.foggedTitleOne',
}

/** What the signal book is built from: the crests, the shelves, the query. */
export interface CharacterGridProps {
  /** The characters in evidence: the ones drawn as crests. */
  featuredCovered: CoveredRecord[]
  featuredOpen: SearchableCharacter[]
  /** Moves the query; the page keeps it in the address. */
  onQuery: (query: string) => void
  /** Asks for the shelves again after a failed call. */
  onRetry: () => void
  peek: (handle: string) => Promise<CharacterView>
  /** The query as typed, read from the address. */
  query: string
  /**
   * The shelves, asked for once the page is up. The crests are above the
   * fold and there are thirty-six of them; the shelves are three hundred and
   * twenty-six tiles with a drawing each, and they are the part of this page
   * worth not waiting for.
   */
  shelfCount: number
  shelves: ShelvesSource
}

/**
 * The signal book: the featured characters as crests on one uniform grid,
 * then everyone the archive has filed as tiles on shelves, one shelf per
 * arc, with a search that only the open ones answer.
 *
 * That last rule is the spoiler system applied to a search box. A covered
 * character whose card appeared when its name was typed would confirm the
 * name, so the fogged cards sit in a band of their own below the crests, and
 * the fogged tiles stay on their shelves, and neither moves while the query
 * has a match: typing filters the open pages and leaves the fog exactly as
 * it was. With no match the crests and the shelves fold away behind a message
 * and the fog note (#1376). Whether they fold depends on
 * open names only, so it confirms nothing about a covered one.
 *
 * The names arrive folded, so a keystroke costs one folded query and a few
 * hundred `indexOf` calls. Only the announcement to a screen reader waits, so
 * a reader still mid-word is not read a fresh count on every keystroke.
 */
export function CharacterGrid({
  featuredOpen,
  featuredCovered,
  shelves,
  shelfCount,
  onQuery,
  onRetry,
  peek,
  query,
}: CharacterGridProps): ReactElement {
  const fieldId = useId()
  const trimmed = query.trim()
  // The field is never deferred; the lists behind it are.
  const needle = useDeferredValue(foldName(trimmed))
  const results = searchSummary(useLandedShelves(shelves), needle)

  return (
    <div {...stylex.props(styles.book)}>
      <CharacterSearch
        fieldId={fieldId}
        onQuery={onQuery}
        query={query}
        status={searchStatus(results)}
      />

      <CharactersNoMatch results={results} />

      <SearchResults folded={results?.unmatched ?? false}>
        <FeaturedCrests
          covered={featuredCovered}
          fieldId={fieldId}
          needle={needle}
          open={featuredOpen}
          peek={peek}
        />

        <CharacterShelves
          featured={new Set(featuredOpen.map((entry) => entry.id))}
          fieldId={fieldId}
          needle={needle}
          onRetry={onRetry}
          peek={peek}
          shelfCount={shelfCount}
          shelves={shelves}
        />
      </SearchResults>
    </div>
  )
}

interface CharactersNoMatchProps {
  results: null | SearchSummary
}

function CharactersNoMatch({
  results,
}: CharactersNoMatchProps): null | ReactElement {
  const t = useT()
  const { bookmark } = useBookmark()
  if (results?.unmatched !== true) {
    return null
  }
  const count = results.covered
  const note = fogNote(t, CHARACTER_FOG, { bookmark, count })

  return (
    <div {...stylex.props(searchStyles.noMatch)}>
      <p {...stylex.props(searchStyles.statusNoMatch)}>
        {t('characters.noMatch')}
      </p>
      {note === undefined ? null : (
        <p {...stylex.props(searchStyles.noMatchNote)}>{note}</p>
      )}
    </div>
  )
}

/** Reserve the count's place until the shelves arrive. */
function searchStatus(results: null | SearchSummary): ReactElement {
  if (results !== null) {
    return (
      <SearchCount
        count={results.count}
        total={results.total}
      />
    )
  }
  return (
    <p
      aria-busy="true"
      aria-live="polite"
      {...stylex.props(searchStyles.status)}
    />
  )
}

const ANNOUNCE_DELAY_MS = 250

interface SearchCountProps {
  count: number
  total: number
}

interface SearchSummary extends SearchCountProps {
  covered: number
  unmatched: boolean
}

// The shelves include the featured characters, each exactly once.
function searchSummary(
  sections: null | Shelves,
  needle: string,
): null | SearchSummary {
  if (!Array.isArray(sections)) {
    return null
  }
  const open = sections.flatMap((section) => section.open)
  const count = needle === '' ? open.length : matchesIn(open, needle).length
  const unmatched = needle !== '' && count === 0
  const covered =
    unmatched ?
      sections.reduce((sum, shelf) => sum + shelf.covered.length, 0)
    : 0
  return { count, total: open.length, unmatched, covered }
}

function SearchCount({ count, total }: SearchCountProps): ReactElement {
  const t = useT()
  useOpenEntries(total)
  const words = t('characters.shown', { count, total })
  const announcement = useSettled(words, ANNOUNCE_DELAY_MS)

  return (
    <>
      <p
        aria-hidden="true"
        {...stylex.props(searchStyles.status)}
      >
        {words}
      </p>
      <span
        role="status"
        {...stylex.props(styles.announcement)}
      >
        {announcement}
      </span>
    </>
  )
}

/** The featured characters, open and covered, and the query over them. */
interface FeaturedCrestsProps extends Pick<CharacterGridProps, 'peek'> {
  covered: CoveredRecord[]
  fieldId: string
  needle: string
  open: SearchableCharacter[]
}

/**
 * The crests: the featured characters the reader has reached, filtered by the
 * query, and below them a band of the ones they have not, as one block. The two never trade
 * places, which is the whole reason they are kept in separate lists.
 */
function FeaturedCrests({
  open,
  covered,
  fieldId,
  needle,
  peek,
}: FeaturedCrestsProps): ReactElement {
  const t = useSeriesT()
  const matches = matchesIn(open, needle)

  return (
    <CatalogueSection
      headingId={`${fieldId}-featured`}
      lede={t('characters.featuredLede')}
      title={t('characters.featuredTitle')}
    >
      {matches.length === 0 ? null : (
        <CharacterCardList>
          {matches.map(({ entry, match }) => {
            return (
              <CharacterCard
                key={`open-${entry.id}`}
                highlight={match.highlight}
                peek={peek}
                slot={{ open: true, record: entry }}
              />
            )
          })}
        </CharacterCardList>
      )}

      <FogBand
        count={covered.length}
        headingId={`${fieldId}-fog`}
        t={t}
        words={CHARACTER_FOG}
      >
        <FogRun covered={covered} />
      </FogBand>
    </CatalogueSection>
  )
}
