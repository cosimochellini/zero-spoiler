import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import {
  GAME_OF_THRONES_SERIES,
  HUNTER_X_HUNTER_SERIES,
  ONE_PIECE_SERIES,
} from '~/lib/progress/series'
import type { MapRegionView } from '~/lib/view/map'
import type {
  PlaceChartView,
  PlaceDetail,
  RouteStopView,
} from '~/lib/view/places'
import type { PortView, RecordView, ShipView } from '~/lib/view/records'
import {
  at,
  coveredSlot,
  dossier,
  openSlot,
  peekPending,
  peekTo,
  port,
  record,
  ship,
  shipEntry,
} from '~/test/fixtures'
import {
  ep,
  renderUnderSeries,
  renderWithProviders,
  settle,
} from '~/test/providers'

import { DrawingsBand, MapBand } from './-$id.bands'
import { PlaceDiptych, ShipDiptych } from './-$id.entry'

const sanji = openSlot(record({ id: 'sanji', name: 'Sanji', ...at(20) }))
const metLater = coveredSlot<RecordView>({ ...at(24) })

const baratie = port({
  id: 'baratie',
  name: 'Baratie',
  ...at(20),
  summary: 'A restaurant that floats on the sea.',
  dossier: dossier({
    seaName: 'East Blue',
    landmark: 'The fish-head prow',
    filedHere: [sanji, metLater],
  }),
})

const map: PlaceChartView = {
  fogged: 2,
  here: 1,
  route: [
    {
      at: { x: 290, y: 60 },
      id: 'orange-town',
      name: 'Orange Town',
      sea: 'east-blue',
      saga: 1,
      ship: 0,
    },
    {
      at: { x: 190, y: 130 },
      id: 'baratie',
      name: 'Baratie',
      sea: 'east-blue',
      saga: 1,
      ship: 0,
    },
  ],
}

function detailOf(over: Partial<PlaceDetail> = {}): PlaceDetail {
  return {
    chart: map,
    drawings: [],
    index: 4,
    natives: [],
    slot: openSlot(baratie),
    total: 39,
    visits: [],
    ...over,
  }
}

const merry = ship({
  id: 'going-merry',
  name: 'Going Merry',
  ...at(18),
  dossier: shipEntry({
    builder: 'Merry, Kaya’s butler',
    fate: 'The crew’s ship.',
    ports: [record({ id: 'loguetown', kind: 'place', name: 'Loguetown' })],
  }),
})

const fogged = detailOf({
  chart: null,
  slot: coveredSlot<PortView>({ kind: 'place', ...at(144) }),
})

