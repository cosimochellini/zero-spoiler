import { createFileRoute } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { parsePlaceParams } from '~/lib/search/placeParams'
import { seriesPageHead } from '~/routes/$locale/-head'
import { usePeek } from '~/routes/$series/$locale/-peek'
import { liftPort, loadPlaces } from '~/server/api'

import { PlacesBody } from './-page'
import { servedOrientation } from './-served'
import { beforePlacesLoad, withWorldPreload } from './-world'

export const Route = createFileRoute('/$series/$locale/places/')({
  // The index's picks and its query live in the address, so a
  // filtered index can be shared and Back steps through the picks. An
  // unknown value falls back to its default.
  validateSearch: parsePlaceParams,
  // A 404 for a series without the page, then its world map.
  beforeLoad: beforePlacesLoad,
  // Awaited, not streamed: the chart, or the index without one, is the
  // page. Only a series with the world map has an orientation to serve it in.
  loader: async ({ context }) => ({
    ...(await loadPlaces({
      data: { series: context.series.slug, locale: context.locale },
    })),
    served: context.series.features.worldMap ? servedOrientation() : null,
  }),
  head: (match) =>
    withWorldPreload(seriesPageHead('places', match), match.params.series),
  // The served chart's orientation is guessed from these request headers
  // (`servedOrientation`), so the HTML varies by them too; a series without
  // the map serves the same HTML to every browser.
  headers: ({ loaderData }) =>
    loaderData?.served === null ? {} : { Vary: 'User-Agent, Sec-CH-UA-Mobile' },
  component: PlacesPage,
})

/** The places page: the loaded stops, drawn by `PlacesBody`. */
function PlacesPage(): ReactElement {
  const { served, ...page } = Route.useLoaderData()

  return (
    <PlacesBody
      page={page}
      peekPort={usePeek(liftPort)}
      served={served}
    />
  )
}
