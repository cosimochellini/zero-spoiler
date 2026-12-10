/**
 * The places page's body, apart from the route module so a test can draw it
 * without a loader. The leading `-` keeps the file out of the generated route
 * tree.
 */
import { ClientOnly } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { ArchivePage } from '~/components/ArchivePage'
import type { Orientation } from '~/components/chartGeometry'
import { SeaChart } from '~/components/SeaChart'
import { useRegionPages } from '~/components/useMapWorld'
import { VisitorBanner } from '~/components/VisitorBanner'
import { useSeriesT } from '~/i18n/LocaleContext'
import { useBookmark } from '~/lib/progress/BookmarkContext'
import { useOpenEntries } from '~/lib/progress/openEntries'
import type { PlacesView } from '~/lib/view/places'
import type { PortView } from '~/lib/view/records'
import { useScrollBackOnceTall } from '~/routes/$series/$locale/-scrollBack'

import { PlaceIndex } from './-index'
import { usePlacePicks } from './-params'

/** What the page draws, and how a peek on the map lifts a covered stop. */
export interface PlacesBodyProps {
  page: PlacesView
  peekPort: (handle: string) => Promise<PortView>
  /**
   * The orientation the world map is served in, or `null` for a series
   * without the map (`features.worldMap`).
   */
  served: null | Orientation
}

/**
 * The places page, a map over an index.
 *
 * The brand line and a count, then the sea chart: the route as far as the
 * reader has come, the ship on it and fog past it. Under it, the index of
 * the places the reader has reached: a search and three picks (sea, type,
 * saga) in a bar, the places by sea, each a link to its own
 * page, and one line for the stops still under fog. The picks and the
 * search light the same stops on the chart and leave the rest faint. The
 * ships the crew sails travel on the chart, and each has a page of her own.
 *
 * Under the map the index is drawn only in the browser, once the page has
 * hydrated: its data is in the payload already, and leaving it out of the
 * served HTML keeps the render inside a Worker's CPU limit (#781). Each
 * place's own page is served in full.
 *
 * The chart is the series' world map: One Piece's, or Game of Thrones',
 * which has no route and no ship (#1736). A series without one has the index
 * alone, its places grouped by region, served in full like a place's page:
 * without the map the render is small.
 */
export function PlacesBody({
  page: { covered, filed, open, regions, sagas, seas, ships, words },
  peekPort,
  served,
}: PlacesBodyProps): ReactElement {
  const t = useSeriesT()
  const { bookmark } = useBookmark()
  const { lit, ...picks } = usePlacePicks(open)
  const regionPages = useRegionPages()
  // Always on: after a client visit the index is drawn at once, the page is
  // already tall, and the hook stops at its first look.
  useScrollBackOnceTall(true)
  useOpenEntries(open.length)

  const index = (
    <PlaceIndex
      covered={covered}
      mapAbove={served !== null}
      open={open}
      regionPages={regionPages ? namedRegions(regions) : undefined}
      sagas={sagas}
      seas={seas}
      words={words}
      {...picks}
    />
  )

  return (
    <ArchivePage
      count={t('places.count', { count: filed })}
      title={t('places.title')}
    >
      <VisitorBanner />
      {served === null ?
        index
      : <>
          <SeaChart
            bookmark={bookmark}
            covered={covered}
            lit={lit}
            open={open}
            peekPort={peekPort}
            regions={regions}
            sagas={sagas}
            seas={seas}
            served={served}
            ships={ships}
            words={words}
          />
          <ClientOnly>{index}</ClientOnly>
        </>
      }
    </ArchivePage>
  )
}

/**
 * The regions whose index heading opens the region's page, on a world whose
 * regions have pages (#1921): those the map draws, named. The sea has no
 * outline and so no page.
 */
function namedRegions(regions: PlacesView['regions'] = []): Set<string> {
  const named = new Set<string>()
  for (const { id, name } of regions) {
    if (name !== undefined) {
      named.add(id)
    }
  }

  return named
}
