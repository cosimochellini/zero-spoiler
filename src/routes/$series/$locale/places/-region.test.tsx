import { screen, within } from '@testing-library/react'
import type { ReactElement } from 'react'
import { describe, expect, it } from 'vitest'

import { GAME_OF_THRONES_SERIES } from '~/lib/progress/series'
import type { RegionView, StopView } from '~/lib/view/places'
import type { PlaceWordsView } from '~/lib/view/records'
import { at, peekTo, port, stop } from '~/test/fixtures'
import { ep, renderOnRoute, settle } from '~/test/providers'

import { PlaceIndex } from './-index'
import { usePlacePicks } from './-params'
import { RegionBody } from './-region'

/**
 * A region's page (#1921), and the places index's headings that lead to it.
 */

const words: PlaceWordsView = {
  region: 'Region',
  allRegions: 'All regions',
  regions: { 'the-north': 'The North', 'the-seas': 'The Seas' },
  forms: { castle: 'Castle', sea: 'Sea' },
}

const winterfell = stop({
  id: 'winterfell',
  name: 'Winterfell',
  ...at(1),
  chart: { x: 192, y: 248 },
  sea: 'the-north',
  form: 'castle',
})
const narrowSea = stop({
  id: 'narrow-sea',
  name: 'Narrow Sea',
  ...at(1),
  chart: { x: 600, y: 400 },
  sea: 'the-seas',
  form: 'sea',
})

const onPlaces = {
  bookmark: ep(1),
  path: '/game-of-thrones/en/places',
  pattern: '/$series/$locale/places',
  series: GAME_OF_THRONES_SERIES,
}

interface IndexProps {
  paged?: Set<string>
  stops: StopView[]
}

function Index({ paged, stops }: IndexProps): ReactElement {
  const { needle, onParams, params, shown } = usePlacePicks(stops)

  return (
    <PlaceIndex
      covered={[]}
      mapAbove
      needle={needle}
      onParams={onParams}
      open={stops}
      params={params}
      regionPages={paged}
      sagas={[{ number: 1, title: 'Season 1' }]}
      shown={shown}
      words={words}
    />
  )
}

describe('the places index’s region headings', () => {
  it('link a region with a page to it, and leave the others as words', async () => {
    await renderOnRoute(
      <Index
        paged={new Set(['the-north'])}
        stops={[winterfell, narrowSea]}
      />,
      onPlaces,
    )
    const [north, seas] = screen.getAllByRole('heading', { level: 2 })

    expect(within(north ?? document.body).getByRole('link')).toHaveAttribute(
      'href',
      '/game-of-thrones/en/places/regions/the-north',
    )
    expect(seas).toHaveTextContent('The Seas')
    expect(
      within(seas ?? document.body).queryByRole('link'),
    ).not.toBeInTheDocument()
  })

  it('are words when the world gives its regions no page', async () => {
    await renderOnRoute(<Index stops={[winterfell, narrowSea]} />, onPlaces)

    expect(
      screen.queryByRole('link', { name: 'The North' }),
    ).not.toBeInTheDocument()
  })
})

const region: RegionView = {
  crop: { x: 40, y: 50, width: 360, height: 240 },
  open: [winterfell],
  region: {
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
  },
  sagas: [{ number: 1, title: 'Season 1' }],
  words,
}

describe('a region’s page', () => {
  it('heads with the region and a link back, then its map and its places', async () => {
    const { container } = await renderOnRoute(
      <RegionBody
        page={region}
        peekPort={peekTo(port())}
        served="across"
      />,
      {
        ...onPlaces,
        path: '/game-of-thrones/en/places/regions/the-north',
        pattern: '/$series/$locale/places/regions/$region',
      },
    )
    await settle()

    expect(
      screen.getByRole('heading', { level: 1, name: 'The North' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '← All places' })).toHaveAttribute(
      'href',
      '/game-of-thrones/en/places',
    )
    expect(screen.getAllByText('1 place')).toHaveLength(1)
    // The map names the place beside its point, and counts no fog.
    expect(
      [...container.querySelectorAll('[data-chart-name]')].map(
        (name) => name.textContent,
      ),
    ).toStrictEqual(['Winterfell'])
    expect(container).not.toHaveTextContent('under fog')
    // The index lists the region's places, its heading no link to itself.
    expect(
      screen.getByRole('heading', { level: 2, name: 'The North' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'The North' }),
    ).not.toBeInTheDocument()
  })
})
