import * as stylex from '@stylexjs/stylex'
import { type ReactElement, useState } from 'react'

import {
  type Box,
  keyOf,
  placeOf,
  type Point,
  type Rect,
} from '~/components/chartGeometry'
import { tintOf } from '~/components/drawing'
import type { MapWorld } from '~/components/mapWorld'
import type { MapNames } from '~/components/placeMapFit'
import { OverDots, UnderDots } from '~/components/PlaceMapNames'
import { styles as chart } from '~/components/SeaChart.styles'
import { StopNames } from '~/components/SeaChartLabels'
import {
  nameSideOf,
  sagaTintOf,
  type StopName,
} from '~/components/seaChartNames'
import { Spot } from '~/components/SeaChartPins'
import { ASSUMED_PHONE, useFrameWidth } from '~/components/useFrameWidth'
import { isIn } from '~/lib/view/map'
import type { PlaceChartView } from '~/lib/view/places'

/**
 * What a place's map sets over its drawing (`PlaceMap`): the dots, and the
 * names round them.
 */

export interface MarksProps {
  crop: Rect
  /** Where the fog tail starts; on a world with no route, the place itself. */
  from: Point
  map: PlaceChartView
  /** The names chosen, on a world with no route. */
  names: MapNames | null
  tail: Point[]
  world: MapWorld
}

/** The dots over the drawing, and the names round them. */
export function Marks({
  crop,
  from,
  map,
  names,
  tail,
  world,
}: MarksProps): ReactElement {
  const { box } = world
  const stops = (
    <Stops
      map={map}
      tail={tail}
      world={world}
    />
  )
  if (names === null) {
    return (
      <>
        <Names
          box={box}
          crop={crop}
          map={map}
        />
        {stops}
      </>
    )
  }

  return (
    <>
      <UnderDots
        box={box}
        names={names}
        to={from}
      />
      {stops}
      <OverDots
        box={box}
        crop={crop}
        names={names}
        to={from}
      />
    </>
  )
}

interface NamesProps {
  box: Box
  crop: Rect
  map: PlaceChartView
}

/**
 * The names of the reached stops inside the stretch, on a world with a
 * route, kept inside it, this one's in gold. For the eye only: the frame's
 * label speaks for the map.
 */
function Names({ box, crop, map }: NamesProps): ReactElement {
  // The layer spans the whole chart, so its width over the chart's is the
  // scale; a phone's frame is assumed until the browser measures it.
  const [layer, setLayer] = useState<HTMLDivElement | null>(null)
  const width = useFrameWidth(layer, (ASSUMED_PHONE * box.width) / crop.width)

  return (
    <div
      aria-hidden="true"
      ref={setLayer}
      {...stylex.props(chart.layer)}
    >
      <StopNames
        bounds={crop}
        box={box}
        here={null}
        marked={map.route[map.here]?.id}
        names={stopNamesOf(map, { box, crop })}
        orientation="across"
        scale={width / box.width}
      />
    </div>
  )
}

/** The world's box, and the stretch of it framed. */
interface StopNamesOfOptions {
  box: Box
  crop: Rect
}

/**
 * The reached stops inside the stretch, each named on its side: this one
 * first, so its name is the one set right beside its dot.
 */
function stopNamesOf(
  { here, route }: PlaceChartView,
  { box, crop }: StopNamesOfOptions,
): StopName[] {
  const names: StopName[] = []
  const own = route[here]
  const order = own === undefined ? route : [own, ...route.toSpliced(here, 1)]
  for (const { at, id, name } of order) {
    if (isIn(at, crop)) {
      names.push({
        port: { chart: at, id, name },
        side: {
          across: nameSideOf(at, 'across', box),
          down: nameSideOf(at, 'down', box),
        },
      })
    }
  }

  return names
}

interface StopsProps {
  map: PlaceChartView
  tail: Point[]
  world: MapWorld
}

/**
 * The origin, every stop the reader has reached in its saga's hue with
 * this one ringed in gold, and the dots under fog. The frame cuts off the
 * ones outside the stretch.
 */
function Stops({ map, tail, world }: StopsProps): ReactElement {
  const { box } = world

  return (
    <>
      {world.route === undefined ? null : (
        <Spot
          at={world.route.origin}
          box={box}
          orientation="across"
        />
      )}
      {map.route.map((stop, index) => {
        return (
          <Dot
            key={keyOf(stop.at)}
            at={stop.at}
            box={box}
            sx={[
              chart.dotOpen(tintOf(sagaTintOf(stop.saga, world.sagaTints))),
              index === map.here && chart.dotHere,
            ]}
          />
        )
      })}
      {tail.map((point) => {
        return (
          <Dot
            key={keyOf(point)}
            at={point}
            box={box}
            sx={chart.dotFog}
          />
        )
      })}
    </>
  )
}

interface DotProps {
  at: Point
  box: Box
  sx: stylex.StyleXStyles
}

/** One stop's dot, centred on its point. */
function Dot({ at, box, sx }: DotProps): ReactElement {
  const { left, top } = placeOf(at, 'across', box)

  return (
    <span {...stylex.props(chart.spot, chart.at(left, top), chart.dot, sx)} />
  )
}
