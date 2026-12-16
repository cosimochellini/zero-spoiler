import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import {
  GAME_OF_THRONES_SERIES,
  ONE_PIECE_SERIES,
  type Series,
} from '~/lib/progress/series'
import { renderUnderSeries } from '~/test/providers'

import { DebutBand } from './-debut'

/** An open record whose debut names `arc`, and nothing else. */
function detailOf(arc: string): Parameters<typeof DebutBand>[0]['detail'] {
  return {
    debut: {
      arc: { id: arc, name: 'The arc', summary: 'Where it starts.' },
      also: [],
      more: 0,
      places: [],
      seats: [],
    },
    slot: {
      open: true,
      record: { revealedAtChapter: 1, revealedAtEpisode: 1 },
    },
  }
}

// #2003: the debut's arc goes to its own page, or to its shelf for a reader
// with no arc pages (Game of Thrones' books, whose seasons are the show's).
describe('DebutBand', () => {
  it.each<{ arc: string; bookmark: Bookmark; href: string; series: Series }>([
    {
      series: ONE_PIECE_SERIES,
      bookmark: { mode: 'chapter', chapter: 400 },
      arc: 'enies-lobby-arc',
      href: '/one-piece/en/arcs/enies-lobby-arc',
    },
    {
      series: GAME_OF_THRONES_SERIES,
      bookmark: null,
      arc: 'season-2',
      href: '/game-of-thrones/en/arcs/season-2',
    },
    {
      series: GAME_OF_THRONES_SERIES,
      bookmark: { mode: 'season', season: 2, episode: 3 },
      arc: 'season-2',
      href: '/game-of-thrones/en/arcs/season-2',
    },
    {
      series: GAME_OF_THRONES_SERIES,
      bookmark: { mode: 'chapter', chapter: 100 },
      arc: 'season-2',
      href: '/game-of-thrones/en/characters#arc-season-2',
    },
  ])('links $arc at $bookmark.mode to $href', async (row) => {
    await renderUnderSeries(
      <DebutBand
        band={0}
        detail={detailOf(row.arc)}
      />,
      {
        bookmark: row.bookmark,
        path: `/${row.series.slug}/en/characters/x`,
        series: row.series,
      },
    )

    expect(screen.getByRole('link', { name: 'The arc' })).toHaveAttribute(
      'href',
      row.href,
    )
  })
})
