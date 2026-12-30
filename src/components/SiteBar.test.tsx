import { screen, within } from '@testing-library/react'
import { type ReactElement, useMemo } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { BookmarkContext, useBookmark } from '~/lib/progress/BookmarkContext'
import {
  GAME_OF_THRONES_SERIES,
  HUNTER_X_HUNTER_SERIES,
  ONE_PIECE_BOOKMARK,
  ONE_PIECE_SERIES,
  type Series,
} from '~/lib/progress/series'
import { ep, renderUnderSeries, renderWithProviders } from '~/test/providers'

import { SiteBar } from './SiteBar'

// The switch is a routed select with its own test; here it only has to be
// there.
function LocaleSwitch(): ReactElement {
  return <select aria-label="Language" />
}

vi.mock(import('~/components/LocaleSwitch'), () => ({ LocaleSwitch }))

const OTHER_SERIES = { ...ONE_PIECE_BOOKMARK, slug: 'other-series' }

/** The classes of a series' page links and of the box they stand in. */
async function navStyles(series: Series): Promise<(null | string)[]> {
  const { unmount } = await renderUnderSeries(<SiteBar />, {
    path: `/${series.slug}/it`,
    locale: 'it',
    series,
  })
  const box = screen.getByRole('navigation', { name: 'Pagine' })
  const names = [box, ...within(box).getAllByRole('link')].map((element) =>
    element.getAttribute('class'),
  )
  unmount()
  return names
}

function OtherSeriesBar(): ReactElement {
  const bookmark = useBookmark()
  const value = useMemo(
    () => ({ ...bookmark, series: OTHER_SERIES }),
    [bookmark],
  )
  return (
    <BookmarkContext value={value}>
      <SiteBar />
    </BookmarkContext>
  )
}

/** One Piece, its two names apart, to show which language is read. */
const NAMED_APART: Series = {
  ...ONE_PIECE_SERIES,
  name: { en: 'One Piece', it: 'One Piece (it)' },
}

/** The bar's row at 320px: from x 52 to the edge, the current page cut by it. */
function laidOutAt320(this: HTMLElement): DOMRect {
  return DOMRect.fromRect(
    this.matches('[aria-current="page"]') ?
      { width: 84, x: 250 }
    : { width: 268, x: 52 },
  )
}

