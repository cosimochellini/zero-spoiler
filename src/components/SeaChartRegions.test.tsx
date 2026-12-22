import { act, fireEvent, screen, within } from '@testing-library/react'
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

// A second land, its name far from the North's.
const essos: MapRegionView = {
  id: 'essos',
  kind: 'land',
  shapes: [{ x: 1200, y: 500, width: 300, height: 250 }],
  label: { at: { x: 1350, y: 620 } },
  name: 'Essos',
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
  regions?: MapRegionView[]
}

/** Draws Game of Thrones' map across: the world's, or a region's with a crop. */
function drawThrones({
  crop,
  locale = 'en',
  regions = [north],
}: ThronesOptions = {}): ReturnType<typeof renderWithProviders> {
  return renderWithProviders(
    <SeaChart
      bookmark={ep(1)}
      covered={[]}
      crop={crop}
      open={[winterfell, castleBlack]}
      peekPort={peekTo(port())}
      regions={regions}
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

/**
 * jsdom's setPointerCapture accepts only pointer 1, its mouse, and throws for
 * the other ids these tests use; the frame takes the pointer once it drags.
 */
function stubPointerCapture(): void {
  Object.defineProperty(HTMLElement.prototype, 'setPointerCapture', {
    configurable: true,
    value: vi.fn<() => void>(),
  })
}

/** A plain mouse press: down, up and its click, with no move between. */
function pressOn(target: Element): void {
  const press = { button: 0, pointerId: 1, pointerType: 'mouse' }
  fireEvent.pointerDown(target, { ...press, clientX: 10, clientY: 10 })
  fireEvent.pointerUp(target, press)
  fireEvent.click(target, { detail: 1 })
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
    stubPointerCapture()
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

    pressOn(outline)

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

describe('Game of Thrones’ region links', () => {
  it('only closes an open peek on a press on an outline, and opens the region on the next', async () => {
    stubPointerCapture()
    const user = userEvent.setup()
    const { container, router } = drawThrones()
    const navigate = vi.spyOn(router, 'navigate')
    const outline = outlineOf(container)
    within(stops()).getAllByRole('link')[0]?.focus()
    await user.keyboard('{Home}')

    expect(screen.getByRole('dialog')).toHaveTextContent('Winterfell')

    // The tap that puts the peek away, on the land or beside a place.
    pressOn(outline)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(navigate).not.toHaveBeenCalled()

    pressOn(outline)

    expect(navigate).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        params: {
          locale: 'en',
          region: 'the-north',
          series: 'game-of-thrones',
        },
      }),
    )
  })

  it('puts the region names before the places in Tab order', async () => {
    const user = userEvent.setup()
    drawThrones()
    const region = screen.getByRole('link', {
      name: 'The North, map of the region',
    })
    // The places' roving group: one stop at a time in Tab order.
    const entry = within(stops())
      .getAllByRole('link')
      .find((link) => link.tabIndex === 0)

    region.focus()
    await user.tab()

    expect(entry).toHaveFocus()

    await user.tab({ shift: true })

    expect(region).toHaveFocus()
  })

  it('brings a region name the keys reach into the zoomed window', async () => {
    const user = userEvent.setup()
    drawThrones({ regions: [north, essos] })
    const [drawing] = screen.getAllByRole('img', { name: /Map of the places/u })
    const world = (): null | string =>
      drawing?.parentElement?.getAttribute('style') ?? null
    const zoomIn = screen.getByRole('button', { name: 'Zoom in' })
    for (let times = 0; times < 4; times += 1) {
      await user.click(zoomIn)
    }
    // The window is on the North; Essos's name is far out of it.
    const opened = world()

    // jsdom never reports a focus as the keyboard's: say that this one is.
    const visible = vi
      .spyOn(Element.prototype, 'matches')
      .mockImplementation(function keyed(this: Element, selector: string) {
        return selector === ':focus-visible' || this.closest(selector) === this
      })
    const essosLink = screen.getByRole('link', {
      name: 'Essos, map of the region',
    })
    act(() => {
      essosLink.focus()
    })
    visible.mockRestore()

    expect(world()).not.toBe(opened)
  })
})
