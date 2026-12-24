import * as stylex from '@stylexjs/stylex'
import { type ReactElement, useId } from 'react'

import { keyOf, type Point } from '~/components/chartGeometry'
import { drawnRegionsOf, type MapWorld } from '~/components/mapWorld'
import {
  fitNames,
  type FitNamesOptions,
  type MapNames,
} from '~/components/placeMapFit'
import { Marks } from '~/components/PlaceMapMarks'
import { stretchOf } from '~/components/placeMapStretch'
import { styles as chart } from '~/components/SeaChart.styles'
import {
  type IsleMark,
  Isles,
  SeaRoute,
  SeaWorld,
} from '~/components/SeaChartDrawing'
import { sagaTintOf } from '~/components/seaChartNames'
import { useMapWorld } from '~/components/useMapWorld'
import type { MapRegionView } from '~/lib/view/map'
import type { PlaceChartView } from '~/lib/view/places'
import { color, radius, rule } from '~/styles/tokens.stylex'

const PERCENT = 100

/** A share of a length, as a CSS percentage. */
function percent(value: number, of: number): string {
  return `${String((value / of) * PERCENT)}%`
}

export interface PlaceMapProps {
  label: string
  map: PlaceChartView
}

/**
 * The stretch of the sea chart around one place: the stop before it and the
 * stop after it, with the route through them. The places page's chart drawn
 * whole and cropped, so a stop sits exactly where it sits there, in the
 * line of the ship that sailed to it, and the seas the reader has entered
 * are the only ones drawn.
 *
 * A world with no route (Game of Thrones) frames the place and its
 * region's name instead: the stops before and after it in the story can lie
 * anywhere on the map. The regions in the stretch are named from the names
 * the server sent with the page: those of the regions the reader has
 * reached, and no other.
 *
 * On a world with a route every reached stop in the stretch is named as on
 * the places page, this one in gold; on a world with none this one is, and
 * the others where they fit beside their dot (`fitNames`, #2402). Past the
 * reader's last stop the route goes on dashed into fog, its dots spaced
 * evenly as on the places page, so the stop after the reader's is an
 * anonymous dot with no name. The drawing is one image with
 * one label: the names are for the eye.
 */
export function PlaceMap({ label, map }: PlaceMapProps): ReactElement {
  const id = useId()
  const world = useMapWorld()
  const { box } = world
  const regions = drawnRegionsOf(
    world,
    map.route.flatMap(({ sea }) => sea ?? []),
    { sent: map.regions },
  )
  const { crop, from, tail } = stretchOf(map, { regions, world })
  const names = namesFor(map, { crop, regions, world })

  return (
    <div
      aria-label={label}
      role="img"
      {...stylex.props(
        styles.frame,
        styles.ratio(crop.width / crop.height),
        names !== null && styles.measured,
      )}
    >
      <div
        {...stylex.props(
          styles.world,
          chart.at(percent(-crop.x, crop.width), percent(-crop.y, crop.height)),
          styles.size(
            percent(box.width, crop.width),
            percent(box.height, crop.height),
          ),
        )}
      >
        <Drawing
          from={from}
          id={id}
          map={map}
          regions={regions}
          tail={tail}
          world={world}
        />
        <Marks
          crop={crop}
          from={from}
          map={map}
          names={names}
          tail={tail}
          world={world}
        />
      </div>
    </div>
  )
}

/** What the names are chosen for: the stretch, its regions, and the world. */
interface NamesForOptions extends Pick<FitNamesOptions, 'crop' | 'regions'> {
  world: MapWorld
}

/**
 * The names a world with no route writes, those that fit; `null` for one
 * with a route, which names every stop.
 */
function namesFor(
  map: PlaceChartView,
  { crop, regions, world }: NamesForOptions,
): MapNames | null {
  const own = map.route[map.here]

  return own === undefined || world.route !== undefined ?
      null
    : fitNames(map, { crop, own, regions })
}

interface DrawingProps {
  /** Where the fog tail starts: the last stop the ship sails to. */
  from: Point
  /** Unique to this drawing, so its patterns are its own. */
  id: string
  map: PlaceChartView
  /** The regions the reader has reached, as `drawnRegionsOf` gives them. */
  regions: MapRegionView[]
  tail: Point[]
  world: MapWorld
}

/** The world drawn whole: the regions reached, the route and the islands. */
function Drawing({
  from,
  id,
  map,
  regions,
  tail,
  world,
}: DrawingProps): ReactElement {
  const { box, route } = world

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${String(box.width)} ${String(box.height)}`}
      {...stylex.props(styles.svg)}
    >
      <SeaWorld
        id={id}
        orientation="across"
        regions={regions}
        world={world}
      />
      {route === undefined ? null : (
        <SeaRoute
          box={box}
          from={from}
          legs={route.legsOf(map.route)}
          orientation="across"
          still
          tail={tail}
          tailLine={route.tailLine}
        />
      )}
      <Isles
        box={box}
        isles={islesOf(map, world)}
        orientation="across"
      />
    </svg>
  )
}

/** The reached stops' islands, each in its saga's hue, as on the places page. */
function islesOf({ route }: PlaceChartView, world: MapWorld): IsleMark[] {
  const isles: IsleMark[] = []
  for (const stop of route) {
    if (stop.at.isle !== undefined) {
      isles.push({
        at: stop.at,
        id: keyOf(stop.at),
        outline: stop.at.isle,
        tint: sagaTintOf(stop.saga, world.sagaTints),
      })
    }
  }

  return isles
}

const styles = stylex.create({
  // The window: the stretch's own proportions, the rest of the chart cut off
  // at its edge.
  frame: {
    borderColor: color.rule,
    borderRadius: radius.card,
    borderStyle: 'solid',
    borderWidth: rule.hair,
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
  },
  ratio: (ratio: number) => ({ aspectRatio: ratio }),
  // The names are written by the map's own width (`PlaceMapNames`).
  measured: { containerType: 'inline-size' },
  // The whole chart, scaled so the stretch fills the window and moved so it
  // sits in it. The stops are placed on it as on the places page.
  world: { position: 'absolute' },
  size: (width: string, height: string) => ({ height, width }),
  svg: { display: 'block', height: '100%', width: '100%' },
})
