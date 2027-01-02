import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, describe, expect, it } from 'vitest'

import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import {
  GAME_OF_THRONES_SERIES,
  HUNTER_X_HUNTER_SERIES,
  ONE_PIECE_SERIES,
  type Series,
} from '~/lib/progress/series'
import { record } from '~/test/fixtures'
import { renderUnderSeries } from '~/test/providers'

import { BookmarkDialog } from './BookmarkDialog'
import { preloadBookmarkForm } from './bookmarkFormLoader'
import { HomeFold } from './HomeFold'

// The words, pinned here rather than read from the dictionaries (#2662).
const NOTE: Record<Locale, string> = {
  en: 'You have reached the end of the show.',
  it: 'Hai raggiunto la fine della serie.',
}
// The note within the dialog's description, after the lede.
const IN_DESCRIPTION: Record<Locale, RegExp> = {
  en: /\. You have reached the end of the show\.$/u,
  it: /\. Hai raggiunto la fine della serie\.$/u,
}
const ANY_NOTE =
  /^(?:You have reached the end of the show\.|Hai raggiunto la fine della serie\.)$/u

// Game of Thrones' last episode: season 8, episode 6, the 73rd of the show.
const LAST = 73

const saga = { ...record({ name: 'Season 8' }), summary: 'The last season.' }

interface Case {
  bookmark: Bookmark
  locale: Locale
  series: Series
}

/** A case of the home, which always has a bookmark. */
interface FoldCase extends Case {
  bookmark: NonNullable<Bookmark>
}

/** The home's fold under `series`, at `bookmark`. */
async function foldAt({
  bookmark,
  locale,
  series,
}: FoldCase): Promise<HTMLElement> {
  await renderUnderSeries(
    <HomeFold
      band={0}
      point={bookmark}
      saga={saga}
    />,
    { bookmark, locale, path: `/${series.slug}/${locale}`, series },
  )
  return screen.getByRole('region', { name: 'Season 8' })
}

/** The bookmark dialog under `series`, at `bookmark`. */
async function dialogAt({
  bookmark,
  locale,
  series,
}: Case): Promise<HTMLElement> {
  await renderUnderSeries(<BookmarkDialog onClose={() => undefined} />, {
    bookmark,
    locale,
    path: `/${series.slug}/${locale}`,
    series,
  })
  return screen.findByRole('dialog')
}

describe('the note at the end of the show', () => {
  // The dialog fetches its form on demand. Fetched once here, so the first
  // test does not spend its wait on transforming the module.
  beforeAll(async () => {
    await preloadBookmarkForm()
  })

  const shown = [
    { bookmark: { mode: 'episode', episode: LAST }, locale: 'en' },
    { bookmark: { mode: 'episode', episode: LAST }, locale: 'it' },
    // The same episode, counted by season.
    { bookmark: { mode: 'season', season: 8, episode: 6 }, locale: 'en' },
  ] as const

  it.each(shown)(
    'is on the home at $bookmark.mode $bookmark.episode in $locale',
    async ({ bookmark, locale }) => {
      const fold = await foldAt({
        bookmark,
        locale,
        series: GAME_OF_THRONES_SERIES,
      })

      expect(within(fold).getByText(NOTE[locale])).toBeInTheDocument()
    },
  )

  it.each(shown)(
    'is in the bookmark dialog at $bookmark.mode $bookmark.episode in $locale',
    async ({ bookmark, locale }) => {
      const dialog = await dialogAt({
        bookmark,
        locale,
        series: GAME_OF_THRONES_SERIES,
      })

      expect(within(dialog).getByText(NOTE[locale])).toBeInTheDocument()
    },
  )

  const absent: (FoldCase & { why: string })[] = [
    {
      why: 'one episode before the end',
      bookmark: { mode: 'episode', episode: LAST - 1 },
      locale: 'en',
      series: GAME_OF_THRONES_SERIES,
    },
    {
      why: 'the season before the last episode',
      bookmark: { mode: 'season', season: 8, episode: 5 },
      locale: 'it',
      series: GAME_OF_THRONES_SERIES,
    },
    // The books are not finished.
    {
      why: 'the last chapter of the books',
      bookmark: { mode: 'chapter', chapter: 344 },
      locale: 'en',
      series: GAME_OF_THRONES_SERIES,
    },
    {
      why: 'chapter 73, the number of the last episode',
      bookmark: { mode: 'chapter', chapter: LAST },
      locale: 'it',
      series: GAME_OF_THRONES_SERIES,
    },
    // Hunter x Hunter's 2011 anime is finished too, and says nothing.
    {
      why: 'the last episode of another finished show',
      bookmark: { mode: 'episode', episode: 148 },
      locale: 'en',
      series: HUNTER_X_HUNTER_SERIES,
    },
    {
      why: 'episode 73 of another series',
      bookmark: { mode: 'episode', episode: LAST },
      locale: 'en',
      series: ONE_PIECE_SERIES,
    },
  ]

  it.each(absent)(
    'is not on the home at $why ($series.slug)',
    async (options) => {
      const fold = await foldAt(options)

      expect(within(fold).queryByText(ANY_NOTE)).not.toBeInTheDocument()
    },
  )

  it.each([
    ...absent,
    {
      why: 'no bookmark',
      bookmark: null,
      locale: 'en',
      series: GAME_OF_THRONES_SERIES,
    } as const,
  ])(
    'is not in the bookmark dialog at $why ($series.slug)',
    async (options) => {
      const dialog = await dialogAt(options)

      expect(within(dialog).queryByText(ANY_NOTE)).not.toBeInTheDocument()
    },
  )

  // The note is part of what the dialog says about itself (review, #2673).
  it.each(['en', 'it'] as const)(
    'is in the dialog’s description at 73 in %s',
    async (locale) => {
      const dialog = await dialogAt({
        bookmark: { mode: 'episode', episode: LAST },
        locale,
        series: GAME_OF_THRONES_SERIES,
      })

      expect(dialog).toHaveAccessibleDescription(IN_DESCRIPTION[locale])
    },
  )

  // The dialog speaks of the saved bookmark, not the draft being typed.
  it('stays away while 73 is only typed over a saved 72', async () => {
    const user = userEvent.setup()
    const dialog = await dialogAt({
      bookmark: { mode: 'episode', episode: LAST - 1 },
      locale: 'en',
      series: GAME_OF_THRONES_SERIES,
    })
    const field = await within(dialog).findByLabelText(
      'Last episode you watched',
    )
    await user.clear(field)
    await user.type(field, String(LAST))

    expect(field).toHaveValue(String(LAST))
    expect(within(dialog).queryByText(ANY_NOTE)).not.toBeInTheDocument()
  })

  // The QR code view draws its own head, and the note goes with the form's.
  it('goes with the form when "More devices?" swaps it out', async () => {
    const user = userEvent.setup()
    const dialog = await dialogAt({
      bookmark: { mode: 'episode', episode: LAST },
      locale: 'en',
      series: GAME_OF_THRONES_SERIES,
    })
    expect(within(dialog).getByText(NOTE.en)).toBeInTheDocument()

    await user.click(
      await within(dialog).findByRole('button', { name: 'More devices?' }),
    )

    expect(within(dialog).queryByText(ANY_NOTE)).not.toBeInTheDocument()
  })
})
