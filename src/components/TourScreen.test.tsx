import { fireEvent, screen, within } from '@testing-library/react'
import { type ReactElement, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import type { Step } from '~/lib/view/records'
import type { TourCard, TourView } from '~/lib/view/tour'
import type { TourStep } from '~/lib/view/tourSteps'
import { renderWithProviders } from '~/test/providers'

import { groupsAt, linksAt } from './tourGroups'
import { TourScreen } from './TourScreen'

/** A card that opens at `episode`, with the dated facts given. */
function card(
  id: string,
  episode: number,
  facts: Partial<Pick<TourCard, 'affiliation' | 'role'>> = {},
): TourCard {
  return {
    affiliation: [],
    bounty: [],
    drawings: [],
    epithet: [],
    id,
    kind: 'character',
    name: id.toUpperCase(),
    revealedAtChapter: episode,
    revealedAtEpisode: episode,
    role: [],
    ...facts,
  }
}

const at = (episode: number, value: string): Step<string> => ({
  revealedAtChapter: episode,
  revealedAtEpisode: episode,
  value,
})

/** The tour's records, as the hub's route would hand them over. */
async function loadTOUR(): Promise<TourView> {
  await Promise.resolve()
  return TOUR
}

/** Each group at the point, with the ids of its cards. */
function namesAt(cast: TourCard[], episode: number): [string, string[]][] {
  return groupsAt(cast, { mode: 'episode', value: episode }).map(
    ([group, cards]) => [group, cards.map(({ id }) => id)],
  )
}

const TOUR: TourView = {
  cast: [card('ada', 1), card('bea', 5), card('cleo', 9)],
  covered: [
    {
      handle: 'h1',
      kind: 'ability',
      revealedAtChapter: 40,
      revealedAtEpisode: 30,
    },
  ],
  fogged: 600,
  lastEpisode: 10,
}

const step = (key: TourStep['key']): TourStep => ({
  key,
  last: 10,
  scrub: key !== 'anyway',
  series: 'one-piece',
})

const SERIES = [
  {
    bookmark: null,
    count: 700,
    demoLastEpisode: 10,
    name: { en: 'One Piece', it: 'One Piece' },
    open: 0,
    slug: 'one-piece',
    theme: 'one-piece' as const,
  },
]

function renderAt(
  key: TourStep['key'],
  point: number,
  onPoint = vi.fn<(value: number) => void>(),
): void {
  renderWithProviders(
    <TourScreen
      load={loadTOUR}
      onPoint={onPoint}
      point={point}
      series={SERIES}
      step={step(key)}
    />,
    { path: '/en' },
  )
}

/** Show anyway from episode 1, its slider wired to the point as the tour's. */
function LiveAnyway(): ReactElement {
  const [point, setPoint] = useState(1)

  return (
    <TourScreen
      load={loadTOUR}
      onPoint={setPoint}
      point={point}
      series={SERIES}
      step={step('anyway')}
    />
  )
}

function renderAnyway(): void {
  renderWithProviders(<LiveAnyway />, { path: '/en' })
}

function slide(episode: number): void {
  fireEvent.change(screen.getByRole('slider', { name: 'Episode' }), {
    target: { value: String(episode) },
  })
}

async function showAt(
  key: TourStep['key'],
  point: number,
  onPoint = vi.fn<(value: number) => void>(),
): Promise<HTMLElement> {
  renderAt(key, point, onPoint)
  return screen.findByRole('list')
}

describe('TourScreen', () => {
  it('opens what the point has reached and covers the rest as one block', async () => {
    const grid = within(await showAt('bookmark', 5))

    expect(grid.getByText('ADA')).toBeInTheDocument()
    expect(grid.getByText('BEA')).toBeInTheDocument()
    expect(grid.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.queryByText('CLEO')).not.toBeInTheDocument()
    expect(
      screen.getByText('1 more entry later in the story · next at episode 9'),
    ).toBeInTheDocument()
  })

  it('opens the next entry by hand on its own page, and only that one', async () => {
    renderAt('anyway', 1)

    const show = await screen.findByRole('button', { name: 'Show' })

    expect(screen.getByText('A character under fog')).toBeInTheDocument()
    expect(screen.getByText('EP 5')).toBeInTheDocument()
    expect(screen.queryByText('BEA')).not.toBeInTheDocument()

    fireEvent.click(show)

    expect(screen.getByText('BEA')).toBeInTheDocument()
    expect(screen.getByText('Opened by hand')).toBeInTheDocument()
    expect(screen.queryByText('CLEO')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Show' }),
    ).not.toBeInTheDocument()
  })

  it('keeps the entry opened by hand while the slider moves past it', async () => {
    renderAnyway()
    fireEvent.click(await screen.findByRole('button', { name: 'Show' }))

    slide(5)

    expect(screen.getByText('BEA')).toBeInTheDocument()
    expect(screen.getByText('Opened by hand')).toBeInTheDocument()
    expect(screen.queryByText('CLEO')).not.toBeInTheDocument()
  })

  it('stands the last entry open once the slider has reached them all', async () => {
    renderAnyway()
    await screen.findByRole('button', { name: 'Show' })

    slide(10)

    expect(screen.getByText('CLEO')).toBeInTheDocument()
    expect(screen.getByText('EP 9')).toBeInTheDocument()
    expect(screen.queryByText('Opened by hand')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Show' }),
    ).not.toBeInTheDocument()
  })

  it('says the Nen abilities under fog as one block', async () => {
    await showAt('bonds', 1)

    expect(
      screen.getByText('1 more entry later in the story · next at episode 30'),
    ).toBeInTheDocument()
  })

  it('hands the slider’s episode to the tour', async () => {
    const onPoint = vi.fn<(value: number) => void>()
    await showAt('bookmark', 5, onPoint)

    fireEvent.change(screen.getByRole('slider', { name: 'Episode' }), {
      target: { value: '8' },
    })

    expect(onPoint).toHaveBeenCalledWith(8)
    expect(screen.getByText('EP 5')).toBeInTheDocument()
  })
})

describe('groupsAt', () => {
  it('sorts the open cards by the head of their affiliation at the point', () => {
    const cast = [
      card('ned', 1, {
        affiliation: [
          at(1, 'House Stark'),
          at(3, 'House Stark, small council'),
        ],
      }),
      card('jon', 1, {
        affiliation: [at(1, 'House Stark'), at(3, 'Night’s Watch')],
      }),
      card('dany', 6, { affiliation: [at(6, 'House Targaryen')] }),
    ]

    expect(namesAt(cast, 1)).toStrictEqual([['House Stark', ['ned', 'jon']]])
    expect(namesAt(cast, 6)).toStrictEqual([
      ['House Stark', ['ned']],
      ['Night’s Watch', ['jon']],
      ['House Targaryen', ['dany']],
    ])
  })
})

describe('linksAt', () => {
  it('names a person in the list once the point has reached them', () => {
    const bonds = {
      of: 'killua',
      people: [
        { id: 'gon', name: 'Gon', revealedAtChapter: 1, revealedAtEpisode: 1 },
        {
          id: 'illumi',
          name: 'Illumi',
          revealedAtChapter: 9,
          revealedAtEpisode: 9,
        },
      ],
      snapshots: [
        {
          revealedAtChapter: 4,
          revealedAtEpisode: 4,
          value: [
            { id: 'gon', type: 'Friend' },
            { id: 'illumi', type: 'Brother' },
          ],
        },
      ],
    }

    expect(linksAt(bonds, { mode: 'episode', value: 3 })).toStrictEqual([])
    expect(linksAt(bonds, { mode: 'episode', value: 5 })).toStrictEqual([
      { id: 'gon', name: 'Gon', type: 'Friend' },
    ])
    expect(
      linksAt(bonds, { mode: 'episode', value: 9 }).map(({ name }) => name),
    ).toStrictEqual(['Gon', 'Illumi'])
  })
})
