import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { HUNTER_X_HUNTER_SERIES } from '~/lib/progress/series'
import type { ArcBands as Bands } from '~/lib/view/arcs'
import { at, character, coveredRecord, record, story } from '~/test/fixtures'
import { renderUnderSeries, renderWithProviders } from '~/test/providers'

import { ArcBands } from './ArcBands'
import type { LoadRest } from './CharacterChronicle'

/** Bands with nothing in them but what a test gives. */
function bands(over: Partial<Bands> = {}): Bands {
  return {
    covered: [],
    debuts: [],
    places: [],
    powers: [],
    stories: { entries: [], rest: 0 },
    ...over,
  }
}

describe('ArcBands', () => {
  it('heads each band with its count, and says one entry in the singular', () => {
    renderWithProviders(
      <ArcBands
        bands={bands({
          debuts: [
            character({ id: 'jabra', name: 'Jabra' }),
            character({ id: 'kumadori', name: 'Kumadori' }),
          ],
          places: [
            record({ id: 'enies-lobby', kind: 'place', name: 'Enies Lobby' }),
          ],
        })}
      />,
    )

    expect(
      screen.getByRole('heading', { name: '2 First appearances' }),
    ).toBeVisible()
    expect(screen.getByRole('heading', { name: '1 Place' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Enies Lobby' })).toHaveAttribute(
      'href',
      '/one-piece/en/places/enies-lobby',
    )
  })

  it('draws no band with nothing open, and every covered entry as one block', () => {
    renderWithProviders(
      <ArcBands
        bands={bands({
          covered: [
            coveredRecord({ ...at(275) }),
            coveredRecord({ kind: 'fruit', ...at(285) }),
          ],
        })}
      />,
      { bookmark: { episode: 270, mode: 'episode' } },
    )

    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(
      screen.getByText(
        '2 more entries later in the story · next at episodes 275, 285',
      ),
    ).toBeVisible()
  })

  it('titles Hunter x Hunter’s powers as Nen abilities', async () => {
    await renderUnderSeries(
      <ArcBands
        bands={bands({
          powers: [
            record({
              id: 'battle-waltz',
              kind: 'ability',
              name: 'Battle Waltz',
            }),
            record({ id: 'tornado-top', kind: 'ability', name: 'Tornado Top' }),
          ],
        })}
      />,
      { path: '/hunter-x-hunter/en/arcs', series: HUNTER_X_HUNTER_SERIES },
    )

    await expect(
      screen.findByRole('heading', { name: '2 Nen abilities' }),
    ).resolves.toBeVisible()
  })

  it('heads the stories with their count, each with whose chronicles tell it', () => {
    renderWithProviders(
      <ArcBands
        bands={bands({
          stories: {
            entries: [
              {
                ...story({
                  revealedAtEpisode: 316,
                  title: 'Two Emperors, one sky',
                }),
                subjects: [
                  { id: 'shanks', name: 'Shanks' },
                  { id: 'edward-newgate', name: 'Whitebeard' },
                ],
              },
            ],
            rest: 2,
          },
        })}
        loadStories={vi.fn<LoadRest>()}
      />,
    )

    expect(screen.getByRole('heading', { name: '3 Stories' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Whitebeard' })).toHaveAttribute(
      'href',
      '/one-piece/en/characters/edward-newgate',
    )
    expect(
      screen.getByRole('link', { name: 'Shanks' }).parentElement,
    ).toHaveTextContent('Shanks · Whitebeard')
    expect(screen.getByRole('button', { name: 'Show more' })).toBeVisible()
  })

  it('says one story in the singular, and draws no band with none', () => {
    const { unmount } = renderWithProviders(
      <ArcBands
        bands={bands({
          stories: {
            entries: [{ ...story({ title: 'Over the fence' }), subjects: [] }],
            rest: 0,
          },
        })}
      />,
    )

    expect(screen.getByRole('heading', { name: '1 Story' })).toBeVisible()

    unmount()
    renderWithProviders(<ArcBands bands={bands()} />)

    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })
})
