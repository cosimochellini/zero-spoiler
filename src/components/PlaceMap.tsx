import * as stylex from '@stylexjs/stylex'
import { type ReactElement, useId, useState } from 'react'

import {
  type Box,
  cropAround,
  placeOf,
  type Point,
  type Rect,
} from '~/components/chartGeometry'
import { spacedAlong } from '~/components/chartRoute'
import { tintOf } from '~/components/drawing'
import { drawnRegionsOf, type MapWorld } from '~/components/mapWorld'
import { styles as chart } from '~/components/SeaChart.styles'
import {
  type IsleMark,
  Isles,
  SeaRoute,
  SeaWorld,
} from '~/components/SeaChartDrawing'
import { StopNames } from '~/components/SeaChartLabels'
import {
  isOnRoute,
  nameSideOf,
  sagaTintOf,
  type StopName,
} from '~/components/seaChartNames'
import { Spot } from '~/components/SeaChartPins'
import { ASSUMED_PHONE, useFrameWidth } from '~/components/useFrameWidth'
import { useMapWorld } from '~/components/useMapWorld'
import type { PlaceChartView } from '~/lib/view/places'
import { color, radius, rule } from '~/styles/tokens.stylex'

const PERCENT = 100
/** Past the stop after this one, as a slice's end. */
const NEXT_END = 2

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
 * Every reached stop in the stretch is named as on the places page, this
 * one in gold. Past the reader's last stop the route goes on dashed into
 * fog, its dots spaced evenly as on the places page, so the stop after the
 * reader's is an anonymous dot with no name. The drawing is one image with
 * one label: the names are for the eye.
 */
export function PlaceMap({ label, map }: PlaceMapProps): ReactElement {
  const id = useId()
  const world = useMapWorld()
  const { box } = world
  const { crop, from, tail } = stretchOf(map, world)

  return (
    <div
      aria-label={label}
      role="img"
      {...stylex.props(styles.frame, styles.ratio(crop.width / crop.height))}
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
          tail={tail}
          world={world}
        />
        <Names
          box={box}
          crop={crop}
          map={map}
        />
        <Stops
          map={map}
          tail={tail}
          world={world}
        />
      </div>
    </div>
  )
}

interface DrawingProps {
  /** Where the fog tail starts: the last stop the ship sails to. */
  from: Point
  /** Unique to this drawing, so its patterns are its own. */
  id: string
  map: PlaceChartView
  tail: Point[]
  world: MapWorld
}

/** The world drawn whole: the regions reached, the route and the islands. */
function Drawing({ from, id, map, tail, world }: DrawingProps): ReactElement {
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
        regions={drawnRegionsOf(
          world,
          map.route.flatMap(({ sea }) => sea ?? []),
          { sent: map.regions },
        )}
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

interface NamesProps {
  box: Box
  crop: Rect
  map: PlaceChartView
}

/**
 * The names of the reached stops inside the stretch, kept inside it, this
 * one's in gold. For the eye only: the frame's label speaks for the map.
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
        names={namesIn(map, { box, crop })}
        orientation="across"
        scale={width / box.width}
      />
    </div>
  )
}

/** The world's box, and the stretch of it framed. */
interface NamesInOptions {
  box: Box
  crop: Rect
}

/**
 * The reached stops inside the stretch, each named on its side: this one
 * first, so its name is the one set right beside its dot.
 */
function namesIn(
  { here, route }: PlaceChartView,
  { box, crop }: NamesInOptions,
): StopName[] {
  const names: StopName[] = []
  const own = route[here]
  const order = own === undefined ? route : [own, ...route.toSpliced(here, 1)]
  for (const { at, id, name } of order) {
    if (
      at.x >= crop.x
      && at.x <= crop.x + crop.width
      && at.y >= crop.y
      && at.y <= crop.y + crop.height
    ) {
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

interface StretchOfResult {
  crop: Rect
  from: Point
  tail: Point[]
}

/**
 * The stretch to frame, and the fog tail: from the reader's last stop, as on
 * the places page. The frame holds this stop and the ones either side; the
 * one before the first stop is the route's origin, and the one after the
 * reader's is the first dot of the tail. Without a route there is neither.
 */
function stretchOf(
  { fogged, here, route }: PlaceChartView,
  world: MapWorld,
): StretchOfResult {
  const { route: way } = world
  const origin = way === undefined ? [] : [way.origin]
  // From the last stop the ship sails to, as on the places page: not
  // Luffy's own way, not a place only shown.
  const from =
    route.findLast(({ at }) => isOnRoute(at))?.at ?? origin[0] ?? world.fogEnd
  const tail = way === undefined ? [] : spacedAlong(way.tailLine(from), fogged)
  const near = [
    ...(here === 0 ? origin : []),
    ...route.slice(Math.max(here - 1, 0), here + NEXT_END).map(({ at }) => at),
    ...(here === route.length - 1 ? tail.slice(0, 1) : []),
  ]

  return { crop: cropAround(near, world.box), from, tail }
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

/** A point, as a React key: no two stops share one. */
function keyOf({ x, y }: Point): string {
  return `${String(x)}-${String(y)}`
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
  // The whole chart, scaled so the stretch fills the window and moved so it
  // sits in it. The stops are placed on it as on the places page.
  world: { position: 'absolute' },
  size: (width: string, height: string) => ({ height, width }),
  svg: { display: 'block', height: '100%', width: '100%' },
})
