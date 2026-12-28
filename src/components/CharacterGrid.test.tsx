import * as stylex from '@stylexjs/stylex'
import { act, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ReactElement, useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import type { Locale } from '~/i18n/locales'
import { readOpenEntries } from '~/lib/progress/openEntries'
import type {
  CharacterView,
  CoveredRecord,
  SearchableCharacter,
  ShelfView,
} from '~/lib/view/records'
import { LARGE_TEXT } from '~/styles/tokens.stylex'
import {
  shelf as aShelf,
  at,
  coveredRecord,
  coveredSlot,
  openEntryLinks,
  openSlot,
  peekPending,
  peekTo,
  record,
  searchable,
} from '~/test/fixtures'
import { renderWithProviders, settle } from '~/test/providers'

import { CharacterGrid, type CharacterGridProps } from './CharacterGrid'

/** The grid with its query held here, as the page holds it in the address. */
function Grid({
  query: initial = '',
  ...props
}: Omit<CharacterGridProps, 'onQuery' | 'query'>
  & Partial<Pick<CharacterGridProps, 'query'>>): ReactElement {
  const [query, setQuery] = useState(initial)

  return (
    <CharacterGrid
      {...props}
      onQuery={setQuery}
      query={query}
    />
  )
}

const luffy = searchable({
  id: 'monkey-d-luffy',
  name: 'Monkey D. Luffy',
  folded: 'monkey d. luffy',
  aliases: ['monkey d. rufy'],
  ...at(1),
})
const nami = searchable({
  id: 'nami',
  name: 'Nami',
  folded: 'nami',
  aliases: [],
  ...at(5),
})
const robinCovered = coveredRecord({ ...at(130) })

/** The block one covered character at episode 130 collapses into. */
const ONE_AT_130 = '1 more entry later in the story · next at episode 130'

const eastBlueArc = record({
  id: 'east-blue',
  kind: 'arc',
  name: 'East Blue Saga',
  ...at(1),
})

const eastBlue: ShelfView = aShelf({
  arc: openSlot(eastBlueArc),
  total: 2,
  open: [luffy, nami],
  covered: [],
})
const alabasta: ShelfView = aShelf({
  arc: coveredSlot({ kind: 'arc', ...at(92) }),
  total: 1,
  open: [],
  covered: [robinCovered],
})

/** A covered arc past Alabasta: two covered, and any open ones given. */
function laterArc(
  episode: number,
  open: SearchableCharacter[] = [],
): ShelfView {
  const covered = [coveredRecord(at(episode)), coveredRecord(at(episode))]

  return aShelf({
    arc: coveredSlot({ kind: 'arc', ...at(episode) }),
    total: open.length + covered.length,
    open,
    covered,
  })
}

/** A shelf whose heading is sent open, as Game of Thrones' seasons are. */
function season(episode: number): ShelfView {
  const name = `Season ${String(episode)}`
  const heading = record({ id: name, kind: 'arc', name, ...at(episode) })

  return aShelf({
    arc: openSlot(heading),
    total: 1,
    open: [],
    covered: [coveredRecord(at(episode))],
  })
}

interface BookOptions {
  featuredCovered?: CoveredRecord[]
  featuredOpen?: SearchableCharacter[]
  locale?: Locale
  query?: string
  shelves?: ShelfView[]
}

/** Characters, with the shelves already here rather than streaming. */
function book({
  featuredCovered = [robinCovered],
  featuredOpen = [luffy, nami],
  locale = 'en',
  query = '',
  shelves = [eastBlue, alabasta],
}: BookOptions = {}): void {
  renderWithProviders(
    <Grid
      featuredCovered={featuredCovered}
      featuredOpen={featuredOpen}
      onRetry={vi.fn<() => void>()}
      peek={peekPending()}
      query={query}
      shelfCount={shelves.length}
      shelves={shelves}
    />,
    { locale },
  )
}

const chapterArc = coveredRecord({
  kind: 'arc',
  revealedAtChapter: 100,
  revealedAtEpisode: 92,
})
const revealedArc = { ...eastBlueArc, name: 'A later arc', role: '' }

/** A manga reader can reach a character before the arc's own heading opens. */
function chapterBook(peek: (handle: string) => Promise<CharacterView>): void {
  renderWithProviders(
    <Grid
      featuredCovered={[]}
      featuredOpen={[]}
      onRetry={vi.fn<() => void>()}
      peek={peek}
      shelfCount={1}
      shelves={[
        aShelf({
          arc: { open: false, covered: chapterArc },
          total: 2,
          open: [luffy, nami],
        }),
      ]}
    />,
    { bookmark: { mode: 'chapter', chapter: 50 } },
  )
}

/**
 * Shelves that never arrive, so the pending state is the one under test. The
 * settled case passes the array instead: `use()` does not resume under jsdom
 * inside an `act` scope.
 */
async function onTheirWay(): Promise<ShelfView[]> {
  return new Promise(() => {
    // Never settles.
  })
}

function fogBand(): HTMLElement {
  return screen.getByRole('region', { name: /^\d+ under fog$/u })
}

function shelf(name: RegExp): HTMLElement {
  return screen.getByRole('region', { name })
}

/** The one field of an observer entry the shelves read. */
interface Intersection {
  isIntersecting: boolean
}

function observeShelves(): (list: Element) => void {
  const observed: {
    callback: (entries: Intersection[]) => void
    target: Element
  }[] = []

  class Observer {
    private notify: (entries: Intersection[]) => void
    disconnect = vi.fn<() => void>()
    observe = vi.fn<(target: Element) => void>((target) => {
      observed.push({ callback: this.notify, target })
    })
    takeRecords = (): IntersectionObserverEntry[] => []
    unobserve = vi.fn<(target: Element) => void>()

    constructor(notify: (entries: Intersection[]) => void) {
      this.notify = notify
    }
  }

  vi.stubGlobal('IntersectionObserver', Observer)
  return (list) => {
    const found = observed.find((entry) => entry.target === list)
    if (found === undefined) {
      throw new Error('the shelf is not being observed')
    }
    found.callback([{ isIntersecting: true }])
  }
}

/** The rules a shelf's head wears in large text on a phone. */
const LARGE = stylex.create({
  head: { flexWrap: { [LARGE_TEXT.phone]: 'wrap', default: 'nowrap' } },
  name: { whiteSpace: { [LARGE_TEXT.phone]: 'normal', default: 'nowrap' } },
})

/** `LARGE_TEXT.phone`, as a query. */
const LARGE_PHONE = '(max-width: 14.99rem)'

describe('CharacterGrid', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('lists the open characters as links to their pages and fogs the rest', () => {
    book()

    // Once as a crest and once as a tile on the East Blue shelf.
    const links = screen.getAllByRole('link', { name: /Monkey D\. Luffy/u })

    for (const link of links) {
      expect(link).toHaveAttribute(
        'href',
        '/one-piece/en/characters/monkey-d-luffy',
      )
    }

    expect(screen.getAllByRole('link', { name: /Nami/u })).toHaveLength(2)
    // Robin is under fog: no link a keyboard can reach, and no card of her
    // own, only the band's one block (#1827).
    expect(
      screen.queryByRole('link', { name: /Nico Robin/u }),
    ).not.toBeInTheDocument()
    expect(fogBand()).toHaveTextContent('1 under fog')
    expect(within(fogBand()).getByText(ONE_AT_130)).toBeVisible()
    expect(fogBand()).not.toHaveTextContent('Entry under fog')
    expect(fogBand().querySelectorAll(':scope svg svg')).toHaveLength(0)
    expect(
      within(fogBand()).queryByRole('button', { name: /Show/u }),
    ).not.toBeInTheDocument()
  })

  it('shelves the tiles by arc and veils the heading of a covered shelf', () => {
    book()

    const open = shelf(/East Blue Saga/u)

    expect(within(open).getByText('From episode 1')).toBeVisible()
    expect(within(open).getByText('2 characters')).toBeVisible()
    expect(within(open).getAllByRole('link')).toHaveLength(2)

    // The Alabasta shelf is covered with everyone on it: no arc name, no
    // link, no drawing, and one block that says how many and from when.
    const covered = shelf(/Arc under fog/u)

    expect(screen.queryByText(/Alabasta/u)).not.toBeInTheDocument()
    expect(within(covered).queryByRole('link')).not.toBeInTheDocument()
    expect(covered.querySelectorAll('path')).toHaveLength(0)
    expect(within(covered).getByText(ONE_AT_130)).toBeVisible()
    expect(covered).not.toHaveTextContent('Entry under fog')
  })

  it('anchors an open shelf by its arc, and a covered one not at all', () => {
    book()

    // A record's debut links its arc here (#1828). A covered shelf's id
    // would name the arc the fog hides.
    expect(shelf(/East Blue Saga/u)).toHaveAttribute('id', 'arc-east-blue')
    expect(shelf(/Arc under fog/u)).not.toHaveAttribute('id')
  })

  it('draws a shelf under fog past the next one as its head alone', () => {
    book({
      shelves: [eastBlue, alabasta, laterArc(300), laterArc(400, [nami])],
    })

    const [next, past, cameo] = screen.getAllByRole('region', {
      name: /Arc under fog/u,
    })

    // The next arc keeps its block of fog; the one past it says how many and
    // from when in its head, and draws nothing more.
    expect(within(next!).getByText(ONE_AT_130)).toBeVisible()
    expect(within(past!).getByText('2 characters')).toBeVisible()
    expect(within(past!).getByText('From episode 300')).toBeVisible()
    expect(within(past!).queryByRole('list')).not.toBeInTheDocument()
    // A shelf with an open character is drawn whole, its block of fog too.
    expect(within(cameo!).getByRole('link', { name: /Nami/u })).toBeVisible()
    expect(
      within(cameo!).getByText(
        '2 more entries later in the story · next at episode 400',
      ),
    ).toBeVisible()
  })

  it('starts the fog at the first shelf with nothing open when every heading is open', () => {
    book({ shelves: [eastBlue, season(11), season(21)] })

    expect(
      within(shelf(/Season 11/u)).getByText(
        '1 more entry later in the story · next at episode 11',
      ),
    ).toBeVisible()
    expect(
      within(shelf(/Season 21/u)).queryByRole('list'),
    ).not.toBeInTheDocument()
  })

  it('folds no shelf while every one has someone open', () => {
    const heading = record({
      id: 'later',
      kind: 'arc',
      name: 'Later',
      ...at(9),
    })
    const later = aShelf({
      arc: openSlot(heading),
      total: 2,
      open: [nami],
      covered: [coveredRecord(at(9))],
    })
    book({ shelves: [eastBlue, later] })

    expect(
      within(shelf(/Later/u)).getByText(
        '1 more entry later in the story · next at episode 9',
      ),
    ).toBeVisible()
  })

  it('keeps a folded shelf as its head alone while a query has a match', async () => {
    const user = userEvent.setup()
    book({ shelves: [eastBlue, alabasta, laterArc(300)] })

    await user.type(screen.getByRole('searchbox'), 'nami')

    const past = screen.getAllByRole('region', { name: /Arc under fog/u })[1]

    expect(within(past!).getByText('From episode 300')).toBeVisible()
    expect(within(past!).queryByRole('list')).not.toBeInTheDocument()
  })

  it('opens on the query the address holds, filtered', () => {
    book({ query: 'nami' })

    expect(screen.getByRole('searchbox')).toHaveValue('nami')
    expect(
      screen.getByRole('button', { name: 'Search characters. “nami”' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: /Luffy/u }),
    ).not.toBeInTheDocument()
  })

  it('pins the search in a control bar whose folded row reads the query', async () => {
    const user = userEvent.setup()
    book()

    expect(
      screen.getByRole('button', { name: 'Search characters. All characters' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(screen.getByRole('searchbox')).toHaveFocus()

    await user.type(screen.getByRole('searchbox'), 'nami')

    expect(
      screen.getByRole('button', { name: 'Search characters. “nami”' }),
    ).toBeInTheDocument()
  })

  it('mounts a shelf when it nears the viewport and leaves distant shelves light', async () => {
    const enter = observeShelves()
    book()

    const open = shelf(/East Blue Saga/u)
    const openList = within(open).getByRole('list')

    expect(
      openList.querySelectorAll(':scope > [aria-hidden="true"]'),
    ).toHaveLength(2)
    expect(within(open).queryByRole('link')).not.toBeInTheDocument()

    enter(openList)

    await expect(within(open).findAllByRole('link')).resolves.toHaveLength(2)
  })

  it('draws a shelf with nobody open as its block at once, with no tile to wait for', () => {
    observeShelves()
    book()

    const covered = shelf(/Arc under fog/u)

    expect(within(covered).queryByRole('list')).not.toBeInTheDocument()
    expect(within(covered).getByText(ONE_AT_130)).toBeVisible()
  })

  it('still mounts a shelf’s tiles near the viewport after a query that emptied it is cleared', async () => {
    const enter = observeShelves()
    const user = userEvent.setup()
    book({
      shelves: [{ ...eastBlue, total: 3, covered: [robinCovered] }, alabasta],
    })

    const open = shelf(/East Blue Saga/u)
    await user.type(screen.getByRole('searchbox'), 'zoro')

    // No open match: the list leaves, the shelf's block of fog stays.
    expect(within(open).queryByRole('list')).not.toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox'))
    enter(within(open).getByRole('list'))

    await expect(within(open).findAllByRole('link')).resolves.toHaveLength(2)
  })

  it('shows internal search results immediately in a distant shelf', async () => {
    observeShelves()
    const user = userEvent.setup()
    book()

    const open = shelf(/East Blue Saga/u)
    await user.type(screen.getByRole('searchbox'), 'nami')

    expect(within(open).getByRole('link', { name: /Nami/u })).toBeVisible()
    expect(
      within(open).queryByRole('link', { name: /Luffy/u }),
    ).not.toBeInTheDocument()
    expect(shelf(/Arc under fog/u)).toBeInTheDocument()
  })

  it('mounts all tiles immediately without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    book()

    expect(within(shelf(/East Blue Saga/u)).getAllByRole('link')).toHaveLength(
      2,
    )
    expect(within(shelf(/Arc under fog/u)).getByText(ONE_AT_130)).toBeVisible()
  })

  // Stacked tiles are as tall as their words, so Back needs them all (#2416).
  it('mounts all tiles immediately in large text on a phone', () => {
    observeShelves()
    const real = matchMedia
    vi.stubGlobal('matchMedia', (media: string) =>
      Object.assign(real(media), { matches: media === LARGE_PHONE }),
    )
    book()

    expect(within(shelf(/East Blue Saga/u)).getAllByRole('link')).toHaveLength(
      2,
    )
  })

  it('mounts all tiles when the text grows with the page open', () => {
    observeShelves()
    const query = Object.assign(matchMedia(LARGE_PHONE), { matches: false })
    vi.stubGlobal('matchMedia', () => query)
    book()
    const open = shelf(/East Blue Saga/u)

    expect(within(open).queryByRole('link')).not.toBeInTheDocument()

    act(() => {
      query.matches = true
      query.dispatchEvent(new Event('change'))
    })

    expect(within(open).getAllByRole('link')).toHaveLength(2)
  })

  it('wraps an arc’s name in large text, its count on a line of its own', () => {
    book()
    const name = within(shelf(/East Blue Saga/u)).getByRole('heading')
    const headRule = stylex.props(LARGE.head).className ?? ''
    const head = name.closest(`.${headRule.replaceAll(' ', '.')}`)

    expect(name).toHaveClass(stylex.props(LARGE.name).className ?? '')
    expect(head).toHaveTextContent('East Blue Saga')
  })

  it('keeps the covered arc’s slug out of the shelf’s own id', () => {
    book()

    // The heading id used to be built from the arc's id, so a covered shelf
    // carried the covered arc's slug in the markup.
    const covered = shelf(/Arc under fog/u)

    expect(covered.getAttribute('aria-labelledby')).not.toContain('alabasta')
  })

  it('keeps open chapter tiles and metadata when the covered shelf heading is revealed', async () => {
    const user = userEvent.setup()
    const peek = vi.fn<(handle: string) => Promise<CharacterView>>(
      peekTo(revealedArc),
    )
    chapterBook(peek)

    const section = shelf(/Arc under fog/u)
    const threshold = within(section).getByText('From chapter 100')
    const count = within(section).getByText('2 characters')
    const control = within(section).getByRole('button', {
      name: 'Under fog until chapter 100. Show anyway',
    })

    expect(within(section).getAllByRole('link')).toHaveLength(2)
    expect(threshold).toBeVisible()
    expect(count).toBeVisible()
    expect(count.parentElement).not.toContainElement(threshold)
    expect(control).toHaveTextContent('Show')
    expect(screen.queryByText('A later arc')).not.toBeInTheDocument()

    // A heading in a list asks first (#1376): the second press sends, and
    // the one call below is all the server hears.
    await user.click(control)
    await user.click(control)
    await settle()

    expect(section).toHaveAccessibleName('A later arc')
    expect(threshold).toBeVisible()
    expect(count).toBeVisible()
    expect(within(section).getAllByRole('link')).toHaveLength(2)
    expect(peek).toHaveBeenCalledExactlyOnceWith(chapterArc.handle)
  })

  it('keeps the covered chapter shelf intact after failure and lets the reader retry', async () => {
    const user = userEvent.setup()
    const peek = vi
      .fn<(handle: string) => Promise<CharacterView>>(peekTo(revealedArc))
      .mockRejectedValueOnce(new Error('peek failed'))
    chapterBook(peek)

    const section = shelf(/Arc under fog/u)
    const control = within(section).getByRole('button', {
      name: 'Under fog until chapter 100. Show anyway',
    })
    await user.click(control)
    await user.click(control)
    await settle()

    expect(control).toHaveAccessibleName('Could not load it. Try again.')
    expect(screen.queryByText('A later arc')).not.toBeInTheDocument()
    expect(within(section).getByText('From chapter 100')).toBeVisible()
    expect(within(section).getByText('2 characters')).toBeVisible()
    expect(within(section).getAllByRole('link')).toHaveLength(2)

    await user.click(control)
    await settle()

    expect(section).toHaveAccessibleName('A later arc')
    expect(within(section).getByText('From chapter 100')).toBeVisible()
    expect(within(section).getByText('2 characters')).toBeVisible()
    expect(peek).toHaveBeenNthCalledWith(2, chapterArc.handle)
    expect(peek).toHaveBeenCalledTimes(2)
  })

  it('filters the open characters as the reader types, and marks the match', async () => {
    const user = userEvent.setup()
    book()

    await user.type(screen.getByRole('searchbox'), 'nam')

    expect(screen.getAllByRole('link', { name: /Nami/u })).toHaveLength(2)
    expect(
      screen.queryByRole('link', { name: /Luffy/u }),
    ).not.toBeInTheDocument()

    for (const mark of screen.getAllByText('Nam')) {
      expect(mark.tagName).toBe('MARK')
    }
  })

  it('matches the other locale’s name without marking it', async () => {
    const user = userEvent.setup()
    book()

    await user.type(screen.getByRole('searchbox'), 'rufy')

    // An Italian reader who knows him as Rufy finds Luffy; the mark would
    // have to point at letters that are not on the card, so there is none.
    expect(
      screen.getAllByRole('link', { name: /Luffy/u }).length,
    ).toBeGreaterThan(0)
    expect(screen.queryByText('Ruf')).not.toBeInTheDocument()
  })

  it('never lets the fog answer a search', async () => {
    const user = userEvent.setup()
    book()

    await user.type(screen.getByRole('searchbox'), 'robin')

    // A covered character's name finds nothing, exactly as a name nobody
    // has would: the open results are empty, the crests and the shelves fold
    // away, and the page says so without confirming the name.
    const none = screen.getByText('No open characters match.')

    expect(none).toBeVisible()
    expect(screen.getByText('Showing 0 of 2 open characters')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Clear search' })).toBeVisible()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    // Folded, not unmounted, and the covered card is as it was.
    expect(screen.getByText('1 under fog')).not.toBeVisible()
    expect(screen.queryByText(/Robin/u)).not.toBeInTheDocument()
  })

  it('folds the same way for a name nobody has', async () => {
    const user = userEvent.setup()
    book()

    await user.type(screen.getByRole('searchbox'), 'zzz')

    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.getByText('No open characters match.')).toBeVisible()
    // The shelves' covered characters, counted; no bookmark here, so: set one.
    expect(
      screen.getByText(
        '1 under fog. Their names are hidden, so search does not find them. Set your bookmark to see them.',
      ),
    ).toBeVisible()
  })

  it('keeps the fog where it was while the query has a match', async () => {
    const user = userEvent.setup()
    book()

    await user.type(screen.getByRole('searchbox'), 'nami')

    expect(fogBand()).toHaveTextContent('1 under fog')
    expect(shelf(/Arc under fog/u)).toBeVisible()
    expect(
      screen.queryByText('No open characters match.'),
    ).not.toBeInTheDocument()
  })

  it('unfolds the crests and the shelves when the query is cleared', async () => {
    const user = userEvent.setup()
    book()

    const field = screen.getByRole('searchbox')
    await user.type(field, 'zzz')
    await user.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(field).toHaveValue('')
    expect(field).toHaveFocus()
    expect(
      screen.getByText('Showing 2 of 2 open characters', { selector: 'p' }),
    ).toBeVisible()
    expect(fogBand()).toBeVisible()
    expect(shelf(/East Blue Saga/u)).toBeVisible()
    expect(
      screen.queryByText('No open characters match.'),
    ).not.toBeInTheDocument()
  })

  it('does not fold while the shelves are still on their way', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <Grid
        featuredCovered={[robinCovered]}
        featuredOpen={[luffy, nami]}
        onRetry={vi.fn<() => void>()}
        peek={peekPending()}
        shelfCount={2}
        shelves={onTheirWay()}
      />,
    )

    await user.type(screen.getByRole('searchbox'), 'zzz')

    // The shelves hold every open character: until they land, nothing says
    // the query has no match.
    expect(fogBand()).toBeVisible()
    expect(
      screen.queryByText('No open characters match.'),
    ).not.toBeInTheDocument()
  })

  it('folds once the shelves it was waiting for land', async () => {
    const user = userEvent.setup()
    // Lands on cue, so the query is in before the shelves are.
    const landing = new EventTarget()
    const shelves = new Promise<ShelfView[]>((resolve) => {
      landing.addEventListener(
        'land',
        () => {
          resolve([eastBlue, alabasta])
        },
        { once: true },
      )
    })
    renderWithProviders(
      <Grid
        featuredCovered={[robinCovered]}
        featuredOpen={[luffy, nami]}
        onRetry={vi.fn<() => void>()}
        peek={peekPending()}
        shelfCount={2}
        // The page's own path: a promise, not an array.
        shelves={shelves}
      />,
    )

    await user.type(screen.getByRole('searchbox'), 'zzz')

    expect(
      screen.queryByText('No open characters match.'),
    ).not.toBeInTheDocument()

    landing.dispatchEvent(new Event('land'))
    await screen.findByText('No open characters match.')

    expect(screen.getByText('No open characters match.')).toBeVisible()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
  })

  it('announces the count once the typing has settled', async () => {
    const user = userEvent.setup()
    book()

    await user.type(screen.getByRole('searchbox'), 'na')

    const words = 'Showing 1 of 2 open characters'
    expect(screen.getByText(words)).toBeVisible()
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('Showing 2 of 2 open characters')
    await waitFor(() => {
      expect(status).toHaveTextContent(words)
    })
  })

  it('omits the fog explanation when every character is open', async () => {
    const user = userEvent.setup()
    book({ featuredCovered: [], shelves: [eastBlue] })
    await user.type(screen.getByRole('searchbox'), 'zzz')
    expect(screen.getByText('No open characters match.')).toBeVisible()
    expect(
      screen.queryByText(/Their names are hidden/u),
    ).not.toBeInTheDocument()
  })

  it('clears the search from the button beside the field', async () => {
    const user = userEvent.setup()
    book()

    const field = screen.getByRole('searchbox')

    // Hidden until there is something to clear, but its slot is reserved.
    expect(
      screen.queryByRole('button', { name: 'Clear search' }),
    ).not.toBeInTheDocument()

    await user.type(field, 'nami')
    await user.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(field).toHaveValue('')
    expect(screen.getAllByRole('link', { name: /Luffy/u })).toHaveLength(2)
  })

  // `null` is the served page and its first render in the browser, before
  // the browser has asked for the shelves (#776).
  it.each([
    { when: 'on their way', shelves: onTheirWay },
    { when: 'not asked for yet', shelves: (): null => null },
  ])(
    'reserves the shelves’ height, and stays usable, while they are $when',
    ({ shelves }) => {
      renderWithProviders(
        <Grid
          featuredCovered={[robinCovered]}
          featuredOpen={[luffy, nami]}
          onRetry={vi.fn<() => void>()}
          peek={peekPending()}
          shelfCount={2}
          shelves={shelves()}
        />,
      )

      // The search field and the crests are up before the shelves arrive.
      expect(screen.getByRole('searchbox')).toBeInTheDocument()
      expect(screen.getAllByRole('link', { name: /Nami/u })).toHaveLength(1)
      expect(
        screen.queryByRole('region', { name: /East Blue/u }),
      ).not.toBeInTheDocument()
    },
  )

  it('says the shelves failed, keeps the crests and the search, and asks again', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn<() => void>()
    renderWithProviders(
      <Grid
        featuredCovered={[robinCovered]}
        featuredOpen={[luffy, nami]}
        onRetry={onRetry}
        peek={peekPending()}
        shelfCount={2}
        shelves="failed"
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Loading failed')
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Nami/u })).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Try again' }))

    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('says so when nothing is under fog', () => {
    book({ featuredCovered: [], shelves: [eastBlue] })

    expect(
      screen.getByText('Nothing is under fog. You can see every character.'),
    ).toBeInTheDocument()
  })

  it('speaks the active locale', () => {
    book({
      featuredOpen: [],
      featuredCovered: [robinCovered, coveredRecord(), coveredRecord()],
      locale: 'it',
    })

    expect(screen.getByLabelText('Cerca un personaggio')).toBeInTheDocument()
    expect(screen.getByText('3 nella nebbia')).toBeInTheDocument()
  })

  it('reports as many open entries as it draws', async () => {
    book()
    await settle()

    expect(openEntryLinks('characters')).toBeGreaterThan(0)
    expect(readOpenEntries()).toBe(openEntryLinks('characters'))
  })
})
