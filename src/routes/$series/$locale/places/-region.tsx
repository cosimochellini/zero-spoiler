/**
 * A region's page body (#1921), apart from the route module so a test can
 * draw it without a loader. The leading `-` keeps the file out of the
 * generated route tree.
 */
import type { ReactElement } from 'react'

import { ArchivePage } from '~/components/ArchivePage'
import type { Orientation } from '~/components/chartGeometry'
import { SeaChart } from '~/components/SeaChart'
import { VisitorBanner } from '~/components/VisitorBanner'
import { useBookmark } from '~/lib/progress/BookmarkContext'
import type { RegionView } from '~/lib/view/places'
import type { CoveredRecord, PortView } from '~/lib/view/records'
import { RecordBackLink } from '~/routes/$series/$locale/-back'

import { PlaceIndex } from './-index'
import { usePlacePicks } from './-params'

/** What the page draws, and how a peek on the map lifts a place. */
export interface RegionBodyProps {
  page: RegionView
  peekPort: (handle: string) => Promise<PortView>
  /** The orientation the map is served in. */
  served: Orientation
}

/**
 * No place under fog: a covered place carries no region, and a count of
 * them here would say how many places the region still holds.
 */
const NONE: CoveredRecord[] = []

/**
 * A region's page: a link back to the map and the region's name, then the
 * region alone on the map,
 * every reached place named beside its point, with fog all round it.
 * Under the map, the places index for this region alone: the list the
 * places page shows for one region, with the same search and picks, which
 * light the same points on the map. Its heading counts the places, so the
 * page's own heading does not.
 */
export function RegionBody({
  page: { crop, open, region, sagas, words },
  peekPort,
  served,
}: RegionBodyProps): ReactElement {
  const { bookmark } = useBookmark()
  const { lit, ...picks } = usePlacePicks(open)

  return (
    <ArchivePage
      back={<RecordBackLink section="places" />}
      title={region.name ?? ''}
    >
      <VisitorBanner />
      <SeaChart
        bookmark={bookmark}
        covered={NONE}
        crop={crop}
        lit={lit}
        open={open}
        peekPort={peekPort}
        regions={[region]}
        sagas={sagas}
        served={served}
        ships={[]}
        words={words}
      />
      <PlaceIndex
        covered={NONE}
        mapAbove
        open={open}
        sagas={sagas}
        words={words}
        {...picks}
      />
    </ArchivePage>
  )
}