describe('a place’s entry', () => {
  it('shows the plate, the facts, the log and the records found there', () => {
    renderWithProviders(
      <PlaceDiptych
        detail={detailOf()}
        peek={peekPending()}
        peekRecord={peekPending()}
      />,
      { bookmark: ep(20) },
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'Baratie' }),
    ).toBeVisible()
    expect(screen.getByText('The fish-head prow')).toBeVisible()
    // The sea's name as the server sent it with the place.
    expect(screen.getByText('Sea').nextElementSibling).toHaveTextContent(
      'East Blue',
    )
    expect(screen.getByText('The ship put in here.')).toBeVisible()
    expect(screen.getByRole('link', { name: 'Sanji' })).toHaveAttribute(
      'href',
      '/one-piece/en/characters/sanji',
    )
    expect(screen.getByText('First seen in episode 20')).toBeVisible()
    expect(screen.queryByText('From here')).not.toBeInTheDocument()
  })

  it('files the records found there in a band under the plate and the entry', () => {
    renderWithProviders(
      <PlaceDiptych
        detail={detailOf()}
        peek={peekPending()}
        peekRecord={peekPending()}
      />,
      { bookmark: ep(20) },
    )

    const band = screen.getByRole('region', { name: 'Found here' })
    const entry = screen.getByRole('heading', { level: 1 }).closest('section')

    // Full width under both halves, not down the entry's column (#1576).
    expect(entry).not.toContainElement(band)
    expect(within(band).getByRole('link', { name: 'Sanji' })).toBeVisible()
  })

  it('lists the characters who come from it, each a link', () => {
    const zeff = record({ id: 'zeff', name: 'Zeff', ...at(20) })
    renderWithProviders(
      <PlaceDiptych
        detail={detailOf({ natives: [zeff] })}
        peek={peekPending()}
        peekRecord={peekPending()}
      />,
      { bookmark: ep(20) },
    )

    expect(
      screen.getByRole('heading', { level: 2, name: 'From here' }),
    ).toBeVisible()
    expect(screen.getByRole('link', { name: 'Zeff' })).toHaveAttribute(
      'href',
      '/one-piece/en/characters/zeff',
    )
  })

  it('carries nothing of a covered place until the reader asks', async () => {
    const user = userEvent.setup()
    const jaya = port({
      id: 'jaya',
      name: 'Jaya',
      ...at(144),
      dossier: dossier({ filedHere: [sanji] }),
    })
    const { container } = renderWithProviders(
      <PlaceDiptych
        detail={fogged}
        peek={peekTo(jaya)}
        peekRecord={peekPending()}
      />,
      { bookmark: ep(20) },
    )

    expect(container).not.toHaveTextContent('Jaya')
    expect(container.querySelectorAll(':scope svg svg')).toHaveLength(0)
    expect(screen.getByText('First seen in episode 144')).toBeVisible()
    // No band under a covered entry, not even an empty one.
    expect(screen.queryAllByRole('heading', { level: 2 })).toHaveLength(0)

    // One curtain over the plate and the words.
    await user.click(
      screen.getByRole('button', {
        name: 'Under fog until episode 144. Show anyway',
      }),
    )
    await settle()

    expect(
      screen.getByRole('heading', { level: 1, name: 'Jaya' }),
    ).toBeVisible()
    // The band under it comes with the lift.
    expect(screen.getByRole('region', { name: 'Found here' })).toBeVisible()
  })
})

describe('a ship’s entry', () => {
  it('shows who designed her, her fate and the places she reaches', () => {
    renderWithProviders(
      <ShipDiptych
        peek={peekPending()}
        peekRecord={peekPending()}
        slot={openSlot(merry)}
      />,
      { bookmark: ep(100) },
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'Going Merry' }),
    ).toBeVisible()
    expect(screen.getByText('Ship')).toBeVisible()
    expect(screen.getByText('Episode 18')).toBeVisible()
    expect(screen.getByText('Merry, Kaya’s butler')).toBeVisible()
    expect(screen.getByText('The crew’s ship.')).toBeVisible()
    expect(
      screen.getByRole('region', { name: 'Places she reaches' }),
    ).toBeVisible()
    expect(screen.getByRole('link', { name: 'Loguetown' })).toHaveAttribute(
      'href',
      '/one-piece/en/places/loguetown',
    )
  })

  it('carries nothing of a covered ship until the reader asks', async () => {
    const user = userEvent.setup()
    const { container } = renderWithProviders(
      <ShipDiptych
        peek={peekTo(merry)}
        peekRecord={peekPending()}
        slot={coveredSlot<ShipView>({ kind: 'ship', ...at(18) })}
      />,
      { bookmark: ep(17) },
    )

    expect(container).not.toHaveTextContent('Merry')
    expect(container.querySelectorAll(':scope svg svg')).toHaveLength(0)
    expect(screen.getByText('A ship under fog')).toBeInTheDocument()
    expect(screen.getByText('Episode 18')).toBeVisible()
    expect(
      screen.queryByRole('region', { name: 'Places she reaches' }),
    ).not.toBeInTheDocument()

    await user.click(
      screen.getByRole('button', {
        name: 'Under fog until episode 18. Show anyway',
      }),
    )
    await settle()

    expect(
      screen.getByRole('heading', { level: 1, name: 'Going Merry' }),
    ).toBeVisible()
    // The band under her comes with the lift.
    expect(
      screen.getByRole('region', { name: 'Places she reaches' }),
    ).toBeVisible()
  })
})