describe('SiteBar', () => {
  it('carries the wordmark, six page links, the bookmark and the language control, and nothing else', () => {
    renderWithProviders(<SiteBar />)

    const banner = screen.getByRole('banner')

    expect(
      within(banner).getByRole('link', { name: 'Zero Spoiler. All series' }),
    ).toHaveAttribute('href', '/en')
    // No route has described the series here, so its name falls back to the
    // slug; `names the series` covers the described name.
    expect(
      within(banner).getByRole('link', { name: 'one-piece' }),
    ).toHaveAttribute('href', '/one-piece/en')
    expect(
      within(banner).getByRole('navigation', { name: 'Pages' }),
    ).toBeInTheDocument()
    expect(
      within(banner).getByRole('link', { name: 'Characters' }),
    ).toHaveAttribute('href', '/one-piece/en/characters')
    expect(
      within(banner).getByRole('link', { name: 'Places' }),
    ).toHaveAttribute('href', '/one-piece/en/places')
    expect(
      within(banner).getByRole('link', { name: 'Fruits' }),
    ).toHaveAttribute('href', '/one-piece/en/fruits')
    expect(within(banner).getByRole('link', { name: 'Ranks' })).toHaveAttribute(
      'href',
      '/one-piece/en/ranks',
    )
    expect(
      within(banner).getByRole('combobox', { name: 'Language' }),
    ).toBeInTheDocument()
    expect(
      within(banner).getByRole('button', { name: 'Set episode' }),
    ).toHaveAttribute('aria-haspopup', 'dialog')
    // The bar paints the empty slot; the words stay the button's name.
    expect(
      within(banner).getByRole('button', { name: 'Set episode' }),
    ).toHaveTextContent('EP ?')
    // No link row filling the middle: the space is the design.
    expect(within(banner).getAllByRole('link')).toHaveLength(8)
    expect(within(banner).getAllByRole('button')).toHaveLength(1)
  })

  it('shows the bookmark as one mark, in the unit the reader counts in', () => {
    const { unmount } = renderWithProviders(<SiteBar />, { bookmark: ep(650) })

    expect(
      screen.getByRole('button', { name: 'Change bookmark (EP 650)' }),
    ).toHaveTextContent('EP 650')

    unmount()

    const view = renderWithProviders(<SiteBar />, {
      bookmark: { mode: 'season', season: 2, episode: 3 },
    })

    expect(screen.getByRole('button')).toHaveTextContent('S02E03')

    view.unmount()

    renderWithProviders(<SiteBar />, {
      bookmark: { mode: 'chapter', chapter: 1044 },
    })

    expect(screen.getByRole('button')).toHaveTextContent('CH 1044')
  })

  it('marks the characters link as the current page when the reader is on it', () => {
    renderWithProviders(<SiteBar />, { path: '/one-piece/en/characters' })

    expect(screen.getByRole('link', { name: 'Characters' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  describe('where its pages do not all fit', () => {
    afterEach(() => {
      vi.restoreAllMocks()
      // Defined here, so delete rather than restore.
      Reflect.deleteProperty(HTMLElement.prototype, 'scrollBy')
    })

    it('scrolls its pages until the current one is whole', () => {
      // jsdom lays nothing out and has no `scrollBy`.
      const scrollBy = vi.fn<(options: ScrollToOptions) => void>()
      Object.defineProperty(HTMLElement.prototype, 'scrollBy', {
        configurable: true,
        value: scrollBy,
      })
      vi.spyOn(
        HTMLElement.prototype,
        'getBoundingClientRect',
      ).mockImplementation(laidOutAt320)

      renderWithProviders(<SiteBar />, { path: '/one-piece/en/places' })

      expect(scrollBy).toHaveBeenCalledWith({ left: 14 })
      expect(scrollBy.mock.contexts).toContain(screen.getByRole('navigation'))
    })
  })

  it('marks the places link as the current page when the reader is on it', () => {
    renderWithProviders(<SiteBar />, { path: '/one-piece/en/places' })

    expect(screen.getByRole('link', { name: 'Places' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(
      screen.getByRole('link', { name: 'Characters' }),
    ).not.toHaveAttribute('aria-current')
  })

  it('marks the fruits link as the current page when the reader is on it', () => {
    renderWithProviders(<SiteBar />, { path: '/one-piece/en/fruits' })

    expect(screen.getByRole('link', { name: 'Fruits' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'Places' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('does not mark any page link on the landing', () => {
    renderWithProviders(<SiteBar />, { path: '/one-piece/en' })

    expect(
      screen.getByRole('link', { name: 'Characters' }),
    ).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('link', { name: 'Places' })).not.toHaveAttribute(
      'aria-current',
    )
    expect(screen.getByRole('link', { name: 'Fruits' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('links in the active locale', () => {
    renderWithProviders(<SiteBar />, { locale: 'it' })

    expect(screen.getByRole('link', { name: 'Personaggi' })).toHaveAttribute(
      'href',
      '/one-piece/it/characters',
    )
    expect(screen.getByRole('link', { name: 'Luoghi' })).toHaveAttribute(
      'href',
      '/one-piece/it/places',
    )
    expect(screen.getByRole('link', { name: 'Frutti' })).toHaveAttribute(
      'href',
      '/one-piece/it/fruits',
    )
    expect(
      screen.getByRole('button', { name: 'Imposta episodio' }),
    ).toBeInTheDocument()
  })

  it.each(['/en', '/en/legal'])(
    'keeps %s free of series navigation and bookmark controls',
    (path) => {
      renderWithProviders(<SiteBar />, { path })

      expect(
        screen.getByRole('link', { name: 'Zero Spoiler. All series' }),
      ).toHaveAttribute('href', '/en')
      // The wordmark is the only link: no series to go back to.
      expect(screen.getAllByRole('link')).toHaveLength(1)
      expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
      expect(screen.queryByRole('button')).not.toBeInTheDocument()
      expect(
        screen.getByRole('combobox', { name: 'Language' }),
      ).toBeInTheDocument()
    },
  )

  it('marks the wordmark as the current page on the hub only', () => {
    const { unmount } = renderWithProviders(<SiteBar />, { path: '/en' })

    expect(
      screen.getByRole('link', { name: 'Zero Spoiler. All series' }),
    ).toHaveAttribute('aria-current', 'page')

    unmount()
    renderWithProviders(<SiteBar />, { path: '/en/legal' })

    expect(
      screen.getByRole('link', { name: 'Zero Spoiler. All series' }),
    ).not.toHaveAttribute('aria-current')
  })

  it('takes content link parameters from the selected series', () => {
    renderWithProviders(<OtherSeriesBar />)

    expect(
      screen.getByRole('link', { name: 'Zero Spoiler. All series' }),
    ).toHaveAttribute('href', '/en')
    expect(screen.getByRole('link', { name: 'other-series' })).toHaveAttribute(
      'href',
      '/other-series/en',
    )
    expect(screen.getByRole('link', { name: 'Characters' })).toHaveAttribute(
      'href',
      '/other-series/en/characters',
    )
    expect(screen.getByRole('link', { name: 'Fruits' })).toHaveAttribute(
      'href',
      '/other-series/en/fruits',
    )
  })

  it.each([
    ['en', 'Zero Spoiler. All series', 'OP One Piece'],
    ['it', 'Zero Spoiler. Tutte le serie', 'OP One Piece (it)'],
  ] as const)(
    'names the hub and the series apart, in %s',
    async (locale, wordmark, name) => {
      await renderUnderSeries(<SiteBar />, {
        path: `/one-piece/${locale}/characters`,
        locale,
        series: NAMED_APART,
      })

      const banner = screen.getByRole('banner')

      expect(
        within(banner).getByRole('link', { name: wordmark }),
      ).toHaveAttribute('href', `/${locale}`)
      expect(within(banner).getByRole('link', { name })).toHaveAttribute(
        'href',
        `/one-piece/${locale}`,
      )
      // Tab order is document order: wordmark, series, then its pages.
      expect(
        within(banner)
          .getAllByRole('link')
          .slice(0, 3)
          .map((link) => link.getAttribute('href')),
      ).toStrictEqual([
        `/${locale}`,
        `/one-piece/${locale}`,
        `/one-piece/${locale}/characters`,
      ])
      // Not the series' home, so the name is a way back, not the current page.
      expect(within(banner).getByRole('link', { name })).not.toHaveAttribute(
        'aria-current',
      )
    },
  )

  it.each([
    {
      series: ONE_PIECE_SERIES,
      pages: ['Characters', 'Places', 'Arcs', 'Factions', 'Fruits', 'Ranks'],
    },
    {
      series: HUNTER_X_HUNTER_SERIES,
      pages: ['Characters', 'Places', 'Arcs', 'Factions', 'Abilities', 'Ranks'],
    },
  ])(
    'links only the pages $series.slug declares',
    async ({ series, pages }) => {
      await renderUnderSeries(<SiteBar />, {
        path: `/${series.slug}/en`,
        series,
      })

      expect(
        within(screen.getByRole('navigation', { name: 'Pages' }))
          .getAllByRole('link')
          .map((link) => [link.textContent, link.getAttribute('href')]),
      ).toStrictEqual(
        pages.map((page) => [page, `/${series.slug}/en/${page.toLowerCase()}`]),
      )
    },
  )

  // Six pages at a five-page bar's spacing cut "HxH" off at 900px (#2022).
  it.each([ONE_PIECE_SERIES, HUNTER_X_HUNTER_SERIES])(
    'sets six pages closer together than five ($slug)',
    async (series) => {
      const [fiveBox, fiveLink] = await navStyles({
        ...series,
        features: { ...series.features, factionPages: false },
      })
      const [sixBox, sixLink] = await navStyles(series)

      expect(sixBox).not.toBe(fiveBox)
      expect(sixLink).not.toBe(fiveLink)
    },
  )

  // Owner, 2026-12-14 (#2003): Game of Thrones' seasons are the show's, so
  // a reader of the books has no seasons link; every other reader has it.
  it.each([
    { bookmark: null, seasons: true },
    { bookmark: ep(25), seasons: true },
    { bookmark: { mode: 'season', season: 3, episode: 5 }, seasons: true },
    { bookmark: { mode: 'chapter', chapter: 100 }, seasons: false },
  ] as const)(
    "links Game of Thrones' seasons at $bookmark.mode: $seasons",
    async ({ bookmark, seasons }) => {
      await renderUnderSeries(<SiteBar />, {
        bookmark,
        path: '/game-of-thrones/it/characters',
        locale: 'it',
        series: GAME_OF_THRONES_SERIES,
      })

      expect(
        within(screen.getByRole('navigation', { name: 'Pagine' }))
          .getAllByRole('link')
          .map((link) => [link.textContent, link.getAttribute('href')]),
      ).toStrictEqual([
        ['Personaggi', '/game-of-thrones/it/characters'],
        ['Luoghi', '/game-of-thrones/it/places'],
        ...(seasons ? [['Stagioni', '/game-of-thrones/it/arcs']] : []),
        // Both media read the factions (#2032).
        ['Fazioni', '/game-of-thrones/it/factions'],
        // The ranks page, in both media (#2505).
        ['Cariche', '/game-of-thrones/it/ranks'],
      ])
    },
  )

  it('keeps the arcs link for a One Piece manga reader, current on an arc page', async () => {
    await renderUnderSeries(<SiteBar />, {
      bookmark: { mode: 'chapter', chapter: 400 },
      path: '/one-piece/it/arcs/enies-lobby-arc',
      locale: 'it',
      series: ONE_PIECE_SERIES,
    })

    expect(screen.getByRole('link', { name: 'Saghe' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  // Owner, 2026-11-21 (#1442): the bar prints the short name at every
  // width, and the full name follows it, read and not shown.
  it.each([
    { series: ONE_PIECE_SERIES, locale: 'en', short: 'OP', full: 'One Piece' },
    {
      series: HUNTER_X_HUNTER_SERIES,
      locale: 'it',
      short: 'HxH',
      full: 'Hunter x Hunter',
    },
    {
      series: GAME_OF_THRONES_SERIES,
      locale: 'it',
      short: 'GoT',
      full: 'Il Trono di Spade',
    },
  ] as const)(
    'prints $short and names its link with it, then $full',
    async ({ series, locale, short, full }) => {
      await renderUnderSeries(<SiteBar />, {
        path: `/${series.slug}/${locale}/characters`,
        locale,
        series,
      })

      const link = within(screen.getByRole('banner')).getByRole('link', {
        name: `${short} ${full}`,
      })

      expect(link.firstElementChild).toHaveTextContent(short)
      expect(link).toHaveAttribute('href', `/${series.slug}/${locale}`)
    },
  )

  it('marks the series name as the current page on the series home', async () => {
    await renderUnderSeries(<SiteBar />, {
      path: '/one-piece/en',
      series: NAMED_APART,
    })

    expect(screen.getByRole('link', { name: 'OP One Piece' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })
})
