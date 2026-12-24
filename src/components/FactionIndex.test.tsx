import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { coveredRecord, record } from '~/test/fixtures'
import { renderWithProviders } from '~/test/providers'

import { FactionIndex } from './FactionIndex'

/** The factions' index (#2005) as the server sends it. */
describe('the factions’ index', () => {
  it('lists the open factions, each a link to its page, and one block of fog', () => {
    renderWithProviders(
      <FactionIndex
        index={{
          covered: [
            coveredRecord({ handle: 'a', kind: 'faction' }),
            coveredRecord({ handle: 'b', kind: 'faction' }),
          ],
          filed: 3,
          open: [record({ id: 'marines', kind: 'faction', name: 'Marines' })],
        }}
      />,
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(screen.getByRole('listitem')).toHaveTextContent('Faction')
    expect(screen.getByRole('listitem')).toHaveTextContent('Marines')
    expect(screen.getByRole('link', { name: 'Marines' })).toHaveAttribute(
      'href',
      '/one-piece/en/factions/marines',
    )
    expect(screen.getByText(/2 more entries later in the story/u)).toBeVisible()
  })
})
