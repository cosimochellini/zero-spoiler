import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { drawing, fruit } from '~/test/fixtures'
import { ep, renderWithProviders } from '~/test/providers'

import { FruitTile } from './FruitTile'

const ACE = { id: 'portgas-d-ace', name: 'Portgas D. Ace', visual: drawing() }
const SABO = { id: 'sabo', name: 'Sabo', visual: drawing('blue') }

describe('FruitTile', () => {
  it('links the drawing and the name to the fruit’s page, and prints the kind', () => {
    const { container } = renderWithProviders(
      <FruitTile
        form="paramecia"
        record={fruit({ id: 'gum-gum-fruit' })}
      />,
      { bookmark: ep(650) },
    )

    const link = screen.getByRole('link')

    expect(link).toHaveAttribute('href', '/one-piece/en/fruits/gum-gum-fruit')
    expect(link).toHaveTextContent('Gum-Gum Fruit')
    expect(link.querySelectorAll('path').length).toBeGreaterThan(0)
    expect(container).toHaveTextContent('Paramecia')
    // The sentence is the fruit page's.
    expect(container).not.toHaveTextContent('Turns the body')
  })

  it('links the first eater to their page, and counts the others', () => {
    const { container } = renderWithProviders(
      <FruitTile
        eaters={[ACE, SABO]}
        form="logia"
        record={fruit({ id: 'flame-flame-fruit' })}
      />,
      { bookmark: ep(700) },
    )

    const [fruitLink, eaterLink] = screen.getAllByRole('link')

    expect(fruitLink).toHaveAttribute(
      'href',
      '/one-piece/en/fruits/flame-flame-fruit',
    )
    expect(eaterLink).toHaveAttribute(
      'href',
      '/one-piece/en/characters/portgas-d-ace',
    )
    expect(eaterLink).toHaveTextContent('Portgas D. Ace')
    expect(eaterLink?.querySelectorAll('path').length).toBeGreaterThan(0)
    expect(
      screen.queryByRole('link', { name: /Sabo/u }),
    ).not.toBeInTheDocument()
    expect(screen.getByText('+1')).toHaveAttribute('aria-hidden', 'true')
    expect(
      screen.getByText('and 1 more character who ate it'),
    ).toBeInTheDocument()
    expect(container).not.toHaveTextContent('Sabo')
  })

  it('draws a left-behind crest only once its strokes arrive', () => {
    renderWithProviders(
      <FruitTile
        eaters={[
          { ...SABO, visual: { strokes: [], tint: 'blue', deferred: true } },
        ]}
        form="logia"
        record={fruit()}
      />,
      { bookmark: ep(700) },
    )

    const eaterLink = screen.getByRole('link', { name: 'Sabo' })

    expect(eaterLink.querySelector('svg')).toBeNull()
  })

  it('shows the eater a search matched, with their name marked', () => {
    renderWithProviders(
      <FruitTile
        eater={{ at: 1, highlight: [0, 3] }}
        eaters={[ACE, SABO]}
        form="logia"
        record={fruit({ id: 'flame-flame-fruit' })}
      />,
      { bookmark: ep(700) },
    )

    const eaterLink = screen.getByRole('link', { name: 'Sabo' })

    expect(eaterLink).toHaveAttribute('href', '/one-piece/en/characters/sabo')
    expect(eaterLink.querySelector('mark')).toHaveTextContent('Sab')
    expect(screen.getByText('+1')).toBeInTheDocument()
  })

  it('prints no count for a single eater, and no eater line without one', () => {
    const { unmount } = renderWithProviders(
      <FruitTile
        eaters={[ACE]}
        form="logia"
        record={fruit()}
      />,
      { bookmark: ep(700) },
    )

    expect(screen.getAllByRole('link')).toHaveLength(2)
    expect(screen.queryByText(/^\+/u)).not.toBeInTheDocument()

    unmount()
    renderWithProviders(
      <FruitTile
        form="logia"
        record={fruit()}
      />,
      { bookmark: ep(700) },
    )

    expect(screen.getAllByRole('link')).toHaveLength(1)
  })

  it('marks the letters a search matched', () => {
    const { container } = renderWithProviders(
      <FruitTile
        form="paramecia"
        highlight={[0, 3]}
        record={fruit()}
      />,
      { bookmark: ep(650) },
    )

    expect(container.querySelector('mark')).toHaveTextContent('Gum')
  })
})
