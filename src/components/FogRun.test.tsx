import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { GAME_OF_THRONES_SERIES } from '~/lib/progress/series'
import type { Gated } from '~/lib/progress/spoiler'
import { renderWithProviders } from '~/test/providers'

import { FogRun } from './FogRun'

/** An entry that opens at chapter `chapter` and at episode `episode`. */
function gated(chapter: number, episode: number): Gated {
  return { revealedAtChapter: chapter, revealedAtEpisode: episode }
}

const THRONES = { path: '/game-of-thrones/en', series: GAME_OF_THRONES_SERIES }

describe('FogRun', () => {
  it('prints a chapter reader’s run in chapters, not episodes', () => {
    renderWithProviders(<FogRun covered={[gated(218, 130), gated(9, 5)]} />, {
      bookmark: { chapter: 1, mode: 'chapter' },
    })

    expect(
      screen.getByText(
        '2 more entries later in the story · next at chapters 9, 218',
      ),
    ).toBeInTheDocument()
  })

  it('prints a Game of Thrones season reader’s run as episode codes', () => {
    // Episode 12 is the second of season 2: season 1 has ten.
    renderWithProviders(<FogRun covered={[gated(80, 12)]} />, {
      ...THRONES,
      bookmark: { episode: 1, mode: 'season', season: 1 },
    })

    expect(
      screen.getByText('1 more entry later in the story · next at S02E02'),
    ).toBeInTheDocument()
  })

  it('prints a Game of Thrones book reader’s run as book and chapter', () => {
    // Chapter 74 is the first of book 2.
    renderWithProviders(<FogRun covered={[gated(74, 12)]} />, {
      ...THRONES,
      bookmark: { chapter: 1, mode: 'chapter' },
    })

    expect(
      screen.getByText(
        '1 more entry later in the story · next at book 2, chapter 1',
      ),
    ).toBeInTheDocument()
  })
})
