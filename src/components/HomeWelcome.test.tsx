import { screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import {
  GAME_OF_THRONES_SERIES,
  HUNTER_X_HUNTER_SERIES,
  ONE_PIECE_SERIES,
} from '~/lib/progress/series'
import { dismissWelcome, markWelcome } from '~/lib/progress/welcome'
import { renderUnderSeries } from '~/test/providers'

import { HomeWelcome } from './HomeWelcome'

describe('HomeWelcome', () => {
  afterEach(() => {
    dismissWelcome()
  })

  it.each([
    {
      series: ONE_PIECE_SERIES,
      pages: [
        'characters',
        'places',
        'arcs',
        'factions',
        'fruits',
        'ranks',
        'filler',
      ],
    },
    {
      series: HUNTER_X_HUNTER_SERIES,
      pages: ['characters', 'places', 'arcs', 'factions', 'abilities', 'ranks'],
    },
  ])(
    'points only to the pages $series.slug declares',
    async ({ series, pages }) => {
      markWelcome()
      await renderUnderSeries(<HomeWelcome />, {
        path: `/${series.slug}/en`,
        series,
      })

      expect(
        screen.getAllByRole('link').map((link) => link.getAttribute('href')),
      ).toStrictEqual(pages.map((page) => `/${series.slug}/en/${page}`))
    },
  )

  // A reader of Game of Thrones' books has no season pages (#2003).
  it.each([
    { bookmark: { mode: 'episode', episode: 25 }, seasons: true },
    { bookmark: { mode: 'chapter', chapter: 100 }, seasons: false },
  ] as const)(
    'points to the seasons at $bookmark.mode: $seasons',
    async ({ bookmark, seasons }) => {
      markWelcome()
      await renderUnderSeries(<HomeWelcome />, {
        bookmark,
        path: '/game-of-thrones/en',
        series: GAME_OF_THRONES_SERIES,
      })

      expect(
        screen.getAllByRole('link').map((link) => link.getAttribute('href')),
      ).toStrictEqual([
        '/game-of-thrones/en/characters',
        '/game-of-thrones/en/places',
        ...(seasons ? ['/game-of-thrones/en/arcs'] : []),
        // Both media read the factions (#2032).
        '/game-of-thrones/en/factions',
        // The ranks page, in both media (#2505).
        '/game-of-thrones/en/ranks',
      ])
    },
  )
})