describe('a place on the map', () => {
  it('draws the stretch around it, the reader’s dots and the fog tail', () => {
    const { container } = renderWithProviders(<MapBand detail={detailOf()} />, {
      bookmark: ep(20),
    })

    expect(screen.getByText('Stop 5 of 39')).toBeVisible()
    expect(
      screen.getByRole('img', {
        name: 'Map of the places. Stop 5 of 39. Baratie',
      }),
    ).toBeInTheDocument()
    // The origin, two stops reached and two dots under fog.
    expect(
      container.querySelectorAll(':scope [role=img] > div > span'),
    ).toHaveLength(5)
  })

  it('lists the later visits the reader has reached, in their unit', () => {
    renderWithProviders(
      <MapBand
        detail={detailOf({
          visits: [
            {
              note: 'The crew comes back.',
              revealedAtEpisode: 313,
              revealedAtChapter: 431,
            },
            { note: 'Again.', revealedAtEpisode: 600, revealedAtChapter: 700 },
          ],
        })}
      />,
      { bookmark: { mode: 'chapter', chapter: 800 } },
    )

    expect(screen.getByRole('heading', { name: 'Later visits' })).toBeVisible()
    expect(
      screen.getAllByRole('term').map((term) => term.textContent),
    ).toStrictEqual(['Chapter 431', 'Chapter 700'])
    expect(screen.getByText('The crew comes back.')).toBeVisible()
  })

  it('names the stops it has reached, this one apart, and no fog dot', () => {
    const { container } = renderWithProviders(<MapBand detail={detailOf()} />, {
      bookmark: ep(20),
    })
    const names = container.querySelectorAll('[data-chart-name]')

    // The page's own stop claims its room first. Unmeasured, the map holds a
    // layout for the usual text and one for large text.
    expect([...names].map((name) => name.textContent)).toStrictEqual([
      'Baratie',
      'Orange Town',
      'Baratie',
      'Orange Town',
    ])
    expect(names[0]?.className).not.toBe(names[1]?.className)
  })

  it('has no visits heading while none is reached', () => {
    renderWithProviders(<MapBand detail={detailOf()} />, { bookmark: ep(20) })

    expect(screen.queryByText('Later visits')).not.toBeInTheDocument()
  })

  // Only a series with the world map titles the band with it. Hunter x
  // Hunter has no route, so it numbers places, not stops (#2076).
  it.each([
    {
      series: ONE_PIECE_SERIES,
      locale: 'en',
      title: 'On the map',
      stage: 'Stop 5 of 39',
      onTheMap: 1,
    },
    {
      series: HUNTER_X_HUNTER_SERIES,
      locale: 'en',
      title: 'Place 5 of 39',
      stage: 'Place 5 of 39',
      onTheMap: 0,
    },
    {
      series: HUNTER_X_HUNTER_SERIES,
      locale: 'it',
      title: 'Luogo 5 di 39',
      stage: 'Luogo 5 di 39',
      onTheMap: 0,
    },
  ] as const)(
    'is titled $title on $series.slug',
    async ({ series, locale, title, stage, onTheMap }) => {
      await renderUnderSeries(
        <MapBand detail={{ ...detailOf(), chart: null }} />,
        { locale, path: `/${series.slug}/${locale}/places/baratie`, series },
      )

      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(title)
      expect(screen.getAllByText(stage)).toHaveLength(1)
      expect(screen.queryAllByText('On the map')).toHaveLength(onTheMap)
    },
  )

  it('has no map at all under fog, only the stop number', () => {
    renderWithProviders(<MapBand detail={fogged} />, { bookmark: ep(20) })

    expect(screen.getByText('Stop 5 of 39')).toBeVisible()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(
      screen.queryByText(/stops just before and after/u),
    ).not.toBeInTheDocument()
  })
})

