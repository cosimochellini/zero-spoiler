import { createFileRoute } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { parsePlaceParams } from '~/lib/search/placeParams'
import { recordHead } from '~/routes/$locale/-head'
import { orNotFound } from '~/routes/$series/$locale/-found'
import { usePeek } from '~/routes/$series/$locale/-peek'
import { PlaceNotFound } from '~/routes/$series/$locale/places/-notFound'
import { RegionBody } from '~/routes/$series/$locale/places/-region'
import { servedOrientation } from '~/routes/$series/$locale/places/-served'
import {
  beforeRegionLoad,
  withWorldPreload,
} from '~/routes/$series/$locale/places/-world'
import { liftPort, loadRegion } from '~/server/api'

export const Route = createFileRoute('/$series/$locale/places/regions/$region')(
  {
    // The index's picks and its query live in the address, as on the places
    // page.
    validateSearch: parsePlaceParams,
    // A 404 for a series without the page, or whose map gives its regions
    // no page, then its world map.
    beforeLoad: beforeRegionLoad,
    // The server decides: a region the reader has not reached answers `null`
    // exactly as a word no region has, so the address confirms nothing.
    loader: async ({ context, params }) => ({
      ...orNotFound(
        await loadRegion({
          data: {
            id: params.region,
            locale: context.locale,
            series: context.series.slug,
          },
        }),
      ),
      served: servedOrientation(),
    }),
    head: (match) =>
      withWorldPreload(recordHead(match, 'places') ?? {}, match.params.series),
    // The map's orientation is guessed from these headers, as on the places
    // page (`servedOrientation`).
    headers: () => ({ Vary: 'User-Agent, Sec-CH-UA-Mobile' }),
    component: RegionPage,
    notFoundComponent: PlaceNotFound,
  },
)

/** A region's page: the loaded region, drawn by `RegionBody`. */
function RegionPage(): ReactElement {
  const { region, served } = Route.useLoaderData()

  return (
    <RegionBody
      page={region}
      peekPort={usePeek(liftPort)}
      served={served}
    />
  )
}
