import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import { GAME_OF_THRONES_SERIES, ONE_PIECE_SERIES } from '~/lib/progress/series'
import { record } from '~/test/fixtures'
import { renderUnderSeries, renderWithProviders } from '~/test/providers'
import { settleDelay } from '~/test/settle'

import { HomeFold } from './HomeFold'

const saga = { ...record({ name: 'East Blue' }), summary: 'Where it starts.' }

describe('HomeFold', () => {
  it('shows the drawing and the words at once and settles only the control', () => {
    renderWithProviders(
      <HomeFold
        band={2}
        point={{ mode: 'episode', episode: 650 }}
        saga={saga}
      />,
    )

    const fold = screen.getByRole('region', { name: 'East Blue' })
    const settling = [...fold.querySelectorAll('*')]
      .map((band) => settleDelay(band))
      .filter((delay) => delay !== null)

    expect(settleDelay(fold)).toBeNull()
    expect(settling).toStrictEqual(['140ms'])
  })

  it.each<[NonNullable<Bookmark>, string]>([
    [{ mode: 'episode', episode: 650 }, 'Episode 650'],
    [{ mode: 'chapter', chapter: 1044 }, 'Chapter 1044'],
    [{ mode: 'season', season: 2, episode: 3 }, 'Season 2 · episode 3'],
  ])('states the reader point for %o in its own unit', (bookmark, point) => {
    renderWithProviders(
      <HomeFold
        band={0}
        point={bookmark}
        saga={saga}
      />,
    )

    expect(screen.getByText(point)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: 'East Blue' }),
    ).toBeInTheDocument()
  })

  // #2003: the fold links the arc's own page, in the series' words, for
  // every reader who gets arc pages.
  it.each([
    {
      series: ONE_PIECE_SERIES,
      locale: 'en',
      point: { mode: 'chapter', chapter: 400 },
      id: 'enies-lobby-arc',
      label: 'Arc page',
    },
    {
      series: ONE_PIECE_SERIES,
      locale: 'it',
      point: { mode: 'episode', episode: 300 },
      id: 'enies-lobby-arc',
      label: 'Pagina della saga',
    },
    {
      series: GAME_OF_THRONES_SERIES,
      locale: 'en',
      point: { mode: 'season', season: 3, episode: 5 },
      id: 'season-3',
      label: 'Season page',
    },
  ] as const)(
    'links $id as "$label"',
    async ({ series, locale, point, id, label }) => {
      await renderUnderSeries(
        <HomeFold
          band={0}
          point={point}
          saga={{ ...saga, id }}
        />,
        { bookmark: point, locale, path: `/${series.slug}/${locale}`, series },
      )

      expect(screen.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        `/${series.slug}/${locale}/arcs/${id}`,
      )
    },
  )

  it('links no season page for a reader of the books', async () => {
    const point = { mode: 'chapter', chapter: 100 } as const
    await renderUnderSeries(
      <HomeFold
        band={0}
        point={point}
        saga={{ ...saga, id: 'season-2' }}
      />,
      {
        bookmark: point,
        path: '/game-of-thrones/en',
        series: GAME_OF_THRONES_SERIES,
      },
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'East Blue' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