/** Two Game of Thrones regions as the server sends them, less their names. */
const NORTH: MapRegionView = {
  id: 'the-north',
  kind: 'land',
  shapes: [
    {
      points: [
        { x: 100, y: 150 },
        { x: 330, y: 150 },
        { x: 300, y: 330 },
      ],
    },
  ],
  label: { at: { x: 204, y: 238 } },
}
const ESSOS: MapRegionView = {
  id: 'essos',
  kind: 'land',
  shapes: [
    {
      points: [
        { x: 800, y: 300 },
        { x: 1500, y: 300 },
        { x: 1200, y: 700 },
      ],
    },
  ],
  label: { at: { x: 1100, y: 450 } },
}

/**
 * A Game of Thrones place's map: no route, the regions the server sent with
 * their names, and a region far off. Winterfell lies in the North, whose
 * name stands near it; Pentos and Essos lie across the sea.
 */
const thronesMap: PlaceChartView = {
  fogged: 3,
  here: 0,
  names: {
    own: { edge: 'top', lines: ['Winterfell'], width: 70, x: 48, y: 0 },
    places: [],
    regions: [{ at: { x: 250, y: 190 }, id: 'the-north' }],
  },
  regions: [
    { ...NORTH, name: 'The North' },
    { ...ESSOS, name: 'Essos' },
  ],
  route: [
    {
      at: { x: 220, y: 260 },
      id: 'winterfell',
      name: 'Winterfell',
      sea: 'the-north',
      saga: 1,
      ship: null,
    },
    {
      at: { x: 900, y: 420 },
      id: 'pentos',
      name: 'Pentos',
      sea: 'essos',
      saga: 1,
      ship: null,
    },
  ],
}

const winterfellPort = port({ id: 'winterfell', name: 'Winterfell', ...at(1) })
const winterfell = detailOf({
  chart: thronesMap,
  slot: openSlot(winterfellPort),
})

