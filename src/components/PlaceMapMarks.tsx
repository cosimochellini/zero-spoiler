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
import { PLACE_MAP } from '~/styles/tokens.stylex'

/**
 * What a place's map sets over its drawing (`PlaceMap`): the dots, and the
 * names round them.
 */

export interface MarksProps {
  crop: Rect
  map: PlaceChartView
  tail: Point[]
  world: MapWorld
}

/** The dots over the drawing, and the names round them. */
export function Marks({ crop, map, tail, world }: MarksProps): ReactElement {
  const { box } = world
  const stops = (
    <Stops
      map={map}
      tail={tail}
      world={world}
    />
  )
  // The names the server chose; without them every stop is named.
  if (map.names === undefined) {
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
        map={map}
        names={map.names}
      />
      {stops}
      <OverDots
        box={box}
        crop={crop}
        map={map}
        names={map.names}
      />
    </>
  )
}

/** A 320 px screen's map at 200% text, in text pixels: the least room there is. */
const LARGE_TEXT_PHONE = 127

interface NamesProps {
  box: Box
  crop: Rect
  map: PlaceChartView
}

/**
 * The names of the reached stops inside the stretch, on a world with a
 * route, kept inside it, this one's in gold. For the eye only: the frame's
 * label speaks for the map.
 *
 * Laid out in text pixels, so large text is a narrower map. Until the browser
 * measures it, and with JavaScript off, a phone's map is laid out for the usual
 * text and for 200%, and CSS shows the one for the room there is.
 */
function Names({ box, crop, map }: NamesProps): ReactElement {
  // The layer spans the whole chart, so its width over the chart's is the
  // scale; 0 until the browser measures it.
  const [layer, setLayer] = useState<HTMLDivElement | null>(null)
  const width = useFrameWidth(layer, 0, 'text')
  const names = stopNamesOf(map, { box, crop })
  const namesAt = (scale: number): ReactElement => (
    <StopNames
      bounds={crop}
      box={box}
      here={null}
      marked={map.route[map.here]?.id}
      names={names}
      orientation="across"
      scale={scale}
    />
  )

  return (
    <div
      aria-hidden="true"
      ref={setLayer}
      {...stylex.props(chart.layer, styles.names)}
    >
      {width > 0 ?
        namesAt(width / box.width)
      : <>
          <div {...stylex.props(chart.layer, styles.usual)}>
            {namesAt(ASSUMED_PHONE / crop.width)}
          </div>
          <div {...stylex.props(chart.layer, styles.large)}>
            {namesAt(LARGE_TEXT_PHONE / crop.width)}
          </div>
        </>
      }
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
 * first, so its name is the one set right beside its dot, then in the route's
 * order.
 */
function stopNamesOf(
  { here, route }: PlaceChartView,
  { box, crop }: StopNamesOfOptions,
): StopName[] {
  const names: StopName[] = []
  for (const [index, { at, id, name }] of route.entries()) {
    if (isIn(at, crop)) {
      names.push({
        away: Math.abs(index - here),
        port: { chart: at, id, name },
        side: {
          across: nameSideOf(at, 'across', box),
          down: nameSideOf(at, 'down', box),
        },
      })
    }
  }

  return names.toSorted((a, b) => Number(b.away === 0) - Number(a.away === 0))
}

interface StopsProps {
  map: PlaceChartView
  tail: Point[]
  world: MapWorld
}

/**
 * The origin, every stop the reader has reached in its saga's hue, the dots
 * under fog, and this one, ringed in gold: last, so that no neighbour covers
 * it (#2416). The frame cuts off the ones outside the stretch.
 */
function Stops({ map, tail, world }: StopsProps): ReactElement {
  const { box } = world
  const others: ReactElement[] = []
  let own: null | ReactElement = null
  for (const [index, stop] of map.route.entries()) {
    const isHere = index === map.here
    const dot = (
      <Dot
        key={keyOf(stop.at)}
        at={stop.at}
        box={box}
        sx={[
          chart.dotOpen(tintOf(sagaTintOf(stop.saga, world.sagaTints))),
          isHere && chart.dotHere,
        ]}
      />
    )
    if (isHere) {
      own = dot
    } else {
      others.push(dot)
    }
  }

  return (
    <>
      {world.route === undefined ? null : (
        <Spot
          at={world.route.origin}
          box={box}
          orientation="across"
        />
      )}
      {others}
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
      {own}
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

const styles = stylex.create({
  // Large text leaves few spots clear of the dots, so there a name is written
  // over them, to be read.
  names: { zIndex: { [PLACE_MAP.narrow]: 'auto', default: 1 } },
  usual: { display: { [PLACE_MAP.narrow]: 'block', default: 'none' } },
  large: { display: { [PLACE_MAP.narrow]: 'none', default: 'block' } },
})
