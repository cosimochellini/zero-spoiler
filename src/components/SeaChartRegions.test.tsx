import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import type { Locale } from '~/i18n/locales'
import { GAME_OF_THRONES_SERIES } from '~/lib/progress/series'
import type { MapRect, MapRegionView } from '~/lib/view/map'
import { at, peekTo, port, seasOf, stop } from '~/test/fixtures'
import { ep, renderWithProviders } from '~/test/providers'

import { SeaChart } from './SeaChart'

/**
 * Game of Thrones' map names regions alone, each a link to its own page,
 * and a region's page names its places (owner, #1921). One Piece's map is
 * as it was.
 */

const winterfell = stop({
  id: 'winterfell',
  name: 'Winterfell',
  ...at(1),
  chart: { x: 192, y: 248 },
  sea: 'the-north',
  form: 'castle',
})
const castleBlack = stop({
  id: 'castle-black',
  name: 'Castle Black',
  ...at(1),
  chart: { x: 220, y: 140 },
  sea: 'the-north',
  form: 'castle',
})

const north: MapRegionView = {
  id: 'the-north',
  kind: 'land',
  shapes: [
    {
      points: [
        { x: 100, y: 110 },
        { x: 290, y: 110 },
        { x: 250, y: 370 },
      ],
    },
  ],
  label: { at: { x: 204, y: 238 } },
  name: 'The North',
}

const WORDS = {
  region: 'Region',
  allRegions: 'All regions',
  regions: { 'the-north': 'The North' },
  forms: { castle: 'Castle' },
}

interface ThronesOptions {
  crop?: MapRect
  locale?: Locale
}

/** Draws Game of Thrones' map across: the world's, or a region's with a crop. */
function drawThrones({ crop, locale = 'en' }: ThronesOptions = {}): ReturnType<
  typeof renderWithProviders
> {
  return renderWithProviders(
    <SeaChart
      bookmark={ep(1)}
      covered={[]}
      crop={crop}
      open={[winterfell, castleBlack]}
      peekPort={peekTo(port())}
      regions={[north]}
      sagas={[{ number: 1, title: 'Season 1' }]}
      served="across"
      ships={[]}
      words={WORDS}
    />,
    {
      bookmark: ep(1),
      locale,
      path: `/game-of-thrones/${locale}/places`,
      series: GAME_OF_THRONES_SERIES,
    },
  )
}

/** The places' list on the map drawn across. */
function stops(): HTMLElement {
  const [across] = screen.getAllByRole('list', { name: 'Map of the places' })
  if (across === undefined) {
    throw new Error('no chart')
  }

  return across
}

/** Every place name written on the map. */
function namesOn(container: HTMLElement): string[] {
  return [...container.querySelectorAll('[data-chart-name]')].map(
    (name) => name.textContent,
  )
}

/** The regions' outlines in the map's drawing, past its patterns. */
const OUTLINES = 'svg[role=img] > g > path'

/** The region's outline, drawn in the map's drawing. */
function outlineOf(container: HTMLElement): SVGPathElement {
  const outline = container.querySelector<SVGPathElement>(OUTLINES)
  if (outline === null) {
    throw new Error('no outline')
  }

  return outline
}