describe('a Game of Thrones place on the map', () => {
  it.each([
    {
      locale: 'en',
      stage: 'Place 5 of 39',
      lede: 'Where this place lies, with the regions and places around it up to your bookmark.',
      map: 'Map of the places. Place 5 of 39. Winterfell',
    },
    {
      locale: 'it',
      stage: 'Luogo 5 di 39',
      lede: 'Dove si trova questo luogo, con le regioni e i luoghi intorno fino al tuo segnalibro.',
      map: 'Mappa dei luoghi. Luogo 5 di 39. Winterfell',
    },
  ] as const)(
    'numbers it as a place, with no stop, in $locale',
    async ({ lede, locale, map: label, stage }) => {
      await renderUnderSeries(<MapBand detail={winterfell} />, {
        locale,
        path: `/game-of-thrones/${locale}/places/winterfell`,
        series: GAME_OF_THRONES_SERIES,
      })

      expect(screen.getByText(stage)).toBeVisible()
      expect(screen.getByText(lede)).toBeVisible()
      expect(screen.getByRole('img', { name: label })).toBeInTheDocument()
      expect(document.body).not.toHaveTextContent(/stop|tappa/iu)
    },
  )

  it('names its region and the regions sent near it, and none far off', async () => {
    const { container } = await renderUnderSeries(
      <MapBand detail={winterfell} />,
      {
        path: '/game-of-thrones/en/places/winterfell',
        series: GAME_OF_THRONES_SERIES,
      },
    )
    const names = container.querySelectorAll('[data-chart-name]')

    expect(screen.getByText('The North')).toBeInTheDocument()
    // Essos and Pentos are sent, but lie outside the stretch.
    expect(screen.queryByText('Essos')).not.toBeInTheDocument()
    expect([...names].map((name) => name.textContent)).toStrictEqual([
      'Winterfell',
    ])
  })

  it('names the places round it that fit, and its own over them', async () => {
    const motte: RouteStopView = {
      at: { x: 120, y: 200 },
      id: 'deepwood-motte',
      name: 'Deepwood Motte',
      saga: 1,
      sea: 'the-north',
      ship: null,
    }
    const { container } = await renderUnderSeries(
      <MapBand
        detail={detailOf({
          ...winterfell,
          chart: {
            ...thronesMap,
            names: {
              own: {
                at: { x: 300, y: 300 },
                edge: 'top',
                lines: ['Winter', 'fell'],
                width: 70,
                x: 0,
                y: 0,
              },
              places: [
                { id: 'deepwood-motte', x: 60, y: 0 },
                // Not on the map sent: nothing to write.
                { id: 'the-wall', x: 60, y: 0 },
              ],
              regions: [{ at: { x: 200, y: 200 }, id: 'the-north' }],
            },
            route: [...thronesMap.route, motte],
          },
        })}
      />,
      {
        path: '/game-of-thrones/en/places/winterfell',
        series: GAME_OF_THRONES_SERIES,
      },
    )
    const names = container.querySelectorAll('[data-chart-name]')

    expect([...names].map((name) => name.textContent)).toStrictEqual([
      'Deepwood Motte',
      'Winter\nfell',
    ])
    // The line to its dot is drawn first, so a region's name lies over it.
    const region = screen.getByText('The North')
    expect(region.previousElementSibling?.tagName).toBe('svg')
  })

  // A page from a server older than the names it sends (a deploy between).
  it('names every stop where the server chose no names', async () => {
    const { here, regions = [], route } = thronesMap
    const older = { fogged: 3, here, regions, route }
    const { container } = await renderUnderSeries(
      <MapBand detail={detailOf({ ...winterfell, chart: older })} />,
      {
        path: '/game-of-thrones/en/places/winterfell',
        series: GAME_OF_THRONES_SERIES,
      },
    )
    // Once for the usual text and once for large text.
    const written = container.querySelectorAll('[data-chart-name]')

    expect([...written].map((name) => name.textContent)).toStrictEqual([
      'Winterfell',
      'Winterfell',
    ])
  })

  it('names no region the server sent without a name', async () => {
    await renderUnderSeries(
      <MapBand
        detail={detailOf({
          ...winterfell,
          chart: { ...thronesMap, regions: [NORTH, ESSOS] },
        })}
      />,
      {
        path: '/game-of-thrones/en/places/winterfell',
        series: GAME_OF_THRONES_SERIES,
      },
    )

    expect(screen.queryByText('The North')).not.toBeInTheDocument()
    expect(screen.getByText('Winterfell')).toBeInTheDocument()
  })
})

describe('how a place’s drawing changes', () => {
  it('shows each drawing with the episode it is drawn from', () => {
    renderWithProviders(
      <DrawingsBand
        detail={detailOf({
          drawings: [
            { strokes: [{ d: 'M0 0L1 1' }], ...at(20) },
            { strokes: [{ d: 'M0 0L2 2' }], ...at(254) },
          ],
        })}
      />,
      { bookmark: ep(300) },
    )

    const strip = screen.getByRole('list')

    expect(
      within(strip)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toStrictEqual(['Episode 20', 'Episode 254'])
  })

  it('says it is a ship’s drawing on her page', () => {
    renderWithProviders(
      <DrawingsBand
        detail={{
          drawings: [
            { strokes: [{ d: 'M0 0L1 1' }], ...at(18) },
            { strokes: [{ d: 'M0 0L2 2' }], ...at(312) },
          ],
          slot: openSlot(merry),
        }}
      />,
      { bookmark: ep(400) },
    )

    expect(
      screen.getByText(
        'Every drawing of this ship up to your bookmark, oldest first.',
      ),
    ).toBeVisible()
  })

  it('draws nothing while there is one drawing', () => {
    const { container } = renderWithProviders(
      <DrawingsBand detail={detailOf()} />,
      { bookmark: ep(20) },
    )

    expect(container).toBeEmptyDOMElement()
  })
})