describe('Game of Thrones’ world map', () => {
  it('writes no place’s name, and keeps every place a link with its peek', async () => {
    const user = userEvent.setup()
    const { container } = drawThrones()

    expect(namesOn(container)).toStrictEqual([])
    // Not even where the reader is, nor the season's title.
    expect(container).not.toHaveTextContent('Castle Black')
    expect(container).not.toHaveTextContent('Season 1')
    expect(
      within(stops())
        .getAllByRole('link')
        .map((link) => link.getAttribute('aria-label')),
    ).toStrictEqual(['Place 1 of 2. Winterfell', 'Place 2 of 2. Castle Black'])

    within(stops()).getAllByRole('link')[0]?.focus()
    await user.keyboard('{Home}')

    expect(screen.getByRole('dialog')).toHaveTextContent('Winterfell')
  })

  it.each([
    { locale: 'en' as const, label: 'The North, map of the region' },
    { locale: 'it' as const, label: 'The North, mappa della regione' },
  ])('links each region’s name to its page in $locale', ({ label, locale }) => {
    drawThrones({ locale })

    const link = screen.getByRole('link', { name: label })

    expect(link).toHaveTextContent('The North')
    expect(link).toHaveAttribute(
      'href',
      `/game-of-thrones/${locale}/places/regions/the-north`,
    )
  })

  it('opens a region’s page on a press on its outline, and not after a drag', () => {
    // jsdom has no pointer capture; the frame takes the pointer once it drags.
    Object.defineProperty(HTMLElement.prototype, 'setPointerCapture', {
      configurable: true,
      value: vi.fn<() => void>(),
    })
    const { container, router } = drawThrones()
    const press = { button: 0, pointerId: 1, pointerType: 'mouse' }
    const navigate = vi.spyOn(router, 'navigate')
    const outline = outlineOf(container)

    // A pan that ends on the outline is a pan.
    fireEvent.pointerDown(outline, { ...press, clientX: 10, clientY: 10 })
    fireEvent.pointerMove(outline, { ...press, clientX: 60, clientY: 10 })
    fireEvent.pointerUp(outline, press)
    fireEvent.click(outline, { detail: 1 })

    expect(navigate).not.toHaveBeenCalled()

    fireEvent.pointerDown(outline, { ...press, clientX: 10, clientY: 10 })
    fireEvent.pointerUp(outline, press)
    fireEvent.click(outline, { detail: 1 })

    expect(navigate).toHaveBeenCalledWith(
      expect.objectContaining({
        params: {
          locale: 'en',
          region: 'the-north',
          series: 'game-of-thrones',
        },
        to: '/$series/$locale/places/regions/$region',
      }),
    )
  })
})

describe('a region’s own map', () => {
  // The stretch round the North the server frames, as `cropAround` would.
  const crop: MapRect = { x: 40, y: 50, width: 360, height: 240 }

  it('names every place beside its point, the region alone, with no link to itself', () => {
    const { container } = drawThrones({ crop })

    expect(
      namesOn(container).toSorted((a, b) => a.localeCompare(b)),
    ).toStrictEqual(['Castle Black', 'Winterfell'])
    expect(container).toHaveTextContent('The North')
    expect(
      screen.queryByRole('link', { name: 'The North, map of the region' }),
    ).not.toBeInTheDocument()
    // No "you are here": the region's last place need not be the reader's.
    expect(container).not.toHaveTextContent('Place 2 of 2')
    expect(container.querySelectorAll(OUTLINES)).toHaveLength(1)
  })

  it('draws the region and its places moved into the stretch', () => {
    const { container } = drawThrones({ crop })

    expect(
      within(stops()).getByRole('link', { name: /Winterfell/u }),
    ).toBeInTheDocument()
    expect(outlineOf(container)).toHaveAttribute('d', 'M60 60L250 60L210 320Z')
  })
})

describe('One Piece’s map', () => {
  it('still writes each open stop’s name', () => {
    const open = [
      stop({
        id: 'shells-town',
        name: 'Shells Town',
        ...at(2),
        chart: { x: 930, y: 185 },
      }),
      stop({
        id: 'baratie',
        name: 'Baratie',
        ...at(20),
        chart: { x: 1360, y: 175 },
      }),
    ]
    const { container } = renderWithProviders(
      <SeaChart
        bookmark={ep(30)}
        covered={[]}
        open={open}
        peekPort={peekTo(port())}
        sagas={[]}
        seas={seasOf(open)}
        served="across"
        ships={[]}
      />,
      { bookmark: ep(30) },
    )

    // The reader's own stop is named in its label; the other beside it.
    expect(namesOn(container)).toStrictEqual(['Shells Town'])
    expect(container).toHaveTextContent('Baratie')
    expect(container.querySelector('a[href*="/places/regions/"]')).toBeNull()
  })
})
